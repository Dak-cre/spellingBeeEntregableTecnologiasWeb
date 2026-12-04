import { Abeja } from '../ui/Abeja';

/** Cuando no hay un concurso en curso */
export function SinConcurso() {
  return (
    <div className="proy-centro">
      <Abeja tamano={220} className="flotar" />
      <h1 className="proy-titulo">Spelling Bee</h1>
      <p className="proy-sub">Aún no hay un concurso en curso.</p>
    </div>
  );
}
