"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Lock, Sparkles, X } from "lucide-react";
import { useProgress } from "@/components/Providers";
import { LESSONS } from "@/data/tracks";
import { computeCodexProgress, getLessonCodexCardIds, type GodCodexCard } from "@/data/god-codex";

const CATEGORIES = ["All", "Heart", "Power", "Covenant", "Presence"] as const;

export default function GodCodexPage() {
  const { state } = useProgress();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [selectedCard, setSelectedCard] = useState<GodCodexCard | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cardParam = params.get("card");
    if (!cardParam) return;
    const found = computeCodexProgress(LESSONS, []).cards.find(
      (e) => e.card.id === cardParam
    )?.card;
    if (!found) return;
    const id = window.requestAnimationFrame(() => setSelectedCard(found));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const completedIds = useMemo(
    () => Object.keys(state.completedLessons),
    [state.completedLessons]
  );

  const codex = useMemo(
    () => computeCodexProgress(LESSONS, completedIds),
    [completedIds]
  );

  const filtered = useMemo(() => {
    return codex.cards.filter((entry) => {
      if (category !== "All" && entry.card.category !== category) return false;
      if (statusFilter === "unlocked" && !entry.unlocked) return false;
      if (statusFilter === "locked" && entry.unlocked) return false;
      return true;
    });
  }, [codex.cards, category, statusFilter]);

  const selectedEntry = selectedCard
    ? codex.cards.find((e) => e.card.id === selectedCard.id) ?? null
    : null;

  const sampleLessonsForCard = useMemo(() => {
    if (!selectedCard) return [];
    const matching = LESSONS.filter(
      (l) => !l.archived && getLessonCodexCardIds(l).includes(selectedCard.id)
    );
    const activeTrackFirst = [
      ...matching.filter((l) => l.track === state.activeTrack),
      ...matching.filter((l) => l.track !== state.activeTrack),
    ];
    return activeTrackFirst.slice(0, 6);
  }, [selectedCard, state.activeTrack]);

  const pct = Math.round((codex.unlockedCount / Math.max(codex.totalCount, 1)) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="scholar-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" /> Who God Is · Character Codex
            </div>
            <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
              What Is God Actually Like?
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Every lesson across all five tracks unlocks a card in your collection—watching this wall fill up reveals God&apos;s heart, promises, and presence across the whole Bible.
            </p>
          </div>
          <div className="text-left md:text-right shrink-0">
            <div className="font-serif-scripture text-3xl font-bold text-[var(--gold)]">
              {codex.unlockedCount} / {codex.totalCount}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">Attributes Discovered</div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="h-3 w-full rounded-full bg-[var(--surface)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--gold)] transition-all duration-500"
              style={{ width: `${Math.max(codex.unlockedCount > 0 ? 4 : 0, pct)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[var(--ink-muted)]">
            <span>{pct}% of collection unlocked</span>
            <span>Finish any lesson to unlock more cards</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCategory(c)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer"
              style={
                category === c
                  ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                  : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
              }
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5">
          {(
            [
              ["all", "All"],
              ["unlocked", `Unlocked (${codex.unlockedCount})`],
              ["locked", `To Discover (${codex.totalCount - codex.unlockedCount})`],
            ] as const
          ).map(([id, label]) => (
            <button
              type="button"
              key={id}
              onClick={() => setStatusFilter(id)}
              className="px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer"
              style={
                statusFilter === id
                  ? { backgroundColor: "var(--surface)", borderColor: "var(--primary)" }
                  : { backgroundColor: "var(--card)", borderColor: "var(--border)", color: "var(--ink-muted)" }
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(({ card, unlocked, unlockedFromLessonIds, totalLessonCount }) => (
          <button
            type="button"
            key={card.id}
            onClick={() => setSelectedCard(card)}
            className={`text-left rounded-2xl border p-5 transition flex flex-col justify-between gap-4 cursor-pointer ${
              unlocked
                ? "scholar-card border-[var(--gold)]/60 hover:border-[var(--gold)] shadow-sm"
                : "scholar-surface opacity-85 hover:opacity-100 hover:border-[var(--gold)]/50"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: unlocked ? card.accentColor : "#6b7280" }}
                >
                  {card.category}
                </span>
                {unlocked ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--emerald)]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Discovered
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)]">
                    <Lock className="h-3 w-3" /> Locked
                  </span>
                )}
              </div>
              <h2 className="font-serif-scripture text-2xl font-semibold leading-tight">
                {card.name}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                {card.subtitle}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border)] text-xs">
              <span className="font-semibold text-[var(--gold)]">{card.anchorRef.label}</span>
              <span className="text-[var(--ink-muted)]">
                {unlocked
                  ? `Seen in ${unlockedFromLessonIds.length} ${unlockedFromLessonIds.length === 1 ? "quest" : "quests"}`
                  : `${totalLessonCount} lessons unlock this`}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Selected Card Detail Modal */}
      {selectedCard && selectedEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="scholar-card w-full max-w-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-6 py-5 text-white flex items-start justify-between gap-3"
              style={{ backgroundColor: selectedCard.accentColor }}
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-85">
                  {selectedCard.category} · {selectedEntry.unlocked ? "Unlocked" : "Waiting to Be Discovered"}
                </div>
                <h2 className="font-serif-scripture text-3xl font-semibold mt-1">
                  {selectedCard.name}
                </h2>
                <p className="text-sm opacity-90 mt-0.5">{selectedCard.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close card"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                  What This Means for You
                </p>
                <p className="text-sm sm:text-base leading-relaxed">
                  {selectedCard.whatItMeansForYou}
                </p>
              </div>

              <Link
                href={`/bible/${selectedCard.anchorRef.bookCode}/${selectedCard.anchorRef.chapter}`}
                className="scholar-surface p-4 flex items-center justify-between gap-3 hover:border-[var(--gold)] transition"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[var(--ink-muted)] font-bold">
                    Anchor Scripture
                  </div>
                  <div className="font-serif-scripture text-lg font-semibold">
                    {selectedCard.anchorRef.label} (BSB)
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--gold)] shrink-0" />
              </Link>

              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                  {selectedEntry.unlocked
                    ? "Lessons Showing This Side of God"
                    : "Start Any Lesson Below to Unlock This Card"}
                </p>
                <div className="space-y-2">
                  {sampleLessonsForCard.map((l) => {
                    const done = Boolean(state.completedLessons[l.id]);
                    return (
                      <Link
                        key={l.id}
                        href={`/lessons/${l.slug}`}
                        onClick={() => setSelectedCard(null)}
                        className="scholar-card px-4 py-3 flex items-center justify-between gap-3 hover:border-[var(--gold)] transition"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{l.title}</div>
                          <div className="text-[11px] text-[var(--ink-muted)] capitalize">
                            {l.track} · {l.passages[0]?.label}
                          </div>
                        </div>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--emerald)] shrink-0" />
                        ) : (
                          <BookOpen className="h-4 w-4 text-[var(--gold)] shrink-0" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
