import type { Participante } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { useAnuncioTurno } from '../../hooks/useAnuncioTurno';
import { Temporizador } from '../ui/Temporizador';
import { Insignia } from '../ui/Insignia';
import { BotonVoz } from '../voz/BotonVoz';

interface Props { clave: string; participante: Participante; palabra: string; desempate: boolean; contadorFin: number | null }

/** Arriba de la calificación: participante y escuela a la izquierda; palabra a la derecha */
export function TurnoJuez({ clave, participante, palabra, desempate, contadorFin }: Props) {
  const nombre = nombreCompleto(participante);
  const voz = useAnuncioTurno(clave, nombre, palabra, true, 'manual'); // el juez sólo escucha con los botones
  return (
    <div className="tarjeta turno-juez">
      <div className="turno-juez-lado">
        <span className="etiqueta">Participante {desempate && <Insignia tono="rojo">Muerte súbita</Insignia>}</span>
        <h2>{nombre}</h2>
        <span className="tenue">{participante.escuela}</span>
        <BotonVoz texto="Nombre" alClic={voz.nombre} />
      </div>
      <div className="turno-juez-lado derecha">
        <span className="etiqueta">Palabra</span>
        <div className="palabra">{palabra}</div>
        <BotonVoz texto="Repetir palabra" alClic={voz.palabra} />
      </div>
      <Temporizador fin={contadorFin} />
    </div>
  );
}
