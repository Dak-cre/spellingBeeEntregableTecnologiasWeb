import type { Concurso } from '@shared/tipos';
import { fechaSinAnio } from '../../utils/formato';
import { OtroLugar } from './OtroLugar';

/**
 * Concurso anterior:  nombre + "Finalizado" · fecha y edición ·
 * 1.º lugar destacado (ganador/a) · abajo 2.º y 3.º
 */
export function TarjetaPasado({ concurso: c }: { concurso: Concurso }) {
  const [primero, ...otros] = c.podio ?? [];
  return (
    <article className="tarjeta tarjeta-pasado">
      <header className="fila entre centrado">
        <h4>{c.nombre}</h4>
        <span className="pastilla">Finalizado</span>
      </header>
      <p className="tenue chico">{fechaSinAnio(c.fecha)} · Edición {c.fecha.slice(0, 4)}</p>
      {primero && (
        <div className="ganador-principal">
          <span className="medalla-grande">1.º</span>
          <div><span className="etiqueta-ganador">Ganador/a</span><strong>{primero.nombre}</strong><small>{primero.escuela}</small></div>
        </div>
      )}
      {otros.length > 0 && <footer className="otros-lugares">{otros.map((g, i) => <OtroLugar key={g.nombre} lugar={i + 2} ganador={g} />)}</footer>}
    </article>
  );
}
