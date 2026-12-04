import { BookOpen, Flag, Scale, Users } from 'lucide-react';
import type { DetalleConcurso } from '../../api/admin';
import { TarjetaEstadistica } from './TarjetaEstadistica';

/** Totales del concurso: inscritos (y límite), jueces, palabras y ronda */
export function ResumenConcurso({ d }: { d: DetalleConcurso }) {
  const limite = d.concurso.limiteParticipantes;
  const palabras = Object.values(d.palabras).reduce((s, n) => s + n.total, 0);
  return (
    <div className="rejilla-4">
      <TarjetaEstadistica icono={<Users />} valor={`${d.participantes.length}${limite ? ` / ${limite}` : ''}`} texto={limite ? 'Inscritos / límite' : 'Inscritos (sin límite)'} />
      <TarjetaEstadistica icono={<Scale />} valor={`${d.jueces.length} / ${d.concurso.numJueces}`} texto="Jueces registrados" />
      <TarjetaEstadistica icono={<BookOpen />} valor={palabras} texto="Palabras en el banco" />
      <TarjetaEstadistica icono={<Flag />} valor={d.ronda ? `Ronda ${d.ronda}` : 'Sin iniciar'} texto="Avance" />
    </div>
  );
}
