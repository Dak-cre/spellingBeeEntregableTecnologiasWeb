import { useLoaderData } from 'react-router-dom';
import type { ganadoresLoader } from '../../loaders/ganadoresLoader';
import { useRevelarGanadores } from '../../hooks/useRevelarGanadores';
import { LUGAR } from '../../utils/formato';
import { Insignia } from '../../components/ui/Insignia';
import { Confirmar } from '../../components/ui/Confirmar';
import { EscenarioSobres } from '../../components/ganadores/EscenarioSobres';
import { AccionesRevelado } from '../../components/ganadores/AccionesRevelado';
import { SinPodio } from '../../components/ganadores/SinPodio';
import { ListaFinal } from '../../components/ganadores/ListaFinal';

export function Ganadores() {
  const d = useLoaderData<typeof ganadoresLoader>();
  const r = useRevelarGanadores(d.vivo.revelados);
  const listo = d.podio.length > 0;
  const titulo = r.pendiente === 'todos' ? '¿Revelar todos los lugares?' : `¿Revelar el ${LUGAR[Number(r.pendiente)]}?`;
  return (
    <div className="revelar">
      <Insignia tono="oro">{listo ? 'Resultados oficiales' : 'La ronda final aún no termina'}</Insignia>
      <h1 className="titulo-destacado">Los 3 Primeros Lugares</h1>
      {listo ? <EscenarioSobres podio={d.podio} revelados={d.vivo.revelados} sonido={r.sonido} alRevelar={r.pedir} todos={d.todos} /> : <SinPodio />}
      {listo && <AccionesRevelado faltan={r.faltan.length} sonido={r.sonido} concursoId={d.concursoId} alSecuencia={() => r.pedir('todos')} alSonido={r.alternarSonido} />}
      {listo && <ListaFinal todos={d.todos} />}
      {r.pendiente && <Confirmar titulo={titulo} mensaje="El sobre se abrirá en la proyección y en las pantallas de los jueces." textoAceptar="Revelar" alAceptar={r.confirmar} alCancelar={r.cancelar} />}
    </div>
  );
}
