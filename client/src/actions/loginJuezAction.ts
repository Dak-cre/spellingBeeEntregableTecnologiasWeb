// Inicio de sesión del juez con su código → /juez
import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { codigoJuezSchema } from '@shared/esquemas/auth';
import { loginJuez } from '../api/auth';
import { formulario, responder, validar } from '../router/ayudantes';

export async function loginJuezAction({ request }: ActionFunctionArgs) {
  const datos = await formulario(request);
  const r = await responder(async () => { await loginJuez(validar(codigoJuezSchema, datos).codigo); return 'ok'; });
  return r.ok ? redirect('/juez') : r;
}
