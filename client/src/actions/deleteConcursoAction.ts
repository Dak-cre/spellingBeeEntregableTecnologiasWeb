// Elimina un concurso que no esté en curso (con todos sus datos)
import { eliminarConcurso } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const deleteConcursoAction: Accion = (d) => eliminarConcurso(d.id);
