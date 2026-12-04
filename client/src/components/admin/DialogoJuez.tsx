import { Pencil, UserPlus } from 'lucide-react';
import type { Juez } from '@shared/tipos';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { CamposJuez } from './CamposJuez';

/** Agregar (sin `juez`) o editar un juez: nombre completo y semblanza opcional */
export function DialogoJuez({ juez }: { juez?: Juez }) {
  const boton = juez
    ? { texto: 'Editar', variante: 'contorno' as const, tamano: 'sm' as const, icono: <Pencil size={14} /> }
    : { texto: 'Agregar juez', icono: <UserPlus size={18} /> };
  return (
    <DialogoFormulario boton={boton} intent={juez ? 'editar' : 'registrar'} ocultos={{ id: juez?.id, tipo: 'juez' }} icono={<UserPlus size={26} />}
      titulo={juez ? 'Editar juez' : 'Agregar juez'} textoGuardar={juez ? 'Guardar cambios' : 'Registrar juez'}
      descripcion={juez ? 'Nombre completo y semblanza (opcional).' : 'Nombre completo y semblanza (opcional). Al registrarlo se genera su código de acceso.'}>
      {(errores) => <CamposJuez errores={errores} juez={juez} />}
    </DialogoFormulario>
  );
}
