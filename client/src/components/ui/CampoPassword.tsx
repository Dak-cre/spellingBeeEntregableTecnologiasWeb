import { useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

interface Props extends InputHTMLAttributes<HTMLInputElement> { etiqueta: string; error?: string }

/** Contraseña con botón para mostrar u ocultar */
export function CampoPassword({ etiqueta, error, ...input }: Props) {
  const [ver, setVer] = useState(false);
  return (
    <label className={`campo ${error ? 'campo-error' : ''}`}>
      <span className="campo-etiqueta">{etiqueta}</span>
      <span className="campo-control">
        <span className="campo-icono"><Lock size={18} /></span>
        <input {...input} type={ver ? 'text' : 'password'} />
        <button type="button" className="ojo" onClick={() => setVer((v) => !v)} aria-label={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
          {ver ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </span>
      {error && <span className="campo-mensaje">{error}</span>}
    </label>
  );
}
