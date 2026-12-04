import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { nombreCompleto } from '@shared/logica/calculos';
import { Tarjeta } from '../ui/Tarjeta';
import { Boton } from '../ui/Boton';
import { DialogoMuerteSubita } from './DialogoMuerteSubita';

/** Empate en el corte: aparece el aviso de candidatos a muerte súbita (se abre solo) */
export function Desempate({ d }: { d: DatosControl }) {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => { setAbierto(true); }, []);
  const empatados = d.empate ?? [];
  return (
    <Tarjeta titulo={`Candidatos a muerte súbita · empate con ${empatados[0]?.puntaje} puntos`} className="tarjeta-paso paso-ms">
      <p className="tenue">No se puede decidir quién pasa a la ronda {d.vivo.ronda + 1}: estos participantes tienen la misma puntuación en el corte.</p>
      <div className="chips">{empatados.map((f) => <span key={f.participante.id} className="chip chip-grande chip-rojo">{nombreCompleto(f.participante)}</span>)}</div>
      <Boton variante="peligro" tamano="lg" icono={<Zap size={18} />} onClick={() => setAbierto(true)}>Iniciar muerte súbita</Boton>
      {abierto && <DialogoMuerteSubita d={d} alCerrar={() => setAbierto(false)} />}
    </Tarjeta>
  );
}
