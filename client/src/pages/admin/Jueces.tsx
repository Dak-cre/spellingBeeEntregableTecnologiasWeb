import { useLoaderData } from 'react-router-dom';
import type { juecesLoader } from '../../loaders/juecesLoader';
import { ConConcurso } from '../../contextos/ConcursoElegidoContexto';
import { Encabezado } from '../../components/ui/Encabezado';
import { SelectorConcurso } from '../../components/comun/SelectorConcurso';
import { BotonAccion } from '../../components/dialogos/BotonAccion';
import { DialogoJuez } from '../../components/admin/DialogoJuez';
import { ResumenJueces } from '../../components/admin/ResumenJueces';
import { TablaJueces } from '../../components/admin/TablaJueces';

/** Jueces de cualquier concurso no finalizado (se eligen arriba) */
export function Jueces() {
  const d = useLoaderData<typeof juecesLoader>();
  const presentar = d.concurso.estado === 'en_curso' && <BotonAccion intent="vista" valores={{ vista: 'jueces' }} accion="/admin/control" texto="Presentar en proyección" variante="contorno"
    titulo="¿Mostrar las semblanzas en la proyección?" mensaje="El público verá el nombre y la semblanza de los jueces activos." textoAceptar="Mostrar" />;
  return (
    <ConConcurso id={d.concurso.id}>
      <div className="pila-grande">
        <Encabezado titulo="Jueces" subtitulo='Entran con su código en "Acceso para jueces". El código sólo se muestra al crearlo o regenerarlo.'
          acciones={<><SelectorConcurso actual={d.concurso.id} concursos={d.concursos} />{presentar}<DialogoJuez /></>} />
        <ResumenJueces lista={d.lista} limite={d.limite} />
        <TablaJueces lista={d.lista} />
      </div>
    </ConConcurso>
  );
}
