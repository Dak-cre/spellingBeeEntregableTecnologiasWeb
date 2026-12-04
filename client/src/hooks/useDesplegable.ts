import { useEffect, useRef, useState } from 'react';

/** Menú desplegable: se cierra al hacer clic fuera o con Escape */
export function useDesplegable<T extends HTMLElement = HTMLDivElement>() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAbierto(false);
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('keydown', tecla); };
  }, [abierto]);

  return { abierto, ref, alternar: () => setAbierto((a) => !a), cerrar: () => setAbierto(false) };
}
