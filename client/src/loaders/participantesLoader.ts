// Participantes de un concurso (?concurso=id; si falta, el en curso o el próximo) · ?q= busca
import type { LoaderFunctionArgs } from 'react-router-dom';
import { listarParticipantes } from '../api/admin';
import { requiereRol } from '../router/ayudantes';

export async function participantesLoader({ request }: LoaderFunctionArgs) {
  requiereRol('admin');
  const url = new URL(request.url).searchParams;
  const q = url.get('q') ?? '';
  return { q, ...(await listarParticipantes(q, url.get('concurso') ?? undefined)) };
}
