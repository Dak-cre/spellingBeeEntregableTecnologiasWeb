// Manejo de un código repartido en varias casillas (login de jueces)
import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';

export function useCodigoCasillas(largo = 8) {
  const [letras, setLetras] = useState<string[]>(Array(largo).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const enfocar = (i: number) => refs.current[Math.max(0, Math.min(largo - 1, i))]?.focus();

  const escribir = (i: number, valor: string) => {
    const letra = valor.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-1);
    setLetras((l) => l.map((x, j) => (j === i ? letra : x)));
    if (letra) enfocar(i + 1);
  };
  const teclaAbajo = (i: number) => (e: KeyboardEvent) => {
    if (e.key === 'Backspace' && !letras[i]) enfocar(i - 1);
  };
  const pegar = (e: ClipboardEvent) => {
    e.preventDefault();
    const texto = e.clipboardData.getData('text').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, largo);
    setLetras(Array.from({ length: largo }, (_, i) => texto[i] ?? ''));
    enfocar(texto.length);
  };

  return { letras, refs, escribir, teclaAbajo, pegar, codigo: letras.join('') };
}
