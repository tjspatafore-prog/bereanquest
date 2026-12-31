import { Pool, type PoolConfig } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { attachDatabasePool } from "@vercel/functions";
import * as schema from "./schema";

const DB_ENV_KEYS = [
  "DATABASE_URL_POOLED",
  "POSTGRES_URL",
  "DATABASE_URL",
  "POSTGRES_PRISMA_URL",
  "POSTGRES_URL_NON_POOLING",
] as const;

export function getDatabaseConnectionString(): string | null {
  for (const key of DB_ENV_KEYS) {
    const val = process.env[key]?.trim();
    if (val) return val;
  }
  return null;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getDatabaseConnectionString());
}

function isLocalHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === "localhost" ||
    lower === "127.0.0.1" ||
    lower === "::1" ||
    lower === "[::1]"
  );
}

/**
 * Builds a pg PoolConfig that prevents SELF_SIGNED_CERT_IN_CHAIN failures on
 * managed cloud Postgres poolers (Supabase, Render, DigitalOcean, etc.) while
 * honoring explicit verify-full / verify-ca / disable modes and local hosts.
 */
function buildPoolConfig(rawUrl: string): PoolConfig {
  try {
    const parsed = new URL(rawUrl);
    const sslmode = parsed.searchParams.get("sslmode")?.toLowerCase() ?? null;

    if (isLocalHost(parsed.hostname) || sslmode === "disable") {
      return { connectionString: rawUrl, max: 10 };
    }

    if (sslmode === "verify-full" || sslmode === "verify-ca") {
      return { connectionString: rawUrl, max: 10 };
    }

    // Remove sslmode from URL so pg-connection-string does not override config.ssl.
    parsed.searchParams.delete("sslmode");
    return {
      connectionString: parsed.toString(),
      ssl: { rejectUnauthorized: false },
      max: 10,
    };
  } catch {
    return { connectionString: rawUrl, max: 10 };
  }
}

let _pool: Pool | null = null;
let _db: ReturnType<typeof createDb> | null = null;
let _schemaPromise: Promise<void> | null = null;

function createDb() {
  const connectionString = getDatabaseConnectionString();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }
  _pool = new Pool(buildPoolConfig(connectionString));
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

const SCHEMA_BOOTSTRAP_SQL = `
CREATE TABLE IF NOT EXISTS "user" (
  "id" text PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL UNIQUE,
  "email_verified" boolean NOT NULL DEFAULT false,
  "image" text,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "session" (
  "id" text PRIMARY KEY NOT NULL,
  "expires_at" timestamp NOT NULL,
  "token" text NOT NULL UNIQUE,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now(),
  "ip_address" text,
  "user_agent" text,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "account" (
  "id" text PRIMARY KEY NOT NULL,
  "account_id" text NOT NULL,
  "provider_id" text NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "access_token" text,
  "refresh_token" text,
  "id_token" text,
  "access_token_expires_at" timestamp,
  "refresh_token_expires_at" timestamp,
  "scope" text,
  "password" text,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "verification" (
  "id" text PRIMARY KEY NOT NULL,
  "identifier" text NOT NULL,
  "value" text NOT NULL,
  "expires_at" timestamp NOT NULL,
  "created_at" timestamp DEFAULT now(),
  "updated_at" timestamp DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "user_profiles" (
  "user_id" text PRIMARY KEY NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "active_track" text NOT NULL DEFAULT 'beginner',
  "learning_style" text NOT NULL DEFAULT 'read',
  "daily_minutes" integer NOT NULL DEFAULT 10,
  "onboarding_completed" boolean NOT NULL DEFAULT false,
  "reading_comfort_json" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "xp" integer NOT NULL DEFAULT 0,
  "streak_count" integer NOT NULL DEFAULT 0,
  "longest_streak" integer NOT NULL DEFAULT 0,
  "grace_days" integer NOT NULL DEFAULT 2,
  "weekly_goal_days" integer NOT NULL DEFAULT 4,
  "last_study_date" text,
  "completed_eras_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "completed_topics_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "completed_categories_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "completed_devotionals_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "completed_live_it_out_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "audio_listened_lessons_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "reflected_lessons_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "mood_check_ins_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "earned_badges_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "daily_lesson_counts_json" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "perfect_quizzes_count" integer NOT NULL DEFAULT 0,
  "pillar_xp_json" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "study_days_json" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "updated_at" timestamp NOT NULL DEFAULT now()
);

ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "learning_style" text NOT NULL DEFAULT 'read';
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "daily_minutes" integer NOT NULL DEFAULT 10;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "onboarding_completed" boolean NOT NULL DEFAULT false;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "reading_comfort_json" jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "completed_devotionals_json" jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "completed_live_it_out_json" jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "audio_listened_lessons_json" jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "reflected_lessons_json" jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE "user_profiles" ADD COLUMN IF NOT EXISTS "mood_check_ins_json" jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE TABLE IF NOT EXISTS "lesson_completions" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "lesson_id" text NOT NULL,
  "track_id" text NOT NULL,
  "quiz_score" integer NOT NULL DEFAULT 0,
  "quiz_total" integer NOT NULL DEFAULT 0,
  "xp_earned" integer NOT NULL DEFAULT 0,
  "completed_at" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "lesson_completions_user_lesson_idx"
  ON "lesson_completions" ("user_id", "lesson_id");

CREATE TABLE IF NOT EXISTS "goal_completions" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "goal_id" text NOT NULL,
  "xp_bonus" integer NOT NULL DEFAULT 0,
  "completed_at" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "goal_completions_user_goal_idx"
  ON "goal_completions" ("user_id", "goal_id");

CREATE TABLE IF NOT EXISTS "verse_bookmarks" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "book_code" text NOT NULL,
  "chapter" integer NOT NULL,
  "verse" integer NOT NULL,
  "label" text NOT NULL DEFAULT '',
  "created_at" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "verse_bookmarks_user_ref_idx"
  ON "verse_bookmarks" ("user_id", "book_code", "chapter", "verse");

CREATE TABLE IF NOT EXISTS "study_notes" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "ref_key" text NOT NULL,
  "title" text NOT NULL DEFAULT 'Study Note',
  "content" text NOT NULL,
  "updated_at" timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "unlocked_field_guide" (
  "id" serial PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "entry_id" text NOT NULL,
  "unlocked_at" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "unlocked_field_guide_user_entry_idx"
  ON "unlocked_field_guide" ("user_id", "entry_id");

CREATE TABLE IF NOT EXISTS "prayer_stones" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "title" text NOT NULL,
  "request_text" text NOT NULL,
  "answered" boolean NOT NULL DEFAULT false,
  "answered_note" text,
  "answered_at" timestamp,
  "created_at" timestamp NOT NULL DEFAULT now(),
  "updated_at" timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "crews" (
  "id" text PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "invite_code" text NOT NULL UNIQUE,
  "created_by_user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "weekly_goal_quests" integer NOT NULL DEFAULT 15,
  "created_at" timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "crew_members" (
  "id" serial PRIMARY KEY NOT NULL,
  "crew_id" text NOT NULL REFERENCES "crews"("id") ON DELETE CASCADE,
  "user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "display_name" text NOT NULL,
  "role" text NOT NULL DEFAULT 'member',
  "joined_at" timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "crew_members_crew_user_idx"
  ON "crew_members" ("crew_id", "user_id");

CREATE TABLE IF NOT EXISTS "crew_encouragements" (
  "id" text PRIMARY KEY NOT NULL,
  "crew_id" text NOT NULL REFERENCES "crews"("id") ON DELETE CASCADE,
  "from_user_id" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "to_user_id" text REFERENCES "user"("id") ON DELETE SET NULL,
  "preset_key" text NOT NULL,
  "created_at" timestamp NOT NULL DEFAULT now()
);
`;

/**
 * Ensures all Better Auth and BereanQuest tables/indexes exist in Postgres.
 * Memoized once per process; retries cleanly if a transient error occurs.
 */
export async function ensureDatabaseSchema(): Promise<void> {
  if (!_schemaPromise) {
    getDb();
    _schemaPromise = _pool!
      .query(SCHEMA_BOOTSTRAP_SQL)
      .then(() => undefined)
      .catch((err) => {
        _schemaPromise = null;
        throw err;
      });
  }
  return _schemaPromise;
}

export type AppDb = ReturnType<typeof createDb>;
