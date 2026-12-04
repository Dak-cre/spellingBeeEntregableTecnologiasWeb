import { z } from 'zod';
import { contarPalabras, textoRequerido } from './comunes';

export const juezSchema = z.object({
  nombre: textoRequerido().refine((v) => v.length >= 3, 'Escribe el nombre completo'),
  semblanza: z.string().trim()
    .refine((v) => contarPalabras(v) <= 120, 'La semblanza tiene máximo 120 palabras'),
});

export type NuevoJuez = z.infer<typeof juezSchema>;
