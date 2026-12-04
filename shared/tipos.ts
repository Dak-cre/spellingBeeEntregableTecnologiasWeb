// =====================================================================
//  Tipos compartidos entre el servidor (server/) y la aplicación (client/).
//  Si cambias un campo aquí, revisa también database/schema.sql.
// =====================================================================
export type Dificultad = 'facil' | 'intermedia' | 'dificil';
export type EstadoConcurso = 'en_curso' | 'programado' | 'finalizado';
export type EstadoRonda = 'sin_iniciar' | 'en_curso' | 'desempate' | 'cerrada';
export type Vista = 'espera' | 'jueces' | 'turno' | 'muerte_subita' | 'resultados' | 'revelacion' | 'podio' | 'despedida';
export type Rol = 'admin' | 'juez';

export interface Ganador { nombre: string; escuela: string }
export interface Concurso {
  id: string; nombre: string; fecha: string; hora: string; sede: string;
  numJueces: number; limiteParticipantes: number | null; estado: EstadoConcurso; descripcion: string; podio?: Ganador[];
  inscritos?: number;   // participantes registrados (sólo en listas)
}
export interface Participante {
  id: string; apellido: string; nombre: string; escuela: string; activo: boolean;
  rondaEliminado?: number; motivo?: string;   // motivo si el admin lo eliminó (p. ej. trampa)
  pase?: number;                              // ronda en que el admin lo pasó directo a la siguiente
}
/** El código de acceso se guarda cifrado: sólo se muestra al crearlo o regenerarlo */
// export interface Juez { id: string; nombre: string; semblanza: string; activo: boolean }
export interface Juez { id: string; nombre: string; semblanza: string; activo: boolean; codigo?: string }
export interface Palabra { id: string; concursoId: string; texto: string; dificultad: Dificultad; usada: boolean }
export interface Turno {
  id: string; ronda: number; orden: number; participanteId: string; palabraId: string;
  desempate: boolean; estado: 'pendiente' | 'abierto' | 'cerrado'; votos: Record<string, number>; jueces: number;
}
export interface Vivo {
  ronda: number; estadoRonda: EstadoRonda; turnoActualId: string | null; vista: Vista;
  podio: string[]; revelados: number[]; contadorFin: number | null; segundos: number;
  desempatados: string[];   // participantes de la última muerte súbita
}
export interface Registro { id: string; fecha: string; nivel: 'info' | 'advertencia'; mensaje: string }
export interface Notificacion { id: string; fecha: string; tipo: 'info' | 'alerta'; titulo: string; texto: string; leida: boolean }
/** Datos guardados dentro del token de sesión */
export interface Sesion { rol: Rol; id: string; nombre: string }
/** Cuenta de administrador (la contraseña nunca sale del servidor) */
export interface Admin { id: string; usuario: string; nombre: string; creado: string }

export interface Estado {
  concursos: Concurso[]; participantes: Participante[]; jueces: Juez[]; palabras: Palabra[];
  turnos: Turno[]; vivo: Vivo; bitacora: Registro[]; notificaciones: Notificacion[];
}

/** Respuesta de todas las actions y de la API */
export type Respuesta =
  | { ok: true; mensaje: string; codigo?: string }
  | { ok: false; mensaje: string; errores?: Record<string, string>; requiereConfirmacion?: boolean };

export interface FilaClasificacion { participante: Participante; posicion: number; puntaje: number; desempate: number }

export const NOMBRE_NIVEL: Record<Dificultad, string> = { facil: 'Fácil', intermedia: 'Intermedia', dificil: 'Difícil' };
export const NIVEL_POR_RONDA: Dificultad[] = ['facil', 'facil', 'intermedia', 'dificil'];
export const OPCIONES_NIVEL = (Object.keys(NOMBRE_NIVEL) as Dificultad[]).map((valor) => ({ valor, texto: NOMBRE_NIVEL[valor] }));
/** Lo que el juez debe considerar al calificar de 0 a 3 estrellas */
export const CRITERIOS_RUBRICA = ['Precisión', 'Pronunciación', 'Ritmo', 'Estructura de la oración', 'Seguridad al pronunciar'];

/** Estado en vivo al crear un concurso o al reiniciarlo */
export const VIVO_INICIAL: Vivo = {
  ronda: 0, estadoRonda: 'sin_iniciar', turnoActualId: null, vista: 'espera',
  podio: [], revelados: [], contadorFin: null, segundos: 20, desempatados: [],
};
