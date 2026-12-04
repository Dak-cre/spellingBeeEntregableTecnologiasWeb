import type { EstadoConcurso } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';

const ESTADOS: Record<EstadoConcurso, { texto: string; tono: 'verde' | 'oro' | 'gris' }> = {
  en_curso: { texto: 'En curso', tono: 'verde' },
  programado: { texto: 'Programado', tono: 'oro' },
  finalizado: { texto: 'Finalizado', tono: 'gris' },
};

export function InsigniaEstado({ estado }: { estado: EstadoConcurso }) {
  const e = ESTADOS[estado];
  return <Insignia tono={e.tono} pulso={estado === 'en_curso'}>{e.texto}</Insignia>;
}
