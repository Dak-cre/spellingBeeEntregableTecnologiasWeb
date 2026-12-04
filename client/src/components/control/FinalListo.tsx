import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { Tarjeta } from '../ui/Tarjeta';

export function FinalListo() {
  return (
    <Tarjeta titulo="¡Ronda final completada!" className="tarjeta-paso">
      <p className="tenue">El podio ya está definido. Sólo tú puedes ver los nombres antes de revelarlos.</p>
      <Link to="/admin/ganadores" className="btn btn-primario btn-lg"><Trophy size={18} /> Revelar ganadores</Link>
    </Tarjeta>
  );
}
