import { Infinity as Infinito, Ruler } from 'lucide-react';
import { Campo } from '../ui/Campo';

interface Props { modo: 'ilimitado' | 'rango'; alModo: (m: 'ilimitado' | 'rango') => void; limite: string; alLimite: (v: string) => void; error?: string }

/** Número de participantes: ilimitado (se guarda null) o con máximo */
export function CampoLimite({ modo, alModo, limite, alLimite, error }: Props) {
  const opcion = (m: 'ilimitado' | 'rango', texto: string, Icono: typeof Ruler) => (
    <label className={`opcion-radio ${modo === m ? 'activa' : ''}`}>
      <input type="radio" name="modoParticipantes" value={m} checked={modo === m} onChange={() => alModo(m)} /> <Icono size={17} /> {texto}
    </label>
  );
  return (
    <div className="campo">
      <span className="campo-etiqueta">Número de participantes</span>
      <div className="fila envolver">{opcion('ilimitado', 'Ilimitado', Infinito)}{opcion('rango', 'Con máximo', Ruler)}</div>
      {modo === 'rango'
        ? <Campo name="limiteParticipantes" etiqueta="Máximo de participantes" type="number" min={3} value={limite} onChange={(e) => alLimite(e.target.value)} error={error} placeholder="Ej. 30" />
        : <input type="hidden" name="limiteParticipantes" value="" />}
    </div>
  );
}
