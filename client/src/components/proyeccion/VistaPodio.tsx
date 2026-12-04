import type { Participante } from '@shared/tipos';
import { Podio } from '../ganadores/Podio';
import { Confeti } from './Confeti';

export function VistaPodio({ nombre, podio }: { nombre: string; podio: Participante[] }) {
  return (
    <div className="proy-contenido">
      <h1 className="titulo-destacado">¡Felicidades!</h1>
      <p className="proy-sub">Ganadores de {nombre}</p>
      <Podio podio={podio} />
      <Confeti />
    </div>
  );
}
