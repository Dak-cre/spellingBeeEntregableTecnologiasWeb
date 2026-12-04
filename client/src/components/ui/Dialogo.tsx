import { useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useTecla } from '../../hooks/useTecla';

interface Props { titulo: string; descripcion?: string; icono?: ReactNode; peligro?: boolean; alCerrar: () => void; children?: ReactNode }

/** Alert dialog con efecto de cristal (fondo desenfocado y panel translúcido) */
export function Dialogo({ titulo, descripcion, icono, peligro, alCerrar, children }: Props) {
  const id = useId();
  useTecla('Escape', alCerrar);
  return createPortal(
    <div className="dialogo-fondo" onMouseDown={alCerrar}>
      <div className={`dialogo ${peligro ? 'dialogo-peligro' : ''}`} role="alertdialog" aria-modal aria-labelledby={id} onMouseDown={(e) => e.stopPropagation()}>
        <button className="dialogo-cerrar" onClick={alCerrar} aria-label="Cerrar"><X size={18} /></button>
        {icono && <div className="dialogo-icono">{icono}</div>}
        <h3 id={id}>{titulo}</h3>
        {descripcion && <p className="dialogo-descripcion">{descripcion}</p>}
        {children}
      </div>
    </div>,
    document.body,
  );
}
