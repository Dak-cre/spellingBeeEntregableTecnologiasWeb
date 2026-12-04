// =====================================================================
//  Rutas públicas (sin sesión): inicio, concursos, registro,
//  proyección, inicio de sesión y eventos en tiempo real.
// =====================================================================
import { Router } from 'express';
import { codigoJuezSchema, loginAdminSchema } from '../../../shared/esquemas/auth';
import { participanteSchema } from '../../../shared/esquemas/participante';
import { vistaPublica } from '../../../shared/vistas';
import { q1 } from '../db';
import { validar } from '../errores';
import { cargarEstado } from '../estado/cargarEstado';
import { conectarEventos } from '../tiempoReal';
import * as auth from '../servicios/auth';
import * as concursos from '../servicios/concursos';
import * as participantes from '../servicios/participantes';

export const rutasPublicas = Router();

/** Id del concurso en curso o null */
const enCurso = async () => (await q1<{ id: string }>("SELECT id FROM concursos WHERE estado = 'en_curso'"))?.id ?? null;

rutasPublicas.get('/eventos', conectarEventos);

rutasPublicas.get('/inicio', async (_req, res) => {
  const todos = await concursos.listar();
  const id = await enCurso();
  const jueces = id ? vistaPublica(await cargarEstado(id)).jueces : [];
  res.json({ enCurso: todos.find((c) => c.estado === 'en_curso'), proximos: todos.filter((c) => c.estado === 'programado'), pasados: todos.filter((c) => c.estado === 'finalizado'), jueces });
});

rutasPublicas.get('/concursos', async (req, res) => res.json(await concursos.listar(String(req.query.estado ?? ''))));

/** Detalle; si está en curso incluye el orden de pase (sin puntajes) */
rutasPublicas.get('/concursos/:id', async (req, res) => {
  const c = await concursos.obtener(req.params.id);
  res.json({ ...c, orden: c.estado === 'en_curso' ? vistaPublica(await cargarEstado(c.id)).orden : [] });
});

rutasPublicas.get('/registro', async (_req, res) => res.json(await participantes.concursosAbiertos()));

rutasPublicas.post('/registro', async (req, res) => {
  const d = validar(participanteSchema, req.body);
  res.json({ ok: true, mensaje: await participantes.guardar(d, { publico: true, concursoId: String(req.body.concursoId ?? '') || undefined }) });
});

/** Lo que muestra la proyección (null si no hay concurso en curso) */
rutasPublicas.get('/proyeccion', async (_req, res) => {
  const id = await enCurso();
  res.json(id ? vistaPublica(await cargarEstado(id)) : null);
});

rutasPublicas.post('/auth/admin', async (req, res) => {
  const d = validar(loginAdminSchema, req.body);
  res.json(await auth.loginAdmin(d.usuario, d.password));
});

rutasPublicas.post('/auth/juez', async (req, res) => {
  const d = validar(codigoJuezSchema, req.body);
  res.json(await auth.loginJuez(d.codigo));
});
