import { useMemo, useState } from 'react';
import type { DatosControl } from '@shared/vistas';
import { nombreCompleto } from '@shared/logica/calculos';

export type Filtro = 'orden' | 'puntaje' | 'eliminados';

/** Filtro (orden de pase, puntuación o eliminados) y búsqueda local sobre los participantes de la ronda */
export function useListaRonda(filas: DatosControl['filas']) {
  const [filtro, setFiltro] = useState<Filtro>('orden');
  const [busqueda, setBusqueda] = useState('');
  const lista = useMemo(() => {
    const q = busqueda.toLowerCase();
    const base = filas.filter((f) => `${nombreCompleto(f.participante)} ${f.participante.escuela}`.toLowerCase().includes(q));
    if (filtro === 'eliminados') return base.filter((f) => !f.participante.activo);
    const activos = base.filter((f) => f.participante.activo);
    return filtro === 'orden' ? [...activos].sort((a, b) => Number(a.esDesempate) - Number(b.esDesempate) || a.orden - b.orden) : activos;
  }, [filas, filtro, busqueda]);
  return { filtro, setFiltro: (v: string) => setFiltro(v as Filtro), busqueda, setBusqueda, lista };
}
