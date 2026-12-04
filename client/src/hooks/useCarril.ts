// Un "carril" de la cascada: muestra un nombre y, cada vez que termina de caer,
// pasa al siguiente que le toca (carril 0 → nombres 0, 6, 12…; carril 1 → 1, 7, 13…).
// Así sólo caen pocos nombres a la vez, pero con el tiempo aparecen TODOS y se repiten.
import { useState } from 'react';

export function useCarril(total: number, carril: number, carriles: number) {
  const [indice, setIndice] = useState(carril);
  const siguiente = () => setIndice((i) => (i + carriles) % Math.max(total, 1));
  return { indice: indice % Math.max(total, 1), siguiente };
}
