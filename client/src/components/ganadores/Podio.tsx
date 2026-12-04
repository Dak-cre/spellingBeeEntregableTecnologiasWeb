import type { Participante } from '@shared/tipos';
import { ColumnaPodio } from './ColumnaPodio';

export function Podio({ podio }: { podio: Participante[] }) {
  return (
    <div className="podio">
      {[2, 1, 3].map((lugar) => podio[lugar - 1] && <ColumnaPodio key={lugar} p={podio[lugar - 1]} lugar={lugar} />)}
    </div>
  );
}
