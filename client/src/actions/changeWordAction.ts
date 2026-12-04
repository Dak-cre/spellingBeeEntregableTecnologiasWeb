// Cambia la palabra del turno actual (la elegida o una al azar del mismo nivel)
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const changeWordAction: Accion = (d) => accionVivo('cambiar-palabra', { palabraId: d.palabraId ?? '' });
