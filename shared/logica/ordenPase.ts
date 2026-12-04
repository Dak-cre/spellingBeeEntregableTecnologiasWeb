// Orden de pase público: sin puntajes ni lugares (lo único que ven visitantes y proyección)
import type { Estado, Participante } from '../tipos';
import { nombreCompleto } from './calculos';
import { turnosRonda } from './turnos';

export interface FilaOrden { orden: number; nombre: string; escuela: string; estado: 'pendiente' | 'turno' | 'listo' }

/** Orden de pase de la ronda actual; antes de iniciar, el orden de inscripción */
export function ordenPase(e: Estado): FilaOrden[] {
  const turnos = turnosRonda(e).filter((t) => !t.desempate);
  if (!turnos.length) return e.participantes.filter((p) => p.activo).map((p, i) => fila(p, i + 1, 'pendiente'));
  return turnos.map((t) => fila(e.participantes.find((p) => p.id === t.participanteId)!, t.orden,
    t.estado === 'cerrado' ? 'listo' : t.estado === 'pendiente' ? 'pendiente' : 'turno')).filter((f) => f.nombre);
}

const fila = (p: Participante | undefined, orden: number, estado: FilaOrden['estado']): FilaOrden =>
  ({ orden, nombre: p ? nombreCompleto(p) : '', escuela: p?.escuela ?? '', estado });

/** Ordena una lista de participantes por inscripción (nunca por puntaje) */
export const porInscripcion = (e: Estado, lista: Participante[]) =>
  [...lista].sort((a, b) => e.participantes.indexOf(a) - e.participantes.indexOf(b));
