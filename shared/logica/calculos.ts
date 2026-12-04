// Cálculos puros del concurso: puntajes, clasificación, cortes y empates (R-03, RF-10, RF-12)
import type { Estado, FilaClasificacion, Participante, Turno } from '../tipos';

export const nombreCompleto = (p?: Participante) => (p ? `${p.nombre} ${p.apellido}` : '');
export const sumaVotos = (t: Turno) => Object.values(t.votos).reduce((a, b) => a + b, 0);
export const juecesActivos = (e: Estado) => e.jueces.filter((j) => j.activo);
export const concursoActivo = (e: Estado) => e.concursos.find((c) => c.estado === 'en_curso');

/** ⌊inscritos ÷ 3⌋ por ronda: 30 → 10, 25 → 8 */
export const eliminadosPorRonda = (e: Estado) => Math.floor(e.participantes.length / 3);
/** Cuántos deben seguir al cerrar la ronda r (25 inscritos: 17 tras la 1, 9 tras la 2) */
export const objetivoRonda = (e: Estado, r: number) => e.participantes.length - r * eliminadosPorRonda(e);

function puntos(e: Estado, id: string) {
  const cerrados = e.turnos.filter((t) => t.participanteId === id && t.estado === 'cerrado');
  return {
    puntaje: cerrados.filter((t) => !t.desempate).reduce((s, t) => s + sumaVotos(t), 0),
    desempate: cerrados.filter((t) => t.desempate && t.ronda === e.vivo.ronda).reduce((s, t) => s + sumaVotos(t), 0),
  };
}

const comparar = (a: FilaClasificacion, b: FilaClasificacion) => b.puntaje - a.puntaje || b.desempate - a.desempate;
export const igual = (a: FilaClasificacion, b: FilaClasificacion) => a.puntaje === b.puntaje && a.desempate === b.desempate;

/** Activos ordenados por puntaje; luego los eliminados (más recientes primero) */
export function clasificacion(e: Estado): FilaClasificacion[] {
  const filas = e.participantes.map((p) => ({ participante: p, posicion: 0, ...puntos(e, p.id) }));
  const activos = filas.filter((f) => f.participante.activo).sort(comparar);
  const fuera = filas.filter((f) => !f.participante.activo).sort((a, b) => (b.participante.rondaEliminado ?? 0) - (a.participante.rondaEliminado ?? 0) || comparar(a, b));
  const todas = [...activos, ...fuera];
  todas.forEach((f, i) => { f.posicion = i > 0 && f.participante.activo && igual(f, todas[i - 1]) ? todas[i - 1].posicion : i + 1; });
  return todas;
}
