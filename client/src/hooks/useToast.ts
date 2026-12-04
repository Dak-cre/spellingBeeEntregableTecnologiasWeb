import { createContext, useContext } from 'react';

export type TipoAviso = 'exito' | 'error' | 'info';
export const ToastCtx = createContext<(texto: string, tipo?: TipoAviso) => void>(() => {});

/** Muestra un aviso emergente: avisar('Guardado', 'exito') */
export const useToast = () => useContext(ToastCtx);
