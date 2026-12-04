// Cierra la sesión de esta pestaña
import { redirect } from 'react-router-dom';
import { logout } from '../api/auth';

export function logoutAction() {
  logout();
  return redirect('/');
}
