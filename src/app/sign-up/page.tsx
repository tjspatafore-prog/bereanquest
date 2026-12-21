"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, CloudOff, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useProgress } from "@/components/Providers";

export default function SignUpPage() {
  const router = useRouter();
  const { databaseConfigured, refreshFromServer } = useProgress();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="scholar-card p-7 space-y-6">
        <div className="text-center space-y-2">
          <div className="h-11 w-11 rounded-xl bg-[var(--primary)] text-[var(--primary-fg)] flex items-center justify-center mx-auto">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="font-serif-scripture text-3xl font-semibold">Create your account</h1>
          <p className="text-xs text-[var(--ink-muted)]">
            Track XP, scholarly levels, goal rewards, and study notes in the cloud.
          </p>
        </div>

        {!databaseConfigured && (
          <div className="p-3.5 rounded-xl bg-[var(--gold-soft)] border border-[var(--gold)]/40 text-xs flex items-start gap-2.5">
            <CloudOff className="h-4 w-4 text-[var(--gold)] shrink-0 mt-0.5" />
            <div>
              <strong>Cloud DB not connected yet.</strong> Attach <strong>Neon Postgres</strong>{" "}
              in Vercel Marketplace and run <code>npm run db:push</code> to activate sign-ups.
            </div>
          </div>
        )}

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
            disabled={loading || !databaseConfigured}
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
