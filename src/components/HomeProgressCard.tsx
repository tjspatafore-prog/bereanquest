"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Cloud, Flame, Shield, Sparkles } from "lucide-react";
import { useProgress } from "./Providers";
import { getLevelInfo } from "@/lib/gamification";
import { getTrackMeta, LESSONS } from "@/data/tracks";
import { computeCodexProgress } from "@/data/god-codex";

export function HomeProgressCard() {
  const { state, user, databaseConfigured } = useProgress();
  const level = getLevelInfo(state.xp);
  const track = getTrackMeta(state.activeTrack);
  const trackLessons = LESSONS.filter((l) => l.track === state.activeTrack).sort(
    (a, b) => a.order - b.order
  );
  const trackDoneCount = trackLessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
  const nextLesson =
    trackLessons.find((l) => !state.completedLessons[l.id]) ?? trackLessons[0];
  const codex = computeCodexProgress(LESSONS, Object.keys(state.completedLessons));

  return (
    <div className="scholar-card p-6 shadow-sm space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-[var(--gold)] font-semibold">
            {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Your Academy Rhythm"}
          </p>
          <h2 className="font-serif-scripture text-2xl font-semibold mt-0.5">
            Level {level.level}: {level.title}
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{level.tagline}</p>
        </div>
        <div className="h-12 w-12 rounded-xl bg-[var(--gold-soft)] text-[var(--gold)] flex items-center justify-center font-serif-scripture text-2xl font-bold shrink-0">
          {level.level}
        </div>
      </div>

      {/* XP Bar */}
      <div>
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span>{state.xp.toLocaleString()} XP earned</span>
          <span className="text-[var(--ink-muted)]">
            {level.nextLevelXp
              ? `${level.nextLevelXp.toLocaleString()} XP next rank`
              : "Max Rank"}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[var(--surface)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--gold)] transition-all duration-500"
            style={{ width: `${Math.max(4, level.progressPct)}%` }}
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="scholar-surface py-2.5 px-2">
          <Flame className="h-4 w-4 text-[var(--terracotta)] mx-auto mb-1" />
          <div className="text-lg font-bold leading-none">{state.streakCount}</div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Day Streak</div>
        </div>
        <div className="scholar-surface py-2.5 px-2" title="Genesis 2:3 — Rest days protect your streak">
          <Shield className="h-4 w-4 text-[var(--emerald)] mx-auto mb-1" />
          <div className="text-lg font-bold leading-none">{state.graceDays}</div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Sabbath Shields</div>
        </div>
        <Link
          href="/codex"
          className="scholar-surface py-2.5 px-2 hover:border-[var(--gold)] transition block"
        >
          <Sparkles className="h-4 w-4 text-[var(--gold)] mx-auto mb-1" />
          <div className="text-lg font-bold leading-none">
            {codex.unlockedCount}/{codex.totalCount}
          </div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Who God Is</div>
        </Link>
      </div>

      {/* Track Progress + Continue */}
      <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--ink-muted)]">
            {track?.name}: <strong className="text-[var(--ink)]">{trackDoneCount}/{trackLessons.length}</strong> quests
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
            <Cloud className="h-3 w-3" />
            {user ? "Synced" : databaseConfigured ? "Guest" : "Local"}
          </span>
        </div>
        {nextLesson && (
          <Link
            href={`/lessons/${nextLesson.slug}`}
            className="w-full btn-primary px-4 py-2.5 text-sm flex items-center justify-center gap-2"
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span className="truncate">{nextLesson.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        )}
        <div className="flex items-center justify-between text-[11px] pt-0.5">
          <Link href="/codex" className="text-[var(--gold)] font-semibold hover:underline">
            View Who God Is →
          </Link>
          <Link href="/journal" className="text-[var(--ink-muted)] hover:text-[var(--ink)]">
            My Stones →
          </Link>
        </div>
      </div>
    </div>
  );
}
