import { z } from 'zod';
import { textoRequerido } from './comunes';

const hoy = () => new Date().toLocaleDateString('en-CA');

/** Configuración del concurso: jueces 3-7; participantes con máximo (rango) o ilimitado (null) */
export const concursoSchema = z.object({
  nombre: textoRequerido(),
  fecha: z.string().min(1, 'Elige la fecha').refine((f) => !f || f >= hoy(), 'La fecha no puede estar en el pasado'),
  hora: z.string().default(''),
  sede: z.string().trim().max(120, 'Máximo 120 caracteres').default(''),
  descripcion: z.string().trim().max(300, 'Máximo 300 caracteres').default(''),
  numJueces: z.coerce.number().int().min(3, 'Mínimo 3 jueces').max(7, 'Máximo 7 jueces'),
  modoParticipantes: z.enum(['ilimitado', 'rango']),
  limiteParticipantes: z.string().default(''),
}).transform((d, ctx) => {
  if (d.modoParticipantes === 'ilimitado') return { ...d, limiteParticipantes: null };
  const n = Number(d.limiteParticipantes);
  if (!Number.isInteger(n) || n < 3) ctx.addIssue({ code: 'custom', path: ['limiteParticipantes'], message: 'Escribe un número entero de 3 o más' });
  return { ...d, limiteParticipantes: n };
});

export type NuevoConcurso = z.infer<typeof concursoSchema>;
