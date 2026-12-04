// Acciones del banco de palabras
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { addPalabrasAction } from './addPalabrasAction';
import { importPalabrasAction } from './importPalabrasAction';
import { updatePalabraAction } from './updatePalabraAction';
import { deletePalabraAction } from './deletePalabraAction';

export function palabrasAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { agregar: addPalabrasAction, importar: importPalabrasAction, editar: updatePalabraAction, eliminar: deletePalabraAction });
}
