// Cuentas de administrador. Las contraseñas se guardan cifradas con bcrypt.
import bcrypt from 'bcryptjs';
import type { NuevoAdmin } from '../../../shared/esquemas/auth';
import { ErrorRegla } from '../../../shared/logica/errores';
import type { Admin } from '../../../shared/tipos';
import { q, q1 } from '../db';
import { registrarBitacora } from './bitacora';

const CIFRADO = 10; // costo de bcrypt

export const listar = () =>
  q<Admin>(`SELECT id, usuario, nombre, to_char(creado, 'YYYY-MM-DD') AS creado FROM administradores ORDER BY creado, usuario`);

export async function crear(d: NuevoAdmin, quien: string) {
  if (await q1('SELECT 1 FROM administradores WHERE usuario = $1', [d.usuario])) throw new ErrorRegla('Ese usuario ya existe.', { errores: { usuario: 'Elige otro usuario' } });
  await q('INSERT INTO administradores (usuario, nombre, password_hash) VALUES ($1, $2, $3)', [d.usuario, d.nombre, await bcrypt.hash(d.password, CIFRADO)]);
  await registrarBitacora(`${quien} creó la cuenta de administrador "${d.usuario}"`);
  return `Cuenta "${d.usuario}" creada`;
}

export async function eliminar(id: string, miId: string) {
  if (id === miId) throw new ErrorRegla('No puedes eliminar tu propia cuenta.');
  const [{ total }] = await q('SELECT count(*)::int AS total FROM administradores');
  if (total <= 1) throw new ErrorRegla('Debe quedar al menos una cuenta de administrador.');
  const a = await q1('DELETE FROM administradores WHERE id = $1 RETURNING usuario', [id]);
  return `Cuenta "${a?.usuario ?? ''}" eliminada`;
}

export async function cambiarPassword(miId: string, actual: string, nueva: string) {
  const a = await q1('SELECT password_hash FROM administradores WHERE id = $1', [miId]);
  if (!a || !(await bcrypt.compare(actual, a.password_hash))) throw new ErrorRegla('La contraseña actual no es correcta.', { errores: { actual: 'Contraseña incorrecta' } });
  await q('UPDATE administradores SET password_hash = $2 WHERE id = $1', [miId, await bcrypt.hash(nueva, CIFRADO)]);
  return 'Contraseña actualizada';
}
