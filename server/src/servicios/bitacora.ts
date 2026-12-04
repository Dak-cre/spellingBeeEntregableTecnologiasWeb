// Bitácora y notificaciones fuera del concurso en vivo (altas, bajas, inicios de sesión…)
import { randomUUID } from 'crypto';
import type { Registro } from '../../../shared/tipos';
import { q } from '../db';

export async function registrarBitacora(mensaje: string, concursoId: string | null = null, nivel: Registro['nivel'] = 'info') {
  await q('INSERT INTO bitacora (id, concurso_id, nivel, mensaje) VALUES ($1, $2, $3, $4)', [randomUUID(), concursoId, nivel, mensaje]);
}

/** Últimos 200 registros del concurso */
export async function leerBitacora(concursoId: string): Promise<Registro[]> {
  return q(`SELECT id, to_char(fecha AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS fecha, nivel, mensaje
            FROM bitacora WHERE concurso_id = $1 ORDER BY fecha DESC LIMIT 200`, [concursoId]);
}

/** Notificaciones del concurso en curso (campana del administrador) */
export async function leerNotificaciones() {
  return q(`SELECT n.id, n.fecha, n.tipo, n.titulo, n.texto, n.leida FROM notificaciones n
            JOIN concursos c ON c.id = n.concurso_id WHERE c.estado = 'en_curso' ORDER BY n.fecha DESC LIMIT 30`);
}

export async function marcarLeidas() {
  await q('UPDATE notificaciones SET leida = TRUE WHERE leida = FALSE');
  return 'Notificaciones marcadas como leídas';
}
