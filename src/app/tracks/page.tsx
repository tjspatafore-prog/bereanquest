"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { getLessonsByTrack, TRACKS } from "@/data/tracks";
import { useProgress } from "@/components/Providers";

export default function TracksPage() {
  const { state, setActiveTrack } = useProgress();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Structured Curriculum
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">Difficulty Study Tracks</h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Every student starts in a different place. Choose a track matched to your pacing—whether
          you want the landmark chapters of the Bible clearly laid out, or deep Hebrew & Greek
          word-by-word exegesis. Switch tracks anytime without losing XP.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {TRACKS.map((track) => {
          const lessons = getLessonsByTrack(track.id);
          const doneCount = lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;
          const pct = Math.round((doneCount / lessons.length) * 100);
          const isActive = state.activeTrack === track.id;

          return (
            <div
              key={track.id}
              className="scholar-card p-6 flex flex-col justify-between gap-5"
              style={isActive ? { borderColor: track.color, borderWidth: 2 } : undefined}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: track.color }}
                      >
                        {track.badge}
                      </span>
                      {isActive && (
                        <span className="text-[11px] font-semibold text-[var(--gold)]">
                          ★ Active Track
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif-scripture text-3xl font-semibold mt-2">
                      {track.name} Track
                    </h2>
                    <p className="text-sm font-medium text-[var(--ink-muted)]">{track.tagline}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--surface)] shrink-0">
                    {track.xpPerLessonRange}
                  </span>
                </div>

                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {track.description}
                </p>

                <div className="scholar-surface p-3 text-xs text-[var(--ink-muted)]">
                  <strong className="text-[var(--ink)]">Best for:</strong> {track.idealFor}
                </div>

                {/* Mini Lesson Preview */}
                <div className="space-y-1.5">
                  {lessons.map((l) => {
                    const done = Boolean(state.completedLessons[l.id]);
                    return (
                      <Link
                        key={l.id}
                        href={`/lessons/${l.slug}`}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-[var(--surface)] transition text-sm"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-[var(--emerald)] shrink-0" />
                          ) : (
                            <span className="h-4 w-4 rounded-full border border-[var(--border)] shrink-0 text-[10px] flex items-center justify-center text-[var(--ink-muted)]">
                              {l.order}
                            </span>
                          )}
                          <span className="truncate font-medium">{l.title}</span>
                        </span>
                        <span className="shrink-0 text-[11px] text-[var(--ink-muted)] inline-flex items-center gap-2">
                          <span className="hidden sm:inline-flex items-center gap-0.5">
                            <Clock className="h-3 w-3" /> {l.estimatedMinutes}m
                          </span>
                          <span className="font-semibold text-[var(--gold)]">+{l.xpReward}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">
                      Progress: {doneCount}/{lessons.length} lessons
                    </span>
                    <span className="font-semibold">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: track.color }}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={`/tracks/${track.id}`}
                    className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5 flex-1 justify-center"
                  >
                    Open {track.name} Roadmap <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {!isActive && (
                    <button
                      onClick={() => setActiveTrack(track.id)}
                      className="btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Set Active
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
