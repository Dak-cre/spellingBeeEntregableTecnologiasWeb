// =====================================================================
//  Rutas del administrador (todas requieren sesión de administrador).
//  Lecturas con GET; cambios con POST/PUT/DELETE que responden
//  { ok: true, mensaje } o un error { ok: false, mensaje, errores? }.
// =====================================================================
import { Router } from 'express';
import { adminSchema, cambiarPasswordSchema } from '../../../shared/esquemas/auth';
import { concursoSchema } from '../../../shared/esquemas/concurso';
import { participanteSchema } from '../../../shared/esquemas/participante';
import { juezSchema } from '../../../shared/esquemas/juez';
import { editarPalabraSchema, importarSchema, palabrasSchema, dificultadSchema } from '../../../shared/esquemas/palabra';
import { cambiarPalabraSchema, eliminarSchema, segundosSchema, vistaSchema } from '../../../shared/esquemas/control';
import { vistaControl, vistaPublica, vistaResultados } from '../../../shared/vistas';
import { q1 } from '../db';
import { validar } from '../errores';
import { idEnCurso, leerEstado } from '../estado/conEstado';
import { requiereRol, sesionDe } from '../seguridad/middleware';
import * as administradores from '../servicios/administradores';
import * as bitacora from '../servicios/bitacora';
import * as concursos from '../servicios/concursos';
import * as participantes from '../servicios/participantes';
import * as jueces from '../servicios/jueces';
import * as palabras from '../servicios/palabras';
import * as vivo from '../servicios/vivo';

export const rutasAdmin = Router();
rutasAdmin.use(requiereRol('admin'));

const ok = (mensaje: string, extra: object = {}) => ({ ok: true, mensaje, ...extra });
const forzar = (body: any) => body?.forzar === true || body?.forzar === 'true';
/** Concurso elegido en la pantalla: ?concurso=id (lecturas) o concursoId en el cuerpo (cambios). Vacío = concurso de trabajo. */
const elegido = (req: any): string | undefined => String(req.query?.concurso ?? req.body?.concursoId ?? '') || undefined;

// ---------- Sesión, notificaciones y resumen ----------
rutasAdmin.get('/sesion', async (req, res) => {
  const v = await q1("SELECT v.ronda FROM vivo v JOIN concursos c ON c.id = v.concurso_id WHERE c.estado = 'en_curso'");
  res.json({ sesion: sesionDe(req), ronda: v?.ronda ?? 0, notificaciones: await bitacora.leerNotificaciones() });
});
rutasAdmin.post('/notificaciones/leidas', async (_req, res) => res.json(ok(await bitacora.marcarLeidas())));

rutasAdmin.get('/resumen', async (_req, res) => {
  const lista = await concursos.listar();
  const enCurso = lista.find((c) => c.estado === 'en_curso');
  const e = enCurso ? await leerEstado(enCurso.id) : null;
  res.json({
    concursos: lista, vivo: e?.vivo ?? null,
    totales: { participantes: e?.participantes.length ?? 0, activos: e?.participantes.filter((p) => p.activo).length ?? 0,
      jueces: e?.jueces.filter((j) => j.activo).length ?? 0, palabras: e?.palabras.filter((w) => !w.usada).length ?? 0 },
  });
});

// ---------- Concursos ----------
rutasAdmin.get('/concursos/:id', async (req, res) => res.json(await concursos.obtener(req.params.id)));
rutasAdmin.get('/concursos/:id/detalle', async (req, res) => res.json(await concursos.detalle(req.params.id)));
rutasAdmin.post('/concursos/:id/detener', async (req, res) => res.json(ok(await concursos.detener(req.params.id))));
rutasAdmin.post('/concursos', async (req, res) => res.json(ok(await concursos.guardar(validar(concursoSchema, req.body)))));
rutasAdmin.put('/concursos/:id', async (req, res) => res.json(ok(await concursos.guardar(validar(concursoSchema, req.body), req.params.id))));
rutasAdmin.post('/concursos/:id/activar', async (req, res) => res.json(ok(await concursos.activar(req.params.id))));
rutasAdmin.post('/concursos/:id/finalizar', async (req, res) => res.json(ok(await concursos.finalizar(req.params.id))));
rutasAdmin.delete('/concursos/:id', async (req, res) => res.json(ok(await concursos.eliminar(req.params.id))));

// ---------- Participantes ----------
rutasAdmin.get('/participantes', async (req, res) => res.json(await participantes.listar(String(req.query.q ?? ''), elegido(req))));
rutasAdmin.post('/participantes', async (req, res) => res.json(ok(await participantes.guardar(validar(participanteSchema, req.body), { forzar: forzar(req.body), concursoId: elegido(req) }))));
rutasAdmin.put('/participantes/:id', async (req, res) => {
  const p = await q1<{ concurso_id: string }>('SELECT concurso_id FROM participantes WHERE id = $1', [req.params.id]).catch(() => null);
  res.json(ok(await participantes.guardar(validar(participanteSchema, req.body), { id: req.params.id, concursoId: p?.concurso_id ?? elegido(req) })));
});
rutasAdmin.delete('/participantes/:id', async (req, res) => res.json(ok(await participantes.eliminar(req.params.id))));

// ---------- Jueces (el código sólo viaja al crearlo o regenerarlo) ----------
rutasAdmin.get('/jueces', async (req, res) => res.json(await jueces.listar(elegido(req))));
rutasAdmin.post('/jueces', async (req, res) => { const r = await jueces.guardar(validar(juezSchema, req.body), undefined, forzar(req.body), elegido(req)); res.json(ok(r.mensaje, { codigo: r.codigo })); });
rutasAdmin.put('/jueces/:id', async (req, res) => {
  const j = await q1<{ concurso_id: string }>('SELECT concurso_id FROM jueces WHERE id = $1', [req.params.id]).catch(() => null);
  res.json(ok((await jueces.guardar(validar(juezSchema, req.body), req.params.id, false, j?.concurso_id)).mensaje));
});
rutasAdmin.post('/jueces/:id/alternar', async (req, res) => res.json(ok(await jueces.alternar(req.params.id))));
rutasAdmin.post('/jueces/:id/codigo', async (req, res) => { const r = await jueces.regenerar(req.params.id); res.json(ok(r.mensaje, { codigo: r.codigo })); });
// rutasAdmin.delete('/jueces/:id', async (req, res) => res.json(ok(await jueces.eliminar(req.params.id))));
rutasAdmin.delete('/jueces/:id', async (req, res) => res.json(ok(await jueces.eliminar(req.params.id, req.query.forzar === 'true'))));
// ---------- Palabras ----------
rutasAdmin.get('/palabras', async (req, res) => res.json(await palabras.listar(validar(dificultadSchema, req.query.nivel ?? 'facil'), elegido(req))));
rutasAdmin.post('/palabras', async (req, res) => { const d = validar(palabrasSchema, req.body); res.json(ok(await palabras.agregar(d.textos, d.dificultad, elegido(req)))); });
rutasAdmin.post('/palabras/importar', async (req, res) => { const d = validar(importarSchema, req.body); res.json(ok(await palabras.importar(d.origen, d.nivel, elegido(req)))); });
rutasAdmin.put('/palabras/:id', async (req, res) => res.json(ok(await palabras.editar(req.params.id, validar(editarPalabraSchema, { ...req.body, id: req.params.id }).texto))));
rutasAdmin.delete('/palabras/:id', async (req, res) => res.json(ok(await palabras.eliminar(req.params.id))));

// ---------- Concurso en vivo ----------
rutasAdmin.get('/control', async (_req, res) => res.json(vistaControl(await leerEstado())));
rutasAdmin.get('/ganadores', async (_req, res) => { const e = await leerEstado(); res.json({ ...vistaPublica(e), concursoId: e.concursos[0].id }); });
rutasAdmin.get('/resultados', async (_req, res) => { const id = await idEnCurso(); res.json(vistaResultados(await leerEstado(id), await bitacora.leerBitacora(id))); });

/** POST /api/admin/vivo/<accion>  (iniciar-ronda, siguiente, cerrar-ronda, …) */
const acciones: Record<string, (b: any) => Promise<string>> = {
  'iniciar-ronda': (b) => vivo.iniciarRonda(forzar(b)),
  siguiente: (b) => vivo.siguiente(forzar(b)),
  'cerrar-ronda': () => vivo.cerrarRonda(),
  contador: (b) => vivo.contador(b?.segundos ? validar(segundosSchema, b).segundos : null),
  'muerte-subita': (b) => vivo.muerteSubita(validar(segundosSchema, b).segundos),
  eliminar: (b) => { const d = validar(eliminarSchema, b); return vivo.eliminarParticipante(d.id, d.motivo); },
  pasar: (b) => vivo.pasarParticipante(String(b?.id ?? '')),
  'cambiar-palabra': (b) => vivo.cambiarPalabra(validar(cambiarPalabraSchema, b).palabraId),
  vista: (b) => vivo.cambiarVista(validar(vistaSchema, b?.vista)),
  revelar: (b) => vivo.revelar(Number(b?.lugar)),
  reiniciar: () => vivo.reiniciar(),
};
rutasAdmin.post('/vivo/:accion', async (req, res) => {
  const fn = acciones[req.params.accion];
  if (!fn) return void res.status(404).json({ ok: false, mensaje: 'Acción desconocida' });
  res.json(ok(await fn(req.body)));
});

// ---------- Cuentas de administrador ----------
rutasAdmin.get('/administradores', async (req, res) => res.json({ lista: await administradores.listar(), miId: sesionDe(req).id }));
rutasAdmin.post('/administradores', async (req, res) => res.json(ok(await administradores.crear(validar(adminSchema, req.body), sesionDe(req).nombre))));
rutasAdmin.delete('/administradores/:id', async (req, res) => res.json(ok(await administradores.eliminar(req.params.id, sesionDe(req).id))));
rutasAdmin.post('/password', async (req, res) => { const d = validar(cambiarPasswordSchema, req.body); res.json(ok(await administradores.cambiarPassword(sesionDe(req).id, d.actual, d.password))); });
