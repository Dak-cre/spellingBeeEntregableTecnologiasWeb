// Lista pública de concursos; ?estado=programado|en_curso|finalizado filtra
import type { LoaderFunctionArgs } from 'react-router-dom';
import { listarConcursos } from '../api/publico';

export const concursosLoader = ({ request }: LoaderFunctionArgs) => listarConcursos(new URL(request.url).searchParams.get('estado') ?? '');
