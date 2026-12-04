import type { Concurso } from '@shared/tipos';
import { DialogoEliminarConcurso } from './DialogoEliminarConcurso';

/** Recuadro rojo para eliminar el concurso de forma permanente */
export function ZonaPeligro({ concurso: c }: { concurso: Concurso }) {
  return (
    <div className="zona-peligro">
      <div>
        <strong>Zona de peligro</strong>
        <p className="tenue">{c.estado === 'en_curso' ? 'Para eliminarlo, primero deténlo.' : 'Borra el concurso y todo lo relacionado para siempre.'}</p>
      </div>
      <DialogoEliminarConcurso concurso={c} />
    </div>
  );
}
