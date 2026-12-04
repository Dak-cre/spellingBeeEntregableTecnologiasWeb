import type { DatosProyeccion } from '@shared/vistas';
import type { FilaOrden } from '@shared/logica/ordenPase';
import { useAnuncioTurno } from '../../hooks/useAnuncioTurno';
import { Insignia } from '../ui/Insignia';
import { Temporizador } from '../ui/Temporizador';
import { BotonVoz } from '../voz/BotonVoz';
import { OrdenPase } from './OrdenPase';

interface Props { ronda: number; turno: DatosProyeccion['turno']; contadorFin: number | null; audio: boolean; orden: FilaOrden[] }

/** Turno en la proyección: nombre y escuela, palabra aparte, contador y orden de pase */
export function VistaTurno({ ronda, turno, contadorFin, audio, orden }: Props) {
  const voz = useAnuncioTurno(turno?.clave ?? '', turno?.nombre ?? '', turno?.palabra ?? '', audio, 'siempre');
  return (
    <div className="proy-centro">
      <div className="fila centrado"><Insignia tono="morado">Ronda {ronda}</Insignia>{turno?.desempate && <Insignia tono="rojo">Muerte súbita</Insignia>}</div>
      {turno ? (
        <>
          <section className="proy-bloque"><h1 className="proy-nombre">{turno.nombre}</h1><p className="proy-sub">{turno.escuela}</p></section>
          <section className="proy-bloque"><div className="proy-palabra">{turno.palabra}</div></section>
          <div className="fila centrado proy-voz"><BotonVoz texto="Nombre" alClic={voz.nombre} /><BotonVoz texto="Repetir palabra" alClic={voz.palabra} /></div>
          <Temporizador fin={contadorFin} grande />
        </>
      ) : <p className="proy-sub">Preparando el siguiente turno…</p>}
      <OrdenPase orden={orden} />
    </div>
  );
}
