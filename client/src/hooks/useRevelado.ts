// Secuencia del sobre: sacudida → abrir → confeti + voz (sin efectos de sonido)
import { useEffect, useRef, useState } from 'react';
import { lanzarConfeti } from '../utils/confeti';
import { anunciarGanador } from '../utils/voz';

type Fase = 'cerrado' | 'agitando' | 'abierto';

export function useRevelado(revelado: boolean, lugar: number, nombre: string, escuela: string, sonido: boolean) {
  const [fase, setFase] = useState<Fase>(revelado ? 'abierto' : 'cerrado'); // al recargar no se repite la animación
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!revelado) return setFase('cerrado');
    if (fase !== 'cerrado') return;
    setFase('agitando');
    const t1 = setTimeout(() => setFase('abierto'), 620);
    const t2 = setTimeout(() => {
      if (sonido) anunciarGanador(lugar, nombre, escuela); // sólo la voz, sin efectos
      lanzarConfeti(lugar, ref.current);
    }, 1040);
    return () => { clearTimeout(t1); clearTimeout(t2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revelado]);

  return { fase, ref };
}
