import { Timer } from 'lucide-react';
import { useCuentaRegresiva } from '../../hooks/useCuentaRegresiva';

/** Cuenta regresiva visible (muerte súbita / tiempo de respuesta) */
export function Temporizador({ fin, grande }: { fin: number | null; grande?: boolean }) {
  const s = useCuentaRegresiva(fin);
  if (s === null) return null;
  return (
    <div className={`temporizador ${grande ? 'grande' : ''} ${s <= 5 ? 'urgente' : ''}`}>
      <Timer size={grande ? 48 : 18} /> 0:{String(s).padStart(2, '0')}
    </div>
  );
}
