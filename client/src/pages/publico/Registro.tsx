import { Link, useLoaderData } from 'react-router-dom';
import { House } from 'lucide-react';
import type { registerLoader } from '../../loaders/registerLoader';
import { TarjetaAuth } from '../../components/auth/TarjetaAuth';
import { FormRegistro } from '../../components/auth/FormRegistro';
import { Vacio } from '../../components/ui/Vacio';
import { Pie } from '../../components/layout/Pie';
import { BarraCarga } from '../../components/layout/BarraCarga';

/** Registro público de participantes (pantalla propia, sin barra de navegación) */
export function Registro() {
  const { concursos, elegido } = useLoaderData<typeof registerLoader>();
  return (
    <div className="pagina">
      <BarraCarga />
      <Link to="/" className="boton-inicio" aria-label="Inicio"><House size={22} /></Link>
      <TarjetaAuth titulo="Registro de participante" subtitulo="Spelling Bee">
        {concursos.length ? <FormRegistro concursos={concursos} elegido={elegido} /> : <Vacio texto="Por ahora no hay concursos con inscripciones abiertas." />}
      </TarjetaAuth>
      <Pie />
    </div>
  );
}
