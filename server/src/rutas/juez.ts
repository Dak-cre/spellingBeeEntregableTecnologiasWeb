// Rutas del juez (requieren sesión de juez)
import { Router } from 'express';
import { calificacionSchema } from '../../../shared/esquemas/calificacion';
import { vistaJuez } from '../../../shared/vistas';
import { validar } from '../errores';
import { cargarEstado } from '../estado/cargarEstado';
import { requiereRol, sesionDe } from '../seguridad/middleware';
import * as vivo from '../servicios/vivo';

export const rutasJuez = Router();
rutasJuez.use(requiereRol('juez'));

rutasJuez.get('/panel', async (req, res) => {
  const s = sesionDe(req);
  res.json(vistaJuez(await cargarEstado(s.concursoId!), s.id));
});

rutasJuez.post('/calificar', async (req, res) => {
  const s = sesionDe(req);
  const d = validar(calificacionSchema, req.body);
  res.json({ ok: true, mensaje: await vivo.calificar(s.id, s.concursoId!, d.turnoId, d.puntaje) });
});
