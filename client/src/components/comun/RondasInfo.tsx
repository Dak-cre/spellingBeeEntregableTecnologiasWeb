import { NOMBRE_NIVEL, NIVEL_POR_RONDA } from '@shared/tipos';
import { Tarjeta } from '../ui/Tarjeta';

const TEXTO = ['', 'Todos los inscritos deletrean una palabra; sale un tercio con menor puntaje.', 'Los que avanzan enfrentan palabras intermedias; sale otro tercio.', 'Palabras difíciles para definir el 1.º, 2.º y 3.er lugar.'];

/** Cómo funciona el concurso: las tres rondas */
export function RondasInfo() {
  return (
    <Tarjeta titulo="Cómo funciona">
      <div className="rejilla-3 rondas-info">
        {[1, 2, 3].map((r) => (
          <div key={r} className="ronda-info">
            <span className="ronda-numero">{r}</span>
            <div><strong>Ronda {r} · {NOMBRE_NIVEL[NIVEL_POR_RONDA[r]]}</strong><p className="tenue chico">{TEXTO[r]}</p></div>
          </div>
        ))}
      </div>
      <p className="tenue chico">Cada juez califica de 0 a 3 puntos. Si hay empate en el corte, se desempata con muerte súbita.</p>
    </Tarjeta>
  );
}
