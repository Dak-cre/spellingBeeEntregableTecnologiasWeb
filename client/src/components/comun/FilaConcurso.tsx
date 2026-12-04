import { Link } from 'react-router-dom';
import type { Concurso } from '@shared/tipos';
import { fechaLarga } from '../../utils/formato';
import { InsigniaEstado } from './InsigniaEstado';

export function FilaConcurso({ concurso: c }: { concurso: Concurso }) {
  return (
    <tr>
      <td><Link to={`/concursos/${c.id}`} className="fuerte enlace-fila">{c.nombre}</Link></td>
      <td className="tenue">{fechaLarga(c.fecha)} · {c.hora}</td>
      <td className="tenue">{c.sede}</td>
      <td>{c.podio ? `${c.podio[0].nombre} (${c.podio[0].escuela})` : '—'}</td>
      <td><InsigniaEstado estado={c.estado} /></td>
      <td className="num"><Link to={`/concursos/${c.id}`} className="btn btn-contorno btn-sm">Ver detalles</Link></td>
    </tr>
  );
}
