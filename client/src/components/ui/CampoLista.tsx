import type { ReactNode, SelectHTMLAttributes } from 'react';

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  etiqueta: string; error?: string; icono?: ReactNode;
  opciones: { valor: string; texto: string }[];
}

/** Etiqueta + lista desplegable (select) con el mismo estilo que Campo */
export function CampoLista({ etiqueta, error, icono, opciones, ...select }: Props) {
  return (
    <label className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <span className="campo-control">
        {icono && <span className="campo-icono">{icono}</span>}
        <select {...select}>{opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}</select>
      </span>
      {error && <span className="campo-mensaje">{error}</span>}
    </label>
  );
}
