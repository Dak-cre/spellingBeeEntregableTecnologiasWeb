import { createContext, type ReactNode } from 'react';
import { useFetcher } from 'react-router-dom';
import type { Notificacion } from '@shared/tipos';

interface Valor { notificaciones: Notificacion[]; sinLeer: number; marcarLeidas: () => void }
export const NotificacionesCtx = createContext<Valor>({ notificaciones: [], sinLeer: 0, marcarLeidas: () => {} });

/** Avisos para el administrador (candidatos a muerte súbita, palabras agotadas…) */
export function ProveedorNotificaciones({ notificaciones, children }: { notificaciones: Notificacion[]; children: ReactNode }) {
  const fetcher = useFetcher();
  const sinLeer = notificaciones.filter((n) => !n.leida).length;
  const marcarLeidas = () => sinLeer && fetcher.submit({ intent: 'leidas' }, { method: 'post', action: '/admin' });
  return <NotificacionesCtx.Provider value={{ notificaciones, sinLeer, marcarLeidas }}>{children}</NotificacionesCtx.Provider>;
}
