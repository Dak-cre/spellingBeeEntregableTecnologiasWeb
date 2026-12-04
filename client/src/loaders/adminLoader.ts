// Layout del administrador: sesión, ronda actual y notificaciones (campana)
import { sesion } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function adminLoader() {
  requiereRol('admin');
  return sesion();
}
