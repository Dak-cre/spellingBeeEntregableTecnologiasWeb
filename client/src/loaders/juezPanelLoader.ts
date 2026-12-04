// Pantalla del juez: turno abierto, su voto y lo que ve la proyección
import { panelJuez } from '../api/vivo';
import { requiereRol } from '../router/ayudantes';

export function juezPanelLoader() {
  requiereRol('juez');
  return panelJuez();
}
