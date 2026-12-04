// Inicio de sesión del administrador → /admin
import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { loginAdminSchema } from '@shared/esquemas/auth';
import { loginAdmin } from '../api/auth';
import { formulario, responder, validar } from '../router/ayudantes';

export async function loginAdminAction({ request }: ActionFunctionArgs) {
  const datos = await formulario(request);
  const r = await responder(async () => { const d = validar(loginAdminSchema, datos); await loginAdmin(d.usuario, d.password); return 'ok'; });
  return r.ok ? redirect('/admin') : r;
}
