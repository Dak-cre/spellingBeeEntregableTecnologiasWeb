import type { InputHTMLAttributes, ReactNode } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string;
  error?: string;
  icono?: ReactNode;
  ayuda?: string;
}

/** Etiqueta + input con ícono + mensaje de error junto al campo */
export function Campo({ etiqueta, error, icono, ayuda, ...input }: Props) {
  return (
    <label className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <span className="campo-control">
        {icono && <span className="campo-icono">{icono}</span>}
        <input {...input} />
      </span>
      {(error || ayuda) && <span className="campo-mensaje">{error ?? ayuda}</span>}
    </label>
  );
}
