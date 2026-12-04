import { KeyRound } from 'lucide-react';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { CampoPassword } from '../ui/CampoPassword';

/** Cambiar la contraseña de la cuenta con la que entraste */
export function DialogoPassword() {
  return (
    <DialogoFormulario boton={{ texto: 'Cambiar mi contraseña', variante: 'contorno', icono: <KeyRound size={17} /> }} intent="password" icono={<KeyRound size={26} />}
      titulo="Cambiar mi contraseña" textoGuardar="Guardar contraseña" accion="/admin/administradores">
      {(e) => (
        <>
          <CampoPassword name="actual" etiqueta="Contraseña actual *" error={e.actual} autoComplete="current-password" autoFocus />
          <CampoPassword name="password" etiqueta="Nueva contraseña * (mínimo 8)" error={e.password} autoComplete="new-password" />
          <CampoPassword name="confirmar" etiqueta="Confirmar nueva contraseña *" error={e.confirmar} autoComplete="new-password" />
        </>
      )}
    </DialogoFormulario>
  );
}
