"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, Languages, Sparkles } from "lucide-react";
import type { TopicalStudy } from "@/data/topics";
import type { BsbVerse } from "@/lib/bsb";
import { useProgress } from "./Providers";
import { WordStudyDrawer } from "./WordStudyDrawer";

export function TopicWalkthrough({
  topic,
  loadedStops,
}: {
  topic: TopicalStudy;
  loadedStops: {
    refLabel: string;
    bookCode: string;
    chapter: number;
    insight: string;
    verses: BsbVerse[];
  }[];
}) {
  const { state, toggleTopicComplete, saveNote } = useProgress();
  const [selectedStrongs, setSelectedStrongs] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [saved, setSaved] = useState(false);

  const isDone = state.completedTopics.includes(topic.id);

  const handleSave = async () => {
    if (!noteText.trim()) return;
    await saveNote(`topic:${topic.id}`, `Topic: ${topic.title}`, noteText.trim());
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-8">
      <Link
        href="/topics"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All Topical Studies
      </Link>

      <div className="scholar-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
            Topical Study · {topic.stops.length} Scripture Stops
          </span>
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
              <CheckCircle2 className="h-4 w-4" /> Completed
            </span>
          ) : (
            <span className="text-xs font-bold text-[var(--gold)]">+{topic.xpReward} XP</span>
          )}
        </div>
        <h1 className="font-serif-scripture text-4xl font-semibold">{topic.title}</h1>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">{topic.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
          {topic.keyWords.map((kw) => (
            <button
              key={kw.strongs}
              onClick={() => setSelectedStrongs(kw.strongs)}
              className="scholar-surface p-3.5 text-left hover:border-[var(--gold)] transition space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[var(--gold)]">
                  {kw.lang} · {kw.strongs}
                </span>
                <Languages className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              </div>
              <div
                className={
                  kw.lang === "Greek"
                    ? "text-2xl font-serif-scripture"
                    : "text-2xl font-hebrew"
                }
                dir={kw.lang === "Greek" ? "ltr" : "rtl"}
              >
                {kw.original}
              </div>
              <div className="text-sm font-semibold">{kw.term}</div>
              <div className="text-xs text-[var(--ink-muted)]">{kw.meaning}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Ordered Scripture Stops */}
      <div className="space-y-5">
        {loadedStops.map((stop, idx) => (
          <div key={idx} className="scholar-card p-6 space-y-3">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <h2 className="font-serif-scripture text-xl font-semibold">{stop.refLabel}</h2>
              </div>
              <Link
                href={`/bible/${stop.bookCode}/${stop.chapter}`}
                className="text-xs font-medium text-[var(--primary)] dark:text-[var(--gold)] inline-flex items-center gap-1 hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" /> Full chapter
              </Link>
            </div>

            <div className="space-y-2 py-1">
              {stop.verses.map((v) => (
                <p key={v.v} className="font-serif-scripture text-[1.06rem] leading-[1.85]">
                  <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                    {v.v}
                  </sup>
                  {v.t}
                </p>
              ))}
            </div>

            <div className="scholar-surface p-3.5 text-sm leading-relaxed">
              <strong className="text-[var(--primary)] dark:text-[var(--gold)]">Insight:</strong>{" "}
              {stop.insight}
            </div>
          </div>
        ))}
      </div>

      {/* Synthesis + Completion */}
      <div className="scholar-card p-6 sm:p-8 space-y-5">
        <div>
          <h3 className="font-serif-scripture text-2xl font-semibold mb-2">
            Pulling the Thread Together
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
            {topic.synthesis}
          </p>
        </div>

        <div className="pt-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          {isDone ? (
            <span className="text-sm font-semibold text-[var(--emerald)] inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-5 w-5" /> Topic Completed!
            </span>
          ) : (
            <button
              onClick={() => toggleTopicComplete(topic.id, topic.xpReward, topic.pillar)}
              className="btn-gold px-6 py-2.5 text-sm inline-flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" /> Complete Study & Earn +{topic.xpReward} XP
            </button>
          )}
        </div>
      </div>

      <div className="scholar-card p-6 space-y-3">
        <h3 className="font-serif-scripture text-xl font-semibold">Personal Reflection</h3>
        <p className="text-sm italic text-[var(--ink-muted)]">{topic.reflectionPrompt}</p>
        <textarea
          value={noteText}
          onChange={(e) => {
            setNoteText(e.target.value);
            setSaved(false);
          }}
          rows={3}
          placeholder="Save your reflection to your Study Journal…"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 p-3 text-sm focus:outline-none focus:border-[var(--gold)]"
        />
        <button
          onClick={handleSave}
          disabled={!noteText.trim()}
          className="btn-outline px-4 py-2 text-xs font-semibold disabled:opacity-40"
        >
          {saved ? "✓ Saved to Journal" : "Save Reflection"}
        </button>
      </div>

      <WordStudyDrawer strongsCode={selectedStrongs} onClose={() => setSelectedStrongs(null)} />
    </div>
  );
}
