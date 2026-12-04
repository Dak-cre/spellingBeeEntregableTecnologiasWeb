// Elimina a un juez (y sus calificaciones)
import { eliminarJuez } from '../api/admin';
import { forzar, type Accion } from '../router/ayudantes';
export const deleteJuezAction: Accion = (d) => eliminarJuez(d.id, forzar(d));
// export const deleteJuezAction: Accion = (d) => eliminarJuez(d.id);
