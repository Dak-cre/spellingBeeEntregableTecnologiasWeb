import type { FilaOrden } from '@shared/logica/ordenPase';
import { Abeja } from '../ui/Abeja';
import { OrdenPase } from './OrdenPase';

export function VistaEspera({ nombre, ronda, orden }: { nombre: string; ronda: number; orden: FilaOrden[] }) {
  return (
    <div className="proy-centro">
      <Abeja tamano={220} className="flotar" />
      <h1 className="proy-titulo">{nombre}</h1>
      <p className="proy-sub">{ronda ? `Ronda ${ronda} · en un momento continuamos` : '¡Bienvenidos!'}</p>
      {ronda > 0 && <OrdenPase orden={orden} />}
    </div>
  );
}
