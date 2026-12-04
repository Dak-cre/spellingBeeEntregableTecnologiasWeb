// Reinicia el concurso (para ensayos): todos activos y sin turnos
import { accionVivo } from '../api/vivo';
import type { Accion } from '../router/ayudantes';

export const resetContestAction: Accion = () => accionVivo('reiniciar');
