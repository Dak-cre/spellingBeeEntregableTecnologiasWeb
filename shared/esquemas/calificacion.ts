import { z } from 'zod';

/** R-02: cada juez califica con un entero de 0 a 3 */
export const calificacionSchema = z.object({
  turnoId: z.string().min(1),
  puntaje: z.coerce.number().int().min(0, 'De 0 a 3').max(3, 'De 0 a 3'),
});
