import { Link, useLoaderData } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { concursoFormLoader } from '../../loaders/concursoFormLoader';
import { useFormConcurso } from '../../hooks/useFormConcurso';
import { Encabezado } from '../../components/ui/Encabezado';
import { FormConcurso } from '../../components/admin/FormConcurso';
import { ResumenReglas } from '../../components/admin/ResumenReglas';

/** Pantalla propia para crear o editar un concurso */
export function ConcursoForm() {
  const c = useLoaderData<typeof concursoFormLoader>();
  const f = useFormConcurso(c);
  return (
    <div className="pila-grande">
      <Link to="/admin" className="enlace chico fila centrado"><ArrowLeft size={16} /> Volver al panel</Link>
      <Encabezado titulo={c ? `Editar "${c.nombre}"` : 'Nuevo concurso'} subtitulo="Siempre tiene 3 rondas: fácil, intermedia y difícil." />
      <div className="rejilla-form">
        <FormConcurso c={c} f={f} />
        <ResumenReglas jueces={f.jueces} maximo={f.maximo} />
      </div>
    </div>
  );
}
