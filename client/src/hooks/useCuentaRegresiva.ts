import { useEffect, useState } from 'react';

/** Segundos que faltan para `fin` (timestamp); null si no hay contador */
export function useCuentaRegresiva(fin: number | null) {
  const calcular = () => (fin ? Math.max(0, Math.ceil((fin - Date.now()) / 1000)) : null);
  const [restante, setRestante] = useState(calcular);

  useEffect(() => {
    setRestante(calcular());
    if (!fin) return;
    const id = setInterval(() => setRestante(calcular()), 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fin]);

  return restante;
}
