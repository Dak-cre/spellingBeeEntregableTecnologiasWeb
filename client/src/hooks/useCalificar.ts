import { useEffect, useState } from 'react';
import { useAccion } from './useAccion';

/** Estrellas elegidas (0 a 3, empieza en 0) → confirmar → enviar a rateTurnAction */
export function useCalificar(turnoId?: string) {
  const [valor, setValor] = useState(0);
  const [confirmando, setConfirmando] = useState(false);
  const a = useAccion({ alExito: () => setConfirmando(false), alFallo: () => setConfirmando(false) });
  useEffect(() => { setValor(0); }, [turnoId]); // turno nuevo, estrellas vacías
  const enviar = () => turnoId && a.enviar({ intent: 'calificar', turnoId, puntaje: String(valor) });
  return { valor, setValor, confirmando, pedir: () => setConfirmando(true), cancelar: () => setConfirmando(false), enviar, enviando: a.enviando };
}
