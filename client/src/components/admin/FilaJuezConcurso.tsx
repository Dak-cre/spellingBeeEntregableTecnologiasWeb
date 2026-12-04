import type { Juez } from '@shared/tipos';
import { AccionesFila } from '../ui/AccionesFila';
import { AccionesJuez } from './AccionesJuez';

/** Juez en la información del concurso: editar, nuevo código o eliminar */
export function FilaJuezConcurso({ juez: j }: { juez: Juez }) {
  return (
    <tr>
      <td className="fuerte">{j.nombre}</td>
      <td className="tenue semblanza-celda">{j.semblanza || 'Sin semblanza'}</td>
      <td className="acciones"><AccionesFila><AccionesJuez juez={j} conAusente={false} /></AccionesFila></td>
    </tr>
  );
}
