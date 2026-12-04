import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'contorno' | 'fantasma' | 'peligro' | 'exito';
  tamano?: 'sm' | 'md' | 'lg';
  ancho?: boolean;
  icono?: ReactNode;
  cargando?: boolean;
}

export function Boton({ variante = 'primario', tamano = 'md', ancho, icono, cargando, className = '', children, disabled, ...resto }: Props) {
  const clases = `btn btn-${variante} btn-${tamano} ${ancho ? 'btn-ancho' : ''} ${className}`;
  return (
    <button className={clases} disabled={disabled || cargando} {...resto}>
      {cargando ? <LoaderCircle size={18} className="girar" /> : icono}
      {children}
    </button>
  );
}
