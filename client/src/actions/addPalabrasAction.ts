// Agrega varias palabras a un nivel
import { palabrasSchema } from '@shared/esquemas/palabra';
import { agregarPalabras } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const addPalabrasAction: Accion = (d) => { const v = validar(palabrasSchema, d); return agregarPalabras(v.textos, v.dificultad, d.concursoId); };
