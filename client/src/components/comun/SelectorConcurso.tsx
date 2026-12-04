import { useSearchParams } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import type { ConcursoCorto } from '../../api/admin';


/** Elige con qué concurso trabajar (cambia ?concurso= y el loader recarga). Sirve aunque el concurso no haya iniciado. */
export function SelectorConcurso({ actual, concursos }: { actual: string; concursos: ConcursoCorto[] }) {
  const [busqueda, setBusqueda] = useSearchParams();
  const cambiar = (id: string) => { const n = new URLSearchParams(busqueda); n.set('concurso', id); n.delete('q'); setBusqueda(n); };
  return (
    <label className="selector-concurso">
      <Trophy size={16} />
      <select value={actual} onChange={(e) => cambiar(e.target.value)} aria-label="Concurso">
        {concursos.map((c) => <option key={c.id} value={c.id}>{c.nombre}{c.estado === 'en_curso' ? ' (en curso)' : ''}</option>)}
      </select>
    </label>
  );
}
