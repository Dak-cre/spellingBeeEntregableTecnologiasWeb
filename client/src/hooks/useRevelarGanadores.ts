import { useState } from 'react';
import { useSubmit } from 'react-router-dom';
import { activarAudio } from '../utils/sonido';
import { useToast } from './useToast';

/** Confirmación + revelado uno por uno o en secuencia (3.º → 2.º → 1.º) */
export function useRevelarGanadores(revelados: number[]) {
  const enviar = useSubmit();
  const avisar = useToast();
  const [pendiente, setPendiente] = useState<number | 'todos' | null>(null);
  const [sonido, setSonido] = useState(true);
  const faltan = [3, 2, 1].filter((l) => !revelados.includes(l));
  const revelar = (lugar: number) => enviar({ intent: 'revelar', lugar: String(lugar) }, { method: 'post', navigate: false, fetcherKey: `revelar-${lugar}` });

  const confirmar = () => {
    activarAudio(); // el clic habilita el sonido
    if (pendiente === 'todos') faltan.forEach((l, i) => setTimeout(() => revelar(l), i * 1600));
    else if (pendiente) revelar(pendiente);
    avisar(pendiente === 'todos' ? 'Revelando en secuencia…' : 'Revelando…');
    setPendiente(null);
  };
  return { pendiente, pedir: setPendiente, cancelar: () => setPendiente(null), confirmar, faltan, sonido, alternarSonido: () => setSonido((s) => !s) };
}
