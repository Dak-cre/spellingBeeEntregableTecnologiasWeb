// Lee en voz alta nombre y palabra cada vez que cambia el turno (si la lectura automática está encendida).
// También da funciones para repetir sólo el nombre o sólo la palabra.
import { useEffect, useState } from 'react';
import { anunciarTurno, decirNombre, decirPalabra } from '../utils/voz';

const CLAVE = 'spelling-bee-lectura-automatica';

/**
 * @param clave      id del turno: al cambiar, se vuelve a leer
 * @param habilitado false mientras la pantalla no tenga permiso de audio (proyección)
 * @param modo  'siempre' (proyección) · 'preferencia' (admin: botón para encender/apagar) · 'manual' (juez: sólo botones)
 */
export function useAnuncioTurno(clave: string, nombre: string, palabra: string, habilitado = true, modo: 'siempre' | 'preferencia' | 'manual' = 'preferencia') {
  const [activo, setActivo] = useState(() => modo === 'siempre' || (modo === 'preferencia' && localStorage.getItem(CLAVE) !== 'no'));

  useEffect(() => {
    if (habilitado && activo && nombre) anunciarTurno(nombre, palabra);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, palabra, activo, habilitado]);

  const alternar = () => setActivo((a) => { localStorage.setItem(CLAVE, a ? 'no' : 'si'); return !a; });
  return { activo, alternar, nombre: () => decirNombre(nombre), palabra: () => decirPalabra(palabra) };
}

export type Voz = ReturnType<typeof useAnuncioTurno>;
