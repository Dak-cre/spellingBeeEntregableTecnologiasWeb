// Formulario de concurso: vacío (nuevo) o con los datos para editar
import type { LoaderFunctionArgs } from 'react-router-dom';
import { obtenerConcurso } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function concursoFormLoader({ params }: LoaderFunctionArgs) {
  requiereRol('admin');
  return params.id ? obtenerConcurso(params.id) : null;
}
