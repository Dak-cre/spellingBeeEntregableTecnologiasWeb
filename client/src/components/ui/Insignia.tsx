import type { ReactNode } from 'react';

type Tono = 'oro' | 'verde' | 'rojo' | 'gris' | 'morado';

export function Insignia({ tono = 'oro', pulso, children }: { tono?: Tono; pulso?: boolean; children: ReactNode }) {
  return (
    <span className={`insignia insignia-${tono}`}>
      {pulso && <span className="insignia-punto" />}
      {children}
    </span>
  );
}
