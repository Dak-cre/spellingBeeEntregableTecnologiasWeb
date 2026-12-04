// Alta de participante por el administrador (si pasa el límite pide confirmar)
import { participanteSchema } from '@shared/esquemas/participante';
import { registrarParticipante } from '../api/admin';
import { forzar, validar, type Accion } from '../router/ayudantes';

export const registerParticipanteAction: Accion = (d) => registrarParticipante(validar(participanteSchema, d), forzar(d), d.concursoId);
