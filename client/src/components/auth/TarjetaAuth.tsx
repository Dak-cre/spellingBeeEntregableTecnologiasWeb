import type { ReactNode } from 'react';
import { Abeja } from '../ui/Abeja';

/** Tarjeta centrada con la abeja encima, usada en accesos y registro */
export function TarjetaAuth({ titulo, subtitulo, children }: { titulo: string; subtitulo?: string; children: ReactNode }) {
  return (
    <div className="auth">
      <div className="tarjeta auth-tarjeta">
        <Abeja tamano={170} className="auth-abeja flotar" />
        <h2>{titulo}</h2>
        {subtitulo && <p className="tenue">{subtitulo}</p>}
        {children}
      </div>
    </div>
  );
}
