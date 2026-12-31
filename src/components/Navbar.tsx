"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Archive,
  BookOpen,
  ChevronDown,
  Clock,
  Compass,
  Flame,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Ruler,
  Shield,
  Sparkles,
  Sun,
  User,
  Users,
  X,
} from "lucide-react";
import { useProgress, useTheme } from "./Providers";
import { getLevelInfo } from "@/lib/gamification";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { href: "/", label: "Today" },
  { href: "/devotional", label: "Devotional" },
  { href: "/tracks", label: "Learn" },
  { href: "/bible", label: "Bible" },
  { href: "/journal", label: "My Stones" },
];

const EXPLORE_LINKS = [
  { href: "/dashboard", label: "Dashboard & Goals", desc: "Levels, badges & Sabbath Shields", icon: LayoutDashboard },
  { href: "/codex", label: "Who God Is Codex", desc: "30 collectible character cards", icon: Sparkles },
  { href: "/phanerosis", label: "Phanerosis Live", desc: "Deep canonical unveilings", icon: BookOpen },
  { href: "/crews", label: "Camp Crews", desc: "Safe cabin & small-group rhythm", icon: Users },
  { href: "/chronological", label: "Chronological Timeline", desc: "12 eras from Creation to Rev", icon: Clock },
  { href: "/topics", label: "Topical Studies", desc: "Trace key themes across Scripture", icon: Compass },
  { href: "/categories", label: "Scripture Categories", desc: "Law, Poetry, Prophets & Epistles", icon: Layers },
  { href: "/reference", label: "Reference Lab", desc: "Measures, maps & archaeology", icon: Ruler },
  { href: "/review", label: "Daily Review", desc: "Spaced repetition flashcards", icon: RotateCcw },
  { href: "/archive", label: "Lesson Archive", desc: "63 bonus XP studies", icon: Archive },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { state, user, refreshFromServer } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const level = getLevelInfo(state.xp);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploreOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } finally {
      await refreshFromServer();
    }
  };

  const isExploreActive = EXPLORE_LINKS.some(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/")
  );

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
              Daily Bible Academy
            </div>
          </div>
        </Link>

        {/* Desktop Calm 5-Pillar Nav + Explore */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {PRIMARY_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--surface)] text-[var(--primary)] dark:text-[var(--gold)] font-semibold"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/60"
                )}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((o) => !o)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 cursor-pointer",
                isExploreActive || exploreOpen
                  ? "bg-[var(--surface)] text-[var(--primary)] dark:text-[var(--gold)] font-semibold"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/60"
              )}
              aria-expanded={exploreOpen}
              aria-haspopup="menu"
            >
              <span>Explore</span>
              <ChevronDown
                className={cn("h-3.5 w-3.5 transition-transform", exploreOpen && "rotate-180")}
              />
            </button>

            {exploreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-[26rem] scholar-card shadow-xl p-2 grid grid-cols-1 gap-0.5 z-50"
              >
                {EXPLORE_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setExploreOpen(false)}
                      role="menuitem"
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                        active
                          ? "bg-[var(--gold-soft)]/70 text-[var(--ink)]"
                          : "hover:bg-[var(--surface)]"
                      )}
                    >
                      <div className="h-8 w-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-[var(--gold)]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold leading-tight">{item.label}</div>
                        <div className="text-[11px] text-[var(--ink-muted)] truncate">{item.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Cluster */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs font-semibold hover:border-[var(--gold)] transition"
            title={`Lv.${level.level} ${level.title} · ${state.xp.toLocaleString()} XP · ${state.graceDays} Sabbath Shields`}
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
            <span className="hidden xl:inline-flex items-center gap-0.5 text-[var(--emerald)]">
              <Shield className="h-3 w-3" />
              {state.graceDays}
            </span>
          </Link>

          <button
            onClick={toggleTheme}
            className="h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition cursor-pointer"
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
                className="h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--terracotta)] transition cursor-pointer"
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
            className="lg:hidden h-9 w-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--card)] px-4 py-3 space-y-2 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border)] text-xs">
            <span className="font-semibold">
              Lv.{level.level} {level.title} · {state.xp.toLocaleString()} XP
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <span className="inline-flex items-center gap-0.5 text-[var(--terracotta)]">
                <Flame className="h-3.5 w-3.5" /> {state.streakCount}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[var(--emerald)]">
                <Shield className="h-3.5 w-3.5" /> {state.graceDays}
              </span>
            </span>
          </div>

          <div className="space-y-0.5">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--surface)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-[var(--border)]">
            <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
              Explore More
            </div>
            <div className="grid grid-cols-2 gap-1">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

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
