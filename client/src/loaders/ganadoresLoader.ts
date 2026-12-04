// Revelar ganadores: podio, lugares revelados y todos los participantes
import { ganadores } from '../api/vivo';
import { requiereRol } from '../router/ayudantes';

export function ganadoresLoader() {
  requiereRol('admin');
  return ganadores();
}
