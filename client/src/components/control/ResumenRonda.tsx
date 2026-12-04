import { MonitorPlay, Play } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { Tarjeta } from '../ui/Tarjeta';
import { BotonAccion } from '../dialogos/BotonAccion';

/** Ronda cerrada sin conflictos: mostrar resultados ("gracias por participar") e iniciar la siguiente */
export function ResumenRonda({ d }: { d: DatosControl }) {
  const sig = d.vivo.ronda + 1;
  return (
    <Tarjeta titulo={`Ronda ${d.vivo.ronda} cerrada · ${d.eliminadosRonda.length} eliminados`} className="tarjeta-paso">
      <div className="chips">{d.eliminadosRonda.map((n) => <span key={n} className="chip chip-grande">{n}</span>)}</div>
      <div className="fila envolver">
        <BotonAccion intent="vista" valores={{ vista: 'resultados' }} texto="Mostrar resultados" icono={<MonitorPlay size={16} />} variante="contorno"
          titulo="¿Mostrar los resultados?" mensaje={'La proyección y los jueces verán "Gracias por su participación" con la lista de eliminados.'} textoAceptar="Mostrar" />
        <BotonAccion intent="iniciarRonda" texto={`Iniciar ronda ${sig}`} icono={<Play size={16} />}
          titulo={`¿Iniciar la ronda ${sig}?`} mensaje="Se sortea el orden y se asignan palabras de mayor dificultad." textoAceptar="Iniciar" />
      </div>
    </Tarjeta>
  );
}
