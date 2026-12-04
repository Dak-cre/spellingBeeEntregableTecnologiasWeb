import type { CSSProperties } from 'react';

interface Opcion { valor: string; texto: string; extra?: number | string }

/** Selector tipo "píldora" con un indicador que se desliza hacia la opción elegida */
export function SelectorDeslizante({ opciones, valor, alCambiar }: { opciones: Opcion[]; valor: string; alCambiar: (v: string) => void }) {
  const i = Math.max(0, opciones.findIndex((o) => o.valor === valor));
  const estilo = { '--n': opciones.length, '--i': i } as CSSProperties;
  return (
    <div className="selector-deslizante" style={estilo} role="tablist">
      <span className="selector-indicador" aria-hidden />
      {opciones.map((o) => (
        <button key={o.valor} type="button" role="tab" aria-selected={o.valor === valor} className={o.valor === valor ? 'activa' : ''} onClick={() => alCambiar(o.valor)}>
          {o.texto}{o.extra !== undefined && <span className="pestana-extra">{o.extra}</span>}
        </button>
      ))}
    </div>
  );
}
