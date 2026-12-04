import { CircleCheck } from 'lucide-react';

export function MiVoto({ puntaje }: { puntaje?: number }) {
  if (puntaje === undefined) return null;
  return <div className="mi-voto"><CircleCheck size={22} /> Enviaste {puntaje} de 3 estrellas. Esperando a los demás jueces…</div>;
}
