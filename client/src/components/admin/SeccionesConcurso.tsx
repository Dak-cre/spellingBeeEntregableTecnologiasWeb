import { useSearchParams } from 'react-router-dom';
import type { DetalleConcurso } from '../../api/admin';
import { Tarjeta } from '../ui/Tarjeta';
import { SelectorDeslizante } from '../ui/SelectorDeslizante';
import { DialogoParticipante } from './DialogoParticipante';
import { DialogoJuez } from './DialogoJuez';
import { DialogoPalabras } from './DialogoPalabras';
import { TablaParticipantesConcurso } from './TablaParticipantesConcurso';
import { TablaJuecesConcurso } from './TablaJuecesConcurso';
import { PalabrasConcurso } from './PalabrasConcurso';

/** Participantes · Jueces · Palabras con un selector deslizante; el botón "Agregar…" cambia con la pestaña */
export function SeccionesConcurso({ d }: { d: DetalleConcurso }) {
  const [busqueda, setBusqueda] = useSearchParams();
  const ver = busqueda.get('ver') ?? 'participantes';
  const total = Object.values(d.palabras).reduce((s, n) => s + n.total, 0);
  const opciones = [{ valor: 'participantes', texto: 'Participantes', extra: d.participantes.length }, { valor: 'jueces', texto: 'Jueces', extra: d.jueces.length }, { valor: 'palabras', texto: 'Palabras', extra: total }];
  const agregar = { participantes: <DialogoParticipante />, jueces: <DialogoJuez />, palabras: <DialogoPalabras nivel="facil" /> }[ver];
  return (
    <Tarjeta>
      <div className="barra-secciones">
        <SelectorDeslizante opciones={opciones} valor={ver} alCambiar={(v) => setBusqueda({ ver: v }, { replace: true })} />
        {agregar}
      </div>
      {ver === 'participantes' && <TablaParticipantesConcurso participantes={d.participantes} />}
      {ver === 'jueces' && <TablaJuecesConcurso jueces={d.jueces} limite={d.concurso.numJueces} />}
      {ver === 'palabras' && <PalabrasConcurso palabras={d.palabras} concursoId={d.concurso.id} />}
    </Tarjeta>
  );
}
