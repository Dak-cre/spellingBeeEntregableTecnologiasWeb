// Bloqueo por intentos fallidos: 5 errores seguidos bloquean 5 minutos (por usuario o código)
import { ErrorRegla } from '../../../shared/logica/errores';

const MAXIMO = 5;
const BLOQUEO_MS = 5 * 60_000;
const fallidos = new Map<string, { veces: number; hasta: number }>();

/** Lanza error si la clave está bloqueada */
export function revisarBloqueo(clave: string) {
  const f = fallidos.get(clave);
  if (f && f.hasta > Date.now()) throw new ErrorRegla(`Demasiados intentos. Espera ${Math.ceil((f.hasta - Date.now()) / 60_000)} min.`);
}

export function registrarFallo(clave: string) {
  const f = fallidos.get(clave) ?? { veces: 0, hasta: 0 };
  f.veces += 1;
  if (f.veces >= MAXIMO) { f.hasta = Date.now() + BLOQUEO_MS; f.veces = 0; }
  fallidos.set(clave, f);
}

export const limpiarFallos = (clave: string) => fallidos.delete(clave);
