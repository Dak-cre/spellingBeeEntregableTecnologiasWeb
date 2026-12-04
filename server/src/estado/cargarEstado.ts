// =====================================================================
//  Lee de la base de datos todo lo de UN concurso y lo arma como Estado
//  (el mismo formato que usan las reglas de shared/logica).
// =====================================================================
import type { Estado, Turno } from '../../../shared/tipos';
import { q, q1, type Conexion } from '../db';
import { ErrorHttp } from '../errores';
import { aConcurso, aJuez, aPalabra, aParticipante, aVivo, COLUMNAS_CONCURSO } from './mapeo';

export async function cargarEstado(concursoId: string, c?: Conexion): Promise<Estado> {
  const concurso = await q1(`SELECT ${COLUMNAS_CONCURSO} FROM concursos WHERE id = $1`, [concursoId], c);
  if (!concurso) throw new ErrorHttp(404, 'Concurso no encontrado');
  // Una consulta tras otra: dentro de una transacción la conexión no admite consultas simultáneas
  const participantes = await q('SELECT * FROM participantes WHERE concurso_id = $1 ORDER BY creado, id', [concursoId], c);
  const jueces = await q('SELECT * FROM jueces WHERE concurso_id = $1 ORDER BY creado, id', [concursoId], c);
  const palabras = await q('SELECT * FROM palabras WHERE concurso_id = $1 ORDER BY texto', [concursoId], c);
  const turnos = await q('SELECT * FROM turnos WHERE concurso_id = $1 ORDER BY ronda, desempate, orden', [concursoId], c);
  const votos = await q('SELECT k.* FROM calificaciones k JOIN turnos t ON t.id = k.turno_id WHERE t.concurso_id = $1', [concursoId], c);
  const vivo = await q1('SELECT * FROM vivo WHERE concurso_id = $1', [concursoId], c);
  const aTurno = (r: any): Turno => ({
    id: r.id, ronda: r.ronda, orden: r.orden, participanteId: r.participante_id, palabraId: r.palabra_id,
    desempate: r.desempate, estado: r.estado, jueces: r.jueces,
    votos: Object.fromEntries(votos.filter((v) => v.turno_id === r.id).map((v) => [v.juez_id, v.puntaje])),
  });
  return {
    concursos: [aConcurso(concurso)], participantes: participantes.map(aParticipante), jueces: jueces.map(aJuez),
    palabras: palabras.map(aPalabra), turnos: turnos.map(aTurno), vivo: aVivo(vivo), bitacora: [], notificaciones: [],
  };
}
