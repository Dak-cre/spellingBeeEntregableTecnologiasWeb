// Acciones de la pantalla Jueces
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { registerJuezAction } from './registerJuezAction';
import { updateJuezAction } from './updateJuezAction';
import { toggleJuezAction } from './toggleJuezAction';
import { regenerateCodigoAction } from './regenerateCodigoAction';
import { deleteJuezAction } from './deleteJuezAction';

export function juecesAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { registrar: registerJuezAction, editar: updateJuezAction, alternar: toggleJuezAction, regenerar: regenerateCodigoAction, eliminar: deleteJuezAction });
}
