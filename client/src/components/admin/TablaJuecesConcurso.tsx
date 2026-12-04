import type { Juez } from '@shared/tipos';
import { Vacio } from '../ui/Vacio';
import { FilaJuezConcurso } from './FilaJuezConcurso';

/** Jueces del concurso: nombre completo, semblanza (opcional) y acciones */
export function TablaJuecesConcurso({ jueces, limite }: { jueces: Juez[]; limite: number }) {
  if (!jueces.length) return <Vacio texto={`Aún no hay jueces. Este concurso necesita ${limite}: usa "Agregar juez".`} />;
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <thead><tr><th>Juez</th><th>Semblanza</th><th className="num">Acciones</th></tr></thead>
        <tbody>{jueces.map((j) => <FilaJuezConcurso key={j.id} juez={j} />)}</tbody>
      </table>
    </div>
  );
}
