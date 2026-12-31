"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Headphones,
  Heart,
  Shield,
  Sparkles,
  Sun,
} from "lucide-react";
import { useProgress } from "./Providers";
import { OnboardingModal } from "./OnboardingModal";
import { getTrackMeta, LESSONS } from "@/data/tracks";
import { MOOD_REFUGE_ITEMS } from "@/data/mood-refuge";
import { getTodayIso } from "@/lib/utils";

export function HomeTodayHub() {
  const { state, loaded, user } = useProgress();
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  const trackLessons = LESSONS.filter((l) => l.track === state.activeTrack).sort(
    (a, b) => a.order - b.order
  );
  const track = getTrackMeta(state.activeTrack);
  const nextLesson =
    trackLessons.find((l) => !state.completedLessons[l.id]) ?? trackLessons[0];
  const unitLessons = trackLessons.filter((l) => l.unit === nextLesson?.unit);
  const unitDone = unitLessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
  const unitPct = unitLessons.length > 0 ? Math.round((unitDone / unitLessons.length) * 100) : 0;

  const todayIso = getTodayIso();
  const sparkDoneToday = state.completedDevotionals.some((k) => k.startsWith(`${todayIso}:`));
  const showOnboardingBanner = loaded && !state.onboardingCompleted;

  return (
    <div className="space-y-6">
      {/* Zero-friction onboarding invite (non-blocking) */}
      {showOnboardingBanner && (
        <div className="rounded-2xl border border-[var(--gold)]/60 bg-[var(--gold-soft)]/55 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" /> New Here? Start Simple
            </div>
            <p className="text-sm sm:text-base font-semibold">
              Find your exact Bible path in 30 seconds — zero pressure, zero overwhelm.
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              3 quick questions pick your track, daily pace, and whether you prefer listening or reading.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOnboardingOpen(true)}
            className="btn-gold px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Compass className="h-4 w-4" /> Find My Path
          </button>
        </div>
      )}

      {/* Main Today's Quest Hero Card */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] text-xs font-semibold tracking-wide">
            <Sun className="h-3.5 w-3.5" />
            {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Today's Quest"}
          </span>
          {state.learningStyle === "listen" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-[11px] font-semibold">
              <Headphones className="h-3 w-3" /> Audio-First On
            </span>
          )}
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[11px] font-medium text-[var(--ink-muted)]"
            title="Sabbath Shields protect your streak when you miss a day (Genesis 2:3)."
          >
            <Shield className="h-3 w-3 text-[var(--emerald)]" />
            {state.graceDays} Sabbath {state.graceDays === 1 ? "Shield" : "Shields"}
          </span>
        </div>

        <h1 className="font-serif-scripture text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight">
          Walk with God{" "}
          <span className="text-[var(--gold)] italic">one honest step at a time.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl">
          Start with a 2-minute Morning Spark, check in with how you&apos;re really feeling, or pick
          right up inside your {track?.name} path—complete with audio read-aloud and grace-based streaks.
        </p>

        {/* Unit-Scoped Mini Progress */}
        {nextLesson && (
          <div className="scholar-surface p-4 max-w-xl space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--ink)]">
                Next: {track?.name} · Lesson {nextLesson.order} of {trackLessons.length}
              </span>
              <span className="text-[var(--ink-muted)]">
                {unitDone} of {unitLessons.length} in current era
              </span>
            </div>
            <div className="h-2 rounded-full bg-[var(--card)] border border-[var(--border)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(4, unitPct)}%`,
                  backgroundColor: track?.color ?? "var(--gold)",
                }}
              />
            </div>
            <div className="text-xs text-[var(--ink-muted)] truncate">{nextLesson.unit}</div>
          </div>
        )}

        {/* Primary Action Cluster */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {nextLesson && (
            <Link
              href={`/lessons/${nextLesson.slug}`}
              className="btn-primary px-6 py-3.5 text-sm sm:text-base inline-flex items-center gap-2 shadow-sm"
            >
              <span>Continue: {nextLesson.title}</span>
              <span className="text-xs opacity-80 hidden sm:inline">
                ({nextLesson.estimatedMinutes} min · +{nextLesson.xpReward} XP)
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          )}
          <Link
            href="/devotional"
            className="btn-gold px-5 py-3.5 text-sm inline-flex items-center gap-2"
          >
            <Sun className="h-4 w-4" />
            <span>{sparkDoneToday ? "Revisit Morning Spark" : "Morning Spark (2 min)"}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOnboardingOpen(true)}
            className="btn-outline px-4 py-3 text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Compass className="h-4 w-4 text-[var(--gold)]" />
            <span>{state.onboardingCompleted ? "Adjust My Path" : "Find My Path"}</span>
          </button>
        </div>

        {/* Quick Mood Refuge Strip */}
        <div className="pt-2 space-y-2">
          <p className="text-xs font-semibold text-[var(--ink-muted)] flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-[var(--terracotta)]" />
            How are you feeling today? Tap for a 60-second verse &amp; prayer:
          </p>
          <div className="flex flex-wrap gap-2">
            {MOOD_REFUGE_ITEMS.slice(0, 7).map((mood) => (
              <Link
                key={mood.id}
                href={`/devotional?mood=${mood.id}`}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]/50 transition"
              >
                {mood.label}
              </Link>
            ))}
            <Link
              href="/devotional#mood-refuge"
              className="px-3 py-1.5 rounded-full text-xs font-medium text-[var(--primary)] dark:text-[var(--gold)] hover:underline"
            >
              More feelings →
            </Link>
          </div>
        </div>
      </div>

      <OnboardingModal open={onboardingOpen} onClose={() => setOnboardingOpen(false)} />
    </div>
  );
}
