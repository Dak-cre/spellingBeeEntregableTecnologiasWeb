// Acciones del control en vivo (cada botón manda su "intent")
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { startRoundAction } from './startRoundAction';
import { nextTurnAction } from './nextTurnAction';
import { timerAction } from './timerAction';
import { closeRoundAction } from './closeRoundAction';
import { startSuddenDeathAction } from './startSuddenDeathAction';
import { eliminateParticipanteAction } from './eliminateParticipanteAction';
import { advanceParticipanteAction } from './advanceParticipanteAction';
import { changeWordAction } from './changeWordAction';
import { changeViewAction } from './changeViewAction';
import { resetContestAction } from './resetContestAction';

export function controlAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, {
    iniciarRonda: startRoundAction, siguiente: nextTurnAction, contador: timerAction, cerrarRonda: closeRoundAction,
    muerteSubita: startSuddenDeathAction, eliminar: eliminateParticipanteAction, pasar: advanceParticipanteAction,
    cambiarPalabra: changeWordAction, vista: changeViewAction, reiniciar: resetContestAction,
  });
}
