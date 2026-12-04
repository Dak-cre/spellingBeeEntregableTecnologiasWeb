import type { TextareaHTMLAttributes } from 'react';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  etiqueta: string;
  error?: string;
  ayuda?: string;
}

export function AreaTexto({ etiqueta, error, ayuda, ...area }: Props) {
  return (
    <label className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <span className="campo-control"><textarea rows={4} {...area} /></span>
      {(error || ayuda) && <span className="campo-mensaje">{error ?? ayuda}</span>}
    </label>
  );
}
