import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { attachDatabasePool } from "@vercel/functions";
import * as schema from "./schema";

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

let _pool: Pool | null = null;
let _db: ReturnType<typeof createDb> | null = null;

function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }
  _pool = new Pool({
    connectionString: process.env.DATABASE_URL_POOLED ?? connectionString,
    max: 10,
  });
  // Closes idle connections cleanly before serverless instances suspend (safe no-op outside Vercel).
  try {
    attachDatabasePool(_pool);
  } catch {
    // Non-Vercel self-hosted Node environments don't need Fluid Compute pool hooks.
  }
  return drizzle(_pool, { schema });
}

/**
 * Lazily initializes the standard PostgreSQL Drizzle client.
 * Works with ANY PostgreSQL provider or self-hosted Postgres server.
 */
export function getDb() {
  if (!_db) {
    _db = createDb();
  }
  return _db;
}

export type AppDb = ReturnType<typeof createDb>;
