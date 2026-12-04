// Participantes del concurso en curso (o del concurso elegido en el registro público)
import type { NuevoParticipante } from '../../../shared/esquemas/participante';
import { ErrorRegla } from '../../../shared/logica/errores';
import { q, q1 } from '../db';
import { ErrorHttp } from '../errores';
import { concursoDeTrabajo, concursosPreparables } from '../estado/conEstado';
import { aParticipante } from '../estado/mapeo';
import { avisarCambio } from '../tiempoReal';
import { registrarBitacora } from './bitacora';

/** Participantes del concurso de trabajo; texto filtra por nombre, apellido o escuela */
export async function listar(texto = '', concursoId?: string) {
  const id = await concursoDeTrabajo(concursoId);
  const filas = await q(`SELECT * FROM participantes WHERE concurso_id = $1
    AND (nombre || ' ' || apellido || ' ' || escuela) ILIKE '%' || $2 || '%' ORDER BY apellido, nombre`, [id, texto]);
  const datos = await q1(`SELECT c.id, c.nombre, c.estado, c.limite_participantes, v.ronda, (SELECT count(*)::int FROM participantes WHERE concurso_id = c.id) AS total,
    (SELECT count(*)::int FROM participantes WHERE concurso_id = c.id AND activo) AS activos,
    (SELECT count(DISTINCT lower(escuela))::int FROM participantes WHERE concurso_id = c.id) AS escuelas
    FROM concursos c JOIN vivo v ON v.concurso_id = c.id WHERE c.id = $1`, [id]);
  return { concurso: { id: datos.id as string, nombre: datos.nombre as string, estado: datos.estado as string }, concursos: await concursosPreparables(),
    lista: filas.map(aParticipante), limite: datos.limite_participantes as number | null, enCurso: datos.ronda > 0,
    totales: { total: datos.total as number, activos: datos.activos as number, escuelas: datos.escuelas as number } };
}

/**
 * Alta o edición. Si se alcanza el límite del concurso:
 *  - registro público → no se permite
 *  - administrador    → pide confirmación (forzar = true para continuar)
 */
export async function guardar(d: NuevoParticipante, opciones: { id?: string; forzar?: boolean; publico?: boolean; concursoId?: string }) {
  const concursoId = await concursoDeTrabajo(opciones.concursoId);
  const c = await q1('SELECT c.nombre, c.estado, c.limite_participantes, v.ronda FROM concursos c JOIN vivo v ON v.concurso_id = c.id WHERE c.id = $1', [concursoId]);
  if (!c || c.estado === 'finalizado') throw new ErrorRegla('Ese concurso no admite inscripciones.');
  let excedido = false;
  // Misma persona (nombre + apellidos + escuela, sin importar mayúsculas) no puede inscribirse dos veces al MISMO concurso.
  // En concursos distintos sí puede, con los mismos datos.
  const repetido = await q1(`SELECT 1 FROM participantes WHERE concurso_id = $1 AND id <> COALESCE($5::uuid, '00000000-0000-0000-0000-000000000000')
    AND lower(trim(nombre)) = lower($2) AND lower(trim(apellido)) = lower($3) AND lower(trim(escuela)) = lower($4)`, [concursoId, d.nombre, d.apellido, d.escuela, opciones.id ?? null]);
  if (repetido) throw new ErrorRegla(`${d.nombre} ${d.apellido} ya está inscrito en "${c.nombre}".`);
  if (opciones.id) {
    const r = await q1('UPDATE participantes SET apellido=$2, nombre=$3, escuela=$4 WHERE id=$1 AND concurso_id=$5 RETURNING id', [opciones.id, d.apellido, d.nombre, d.escuela, concursoId]);
    if (!r) throw new ErrorHttp(404, 'Participante no encontrado');
  } else {
    if (c.ronda > 0) throw new ErrorRegla('El concurso ya inició: las inscripciones están cerradas.');
    const { total } = (await q1('SELECT count(*)::int AS total FROM participantes WHERE concurso_id = $1', [concursoId]))!;
    if (c.limite_participantes && total >= c.limite_participantes) {
      if (opciones.publico) throw new ErrorRegla('Ya no hay lugares disponibles para este concurso.');
      if (!opciones.forzar) throw new ErrorRegla(`Ya hay ${total} inscritos y el límite del concurso es de ${c.limite_participantes} participantes. ¿Deseas registrarlo de todos modos?`, { requiereConfirmacion: true });
      excedido = true; // el administrador confirmó: queda anotado en la bitácora
    }
    await q('INSERT INTO participantes (concurso_id, apellido, nombre, escuela) VALUES ($1, $2, $3, $4)', [concursoId, d.apellido, d.nombre, d.escuela]);
  }
  const accion = opciones.id ? 'actualizado' : opciones.publico ? `inscrito en "${c.nombre}"` : excedido ? `registrado fuera del límite (${c.limite_participantes})` : 'registrado';
  await registrarBitacora(`${d.nombre} ${d.apellido} ${accion}`, concursoId, excedido ? 'advertencia' : 'info');
  avisarCambio();
  return `${d.nombre} ${d.apellido} ${accion}`;
}

/** Borra al participante y sus turnos (se puede en cualquier momento) */
export async function eliminar(id: string) {
  const p = await q1('DELETE FROM participantes WHERE id = $1 RETURNING nombre, apellido, concurso_id', [id]);
  if (!p) throw new ErrorHttp(404, 'Participante no encontrado');
  await registrarBitacora(`Participante ${p.nombre} ${p.apellido} borrado`, p.concurso_id, 'advertencia');
  avisarCambio();
  return 'Participante borrado';
}

/** Concursos que aceptan inscripción pública (programados o en curso sin empezar) */
export const concursosAbiertos = () => q(`SELECT c.id, c.nombre, c.fecha, c.limite_participantes AS limite,
  (SELECT count(*)::int FROM participantes p WHERE p.concurso_id = c.id) AS inscritos
  FROM concursos c JOIN vivo v ON v.concurso_id = c.id WHERE c.estado <> 'finalizado' AND v.ronda = 0 ORDER BY c.fecha`);
