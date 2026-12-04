import type { Participante } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { Sobre } from './Sobre';

interface Props { podio: Participante[]; revelados: number[]; sonido: boolean; alRevelar?: (lugar: number) => void }

/** En escritorio: 2.º · 1.º · 3.º (el 1.º más alto). En celular: 3.º, 2.º, 1.º */
export function FilaSobres({ podio, revelados, sonido, alRevelar }: Props) {
  return (
    <div className="fila-sobres">
      {[1, 2, 3].map((lugar) => {
        const p = podio[lugar - 1];
        return p && (
          <Sobre key={lugar} lugar={lugar} nombre={nombreCompleto(p)} escuela={p.escuela} sonido={sonido}
            revelado={revelados.includes(lugar)} alClic={alRevelar && (() => alRevelar(lugar))} />
        );
      })}
    </div>
  );
}
