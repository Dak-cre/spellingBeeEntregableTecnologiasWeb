import { Link, useLoaderData } from 'react-router-dom';
import { ArrowLeft, MonitorPlay, UserPlus } from 'lucide-react';
import type { concursoLoader } from '../../loaders/concursoLoader';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { InsigniaEstado } from '../../components/comun/InsigniaEstado';
import { DatosConcurso } from '../../components/comun/DatosConcurso';
import { LugarPasado } from '../../components/home/LugarPasado';
import { RondasInfo } from '../../components/comun/RondasInfo';
import { OrdenPase } from '../../components/proyeccion/OrdenPase';

export function DetalleConcurso() {
  const c = useLoaderData<typeof concursoLoader>();
  return (
    <div className="pila-grande">
      <Link to="/concursos" className="enlace chico fila centrado"><ArrowLeft size={16} /> Todos los concursos</Link><div className="encabezado">
        <div><div className="fila centrado"><h2>{c.nombre}</h2><InsigniaEstado estado={c.estado} /></div><p className="tenue">{c.descripcion}</p></div>
        {c.estado === 'en_curso' && <a href="#/proyeccion" target="_blank" rel="noreferrer" className="btn btn-primario"><MonitorPlay size={18} /> Ver en vivo</a>}
        {c.estado === 'programado' && <Link to={`/registro?concurso=${c.id}`} className="btn btn-primario"><UserPlus size={18} /> Inscribirme</Link>}
      </div>
      <DatosConcurso concurso={c} />
      {c.orden.length > 0 && <Tarjeta><OrdenPase orden={c.orden} /></Tarjeta>}
      <RondasInfo />
      {c.podio && (
        <Tarjeta titulo="Ganadores">
          <ol className="podio-pasado">{c.podio.map((g, i) => <LugarPasado key={g.nombre} lugar={i + 1} ganador={g} />)}</ol>
        </Tarjeta>
      )}
    </div>
  );
}
