// Abre/cierra el menú ⋮ de una fila; se cierra al hacer clic fuera o con Escape
import { useEffect, useRef, useState } from 'react';

export function useMenuAcciones() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setAbierto(false); };
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('keydown', tecla); };
  }, [abierto]);
  return { ref, abierto, alternar: () => setAbierto((a) => !a), cerrar: () => setAbierto(false) };
}
