// Middlewares que protegen las rutas según el rol de la sesión
import type { NextFunction, Request, Response } from 'express';
import type { Rol } from '../../../shared/tipos';
import { ErrorHttp } from '../errores';
import { verificarToken, type SesionToken } from './token';

/** Sesión de la petición (la deja requiereRol) */
export const sesionDe = (req: Request) => (req as Request & { sesion: SesionToken }).sesion;

/** Exige sesión del rol indicado; si no, responde 401 */
export function requiereRol(rol: Rol) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const sesion = verificarToken(req.headers.authorization?.replace(/^Bearer /, ''));
    if (sesion?.rol !== rol) throw new ErrorHttp(401, 'Tu sesión terminó. Vuelve a iniciar sesión.');
    (req as Request & { sesion: SesionToken }).sesion = sesion;
    next();
  };
}
