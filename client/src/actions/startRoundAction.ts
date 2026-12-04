// Inicia la ronda: sortea el orden y abre de inmediato el turno del primer participante
import { accionVivo } from '../api/vivo';
import { forzar, type Accion } from '../router/ayudantes';

export const startRoundAction: Accion = (d) => accionVivo('iniciar-ronda', { forzar: forzar(d) });
