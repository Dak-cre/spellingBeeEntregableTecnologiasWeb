import { useState } from 'react';

interface Opcion { valor: string; texto: string }
interface Props { etiqueta: string; name: string; opciones: Opcion[]; inicial: string; error?: string }

/** Grupo de botones para elegir una opción; manda el valor en un input oculto */
export function Segmentado({ etiqueta, name, opciones, inicial, error }: Props) {
  const [valor, setValor] = useState(inicial);
  return (
    <div className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <input type="hidden" name={name} value={valor} />
      <div className="segmentado">
        {opciones.map((o) => (
          <button type="button" key={o.valor} className={o.valor === valor ? 'activo' : ''} onClick={() => setValor(o.valor)}>{o.texto}</button>
        ))}
      </div>
      {error && <span className="campo-mensaje">{error}</span>}
    </div>
  );
}
