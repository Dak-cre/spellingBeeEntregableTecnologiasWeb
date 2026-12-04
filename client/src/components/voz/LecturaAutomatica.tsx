import { Volume2, VolumeX } from 'lucide-react';
import type { Voz } from '../../hooks/useAnuncioTurno';

/** Enciende o apaga la lectura automática de nombre y palabra en esta pantalla */
export function LecturaAutomatica({ voz }: { voz: Voz }) {
  return (
    <button type="button" className={`boton-voz ${voz.activo ? 'activo' : ''}`} onClick={voz.alternar}>
      {voz.activo ? <Volume2 size={16} /> : <VolumeX size={16} />} {voz.activo ? 'Lectura automática: sí' : 'Lectura automática: no'}
    </button>
  );
}
