import type { DatosControl } from '@shared/vistas';
import { nombreCompleto } from '@shared/logica/calculos';
import { EstadoParticipante } from './EstadoParticipante';
import { AccionesParticipante } from './AccionesParticipante';

type Fila = DatosControl['filas'][number];
const TURNO = { pendiente: 'Pendiente', abierto: 'En turno', cerrado: 'Calificado' } as const;

export function FilaRonda({ f, ronda, porOrden, actual }: { f: Fila; ronda: number; porOrden: boolean; actual?: string }) {
  const p = f.participante;
  return (
    <tr className={`${p.activo ? '' : 'apagada'} ${p.id === actual ? 'resaltada' : ''}`}>
      <td className="posicion">{porOrden ? (f.esDesempate ? '⚡' : f.orden === 999 ? '—' : f.orden) : f.posicion}</td>
      <td><strong>{nombreCompleto(p)}</strong><div className="tenue chico">{p.escuela}</div></td>
      <td className="palabra-celda">{f.palabra || '—'}</td>
      <td className="tenue">{f.estadoTurno ? TURNO[f.estadoTurno] : '—'}</td>
      <td className="num fuerte">{f.puntaje}{f.desempate > 0 && <span className="texto-rojo chico"> +{f.desempate}</span>}</td>
      <td><EstadoParticipante p={p} ronda={ronda} /></td>
      <td className="acciones"><AccionesParticipante p={p} ronda={ronda} /></td>
    </tr>
  );
}
