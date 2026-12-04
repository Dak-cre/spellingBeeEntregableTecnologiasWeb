// Resultados: calificaciones y bitácora (sólo lectura: el admin no cambia calificaciones)
import { resultados } from '../api/vivo';
import { requiereRol } from '../router/ayudantes';

export function resultadosLoader() {
  requiereRol('admin');
  return resultados();
}
