import confetti from 'canvas-confetti';

const COLORES: Record<number, string[]> = {
  1: ['#F59E0B', '#FDE047', '#FFFFFF', '#D97706'],
  2: ['#E2E8F0', '#94A3B8', '#FFFFFF', '#38BDF8'],
  3: ['#FB923C', '#EA580C', '#FDE68A', '#FFFFFF'],
};

/** Lluvia de confeti saliendo del sobre revelado */
export function lanzarConfeti(lugar: number, el: HTMLElement | null) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  confetti({
    particleCount: lugar === 1 ? 110 : 65,
    spread: lugar === 1 ? 80 : 62,
    scalar: lugar === 1 ? 1.15 : 1,
    colors: COLORES[lugar],
    origin: { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 3) / window.innerHeight },
  });
}
