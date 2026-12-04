import type { ReactNode } from 'react';

export function Vacio({ icono, texto }: { icono?: ReactNode; texto: string }) {
  return <div className="vacio">{icono}<p>{texto}</p></div>;
}
