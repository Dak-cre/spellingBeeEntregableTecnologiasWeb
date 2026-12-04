// Inicia (segundos) o detiene (vacío) el contador de la proyección
import { segundosSchema } from '@shared/esquemas/control';
import { accionVivo } from '../api/vivo';
import { validar, type Accion } from '../router/ayudantes';

export const timerAction: Accion = (d) => accionVivo('contador', { segundos: d.segundos ? validar(segundosSchema, d).segundos : null });
