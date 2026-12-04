import { Link } from 'react-router-dom';
import { Pencil, Play, Square } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { BotonAccion } from '../dialogos/BotonAccion';

/** Activar (programado) · Detener (en curso) · Editar. Se usa en el panel y en la información del concurso. */
export function AccionesConcurso({ concurso: c, accion }: { concurso: Concurso; accion?: string }) {
  return (
    <>
      {c.estado === 'programado' && <BotonAccion intent="activar" valores={{ id: c.id }} accion={accion} texto="Activar" icono={<Play size={14} />} variante="exito" tamano="sm"
        titulo={`¿Activar "${c.nombre}"?`} mensaje="Pasará a ser el concurso en curso; si había otro en curso, se detiene." textoAceptar="Activar" />}
      {c.estado === 'en_curso' && <BotonAccion intent="detener" valores={{ id: c.id }} accion={accion} texto="Detener" icono={<Square size={14} />} variante="peligro" tamano="sm"
        titulo={`¿Detener "${c.nombre}"?`} mensaje="Dejará de ser el concurso en curso (no es una pausa). La proyección y los jueces se quedan sin concurso hasta que actives uno. Lo jugado se conserva." textoAceptar="Sí, detener" peligro />}
      {c.estado !== 'finalizado' && <Link to={`/admin/concursos/${c.id}/editar`} className="btn btn-contorno btn-sm"><Pencil size={14} /> Editar</Link>}
    </>
  );
}
