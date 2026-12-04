// =====================================================================
//  Reglas del concurso en vivo. Son funciones puras: reciben el Estado y
//  devuelven un Estado nuevo. El servidor carga el estado de la base de
//  datos, aplica una de estas funciones y guarda el resultado.
// =====================================================================
import { NOMBRE_NIVEL, NIVEL_POR_RONDA, type Estado, type Turno } from '../tipos';
import { clasificacion, nombreCompleto } from './calculos';
import { corte, empate } from './cortes';
import { faltanVotar, turnosRonda } from './turnos';
import { elegirPalabras } from './palabrasRonda';
import { notificar, registrar } from './bitacora';

const barajar = <T,>(l: T[]) => [...l].sort(() => Math.random() - 0.5);
const conTurno = (e: Estado, id: string, c: Partial<Turno>) => ({ ...e, turnos: e.turnos.map((t) => (t.id === id ? { ...t, ...c } : t)) });

/** Crea turnos con palabra; si el banco no alcanza reutiliza y notifica */
function crearTurnos(e: Estado, ids: string[], desempate: boolean): Estado {
  const { ids: palabras, reutilizo } = elegirPalabras(e, ids.length);
  const turnos: Turno[] = barajar(ids).map((id, i) => ({ id: crypto.randomUUID(), ronda: e.vivo.ronda, orden: i + 1, participanteId: id, palabraId: palabras[i], desempate, estado: 'pendiente', votos: {}, jueces: 0 }));
  const usadas = new Set(palabras);
  const s = { ...e, turnos: [...e.turnos, ...turnos], palabras: e.palabras.map((w) => (usadas.has(w.id) ? { ...w, usada: true } : w)) };
  return reutilizo ? notificar(s, 'Se quedaron sin palabras', `No había suficientes palabras de nivel ${NOMBRE_NIVEL[NIVEL_POR_RONDA[e.vivo.ronda]]}: se reutilizaron palabras.`) : s;
}

/** Sortea el orden de la siguiente ronda y asigna palabras (luego se abre el 1.er turno con siguiente) */
export function iniciarRonda(e: Estado): Estado {
  const ronda = e.vivo.ronda + 1;
  const activos = e.participantes.filter((p) => p.activo).map((p) => p.id);
  const base = { ...e, vivo: { ...e.vivo, ronda, estadoRonda: 'en_curso' as const, turnoActualId: null, vista: 'espera' as const, contadorFin: null, desempatados: [] } };
  return registrar(crearTurnos(base, activos, false), `Ronda ${ronda} iniciada con ${activos.length} participantes`);
}

/** Cierra el turno abierto y abre el siguiente pendiente de alguien que siga activo */
export function siguiente(e: Estado): Estado {
  let s = e.vivo.turnoActualId ? conTurno(e, e.vivo.turnoActualId, { estado: 'cerrado' }) : e;
  const activos = new Set(s.participantes.filter((p) => p.activo).map((p) => p.id));
  const sig = turnosRonda(s).find((t) => t.estado === 'pendiente' && activos.has(t.participanteId));
  if (!sig) return { ...s, vivo: { ...s.vivo, turnoActualId: null, contadorFin: null } };
  s = conTurno(s, sig.id, { estado: 'abierto', jueces: s.jueces.filter((j) => j.activo).length });
  return { ...s, vivo: { ...s.vivo, turnoActualId: sig.id, vista: 'turno', contadorFin: sig.desempate ? Date.now() + s.vivo.segundos * 1000 : null } };
}

/** Guarda el voto de un juez; cuando votan todos los jueces activos el turno se cierra */
export function votar(e: Estado, turnoId: string, juezId: string, puntaje: number): Estado {
  const t = e.turnos.find((x) => x.id === turnoId)!;
  const s = conTurno(e, turnoId, { votos: { ...t.votos, [juezId]: puntaje } });
  const listo = faltanVotar(s, s.turnos.find((x) => x.id === turnoId)!).length === 0;
  return listo ? { ...conTurno(s, turnoId, { estado: 'cerrado' }), vivo: { ...s.vivo, contadorFin: null } } : s;
}

/** Rondas 1-2: si hay empate en el corte avisa al admin; si no, elimina. Ronda 3: podio directo (sin muerte súbita) */
export function cerrarRonda(e: Estado): Estado {
  const cerrada = { ...e.vivo, estadoRonda: 'cerrada' as const, turnoActualId: null, contadorFin: null };
  if (e.vivo.ronda === 3) {
    const podio = clasificacion(e).filter((f) => f.participante.activo).slice(0, 3).map((f) => f.participante.id);
    return registrar({ ...e, vivo: { ...cerrada, podio } }, 'Ronda final cerrada: podio definido');
  }
  const emp = empate(e);
  if (emp) {
    const nombres = emp.map((f) => nombreCompleto(f.participante)).join(', ');
    return notificar({ ...e, vivo: { ...e.vivo, estadoRonda: 'desempate', turnoActualId: null } }, 'Candidatos a muerte súbita', `Empate con ${emp[0].puntaje} pts: ${nombres}. ¿Deseas iniciar la muerte súbita?`);
  }
  const fuera = new Set(corte(e).salen.map((f) => f.participante.id));
  const participantes = e.participantes.map((p) => (fuera.has(p.id) ? { ...p, activo: false, rondaEliminado: e.vivo.ronda } : p));
  return registrar({ ...e, participantes, vivo: cerrada }, `Ronda ${e.vivo.ronda} cerrada: ${fuera.size} eliminados`);
}

/** Crea turnos de desempate (con tiempo límite) sólo para los empatados en el corte */
export function muerteSubita(e: Estado, segundos: number): Estado {
  const ids = (empate(e) ?? []).map((f) => f.participante.id);
  const s = crearTurnos({ ...e, vivo: { ...e.vivo, segundos, vista: 'muerte_subita', desempatados: ids } }, ids, true);
  return registrar(s, `Muerte súbita (${segundos} s) entre ${ids.length} participantes`, 'advertencia');
}
