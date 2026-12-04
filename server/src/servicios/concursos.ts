// Concursos: alta, edición, activar (en curso), finalizar (guarda el podio) y eliminar
import type { NuevoConcurso } from '../../../shared/esquemas/concurso';
import { ErrorRegla } from '../../../shared/logica/errores';
import { nombreCompleto } from '../../../shared/logica/calculos';
import type { Concurso } from '../../../shared/tipos';
import { q, q1, tx } from '../db';
import { ErrorHttp } from '../errores';
import { aConcurso, aJuez, aParticipante, COLUMNAS_CONCURSO } from '../estado/mapeo';
import { cargarEstado } from '../estado/cargarEstado';
import { avisarCambio } from '../tiempoReal';
import { registrarBitacora } from './bitacora';

/** Lista de concursos (opcionalmente por estado), del más reciente al más antiguo */
export async function listar(estado?: string): Promise<Concurso[]> {
  const filas = await q(`SELECT ${COLUMNAS_CONCURSO}, (SELECT count(*)::int FROM participantes p WHERE p.concurso_id = concursos.id) AS inscritos
    FROM concursos WHERE ($1::text IS NULL OR estado = $1) ORDER BY fecha DESC, creado DESC`, [estado || null]);
  return filas.map(aConcurso);
}

export async function obtener(id: string): Promise<Concurso> {
  const fila = await q1(`SELECT ${COLUMNAS_CONCURSO} FROM concursos WHERE id = $1`, [id]).catch(() => null);
  if (!fila) throw new ErrorHttp(404, 'Concurso no encontrado');
  return aConcurso(fila);
}

export async function guardar(d: NuevoConcurso, id?: string) {
  const valores = [d.nombre, d.fecha, d.hora, d.sede, d.descripcion, d.numJueces, d.limiteParticipantes];
  if (id) {
    const r = await q1('UPDATE concursos SET nombre=$2, fecha=$3, hora=$4, sede=$5, descripcion=$6, num_jueces=$7, limite_participantes=$8 WHERE id=$1 RETURNING id', [id, ...valores]);
    if (!r) throw new ErrorHttp(404, 'Concurso no encontrado');
  } else {
    await tx(async (c) => {
      const r = await c.query('INSERT INTO concursos (nombre, fecha, hora, sede, descripcion, num_jueces, limite_participantes) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id', valores);
      await c.query('INSERT INTO vivo (concurso_id) VALUES ($1)', [r.rows[0].id]);
    });
  }
  await registrarBitacora(`Concurso "${d.nombre}" ${id ? 'actualizado' : 'creado'}`);
  avisarCambio();
  return `Concurso "${d.nombre}" ${id ? 'actualizado' : 'creado'}`;
}

/** Lo vuelve el concurso en curso (el que estaba en curso regresa a programado) */
export async function activar(id: string) {
  const c = await obtener(id);
  if (c.estado === 'finalizado') throw new ErrorRegla('Ese concurso ya terminó.');
  await tx(async (t) => {
    await t.query("UPDATE concursos SET estado = 'programado' WHERE estado = 'en_curso'");
    await t.query("UPDATE concursos SET estado = 'en_curso' WHERE id = $1", [id]);
  });
  await registrarBitacora(`"${c.nombre}" es ahora el concurso en curso`, id);
  avisarCambio();
  return `"${c.nombre}" es ahora el concurso en curso`;
}

/** Detiene el concurso en curso: deja de ser el actual (vuelve a programado). Su avance se conserva. */
export async function detener(id: string) {
  const c = await obtener(id);
  if (c.estado !== 'en_curso') throw new ErrorRegla('Ese concurso no está en curso.');
  await q("UPDATE concursos SET estado = 'programado' WHERE id = $1", [id]);
  await registrarBitacora(`"${c.nombre}" se detuvo: ya no es el concurso en curso`, id, 'advertencia');
  avisarCambio();
  return `"${c.nombre}" se detuvo. Ya no hay concurso en curso.`;
}

/** Información completa de un concurso (cualquiera, no sólo el actual) con sus participantes */
export async function detalle(id: string) {
  const concurso = await obtener(id);
  const [participantes, jueces, palabras, vivo] = await Promise.all([
    q('SELECT * FROM participantes WHERE concurso_id = $1 ORDER BY apellido, nombre', [id]),
    q('SELECT * FROM jueces WHERE concurso_id = $1 ORDER BY creado', [id]),
    q("SELECT dificultad, count(*)::int AS total, count(*) FILTER (WHERE NOT usada)::int AS libres FROM palabras WHERE concurso_id = $1 GROUP BY dificultad", [id]),
    q1('SELECT ronda FROM vivo WHERE concurso_id = $1', [id]),
  ]);
  const nivel = (d: string) => palabras.find((w) => w.dificultad === d) ?? { total: 0, libres: 0 };
  return {
    concurso, participantes: participantes.map(aParticipante), jueces: jueces.map(aJuez), ronda: (vivo?.ronda ?? 0) as number,
    palabras: { facil: nivel('facil'), intermedia: nivel('intermedia'), dificil: nivel('dificil') } as Record<string, { total: number; libres: number }>,
  };
}

/** Guarda los 3 primeros lugares y marca el concurso como finalizado */
export async function finalizar(id: string) {
  const e = await cargarEstado(id);
  if (e.vivo.podio.length === 0) throw new ErrorRegla('Primero termina la ronda final para tener los 3 primeros lugares.');
  const podio = e.vivo.podio.map((pid) => e.participantes.find((p) => p.id === pid)).filter((p) => !!p).map((p) => ({ nombre: nombreCompleto(p), escuela: p.escuela }));
  await q("UPDATE concursos SET estado = 'finalizado', podio = $2 WHERE id = $1", [id, JSON.stringify(podio)]);
  await registrarBitacora('Concurso finalizado: podio guardado', id);
  avisarCambio();
  return 'Concurso finalizado: ya aparece en "Concursos anteriores"';
}

export async function eliminar(id: string) {
  const c = await obtener(id);
  if (c.estado === 'en_curso') throw new ErrorRegla('No se puede eliminar el concurso en curso. Primero detenlo.');
  await q('DELETE FROM concursos WHERE id = $1', [id]); // borra en cascada participantes, jueces, palabras, turnos…
  await registrarBitacora(`Concurso "${c.nombre}" eliminado de forma permanente`, null, 'advertencia');
  avisarCambio();
  return `"${c.nombre}" se eliminó de forma permanente`;
}
