import abeja from '../../assets/abeja.png';

/** Mascota del concurso (abeja estilizada con contorno blanco) */
export function Abeja({ tamano = 120, className = '' }: { tamano?: number; className?: string }) {
  return <img src={abeja} width={tamano} alt="" aria-hidden className={`abeja ${className}`} draggable={false} />;
}
