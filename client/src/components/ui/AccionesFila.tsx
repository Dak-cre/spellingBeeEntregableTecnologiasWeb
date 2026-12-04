import type { ReactNode } from 'react';
import { EllipsisVertical } from 'lucide-react';
import { useMenuAcciones } from '../../hooks/useMenuAcciones';

/**
 * Botones de una fila. En pantallas anchas se ven en línea; si no caben
 * (tablet o celular) se agrupan en un menú de tres puntos ⋮.
 * Los botones siguen montados, así sus diálogos de confirmación no se pierden.
 */
export function AccionesFila({ children }: { children: ReactNode }) {
  const m = useMenuAcciones();
  return (
    <div ref={m.ref} className={`acciones-fila ${m.abierto ? 'abierto' : ''}`}>
      <button type="button" className="tres-puntos" onClick={m.alternar} aria-label="Más acciones" aria-expanded={m.abierto}>
        <EllipsisVertical size={18} />
      </button>
      <div className="acciones-lista" onClick={m.cerrar}>{children}</div>
    </div>
  );
}
