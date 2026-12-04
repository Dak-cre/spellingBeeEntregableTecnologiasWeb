import type { Participante } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { METAL } from '../../utils/formato';

export function ColumnaPodio({ p, lugar }: { p: Participante; lugar: number }) {
  return (
    <div className={`podio-col podio-${METAL[lugar]}`}>
      <strong className="podio-nombre">{nombreCompleto(p)}</strong>
      <span className="podio-escuela">{p.escuela}</span>
      <div className="podio-bloque">{lugar}</div>
    </div>
  );
}
