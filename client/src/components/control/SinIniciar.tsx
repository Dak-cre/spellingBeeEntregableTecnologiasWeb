import { Play } from 'lucide-react';
import type { DatosControl } from '@shared/vistas';
import { Tarjeta } from '../ui/Tarjeta';
import { BotonAccion } from '../dialogos/BotonAccion';

/** Antes de la ronda 1: lista de verificación (avisa, no bloquea, si faltan palabras) */
export function SinIniciar({ d }: { d: DatosControl }) {
  const checks = [
    { ok: d.totalParticipantes >= 3, t: `${d.totalParticipantes} participantes registrados · salen ${d.eliminadosPorRonda} por ronda` },
    { ok: d.jueces.length >= 1, t: `${d.jueces.length} jueces activos` },
    { ok: d.palabrasLibres >= d.totalParticipantes, t: `${d.palabrasLibres} palabras fáciles disponibles para ${d.totalParticipantes} participantes` },
  ];
  return (
    <Tarjeta titulo="Antes de comenzar" className="tarjeta-paso">
      <ul className="checklist">{checks.map((c) => <li key={c.t} className={c.ok ? '' : 'aviso'}>{c.ok ? '✓' : '!'} {c.t}</li>)}</ul>
      <p className="tenue">Al iniciar se sortea el orden, se asigna una palabra fácil a cada uno y de inmediato pasa el primer participante (la voz lee su nombre y su palabra).</p>
      <BotonAccion intent="iniciarRonda" texto="Iniciar ronda 1" icono={<Play size={18} />} tamano="lg" disabled={d.totalParticipantes < 3 || !d.jueces.length}
        titulo="¿Iniciar la ronda 1?" mensaje="Se sorteará el orden, se asignarán las palabras y pasará el primer participante. Ya no se podrán inscribir participantes." textoAceptar="Iniciar ronda" />
    </Tarjeta>
  );
}
