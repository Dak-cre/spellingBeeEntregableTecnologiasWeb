// Inicio de sesión de administradores (usuario + contraseña) y jueces (código de 8 caracteres)
import bcrypt from 'bcryptjs';
import { ErrorRegla } from '../../../shared/logica/errores';
import { q, q1 } from '../db';
import { firmarToken, type SesionToken } from '../seguridad/token';
import { limpiarFallos, registrarFallo, revisarBloqueo } from '../seguridad/intentos';
import { registrarBitacora } from './bitacora';

const respuesta = (sesion: SesionToken) => ({ token: firmarToken(sesion), sesion });

export async function loginAdmin(usuario: string, password: string) {
  const clave = `admin:${usuario.toLowerCase()}`;
  revisarBloqueo(clave);
  const a = await q1('SELECT id, nombre, usuario, password_hash FROM administradores WHERE usuario = $1', [usuario.toLowerCase()]);
  if (!a || !(await bcrypt.compare(password, a.password_hash))) {
    registrarFallo(clave);
    throw new ErrorRegla('Usuario o contraseña incorrectos.');
  }
  limpiarFallos(clave);
  return respuesta({ rol: 'admin', id: a.id, nombre: a.usuario });
}

/** Busca al juez comparando el código con los códigos cifrados de los concursos no finalizados */
export async function loginJuez(codigo: string) {
  revisarBloqueo(`juez:${codigo}`);
  const candidatos = await q(`SELECT j.* FROM jueces j JOIN concursos c ON c.id = j.concurso_id WHERE c.estado <> 'finalizado'`);
  for (const j of candidatos) {
    if (!(await bcrypt.compare(codigo, j.codigo_hash))) continue;
    if (!j.activo) throw new ErrorRegla('Tu acceso está desactivado. Consulta al administrador.');
    await registrarBitacora(`${j.nombre} inició sesión`, j.concurso_id);
    return respuesta({ rol: 'juez', id: j.id, nombre: j.nombre, concursoId: j.concurso_id });
  }
  registrarFallo(`juez:${codigo}`);
  throw new ErrorRegla('Código incorrecto.');
}
