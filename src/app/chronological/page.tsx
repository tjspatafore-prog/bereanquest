"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, Crown, Sparkles, Users } from "lucide-react";
import { CHRONOLOGICAL_ERAS } from "@/data/chronological";
import { useProgress } from "@/components/Providers";

export default function ChronologicalPage() {
  const { state, toggleEraComplete } = useProgress();
  const [selectedId, setSelectedId] = useState(CHRONOLOGICAL_ERAS[0].id);

  const era =
    CHRONOLOGICAL_ERAS.find((e) => e.id === selectedId) ?? CHRONOLOGICAL_ERAS[0];
  const isDone = state.completedEras.includes(era.id);
  const totalDone = state.completedEras.length;
  const pct = Math.round((totalDone / CHRONOLOGICAL_ERAS.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
            Redemptive History in Order
          </p>
          <h1 className="font-serif-scripture text-4xl font-semibold">
            Chronological Timeline
          </h1>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            The Bible isn&apos;t printed in chronological order—so it&apos;s easy to miss that
            Isaiah, Hosea, and Micah prophesied together, or that Paul wrote letters mid-journey
            during Acts. Explore all 12 eras in historical sequence.
          </p>
        </div>
        <div className="scholar-card px-5 py-3 shrink-0 min-w-[200px]">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span>Timeline Progress</span>
            <span>
              {totalDone}/{CHRONOLOGICAL_ERAS.length} eras
            </span>
          </div>
          <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--gold)] transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Era Rail */}
        <div className="lg:col-span-5 space-y-2">
          {CHRONOLOGICAL_ERAS.map((item) => {
            const active = item.id === era.id;
            const done = state.completedEras.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className="w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between gap-3"
                style={
                  active
                    ? {
                        backgroundColor: "var(--card)",
                        borderColor: "var(--gold)",
                        borderWidth: 2,
                      }
                    : {
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                      }
                }
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="h-8 w-8 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                    style={
                      done
                        ? { backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }
                        : active
                        ? { backgroundColor: "var(--gold-soft)", color: "var(--gold)" }
                        : { backgroundColor: "var(--card)", color: "var(--ink-muted)" }
                    }
                  >
                    {done ? <CheckCircle2 className="h-4 w-4" /> : item.order}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">{item.title}</div>
                    <div className="text-[11px] text-[var(--ink-muted)] truncate">
                      {item.dateRange}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[var(--gold)] shrink-0">
                  +{item.xpReward}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Era Detail */}
        <div className="lg:col-span-7 scholar-card p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--gold)]">
                <Clock className="h-3.5 w-3.5" />
                Era {era.order} · {era.dateRange}
              </div>
              <h2 className="font-serif-scripture text-3xl font-semibold mt-1">{era.title}</h2>
            </div>
            {isDone ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
                <CheckCircle2 className="h-4 w-4" /> Completed
              </span>
            ) : (
              <button
                onClick={() => toggleEraComplete(era.id, era.xpReward)}
                className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" /> Mark Era Studied (+{era.xpReward} XP)
              </button>
            )}
          </div>

          <p className="text-[var(--ink-muted)] leading-relaxed">{era.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="scholar-surface p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                <Crown className="h-3.5 w-3.5" /> World Empires & Backdrop
              </div>
              <p className="text-sm font-medium">{era.empireContext}</p>
            </div>
            <div className="scholar-surface p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                <Users className="h-3.5 w-3.5" /> Who Lived & Overlapped
              </div>
              <div className="flex flex-wrap gap-1.5">
                {era.keyFigures.map((fig) => (
                  <span
                    key={fig}
                    className="text-xs px-2 py-0.5 rounded-md bg-[var(--card)] border border-[var(--border)]"
                  >
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-[var(--gold)]/40 bg-[var(--gold-soft)]/50 text-sm leading-relaxed">
            <strong className="text-[var(--ink)]">Timeline Sync Tip:</strong> {era.overlappingNote}
          </div>

          {era.books.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                Books Positioned in This Era
              </h3>
              <div className="flex flex-wrap gap-2">
                {era.books.map((code) => (
                  <Link
                    key={code}
                    href={`/bible/${code}/1`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--gold)] transition"
                  >
                    {code} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Essential Readings (BSB)
            </h3>
            {era.readings.map((r, i) => (
              <Link
                key={i}
                href={`/bible/${r.bookCode}/${r.chapter}`}
                className="scholar-surface p-3.5 flex items-center justify-between gap-3 hover:border-[var(--gold)] transition"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[var(--gold)] shrink-0" />
                    <span className="truncate">{r.label}</span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5 pl-6">{r.note}</p>
                </div>
                <span className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] shrink-0">
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
