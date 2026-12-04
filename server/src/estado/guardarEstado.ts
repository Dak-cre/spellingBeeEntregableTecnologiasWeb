// =====================================================================
//  Guarda en la base de datos lo que cambió entre dos Estados
//  (antes = lo que se leyó, despues = lo que devolvió la regla).
//  Sólo toca lo del concurso en vivo: participantes (activo, eliminado,
//  pase), palabras usadas, turnos, calificaciones, vivo, avisos y bitácora.
// =====================================================================
import type { PoolClient } from 'pg';
import type { Estado, Turno } from '../../../shared/tipos';

const distinto = (a: unknown, b: unknown) => JSON.stringify(a) !== JSON.stringify(b);
const porId = <T extends { id: string }>(l: T[]) => new Map(l.map((x) => [x.id, x]));

export async function guardarEstado(c: PoolClient, concursoId: string, antes: Estado, despues: Estado) {
  const v = despues.vivo;
  await c.query(
    `UPDATE vivo SET ronda=$2, estado_ronda=$3, turno_actual_id=$4, vista=$5, podio=$6, revelados=$7,
       contador_fin=$8, segundos=$9, desempatados=$10, actualizado=now() WHERE concurso_id=$1`,
    [concursoId, v.ronda, v.estadoRonda, v.turnoActualId, v.vista, v.podio, v.revelados, v.contadorFin, v.segundos, v.desempatados]);

  const pAntes = porId(antes.participantes);
  for (const p of despues.participantes.filter((x) => distinto(x, pAntes.get(x.id)))) {
    await c.query('UPDATE participantes SET activo=$2, ronda_eliminado=$3, motivo=$4, pase=$5 WHERE id=$1',
      [p.id, p.activo, p.rondaEliminado ?? null, p.motivo ?? null, p.pase ?? null]);
  }

  const wAntes = porId(antes.palabras);
  for (const w of despues.palabras.filter((x) => wAntes.get(x.id)?.usada !== x.usada)) {
    await c.query('UPDATE palabras SET usada=$2 WHERE id=$1', [w.id, w.usada]);
  }

  await guardarTurnos(c, concursoId, antes.turnos, despues.turnos);

  for (const n of despues.notificaciones) {
    await c.query('INSERT INTO notificaciones (id, concurso_id, tipo, titulo, texto, fecha) VALUES ($1,$2,$3,$4,$5,$6)', [n.id, concursoId, n.tipo, n.titulo, n.texto, n.fecha]);
  }
  for (const b of despues.bitacora) {
    await c.query('INSERT INTO bitacora (id, concurso_id, nivel, mensaje, fecha) VALUES ($1,$2,$3,$4,$5)', [b.id, concursoId, b.nivel, b.mensaje, b.fecha]);
  }
}

/** Borra los turnos quitados, inserta los nuevos y actualiza los que cambiaron (con sus votos) */
async function guardarTurnos(c: PoolClient, concursoId: string, antes: Turno[], despues: Turno[]) {
  const tAntes = porId(antes);
  const ids = new Set(despues.map((t) => t.id));
  const quitados = antes.filter((t) => !ids.has(t.id)).map((t) => t.id);
  if (quitados.length) await c.query('DELETE FROM turnos WHERE id = ANY($1)', [quitados]);

  for (const t of despues) {
    const previo = tAntes.get(t.id);
    if (!previo) {
      await c.query(`INSERT INTO turnos (id, concurso_id, ronda, orden, participante_id, palabra_id, desempate, estado, jueces)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`, [t.id, concursoId, t.ronda, t.orden, t.participanteId, t.palabraId, t.desempate, t.estado, t.jueces]);
    } else if (distinto({ ...t, votos: 0 }, { ...previo, votos: 0 })) {
      await c.query('UPDATE turnos SET orden=$2, palabra_id=$3, estado=$4, jueces=$5 WHERE id=$1', [t.id, t.orden, t.palabraId, t.estado, t.jueces]);
    }
    if (distinto(t.votos, previo?.votos ?? {})) {
      await c.query('DELETE FROM calificaciones WHERE turno_id=$1', [t.id]);
      for (const [juezId, puntaje] of Object.entries(t.votos)) {
        await c.query('INSERT INTO calificaciones (turno_id, juez_id, puntaje) VALUES ($1,$2,$3)', [t.id, juezId, puntaje]);
      }
    }
  }
}
