import { NextRequest } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { ensureDatabaseSchema, isDatabaseConfigured } from "@/db";
import { getAuth, isAuthSecretConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

function unconfiguredResponse() {
  return Response.json(
    {
      error:
        "Cloud accounts require a PostgreSQL database (DATABASE_URL or POSTGRES_URL) to be configured.",
      code: "DB_NOT_CONFIGURED",
    },
    { status: 503 }
  );
}

function missingSecretResponse() {
  return Response.json(
    {
      error:
        "BETTER_AUTH_SECRET is not configured yet. Add BETTER_AUTH_SECRET to your environment variables and redeploy.",
      code: "AUTH_SECRET_MISSING",
    },
    { status: 503 }
  );
}

function dbErrorResponse(err: unknown) {
  console.error("Auth database initialization error:", err);
  return Response.json(
    {
      error:
        "Unable to connect to or initialize the PostgreSQL database. Check your DATABASE_URL / POSTGRES_URL and try again.",
      code: "DB_INIT_FAILED",
    },
    { status: 500 }
  );
}

export async function GET(req: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  if (!isAuthSecretConfigured()) return missingSecretResponse();
  try {
    await ensureDatabaseSchema();
  } catch (err) {
    return dbErrorResponse(err);
  }
  const { GET: handler } = toNextJsHandler(getAuth());
  return handler(req);
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  if (!isAuthSecretConfigured()) return missingSecretResponse();
  try {
    await ensureDatabaseSchema();
  } catch (err) {
    return dbErrorResponse(err);
  }
  const { POST: handler } = toNextJsHandler(getAuth());
  return handler(req);
}
