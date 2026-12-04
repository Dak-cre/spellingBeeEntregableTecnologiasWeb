// Sesión de esta pestaña (token + datos). Se guarda en sessionStorage:
// así puedes tener el administrador en una pestaña y un juez en otra.
import type { Sesion } from '@shared/tipos';

const CLAVE = 'spelling-bee-sesion';
interface Guardada { token: string; sesion: Sesion }

export function leerSesion(): Guardada | null {
  try { return JSON.parse(sessionStorage.getItem(CLAVE) ?? 'null'); } catch { return null; }
}

export const guardarSesion = (g: Guardada) => sessionStorage.setItem(CLAVE, JSON.stringify(g));
export const cerrarSesion = () => sessionStorage.removeItem(CLAVE);
