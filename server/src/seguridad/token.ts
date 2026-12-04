// Sesiones con JWT: el token viaja en el encabezado  Authorization: Bearer <token>
import jwt from 'jsonwebtoken';
import { config } from '../config';
import type { Sesion } from '../../../shared/tipos';

/** Sesión del token; los jueces además llevan su concurso */
export type SesionToken = Sesion & { concursoId?: string };

export const firmarToken = (s: SesionToken) => jwt.sign(s, config.jwtSecret, { expiresIn: config.duracionSesion as jwt.SignOptions['expiresIn'] });

export function verificarToken(token?: string): SesionToken | null {
  if (!token) return null;
  try {
    const { rol, id, nombre, concursoId } = jwt.verify(token, config.jwtSecret) as SesionToken;
    return { rol, id, nombre, concursoId };
  } catch {
    return null;
  }
}
