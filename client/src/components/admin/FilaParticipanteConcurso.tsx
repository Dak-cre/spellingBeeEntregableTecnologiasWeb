import { Trash2 } from 'lucide-react';
import type { Participante } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { BotonAccion } from '../dialogos/BotonAccion';
import { DialogoParticipante } from './DialogoParticipante';
import { AccionesFila } from '../ui/AccionesFila';

/** Participante en la información del concurso: editar o eliminar de forma permanente */
export function FilaParticipanteConcurso({ p, n }: { p: Participante; n: number }) {
  return (
    <tr className={p.activo ? '' : 'apagada'}>
      <td className="tenue">{n}</td>
      <td className="fuerte">{p.nombre} {p.apellido}</td>
      <td className="tenue">{p.escuela}</td>
      <td>{p.activo ? <Insignia tono="verde">Activo</Insignia> : <Insignia tono="gris">Eliminado R{p.rondaEliminado}</Insignia>}</td>
      <td className="acciones"><AccionesFila>
        <DialogoParticipante p={p} />
        <BotonAccion intent="eliminar" valores={{ id: p.id, tipo: 'participante' }} texto="Eliminar" icono={<Trash2 size={14} />} variante="fantasma" tamano="sm"
          titulo={`¿Eliminar a ${p.nombre} ${p.apellido} de forma permanente?`} mensaje="Se borra de la base de datos junto con sus turnos y calificaciones. No se puede deshacer." textoAceptar="Sí, eliminar" peligro />
      </AccionesFila></td>
    </tr>
  );
}
