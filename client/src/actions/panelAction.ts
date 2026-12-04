// Acciones del panel: activar, detener o eliminar concurso
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { activateConcursoAction } from './activateConcursoAction';
import { deleteConcursoAction } from './deleteConcursoAction';
import { stopConcursoAction } from './stopConcursoAction';

export function panelAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { activar: activateConcursoAction, detener: stopConcursoAction, eliminar: deleteConcursoAction });
}
