import { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { Volume2 } from 'lucide-react';
import type { proyeccionLoader } from '../../loaders/proyeccionLoader';
import { activarAudio } from '../../utils/sonido';
import { VistaActual } from '../../components/proyeccion/VistaActual';
import { SinConcurso } from '../../components/proyeccion/SinConcurso';

/** Pantalla para el público: sólo lectura y sin puntajes. Se actualiza sola. */
export function Proyeccion() {
  const d = useLoaderData<typeof proyeccionLoader>();
  const [audio, setAudio] = useState(false);
  const activar = () => {
    activarAudio(); // los navegadores exigen un clic antes de reproducir sonido
    setAudio(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  };
  return (
    <div className="proyeccion">
      {!audio && <button className="proy-audio" onClick={activar}><Volume2 size={20} /> Clic para activar voz y pantalla completa</button>}
      {d ? <VistaActual d={d} audio={audio} /> : <SinConcurso />}
    </div>
  );
}
