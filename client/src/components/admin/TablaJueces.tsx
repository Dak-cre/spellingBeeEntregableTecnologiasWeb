import type { Juez } from '@shared/tipos';
import { Tarjeta } from '../ui/Tarjeta';
import { Vacio } from '../ui/Vacio';
import { FilaJuez } from './FilaJuez';

/** Jurado del concurso (pantalla Jueces) */
export function TablaJueces({ lista }: { lista: Juez[] }) {
  return (
    <Tarjeta titulo="Jurado del concurso">
      {!lista.length ? <Vacio texto='Aún no hay jueces. Usa "Agregar juez".' /> : (
        <div className="tabla-envoltura">
          <table className="tabla">
            <thead><tr><th>Juez</th><th>Semblanza</th><th>Código</th><th>Estado</th><th className="num">Acciones</th></tr></thead>
            <tbody>{lista.map((j) => <FilaJuez key={j.id} juez={j} />)}</tbody>
          </table>
        </div>
      )}
    </Tarjeta>
  );
}
