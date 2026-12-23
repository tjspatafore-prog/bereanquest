"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Eye,
  Flame,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useProgress } from "@/components/Providers";
import { RichText } from "@/components/RichText";
import { getLessonById, getLessonsByTrack, type Lesson } from "@/data/tracks";
import { getTodayIso } from "@/lib/utils";
import {
  getDueLessonIds,
  getMasteredCount,
  getNextIntervalDays,
  getNextScheduledDate,
  loadSrsMap,
  recordCardRating,
  saveSrsMap,
  type SrsMap,
  type SrsRating,
} from "@/lib/srs";

export default function ReviewPage() {
  const { state, recordReviewSession } = useProgress();
  const [srsMap, setSrsMap] = useState<SrsMap>({});
  const [hydrated, setHydrated] = useState(false);

  // Active review session state
  const [sessionQueue, setSessionQueue] = useState<string[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [recalledCount, setRecalledCount] = useState(0);
  const [sessionXp, setSessionXp] = useState<number | null>(null);
  const [isStarterDeck, setIsStarterDeck] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setSrsMap(loadSrsMap());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const today = getTodayIso();
  const completedIds = useMemo(
    () => Object.keys(state.completedLessons),
    [state.completedLessons]
  );

  const dueIds = useMemo(
    () => getDueLessonIds(completedIds, srsMap, today),
    [completedIds, srsMap, today]
  );
  const masteredCount = useMemo(
    () => getMasteredCount(completedIds, srsMap),
    [completedIds, srsMap]
  );
  const nextScheduled = useMemo(
    () => getNextScheduledDate(completedIds, srsMap, today),
    [completedIds, srsMap, today]
  );

  const starterLessons = useMemo(
    () => getLessonsByTrack(state.activeTrack).slice(0, 5),
    [state.activeTrack]
  );

  const startSession = (ids: string[], starter: boolean) => {
    if (ids.length === 0) return;
    setIsStarterDeck(starter);
    setSessionQueue(ids.slice(0, 10));
    setCurrentIdx(0);
    setRevealed(false);
    setReviewedCount(0);
    setRecalledCount(0);
    setSessionXp(null);
  };

  const activeLesson: Lesson | undefined =
    sessionQueue && sessionQueue[currentIdx]
      ? getLessonById(sessionQueue[currentIdx])
      : undefined;

  const activeCardBox = activeLesson ? srsMap[activeLesson.id]?.box ?? 0 : 0;

  const handleRate = async (rating: SrsRating) => {
    if (!sessionQueue || !activeLesson) return;

    const updatedMap = recordCardRating(srsMap, activeLesson.id, rating, today);
    setSrsMap(updatedMap);
    saveSrsMap(updatedMap);

    const nextReviewed = reviewedCount + 1;
    const nextRecalled = recalledCount + (rating === "again" ? 0 : 1);
    setReviewedCount(nextReviewed);
    setRecalledCount(nextRecalled);
    setRevealed(false);

    if (currentIdx + 1 < sessionQueue.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      const earned = await recordReviewSession(nextReviewed, nextRecalled);
      setSessionXp(earned);
    }
  };

  const doneSession = sessionQueue !== null && sessionXp !== null;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Spaced Repetition · Retention Lab
        </p>
        <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
          Daily Recall Review
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
          Revisit key questions, God&apos;s character truths, and original-language roots at smart
          intervals (1d → 3d → 7d → 21d → 60d). Complete 5+ cards in a session to earn a bonus{" "}
          <strong>Grace Day</strong>!
        </p>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="scholar-card p-4 space-y-0.5">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Due Today
          </div>
          <div className="text-2xl font-bold text-[var(--gold)]">
            {hydrated ? dueIds.length : "—"}
          </div>
        </div>
        <div className="scholar-card p-4 space-y-0.5">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Mastered (21d+)
          </div>
          <div className="text-2xl font-bold text-[var(--emerald)]">
            {hydrated ? masteredCount : "—"}
          </div>
        </div>
        <div className="scholar-card p-4 space-y-0.5">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
            <Flame className="h-3 w-3 text-[var(--terracotta)]" /> Streak
          </div>
          <div className="text-2xl font-bold">{state.streakCount}d</div>
        </div>
        <div className="scholar-card p-4 space-y-0.5">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-[var(--emerald)]" /> Grace Days
          </div>
          <div className="text-2xl font-bold">{state.graceDays}</div>
        </div>
      </div>

      {/* Session View */}
      {doneSession ? (
        <div className="scholar-card p-8 text-center space-y-4">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-[var(--gold-soft)] text-[var(--gold)] flex items-center justify-center">
            <Trophy className="h-7 w-7" />
          </div>
          <h2 className="font-serif-scripture text-3xl font-semibold">Review Session Complete!</h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
            You reviewed <strong>{reviewedCount}</strong> cards ({recalledCount} recalled cleanly)
            and earned <strong className="text-[var(--gold)]">+{sessionXp} XP</strong>
            {reviewedCount >= 5 && " plus +1 Grace Day toward your streak!"}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => setSessionQueue(null)}
              className="btn-outline px-5 py-2.5 text-sm"
            >
              Back to Review Overview
            </button>
            <Link href="/dashboard" className="btn-primary px-5 py-2.5 text-sm">
              View Dashboard
            </Link>
          </div>
        </div>
      ) : sessionQueue && activeLesson ? (
        <div className="scholar-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-[var(--gold)]">
              {isStarterDeck ? "Starter Practice Deck" : "Due Review"} · Card {currentIdx + 1} of{" "}
              {sessionQueue.length}
            </span>
            <span className="text-[var(--ink-muted)]">
              Interval Box {activeCardBox + 1}/5 · {activeLesson.passages.map((p) => p.label).join(", ")}
            </span>
          </div>

          <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
            <div
              className="h-full bg-[var(--gold)] transition-all"
              style={{ width: `${Math.round(((currentIdx + 1) / sessionQueue.length) * 100)}%` }}
            />
          </div>

          <div className="space-y-4 min-h-[190px]">
            <div className="text-xs font-semibold text-[var(--ink-muted)]">
              <RichText text={activeLesson.title} />
            </div>
            <h2 className="font-serif-scripture text-2xl font-semibold leading-snug">
              <RichText text={activeLesson.quiz[0]?.prompt ?? activeLesson.godCharacterRecap.headline} />
            </h2>

            {!revealed ? (
              <div className="pt-4">
                <button
                  onClick={() => setRevealed(true)}
                  className="btn-gold px-6 py-3 text-sm inline-flex items-center gap-2"
                >
                  <Eye className="h-4 w-4" /> Reveal Answer &amp; Character Recap
                </button>
              </div>
            ) : (
              <div className="space-y-4 pt-2 border-t border-[var(--border)]">
                {activeLesson.quiz[0] && (
                  <div className="scholar-surface p-4 space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider font-bold text-[var(--emerald)]">
                      Key Answer
                    </div>
                    <p className="font-semibold text-sm">
                      <RichText
                        text={activeLesson.quiz[0].options[activeLesson.quiz[0].correctIndex]}
                      />
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                      <RichText text={activeLesson.quiz[0].explanation} />
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-[var(--gold)]/40 bg-[var(--gold-soft)]/50 p-4 space-y-1.5">
                  <div className="text-[11px] uppercase tracking-wider font-bold text-[var(--gold)]">
                    God&apos;s Character Anchor
                  </div>
                  <p className="font-semibold text-sm">
                    <RichText text={activeLesson.godCharacterRecap.headline} />
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--ink)]/90">
                    <RichText text={activeLesson.godCharacterRecap.summary} />
                  </p>
                </div>

                {activeLesson.track !== "beginner" && activeLesson.featuredStrongs.length > 0 && (
                  <div className="text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--ink)]">Key Roots: </span>
                    {activeLesson.featuredStrongs.join(" · ")}
                  </div>
                )}

                <div className="pt-2 space-y-2">
                  <p className="text-xs text-[var(--ink-muted)] font-medium">
                    How well did you recall this truth?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <button
                      onClick={() => handleRate("again")}
                      className="px-4 py-3 rounded-xl border border-[var(--terracotta)]/50 bg-red-500/5 hover:bg-red-500/10 text-sm font-semibold transition"
                    >
                      <span className="block">Needs Review</span>
                      <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                        Again tomorrow (1d)
                      </span>
                    </button>
                    <button
                      onClick={() => handleRate("good")}
                      className="px-4 py-3 rounded-xl border border-[var(--gold)] bg-[var(--gold-soft)]/70 hover:bg-[var(--gold-soft)] text-sm font-semibold transition"
                    >
                      <span className="block">Good</span>
                      <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                        Next in {getNextIntervalDays(activeCardBox + 1)}d
                      </span>
                    </button>
                    <button
                      onClick={() => handleRate("easy")}
                      className="px-4 py-3 rounded-xl border border-[var(--emerald)]/60 bg-[var(--emerald-soft)] hover:opacity-90 text-sm font-semibold transition"
                    >
                      <span className="block">Easy</span>
                      <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                        Jump to {getNextIntervalDays(activeCardBox + 2)}d
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="scholar-card p-6 sm:p-8 space-y-5">
          {completedIds.length === 0 ? (
            <>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                <Sparkles className="h-3.5 w-3.5" /> Starter Practice Deck
              </div>
              <h2 className="font-serif-scripture text-2xl font-semibold">
                Try Spaced Repetition Right Away
              </h2>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                You haven&apos;t completed any lessons yet—as you finish lessons, they automatically
                enter your daily review queue. Want to preview how recall cards work right now?
                Practice the opening 5 lessons of your active track for +75 XP and a Grace Day!
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => startSession(starterLessons.map((l) => l.id), true)}
                  className="btn-gold px-5 py-2.5 text-sm inline-flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" /> Start 5-Card Preview (+75 XP)
                </button>
                <Link
                  href={`/tracks/${state.activeTrack}`}
                  className="btn-outline px-5 py-2.5 text-sm inline-flex items-center gap-1.5"
                >
                  Go to Your Track <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </>
          ) : dueIds.length > 0 ? (
            <>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                <RotateCcw className="h-3.5 w-3.5" /> {dueIds.length} Cards Ready
              </div>
              <h2 className="font-serif-scripture text-2xl font-semibold">
                Ready for Today&apos;s Recall Session?
              </h2>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Review up to {Math.min(10, dueIds.length)} completed lessons right now. Each card
                earns <strong>+15 XP</strong> (up to +150 XP per session) and keeps your streak warm.
              </p>
              <button
                onClick={() => startSession(dueIds, false)}
                className="btn-gold px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Start Review Session ({Math.min(10, dueIds.length)} cards) <ArrowRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="text-center py-4 space-y-3">
              <CheckCircle2 className="h-10 w-10 text-[var(--emerald)] mx-auto" />
              <h2 className="font-serif-scripture text-2xl font-semibold">
                You&apos;re All Caught Up for Today!
              </h2>
              <p className="text-sm text-[var(--ink-muted)] flex items-center justify-center gap-1.5">
                <CalendarClock className="h-4 w-4" />
                {nextScheduled
                  ? `Next scheduled review: ${nextScheduled}`
                  : "Complete more lessons to grow your review deck."}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => startSession(completedIds, false)}
                  className="btn-outline px-4 py-2 text-xs"
                >
                  Practice Completed Lessons Anyway
                </button>
                <Link href={`/tracks/${state.activeTrack}`} className="btn-primary px-4 py-2 text-xs">
                  Continue Learning
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
