import { Link } from 'react-router-dom';
import { Info, Trash2 } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { fechaLarga } from '../../utils/formato';
import { InsigniaEstado } from '../comun/InsigniaEstado';
import { BotonAccion } from '../dialogos/BotonAccion';
import { AccionesConcurso } from './AccionesConcurso';
import { AccionesFila } from '../ui/AccionesFila';

/** Renglón de la tabla de concursos del panel */
export function FilaConcursoAdmin({ concurso: c }: { concurso: Concurso }) {
  return (
    <tr>
      <td className="fuerte"><Link to={`/admin/concursos/${c.id}`} className="enlace-fila">{c.nombre}</Link></td>
      <td className="tenue">{fechaLarga(c.fecha)}{c.hora && ` · ${c.hora}`}</td>
      <td className="num" data-etiqueta="Jueces">{c.numJueces}</td>
      <td className="num" data-etiqueta="Participantes">{c.inscritos ?? 0} / {c.limiteParticipantes ?? '∞'}</td>
      <td><InsigniaEstado estado={c.estado} /></td>
      <td className="acciones"><AccionesFila>
        <Link to={`/admin/concursos/${c.id}`} className="btn btn-contorno btn-sm"><Info size={14} /> Ver</Link>
        <AccionesConcurso concurso={c} />
        {c.estado !== 'en_curso' && <BotonAccion intent="eliminar" valores={{ id: c.id }} texto="Eliminar" icono={<Trash2 size={15} />} variante="fantasma" tamano="sm"
          titulo={`¿Eliminar "${c.nombre}" para siempre?`} mensaje="Se borran sus participantes, jueces, palabras y calificaciones. No se puede deshacer." textoAceptar="Eliminar" peligro />}
      </AccionesFila></td>
    </tr>
  );
}
