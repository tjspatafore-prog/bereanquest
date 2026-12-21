import { NextRequest } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { isDatabaseConfigured } from "@/db";
import { getAuth } from "@/lib/auth";

function unconfiguredResponse() {
  return Response.json(
    {
      error: "Cloud accounts require DATABASE_URL (Neon Postgres) to be configured.",
      code: "DB_NOT_CONFIGURED",
    },
    { status: 503 }
  );
}

export async function GET(req: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  const { GET: handler } = toNextJsHandler(getAuth());
  return handler(req);
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  const { POST: handler } = toNextJsHandler(getAuth());
  return handler(req);
}
