import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import type { Concurso } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';
import { fechaLarga } from '../../utils/formato';

export function PanelEnCurso({ concurso }: { concurso?: Concurso }) {
  if (!concurso) return <div className="tarjeta">No hay un concurso en curso. Activa uno en la tabla de abajo.</div>;
  return (
    <div className="tarjeta tarjeta-destacada en-curso">
      <div>
        <span className="etiqueta">Concurso en curso</span>
        <div className="fila centrado"><h3>{concurso.nombre}</h3><Insignia tono="verde" pulso>En vivo</Insignia></div>
        <p className="tenue">{[fechaLarga(concurso.fecha), concurso.hora, concurso.sede].filter(Boolean).join(" · ")}</p>
      </div>
      <Link to="/admin/control" className="btn btn-primario"><Radio size={18} /> Ir al control del concurso</Link>
    </div>
  );
}
