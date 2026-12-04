import { AtSign, ShieldPlus, User } from 'lucide-react';
import { DialogoFormulario } from '../dialogos/DialogoFormulario';
import { Campo } from '../ui/Campo';
import { CampoPassword } from '../ui/CampoPassword';

/** Nueva cuenta de administrador (la contraseña se guarda cifrada en el servidor) */
export function DialogoAdmin() {
  return (
    <DialogoFormulario boton={{ texto: 'Nuevo administrador', icono: <ShieldPlus size={18} /> }} intent="registrar" icono={<ShieldPlus size={26} />}
      titulo="Nuevo administrador" descripcion="Podrá entrar al panel con su usuario y contraseña." textoGuardar="Crear cuenta">
      {(e) => (
        <>
          <Campo name="nombre" etiqueta="Nombre completo *" icono={<User size={18} />} error={e.nombre} autoFocus />
          <Campo name="usuario" etiqueta="Usuario *" icono={<AtSign size={18} />} error={e.usuario} ayuda="Letras, números, punto o guion" autoComplete="off" />
          <CampoPassword name="password" etiqueta="Contraseña * (mínimo 8)" error={e.password} autoComplete="new-password" />
          <CampoPassword name="confirmar" etiqueta="Confirmar contraseña *" error={e.confirmar} autoComplete="new-password" />
        </>
      )}
    </DialogoFormulario>
  );
}
