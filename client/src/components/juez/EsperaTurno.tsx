import { Abeja } from '../ui/Abeja';

export function EsperaTurno({ texto = 'Esperando al siguiente participante…' }: { texto?: string }) {
  return (
    <div className="tarjeta espera">
      <Abeja tamano={130} className="flotar" />
      <h3>{texto}</h3>
      <p className="tenue">La pantalla se actualiza sola cuando el administrador inicia el turno.</p>
    </div>
  );
}
