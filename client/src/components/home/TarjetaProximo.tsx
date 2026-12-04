import { Link } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { fechaLarga } from '../../utils/formato';

export function TarjetaProximo({ concurso }: { concurso: Concurso }) {
  return (
    <article className="tarjeta tarjeta-concurso">
      <div className="fila entre centrado">
        <h4>{concurso.nombre}</h4>
        <Insignia tono="oro">Inscripciones abiertas</Insignia>
      </div>
      <p className="tenue meta"><CalendarDays size={15} /> {fechaLarga(concurso.fecha)} · {concurso.hora}</p>
      <p className="tenue meta"><MapPin size={15} /> {concurso.sede}</p>
      <Link to={`/concursos/${concurso.id}`} className="btn btn-contorno btn-ancho">Más información</Link>
    </article>
  );
}
