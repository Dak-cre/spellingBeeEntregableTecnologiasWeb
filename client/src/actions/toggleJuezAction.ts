// Marca a un juez como ausente o lo reactiva
import { alternarJuez } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const toggleJuezAction: Accion = (d) => alternarJuez(d.id);
