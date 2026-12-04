// Jueces de un concurso (?concurso=id; si falta, el en curso o el próximo) y su límite
import type { LoaderFunctionArgs } from 'react-router-dom';
import { listarJueces } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export function juecesLoader({ request }: LoaderFunctionArgs) {
  requiereRol('admin');
  return listarJueces(new URL(request.url).searchParams.get('concurso') ?? undefined);
}
