// Consultas sobre turnos
import type { Estado, Turno } from '../tipos';
import { juecesActivos } from './calculos';

export const textoPalabra = (e: Estado, id: string) => e.palabras.find((w) => w.id === id)?.texto ?? '(sin palabra)';

export function turnoActual(e: Estado) {
  const t = e.turnos.find((x) => x.id === e.vivo.turnoActualId);
  if (!t) return null;
  return { turno: t, participante: e.participantes.find((p) => p.id === t.participanteId)!, palabra: textoPalabra(e, t.palabraId) };
}

export const turnosRonda = (e: Estado) =>
  e.turnos.filter((t) => t.ronda === e.vivo.ronda).sort((a, b) => Number(a.desempate) - Number(b.desempate) || a.orden - b.orden);
export const faltanVotar = (e: Estado, t: Turno) => juecesActivos(e).filter((j) => t.votos[j.id] === undefined);
export const pendientes = (e: Estado) => turnosRonda(e).filter((t) => t.estado !== 'cerrado');
