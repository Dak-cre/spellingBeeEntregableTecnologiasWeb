import type { Registro } from '@shared/tipos';
import { Insignia } from '../ui/Insignia';

export function TablaBitacora({ registros }: { registros: Registro[] }) {
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <thead><tr><th>Hora</th><th>Tipo</th><th>Actividad</th></tr></thead>
        <tbody>
          {registros.map((r) => (
            <tr key={r.id}>
              <td className="tenue">{new Date(r.fecha).toLocaleTimeString('es-MX')}</td>
              <td><Insignia tono={r.nivel === 'advertencia' ? 'oro' : 'gris'}>{r.nivel}</Insignia></td>
              <td>{r.mensaje}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
