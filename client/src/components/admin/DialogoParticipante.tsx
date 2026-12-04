import { Pencil, UserPlus } from 'lucide-react';
import type { Participante } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { CamposParticipante } from '../comun/CamposParticipante';

/** Registrar (sin `p`) o editar un participante en un diálogo */
export function DialogoParticipante({ p, deshabilitado }: { p?: Participante; deshabilitado?: boolean }) {
  const confirmacion = p && { titulo: `¿Guardar los cambios de ${p.nombre} ${p.apellido}?`, mensaje: 'Se actualizarán su nombre y escuela en todas las pantallas.' };
  const boton = p
    ? { texto: 'Editar', variante: 'contorno' as const, tamano: 'sm' as const, icono: <Pencil size={14} /> }
    : { texto: 'Agregar participante', icono: <UserPlus size={18} />, disabled: deshabilitado, title: deshabilitado ? 'El concurso ya inició' : undefined };
  return (
    <DialogoFormulario boton={boton} intent={p ? 'editar' : 'registrar'} ocultos={{ id: p?.id, tipo: 'participante' }} confirmacion={confirmacion} icono={<UserPlus size={26} />}
      titulo={p ? 'Editar participante' : 'Agregar participante'} descripcion="Los tres campos son obligatorios."
      textoGuardar={p ? 'Guardar cambios' : 'Registrar participante'}>
      {(errores) => <CamposParticipante errores={errores} inicial={p} />}
    </DialogoFormulario>
  );
}
