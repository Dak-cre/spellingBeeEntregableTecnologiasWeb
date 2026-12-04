import type { Participante } from '@shared/tipos';
import { Tarjeta } from '../ui/Tarjeta';
import { Vacio } from '../ui/Vacio';
import { Buscador } from '../comun/Buscador';
import { FilaParticipante } from './FilaParticipante';

/** Lista de inscritos con buscador (pantalla Participantes) */
export function TablaParticipantes({ lista, q }: { lista: Participante[]; q: string }) {
  return (
    <Tarjeta titulo={q ? `Resultados para "${q}" (${lista.length})` : `Lista de inscritos (${lista.length})`} acciones={<Buscador valor={q} placeholder="Nombre, apellido o escuela" />}>
      {!lista.length ? <Vacio texto="No hay participantes que coincidan." /> : (
        <div className="tabla-envoltura">
          <table className="tabla">
            <thead><tr><th>Apellidos</th><th>Nombre(s)</th><th>Escuela</th><th>Estado</th><th className="num">Acciones</th></tr></thead>
            <tbody>{lista.map((p) => <FilaParticipante key={p.id} p={p} />)}</tbody>
          </table>
        </div>
      )}
    </Tarjeta>
  );
}
