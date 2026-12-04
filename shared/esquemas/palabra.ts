import { z } from 'zod';

export const dificultadSchema = z.enum(['facil', 'intermedia', 'dificil'], 'Elige una dificultad');

/** Acepta varias palabras separadas por renglón, coma o espacio */
export const palabrasSchema = z.object({
  textos: z.string()
    .transform((v) => v.split(/[\s,;]+/).filter(Boolean))
    .pipe(z.array(z.string().regex(/^[A-Za-z]+$/, 'Sólo letras, sin acentos, números ni espacios')).min(1, 'Escribe al menos una palabra')),
  dificultad: dificultadSchema,
});

export const editarPalabraSchema = z.object({
  id: z.string().min(1),
  texto: z.string().trim().regex(/^[A-Za-z]+$/, 'Sólo letras, sin acentos ni espacios'),
});

export const importarSchema = z.object({
  origen: z.string().min(1, 'Elige el concurso de origen'),
  nivel: z.enum(['todos', 'facil', 'intermedia', 'dificil']),
});
