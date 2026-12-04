// Inicio y cierre de sesión. El token queda guardado en esta pestaña.
import type { Sesion } from '@shared/tipos';
import { cerrarSesion, guardarSesion } from '../utils/sesion';
import { enviar } from './cliente';

type Login = { token: string; sesion: Sesion };

export async function loginAdmin(usuario: string, password: string) {
  guardarSesion((await enviar('/auth/admin', { usuario, password })) as unknown as Login);
}

export async function loginJuez(codigo: string) {
  guardarSesion((await enviar('/auth/juez', { codigo })) as unknown as Login);
}

export const logout = () => cerrarSesion();
