import type { ReactNode } from 'react';

/** Título de página o sección con subtítulo y acciones a la derecha */
export function Encabezado({ titulo, subtitulo, acciones }: { titulo: string; subtitulo?: string; acciones?: ReactNode }) {
  return (
    <div className="encabezado">
      <div>
        <h2>{titulo}</h2>
        {subtitulo && <p className="tenue">{subtitulo}</p>}
      </div>
      {acciones && <div className="fila">{acciones}</div>}
    </div>
  );
}
