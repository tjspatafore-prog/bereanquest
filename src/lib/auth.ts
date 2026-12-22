import { createHmac } from "node:crypto";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { getDatabaseConnectionString, getDb, isDatabaseConfigured } from "@/db";
import * as schema from "@/db/schema";

function findEnvValue(exactKeys: string[], pattern: RegExp): string {
  for (const key of exactKeys) {
    const val = process.env[key]?.trim();
    if (val) return val;
  }
  for (const [key, value] of Object.entries(process.env)) {
    if (pattern.test(key)) {
      const trimmed = value?.trim();
      if (trimmed) return trimmed;
    }
  }
  return "";
}

export function getAuthSecret(): string {
  const explicit = findEnvValue(
    ["BETTER_AUTH_SECRET", "AUTH_SECRET", "NEXTAUTH_SECRET", "BETTER_AUTH_KEY"],
    /^(better_?auth|auth|nextauth)_?secret$/i
  );

  if (explicit) {
    if (explicit.length >= 32) return explicit;
    return createHmac("sha256", "bereanquest-auth-secret-v1")
      .update(explicit)
      .digest("base64url");
  }

  const dbUrl = getDatabaseConnectionString();
  if (dbUrl) {
    return createHmac("sha256", "bereanquest-db-auth-secret-v1")
      .update(dbUrl)
      .digest("base64url");
  }

  return "";
}

export function isAuthSecretConfigured(): boolean {
  return process.env.NODE_ENV !== "production" || getAuthSecret().length >= 32;
}

export function getGoogleCredentials(): { clientId: string; clientSecret: string } | null {
  const clientId = findEnvValue(
    ["GOOGLE_CLIENT_ID", "AUTH_GOOGLE_ID", "NEXT_PUBLIC_GOOGLE_CLIENT_ID"],
    /^(next_public_)?(auth_)?google_client_id$/i
  );
  const clientSecret = findEnvValue(
    ["GOOGLE_CLIENT_SECRET", "AUTH_GOOGLE_SECRET"],
    /^(auth_)?google_client_secret$/i
  );
  if (clientId && clientSecret) {
    return { clientId, clientSecret };
  }
  return null;
}

export function isGoogleAuthConfigured(): boolean {
  return getGoogleCredentials() !== null;
}

function normalizeOrigin(value: string | undefined, forceHttps = false): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  const candidate =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `${forceHttps ? "https" : "http"}://${trimmed}`;
  try {
    return new URL(candidate).origin;
  } catch {
    return null;
  }
}

function getBaseUrl(): string | undefined {
  const raw = process.env.BETTER_AUTH_URL?.trim();
  if (!raw) return undefined;
  if (process.env.VERCEL && raw === "http://localhost:3000") {
    return undefined;
  }
  return raw;
}

function getTrustedOrigins(request?: Request): string[] {
  const origins = new Set<string>(["http://localhost:3000"]);
  const candidates: (string | null)[] = [
    normalizeOrigin(process.env.BETTER_AUTH_URL),
    normalizeOrigin(process.env.NEXT_PUBLIC_APP_URL),
    normalizeOrigin(process.env.VERCEL_URL, true),
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL, true),
    normalizeOrigin(process.env.VERCEL_BRANCH_URL, true),
  ];
  for (const origin of candidates) {
    if (origin) origins.add(origin);
  }
  if (process.env.VERCEL) {
    origins.add("https://*.vercel.app");
  }
  if (request) {
    const reqOrigin = request.headers.get("origin")?.trim();
    const rawHost =
      request.headers.get("x-forwarded-host") || request.headers.get("host");
    const firstHost = rawHost?.split(",")[0]?.trim().toLowerCase();
    if (reqOrigin && firstHost) {
      try {
        const parsed = new URL(reqOrigin);
        if (parsed.host.toLowerCase() === firstHost) {
          origins.add(parsed.origin);
        }
      } catch {
        // ignore invalid origin header
      }
    }
  }
  return Array.from(origins);
}

function createAuth() {
  const google = getGoogleCredentials();
  const baseURL = getBaseUrl();

  return betterAuth({
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    secret: getAuthSecret() || undefined,
    ...(baseURL ? { baseURL } : {}),
    trustedOrigins: getTrustedOrigins,
    advanced: {
      trustedProxyHeaders: true,
    },
    emailAndPassword: {
      enabled: true,
    },
    ...(google
      ? {
          socialProviders: {
            google: {
              clientId: google.clientId,
              clientSecret: google.clientSecret,
            },
          },
        }
      : {}),
    session: {
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    plugins: [nextCookies()],
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;

/**
 * Lazily creates the Better Auth instance so Next.js builds succeed without DATABASE_URL.
 * Runs fully self-contained inside your app on any hosting provider or custom domain.
 */
export function getAuth() {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured.");
  }
  if (!_auth) {
    _auth = createAuth();
  }
  return _auth;
}

export async function getServerSession() {
  if (!isDatabaseConfigured() || !isAuthSecretConfigured()) return null;
  try {
    return await getAuth().api.getSession({
      headers: await headers(),
    });
  } catch {
    return null;
  }
}
