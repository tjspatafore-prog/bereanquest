"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Flame,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import { useProgress, useTheme } from "./Providers";
import { getLevelInfo } from "@/lib/gamification";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tracks", label: "Tracks" },
  { href: "/chronological", label: "Timeline" },
  { href: "/topics", label: "Topics" },
  { href: "/categories", label: "Categories" },
  { href: "/bible", label: "BSB Reader" },
  { href: "/reference", label: "Reference" },
  { href: "/review", label: "Review" },
  { href: "/archive", label: "Archive" },
  { href: "/journal", label: "Journal" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { state, user, refreshFromServer } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const level = getLevelInfo(state.xp);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } finally {
      await refreshFromServer();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="h-9 w-9 rounded-lg bg-[var(--primary)] text-[var(--primary-fg)] flex items-center justify-center shadow-sm group-hover:opacity-95 transition">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-serif-scripture text-lg font-semibold tracking-tight">
              Berean<span className="text-[var(--gold)]">Quest</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)] hidden sm:block">
              BSB Study Platform
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--surface)] text-[var(--primary)] dark:text-[var(--gold)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/60"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Cluster */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs font-semibold hover:border-[var(--gold)] transition"
            title={`${level.title} — ${state.xp} XP`}
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--gold-soft)] text-[var(--gold)] text-[11px] font-bold">
              {level.level}
            </span>
            <span>{state.xp.toLocaleString()} XP</span>
            <span className="h-3 w-px bg-[var(--border)]" />
            <span className="inline-flex items-center gap-1 text-[var(--terracotta)]">
              <Flame className="h-3.5 w-3.5" />
              {state.streakCount}
            </span>
          </Link>

          <button
            onClick={toggleTheme}
            className="h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition"
            aria-label="Toggle color theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] text-xs font-medium"
              >
                <User className="h-3.5 w-3.5" />
                <span className="max-w-[90px] truncate">{user.name || user.email}</span>
              </Link>
              <button
                onClick={handleSignOut}
                className="h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--terracotta)] transition"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/sign-in"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs btn-primary"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--card)] px-4 py-3 space-y-1">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border)] text-xs">
            <span className="font-semibold">
              Lv.{level.level} {level.title} · {state.xp.toLocaleString()} XP
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--terracotta)] font-semibold">
              <Flame className="h-3.5 w-3.5" /> {state.streakCount} day streak
            </span>
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium hover:bg-[var(--surface)]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[var(--border)]">
            {user ? (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleSignOut();
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[var(--terracotta)] hover:bg-[var(--surface)]"
              >
                Sign out ({user.name || user.email})
              </button>
            ) : (
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-[var(--primary)] dark:text-[var(--gold)]"
              >
                Sign in / Sync to Cloud
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
