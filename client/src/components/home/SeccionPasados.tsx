import type { Concurso } from '@shared/tipos';
import { TarjetaPasado } from './TarjetaPasado';
import { Vacio } from '../ui/Vacio';

export function SeccionPasados({ concursos }: { concursos: Concurso[] }) {
  return (
    <section className="seccion" id="concursos-pasados">
      <h3 className="seccion-titulo">Concursos anteriores</h3>
      {!concursos.length && <Vacio texto="Aún no hay concursos finalizados." />}
      <div className="rejilla-auto">
        {concursos.map((c) => <TarjetaPasado key={c.id} concurso={c} />)}
      </div>
    </section>
  );
}
