import type { Juez } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { LockKeyhole } from 'lucide-react';
import { AccionesJuez } from './AccionesJuez';
import { AccionesFila } from '../ui/AccionesFila';
import { CodigoCopiable } from './CodigoCopiable';

const iniciales = (n: string) => n.replace(/^(Mtra?|Prof|Dra?)\.\s*/, '').split(' ').slice(0, 2).map((x) => x[0]).join('');

export function FilaJuez({ juez: j }: { juez: Juez }) {
  return (
    <tr className={j.activo ? '' : 'apagada'}>
      <td><div className="fila centrado"><span className="avatar">{iniciales(j.nombre)}</span><strong>{j.nombre}</strong></div></td>
      <td className="tenue semblanza-celda">{j.semblanza || 'Sin semblanza'}</td>
      {/* <td className="tenue"><LockKeyhole size={14} /> Cifrado</td> */}
      <td>{j.codigo ? <CodigoCopiable codigo={j.codigo} /> : <span className="tenue">Genera uno nuevo</span>}</td>
      <td>{j.activo ? <Insignia tono="verde">Activo</Insignia> : <Insignia tono="gris">Ausente</Insignia>}</td>
      <td className="acciones"><AccionesFila><AccionesJuez juez={j} /></AccionesFila></td>
    </tr>
  );
}
