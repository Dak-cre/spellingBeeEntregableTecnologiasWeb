// =====================================================================
//  SERVIDOR · Spelling Bee
//  API en /api  +  (en producción) la aplicación ya compilada.
//  Arranque:  npm run servidor   (desde la carpeta del proyecto)
// =====================================================================
import fs from 'fs';
import path from 'path';
import express from 'express';
import { config } from './config';
import { pool } from './db';
import { manejarErrores } from './errores';
import { rutasPublicas } from './rutas/publico';
import { rutasAdmin } from './rutas/admin';
import { rutasJuez } from './rutas/juez';

const app = express();
app.use(express.json({ limit: '1mb' }));

app.use('/api', rutasPublicas);
app.use('/api/admin', rutasAdmin);
app.use('/api/juez', rutasJuez);
app.use('/api', (_req, res) => { res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' }); });
app.use(manejarErrores);

// Producción: sirve client/dist (después de  npm run build)
if (fs.existsSync(config.carpetaCliente)) {
  app.use(express.static(config.carpetaCliente));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(config.carpetaCliente, 'index.html')));
}

pool.query('SELECT 1')
  .then(() => app.listen(config.puerto, '0.0.0.0', () => console.log(`✓ API lista en http://localhost:${config.puerto}`)))
  .catch((e) => {
    console.error('✗ No se pudo conectar a PostgreSQL:', e.message);
    console.error('  Revisa DATABASE_URL en server/.env (usuario, contraseña, puerto y nombre de la base).');
    process.exit(1);
  });
