import type { FilaClasificacion } from '@shared/tipos';
import { nombreCompleto } from '@shared/logica/calculos';
import { Insignia } from '../ui/Insignia';

/** Clasificación (sólo admin y jueces; nunca en la proyección) */
export function TablaClasificacion({ filas, resaltar, conEscuela = true }: { filas: FilaClasificacion[]; resaltar?: string; conEscuela?: boolean }) {
  const hayDesempate = filas.some((f) => f.desempate > 0);
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <thead><tr><th>#</th><th>Participante</th>{conEscuela && <th>Escuela</th>}<th className="num">Puntos</th>{hayDesempate && <th className="num">Desempate</th>}</tr></thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.participante.id} className={`${f.participante.activo ? '' : 'apagada'} ${resaltar === f.participante.id ? 'resaltada' : ''}`}>
              <td className="posicion">{f.posicion}</td>
              <td>{nombreCompleto(f.participante)}{!f.participante.activo && <Insignia tono="gris">Eliminado R{f.participante.rondaEliminado}</Insignia>}</td>
              {conEscuela && <td className="tenue">{f.participante.escuela}</td>}
              <td className="num fuerte">{f.puntaje}</td>
              {hayDesempate && <td className="num">{f.desempate || ''}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
