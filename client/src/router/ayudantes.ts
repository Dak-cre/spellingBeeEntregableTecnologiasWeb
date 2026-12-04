// =====================================================================
//  Ayudantes para loaders y actions del router de datos.
//    formulario(request)        → datos del <Form> como objeto
//    requiereRol('admin')       → sin sesión, manda a iniciar sesión
//    validar(esquema, datos)    → valida con zod antes de llamar a la API
//    responder(fn)              → convierte el resultado en { ok, mensaje, errores }
//    despacharIntent(request,…) → elige la action según el campo oculto "intent"
// =====================================================================
import { redirect } from 'react-router-dom';
import type { z } from 'zod';
import type { Respuesta, Rol } from '@shared/tipos';
import { ErrorApi, type Ok } from '../api/cliente';
import { leerSesion } from '../utils/sesion';

/** Firma de las actions con nombre: reciben los datos del formulario y devuelven el mensaje (o la respuesta) */
export type Accion = (datos: Record<string, string>) => Promise<string | Ok>;

export const formulario = async (request: Request) => Object.fromEntries(await request.formData()) as Record<string, string>;

export function requiereRol(rol: Rol) {
  const s = leerSesion();
  if (s?.sesion.rol !== rol) throw redirect(rol === 'admin' ? '/login' : '/jueces');
  return s.sesion;
}

export function validar<S extends z.ZodType>(esquema: S, datos: unknown): z.output<S> {
  const r = esquema.safeParse(datos);
  if (r.success) return r.data;
  const errores = Object.fromEntries(r.error.issues.map((i) => [String(i.path[0] ?? 'general'), i.message]));
  throw new ErrorApi('Revisa los campos marcados.', errores);
}

export async function responder(fn: () => Promise<string | Ok>): Promise<Respuesta> {
  try {
    const r = await fn();
    return typeof r === 'string' ? { ok: true, mensaje: r } : r;
  } catch (err) {
    if (err instanceof ErrorApi) return { ok: false, mensaje: err.message, errores: err.errores, requiereConfirmacion: err.requiereConfirmacion };
    if (err instanceof Response) throw err;
    return { ok: false, mensaje: 'Ocurrió un error inesperado. Intenta de nuevo.' };
  }
}

export async function despacharIntent(request: Request, acciones: Record<string, Accion>) {
  const datos = await formulario(request);
  const fn = acciones[datos.intent];
  return responder(() => (fn ? fn(datos) : Promise.reject(new ErrorApi('Acción desconocida'))));
}

export const forzar = (d: Record<string, string>) => d.forzar === 'true';
