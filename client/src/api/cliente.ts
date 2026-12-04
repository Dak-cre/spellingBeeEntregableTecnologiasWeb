// =====================================================================
//  Cliente HTTP para la API (/api). Agrega el token de sesión y
//  convierte los errores:
//   - lecturas (GET) que fallan → Response (la muestra la página de error)
//   - cambios (POST/PUT/DELETE) → ErrorApi con mensaje y errores por campo
//   - 401 (sesión vencida) → cierra la sesión y manda a iniciar sesión
// =====================================================================
import { redirect } from 'react-router-dom';
import type { Respuesta } from '@shared/tipos';
import { cerrarSesion, leerSesion } from '../utils/sesion';

export class ErrorApi extends Error {
  errores?: Record<string, string>;
  requiereConfirmacion: boolean;
  constructor(mensaje: string, errores?: Record<string, string>, requiereConfirmacion = false) {
    super(mensaje);
    this.errores = errores;
    this.requiereConfirmacion = requiereConfirmacion;
  }
}

type Metodo = 'GET' | 'POST' | 'PUT' | 'DELETE';

async function pedir<T>(metodo: Metodo, ruta: string, datos?: unknown): Promise<T> {
  const s = leerSesion();
  let r: globalThis.Response;
  try {
    r = await fetch(`/api${ruta}`, {
      method: metodo,
      headers: { 'Content-Type': 'application/json', ...(s ? { Authorization: `Bearer ${s.token}` } : {}) },
      body: datos === undefined ? undefined : JSON.stringify(datos),
    });
  } catch {
    if (metodo === 'GET') throw new Response('No hay conexión con el servidor.', { status: 503 });
    throw new ErrorApi('No hay conexión con el servidor. Revisa que esté encendido.');
  }
  const cuerpo = await r.json().catch(() => null);
  if (r.status === 401 && s) { cerrarSesion(); throw redirect(s.sesion.rol === 'juez' ? '/jueces' : '/login'); }
  if (r.ok) return cuerpo as T;
  const mensaje = cuerpo?.mensaje ?? 'Ocurrió un error. Intenta de nuevo.';
  if (metodo === 'GET') throw new Response(mensaje, { status: r.status });
  throw new ErrorApi(mensaje, cuerpo?.errores, cuerpo?.requiereConfirmacion);
}

/** Respuesta de un cambio: { ok, mensaje, codigo? } */
export type Ok = Extract<Respuesta, { ok: true }>;

export const obtener = <T>(ruta: string) => pedir<T>('GET', ruta);
export const enviar = (ruta: string, datos: unknown = {}) => pedir<Ok>('POST', ruta, datos);
export const actualizar = (ruta: string, datos: unknown) => pedir<Ok>('PUT', ruta, datos);
export const borrar = (ruta: string) => pedir<Ok>('DELETE', ruta);
