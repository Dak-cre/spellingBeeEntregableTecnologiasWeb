import type { DatosProyeccion } from '@shared/vistas';
import { EscenarioSobres } from '../ganadores/EscenarioSobres';
import { Insignia } from '../ui/Insignia';

export function VistaRevelacion({ d, sonido }: { d: DatosProyeccion; sonido: boolean }) {
  return (
    <div className="proy-contenido">
      <Insignia tono="oro">Resultados oficiales</Insignia>
      <h1 className="titulo-destacado">Los 3 Primeros Lugares</h1>
      <EscenarioSobres podio={d.podio} revelados={d.vivo.revelados} sonido={sonido} todos={d.todos} />
    </div>
  );
}
