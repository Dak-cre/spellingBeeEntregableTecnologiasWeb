// Cierra la ronda: elimina a los últimos o avisa si hay empate en el corte
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const closeRoundAction: Accion = () => accionVivo('cerrar-ronda');
