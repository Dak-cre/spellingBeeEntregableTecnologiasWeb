import { useEffect } from 'react';

/** Ejecuta `fn` al presionar una tecla (p. ej. Escape para cerrar) */
export function useTecla(tecla: string, fn: () => void) {
  useEffect(() => {
    const alPresionar = (e: KeyboardEvent) => e.key === tecla && fn();
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [tecla, fn]);
}
