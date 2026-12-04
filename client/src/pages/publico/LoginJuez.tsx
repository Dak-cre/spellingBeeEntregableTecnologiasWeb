import { TarjetaAuth } from '../../components/auth/TarjetaAuth';
import { FormLoginJuez } from '../../components/auth/FormLoginJuez';

export function LoginJuez() {
  return (
    <TarjetaAuth titulo="Ingrese su código de acceso" subtitulo="Los 8 caracteres que te entregó el administrador">
      <FormLoginJuez />
      <p className="chico tenue">Demo: JUEZ0001 · JUEZ0002 · JUEZ0003</p>
    </TarjetaAuth>
  );
}
