import type { DatosResultados } from '@shared/vistas';
import { sumaVotos } from '@shared/logica/calculos';
import { Insignia } from '../ui/Insignia';

/** Calificaciones por juez de cada turno cerrado (sólo lectura: el admin no puede cambiarlas) */
export function TablaCalificaciones({ turnos, jueces }: { turnos: DatosResultados['turnos']; jueces: number }) {
  if (!turnos.length) return <p className="vacio">Aún no hay turnos calificados.</p>;
  return (
    <div className="tabla-envoltura">
      <table className="tabla">
        <thead><tr><th>Ronda</th><th>Participante</th><th>Palabra</th><th>Calificaciones por juez</th><th className="num">Total</th></tr></thead>
        <tbody>
          {turnos.map((t) => (
            <tr key={t.id}>
              <td>R{t.ronda} {t.desempate && <Insignia tono="rojo">MS</Insignia>}</td>
              <td>{t.nombre}</td>
              <td className="palabra-celda">{t.palabra}</td>
              <td className="chips">
                {t.califs.map((c) => <span key={c.juezId} className="chip" title={c.juez}>{c.juez.split(' ').slice(-1)[0]}: <strong>{'★'.repeat(c.puntaje) || '0'}</strong></span>)}
                {t.califs.length < t.jueces && <Insignia tono="oro">incompleto</Insignia>}
              </td>
              <td className="num fuerte">{sumaVotos(t)}{jueces ? <span className="tenue chico"> / {3 * jueces}</span> : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
