// Quién avanza, quién sale y si hay empate en el corte (sólo rondas 1 y 2)
import type { Estado, FilaClasificacion } from '../tipos';
import { clasificacion, igual, objetivoRonda } from './calculos';

/** Separa a los que el admin pasó directo de los que compiten por los lugares restantes */
export function corte(e: Estado) {
  const activos = clasificacion(e).filter((f) => f.participante.activo);
  const protegidos = activos.filter((f) => f.participante.pase === e.vivo.ronda);
  const resto = activos.filter((f) => f.participante.pase !== e.vivo.ronda);
  const lugares = Math.max(0, objetivoRonda(e, e.vivo.ronda) - protegidos.length);
  return { resto, lugares, salen: resto.slice(lugares) };
}

/** Candidatos a muerte súbita: empatados justo en el corte. En la ronda final no hay muerte súbita. */
export function empate(e: Estado): FilaClasificacion[] | null {
  if (e.vivo.ronda >= 3 || e.vivo.ronda === 0) return null;
  const { resto, lugares } = corte(e);
  if (lugares <= 0 || lugares >= resto.length) return null;
  const ultimo = resto[lugares - 1];
  return igual(ultimo, resto[lugares]) ? resto.filter((f) => igual(f, ultimo)) : null;
}

export const eliminadosDeRonda = (e: Estado, r = e.vivo.ronda) => e.participantes.filter((p) => !p.activo && p.rondaEliminado === r);
