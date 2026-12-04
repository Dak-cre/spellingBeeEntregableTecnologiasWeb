import { Link, useLoaderData } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { concursoDetalleLoader } from '../../loaders/concursoDetalleLoader';
import { ConConcurso } from '../../contextos/ConcursoElegidoContexto';
import { Encabezado } from '../../components/ui/Encabezado';
import { InsigniaEstado } from '../../components/comun/InsigniaEstado';
import { DatosConcurso } from '../../components/comun/DatosConcurso';
import { AccionesConcurso } from '../../components/admin/AccionesConcurso';
import { ResumenConcurso } from '../../components/admin/ResumenConcurso';
import { SeccionesConcurso } from '../../components/admin/SeccionesConcurso';
import { ZonaPeligro } from '../../components/admin/ZonaPeligro';

/** Información de un concurso (cualquiera): datos, totales, participantes/jueces/palabras y borrado permanente */
export function ConcursoDetalle() {
  const d = useLoaderData<typeof concursoDetalleLoader>();
  const c = d.concurso;
  return (
    <ConConcurso id={c.id}>
      <div className="pila-grande">
        <Link to="/admin" className="enlace chico fila centrado"><ArrowLeft size={16} /> Volver al panel</Link>
        <Encabezado titulo={c.nombre} subtitulo={c.descripcion || 'Información del concurso'} acciones={<><InsigniaEstado estado={c.estado} /><AccionesConcurso concurso={c} /></>} />
        <DatosConcurso concurso={c} />
        <ResumenConcurso d={d} />
        <SeccionesConcurso d={d} />
        <ZonaPeligro concurso={c} />
      </div>
    </ConConcurso>
  );
}
