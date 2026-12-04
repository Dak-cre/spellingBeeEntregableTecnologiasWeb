// Acciones de la pantalla Participantes
import type { ActionFunctionArgs } from 'react-router-dom';
import { despacharIntent, requiereRol } from '../router/ayudantes';
import { registerParticipanteAction } from './registerParticipanteAction';
import { updateParticipanteAction } from './updateParticipanteAction';
import { deleteParticipanteAction } from './deleteParticipanteAction';

export function participantesAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  return despacharIntent(request, { registrar: registerParticipanteAction, editar: updateParticipanteAction, eliminar: deleteParticipanteAction });
}
