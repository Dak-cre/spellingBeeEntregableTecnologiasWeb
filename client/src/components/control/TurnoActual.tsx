import type { DatosControl } from '@shared/vistas';
import { nombreCompleto } from '@shared/logica/calculos';
import { useAnuncioTurno } from '../../hooks/useAnuncioTurno';
import { Temporizador } from '../ui/Temporizador';
import { Insignia } from '../ui/Insignia';
import { BotonVoz } from '../voz/BotonVoz';
import { LecturaAutomatica } from '../voz/LecturaAutomatica';
import { DialogoCambiarPalabra } from './DialogoCambiarPalabra';

/** Turno en curso: el participante y la palabra en cajas separadas (con voz y cambio de palabra) */
export function TurnoActual({ d }: { d: DatosControl }) {
  const a = d.actual!, nombre = nombreCompleto(a.participante);
  const voz = useAnuncioTurno(a.turno.id, nombre, a.palabra);
  return (
    <div className="turno-separado">
      <section className="caja-turno">
        <span className="etiqueta">Participante {a.turno.desempate && <Insignia tono="rojo">Muerte súbita</Insignia>}</span>
        <h2>{nombre}</h2>
        <span className="tenue">{a.participante.escuela}</span>
        <div className="fila envolver"><BotonVoz texto="Escuchar nombre" alClic={voz.nombre} /><LecturaAutomatica voz={voz} /></div>
      </section>
      <section className="caja-turno caja-palabra">
        <span className="etiqueta">Palabra</span>
        <div className="palabra">{a.palabra}</div>
        <div className="fila envolver"><BotonVoz texto="Repetir palabra" alClic={voz.palabra} /><DialogoCambiarPalabra opciones={d.opcionesPalabra} actual={a.palabra} /></div>
        <Temporizador fin={d.vivo.contadorFin} />
      </section>
    </div>
  );
}
