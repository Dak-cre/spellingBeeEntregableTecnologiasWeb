import { z } from 'zod';
import { textoRequerido } from './comunes';

export const participanteSchema = z.object({
  apellido: textoRequerido(),
  nombre: textoRequerido(),
  escuela: textoRequerido(),
});

export type NuevoParticipante = z.infer<typeof participanteSchema>;
