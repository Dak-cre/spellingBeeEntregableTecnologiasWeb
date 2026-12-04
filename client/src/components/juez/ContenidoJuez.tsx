import type { DatosJuez } from '@shared/vistas';
import { VistaActual } from '../proyeccion/VistaActual';
import { EsperaTurno } from './EsperaTurno';
import { SeccionCalificar } from './SeccionCalificar';

const PUBLICAS = ['jueces', 'muerte_subita', 'resultados', 'revelacion', 'podio', 'despedida'];

/** Calificar si hay turno; si no, lo mismo que la proyección (muerte súbita, resultados, sobres…) */
export function ContenidoJuez({ d }: { d: DatosJuez }) {
  if (!d.juez?.activo) return <EsperaTurno texto="El administrador te marcó como ausente" />;
  if (d.actual) return <SeccionCalificar d={d} />;
  if (PUBLICAS.includes(d.vivo.vista)) return <div className="vista-juez"><VistaActual d={d} audio={false} /></div>;
  return <EsperaTurno />;
}
