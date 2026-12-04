import { Trash2 } from 'lucide-react';
import type { Participante } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { BotonAccion } from '../dialogos/BotonAccion';
import { DialogoParticipante } from './DialogoParticipante';
import { AccionesFila } from '../ui/AccionesFila';

export function FilaParticipante({ p }: { p: Participante }) {
  return (
    <tr className={p.activo ? '' : 'apagada'}>
      <td className="fuerte">{p.apellido}</td>
      <td>{p.nombre}</td>
      <td className="tenue">{p.escuela}</td>
      <td>{p.activo ? <Insignia tono="verde">Activo</Insignia> : <Insignia tono="gris">Eliminado R{p.rondaEliminado}</Insignia>}{p.motivo && <span className="tenue chico"> {p.motivo}</span>}</td>
      <td className="acciones"><AccionesFila>
        <DialogoParticipante p={p} />
        <BotonAccion intent="eliminar" valores={{ id: p.id, tipo: 'participante' }} texto="Eliminar" icono={<Trash2 size={15} />} variante="fantasma" tamano="sm"
          titulo={`¿Borrar a ${p.nombre} ${p.apellido}?`} mensaje="Se quitará de la lista y de los turnos del concurso. No se puede deshacer." textoAceptar="Borrar" peligro />
      </AccionesFila></td>
    </tr>
  );
}
