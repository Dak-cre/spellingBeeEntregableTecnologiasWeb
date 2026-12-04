// Acciones de la pantalla "Información del concurso".
// Cada formulario manda "tipo" (participante, juez, palabras o vacío = el concurso) e "intent".
import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { formulario, requiereRol, responder, type Accion } from '../router/ayudantes';
import { ErrorApi } from '../api/cliente';
import { fijarFlash } from '../utils/flash';
import { activateConcursoAction } from './activateConcursoAction';
import { stopConcursoAction } from './stopConcursoAction';
import { deleteConcursoPermanenteAction } from './deleteConcursoPermanenteAction';
import { registerParticipanteAction } from './registerParticipanteAction';
import { updateParticipanteAction } from './updateParticipanteAction';
import { deleteParticipanteAction } from './deleteParticipanteAction';
import { registerJuezAction } from './registerJuezAction';
import { updateJuezAction } from './updateJuezAction';
import { regenerateCodigoAction } from './regenerateCodigoAction';
import { deleteJuezAction } from './deleteJuezAction';
import { addPalabrasAction } from './addPalabrasAction';

const acciones: Record<string, Accion> = {
  activar: activateConcursoAction, detener: stopConcursoAction, eliminar: deleteConcursoPermanenteAction,
  'participante.registrar': registerParticipanteAction, 'participante.editar': updateParticipanteAction, 'participante.eliminar': deleteParticipanteAction,
  'juez.registrar': registerJuezAction, 'juez.editar': updateJuezAction, 'juez.regenerar': regenerateCodigoAction, 'juez.eliminar': deleteJuezAction,
  'palabras.agregar': addPalabrasAction,
};

export async function concursoDetalleAction({ request }: ActionFunctionArgs) {
  requiereRol('admin');
  const d = await formulario(request);
  const clave = d.tipo ? `${d.tipo}.${d.intent}` : d.intent;
  const r = await responder(() => (acciones[clave] ? acciones[clave](d) : Promise.reject(new ErrorApi('Acción desconocida'))));
  if (clave !== 'eliminar' || !r.ok) return r;
  fijarFlash(r.mensaje); // el concurso ya no existe: regresar al panel
  return redirect('/admin');
}
