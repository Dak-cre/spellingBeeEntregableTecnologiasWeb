import { Carril } from './Carril';

interface Props { nombres: string[]; lado: 'izquierda' | 'derecha' | 'completa'; carriles?: number }

/**
 * Cascada de nombres casi transparentes, sin recuadros y sin fin.
 * Siempre caen pocos a la vez (uno por carril) aunque sean cientos de participantes:
 * cada carril va mostrando su parte de la lista y vuelve a empezar.
 */
export function LluviaNombres({ nombres, lado, carriles = 6 }: Props) {
  if (!nombres.length) return null;
  return (
    <div className={`lluvia ${lado}`} aria-hidden>
      {Array.from({ length: carriles }, (_, i) => <Carril key={i} nombres={nombres} numero={i} carriles={carriles} completa={lado === 'completa'} />)}
    </div>
  );
}
