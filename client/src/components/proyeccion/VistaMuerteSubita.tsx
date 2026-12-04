import { Zap } from 'lucide-react';

interface Props { ronda: number; candidatos: { nombre: string; escuela: string }[] }

/** "Iniciando muerte súbita": rojo, latido y suspenso */
export function VistaMuerteSubita({ ronda, candidatos }: Props) {
  return (
    <div className="proy-contenido muerte-subita">
      <div className="ms-icono"><Zap size={56} /></div>
      <span className="ms-etiqueta">Empate en el corte de la ronda {ronda}</span>
      <h1 className="ms-titulo">Iniciando muerte súbita</h1>
      <p className="proy-sub">Una palabra, tiempo límite. Sólo los mejores siguen en competencia.</p>
      <div className="ms-candidatos">
        {candidatos.map((c, i) => (
          <div key={c.nombre} className="ms-candidato" style={{ animationDelay: `${0.4 + i * 0.15}s` }}>
            <strong>{c.nombre}</strong><span>{c.escuela}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
