import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }
  const sql = neon(connectionString);
  return drizzle(sql, { schema });
}

let _db: ReturnType<typeof createDb> | null = null;

/**
 * Lazily initializes the Neon HTTP Drizzle client.
 * Never wraps the client in a Proxy and never throws at module evaluation time.
 */
export function getDb() {
  if (!_db) {
    _db = createDb();
  }
  return _db;
}

export type AppDb = ReturnType<typeof createDb>;
