// =====================================================================
//  Conexión a PostgreSQL y ayudantes para consultas.
//    q(sql, params)   → arreglo de filas
//    q1(sql, params)  → primera fila o null
//    tx(fn)           → ejecuta fn dentro de una transacción
// =====================================================================
import { Pool, types, type PoolClient } from 'pg';
import { config } from './config';

types.setTypeParser(1082, (v) => v);          // DATE → 'AAAA-MM-DD' (sin corrimiento de zona horaria)
types.setTypeParser(20, (v) => Number(v));    // BIGINT → number

export const pool = new Pool({ connectionString: config.databaseUrl, max: 10 });

/** Algo que puede ejecutar consultas: el pool o una conexión dentro de una transacción */
export type Conexion = Pool | PoolClient;

export async function q<T = any>(sql: string, params: unknown[] = [], c: Conexion = pool): Promise<T[]> {
  return (await c.query(sql, params)).rows as T[];
}

export async function q1<T = any>(sql: string, params: unknown[] = [], c: Conexion = pool): Promise<T | null> {
  return ((await c.query(sql, params)).rows[0] as T) ?? null;
}

/** Ejecuta fn en una transacción: si algo falla, se deshace todo */
export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    const r = await fn(c);
    await c.query('COMMIT');
    return r;
  } catch (e) {
    await c.query('ROLLBACK');
    throw e;
  } finally {
    c.release();
  }
}
