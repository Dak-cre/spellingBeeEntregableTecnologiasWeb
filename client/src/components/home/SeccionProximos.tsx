import type { Concurso } from '@shared/tipos';
import { TarjetaProximo } from './TarjetaProximo';
import { Vacio } from '../ui/Vacio';

export function SeccionProximos({ concursos }: { concursos: Concurso[] }) {
  return (
    <section className="seccion" id="proximos-concursos">
      <h3 className="seccion-titulo">Próximos concursos</h3>
      {!concursos.length && <Vacio texto="Por ahora no hay concursos programados." />}
      <div className="rejilla-auto">
        {concursos.map((c) => <TarjetaProximo key={c.id} concurso={c} />)}
      </div>
    </section>
  );
}
