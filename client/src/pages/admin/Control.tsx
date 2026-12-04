import { useLoaderData } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import type { controlLoader } from '../../loaders/controlLoader';
import { Encabezado } from '../../components/ui/Encabezado';
import { BotonAccion } from '../../components/dialogos/BotonAccion';
import { ControlVista } from '../../components/control/ControlVista';
import { PasoActual } from '../../components/control/PasoActual';
import { ListaRonda } from '../../components/control/ListaRonda';

export function Control() {
  const d = useLoaderData<typeof controlLoader>();
  const reiniciar = <BotonAccion intent="reiniciar" texto="Reiniciar ensayo" icono={<RotateCcw size={16} />} variante="fantasma"
    titulo="¿Reiniciar el concurso?" mensaje="Se borran turnos y calificaciones; todos vuelven a estar activos. Útil para ensayos." textoAceptar="Reiniciar" peligro />;
  return (
    <div className="pila-grande">
      <Encabezado titulo="Control en vivo" subtitulo={`Conduce las rondas paso a paso · salen ${d.eliminadosPorRonda} por ronda`} acciones={reiniciar} />
      <ControlVista actual={d.vivo.vista} />
      <PasoActual d={d} />
      <ListaRonda d={d} />
    </div>
  );
}
