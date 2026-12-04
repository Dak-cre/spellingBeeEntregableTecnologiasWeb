import { Form, useActionData, useNavigation } from 'react-router-dom';
import { User } from 'lucide-react';
import type { Respuesta } from '@shared/tipos';
import { Campo } from '../ui/Campo';
import { CampoPassword } from '../ui/CampoPassword';
import { Boton } from '../ui/Boton';

/** Envía a la action de /login; los errores llegan con useActionData */
export function FormLoginAdmin() {
  const r = useActionData() as Respuesta | undefined;
  const enviando = useNavigation().state === 'submitting';
  const errores = (r && !r.ok && r.errores) || {};
  return (
    <Form method="post" className="pila" noValidate>
      <Campo name="usuario" etiqueta="Usuario:" icono={<User size={18} />} placeholder="Tu nombre de usuario" error={errores.usuario} autoFocus autoComplete="username" />
      <CampoPassword name="password" etiqueta="Contraseña:" placeholder="Introduce tu contraseña" error={errores.password} autoComplete="current-password" />
      {r && !r.ok && !r.errores && <div className="error-caja">{r.mensaje}</div>}
      <Boton type="submit" ancho tamano="lg" cargando={enviando}>{enviando ? 'Verificando…' : 'Iniciar sesión'}</Boton>
    </Form>
  );
}
