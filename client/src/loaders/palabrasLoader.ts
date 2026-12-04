// Banco de palabras de un concurso por nivel (?nivel=facil|intermedia|dificil&concurso=id)
// No hace falta que el concurso esté iniciado: se puede preparar desde antes.
import type { LoaderFunctionArgs } from 'react-router-dom';
import type { Dificultad } from '@shared/tipos';
import { listarPalabras } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export async function palabrasLoader({ request }: LoaderFunctionArgs) {
  requiereRol('admin');
  const url = new URL(request.url).searchParams;
  const nivel = (url.get('nivel') ?? 'facil') as Dificultad;
  return { nivel, ...(await listarPalabras(nivel, url.get('concurso') ?? undefined)) };
}
