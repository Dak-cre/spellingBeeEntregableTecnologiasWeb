// Acciones del layout de administrador (campana y cambio de contraseña)
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { markNotificacionesAction } from './markNotificacionesAction';
import { changePasswordAction } from './changePasswordAction';

export function adminAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { leidas: markNotificacionesAction, password: changePasswordAction });
}
