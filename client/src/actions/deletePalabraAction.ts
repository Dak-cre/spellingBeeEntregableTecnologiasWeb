// Quita una palabra que aún no se ha usado
import { eliminarPalabra } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const deletePalabraAction: Accion = (d) => eliminarPalabra(d.id);
