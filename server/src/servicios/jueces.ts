// Jueces del concurso en curso. El código de acceso se guarda cifrado (bcrypt):
// sólo se muestra una vez, al crearlo o regenerarlo.
import { randomInt } from 'crypto';
import bcrypt from 'bcryptjs';
import type { NuevoJuez } from '../../../shared/esquemas/juez';
import { ErrorRegla } from '../../../shared/logica/errores';
import { q, q1 } from '../db';
import { ErrorHttp } from '../errores';
import { concursoDeTrabajo, concursosPreparables } from '../estado/conEstado';
import { aJuez } from '../estado/mapeo';
import { avisarCambio } from '../tiempoReal';
import { registrarBitacora } from './bitacora';
import { config } from '../config';

const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin 0/O ni 1/I para no confundir
const nuevoCodigo = () => Array.from({ length: 8 }, () => LETRAS[randomInt(LETRAS.length)]).join('');
const cifrar = (codigo: string) => bcrypt.hash(codigo, 10);

async function cambio(mensaje: string, concursoId: string, nivel: 'info' | 'advertencia' = 'info') {
  await registrarBitacora(mensaje, concursoId, nivel);
  avisarCambio();
  return mensaje;
}

export async function listar(concursoId?: string) {
  const id = await concursoDeTrabajo(concursoId);
  const [lista, c, concursos] = await Promise.all([
    // q('SELECT * FROM jueces WHERE concurso_id = $1 ORDER BY creado', [id]),
    q(`SELECT *, pgp_sym_decrypt(codigo_cifrado, $2) AS codigo
   FROM jueces WHERE concurso_id = $1 ORDER BY creado`, [id, config.claveCodigos]),
    q1('SELECT id, nombre, estado, num_jueces FROM concursos WHERE id = $1', [id]),
    concursosPreparables(),
  ]);
  return { concurso: { id: c.id as string, nombre: c.nombre as string, estado: c.estado as string }, concursos, lista: lista.map(aJuez), limite: c.num_jueces as number };
}

/** Alta (devuelve el código en claro UNA vez) o edición. Superar el límite sólo pide confirmación. */
export async function guardar(d: NuevoJuez, id?: string, forzar = false, concursoElegido?: string) {
  const concursoId = await concursoDeTrabajo(concursoElegido);
  if (id) {
    await q('UPDATE jueces SET nombre = $2, semblanza = $3 WHERE id = $1', [id, d.nombre, d.semblanza]);
    return { mensaje: await cambio(`Juez ${d.nombre} actualizado`, concursoId) };
  }
  const { lista, limite } = await listar(concursoId);
  if (lista.length >= limite && !forzar) throw new ErrorRegla(`Ya se alcanzó el límite de ${limite} jueces del concurso. ¿Deseas continuar con el registro?`, { requiereConfirmacion: true });
  const codigo = nuevoCodigo();
  // await q('INSERT INTO jueces (concurso_id, nombre, semblanza, codigo_hash) VALUES ($1, $2, $3, $4)', [concursoId, d.nombre, d.semblanza, await cifrar(codigo)]);
  await q(`INSERT INTO jueces (concurso_id, nombre, semblanza, codigo_hash, codigo_cifrado)
         VALUES ($1, $2, $3, $4, pgp_sym_encrypt($5, $6))`,
    [concursoId, d.nombre, d.semblanza, await cifrar(codigo), codigo, config.claveCodigos]);
  return { mensaje: await cambio(`Juez ${d.nombre} registrado`, concursoId), codigo };
}

/** Marca ausente / reactiva (no se puede dejar el concurso sin jueces activos) */
export async function alternar(id: string) {
  const j = await q1('SELECT * FROM jueces WHERE id = $1', [id]);
  if (!j) throw new ErrorHttp(404, 'Juez no encontrado');
  const { n } = (await q1('SELECT count(*)::int AS n FROM jueces WHERE concurso_id = $1 AND activo', [j.concurso_id]))!;
  if (j.activo && n <= 1) throw new ErrorRegla('No se puede quitar al último juez activo.');
  await q('UPDATE jueces SET activo = NOT activo WHERE id = $1', [id]);
  return cambio(j.activo ? `${j.nombre} quedó como ausente` : `${j.nombre} reactivado`, j.concurso_id);
}

export async function regenerar(id: string) {
  const codigo = nuevoCodigo();
  // const j = await q1('UPDATE jueces SET codigo_hash = $2 WHERE id = $1 RETURNING nombre, concurso_id', [id, await cifrar(codigo)]);
  const j = await q1(`UPDATE jueces SET codigo_hash = $2, codigo_cifrado = pgp_sym_encrypt($3, $4)
                    WHERE id = $1 RETURNING nombre, concurso_id`,
    [id, await cifrar(codigo), codigo, config.claveCodigos]);
  if (!j) throw new ErrorHttp(404, 'Juez no encontrado');
  return { mensaje: await cambio(`Nuevo código para ${j.nombre}`, j.concurso_id), codigo };
}

export async function eliminar(id: string, forzar = false) {
  const j = await q1('SELECT * FROM jueces WHERE id = $1', [id]);
  if (!j) throw new ErrorHttp(404, 'Juez no encontrado');
  const { n } = (await q1('SELECT count(*)::int AS n FROM jueces WHERE concurso_id = $1 AND activo', [j.concurso_id]))!;
  // if (j.activo && n <= 1) throw new ErrorRegla('No se puede eliminar al último juez activo.');
  // await q('DELETE FROM jueces WHERE id = $1', [id]);
  if (j.activo && n <= 1 && !forzar)
    throw new ErrorRegla(`${j.nombre} es el último juez activo. Si lo eliminas, el concurso se quedará sin jueces. ¿Eliminarlo de todos modos?`, { requiereConfirmacion: true });
  await q('DELETE FROM jueces WHERE id = $1', [id]);
  return cambio(`Juez ${j.nombre} eliminado`, j.concurso_id, 'advertencia');
}
