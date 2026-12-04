import { Minus, Plus } from 'lucide-react';

interface Props { etiqueta: string; name: string; valor: number; min: number; max: number; alCambiar: (n: number) => void; error?: string; ayuda?: string }

/** Contador numérico con botones − / + (manda el valor en un input oculto) */
export function Contador({ etiqueta, name, valor, min, max, alCambiar, error, ayuda }: Props) {
  return (
    <div className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <input type="hidden" name={name} value={valor} />
      <div className="contador">
        <button type="button" onClick={() => alCambiar(Math.max(min, valor - 1))} disabled={valor <= min} aria-label="Menos"><Minus size={18} /></button>
        <output aria-live="polite">{valor}</output>
        <button type="button" onClick={() => alCambiar(Math.min(max, valor + 1))} disabled={valor >= max} aria-label="Más"><Plus size={18} /></button>
      </div>
      {(error || ayuda) && <span className="campo-mensaje">{error ?? ayuda}</span>}
    </div>
  );
}
