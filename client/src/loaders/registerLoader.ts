// Registro público: concursos que aceptan inscripción (?concurso=id lo deja elegido)
import type { LoaderFunctionArgs } from 'react-router-dom';
import { concursosAbiertos } from '../api/publico';

export async function registerLoader({ request }: LoaderFunctionArgs) {
  return { concursos: await concursosAbiertos(), elegido: new URL(request.url).searchParams.get('concurso') ?? '' };
}
