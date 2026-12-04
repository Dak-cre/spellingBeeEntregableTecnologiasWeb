// Guarda la configuración del concurso (nuevo o edición) y regresa al panel
import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { concursoSchema } from '@shared/esquemas/concurso';
import { guardarConcurso } from '../api/admin';
import { fijarFlash } from '../utils/flash';
import { formulario, requiereRol, responder, validar } from '../router/ayudantes';

export async function saveConcursoAction({ request, params }: ActionFunctionArgs) {
  requiereRol('admin');
  const datos = await formulario(request);
  // Se valida aquí para mostrar errores al momento; al servidor se mandan los datos tal cual (él vuelve a validar)
  const r = await responder(() => { validar(concursoSchema, datos); return guardarConcurso(datos, params.id); });
  if (!r.ok) return r;
  fijarFlash(r.mensaje);
  return redirect('/admin');
}
