// Abre el sobre de un lugar (1, 2 o 3)
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const revealPlaceAction: Accion = (d) => accionVivo('revelar', { lugar: Number(d.lugar) });
