import type { Participante } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';

/** Activo · pasa directo · eliminado (con motivo si lo eliminó el admin) */
export function EstadoParticipante({ p, ronda }: { p: Participante; ronda: number }) {
  if (!p.activo) return <><Insignia tono="gris">Eliminado R{p.rondaEliminado}</Insignia>{p.motivo && <span className="tenue chico"> {p.motivo}</span>}</>;
  if (p.pase === ronda) return <Insignia tono="morado">Pasa a la ronda {ronda + 1}</Insignia>;
  return <Insignia tono="verde">Activo</Insignia>;
}
