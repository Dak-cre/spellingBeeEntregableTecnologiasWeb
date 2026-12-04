import { Check, Clock } from 'lucide-react';
import type { Juez } from '@shared/tipos';
import { BarraProgreso } from '../ui/BarraProgreso';

/** RF-09: cuántos jueces activos ya calificaron el turno */
export function ProgresoVotos({ jueces, faltan }: { jueces: Juez[]; faltan: string[] }) {
  const votaron = jueces.length - faltan.length;
  return (
    <div className="pila-chica">
      <BarraProgreso valor={votaron} total={jueces.length} texto={`${votaron} de ${jueces.length} jueces han calificado`} />
      <div className="chips">
        {jueces.map((j) => {
          const falta = faltan.includes(j.nombre);
          return <span key={j.id} className={`chip ${falta ? '' : 'chip-ok'}`}>{falta ? <Clock size={14} /> : <Check size={14} />} {j.nombre}</span>;
        })}
      </div>
    </div>
  );
}
