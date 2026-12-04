import { z } from 'zod';

export const segundosSchema = z.object({
  segundos: z.coerce.number({ error: 'Escribe los segundos' }).int('Sólo números enteros').min(5, 'Mínimo 5 segundos').max(600, 'Máximo 600 segundos'),
});

export const eliminarSchema = z.object({
  id: z.string().min(1),
  motivo: z.string().trim().max(120, 'Máximo 120 caracteres').default(''),
});

export const vistaSchema = z.enum(['espera', 'jueces', 'turno', 'muerte_subita', 'resultados', 'revelacion', 'podio', 'despedida']);

/** Cambiar la palabra del turno: vacío = una libre al azar del mismo nivel */
export const cambiarPalabraSchema = z.object({ palabraId: z.string().default('') });
