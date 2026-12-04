import { createContext, type ReactNode } from 'react';
import type { Sesion } from '@shared/tipos';

/** Sesión de la pantalla actual (admin o juez), disponible con useSesion() */
export const SesionCtx = createContext<Sesion | null>(null);

export function ProveedorSesion({ sesion, children }: { sesion: Sesion; children: ReactNode }) {
  return <SesionCtx.Provider value={sesion}>{children}</SesionCtx.Provider>;
}
