// Pasa a un participante directo a la siguiente ronda
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const advanceParticipanteAction: Accion = (d) => accionVivo('pasar', { id: d.id });
