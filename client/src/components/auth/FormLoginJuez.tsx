import { Form, useActionData, useNavigation } from 'react-router-dom';
import type { Respuesta } from '@shared/tipos';
import { useCodigoCasillas } from '../../hooks/useCodigoCasillas';
import { CodigoCasillas } from './CodigoCasillas';
import { Boton } from '../ui/Boton';

export function FormLoginJuez() {
  const codigo = useCodigoCasillas(8);
  const r = useActionData() as Respuesta | undefined;
  const enviando = useNavigation().state === 'submitting';
  const error = r && !r.ok ? (r.errores?.codigo ?? r.mensaje) : undefined;
  return (
    <Form method="post" className="pila">
      <CodigoCasillas codigo={codigo} error={error} />
      <Boton type="submit" ancho tamano="lg" cargando={enviando}>{enviando ? 'Verificando…' : 'Ingresar'}</Boton>
    </Form>
  );
}
