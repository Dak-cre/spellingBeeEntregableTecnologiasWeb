export function BarraProgreso({ valor, total, texto }: { valor: number; total: number; texto?: string }) {
  const pct = total ? Math.min(100, Math.round((valor / total) * 100)) : 0;
  return (
    <div className="progreso">
      {texto && <div className="progreso-texto">{texto}</div>}
      <div className="progreso-barra"><div style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
