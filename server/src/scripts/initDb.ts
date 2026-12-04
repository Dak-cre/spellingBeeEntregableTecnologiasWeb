// =====================================================================
//  Crea la base de datos (si no existe) y ejecuta database/schema.sql
//  y database/seed.sql.   Uso:  npm run db:init
//  ¡OJO! schema.sql borra y vuelve a crear todas las tablas.
// =====================================================================
import fs from 'fs';
import path from 'path';
import { Client } from 'pg';
import { config } from '../config';

const carpeta = path.resolve(__dirname, '../../../database');

async function main() {
  const url = new URL(config.databaseUrl);
  const nombreBD = decodeURIComponent(url.pathname.slice(1));

  // 1) Crear la base de datos si hace falta (conectando a la base "postgres")
  const base = new URL(url);
  base.pathname = '/postgres';
  const admin = new Client({ connectionString: base.toString() });
  await admin.connect();
  const existe = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [nombreBD]);
  if (!existe.rowCount) {
    await admin.query(`CREATE DATABASE "${nombreBD.replace(/"/g, '')}"`);
    console.log(`✓ Base de datos "${nombreBD}" creada`);
  }
  await admin.end();

  // 2) Tablas y cuenta de administrador
  const db = new Client({ connectionString: config.databaseUrl });
  await db.connect();
  for (const archivo of ['schema.sql', 'seed.sql']) {
    await db.query(fs.readFileSync(path.join(carpeta, archivo), 'utf8'));
    console.log(`✓ ${archivo}`);
  }
  await db.end();
  console.log('\nListo. Entra con  usuario: admin   contraseña: admin123  y crea tus cuentas.');
}

main().catch((e) => {
  console.error('✗ Error:', e.message);
  if (/password|autentificaci|authentication/i.test(e.message)) console.error('  La contraseña de PostgreSQL en server/.env no es correcta.');
  process.exit(1);
});
