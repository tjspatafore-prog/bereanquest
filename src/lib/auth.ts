import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { getDb, isDatabaseConfigured } from "@/db";
import * as schema from "@/db/schema";

export function getAuthSecret(): string {
  return (process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET || "").trim();
}

export function isAuthSecretConfigured(): boolean {
  return process.env.NODE_ENV !== "production" || getAuthSecret().length >= 16;
}

export function isGoogleAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_ID.trim().length > 0 &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.GOOGLE_CLIENT_SECRET.trim().length > 0
  );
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

function getTrustedOrigins(): string[] {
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
  return Array.from(origins);
}

function createAuth() {
  const socialProviders = isGoogleAuthConfigured()
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : undefined;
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
    trustedOrigins: getTrustedOrigins(),
    emailAndPassword: {
      enabled: true,
    },
    ...(socialProviders ? { socialProviders } : {}),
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
