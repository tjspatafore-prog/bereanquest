"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  BookMarked,
  CheckCircle2,
  Cloud,
  Flame,
  Lock,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
} from "lucide-react";
import { useProgress } from "@/components/Providers";
import { BADGES, getLevelInfo, getPillarLevel, PILLARS } from "@/lib/gamification";
import { evaluateGoalProgress, GOAL_PATHS } from "@/data/goals";
import { LESSONS, TRACKS } from "@/data/tracks";
import { computeCodexProgress } from "@/data/god-codex";

export default function DashboardPage() {
  const {
    state,
    user,
    databaseConfigured,
    claimGoal,
    setActiveTrack,
    setWeeklyGoalDays,
    resetGuestProgress,
  } = useProgress();

  const level = getLevelInfo(state.xp);
  const completedLessonsCount = Object.keys(state.completedLessons).length;
  const codex = computeCodexProgress(LESSONS, Object.keys(state.completedLessons));
  const answeredPrayersCount = state.prayerStones.filter((p) => p.answered).length;
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const iso = d.toISOString().slice(0, 10);
    return {
      iso,
      label: d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 1),
      done: state.studyDays.includes(iso),
    };
  });
  const studiedThisWeek = last7Days.filter((d) => d.done).length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
            Progress &amp; Mastery · 100 Levels
          </p>
          <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold mt-1">
            Study Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/review"
            className="btn-gold px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" /> Daily Review
          </Link>
          <div className="flex items-center gap-2 text-xs px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--card)]">
            <Cloud className="h-4 w-4 text-[var(--primary)] dark:text-[var(--gold)]" />
            {user ? (
              <span>
                Synced to PostgreSQL as <strong>{user.email}</strong>
              </span>
            ) : databaseConfigured ? (
              <span>
                Guest mode (saved locally) ·{" "}
                <Link href="/sign-in" className="font-semibold text-[var(--gold)] underline">
                  Sign in to sync
                </Link>
              </span>
            ) : (
              <span>Local Guest Preview — connect any PostgreSQL DB for portable cloud accounts</span>
            )}
          </div>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 scholar-card p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gold)]">
                Level {level.level} of 100 · {level.tier} Tier
              </span>
              <h2 className="font-serif-scripture text-3xl font-semibold mt-0.5">{level.title}</h2>
              <p className="text-sm text-[var(--ink-muted)] mt-0.5">{level.tagline}</p>
            </div>
            <div className="h-16 w-16 rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)] flex items-center justify-center font-serif-scripture text-2xl font-bold shrink-0">
              {level.level}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span>{state.xp.toLocaleString()} Total XP</span>
              <span className="text-[var(--ink-muted)]">
                {level.nextLevelXp
                  ? `${(level.nextLevelXp - state.xp).toLocaleString()} XP to Level ${level.level + 1}`
                  : "Level 100 Grand Scholar Reached!"}
              </span>
            </div>
            <div className="h-3 rounded-full bg-[var(--surface)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--gold)] transition-all duration-500"
                style={{ width: `${Math.max(3, level.progressPct)}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="scholar-surface p-3">
              <div className="text-[11px] text-[var(--ink-muted)]">Lessons</div>
              <div className="text-xl font-bold">
                {completedLessonsCount}/{LESSONS.length}
              </div>
            </div>
            <Link href="/codex" className="scholar-surface p-3 hover:border-[var(--gold)] transition block">
              <div className="text-[11px] text-[var(--ink-muted)]">Who God Is</div>
              <div className="text-xl font-bold text-[var(--gold)]">
                {codex.unlockedCount}/{codex.totalCount}
              </div>
            </Link>
            <Link href="/devotional" className="scholar-surface p-3 hover:border-[var(--gold)] transition block">
              <div className="text-[11px] text-[var(--ink-muted)]">Morning Sparks</div>
              <div className="text-xl font-bold">{state.completedDevotionals.length}</div>
            </Link>
            <Link href="/journal?tab=prayers" className="scholar-surface p-3 hover:border-[var(--gold)] transition block">
              <div className="text-[11px] text-[var(--ink-muted)]">Answered Prayers</div>
              <div className="text-xl font-bold">{answeredPrayersCount}</div>
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/codex" className="btn-outline px-3 py-1.5 text-xs font-semibold">
              Open Who God Is Codex →
            </Link>
            <Link href="/crews" className="btn-outline px-3 py-1.5 text-xs font-semibold">
              Camp Crews →
            </Link>
            <Link href="/phanerosis" className="btn-outline px-3 py-1.5 text-xs font-semibold">
              Phanerosis Live →
            </Link>
          </div>
        </div>

        {/* Grace-Friendly Streak Card */}
        <div className="lg:col-span-5 scholar-card p-6 space-y-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--emerald)]">
                Sabbath Shields · Genesis 2:3
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <Flame className="h-6 w-6 text-[var(--terracotta)]" />
                <span className="text-3xl font-bold">{state.streakCount}</span>
                <span className="text-sm text-[var(--ink-muted)]">day streak</span>
              </div>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                Longest: {state.longestStreak} days · <strong>{state.graceDays} Sabbath {state.graceDays === 1 ? "Shield" : "Shields"}</strong>
              </p>
              <p className="text-[11px] text-[var(--ink-muted)] mt-1 leading-snug">
                Even God built rest into the week—missing a day never erases your journey.
              </p>
            </div>
            <ShieldCheck className="h-8 w-8 text-[var(--emerald)] opacity-80" />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-medium">
                Last 7 Days ({studiedThisWeek}/{state.weeklyGoalDays} goal)
              </span>
              <select
                value={state.weeklyGoalDays}
                onChange={(e) => setWeeklyGoalDays(Number(e.target.value))}
                className="text-xs rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5"
              >
                {[3, 4, 5, 6, 7].map((d) => (
                  <option key={d} value={d}>
                    {d} days/wk
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {last7Days.map((day) => (
                <div key={day.iso} className="text-center">
                  <div
                    className="h-9 rounded-lg flex items-center justify-center text-xs font-bold border"
                    style={
                      day.done
                        ? {
                            backgroundColor: "var(--emerald)",
                            color: "#fff",
                            borderColor: "var(--emerald)",
                          }
                        : {
                            backgroundColor: "var(--surface)",
                            borderColor: "var(--border)",
                            color: "var(--ink-muted)",
                          }
                    }
                  >
                    {day.done ? "✓" : day.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--ink-muted)]">Active Difficulty Track:</span>
            <select
              value={state.activeTrack}
              onChange={(e) => setActiveTrack(e.target.value as typeof state.activeTrack)}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-semibold"
            >
              {TRACKS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Achievement Badges Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[var(--gold)]" />
            <h2 className="font-serif-scripture text-2xl font-semibold">
              Achievement Badges ({state.earnedBadges.length}/{BADGES.length})
            </h2>
          </div>
          <span className="text-xs text-[var(--ink-muted)]">
            Every badge awards bonus XP toward Level 100!
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BADGES.map((badge) => {
            const earned = state.earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className="scholar-card p-4 space-y-2 transition"
                style={
                  earned
                    ? { borderColor: badge.accentColor, borderWidth: 1.5 }
                    : { opacity: 0.72 }
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: earned ? badge.accentColor : "#6c7585" }}
                  >
                    {badge.category}
                  </span>
                  <span className="text-xs font-bold text-[var(--gold)] inline-flex items-center gap-1">
                    {earned ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--emerald)]" />
                    ) : (
                      <Lock className="h-3 w-3 text-[var(--ink-muted)]" />
                    )}
                    +{badge.bonusXp} XP
                  </span>
                </div>
                <div className="font-semibold text-sm">{badge.name}</div>
                <p className="text-xs text-[var(--ink-muted)] leading-snug">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Goal Paths */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[var(--gold)]" />
          <h2 className="font-serif-scripture text-2xl font-semibold">Goal Paths &amp; Bonus Rewards</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {GOAL_PATHS.map((goal) => {
            const evalRes = evaluateGoalProgress(goal, state);
            return (
              <div key={goal.id} className="scholar-card p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: goal.accentColor }}
                    >
                      {goal.subtitle}
                    </span>
                    <span className="text-xs font-bold text-[var(--gold)]">
                      +{goal.bonusXp} XP
                    </span>
                  </div>
                  <h3 className="font-serif-scripture text-xl font-semibold">{goal.title}</h3>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    {goal.description}
                  </p>
                  <div className="pt-1">
                    <div className="flex justify-between text-[11px] font-medium mb-1">
                      <span>
                        {evalRes.completedCount}/{evalRes.totalCount} complete
                      </span>
                      <span>{evalRes.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${evalRes.pct}%`, backgroundColor: goal.accentColor }}
                      />
                    </div>
                  </div>
                </div>

                {evalRes.isClaimed ? (
                  <div className="text-xs font-semibold text-[var(--emerald)] flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> Claimed: {goal.badgeName}
                  </div>
                ) : evalRes.isComplete ? (
                  <button
                    onClick={() => claimGoal(goal.id)}
                    className="btn-gold px-4 py-2 text-xs flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Claim +{goal.bonusXp} XP
                  </button>
                ) : (
                  <Link href={goal.href} className="btn-outline px-4 py-2 text-xs text-center">
                    Continue Path →
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8-Pillar Mastery Trees */}
      <section className="space-y-4">
        <h2 className="font-serif-scripture text-2xl font-semibold">8-Pillar Mastery Breakdown</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PILLARS.map((pillar) => {
            const pXp = state.pillarXp[pillar.id] ?? 0;
            const info = getPillarLevel(pXp);
            return (
              <div key={pillar.id} className="scholar-surface p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{pillar.shortName}</span>
                  <span
                    className="text-[11px] font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: pillar.color }}
                  >
                    Lv.{info.level}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
                  {pillar.description}
                </p>
                <div className="h-1.5 rounded-full bg-[var(--card)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${Math.max(2, info.pct)}%`, backgroundColor: pillar.color }}
                  />
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] flex justify-between">
                  <span>{pXp} XP</span>
                  <span>Next: {info.nextAt} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Journal & Bookmarks */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="scholar-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-[var(--gold)]" /> Recent Notes
            </h3>
            <Link href="/journal" className="text-xs font-semibold text-[var(--gold)] hover:underline">
              Open Journal →
            </Link>
          </div>
          {state.notes.length === 0 ? (
            <p className="text-sm text-[var(--ink-muted)] py-4">
              No notes yet. Complete a lesson reflection or add a note from the BSB Reader!
            </p>
          ) : (
            <div className="space-y-2">
              {state.notes.slice(0, 4).map((n) => (
                <div key={n.id} className="scholar-surface p-3">
                  <div className="font-semibold text-sm">{n.title}</div>
                  <p className="text-xs text-[var(--ink-muted)] line-clamp-2 mt-0.5">{n.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="scholar-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-[var(--gold)]" /> Saved Verses
            </h3>
            <Link href="/bible" className="text-xs font-semibold text-[var(--gold)] hover:underline">
              Browse BSB →
            </Link>
          </div>
          {state.bookmarks.length === 0 ? (
            <p className="text-sm text-[var(--ink-muted)] py-4">
              No bookmarks yet. Tap the bookmark icon on any verse in the 66-book BSB Reader.
            </p>
          ) : (
            <div className="space-y-2">
              {state.bookmarks.slice(0, 5).map((b) => (
                <Link
                  key={b.id}
                  href={`/bible/${b.bookCode}/${b.chapter}`}
                  className="block scholar-surface px-3 py-2.5 text-sm font-medium hover:border-[var(--gold)] transition"
                >
                  {b.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {!user && (
        <div className="pt-4 border-t border-[var(--border)] flex justify-end">
          <button
            onClick={resetGuestProgress}
            className="text-xs text-[var(--ink-muted)] hover:text-[var(--terracotta)] inline-flex items-center gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" /> Reset local guest progress
          </button>
        </div>
      )}
    </div>
  );
}
