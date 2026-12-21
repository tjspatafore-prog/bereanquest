"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Languages } from "lucide-react";
import { TOPICAL_STUDIES } from "@/data/topics";
import { useProgress } from "@/components/Providers";

export default function TopicsPage() {
  const { state } = useProgress();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Cross-Scripture Threads
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">Topical Bible Studies</h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Trace major biblical themes—like Righteousness, the Blood, the Cross, and Faith—from
          their Old Testament roots through fulfillment in Jesus and the New Testament letters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TOPICAL_STUDIES.map((topic) => {
          const done = state.completedTopics.includes(topic.id);
          return (
            <Link
              key={topic.id}
              href={`/topics/${topic.slug}`}
              className="scholar-card p-6 flex flex-col justify-between gap-4 hover:border-[var(--gold)] transition group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[var(--ink-muted)] inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {topic.estimatedMinutes} min · {topic.stops.length} passages
                  </span>
                  {done ? (
                    <span className="text-xs font-semibold text-[var(--emerald)] inline-flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" /> Done
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-[var(--gold)]">+{topic.xpReward} XP</span>
                  )}
                </div>
                <h2 className="font-serif-scripture text-2xl font-semibold group-hover:text-[var(--gold)] transition">
                  {topic.title}
                </h2>
                <p className="text-xs font-medium text-[var(--primary)] dark:text-[var(--gold)]">
                  {topic.subtitle}
                </p>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {topic.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {topic.keyWords.map((kw) => (
                    <span
                      key={kw.strongs}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border)] inline-flex items-center gap-1"
                    >
                      <Languages className="h-3 w-3 text-[var(--gold)]" />
                      {kw.term}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-[var(--border)] text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] flex items-center justify-between">
                <span>{done ? "Review Study" : "Begin Topical Study"}</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
