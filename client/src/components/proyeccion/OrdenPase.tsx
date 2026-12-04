import type { FilaOrden } from '@shared/logica/ordenPase';

const ESTADO = { pendiente: 'En espera', turno: 'En turno', listo: 'Ya pasó' };

/** Orden de pase para visitantes y proyección: número, nombre y escuela (sin puntuación) */
export function OrdenPase({ orden, titulo = 'Orden de pase' }: { orden: FilaOrden[]; titulo?: string }) {
  if (!orden.length) return null;
  return (
    <section className="orden-pase">
      <span className="etiqueta">{titulo} · {orden.length}</span>
      <ol>
        {orden.map((f) => (
          <li key={f.orden + f.nombre} className={`orden-${f.estado}`}>
            <span className="orden-num">{f.orden}</span>
            <div><strong>{f.nombre}</strong><small>{f.escuela}</small></div>
            <em>{ESTADO[f.estado]}</em>
          </li>
        ))}
      </ol>
    </section>
  );
}
