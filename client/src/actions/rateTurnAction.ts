// El juez califica el turno abierto (0 a 3 estrellas, una sola vez)
import { calificacionSchema } from '@shared/esquemas/calificacion';
import { calificar } from '../api/vivo';
import { validar, type Accion } from '../router/ayudantes';

export const rateTurnAction: Accion = (d) => { const v = validar(calificacionSchema, d); return calificar(v.turnoId, v.puntaje); };
