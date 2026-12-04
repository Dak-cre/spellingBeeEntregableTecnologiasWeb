import { Trash2 } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { Campo } from '../ui/Campo';

/** Borrado permanente del concurso: hay que escribir su nombre y después confirmar */
export function DialogoEliminarConcurso({ concurso: c }: { concurso: Concurso }) {
  return (
    <DialogoFormulario boton={{ texto: 'Eliminar concurso', variante: 'peligro', icono: <Trash2 size={16} />, disabled: c.estado === 'en_curso' }}
      intent="eliminar" ocultos={{ id: c.id, nombre: c.nombre }} icono={<Trash2 size={26} />} titulo="Eliminar concurso de forma permanente"
      descripcion={`Se borrarán "${c.nombre}", sus participantes, jueces, palabras, turnos y calificaciones. No se puede deshacer.`} textoGuardar="Eliminar para siempre"
      confirmacion={{ titulo: '¿Seguro que quieres eliminarlo?', mensaje: 'Es la última confirmación.', textoAceptar: 'Sí, eliminar' }}>
      {(e) => <Campo name="confirmar" etiqueta={`Escribe el nombre del concurso: ${c.nombre}`} error={e.confirmar ?? e.general} autoComplete="off" autoFocus />}
    </DialogoFormulario>
  );
}
