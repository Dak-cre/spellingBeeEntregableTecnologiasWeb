// Cuentas de administrador
import { listarAdministradores } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function administradoresLoader() {
  requiereRol('admin');
  return listarAdministradores();
}
