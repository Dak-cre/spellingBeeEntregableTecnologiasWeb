// =====================================================================
//  Acciones del concurso en vivo. Cada una usa conEstado(): lee el
//  concurso, aplica una regla de shared/logica y guarda el resultado.
// =====================================================================
import { NIVEL_POR_RONDA, NOMBRE_NIVEL, type Vista } from '../../../shared/tipos';
import { ErrorRegla } from '../../../shared/logica/errores';
import { registrar } from '../../../shared/logica/bitacora';
import { bancoActivo } from '../../../shared/logica/palabrasRonda';
import { faltanVotar, pendientes, turnoActual } from '../../../shared/logica/turnos';
import { empate } from '../../../shared/logica/cortes';
import * as reglas from '../../../shared/logica/concurso';
import * as manual from '../../../shared/logica/manual';
import { conEstado } from '../estado/conEstado';

/** Inicia la ronda y abre de inmediato el turno del primer participante. Si faltan palabras sólo avisa. */
export async function iniciarRonda(forzar: boolean) {
  const e = await conEstado((e) => {
    if (e.vivo.ronda >= 3) throw new ErrorRegla('Ya se jugaron las 3 rondas.');
    if (e.vivo.ronda > 0 && e.vivo.estadoRonda !== 'cerrada') throw new ErrorRegla('Primero cierra la ronda actual.');
    const activos = e.participantes.filter((p) => p.activo).length;
    if (activos < 3) throw new ErrorRegla('Se necesitan al menos 3 participantes para iniciar.');
    if (!e.jueces.some((j) => j.activo)) throw new ErrorRegla('Registra al menos un juez antes de iniciar.');
    const nivel = NIVEL_POR_RONDA[e.vivo.ronda + 1];
    const libres = bancoActivo(e).filter((w) => w.dificultad === nivel && !w.usada).length;
    if (!bancoActivo(e).some((w) => w.dificultad === nivel)) throw new ErrorRegla(`No hay palabras de nivel ${NOMBRE_NIVEL[nivel]}. Agrégalas en el banco de palabras.`);
    if (libres < activos && !forzar) throw new ErrorRegla(`Sólo hay ${libres} palabras de nivel ${NOMBRE_NIVEL[nivel]} para ${activos} participantes; se reutilizarán palabras. ¿Continuar?`, { requiereConfirmacion: true });
    return reglas.siguiente(reglas.iniciarRonda(e));
  });
  return `Ronda ${e.vivo.ronda} iniciada: ya está en turno el primer participante`;
}

/** Cierra el turno actual y abre el siguiente (si faltan votos pide confirmación) */
export async function siguiente(forzar: boolean) {
  await conEstado((e) => {
    const actual = turnoActual(e);
    const faltan = actual?.turno.estado === 'abierto' ? faltanVotar(e, actual.turno) : [];
    if (faltan.length && !forzar) throw new ErrorRegla(`Aún no califican: ${faltan.map((j) => j.nombre).join(', ')}. ¿Avanzar de todos modos?`, { requiereConfirmacion: true });
    return reglas.siguiente(faltan.length ? registrar(e, 'Turno cerrado sin todas las calificaciones', 'advertencia') : e);
  });
  return 'Siguiente participante en turno';
}

export async function cerrarRonda() {
  const e = await conEstado((e) => {
    if (e.vivo.ronda === 0 || e.vivo.estadoRonda === 'sin_iniciar') throw new ErrorRegla('Todavía no se inicia ninguna ronda.');
    if (e.vivo.estadoRonda === 'cerrada') throw new ErrorRegla(`La ronda ${e.vivo.ronda} ya está cerrada.`);
    if (pendientes(e).length) throw new ErrorRegla('Aún hay turnos por jugar en esta ronda.');
    return reglas.cerrarRonda(e);
  });
  return e.vivo.estadoRonda === 'desempate' && empate(e) ? 'Hay candidatos a muerte súbita' : `Ronda ${e.vivo.ronda} cerrada`;
}

const ejecutar = async (regla: Parameters<typeof conEstado>[0], mensaje: string) => { await conEstado(regla); return mensaje; };

export const contador = (s: number | null) => ejecutar((e) => ({ ...e, vivo: { ...e.vivo, contadorFin: s ? Date.now() + s * 1000 : null } }), s ? `Contador de ${s} s iniciado` : 'Contador detenido');
export const cambiarVista = (vista: Vista) => ejecutar((e) => ({ ...e, vivo: { ...e.vivo, vista } }), 'Proyección actualizada');
export const muerteSubita = (s: number) => ejecutar((e) => reglas.muerteSubita(e, s), 'Iniciando muerte súbita: la proyección muestra el aviso');
export const eliminarParticipante = (id: string, motivo: string) => ejecutar((e) => manual.eliminarDeRonda(e, id, motivo), 'Participante eliminado de la ronda');
export const pasarParticipante = (id: string) => ejecutar((e) => manual.pasarSiguiente(e, id), 'Pasa directo a la siguiente ronda');
export const cambiarPalabra = (palabraId: string) => ejecutar((e) => manual.cambiarPalabra(e, palabraId || undefined), 'Palabra cambiada: los jueces vuelven a calificar');
export const revelar = (lugar: number) => ejecutar((e) => manual.revelarLugar(e, lugar), `Lugar ${lugar} revelado`);
export const reiniciar = () => ejecutar(manual.reiniciar, 'Concurso reiniciado');

/** Voto de un juez (sólo una vez por turno y con el turno abierto) */
export async function calificar(juezId: string, concursoId: string, turnoId: string, puntaje: number) {
  await conEstado((e) => {
    const t = e.turnos.find((x) => x.id === turnoId);
    if (!t || t.estado !== 'abierto') throw new ErrorRegla('El turno ya se cerró.');
    if (t.votos[juezId] !== undefined) throw new ErrorRegla('Ya calificaste este turno.');
    if (!e.jueces.find((j) => j.id === juezId)?.activo) throw new ErrorRegla('Tu acceso de juez no está activo.');
    return reglas.votar(e, turnoId, juezId, puntaje);
  }, concursoId);
  return 'Calificación registrada';
}
