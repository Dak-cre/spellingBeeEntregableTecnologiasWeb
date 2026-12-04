// Borra un concurso para siempre; hay que escribir su nombre exacto para confirmar
import { ErrorApi } from '../api/cliente';
import { eliminarConcurso } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const deleteConcursoPermanenteAction: Accion = (d) => {
  if ((d.confirmar ?? '').trim() !== d.nombre) throw new ErrorApi('El nombre no coincide.', { confirmar: `Escribe exactamente: ${d.nombre}` });
  return eliminarConcurso(d.id);
};
