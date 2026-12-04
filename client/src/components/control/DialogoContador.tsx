import { Timer } from 'lucide-react';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { Campo } from '../ui/Campo';

/** RF-11: el administrador define el tiempo y arranca el contador */
export function DialogoContador({ segundos }: { segundos: number }) {
  return (
    <DialogoFormulario boton={{ texto: 'Contador', variante: 'contorno', icono: <Timer size={16} /> }} intent="contador" icono={<Timer size={26} />}
      titulo="Iniciar contador" descripcion="Se verá en la proyección y en las pantallas de los jueces." textoGuardar="Iniciar contador">
      {(e) => <Campo name="segundos" etiqueta="Segundos" type="number" min={5} max={600} defaultValue={segundos} error={e.segundos} autoFocus />}
    </DialogoFormulario>
  );
}
