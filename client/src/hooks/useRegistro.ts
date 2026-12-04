import { useState } from 'react';
import { useAccion } from './useAccion';

/** Registro público de participante: errores por campo y mensaje de éxito */
export function useRegistro() {
  const [exito, setExito] = useState('');
  const [errores, setErrores] = useState<Record<string, string>>({});
  const a = useAccion({
    alExito: (r) => { setErrores({}); setExito(r.mensaje); },
    alFallo: (r) => setErrores(r.errores ?? { general: r.mensaje }),
  });
  return { exito, errores, fetcher: a.fetcher, enviando: a.enviando, otro: () => setExito('') };
}
