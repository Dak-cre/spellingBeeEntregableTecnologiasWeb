/** '2026-11-28' → '28 de noviembre de 2026' */
export const fechaLarga = (f: string) =>
  new Date(`${f}T12:00:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });

export const LUGAR = ['', '1.er lugar', '2.º lugar', '3.er lugar'];
export const METAL = ['', 'oro', 'plata', 'bronce'] as const;

/** '2026-11-14' → '14 de noviembre' */
export const fechaSinAnio = (f: string) =>
  new Date(`${f}T12:00:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' });

/** 'JZ4K7M2P' → 'JZ4K 7M2P' (más fácil de dictar; al copiar se copia sin espacio) */
export const formatoCodigo = (c: string) => c.replace(/^(.{4})(.{4})$/, '$1 $2');
