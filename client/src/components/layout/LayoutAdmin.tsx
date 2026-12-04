import { Outlet, useLoaderData } from 'react-router-dom';
import type { adminLoader } from '../../loaders/adminLoader';
import { ProveedorSesion } from '../../contextos/SesionContexto';
import { ProveedorNotificaciones } from '../../contextos/NotificacionesContexto';
import { ProveedorCodigo } from '../../contextos/CodigoContexto';
import { useFlash } from '../../hooks/useFlash';
import { BarraAdmin } from './BarraAdmin';
import { BarraCarga } from './BarraCarga';
import { Pie } from './Pie';

export function LayoutAdmin() {
  const { sesion, ronda, notificaciones } = useLoaderData<typeof adminLoader>();
  useFlash();
  return (
    <ProveedorSesion sesion={sesion}>
      <ProveedorNotificaciones notificaciones={notificaciones}>
        <ProveedorCodigo>
          <div className="pagina">
          <BarraCarga />
          <BarraAdmin ronda={ronda} />
          <main className="contenido"><Outlet /></main>
          <Pie />
        </div>
        </ProveedorCodigo>
      </ProveedorNotificaciones>
    </ProveedorSesion>
  );
}
