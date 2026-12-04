// Edita nombre y semblanza de un juez
import { juezSchema } from '@shared/esquemas/juez';
import { editarJuez } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const updateJuezAction: Accion = (d) => editarJuez(d.id, validar(juezSchema, d));
