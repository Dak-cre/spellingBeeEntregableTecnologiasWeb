import { useLoaderData } from 'react-router-dom';
import type { inicioLoader } from '../../loaders/inicioLoader';
import { Hero } from '../../components/home/Hero';
import { SeccionEnCurso } from '../../components/home/SeccionEnCurso';
import { SeccionProximos } from '../../components/home/SeccionProximos';
import { SeccionPasados } from '../../components/home/SeccionPasados';
import { SeccionJurado } from '../../components/home/SeccionJurado';

export function Inicio() {
  const { enCurso, proximos, pasados, jueces } = useLoaderData<typeof inicioLoader>();
  return (
    <>
      <Hero />
      <SeccionEnCurso concurso={enCurso} />
      <SeccionJurado jueces={jueces} />
      <SeccionProximos concursos={proximos} />
      <SeccionPasados concursos={pasados} />
    </>
  );
}
