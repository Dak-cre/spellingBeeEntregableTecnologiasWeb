// Acciones de la pantalla Revelar ganadores. Al finalizar el concurso regresa al panel.
import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { fijarFlash } from '../utils/flash';
import { revealPlaceAction } from './revealPlaceAction';
import { changeViewAction } from './changeViewAction';
import { finishContestAction } from './finishContestAction';

export async function ganadoresAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  const intent = (await request.clone().formData()).get('intent');
  const r = await despacharIntent(request, { revelar: revealPlaceAction, vista: changeViewAction, finalizar: finishContestAction });
  if (intent !== 'finalizar' || !r.ok) return r;
  fijarFlash(r.mensaje);
  return redirect('/admin');
}
