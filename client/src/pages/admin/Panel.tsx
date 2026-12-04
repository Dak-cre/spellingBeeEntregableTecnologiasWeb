import { Link, useLoaderData } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import type { panelLoader } from '../../loaders/panelLoader';
import { Encabezado } from '../../components/ui/Encabezado';
import { Tarjeta } from '../../components/ui/Tarjeta';
import { PanelEnCurso } from '../../components/admin/PanelEnCurso';
import { Estadisticas } from '../../components/admin/Estadisticas';
import { FilaConcursoAdmin } from '../../components/admin/FilaConcursoAdmin';

export function Panel() {
  const { concursos, vivo, totales } = useLoaderData<typeof panelLoader>();
  return (
    <div className="pila-grande">
      <Encabezado titulo="Panel del administrador" subtitulo="Resumen y administración de concursos" acciones={<Link to="/admin/concursos/nuevo" className="btn btn-primario"><CalendarPlus size={18} /> Nuevo concurso</Link>} />
      <PanelEnCurso concurso={concursos.find((c) => c.estado === 'en_curso')} />
      <Estadisticas totales={totales} ronda={vivo?.ronda ?? 0} />
      <Tarjeta titulo={`Concursos (${concursos.length})`}>
        <div className="tabla-envoltura">
          <table className="tabla">
            <thead><tr><th>Concurso</th><th>Fecha</th><th className="num">Jueces</th><th className="num">Participantes</th><th>Estado</th><th className="num">Acciones</th></tr></thead>
            <tbody>{concursos.map((c) => <FilaConcursoAdmin key={c.id} concurso={c} />)}</tbody>
          </table>
        </div>
      </Tarjeta>
    </div>
  );
}
