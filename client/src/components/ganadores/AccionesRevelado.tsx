import { Flag, HeartHandshake, MonitorPlay, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { Boton } from '../ui/Boton';
import { BotonAccion } from '../dialogos/BotonAccion';

interface Props { faltan: number; sonido: boolean; concursoId: string; alSecuencia: () => void; alSonido: () => void }

/** Botones de la pantalla de ganadores: revelar, podio, agradecimiento y finalizar el concurso */
export function AccionesRevelado({ faltan, sonido, concursoId, alSecuencia, alSonido }: Props) {
  return (
    <div className="fila centrado envolver acciones-revelado">
      {faltan > 0
        ? <Boton variante="contorno" icono={<Sparkles size={16} />} onClick={alSecuencia}>Revelar todos en secuencia (3° → 2° → 1°)</Boton>
        : <>
            <BotonAccion intent="vista" valores={{ vista: 'podio' }} texto="Mostrar podio" icono={<MonitorPlay size={16} />} variante="contorno"
              titulo="¿Mostrar el podio final?" mensaje="La proyección y los jueces verán el podio con confeti." textoAceptar="Mostrar podio" />
            <BotonAccion intent="vista" valores={{ vista: 'despedida' }} texto="Gracias a todos los participantes" icono={<HeartHandshake size={16} />}
              titulo="¿Mostrar el agradecimiento final?" mensaje="Aparecerán los nombres y escuelas de todos los participantes." textoAceptar="Mostrar" />
            <BotonAccion intent="finalizar" valores={{ id: concursoId }} texto="Finalizar concurso" icono={<Flag size={16} />} variante="exito"
              titulo="¿Finalizar el concurso?" mensaje="Se guardan los 3 primeros lugares y el concurso pasa a 'Concursos anteriores'." textoAceptar="Finalizar" />
          </>}
      <Boton variante="fantasma" icono={sonido ? <Volume2 size={16} /> : <VolumeX size={16} />} onClick={alSonido}>{sonido ? 'Voz activada' : 'Voz apagada'}</Boton>
    </div>
  );
}
