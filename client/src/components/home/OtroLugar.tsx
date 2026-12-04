import type { Ganador } from '@shared/tipos';

/** 2.º o 3.º lugar en la tarjeta de un concurso anterior */
export function OtroLugar({ lugar, ganador }: { lugar: number; ganador: Ganador }) {
  return (
    <span className="otro-lugar" title={ganador.escuela}>
      <b>{lugar}.º</b> {ganador.nombre}
      <small>{ganador.escuela}</small>
    </span>
  );
}
