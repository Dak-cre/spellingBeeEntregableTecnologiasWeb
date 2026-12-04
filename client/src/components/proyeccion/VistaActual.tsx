import type { DatosProyeccion } from '@shared/vistas';
import { VistaEspera } from './VistaEspera';
import { VistaJueces } from './VistaJueces';
import { VistaTurno } from './VistaTurno';
import { VistaMuerteSubita } from './VistaMuerteSubita';
import { VistaResultados } from './VistaResultados';
import { VistaRevelacion } from './VistaRevelacion';
import { VistaPodio } from './VistaPodio';
import { VistaDespedida } from './VistaDespedida';

/** Elige qué mostrar según lo que indique el administrador (proyección y jueces) */
export function VistaActual({ d, audio }: { d: DatosProyeccion; audio: boolean }) {
  const { vista, ronda, contadorFin } = d.vivo;
  switch (vista) {
    case 'jueces': return <VistaJueces jueces={d.jueces} />;
    case 'turno': return <VistaTurno ronda={ronda} turno={d.turno} contadorFin={contadorFin} audio={audio} orden={d.orden} />;
    case 'muerte_subita': return <VistaMuerteSubita ronda={ronda} candidatos={d.candidatos} />;
    case 'resultados': return <VistaResultados d={d} />;
    case 'revelacion': return <VistaRevelacion d={d} sonido={audio} />;
    case 'podio': return <VistaPodio nombre={d.concurso} podio={d.podio} />;
    case 'despedida': return <VistaDespedida d={d} />;
    default: return <VistaEspera nombre={d.concurso} ronda={ronda} orden={d.orden} />;
  }
}
