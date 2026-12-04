import type { DatosProyeccion } from '@shared/vistas';
import { LluviaNombres } from '../ganadores/LluviaNombres';
import { Confeti } from './Confeti';

/** Al final: TODOS los participantes caen en cascada por toda la pantalla (sin recuadros) */
export function VistaDespedida({ d }: { d: DatosProyeccion }) {
  return (
    <div className="proy-despedida">
      <LluviaNombres nombres={d.todos.map((p) => p.nombre)} lado="completa" carriles={12} />
      <div className="despedida-centro">
        <h1 className="titulo-destacado">¡Gracias por su participación!</h1>
        <p className="proy-sub">{d.concurso} · {d.todos.length} participantes</p>
      </div>
      <Confeti />
    </div>
  );
}
