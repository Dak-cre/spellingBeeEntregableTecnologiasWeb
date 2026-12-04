// Convierte filas de la base de datos (snake_case) en los tipos de shared/tipos.ts
import type { Concurso, Juez, Palabra, Participante, Vivo } from '../../../shared/tipos';

export const aConcurso = (r: any): Concurso => ({
  id: r.id, nombre: r.nombre, fecha: r.fecha, hora: r.hora, sede: r.sede, descripcion: r.descripcion,
  numJueces: r.num_jueces, limiteParticipantes: r.limite_participantes, estado: r.estado, podio: r.podio ?? undefined,
  inscritos: r.inscritos ?? undefined,
});

export const aParticipante = (r: any): Participante => ({
  id: r.id, apellido: r.apellido, nombre: r.nombre, escuela: r.escuela, activo: r.activo,
  rondaEliminado: r.ronda_eliminado ?? undefined, motivo: r.motivo ?? undefined, pase: r.pase ?? undefined,
});

// export const aJuez = (r: any): Juez => ({ id: r.id, nombre: r.nombre, semblanza: r.semblanza, activo: r.activo });
export const aJuez = (r: any): Juez => ({ id: r.id, nombre: r.nombre, semblanza: r.semblanza, activo: r.activo, codigo: r.codigo ?? undefined });
export const aPalabra = (r: any): Palabra => ({ id: r.id, concursoId: r.concurso_id, texto: r.texto, dificultad: r.dificultad, usada: r.usada });

export const aVivo = (r: any): Vivo => ({
  ronda: r.ronda, estadoRonda: r.estado_ronda, turnoActualId: r.turno_actual_id, vista: r.vista,
  podio: r.podio, revelados: r.revelados, contadorFin: r.contador_fin, segundos: r.segundos, desempatados: r.desempatados,
});

/** Columnas de concursos en el orden que espera aConcurso */
export const COLUMNAS_CONCURSO = 'id, nombre, fecha, hora, sede, descripcion, num_jueces, limite_participantes, estado, podio';
