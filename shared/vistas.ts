// =====================================================================
//  Lo que ve cada pantalla. El servidor arma estos datos a partir del
//  Estado y la aplicación los recibe ya filtrados:
//    vistaPublica   → proyección, visitantes y jueces (SIN puntajes)
//    vistaControl   → administrador durante el concurso
//    vistaJuez      → pantalla para calificar
//    vistaResultados→ calificaciones y bitácora (sólo lectura)
// =====================================================================
import { NIVEL_POR_RONDA, type Estado, type Registro } from './tipos';
import { clasificacion, concursoActivo, eliminadosPorRonda, juecesActivos, nombreCompleto, objetivoRonda } from './logica/calculos';
import { empate, eliminadosDeRonda } from './logica/cortes';
import { faltanVotar, textoPalabra, turnoActual, turnosRonda } from './logica/turnos';
import { libresDelNivel } from './logica/palabrasRonda';
import { ordenPase, porInscripcion } from './logica/ordenPase';

const nombres = (e: Estado, ids: string[]) =>
  ids.map((id) => e.participantes.find((p) => p.id === id)).filter((p) => !!p).map((p) => ({ nombre: nombreCompleto(p), escuela: p.escuela }));

/** Proyección, visitantes y jueces: nombres, escuelas y orden de pase (nunca puntajes) */
export function vistaPublica(e: Estado) {
  const a = turnoActual(e);
  const ms = e.vivo.desempatados;
  return {
    vivo: e.vivo, concurso: concursoActivo(e)?.nombre ?? 'Spelling Bee',
    turno: a && { clave: a.turno.id, nombre: nombreCompleto(a.participante), escuela: a.participante.escuela, palabra: a.palabra, desempate: a.turno.desempate },
    jueces: juecesActivos(e).map((j) => ({ nombre: j.nombre, semblanza: j.semblanza })),
    candidatos: nombres(e, ms),
    eliminados: porInscripcion(e, eliminadosDeRonda(e)).map((p) => ({ nombre: nombreCompleto(p), escuela: p.escuela })),
    sobrevivientes: nombres(e, ms.filter((id) => e.participantes.find((p) => p.id === id)?.activo)),
    podio: e.vivo.podio.map((id) => e.participantes.find((p) => p.id === id)!).filter(Boolean),
    todos: porInscripcion(e, e.participantes).map((p) => ({ nombre: nombreCompleto(p), escuela: p.escuela, activo: p.activo, ronda: p.rondaEliminado })),
    orden: ordenPase(e),
  };
}

/** Administrador: clasificación con puntajes, turno actual, pendientes y avisos */
export function vistaControl(e: Estado) {
  const turnos = turnosRonda(e);
  const filas = clasificacion(e).map((f) => {
    const t = [...turnos].reverse().find((x) => x.participanteId === f.participante.id);
    return { ...f, orden: t?.orden ?? 999, esDesempate: t?.desempate ?? false, palabra: t ? textoPalabra(e, t.palabraId) : '', estadoTurno: t?.estado };
  });
  const a = turnoActual(e);
  const nivelActual = a ? e.palabras.find((w) => w.id === a.turno.palabraId)?.dificultad : NIVEL_POR_RONDA[e.vivo.ronda];
  const siguienteRonda = { ...e, vivo: { ...e.vivo, ronda: Math.min(3, e.vivo.ronda + (e.vivo.estadoRonda === 'cerrada' || !e.vivo.ronda ? 1 : 0)) } };
  return {
    vivo: e.vivo, actual: a, filas, empate: empate(e), jueces: juecesActivos(e), faltan: a ? faltanVotar(e, a.turno).map((j) => j.nombre) : [],
    pendientes: turnos.filter((t) => t.estado === 'pendiente').map((t) => nombreCompleto(e.participantes.find((p) => p.id === t.participanteId))),
    totalTurnos: turnos.length, cerrados: turnos.filter((t) => t.estado === 'cerrado').length,
    eliminadosPorRonda: eliminadosPorRonda(e), objetivo: objetivoRonda(e, e.vivo.ronda + (e.vivo.ronda ? 0 : 1)),
    totalParticipantes: e.participantes.length, eliminadosRonda: eliminadosDeRonda(e).map(nombreCompleto),
    palabrasLibres: libresDelNivel(siguienteRonda).length,
    /** Palabras libres del nivel del turno actual (para "Cambiar palabra") */
    opcionesPalabra: e.palabras.filter((w) => !w.usada && w.dificultad === nivelActual).map((w) => ({ id: w.id, texto: w.texto })),
  };
}

/** Juez: lo público + el turno abierto, su voto y la clasificación */
export function vistaJuez(e: Estado, juezId: string) {
  const a = turnoActual(e);
  return {
    ...vistaPublica(e), juez: e.jueces.find((j) => j.id === juezId), actual: a?.turno.estado === 'abierto' ? a : null,
    miVoto: a?.turno.votos[juezId], total: juecesActivos(e).length, votaron: a ? Object.keys(a.turno.votos).length : 0, clasificacion: clasificacion(e),
  };
}

/** Resultados: calificaciones por turno y bitácora (el admin sólo las consulta) */
export function vistaResultados(e: Estado, bitacora: Registro[]) {
  const juez = (id: string) => e.jueces.find((j) => j.id === id)?.nombre ?? 'Juez retirado';
  const turnos = e.turnos.filter((t) => t.estado === 'cerrado').map((t) => ({
    ...t, nombre: nombreCompleto(e.participantes.find((p) => p.id === t.participanteId)), palabra: textoPalabra(e, t.palabraId),
    califs: Object.entries(t.votos).map(([juezId, puntaje]) => ({ juezId, juez: juez(juezId), puntaje })),
  }));
  return { clasificacion: clasificacion(e), turnos: turnos.reverse(), bitacora, jueces: juecesActivos(e).length };
}

export type DatosProyeccion = ReturnType<typeof vistaPublica>;
export type DatosControl = ReturnType<typeof vistaControl>;
export type DatosJuez = ReturnType<typeof vistaJuez>;
export type DatosResultados = ReturnType<typeof vistaResultados>;
