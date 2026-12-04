// Información de un concurso (cualquiera): datos, totales y todos sus participantes
import type { LoaderFunctionArgs } from 'react-router-dom';
import { detalleConcurso } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function concursoDetalleLoader({ params }: LoaderFunctionArgs) {
  requiereRol('admin');
  return detalleConcurso(params.id!);
}
