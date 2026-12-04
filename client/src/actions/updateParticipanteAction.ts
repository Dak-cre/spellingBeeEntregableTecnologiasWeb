// Edita nombre, apellido o escuela de un participante
import { participanteSchema } from '@shared/esquemas/participante';
import { editarParticipante } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const updateParticipanteAction: Accion = (d) => editarParticipante(d.id, validar(participanteSchema, d));
