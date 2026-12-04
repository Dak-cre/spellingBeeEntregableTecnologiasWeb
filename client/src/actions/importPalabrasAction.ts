// Copia palabras de otro concurso
import { importarSchema } from '@shared/esquemas/palabra';
import { importarPalabras } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const importPalabrasAction: Accion = (d) => { const v = validar(importarSchema, d); return importarPalabras(v.origen, v.nivel, d.concursoId); };
