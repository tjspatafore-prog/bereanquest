"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarked, Loader2, X } from "lucide-react";

interface WordStudyPayload {
  entry: {
    code: string;
    lang: "he" | "arc" | "el";
    lemma: string;
    translit: string;
    gloss: string;
    morph: string;
    count: number;
    sampleRefs: string[];
  };
  samples: {
    refKey: string;
    label: string;
    bookCode: string;
    chapter: number;
    verse: number;
    text: string;
  }[];
}

export function WordStudyDrawer({
  strongsCode,
  onClose,
}: {
  strongsCode: string | null;
  onClose: () => void;
}) {
  const [result, setResult] = useState<{ code: string; payload: WordStudyPayload | null } | null>(
    null
  );

  useEffect(() => {
    if (!strongsCode) return;
    let cancelled = false;
    fetch(`/api/bible/lexicon/${encodeURIComponent(strongsCode)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: WordStudyPayload | null) => {
        if (!cancelled) setResult({ code: strongsCode, payload: d });
      })
      .catch(() => {
        if (!cancelled) setResult({ code: strongsCode, payload: null });
      });
    return () => {
      cancelled = true;
    };
  }, [strongsCode]);

  if (!strongsCode) return null;

  const loading = result?.code !== strongsCode;
  const data = loading ? null : result?.payload ?? null;

  const langLabel =
    data?.entry.lang === "he"
      ? "Biblical Hebrew"
      : data?.entry.lang === "arc"
      ? "Biblical Aramaic"
      : "Koine Greek";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-[var(--card)] h-full border-l border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface)]/70">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-[var(--gold)]" />
            <span className="font-semibold text-sm">Word Study Inspector</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)]">
              {strongsCode}
            </span>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-[var(--surface)] flex items-center justify-center"
            aria-label="Close word study inspector"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-[var(--ink-muted)] gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading lexicon entry…
            </div>
          ) : !data ? (
            <p className="text-sm text-[var(--ink-muted)]">
              No lexicon entry found for <code>{strongsCode}</code>.
            </p>
          ) : (
            <>
              <div className="scholar-surface p-5 text-center space-y-2">
                <span className="text-[11px] uppercase tracking-widest text-[var(--gold)] font-semibold">
                  {langLabel} · {data.entry.code}
                </span>
                <div
                  className={
                    data.entry.lang === "el"
                      ? "text-4xl font-serif-scripture py-1"
                      : "text-4xl font-hebrew py-1"
                  }
                  dir={data.entry.lang === "el" ? "ltr" : "rtl"}
                >
                  {data.entry.lemma}
                </div>
                <p className="text-base italic text-[var(--ink-muted)]">{data.entry.translit}</p>
                <p className="text-lg font-semibold capitalize">
                  {data.entry.gloss || "Grammatical particle"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="scholar-card p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    BSB Occurrences
                  </p>
                  <p className="text-xl font-bold mt-0.5">{data.entry.count.toLocaleString()}×</p>
                </div>
                <div className="scholar-card p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Morphology Sample
                  </p>
                  <p className="text-xs font-medium mt-1 leading-snug">
                    {data.entry.morph || "—"}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                  Where It Appears in Scripture
                </h4>
                <div className="space-y-2.5">
                  {data.samples.map((s) => (
                    <Link
                      key={s.refKey}
                      href={`/bible/${s.bookCode}/${s.chapter}`}
                      onClick={onClose}
                      className="block scholar-card p-3 hover:border-[var(--gold)] transition"
                    >
                      <div className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] mb-1">
                        {s.label}
                      </div>
                      <p className="font-serif-scripture text-sm leading-relaxed text-[var(--ink)]/90">
                        {s.text}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
