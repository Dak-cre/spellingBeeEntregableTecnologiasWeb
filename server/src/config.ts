// =====================================================================
//  Configuración del servidor. Los valores se leen de server/.env
//  (copia .env.ejemplo como .env y pon tu contraseña de PostgreSQL).
// =====================================================================
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

export const config = {
  puerto: Number(process.env.PORT ?? 4000),
  databaseUrl: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/spelling_bee',
  jwtSecret: process.env.JWT_SECRET ?? 'clave-de-desarrollo-cambiala',
  duracionSesion: '12h',
  claveCodigos: process.env.CLAVE_CODIGOS ?? 'clave-codigos-de-desarrollo',
  /** Carpeta con la aplicación ya compilada (npm run build) para servirla en producción */
  carpetaCliente: path.resolve(__dirname, '../../client/dist'),
};
