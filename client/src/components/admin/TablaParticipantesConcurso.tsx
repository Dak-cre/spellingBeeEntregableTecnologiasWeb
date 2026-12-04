import type { Participante } from '@shared/tipos';
import { Vacio } from '../ui/Vacio';
import { FilaParticipanteConcurso } from './FilaParticipanteConcurso';

/** Todos los participantes de este concurso (no sólo del concurso en curso) */
export function TablaParticipantesConcurso({ participantes }: { participantes: Participante[] }) {
  if (!participantes.length) return <Vacio texto='Este concurso todavía no tiene participantes. Usa "Agregar participante".' />;
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <thead><tr><th>#</th><th>Participante</th><th>Escuela</th><th>Estado</th><th className="num">Acciones</th></tr></thead>
        <tbody>{participantes.map((p, i) => <FilaParticipanteConcurso key={p.id} p={p} n={i + 1} />)}</tbody>
      </table>
    </div>
  );
}
