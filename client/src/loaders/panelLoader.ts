// Panel principal del administrador: concursos y totales del concurso en curso
import { resumen } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function panelLoader() {
  requiereRol('admin');
  return resumen();
}
