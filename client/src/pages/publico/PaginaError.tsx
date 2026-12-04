import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';
import { Abeja } from '../../components/ui/Abeja';

/** Se muestra si una ruta no existe o un loader falla */
export function PaginaError() {
  const error = useRouteError();
  const noExiste = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="auth">
      <div className="tarjeta auth-tarjeta">
        <Abeja tamano={150} className="auth-abeja flotar" />
        <h2>{noExiste ? 'Página no encontrada' : 'Algo salió mal'}</h2>
        <p className="tenue">{noExiste ? 'La dirección que buscas no existe o fue movida.' : 'Ocurrió un error inesperado. Intenta de nuevo.'}</p>
        <Link to="/" className="btn btn-primario">Volver al inicio</Link>
      </div>
    </div>
  );
}
