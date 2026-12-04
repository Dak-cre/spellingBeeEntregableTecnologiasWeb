import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';

/** Antes de cerrar la ronda final: los sobres todavía no existen */
export function SinPodio() {
  return (
    <div className="pila centrado-texto">
      <p className="tenue">Los sobres aparecen cuando se cierra la ronda final.</p>
      <div className="fila envolver centrar">
        <Link to="/admin/control" className="btn btn-contorno"><Radio size={16} /> Ir al control en vivo</Link>
      </div>
    </div>
  );
}
