// Registro público de participante (no puede pasar el límite del concurso)
import type { ActionFunctionArgs } from 'react-router-dom';
import { participanteSchema } from '@shared/esquemas/participante';
import { inscribir } from '../api/publico';
import { ErrorApi } from '../api/cliente';
import { formulario, responder, validar } from '../router/ayudantes';

export async function registerAction({ request }: ActionFunctionArgs) {
  const datos = await formulario(request);
  return responder(async () => {
    if (!datos.concursoId) throw new ErrorApi('Elige el concurso.', { concursoId: 'Elige el concurso' });
    return inscribir({ ...validar(participanteSchema, datos), concursoId: datos.concursoId });
  });
}
