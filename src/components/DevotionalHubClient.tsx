"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Heart,
  RefreshCw,
  Shield,
  Sparkles,
  Sun,
} from "lucide-react";
import { useProgress, useTheme } from "./Providers";
import { AudioListenButton } from "./AudioListenButton";
import type { MorningDevotional } from "@/data/devotionals";
import type { MoodRefugeItem } from "@/data/mood-refuge";
import { getCodexCardById } from "@/data/god-codex";
import { getPhanerosisEmbedUrl, type PhanerosisDailySummary } from "@/lib/phanerosis";
import { getTodayIso } from "@/lib/utils";

export interface ResolvedDevotional extends MorningDevotional {
  verseText: string;
}

export interface ResolvedMoodCard {
  id: string;
  headline: string;
  anchorRef: { label: string; bookCode: string; chapter: number; startVerse: number; endVerse: number };
  verseText: string;
  godsHeartTruth: string;
  honestPrayer: string;
  groundingStep: string;
  relatedLessonSlug: string;
  godAttributeId: string;
}

export interface ResolvedMoodItem extends Omit<MoodRefugeItem, "cards"> {
  cards: ResolvedMoodCard[];
}

export function DevotionalHubClient({
  devotionals,
  todayIndex,
  moods,
  phanerosisDaily,
  initialMood,
  initialMode,
}: {
  devotionals: ResolvedDevotional[];
  todayIndex: number;
  moods: ResolvedMoodItem[];
  phanerosisDaily: PhanerosisDailySummary;
  initialMood?: string;
  initialMode?: "spark" | "phanerosis";
}) {
  const { state, completeDevotional, recordMoodCheckIn } = useProgress();
  const { theme } = useTheme();

  const [userModeOverride, setUserModeOverride] = useState<"spark" | "phanerosis" | null>(
    initialMode ?? null
  );
  const mode: "spark" | "phanerosis" =
    userModeOverride ??
    (!initialMood && (state.activeTrack === "scholar" || state.activeTrack === "advanced")
      ? "phanerosis"
      : "spark");
  const setMode = (next: "spark" | "phanerosis") => setUserModeOverride(next);
  const [devoIdx, setDevoIdx] = useState(todayIndex);
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(initialMood ?? null);
  const [moodCardIndices, setMoodCardIndices] = useState<Record<string, number>>({});
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Smooth scroll to Mood Refuge if linked via ?mood=
  useEffect(() => {
    if (initialMood) {
      const el = document.getElementById("mood-refuge");
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, [initialMood]);

  const currentDevo = devotionals[devoIdx] ?? devotionals[0];
  const todayIso = getTodayIso();
  const prayedToday = state.completedDevotionals.some((k) => k.startsWith(`${todayIso}:`));
  const codexCard = getCodexCardById(currentDevo.godAttributeId);

  const selectedMood = moods.find((m) => m.id === selectedMoodId) ?? null;
  const activeCardIdx = selectedMood
    ? (moodCardIndices[selectedMood.id] ?? 0) % selectedMood.cards.length
    : 0;
  const activeMoodCard = selectedMood ? selectedMood.cards[activeCardIdx] : null;
  const moodCodexCard = activeMoodCard ? getCodexCardById(activeMoodCard.godAttributeId) : null;

  const handleSelectMood = async (moodId: string) => {
    setSelectedMoodId(moodId);
    await recordMoodCheckIn(moodId);
  };

  const handleCycleMoodCard = () => {
    if (!selectedMood) return;
    setMoodCardIndices((prev) => ({
      ...prev,
      [selectedMood.id]: ((prev[selectedMood.id] ?? 0) + 1) % selectedMood.cards.length,
    }));
  };

  const embedUrl = getPhanerosisEmbedUrl({
    view: "daily",
    revelationId: phanerosisDaily.revelation.id,
    theme,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            <Sun className="h-3.5 w-3.5" /> Start Your Day With God
          </div>
          <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
            Daily Devotional Hub
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-xl">
            Two minutes of truth before the day hits—or a deep original-language unveiling when you want to linger longer.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 self-start">
          <button
            type="button"
            onClick={() => setMode("spark")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer inline-flex items-center gap-1.5 ${
              mode === "spark"
                ? "bg-[var(--card)] text-[var(--ink)] shadow-sm border border-[var(--border)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Sun className="h-3.5 w-3.5 text-[var(--gold)]" />
            <span>Morning Spark</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("phanerosis")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer inline-flex items-center gap-1.5 ${
              mode === "phanerosis"
                ? "bg-[var(--card)] text-[var(--ink)] shadow-sm border border-[var(--border)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
            <span>Phanerosis Deep</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Morning Spark (Youth & Daily Standard) */}
      {mode === "spark" && (
        <section className="scholar-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                Day {currentDevo.dayNumber} of {devotionals.length}
              </span>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {currentDevo.theme}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setDevoIdx((i) => (i - 1 + devotionals.length) % devotionals.length)
                }
                className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center hover:border-[var(--gold)] cursor-pointer"
                aria-label="Previous day"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setDevoIdx(todayIndex)}
                className="px-3 h-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold hover:border-[var(--gold)] cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setDevoIdx((i) => (i + 1) % devotionals.length)}
                className="h-8 w-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center hover:border-[var(--gold)] cursor-pointer"
                aria-label="Next day"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold">
              {currentDevo.title}
            </h2>
            <AudioListenButton
              ttsUrl={`/api/tts?devotional=${encodeURIComponent(currentDevo.id)}`}
              fallbackText={`${currentDevo.title}. ${currentDevo.anchorRef.label}. ${currentDevo.verseText} ${currentDevo.heartMessage} Let's pray: ${currentDevo.guidedPrayer}`}
              label="Listen to Today's Spark"
              autoHighlight={state.learningStyle === "listen"}
            />
          </div>

          {/* Anchor Verse */}
          <blockquote className="rounded-xl border-l-4 border-[var(--gold)] bg-[var(--gold-soft)]/45 p-5 space-y-2">
            <p className="font-serif-scripture text-lg sm:text-xl leading-relaxed text-[var(--ink)]">
              &ldquo;{currentDevo.verseText}&rdquo;
            </p>
            <footer className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--gold)]">
              <span>{currentDevo.anchorRef.label} (BSB)</span>
              <Link
                href={`/bible/${currentDevo.anchorRef.bookCode}/${currentDevo.anchorRef.chapter}`}
                className="hover:underline inline-flex items-center gap-1"
              >
                Read full chapter <ArrowRight className="h-3 w-3" />
              </Link>
            </footer>
          </blockquote>

          {/* Heart Message */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
              God&apos;s Heart for Today
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink)]/90">
              {currentDevo.heartMessage}
            </p>
          </div>

          {/* Guided 1-Sentence Prayer */}
          <div className="rounded-xl border border-[var(--emerald)]/35 bg-[var(--emerald-soft)]/50 p-5 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--emerald)]">
              A 1-Sentence Prayer (If You&apos;re Not Sure What to Say)
            </p>
            <p className="font-serif-scripture text-base sm:text-lg italic leading-relaxed">
              &ldquo;{currentDevo.guidedPrayer}&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => completeDevotional(currentDevo.id)}
                className="btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {prayedToday ? "Prayed Today · Amen" : "I Prayed This · Amen (+25 XP)"}
                </span>
              </button>
              <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1">
                <Shield className="h-3.5 w-3.5 text-[var(--emerald)]" /> Protects your streak today
              </span>
            </div>
          </div>

          {/* Carry This Today + Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="scholar-surface p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                Carry This Today
              </p>
              <p className="text-sm leading-relaxed">{currentDevo.liveItOut}</p>
            </div>
            <div className="scholar-surface p-4 flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                  Keep Exploring
                </p>
                {codexCard && (
                  <Link
                    href={`/codex?card=${codexCard.id}`}
                    className="text-xs font-semibold text-[var(--gold)] hover:underline inline-flex items-center gap-1"
                  >
                    <Sparkles className="h-3 w-3" /> God is {codexCard.name} →
                  </Link>
                )}
              </div>
              <Link
                href={`/lessons/${currentDevo.relatedLessonSlug}`}
                className="text-sm font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline inline-flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4" /> Open Matching Story Lesson <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Mode 2: Phanerosis Deep Devotional (Live Embed — 100% live on Phanerosis!) */}
      {mode === "phanerosis" && (
        <section className="space-y-5">
          <div className="scholar-card p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                    Today&apos;s Scholar Unveiling
                  </span>
                  <span className="text-xs text-[var(--ink-muted)]">
                    {phanerosisDaily.revelation.languages.join(" · ")} · {phanerosisDaily.revelation.depthTier}
                  </span>
                </div>
                <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold">
                  {phanerosisDaily.revelation.title}
                </h2>
                <p className="text-sm text-[var(--ink-muted)]">{phanerosisDaily.revelation.subtitle}</p>
              </div>
              <a
                href={phanerosisDaily.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5 shrink-0"
              >
                Open Full Screen <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="font-serif-scripture text-base italic border-l-2 border-[var(--gold)] pl-4 text-[var(--ink)]/90">
              {phanerosisDaily.revelation.epigraph}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => completeDevotional(`phanerosis-${phanerosisDaily.revelation.id}`)}
                className="btn-gold px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {prayedToday ? "Completed Today" : "Mark Today's Deep Devo Done (+25 XP)"}
              </button>
              <Link
                href="/phanerosis"
                className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline"
              >
                Open Full Phanerosis Tab →
              </Link>
            </div>
          </div>

          <div className="scholar-card overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface)]/70 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold">
                Live Embedded from <span className="text-[var(--gold)]">phanerosis.vercel.app</span>
              </span>
              <span className="text-[var(--ink-muted)] hidden sm:inline">
                All views, generations &amp; PDF exports run live on Phanerosis
              </span>
            </div>
            <div className="relative bg-[var(--bg)] min-h-[680px]">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-[var(--ink-muted)] p-6 text-center">
                  <Sparkles className="h-6 w-6 text-[var(--gold)] animate-pulse" />
                  <span>Loading today&apos;s live Phanerosis unveiling...</span>
                </div>
              )}
              <iframe
                src={embedUrl}
                title="Phanerosis Daily Unveiling"
                onLoad={() => setIframeLoaded(true)}
                className="w-full h-[760px] border-0"
                allow="clipboard-write"
              />
            </div>
          </div>
        </section>
      )}

      {/* How Are You Feeling Today? Safe Refuge */}
      <section id="mood-refuge" className="scholar-card p-6 sm:p-8 space-y-6 scroll-mt-20">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--terracotta)]">
            <Heart className="h-3.5 w-3.5" /> Safe Refuge · 60 Seconds
          </div>
          <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold">
            How Are You Feeling Today?
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            No fake smiles needed here. Tap what fits right now and get a calm verse, truth about God&apos;s heart, and a 1-sentence prayer.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {moods.map((mood) => {
            const selected = selectedMoodId === mood.id;
            return (
              <button
                type="button"
                key={mood.id}
                onClick={() => handleSelectMood(mood.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  selected
                    ? "text-white border-transparent shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)]/70 hover:border-[var(--gold)] text-[var(--ink)]"
                }`}
                style={selected ? { backgroundColor: mood.accentColor } : undefined}
              >
                {mood.label}
              </button>
            );
          })}
        </div>

        {selectedMood && activeMoodCard ? (
          <div
            className="rounded-2xl border-2 p-5 sm:p-7 space-y-5 bg-[var(--surface)]/45"
            style={{ borderColor: selectedMood.accentColor }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: selectedMood.accentColor }}
                >
                  Feeling {selectedMood.label} · Card {activeCardIdx + 1} of {selectedMood.cards.length}
                </span>
                <h3 className="font-serif-scripture text-2xl font-semibold mt-2">
                  {activeMoodCard.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCycleMoodCard}
                className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Another Verse
              </button>
            </div>

            <AudioListenButton
              ttsUrl={`/api/tts?mood=${encodeURIComponent(selectedMood.id)}&card=${activeCardIdx}`}
              fallbackText={`${activeMoodCard.headline}. ${activeMoodCard.anchorRef.label}. ${activeMoodCard.verseText} ${activeMoodCard.godsHeartTruth} A prayer for right now: ${activeMoodCard.honestPrayer}`}
              label="Read This Over Me"
              autoHighlight={state.learningStyle === "listen"}
            />

            <blockquote className="rounded-xl border-l-4 bg-[var(--card)] p-4 space-y-1.5" style={{ borderLeftColor: selectedMood.accentColor }}>
              <p className="font-serif-scripture text-base sm:text-lg leading-relaxed">
                &ldquo;{activeMoodCard.verseText}&rdquo;
              </p>
              <footer className="text-xs font-semibold text-[var(--ink-muted)]">
                {activeMoodCard.anchorRef.label} (BSB)
              </footer>
            </blockquote>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                What&apos;s True About God Right Now
              </p>
              <p className="text-sm sm:text-base leading-relaxed">{activeMoodCard.godsHeartTruth}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="scholar-card p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--emerald)]">
                  Whisper This Prayer
                </p>
                <p className="font-serif-scripture text-sm sm:text-base italic">
                  &ldquo;{activeMoodCard.honestPrayer}&rdquo;
                </p>
              </div>
              <div className="scholar-card p-4 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                  30-Second Reset
                </p>
                <p className="text-sm leading-relaxed">{activeMoodCard.groundingStep}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                href={`/lessons/${activeMoodCard.relatedLessonSlug}`}
                className="text-xs sm:text-sm font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline inline-flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4" /> Dive Deeper Into This Story <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {moodCodexCard && (
                <Link
                  href={`/codex?card=${moodCodexCard.id}`}
                  className="text-xs font-semibold text-[var(--gold)] hover:underline inline-flex items-center gap-1"
                >
                  <Sparkles className="h-3.5 w-3.5" /> {moodCodexCard.name} Card →
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="scholar-surface p-6 text-center text-sm text-[var(--ink-muted)]">
            Tap any feeling above—even on your hardest nights, showing up honestly counts (+10 XP &amp; protects your streak).
          </div>
        )}
      </section>
    </div>
  );
}
