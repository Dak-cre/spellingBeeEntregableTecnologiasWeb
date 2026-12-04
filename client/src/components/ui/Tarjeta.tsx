import type { ReactNode } from 'react';

interface Props { titulo?: ReactNode; acciones?: ReactNode; className?: string; children: ReactNode }

export function Tarjeta({ titulo, acciones, className = '', children }: Props) {
  return (
    <section className={`tarjeta ${className}`}>
      {(titulo || acciones) && (
        <header className="tarjeta-cabecera">
          {titulo && <h3>{titulo}</h3>}
          {acciones}
        </header>
      )}
      {children}
    </section>
  );
}
