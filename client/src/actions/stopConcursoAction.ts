// Detiene el concurso en curso: deja de ser el actual (no es pausa; su avance se conserva)
import { detenerConcurso } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const stopConcursoAction: Accion = (d) => detenerConcurso(d.id);
