// Borra a un participante y sus turnos
import { eliminarParticipante } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const deleteParticipanteAction: Accion = (d) => eliminarParticipante(d.id);
