/** Nombre y escuela en una tarjeta (resultados y despedida) */
export function TarjetaNombre({ nombre, escuela, tono = '', retraso = 0 }: { nombre: string; escuela: string; tono?: string; retraso?: number }) {
  return (
    <div className={`tarjeta-nombre ${tono}`} style={{ animationDelay: `${retraso}s` }}>
      <strong>{nombre}</strong>
      <span>{escuela}</span>
    </div>
  );
}
