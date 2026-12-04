// Cierra el turno actual y abre el del siguiente participante
import { accionVivo } from '../api/vivo';
import { forzar, type Accion } from '../router/ayudantes';

export const nextTurnAction: Accion = (d) => accionVivo('siguiente', { forzar: forzar(d) });
