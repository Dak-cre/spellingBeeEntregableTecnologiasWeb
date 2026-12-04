// Corrige una palabra que aún no se ha usado
import { editarPalabraSchema } from '@shared/esquemas/palabra';
import { editarPalabra } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const updatePalabraAction: Accion = (d) => { const v = validar(editarPalabraSchema, d); return editarPalabra(v.id, v.texto); };
