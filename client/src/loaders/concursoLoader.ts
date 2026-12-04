// Detalle público de un concurso (si está en curso incluye el orden de pase, sin puntajes)
import type { LoaderFunctionArgs } from 'react-router-dom';
import { obtenerConcurso } from '../api/publico';

export const concursoLoader = ({ params }: LoaderFunctionArgs) => obtenerConcurso(params.id!);
