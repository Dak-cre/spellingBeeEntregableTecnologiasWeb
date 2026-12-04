import { useState } from 'react';
import { useAccion } from './useAccion';

/** Confirmar → enviar. Si el servidor pide confirmación extra (p. ej. faltan votos), la muestra y reenvía con forzar */
export function useAccionConfirmada(valores: Record<string, string>, accion?: string) {
  const [abierto, setAbierto] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const cerrar = () => { setAbierto(false); setAviso(null); };
  const a = useAccion({
    accion,
    alExito: cerrar,
    alFallo: (r) => (r.requiereConfirmacion ? setAviso(r.mensaje) : cerrar()),
  });
  const confirmar = () => a.enviar(aviso ? { ...valores, forzar: 'true' } : valores);
  return { abierto: abierto || !!aviso, aviso, abrir: () => setAbierto(true), cerrar, confirmar, enviando: a.enviando };
}
