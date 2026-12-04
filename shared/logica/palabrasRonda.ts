// Asignación de palabras: primero las libres del nivel; si se acaban, reutiliza (avisa, no bloquea)
import { NIVEL_POR_RONDA, type Estado } from '../tipos';
import { concursoActivo } from './calculos';

const barajar = <T,>(l: T[]) => [...l].sort(() => Math.random() - 0.5);

export function bancoActivo(e: Estado) {
  const id = concursoActivo(e)?.id;
  return e.palabras.filter((w) => w.concursoId === id);
}

export const libresDelNivel = (e: Estado) => bancoActivo(e).filter((w) => w.dificultad === NIVEL_POR_RONDA[e.vivo.ronda] && !w.usada);

/** Devuelve n ids de palabras y si hubo que reutilizar */
export function elegirPalabras(e: Estado, n: number) {
  const nivel = bancoActivo(e).filter((w) => w.dificultad === NIVEL_POR_RONDA[e.vivo.ronda]);
  const libres = barajar(nivel.filter((w) => !w.usada));
  const respaldo = barajar(nivel.length ? nivel : bancoActivo(e));
  const ids = Array.from({ length: n }, (_, i) => (libres[i] ?? respaldo[i % Math.max(1, respaldo.length)])?.id ?? '');
  return { ids, reutilizo: libres.length < n };
}
