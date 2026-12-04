import { CircleCheck } from 'lucide-react';
import { Boton } from '../ui/Boton';

export function RegistroExitoso({ mensaje, alOtro }: { mensaje: string; alOtro: () => void }) {
  return (
    <div className="registro-exito">
      <CircleCheck size={52} />
      <h3>¡Registro completo!</h3>
      <p className="tenue">{mensaje}. Te esperamos el día del concurso.</p>
      <Boton variante="contorno" onClick={alOtro}>Registrar a otra persona</Boton>
    </div>
  );
}
