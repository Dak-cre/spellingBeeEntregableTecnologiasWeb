// =====================================================================
//  Punto central para leer y modificar el concurso en vivo:
//
//    leerEstado()          → Estado del concurso en curso (sólo lectura)
//    conEstado(regla)      → en una transacción: bloquea, lee, aplica la
//                            regla, guarda los cambios y avisa a las pantallas
//
//  El bloqueo (FOR UPDATE) evita que dos jueces que votan al mismo
//  tiempo se pisen.
// =====================================================================
import type { Estado } from '../../../shared/tipos';
import { q, q1, tx, type Conexion } from '../db';
import { ErrorHttp } from '../errores';
import { avisarCambio } from '../tiempoReal';
import { cargarEstado } from './cargarEstado';
import { guardarEstado } from './guardarEstado';

/** Id del concurso en curso; si no hay, error con instrucciones */
export async function idEnCurso(c?: Conexion): Promise<string> {
  const fila = await q1<{ id: string }>("SELECT id FROM concursos WHERE estado = 'en_curso'", [], c);
  if (!fila) throw new ErrorHttp(409, 'No hay un concurso en curso. Actívalo desde el panel de administración.');
  return fila.id;
}

/**
 * Concurso con el que trabajan Participantes, Jueces y Palabras:
 * el indicado (?concurso=id) → el que está en curso → el próximo programado.
 * Así se puede preparar todo ANTES de activar o iniciar el concurso.
 */
export async function concursoDeTrabajo(id?: string): Promise<string> {
  if (id) {
    const c = await q1<{ id: string }>('SELECT id FROM concursos WHERE id = $1', [id]).catch(() => null);
    if (!c) throw new ErrorHttp(404, 'Concurso no encontrado');
    return c.id;
  }
  const c = await q1<{ id: string }>(`SELECT id FROM concursos WHERE estado <> 'finalizado'
    ORDER BY (estado = 'en_curso') DESC, fecha, creado LIMIT 1`);
  if (!c) throw new ErrorHttp(409, 'Todavía no hay concursos. Crea uno en el panel con "Nuevo concurso".');
  return c.id;
}

/** Concursos que se pueden preparar (para el selector de las pantallas) */
export const concursosPreparables = () =>
  q<{ id: string; nombre: string; estado: string }>(`SELECT id, nombre, estado FROM concursos WHERE estado <> 'finalizado' ORDER BY (estado = 'en_curso') DESC, fecha, creado`);

export async function leerEstado(concursoId?: string) {
  return cargarEstado(concursoId ?? (await idEnCurso()));
}

export async function conEstado(regla: (e: Estado) => Estado | Promise<Estado>, concursoId?: string): Promise<Estado> {
  const resultado = await tx(async (c) => {
    const id = concursoId ?? (await idEnCurso(c));
    await c.query('SELECT 1 FROM vivo WHERE concurso_id = $1 FOR UPDATE', [id]);
    const antes = await cargarEstado(id, c);
    const despues = await regla(antes);
    await guardarEstado(c, id, antes, despues);
    return despues;
  });
  avisarCambio();
  return resultado;
}
