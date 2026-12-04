import type { DatosControl } from '@shared/vistas';
import { SinIniciar } from './SinIniciar';
import { PanelTurno } from './PanelTurno';
import { ListoSiguiente } from './ListoSiguiente';
import { Desempate } from './Desempate';
import { CerrarRonda } from './CerrarRonda';
import { ResumenRonda } from './ResumenRonda';
import { FinalListo } from './FinalListo';

/** Muestra siempre el siguiente paso que debe dar el administrador */
export function PasoActual({ d }: { d: DatosControl }) {
  const { ronda, estadoRonda } = d.vivo;
  if (ronda === 0) return <SinIniciar d={d} />;
  if (estadoRonda === 'cerrada') return ronda === 3 ? <FinalListo /> : <ResumenRonda d={d} />;
  if (d.actual?.turno.estado === 'abierto') return <PanelTurno d={d} />;
  if (d.pendientes.length) return <ListoSiguiente d={d} />;
  if (estadoRonda === 'desempate' && d.empate) return <Desempate d={d} />;
  return <CerrarRonda d={d} />;
}
