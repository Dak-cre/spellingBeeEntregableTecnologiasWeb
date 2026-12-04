// Alta de juez: el servidor genera su código y lo devuelve una sola vez
import { juezSchema } from '@shared/esquemas/juez';
import { registrarJuez } from '../api/admin';
import { forzar, validar, type Accion } from '../router/ayudantes';

export const registerJuezAction: Accion = (d) => registrarJuez(validar(juezSchema, d), forzar(d), d.concursoId);
