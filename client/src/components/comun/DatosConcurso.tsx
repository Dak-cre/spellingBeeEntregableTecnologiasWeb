import { CalendarDays, Clock, MapPin, Scale } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { fechaLarga } from '../../utils/formato';

/** Fecha, hora, sede y jueces en una franja de cuatro datos */
export function DatosConcurso({ concurso: c }: { concurso: Concurso }) {
  const datos = [
    { icono: CalendarDays, etiqueta: 'Fecha', valor: fechaLarga(c.fecha) },
    { icono: Clock, etiqueta: 'Hora', valor: c.hora || 'Por definir' },
    { icono: MapPin, etiqueta: 'Sede', valor: c.sede || 'Por definir' },
    { icono: Scale, etiqueta: 'Jueces', valor: `${c.numJueces} jueces` },
  ];
  return (
    <div className="rejilla-4">
      {datos.map(({ icono: Icono, etiqueta, valor }) => (
        <div key={etiqueta} className="tarjeta estadistica">
          <span className="estadistica-icono"><Icono /></span>
          <div><span className="tenue chico">{etiqueta}</span><strong className="dato">{valor}</strong></div>
        </div>
      ))}
    </div>
  );
}
