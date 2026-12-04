// Acciones de la pantalla del juez
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { rateTurnAction } from './rateTurnAction';

export function juezAction({ request }: ActionFunctionArgs) {
  requiereRol('juez');
  return despacharIntent(request, { calificar: rateTurnAction });
}
