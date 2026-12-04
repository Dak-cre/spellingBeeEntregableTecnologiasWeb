import { z } from 'zod';

export const loginAdminSchema = z.object({
  usuario: z.string().trim().min(1, 'Escribe tu usuario'),
  password: z.string().min(1, 'Escribe tu contraseña'),
});

export const codigoJuezSchema = z.object({
  codigo: z.string().regex(/^[A-Z0-9]{8}$/, 'El código tiene 8 letras o números'),
});

export type LoginAdmin = z.infer<typeof loginAdminSchema>;

/** Nuevo administrador: la contraseña se guarda cifrada (bcrypt) en el servidor */
export const adminSchema = z.object({
  nombre: z.string().trim().min(3, 'Escribe el nombre completo').max(100, 'Máximo 100 caracteres'),
  usuario: z.string().trim().toLowerCase().regex(/^[a-z0-9._-]{3,30}$/, 'De 3 a 30 letras, números, punto o guion'),
  password: z.string().min(8, 'Mínimo 8 caracteres').max(72, 'Máximo 72 caracteres'),
  confirmar: z.string(),
}).refine((d) => d.password === d.confirmar, { path: ['confirmar'], message: 'Las contraseñas no coinciden' });

/** Cambio de contraseña propia */
export const cambiarPasswordSchema = z.object({
  actual: z.string().min(1, 'Escribe tu contraseña actual'),
  password: z.string().min(8, 'Mínimo 8 caracteres').max(72, 'Máximo 72 caracteres'),
  confirmar: z.string(),
}).refine((d) => d.password === d.confirmar, { path: ['confirmar'], message: 'Las contraseñas no coinciden' });

export type NuevoAdmin = z.infer<typeof adminSchema>;
