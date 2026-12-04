// Control en vivo: turno actual, clasificación con puntajes, empates y pendientes
import { control } from '../api/vivo';
import { requiereRol } from '../router/ayudantes';

export function controlLoader() {
  requiereRol('admin');
  return control();
}
