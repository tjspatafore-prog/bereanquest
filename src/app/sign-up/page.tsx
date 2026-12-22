"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, CloudOff, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useProgress } from "@/components/Providers";

export default function SignUpPage() {
  const router = useRouter();
  const {
    databaseConfigured,
    authSecretConfigured,
    googleAuthEnabled,
    refreshFromServer,
  } = useProgress();
  const authReady = databaseConfigured && authSecretConfigured;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { error: err } = await authClient.signUp.email({ name, email, password });
      if (err) {
        setError(err.message || "Unable to create account.");
        return;
      }
      await refreshFromServer();
      router.push("/dashboard");
    } catch {
      setError("Could not reach the authentication server.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
      if (result?.error) {
        setError(result.error.message || "Could not start Google sign-up.");
        setGoogleLoading(false);
      }
    } catch {
      setError("Could not start Google sign-up.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="scholar-card p-7 space-y-6">
        <div className="text-center space-y-2">
          <div className="h-11 w-11 rounded-xl bg-[var(--primary)] text-[var(--primary-fg)] flex items-center justify-center mx-auto">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="font-serif-scripture text-3xl font-semibold">Create your account</h1>
          <p className="text-xs text-[var(--ink-muted)]">
            Track 100 levels, achievement badges, goals, and study notes on any host or domain.
          </p>
        </div>

        {!databaseConfigured && (
          <div className="p-3.5 rounded-xl bg-[var(--gold-soft)] border border-[var(--gold)]/40 text-xs flex items-start gap-2.5">
            <CloudOff className="h-4 w-4 text-[var(--gold)] shrink-0 mt-0.5" />
            <div>
              <strong>PostgreSQL not connected yet.</strong> Connect any PostgreSQL database
              (Supabase, Prisma Postgres, Railway, Render, or self-hosted Postgres via{" "}
              <code>DATABASE_URL</code> or <code>POSTGRES_URL</code>) plus{" "}
              <code>BETTER_AUTH_SECRET</code> and redeploy. Tables initialize automatically on your
              first request—no manual <code>db:push</code> required!
            </div>
          </div>
        )}

        {databaseConfigured && !authSecretConfigured && (
          <div className="p-3.5 rounded-xl bg-[var(--gold-soft)] border border-[var(--gold)]/40 text-xs flex items-start gap-2.5">
            <CloudOff className="h-4 w-4 text-[var(--gold)] shrink-0 mt-0.5" />
            <div>
              <strong>Almost ready! Add <code>BETTER_AUTH_SECRET</code>.</strong> PostgreSQL is
              connected. Set a random 32+ character <code>BETTER_AUTH_SECRET</code> in your
              environment variables and redeploy to activate accounts.
            </div>
          </div>
        )}

        {/* Google Sign-Up */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleGoogle}
            disabled={!authReady || !googleAuthEnabled || googleLoading}
            className="w-full btn-outline py-2.5 px-4 text-sm flex items-center justify-center gap-2.5 disabled:opacity-50"
          >
            {googleLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
            )}
            <span>Continue with Google</span>
          </button>
          {authReady && !googleAuthEnabled && (
            <p className="text-[11px] text-center text-[var(--ink-muted)]">
              Add <code>GOOGLE_CLIENT_ID</code> &amp; <code>GOOGLE_CLIENT_SECRET</code> to enable
              Google Sign-In.
            </p>
          )}
        </div>

        <div className="relative flex items-center">
          <div className="flex-1 border-t border-[var(--border)]" />
          <span className="px-3 text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            or email
          </span>
          <div className="flex-1 border-t border-[var(--border)]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
          </div>

          {error && <p className="text-xs text-[var(--terracotta)] font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading || !authReady}
            className="w-full btn-primary py-2.5 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Create Account
          </button>
        </form>

        <div className="text-center text-xs text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-semibold text-[var(--gold)] hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
