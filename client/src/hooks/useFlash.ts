import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { tomarFlash } from '../utils/flash';
import { useToast } from './useToast';

/** Muestra el mensaje pendiente después de una redirección (p. ej. "Concurso creado") */
export function useFlash() {
  const { key } = useLocation();
  const avisar = useToast();
  useEffect(() => {
    const m = tomarFlash();
    if (m) avisar(m, 'exito');
  }, [key, avisar]);
}
