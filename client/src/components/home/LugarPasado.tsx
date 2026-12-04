import type { Ganador } from '@shared/tipos';
import { LUGAR, METAL } from '../../utils/formato';

/** Un renglón del podio de un concurso anterior */
export function LugarPasado({ lugar, ganador }: { lugar: number; ganador: Ganador }) {
  return (
    <li className={`lugar-pasado medalla-${METAL[lugar]}`}>
      <span className="medalla">{lugar}</span>
      <div>
        <strong>{ganador.nombre}</strong>
        <span className="chico tenue">{ganador.escuela}</span>
      </div>
      <span className="lugar-pasado-etiqueta">{LUGAR[lugar]}</span>
    </li>
  );
}
