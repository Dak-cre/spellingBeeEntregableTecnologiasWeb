import type { ReactNode } from 'react';

export function TarjetaEstadistica({ icono, valor, texto }: { icono: ReactNode; valor: ReactNode; texto: string }) {
  return (
    <div className="tarjeta estadistica">
      <span className="estadistica-icono">{icono}</span>
      <div><strong>{valor}</strong><span className="tenue chico">{texto}</span></div>
    </div>
  );
}
