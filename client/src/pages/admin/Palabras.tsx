import { useLoaderData } from 'react-router-dom';
import { NOMBRE_NIVEL, OPCIONES_NIVEL } from '@shared/tipos';
import type { palabrasLoader } from '../../loaders/palabrasLoader';
import { ConConcurso } from '../../contextos/ConcursoElegidoContexto';
import { Encabezado } from '../../components/ui/Encabezado';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { Pestanas } from '../../components/comun/Pestanas';
import { SelectorConcurso } from '../../components/comun/SelectorConcurso';
import { DialogoPalabras } from '../../components/admin/DialogoPalabras';
import { DialogoImportar } from '../../components/admin/DialogoImportar';
import { AvisosBanco } from '../../components/admin/AvisosBanco';
import { ChipPalabra } from '../../components/admin/ChipPalabra';

/** Banco de palabras de cualquier concurso no finalizado: se prepara antes de iniciar */
export function Palabras() {
  const d = useLoaderData<typeof palabrasLoader>(), pestanas = OPCIONES_NIVEL.map((o) => ({ ...o, extra: d.libres[o.valor] }));
  return (
    <ConConcurso id={d.concurso.id}>
      <div className="pila-grande">
        <Encabezado titulo="Banco de palabras" subtitulo="Fácil → ronda 1 · Intermedia → ronda 2 · Difícil → ronda 3"
          acciones={<><SelectorConcurso actual={d.concurso.id} concursos={d.concursos} /><DialogoImportar otros={d.otros} /><DialogoPalabras nivel={d.nivel} /></>} />
        <AvisosBanco libres={d.libres} activos={d.activos} />
        <Pestanas param="nivel" opciones={pestanas} inicial="facil" />
        <Tarjeta titulo={`${NOMBRE_NIVEL[d.nivel]}: ${d.palabras.length} palabras (${d.libres[d.nivel]} disponibles)`}>
          <div className="chips chips-palabras">{d.palabras.map((w) => <ChipPalabra key={w.id} palabra={w} />)}</div>
        </Tarjeta>
      </div>
    </ConConcurso>
  );
}
