import { Search } from 'lucide-react';

/** Búsqueda que filtra en la misma pantalla (sin ir al servidor) */
export function BuscadorLocal({ valor, alCambiar, placeholder = 'Buscar participante…' }: { valor: string; alCambiar: (v: string) => void; placeholder?: string }) {
  return (
    <label className="buscador">
      <Search size={16} />
      <input type="search" value={valor} onChange={(e) => alCambiar(e.target.value)} placeholder={placeholder} aria-label="Buscar" />
    </label>
  );
}
