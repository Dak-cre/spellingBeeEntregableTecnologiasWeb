// Mensaje para mostrar después de una redirección (p. ej. "Concurso creado")
let flash: string | null = null;

export const fijarFlash = (m: string) => { flash = m; };
export const tomarFlash = () => { const m = flash; flash = null; return m; };
