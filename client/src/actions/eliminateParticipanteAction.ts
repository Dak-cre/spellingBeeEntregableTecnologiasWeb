// Elimina a un participante durante la ronda (p. ej. por trampa)
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const eliminateParticipanteAction: Accion = (d) => accionVivo('eliminar', { id: d.id, motivo: d.motivo ?? '' });
