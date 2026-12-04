// Vuelve "en curso" un concurso (el anterior en curso regresa a programado)
import { activarConcurso } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const activateConcursoAction: Accion = (d) => activarConcurso(d.id);
