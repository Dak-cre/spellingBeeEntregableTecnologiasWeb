/** Presentación del jurado con su semblanza (RF-02) */
export function VistaJueces({ jueces }: { jueces: { nombre: string; semblanza: string }[] }) {
  return (
    <div className="proy-contenido">
      <h1 className="proy-encabezado">Nuestro jurado</h1>
      <div className="proy-jueces">
        {jueces.map((j, i) => (
          <div key={j.nombre} className="proy-juez" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="proy-juez-nombre">{j.nombre}</div>
            <p>{j.semblanza}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
