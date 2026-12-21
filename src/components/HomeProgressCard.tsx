"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Cloud, Flame, Sparkles } from "lucide-react";
import { useProgress } from "./Providers";
import { getLevelInfo } from "@/lib/gamification";
import { getTrackMeta, LESSONS } from "@/data/tracks";

export function HomeProgressCard() {
  const { state, user, databaseConfigured } = useProgress();
  const level = getLevelInfo(state.xp);
  const track = getTrackMeta(state.activeTrack);
  const completedCount = Object.keys(state.completedLessons).length;
  const nextLesson =
    LESSONS.find((l) => l.track === state.activeTrack && !state.completedLessons[l.id]) ??
    LESSONS.find((l) => l.track === state.activeTrack) ??
    LESSONS[0];

  return (
    <div className="scholar-card p-6 shadow-sm space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-[var(--gold)] font-semibold">
            {user ? `Welcome back, ${user.name}` : "Your Study Journey"}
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
            {level.nextLevelXp ? `${level.nextLevelXp.toLocaleString()} XP next level` : "Max Level"}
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
        <div className="scholar-surface py-2.5 px-2">
          <Sparkles className="h-4 w-4 text-[var(--emerald)] mx-auto mb-1" />
          <div className="text-lg font-bold leading-none">
            {completedCount}/{LESSONS.length}
          </div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Lessons Done</div>
        </div>
        <div className="scholar-surface py-2.5 px-2">
          <Award className="h-4 w-4 text-[var(--gold)] mx-auto mb-1" />
          <div className="text-lg font-bold leading-none">{state.graceDays}</div>
          <div className="text-[10px] text-[var(--ink-muted)] mt-1">Grace Days</div>
        </div>
      </div>

      {/* Continue Next Lesson */}
      <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--ink-muted)]">
            Active Track: <strong className="text-[var(--ink)]">{track?.name}</strong>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
            <Cloud className="h-3 w-3" />
            {user ? "Cloud Synced" : databaseConfigured ? "Guest Mode" : "Local Preview"}
          </span>
        </div>
        <Link
          href={`/lessons/${nextLesson.slug}`}
          className="w-full btn-primary px-4 py-2.5 text-sm flex items-center justify-center gap-2"
        >
          <span>Continue: {nextLesson.title}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
