import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { NOMBRE_NIVEL, type Dificultad } from '@shared/tipos';

/** Palabras por nivel de este concurso y acceso al banco completo (editar, eliminar, importar) */
export function PalabrasConcurso({ palabras, concursoId }: { palabras: Record<Dificultad, { total: number; libres: number }>; concursoId: string }) {
  return (
    <div className="pila">
      <div className="rejilla-3">
        {(Object.keys(palabras) as Dificultad[]).map((n) => (
          <div key={n} className="nivel-palabras">
            <span className="etiqueta">{NOMBRE_NIVEL[n]}</span>
            <strong>{palabras[n].total}</strong>
            <span className="tenue chico">{palabras[n].libres} disponibles</span>
          </div>
        ))}
      </div>
      <Link to={`/admin/palabras?concurso=${concursoId}`} className="btn btn-contorno"><BookOpen size={16} /> Abrir banco de palabras</Link>
    </div>
  );
}
