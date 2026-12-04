// Acciones de la pantalla Administradores
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { registerAdminAction } from './registerAdminAction';
import { deleteAdminAction } from './deleteAdminAction';
import { changePasswordAction } from './changePasswordAction';

export function administradoresAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { registrar: registerAdminAction, eliminar: deleteAdminAction, password: changePasswordAction });
}
