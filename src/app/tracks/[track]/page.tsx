"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Languages, MapPin, Sparkles } from "lucide-react";
import { getLessonsByTrack, getTrackMeta } from "@/data/tracks";
import { useProgress } from "@/components/Providers";
import type { TrackId } from "@/lib/gamification";

export default function TrackDetailPage() {
  const params = useParams<{ track: string }>();
  const track = getTrackMeta(params.track);
  const { state, setActiveTrack } = useProgress();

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

  const lessons = getLessonsByTrack(track.id as TrackId);
  const doneCount = lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
  const pct = Math.round((doneCount / lessons.length) * 100);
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
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: track.color }}
            >
              {track.name} Track
            </span>
            <span className="text-xs text-[var(--ink-muted)]">{track.pacing}</span>
          </div>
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

      {/* Lesson Roadmap */}
      <div className="space-y-4">
        {lessons.map((lesson) => {
          const completed = state.completedLessons[lesson.id];
          return (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.slug}`}
              className="scholar-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--gold)] transition group"
            >
              <div className="flex items-start gap-4">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                  style={
                    completed
                      ? { backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }
                      : { backgroundColor: "var(--surface)", color: "var(--ink)" }
                  }
                >
                  {completed ? <CheckCircle2 className="h-5 w-5" /> : lesson.order}
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif-scripture text-xl font-semibold group-hover:text-[var(--gold)] transition">
                    {lesson.title}
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)]">{lesson.subtitle}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {lesson.estimatedMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {lesson.historicalContext.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Languages className="h-3.5 w-3.5" /> {lesson.featuredStrongs.length} word roots
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pl-14 sm:pl-0">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                  {completed ? `✓ ${completed.quizScore}/${completed.quizTotal}` : `+${lesson.xpReward} XP`}
                </span>
                <span className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] inline-flex items-center gap-1">
                  {completed ? "Review" : "Begin Lesson"} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
