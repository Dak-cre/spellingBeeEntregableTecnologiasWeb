import type { DatosProyeccion } from '@shared/vistas';
import { TarjetaNombre } from './TarjetaNombre';

/** "Gracias por su participación" con la lista de eliminados (o resultados de la muerte súbita) */
export function VistaResultados({ d }: { d: DatosProyeccion }) {
  const ms = d.vivo.desempatados.length > 0;
  return (
    <div className={`proy-contenido ${ms ? 'resultados-ms' : ''}`}>
      <span className="ms-etiqueta">{ms ? 'Resultados de la muerte súbita' : `Resultados de la ronda ${d.vivo.ronda}`}</span>
      <h1 className="proy-encabezado">¡Gracias por su participación!</h1>
      {ms && d.sobrevivientes.length > 0 && (
        <>
          <p className="proy-sub">Siguen en competencia</p>
          <div className="rejilla-nombres">{d.sobrevivientes.map((p, i) => <TarjetaNombre key={p.nombre} {...p} tono="avanza" retraso={i * 0.1} />)}</div>
        </>
      )}
      <p className="proy-sub">Concluyen su participación en la ronda {d.vivo.ronda}</p>
      <div className="rejilla-nombres">{d.eliminados.map((p, i) => <TarjetaNombre key={p.nombre} {...p} retraso={0.3 + i * 0.08} />)}</div>
    </div>
  );
}
