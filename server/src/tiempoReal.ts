// =====================================================================
//  Tiempo real con Server-Sent Events (GET /api/eventos).
//  El servidor sólo manda el aviso "cambio"; cada pantalla vuelve a pedir
//  SUS datos por HTTP (así la proyección nunca recibe puntajes).
// =====================================================================
import type { Request, Response } from 'express';

const clientes = new Set<Response>();

export function conectarEventos(req: Request, res: Response) {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.write('retry: 2000\n\n');
  clientes.add(res);
  const latido = setInterval(() => res.write(': latido\n\n'), 25_000); // evita que proxies corten la conexión
  req.on('close', () => { clearInterval(latido); clientes.delete(res); });
}

/** Avisa a todas las pantallas conectadas que algo cambió */
export function avisarCambio() {
  for (const c of clientes) c.write(`event: cambio\ndata: ${Date.now()}\n\n`);
}
