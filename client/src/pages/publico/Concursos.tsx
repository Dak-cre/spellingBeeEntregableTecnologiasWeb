import { useLoaderData } from 'react-router-dom';
import type { concursosLoader } from '../../loaders/concursosLoader';
import { Encabezado } from '../../components/ui/Encabezado';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { Vacio } from '../../components/ui/Vacio';
import { Pestanas } from '../../components/comun/Pestanas';
import { FilaConcurso } from '../../components/comun/FilaConcurso';

const FILTROS = [{ valor: '', texto: 'Todos' }, { valor: 'en_curso', texto: 'En curso' }, { valor: 'programado', texto: 'Próximos' }, { valor: 'finalizado', texto: 'Anteriores' }];

export function Concursos() {
  const lista = useLoaderData<typeof concursosLoader>();
  return (
    <div className="pila-grande">
      <Encabezado titulo="Concursos" subtitulo="Calendario completo del Spelling Bee" />
      <Pestanas param="estado" opciones={FILTROS} />
      <Tarjeta>
        {!lista.length ? <Vacio texto="No hay concursos con ese estado." /> : (
          <div className="tabla-envoltura">
            <table className="tabla">
              <thead><tr><th>Concurso</th><th>Fecha</th><th>Sede</th><th>Primer lugar</th><th>Estado</th><th /></tr></thead>
              <tbody>{lista.map((c) => <FilaConcurso key={c.id} concurso={c} />)}</tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </div>
  );
}
