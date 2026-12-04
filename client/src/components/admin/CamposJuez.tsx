import { useState } from 'react';
import type { Juez } from '@shared/tipos';
import { contarPalabras } from '@shared/esquemas/comunes';
import { Campo } from '../ui/Campo';
import { AreaTexto } from '../ui/AreaTexto';

export function CamposJuez({ errores: e, juez }: { errores: Record<string, string>; juez?: Juez }) {
  const [semblanza, setSemblanza] = useState(juez?.semblanza ?? '');
  const n = contarPalabras(semblanza);
  return (
    <>
      <Campo name="nombre" etiqueta="Nombre completo *" defaultValue={juez?.nombre} error={e.nombre} placeholder="Mtra. Laura Méndez" autoFocus />
      <AreaTexto name="semblanza" etiqueta="Semblanza" value={semblanza} onChange={(x) => setSemblanza(x.target.value)} error={e.semblanza}
        ayuda={`${n} / 120 palabras · se presenta en la proyección antes del concurso`} rows={5} />
    </>
  );
}
