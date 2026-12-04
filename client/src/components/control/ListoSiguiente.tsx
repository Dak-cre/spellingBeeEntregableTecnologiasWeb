import { SkipForward } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { Tarjeta } from '../ui/Tarjeta';
import { BotonAccion } from '../dialogos/BotonAccion';

export function ListoSiguiente({ d }: { d: DatosControl }) {
  const ms = d.vivo.estadoRonda === 'desempate';
  return (
    <Tarjeta titulo={`Ronda ${d.vivo.ronda}${ms ? ' · Muerte súbita' : ''} · quedan ${d.pendientes.length} turno(s)`} className={`tarjeta-paso ${ms ? 'paso-ms' : ''}`}>
      {ms && <p className="texto-rojo fuerte">La proyección muestra "Iniciando muerte súbita". Cuando estés listo, abre el primer turno.</p>}
      <p className="tenue">Sigue: <strong className="texto-oro">{d.pendientes[0]}</strong>. Al pulsar, el nombre y la palabra aparecen en la proyección y la voz los lee.</p>
      <BotonAccion intent="siguiente" texto="Siguiente participante" icono={<SkipForward size={20} />} tamano="lg" ancho sinConfirmar variante={ms ? 'peligro' : 'primario'} />
    </Tarjeta>
  );
}
