import { useState } from 'react';
import type { Concurso } from '@shared/tipos';

/** Estado local del formulario de concurso (jueces y límite se reflejan en la vista previa) */
export function useFormConcurso(c: Concurso | null) {
  const [jueces, setJueces] = useState(c?.numJueces ?? 3);
  const [modo, setModo] = useState<'ilimitado' | 'rango'>(c?.limiteParticipantes ? 'rango' : 'ilimitado');
  const [limite, setLimite] = useState(c?.limiteParticipantes ? String(c.limiteParticipantes) : '');
  return { jueces, setJueces, modo, setModo, limite, setLimite, maximo: modo === 'rango' && Number(limite) >= 3 ? Number(limite) : null };
}
