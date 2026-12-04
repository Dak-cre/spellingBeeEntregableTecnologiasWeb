import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import type { juezPanelLoader } from '../../loaders/juezPanelLoader';
import { ProveedorSesion } from '../../contextos/SesionContexto';
import { BarraJuez } from '../../components/juez/BarraJuez';
import { ContenidoJuez } from '../../components/juez/ContenidoJuez';
import { TablaClasificacion } from '../../components/comun/TablaClasificacion';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { Selector } from '../../components/ui/Selector';
import { Pie } from '../../components/layout/Pie';

export function PanelJuez() {
  const d = useLoaderData<typeof juezPanelLoader>();
  const [ver, setVer] = useState('calificar');
  return (
    <ProveedorSesion sesion={{ rol: 'juez', nombre: d.juez?.nombre ?? 'Juez', id: d.juez?.id ?? '' }}>
      <div className="pagina">
        <BarraJuez ronda={d.vivo.ronda} />
        <main className={`contenido ${['revelacion', 'podio', 'despedida'].includes(d.vivo.vista) && !d.actual && ver === 'calificar' ? '' : 'angosto'} pila`}>
          <Selector opciones={[{ valor: 'calificar', texto: 'Calificar' }, { valor: 'tabla', texto: 'Clasificación' }]} valor={ver} alCambiar={setVer} />
          {ver === 'calificar' ? <ContenidoJuez d={d} /> : <Tarjeta titulo="Clasificación"><TablaClasificacion filas={d.clasificacion} conEscuela={false} /></Tarjeta>}
        </main>
        <Pie />
      </div>
    </ProveedorSesion>
  );
}
