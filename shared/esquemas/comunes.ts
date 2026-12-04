import { z } from 'zod';

/** Texto obligatorio, sin espacios sobrantes y con largo máximo */
export const textoRequerido = (max = 100) =>
  z.string().trim().min(1, 'Este dato es obligatorio').max(max, `Máximo ${max} caracteres`);

export const contarPalabras = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);
