import type { DatosControl } from '@shared/vistas';
import { NIVEL_POR_RONDA, NOMBRE_NIVEL } from '@shared/tipos';
import { Tarjeta } from '../ui/Tarjeta';
import { TurnoActual } from './TurnoActual';
import { ProgresoVotos } from './ProgresoVotos';
import { AccionesTurno } from './AccionesTurno';

/** Turno abierto: participante, palabra, votos de los jueces y botones para avanzar */
export function PanelTurno({ d }: { d: DatosControl }) {
  const titulo = `Ronda ${d.vivo.ronda} · ${NOMBRE_NIVEL[NIVEL_POR_RONDA[d.vivo.ronda]]} · Turno ${d.cerrados + 1} de ${d.totalTurnos}`;
  return (
    <Tarjeta titulo={titulo} className={`tarjeta-paso ${d.actual!.turno.desempate ? 'paso-ms' : ''}`}>
      <TurnoActual d={d} />
      <ProgresoVotos jueces={d.jueces} faltan={d.faltan} />
      <AccionesTurno segundos={d.vivo.segundos} contadorActivo={!!d.vivo.contadorFin} />
    </Tarjeta>
  );
}
