const COLORES = ['#f7b32b', '#ffffff', '#ff8a3d', '#a78bfa'];

export function Confeti() {
  return (
    <div className="confeti" aria-hidden>
      {Array.from({ length: 50 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.4}s`, background: COLORES[i % 4] }} />
      ))}
    </div>
  );
}
