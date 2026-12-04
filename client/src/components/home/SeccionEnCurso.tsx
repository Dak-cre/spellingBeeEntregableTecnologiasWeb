import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, MonitorPlay } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { fechaLarga } from '../../utils/formato';

export function SeccionEnCurso({ concurso }: { concurso?: Concurso }) {
  if (!concurso) return null;
  return (
    <section className="seccion" id="concurso-en-curso">
      <h3 className="seccion-titulo">Concurso en curso</h3>
      <div className="tarjeta tarjeta-destacada en-curso">
        <div>
          <div className="fila centrado"><h3>{concurso.nombre}</h3><Insignia tono="verde" pulso>En vivo</Insignia></div>
          <p className="tenue meta"><CalendarDays size={15} /> {fechaLarga(concurso.fecha)} · {concurso.hora} <MapPin size={15} /> {concurso.sede}</p>
        </div>
        <div className="fila envolver">
          <Link to={`/concursos/${concurso.id}`} className="btn btn-contorno">Detalles</Link>
          <a href="#/proyeccion" target="_blank" rel="noreferrer" className="btn btn-primario"><MonitorPlay size={18} /> Ver proyección en vivo</a>
        </div>
      </div>
    </section>
  );
}
