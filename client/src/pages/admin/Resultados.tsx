import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import type { resultadosLoader } from '../../loaders/resultadosLoader';
import { Encabezado } from '../../components/ui/Encabezado';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { Selector } from '../../components/ui/Selector';
import { TablaClasificacion } from '../../components/comun/TablaClasificacion';
import { TablaCalificaciones } from '../../components/admin/TablaCalificaciones';
import { TablaBitacora } from '../../components/admin/TablaBitacora';

export function Resultados() {
  const d = useLoaderData<typeof resultadosLoader>();
  const [ver, setVer] = useState('tabla');
  const opciones = [{ valor: 'tabla', texto: 'Clasificación' }, { valor: 'califs', texto: `Calificaciones (${d.turnos.length})` }, { valor: 'bitacora', texto: 'Bitácora' }];
  return (
    <div className="pila-grande">
      <Encabezado titulo="Resultados" subtitulo={`Puntaje máximo por turno: ${3 * d.jueces} (3 × ${d.jueces} jueces activos)`} />
      <Tarjeta titulo={<Selector opciones={opciones} valor={ver} alCambiar={setVer} />}>
        {ver === 'tabla' && <TablaClasificacion filas={d.clasificacion} />}
        {ver === 'califs' && <TablaCalificaciones turnos={d.turnos} jueces={d.jueces} />}
        {ver === 'bitacora' && <TablaBitacora registros={d.bitacora} />}
      </Tarjeta>
    </div>
  );
}
