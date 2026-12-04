import { Link } from 'react-router-dom';
import { TarjetaAuth } from '../../components/auth/TarjetaAuth';
import { FormLoginAdmin } from '../../components/auth/FormLoginAdmin';

export function LoginAdmin() {
  return (
    <TarjetaAuth titulo="Iniciar sesión" subtitulo="Acceso para el administrador del concurso">
      <FormLoginAdmin />
      <p className="chico tenue">Prototipo: usuario <b>admin</b> · contraseña <b>admin123</b></p>
      <Link to="/jueces" className="enlace chico">¿Eres juez? Ingresa con tu código</Link>
    </TarjetaAuth>
  );
}
