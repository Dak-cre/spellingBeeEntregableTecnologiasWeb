// Cambia lo que muestra la proyección (espera, jueces, resultados, podio…)
import { vistaSchema } from '@shared/esquemas/control';
import { accionVivo } from '../api/vivo';
import { validar, type Accion } from '../router/ayudantes';

export const changeViewAction: Accion = (d) => accionVivo('vista', { vista: validar(vistaSchema, d.vista) });
