import type { CSSProperties } from 'react';
import { useCarril } from '../../hooks/useCarril';

interface Props { nombres: string[]; numero: number; carriles: number; completa: boolean }

const AUREO = 0.618; // reparte retrasos y posiciones de forma "aleatoria" pero estable (sin diagonales)
const fraccion = (x: number) => x - Math.floor(x);

/** Un nombre que cae de arriba hacia abajo; al llegar abajo, cambia por el siguiente de su carril */
export function Carril({ nombres, numero, carriles, completa }: Props) {
  const c = useCarril(nombres.length, numero, carriles);
  const duracion = 9 + ((numero * 7) % 6);                                   // entre 9 y 14 s
  const posicion = completa ? 4 + ((((numero * 5) % carriles) + 0.5) / carriles) * 80 : fraccion(numero * AUREO) * 35;
  const estilo = {
    left: `${posicion}%`,
    animationDuration: `${duracion}s`,
    animationDelay: `-${(fraccion(numero * AUREO + 0.3) * duracion).toFixed(1)}s`, // ya vienen cayendo al aparecer
    fontSize: `${0.95 + ((numero * 3) % 4) * 0.12}rem`,
  } as CSSProperties;
  return <span className="gota-nombre" style={estilo} onAnimationIteration={c.siguiente}>{nombres[c.indice]}</span>;
}
