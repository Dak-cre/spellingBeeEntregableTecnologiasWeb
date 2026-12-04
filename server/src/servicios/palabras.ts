// Banco de palabras del concurso en curso
import type { Dificultad } from '../../../shared/tipos';
import { ErrorRegla } from '../../../shared/logica/errores';
import { q, q1 } from '../db';
import { concursoDeTrabajo, concursosPreparables } from '../estado/conEstado';
import { aPalabra } from '../estado/mapeo';
import { avisarCambio } from '../tiempoReal';
import { registrarBitacora } from './bitacora';

const NIVELES: Dificultad[] = ['facil', 'intermedia', 'dificil'];

/** Palabras del nivel + cuántas libres hay por nivel + otros concursos para importar */
export async function listar(nivel: Dificultad, concursoId?: string) {
  const id = await concursoDeTrabajo(concursoId);
  const [concurso, concursos, palabras, libres, activos, otros] = await Promise.all([
    q1('SELECT id, nombre, estado FROM concursos WHERE id = $1', [id]),
    concursosPreparables(),
    q('SELECT * FROM palabras WHERE concurso_id = $1 AND dificultad = $2 ORDER BY texto', [id, nivel]),
    q('SELECT dificultad, count(*)::int AS n FROM palabras WHERE concurso_id = $1 AND NOT usada GROUP BY dificultad', [id]),
    q1('SELECT count(*)::int AS n FROM participantes WHERE concurso_id = $1 AND activo', [id]),
    q(`SELECT c.id, c.nombre, count(w.id)::int AS total FROM concursos c JOIN palabras w ON w.concurso_id = c.id
       WHERE c.id <> $1 GROUP BY c.id ORDER BY c.nombre`, [id]),
  ]);
  const cuenta = (d: Dificultad) => libres.find((l) => l.dificultad === d)?.n ?? 0;
  return {
    concurso: concurso as { id: string; nombre: string; estado: string }, concursos,
    palabras: palabras.map(aPalabra),
    libres: { facil: cuenta('facil'), intermedia: cuenta('intermedia'), dificil: cuenta('dificil') },
    activos: activos?.n ?? 0, otros: otros as { id: string; nombre: string; total: number }[],
  };
}

/** Agrega palabras (en minúsculas) y omite las que ya estaban en ese nivel. Devuelve cuántas se agregaron. */
export async function agregar(textos: string[], dificultad: Dificultad, concursoId?: string) {
  const id = await concursoDeTrabajo(concursoId);
  const unicas = [...new Set(textos.map((t) => t.toLowerCase()))];
  const r = await q(`INSERT INTO palabras (concurso_id, texto, dificultad) SELECT $1, t, $2 FROM unnest($3::text[]) AS t
    ON CONFLICT DO NOTHING RETURNING id`, [id, dificultad, unicas]);
  if (!r.length) throw new ErrorRegla('Todas esas palabras ya estaban en el banco.');
  await registrarBitacora(`${r.length} palabra(s) agregadas (${dificultad})`, id);
  avisarCambio();
  return `${r.length} palabra(s) agregada(s)`;
}

/** Copia las palabras de otro concurso (un nivel o todos) */
export async function importar(origen: string, nivel: Dificultad | 'todos', concursoId?: string) {
  const id = await concursoDeTrabajo(concursoId);
  let total = 0;
  for (const d of NIVELES.filter((n) => nivel === 'todos' || n === nivel)) {
    const r = await q(`INSERT INTO palabras (concurso_id, texto, dificultad) SELECT $1, texto, dificultad FROM palabras
      WHERE concurso_id = $2 AND dificultad = $3 ON CONFLICT DO NOTHING RETURNING id`, [id, origen, d]);
    total += r.length;
  }
  if (!total) throw new ErrorRegla('No había palabras nuevas que importar.');
  await registrarBitacora(`${total} palabra(s) importadas`, id);
  avisarCambio();
  return `${total} palabra(s) importadas`;
}

export async function editar(id: string, texto: string) {
  const w = await q1('SELECT usada FROM palabras WHERE id = $1', [id]);
  if (w?.usada) throw new ErrorRegla('Una palabra ya usada no se puede modificar.');
  await q('UPDATE palabras SET texto = $2 WHERE id = $1', [id, texto.toLowerCase()]);
  avisarCambio();
  return 'Palabra actualizada';
}

export async function eliminar(id: string) {
  const w = await q1('SELECT usada FROM palabras WHERE id = $1', [id]);
  if (w?.usada) throw new ErrorRegla('Una palabra ya usada no puede eliminarse.');
  await q('DELETE FROM palabras WHERE id = $1', [id]);
  avisarCambio();
  return 'Palabra eliminada';
}
