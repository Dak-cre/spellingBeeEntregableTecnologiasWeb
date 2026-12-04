import { SkipForward, TimerOff } from 'lucide-react';
import { BotonAccion } from '../dialogos/BotonAccion';
import { DialogoContador } from './DialogoContador';

/** Contador y avanzar (si faltan votos, el servidor pide confirmar) */
// export function AccionesTurno({ segundos, contadorActivo }: { segundos: number; contadorActivo: boolean }) {
export function AccionesTurno() {
  // return (
  //   <div className="fila envolver">
  //     {contadorActivo
  //       ? <BotonAccion intent="contador" texto="Detener contador" icono={<TimerOff size={16} />} variante="contorno" sinConfirmar />
  //       : <DialogoContador segundos={segundos} />}
  //     <BotonAccion intent="siguiente" texto="Siguiente participante" icono={<SkipForward size={16} />} sinConfirmar />
  //   </div>
  // );
  return (
    <div className="fila envolver">
      <BotonAccion intent="siguiente" texto="Siguiente participante" icono={<SkipForward size={16} />} sinConfirmar />
    </div>
  );
}
