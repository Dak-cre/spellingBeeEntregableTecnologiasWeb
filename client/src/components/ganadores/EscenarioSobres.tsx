import type { DatosProyeccion } from '@shared/vistas';
import type { Participante } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { FilaSobres } from './FilaSobres';
import { LluviaNombres } from './LluviaNombres';

interface Props { podio: Participante[]; revelados: number[]; sonido: boolean; todos: DatosProyeccion['todos']; alRevelar?: (lugar: number) => void }

/** Sobres; al abrir los 3, el resto de los participantes cae en cascada a los lados, sin fin */
export function EscenarioSobres({ todos, ...p }: Props) {
  const completo = p.podio.length > 0 && p.revelados.length >= p.podio.length;
  const ganadores = new Set(p.podio.map(nombreCompleto));
  const resto = todos.map((t) => t.nombre).filter((n) => !ganadores.has(n)); // los 3 primeros ya están en los sobres
  return (
    <div className={`escenario-sobres ${completo ? 'completo' : ''}`}>
      {completo && <LluviaNombres nombres={resto.filter((_, i) => i % 2 === 0)} lado="izquierda" />}
      {completo && <LluviaNombres nombres={resto.filter((_, i) => i % 2 === 1)} lado="derecha" />}
      {completo && <h2 className="gracias-final">¡Gracias por su participación!</h2>}
      <FilaSobres {...p} />
    </div>
  );
}
