"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  Languages,
  Search,
  Sparkles,
} from "lucide-react";
import { ARCHIVED_LESSONS, getTrackMeta } from "@/data/tracks";
import { useProgress } from "@/components/Providers";
import { PdfDownloadButton } from "@/components/PdfDownloadButton";
import { RichText } from "@/components/RichText";
import type { TrackId } from "@/lib/gamification";

type TrackFilter = "all" | TrackId;
type StatusFilter = "all" | "remaining" | "done";

export default function ArchivePage() {
  const { state } = useProgress();
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");

  const trackCounts = useMemo(() => {
    const counts: Record<TrackFilter, number> = {
      all: ARCHIVED_LESSONS.length,
      beginner: 0,
      intermediate: 0,
      advanced: 0,
      scholar: 0,
      "word-study": 0,
    };
    for (const l of ARCHIVED_LESSONS) {
      counts[l.track]++;
    }
    return counts;
  }, []);

  const doneCount = useMemo(
    () => ARCHIVED_LESSONS.filter((l) => Boolean(state.completedLessons[l.id])).length,
    [state.completedLessons]
  );

  const totalBonusXp = useMemo(
    () => ARCHIVED_LESSONS.reduce((sum, l) => sum + l.xpReward, 0),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVED_LESSONS.filter((l) => {
      if (trackFilter !== "all" && l.track !== trackFilter) return false;
      const done = Boolean(state.completedLessons[l.id]);
      if (statusFilter === "remaining" && done) return false;
      if (statusFilter === "done" && !done) return false;
      if (q) {
        const hay = [
          l.title,
          l.subtitle,
          l.unit,
          l.passages.map((p) => p.label).join(" "),
          l.archiveReason ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [trackFilter, statusFilter, query, state.completedLessons]);

  const pct =
    ARCHIVED_LESSONS.length > 0 ? Math.round((doneCount / ARCHIVED_LESSONS.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="scholar-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
            <Archive className="h-3.5 w-3.5" /> Lesson Archive · Full XP Enabled
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" /> Up to +{totalBonusXp.toLocaleString()} Bonus XP
            </span>
            <PdfDownloadButton
              href="/api/pdf/track/archive"
              label="Download All Archive (PDF)"
              loadingLabel="Building Archive PDF..."
              fallbackFilename="BereanQuest-Archive-Lessons.pdf"
              className="btn-gold px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
            />
          </div>
        </div>
        <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
          Archived &amp; Alternate-Angle Lessons
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-3xl">
          When we reorganized every track into a clean chronological journey from{" "}
          <strong>Genesis 1:1 through Revelation 22:21</strong> and added our deeper Genesis 1–11
          Scholar openings, earlier versions and alternate-angle lessons were preserved right here
          so nothing is ever lost. Every lesson below opens with full BSB Scripture, Hebrew/Greek
          interlinear roots, quizzes, and awards <strong>full XP, streaks, and badges</strong>{" "}
          toward Level 100!
        </p>

        <div className="pt-2">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span>
              {doneCount} of {ARCHIVED_LESSONS.length} archived lessons completed
            </span>
            <span>{pct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--surface)] overflow-hidden">
            <div
              className="h-full rounded-full transition-all bg-[var(--gold)]"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["all", `All (${trackCounts.all})`],
              ["scholar", `Scholar (${trackCounts.scholar})`],
              ["word-study", `Word Study (${trackCounts["word-study"]})`],
              ["advanced", `Advanced (${trackCounts.advanced})`],
              ["intermediate", `Intermediate (${trackCounts.intermediate})`],
              ["beginner", `Beginner (${trackCounts.beginner})`],
            ] as const
          )
            .filter(([id]) => id === "all" || trackCounts[id] > 0)
            .map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTrackFilter(id)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition"
                style={
                  trackFilter === id
                    ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                    : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                }
              >
                {label}
              </button>
            ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1">
            {(
              [
                ["all", "All"],
                ["remaining", "Remaining"],
                ["done", "Done"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setStatusFilter(id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition"
                style={
                  statusFilter === id
                    ? { backgroundColor: "var(--surface)", borderColor: "var(--gold)" }
                    : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                }
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search archive..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs w-48 focus:outline-none focus:border-[var(--gold)]"
            />
          </div>
        </div>
      </div>

      {/* Lesson List */}
      {filtered.length === 0 ? (
        <div className="scholar-surface p-10 text-center space-y-2">
          <p className="text-sm text-[var(--ink-muted)]">
            No archived lessons match your current filter.
          </p>
          <button
            onClick={() => {
              setTrackFilter("all");
              setStatusFilter("all");
              setQuery("");
            }}
            className="text-xs font-semibold text-[var(--gold)] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lesson) => {
            const completed = state.completedLessons[lesson.id];
            const trackMeta = getTrackMeta(lesson.track);
            return (
              <Link
                key={lesson.id}
                href={`/lessons/${lesson.slug}`}
                className="scholar-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--gold)] transition group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className="h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5"
                    style={
                      completed
                        ? { backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }
                        : { backgroundColor: "var(--surface)", color: "var(--ink)" }
                    }
                  >
                    {completed ? <CheckCircle2 className="h-4 w-4" /> : lesson.order}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: trackMeta?.color ?? "#B68A35" }}
                      >
                        {trackMeta?.name ?? lesson.track}
                      </span>
                      <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                        {lesson.passages.map((p) => p.label).join(" · ")}
                      </span>
                    </div>
                    <h2 className="font-serif-scripture text-lg sm:text-xl font-semibold group-hover:text-[var(--gold)] transition">
                      <RichText text={lesson.title} />
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                      <RichText text={lesson.subtitle} />
                    </p>
                    {lesson.archiveReason && (
                      <p className="text-[11px] text-[var(--gold)]/90 italic pt-0.5">
                        {lesson.archiveReason}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--ink-muted)] pt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Languages className="h-3 w-3" /> {lesson.featuredStrongs.length} roots
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--gold)]">
                        <Heart className="h-3 w-3" /> {lesson.godCharacterRecap.attributes[0]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 pl-12 sm:pl-0">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                    {completed
                      ? `✓ ${completed.quizScore}/${completed.quizTotal}`
                      : `+${lesson.xpReward} XP`}
                  </span>
                  <span className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] inline-flex items-center gap-1">
                    {completed ? "Review" : "Begin"} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
