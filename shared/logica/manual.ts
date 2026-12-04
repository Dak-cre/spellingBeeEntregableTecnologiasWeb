// Decisiones manuales del administrador durante la ronda
import { VIVO_INICIAL, type Estado } from '../tipos';
import { ErrorRegla } from './errores';
import { nombreCompleto } from './calculos';
import { registrar } from './bitacora';

const persona = (e: Estado, id: string) => nombreCompleto(e.participantes.find((p) => p.id === id));

/** Elimina a un participante en la ronda actual (p. ej. por trampa); sus turnos pendientes se quitan */
export function eliminarDeRonda(e: Estado, id: string, motivo: string): Estado {
  const r = Math.max(1, e.vivo.ronda);
  return registrar({
    ...e,
    participantes: e.participantes.map((p) => (p.id === id ? { ...p, activo: false, rondaEliminado: r, motivo: motivo || 'Eliminado por el administrador' } : p)),
    turnos: e.turnos.filter((t) => !(t.participanteId === id && t.estado === 'pendiente')),
    vivo: e.turnos.find((t) => t.id === e.vivo.turnoActualId)?.participanteId === id ? { ...e.vivo, turnoActualId: null } : e.vivo,
  }, `${persona(e, id)} eliminado en la ronda ${r}${motivo ? `: ${motivo}` : ''}`, 'advertencia');
}

/** Pasa a un participante directo a la siguiente ronda (no entra al corte) */
export function pasarSiguiente(e: Estado, id: string): Estado {
  return registrar({ ...e, participantes: e.participantes.map((p) => (p.id === id ? { ...p, pase: e.vivo.ronda } : p)) },
    `${persona(e, id)} pasa directo a la ronda ${e.vivo.ronda + 1}`);
}

/** Cambia la palabra del turno abierto (la elegida o una libre al azar del mismo nivel). Borra los votos del turno. */
export function cambiarPalabra(e: Estado, palabraId?: string): Estado {
  const t = e.turnos.find((x) => x.id === e.vivo.turnoActualId && x.estado === 'abierto');
  if (!t) throw new ErrorRegla('No hay un turno abierto para cambiar la palabra.');
  const actual = e.palabras.find((w) => w.id === t.palabraId);
  const libres = e.palabras.filter((w) => !w.usada && w.id !== t.palabraId && (!actual || w.dificultad === actual.dificultad));
  const nueva = palabraId ? e.palabras.find((w) => w.id === palabraId) : libres[Math.floor(Math.random() * libres.length)];
  if (!nueva) throw new ErrorRegla('Ya no hay palabras libres de ese nivel. Agrega más en el banco de palabras.');
  const enOtroTurno = e.turnos.some((x) => x.id !== t.id && x.palabraId === t.palabraId);
  return registrar({
    ...e,
    turnos: e.turnos.map((x) => (x.id === t.id ? { ...x, palabraId: nueva.id, votos: {} } : x)),
    palabras: e.palabras.map((w) => (w.id === nueva.id ? { ...w, usada: true } : w.id === t.palabraId && !enOtroTurno ? { ...w, usada: false } : w)),
  }, `Palabra cambiada para ${persona(e, t.participanteId)}: ${actual?.texto ?? '—'} → ${nueva.texto}`, 'advertencia');
}

/** Abre el sobre de un lugar (1, 2 o 3) en la proyección */
export function revelarLugar(e: Estado, lugar: number): Estado {
  if (!e.vivo.podio.length) throw new ErrorRegla('La ronda final aún no termina.');
  const revelados = [...new Set([...e.vivo.revelados, lugar])];
  return registrar({ ...e, vivo: { ...e.vivo, revelados, vista: 'revelacion' } }, `Revelado el lugar ${lugar}`);
}

/** Vuelve a empezar el concurso (para ensayos): todos activos, palabras libres y sin turnos */
export function reiniciar(e: Estado): Estado {
  return registrar({
    ...e, vivo: VIVO_INICIAL, turnos: [],
    participantes: e.participantes.map((p) => ({ ...p, activo: true, rondaEliminado: undefined, motivo: undefined, pase: undefined })),
    palabras: e.palabras.map((w) => ({ ...w, usada: false })),
  }, 'Concurso reiniciado', 'advertencia');
}
