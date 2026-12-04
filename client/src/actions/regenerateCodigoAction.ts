// Genera un código nuevo para el juez (el anterior deja de funcionar)
import { regenerarCodigo } from '../api/admin';
import type { Accion } from '../router/ayudantes';

export const regenerateCodigoAction: Accion = (d) => regenerarCodigo(d.id);
