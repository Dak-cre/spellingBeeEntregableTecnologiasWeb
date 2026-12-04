import { useState } from 'react';
import { Star } from 'lucide-react';

interface Props { valor: number; alCambiar: (v: number) => void; bloqueado?: boolean }

/**
 * Calificación tipo Google: tocar la 3.ª pinta 1-3; tocar la 2.ª deja 1-2.
 * Tocar otra vez la estrella elegida baja una (con 1 estrella → 0).
 */
export function Estrellas({ valor, alCambiar, bloqueado }: Props) {
  const [encima, setEncima] = useState<number | null>(null);
  const mostrado = encima ?? valor;
  return (
    <div className="estrellas" onMouseLeave={() => setEncima(null)} role="radiogroup" aria-label={`Calificación: ${valor} de 3 estrellas`}>
      {[1, 2, 3].map((n) => (
        <button key={n} type="button" className={`estrella ${n <= mostrado ? 'llena' : ''}`} disabled={bloqueado} role="radio" aria-checked={valor === n}
          aria-label={`${n} estrella${n > 1 ? 's' : ''}`} onMouseEnter={() => setEncima(n)} onClick={() => { setEncima(null); alCambiar(valor === n ? n - 1 : n); }}>
          <Star size={58} strokeWidth={1.5} />
        </button>
      ))}
    </div>
  );
}
