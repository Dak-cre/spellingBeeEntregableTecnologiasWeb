// Efectos de sonido con Web Audio (basado en el código de referencia de sobres)
let ctx: AudioContext | null = null;

/** Crea o reanuda el contexto de audio (llamar después de un clic) */
export function activarAudio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) ctx = new Ctx();
  }
  if (ctx?.state === 'suspended') ctx.resume();
  return ctx;
}
