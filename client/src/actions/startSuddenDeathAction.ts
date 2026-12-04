// Inicia la muerte súbita con los empatados (tiempo límite en segundos)
import { segundosSchema } from '@shared/esquemas/control';
import { accionVivo } from '../api/vivo';
import { validar, type Accion } from '../router/ayudantes';

export const startSuddenDeathAction: Accion = (d) => accionVivo('muerte-subita', validar(segundosSchema, d));
