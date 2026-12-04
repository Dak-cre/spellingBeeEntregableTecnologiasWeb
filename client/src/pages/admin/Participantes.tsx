import { useLoaderData } from 'react-router-dom';
import type { participantesLoader } from '../../loaders/participantesLoader';
import { ConConcurso } from '../../contextos/ConcursoElegidoContexto';
import { Encabezado } from '../../components/ui/Encabezado';
import { SelectorConcurso } from '../../components/comun/SelectorConcurso';
import { DialogoParticipante } from '../../components/admin/DialogoParticipante';
import { ResumenParticipantes } from '../../components/admin/ResumenParticipantes';
import { TablaParticipantes } from '../../components/admin/TablaParticipantes';

/** Participantes de cualquier concurso no finalizado (se eligen arriba) */
export function Participantes() {
  const d = useLoaderData<typeof participantesLoader>();
  const subtitulo = `${d.enCurso ? 'La ronda ya inició: inscripciones cerradas' : 'Registra y administra a los alumnos'} · cupo ${d.limite ?? 'ilimitado'}`;
  return (
    <ConConcurso id={d.concurso.id}>
      <div className="pila-grande">
        <Encabezado titulo="Participantes" subtitulo={subtitulo} acciones={<><SelectorConcurso actual={d.concurso.id} concursos={d.concursos} /><DialogoParticipante deshabilitado={d.enCurso} /></>} />
        <ResumenParticipantes totales={d.totales} />
        <TablaParticipantes lista={d.lista} q={d.q} />
      </div>
    </ConConcurso>
  );
}
