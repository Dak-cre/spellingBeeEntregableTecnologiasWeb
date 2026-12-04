// Elimina una cuenta de administrador (no la propia ni la última)
import { eliminarAdministrador } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const deleteAdminAction: Accion = (d) => eliminarAdministrador(d.id);
