// =====================================================================
//  Manejo de errores de la API. Todas las respuestas de error tienen
//  la forma { ok: false, mensaje, errores?, requiereConfirmacion? }.
// =====================================================================
import type { ErrorRequestHandler } from 'express';
import type { z } from 'zod';
import { ErrorRegla } from '../../shared/logica/errores';

/** Error con código HTTP (404 no encontrado, 401 sin sesión, 403 sin permiso…) */
export class ErrorHttp extends Error {
  estado: number;
  constructor(estado: number, mensaje: string) {
    super(mensaje);
    this.estado = estado;
  }
}

/** Valida datos con un esquema zod; si falla lanza ErrorRegla con los errores por campo */
export function validar<S extends z.ZodType>(esquema: S, datos: unknown): z.output<S> {
  const r = esquema.safeParse(datos ?? {});
  if (r.success) return r.data;
  const errores = Object.fromEntries(r.error.issues.map((i) => [String(i.path[0] ?? 'general'), i.message]));
  throw new ErrorRegla('Revisa los campos marcados.', { errores });
}

/** Último middleware: convierte cualquier error en una respuesta JSON */
export const manejarErrores: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ErrorRegla) {
    res.status(err.requiereConfirmacion ? 409 : 400).json({ ok: false, mensaje: err.message, errores: err.errores, requiereConfirmacion: err.requiereConfirmacion });
  } else if (err instanceof ErrorHttp) {
    res.status(err.estado).json({ ok: false, mensaje: err.message });
  } else if (err?.code === '23505') {   // violación de UNIQUE en PostgreSQL
    res.status(400).json({ ok: false, mensaje: 'Ese registro ya existe.' });
  } else {
    console.error(err);
    res.status(500).json({ ok: false, mensaje: 'Ocurrió un error en el servidor. Intenta de nuevo.' });
  }
};
