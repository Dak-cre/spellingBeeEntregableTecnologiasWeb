import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';
import { CircleAlert } from 'lucide-react';
import { Tarjeta } from '../../components/ui/Tarjeta';

/** Error dentro del panel (p. ej. "No hay un concurso en curso"): se queda la barra de navegación */
export function ErrorAdmin() {
  const error = useRouteError();
  const mensaje = isRouteErrorResponse(error) ? String(error.data) : 'Ocurrió un error inesperado. Intenta de nuevo.';
  return (
    <Tarjeta className="error-admin">
      <CircleAlert size={40} />
      <h2>No se pudo abrir esta pantalla</h2>
      <p className="tenue">{mensaje}</p>
      <Link to="/admin" className="btn btn-primario">Ir al panel</Link>
    </Tarjeta>
  );
}
