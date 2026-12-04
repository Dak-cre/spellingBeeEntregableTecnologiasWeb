// Finaliza el concurso y guarda el podio (aparece en "Concursos anteriores")
import { finalizarConcurso } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const finishContestAction: Accion = (d) => finalizarConcurso(d.id);
