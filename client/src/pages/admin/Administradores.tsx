import { useLoaderData } from 'react-router-dom';
import type { administradoresLoader } from '../../loaders/administradoresLoader';
import { Encabezado } from '../../components/ui/Encabezado';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { DialogoAdmin } from '../../components/admin/DialogoAdmin';
import { DialogoPassword } from '../../components/admin/DialogoPassword';
import { FilaAdmin } from '../../components/admin/FilaAdmin';

/** Cuentas de administrador: crear, eliminar y cambiar la contraseña propia */
export function Administradores() {
  const { lista, miId } = useLoaderData<typeof administradoresLoader>();
  return (
    <div className="pila-grande">
      <Encabezado titulo="Administradores" subtitulo="Las contraseñas se guardan cifradas; nadie puede verlas" acciones={<><DialogoPassword /><DialogoAdmin /></>} />
      <Tarjeta titulo={`Cuentas (${lista.length})`}>
        <div className="tabla-envoltura">
          <table className="tabla">
            <thead><tr><th>Nombre</th><th>Usuario</th><th>Creada</th><th className="num">Acciones</th></tr></thead>
            <tbody>{lista.map((a) => <FilaAdmin key={a.id} admin={a} esYo={a.id === miId} />)}</tbody>
          </table>
        </div>
      </Tarjeta>
    </div>
  );
}
