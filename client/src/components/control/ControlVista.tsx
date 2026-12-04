import type { Vista } from '@shared/tipos';
import { BotonAccion } from '../dialogos/BotonAccion';

const VISTAS: { v: Vista; texto: string }[] = [
  { v: 'espera', texto: 'Espera' }, { v: 'jueces', texto: 'Jurado' }, { v: 'turno', texto: 'Turno' }, { v: 'resultados', texto: 'Resultados' },
];

/** Qué muestran la proyección y las pantallas de los jueces */
export function ControlVista({ actual }: { actual: Vista }) {
  return (
    <div className="control-vista">
      <span className="tenue chico">Proyección:</span>
      {VISTAS.map(({ v, texto }) => (
        <BotonAccion key={v} intent="vista" valores={{ vista: v }} texto={texto} tamano="sm" sinConfirmar variante={actual === v ? 'primario' : 'contorno'} />
      ))}
    </div>
  );
}
