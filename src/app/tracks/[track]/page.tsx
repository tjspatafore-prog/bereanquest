"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  Languages,
  Sparkles,
} from "lucide-react";
import { getLessonsByTrack, getTrackMeta, type Lesson } from "@/data/tracks";
import {
  WORD_STUDY_TOPICS,
  getWordStudyTopics,
  type WordStudyTopicId,
} from "@/data/word-study-topics";
import { useProgress } from "@/components/Providers";
import { PdfDownloadButton } from "@/components/PdfDownloadButton";
import { RichText } from "@/components/RichText";
import type { TrackId } from "@/lib/gamification";

export default function TrackDetailPage() {
  const params = useParams<{ track: string }>();
  const track = getTrackMeta(params.track);
  const { state, setActiveTrack } = useProgress();
  const [filter, setFilter] = useState<"all" | "remaining" | "done">("all");
  const [wsTopic, setWsTopic] = useState<WordStudyTopicId | "all">("all");

  const lessons = useMemo(
    () => (track ? getLessonsByTrack(track.id as TrackId) : []),
    [track]
  );

  const groupedUnits = useMemo(() => {
    const map = new Map<string, Lesson[]>();
    for (const l of lessons) {
      const done = Boolean(state.completedLessons[l.id]);
      if (filter === "remaining" && done) continue;
      if (filter === "done" && !done) continue;
      if (
        track?.id === "word-study" &&
        wsTopic !== "all" &&
        !getWordStudyTopics(l.id).includes(wsTopic)
      ) {
        continue;
      }
      const list = map.get(l.unit) ?? [];
      list.push(l);
      map.set(l.unit, list);
    }
    return Array.from(map.entries());
  }, [lessons, filter, wsTopic, track?.id, state.completedLessons]);

  if (!track) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center space-y-3">
        <h1 className="font-serif-scripture text-3xl font-semibold">Track not found</h1>
        <Link href="/tracks" className="btn-primary px-5 py-2.5 text-sm inline-block">
          Back to Tracks
        </Link>
      </div>
    );
  }

  const doneCount = lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
  const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;
  const isActive = state.activeTrack === track.id;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
      <Link
        href="/tracks"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All Difficulty Tracks
      </Link>

      <div className="scholar-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: track.color }}
            >
              {track.name} Track
            </span>
            <span className="text-xs text-[var(--ink-muted)]">
              {track.pacing} · {lessons.length}/{track.targetLessonCount} roadmap target
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PdfDownloadButton
              href={`/api/pdf/track/${track.id}`}
              label="Download All (PDF)"
              loadingLabel={`Building ${lessons.length} lessons...`}
              fallbackFilename={`BereanQuest-${track.name}-Track.pdf`}
              className="btn-gold px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
            />
            {!isActive ? (
              <button
                onClick={() => setActiveTrack(track.id)}
                className="btn-outline px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" /> Set as Active Track
              </button>
            ) : (
              <span className="text-xs font-semibold text-[var(--gold)]">★ Your Active Track</span>
            )}
          </div>
        </div>
        <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">{track.tagline}</h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">{track.description}</p>
        <div className="pt-2">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span>
              {doneCount} of {lessons.length} lessons complete
            </span>
            <span>{pct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--surface)] overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, backgroundColor: track.color }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {(
              [
                ["all", `All (${lessons.length})`],
                ["remaining", `Remaining (${lessons.length - doneCount})`],
                ["done", `Completed (${doneCount})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer"
                style={
                  filter === id
                    ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                    : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                }
              >
                {label}
              </button>
            ))}
          </div>
          {track.id === "word-study" && wsTopic !== "all" && (
            <button
              type="button"
              onClick={() => setWsTopic("all")}
              className="text-xs font-semibold text-[var(--gold)] hover:underline cursor-pointer"
            >
              Clear topic filter
            </button>
          )}
        </div>

        {/* Word Study Topic Chips (282 tagged roots) */}
        {track.id === "word-study" && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setWsTopic("all")}
              className="px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer"
              style={
                wsTopic === "all"
                  ? { backgroundColor: "var(--primary)", borderColor: "var(--primary)", color: "var(--primary-fg)" }
                  : { backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--ink-muted)" }
              }
            >
              All Topics ({lessons.length})
            </button>
            {WORD_STUDY_TOPICS.map((topic) => {
              const count = lessons.filter((l) => getWordStudyTopics(l.id).includes(topic.id)).length;
              const selected = wsTopic === topic.id;
              return (
                <button
                  type="button"
                  key={topic.id}
                  onClick={() => setWsTopic(selected ? "all" : topic.id)}
                  title={topic.description}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer"
                  style={
                    selected
                      ? { backgroundColor: topic.color, borderColor: topic.color, color: "#fff" }
                      : { backgroundColor: "var(--card)", borderColor: "var(--border)", color: "var(--ink)" }
                  }
                >
                  {topic.label} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Grouped Story Units */}
      <div className="space-y-8">
        {groupedUnits.length === 0 ? (
          <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
            No lessons match this filter yet!
          </div>
        ) : (
          groupedUnits.map(([unitTitle, unitLessons]) => {
            const fullUnitLessons = lessons.filter((l) => l.unit === unitTitle);
            const fullUnitDone = fullUnitLessons.filter((l) =>
              Boolean(state.completedLessons[l.id])
            ).length;
            return (
              <section key={unitTitle} className="space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                  <h2 className="font-serif-scripture text-2xl font-semibold">{unitTitle}</h2>
                  <span className="text-xs font-semibold text-[var(--ink-muted)]">
                    {fullUnitDone}/{fullUnitLessons.length} done
                  </span>
                </div>
                <div className="space-y-3">
                  {unitLessons.map((lesson) => {
                    const completed = state.completedLessons[lesson.id];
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
                              <h3 className="font-serif-scripture text-lg sm:text-xl font-semibold group-hover:text-[var(--gold)] transition">
                                <RichText text={lesson.title} />
                              </h3>
                              {lesson.arcPart && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                                  {lesson.arcPart}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                              <RichText text={lesson.subtitle} />
                            </p>
                            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--ink-muted)] pt-0.5">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
                              </span>
                              {track.id !== "beginner" && lesson.featuredStrongs.length > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <Languages className="h-3 w-3" /> {lesson.featuredStrongs.length} roots
                                </span>
                              )}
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
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
