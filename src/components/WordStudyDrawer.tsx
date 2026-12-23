"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarked, Loader2, X } from "lucide-react";

interface ConcordanceBookStat {
  bookCode: string;
  bookName: string;
  testament: "OT" | "NT";
  count: number;
}

interface ConcordanceOccurrence {
  refKey: string;
  label: string;
  bookCode: string;
  bookName: string;
  testament: "OT" | "NT";
  chapter: number;
  verse: number;
  text: string;
}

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
  decodedMorph?: string;
  stats?: {
    total: number;
    otCount: number;
    ntCount: number;
    books: ConcordanceBookStat[];
  };
  occurrences?: ConcordanceOccurrence[];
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
  const [filterState, setFilterState] = useState<{
    code: string | null;
    testament: "ALL" | "OT" | "NT";
    bookFilter: string;
  }>({ code: strongsCode, testament: "ALL", bookFilter: "" });

  const testament = filterState.code === strongsCode ? filterState.testament : "ALL";
  const bookFilter = filterState.code === strongsCode ? filterState.bookFilter : "";

  const setTestament = (t: "ALL" | "OT" | "NT") =>
    setFilterState({ code: strongsCode, testament: t, bookFilter: "" });
  const setBookFilter = (b: string) =>
    setFilterState({ code: strongsCode, testament, bookFilter: b });

  const [result, setResult] = useState<{
    key: string;
    payload: WordStudyPayload | null;
  } | null>(null);

  const reqKey = strongsCode ? `${strongsCode}|${testament}|${bookFilter}` : "";

  useEffect(() => {
    if (!strongsCode) return;
    let cancelled = false;
    const params = new URLSearchParams();
    if (testament !== "ALL") params.set("testament", testament);
    if (bookFilter) params.set("book", bookFilter);
    params.set("limit", "40");
    const qs = params.toString();

    fetch(`/api/bible/lexicon/${encodeURIComponent(strongsCode)}${qs ? `?${qs}` : ""}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: WordStudyPayload | null) => {
        if (!cancelled) setResult({ key: reqKey, payload: d });
      })
      .catch(() => {
        if (!cancelled) setResult({ key: reqKey, payload: null });
      });
    return () => {
      cancelled = true;
    };
  }, [strongsCode, testament, bookFilter, reqKey]);

  if (!strongsCode) return null;

  const loading = result?.key !== reqKey;
  const data = result?.key === reqKey ? result.payload : result?.payload ?? null;
  const sameWord = data?.entry.code.toUpperCase() === strongsCode.toUpperCase();
  const activeData = sameWord ? data : null;

  const langLabel =
    activeData?.entry.lang === "he"
      ? "Biblical Hebrew"
      : activeData?.entry.lang === "arc"
      ? "Biblical Aramaic"
      : "Koine Greek";

  const stats = activeData?.stats;
  const otPct =
    stats && stats.total > 0 ? Math.round((stats.otCount / stats.total) * 100) : 0;
  const ntPct = stats && stats.total > 0 ? 100 - otPct : 0;
  const bookOptions = (stats?.books ?? []).filter(
    (b) => testament === "ALL" || b.testament === testament
  );
  const shownVerses = activeData?.occurrences ?? activeData?.samples ?? [];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-lg bg-[var(--card)] h-full border-l border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">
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
          {!activeData && loading ? (
            <div className="flex items-center justify-center py-16 text-[var(--ink-muted)] gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading lexicon entry…
            </div>
          ) : !activeData ? (
            <p className="text-sm text-[var(--ink-muted)]">
              No lexicon entry found for <code>{strongsCode}</code>.
            </p>
          ) : (
            <>
              {/* Headword Card */}
              <div className="scholar-surface p-5 text-center space-y-2">
                <span className="text-[11px] uppercase tracking-widest text-[var(--gold)] font-semibold">
                  {langLabel} · {activeData.entry.code}
                </span>
                <div
                  className={
                    activeData.entry.lang === "el"
                      ? "text-4xl font-serif-scripture py-1"
                      : "text-4xl font-hebrew py-1"
                  }
                  dir={activeData.entry.lang === "el" ? "ltr" : "rtl"}
                >
                  {activeData.entry.lemma}
                </div>
                <p className="text-base italic text-[var(--ink-muted)]">
                  {activeData.entry.translit}
                </p>
                <p className="text-lg font-semibold">
                  {activeData.entry.gloss || "Grammatical particle"}
                </p>
              </div>

              {/* Frequency + Decoded Morphology */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="scholar-card p-3.5 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    BSB Verse Occurrences
                  </p>
                  <p className="text-xl font-bold">
                    {(stats?.total ?? activeData.entry.count).toLocaleString()}×
                  </p>
                  {stats && stats.total > 0 && (
                    <div className="space-y-1 pt-1">
                      <div className="h-2 rounded-full overflow-hidden bg-[var(--surface)] flex">
                        {otPct > 0 && (
                          <div
                            className="h-full bg-[var(--primary)]"
                            style={{ width: `${otPct}%` }}
                            title={`OT: ${stats.otCount} verses`}
                          />
                        )}
                        {ntPct > 0 && (
                          <div
                            className="h-full bg-[var(--gold)]"
                            style={{ width: `${ntPct}%` }}
                            title={`NT: ${stats.ntCount} verses`}
                          />
                        )}
                      </div>
                      <div className="flex justify-between text-[10px] text-[var(--ink-muted)]">
                        <span>OT: {stats.otCount.toLocaleString()}</span>
                        <span>NT: {stats.ntCount.toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="scholar-card p-3.5 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Morphology Parsing
                  </p>
                  <p className="text-xs font-semibold leading-snug">
                    {activeData.decodedMorph || activeData.entry.morph || "—"}
                  </p>
                  {activeData.entry.morph && (
                    <p className="text-[10px] font-mono text-[var(--ink-muted)] pt-0.5">
                      Raw tag: {activeData.entry.morph}
                    </p>
                  )}
                </div>
              </div>

              {/* Testament + Book Concordance Filters */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Bible-Wide Occurrences
                  </h4>
                  {loading && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                      <Loader2 className="h-3 w-3 animate-spin" /> Updating…
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(["ALL", "OT", "NT"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setTestament(t);
                        setBookFilter("");
                      }}
                      className="px-3 py-1 rounded-full text-xs font-semibold border transition"
                      style={
                        testament === t
                          ? {
                              backgroundColor: "var(--gold-soft)",
                              borderColor: "var(--gold)",
                              color: "var(--ink)",
                            }
                          : {
                              backgroundColor: "var(--surface)",
                              borderColor: "var(--border)",
                              color: "var(--ink-muted)",
                            }
                      }
                    >
                      {t === "ALL" ? "All" : t}
                      {stats && t === "OT" ? ` (${stats.otCount})` : ""}
                      {stats && t === "NT" ? ` (${stats.ntCount})` : ""}
                    </button>
                  ))}

                  {bookOptions.length > 0 && (
                    <select
                      value={bookFilter}
                      onChange={(e) => setBookFilter(e.target.value)}
                      className="ml-auto px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs focus:outline-none focus:border-[var(--gold)]"
                      aria-label="Filter occurrences by book"
                    >
                      <option value="">All books ({bookOptions.length})</option>
                      {bookOptions.map((b) => (
                        <option key={b.bookCode} value={b.bookCode}>
                          {b.bookName} ({b.count})
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="space-y-2.5">
                  {shownVerses.length === 0 ? (
                    <p className="text-xs text-[var(--ink-muted)] scholar-surface p-4 text-center">
                      No occurrences match the current filter.
                    </p>
                  ) : (
                    shownVerses.map((s) => (
                      <Link
                        key={s.refKey}
                        href={`/bible/${s.bookCode}/${s.chapter}`}
                        onClick={onClose}
                        className="block scholar-card p-3 hover:border-[var(--gold)] transition"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)]">
                            {s.label}
                          </span>
                          {"testament" in s && typeof s.testament === "string" && (
                            <span className="text-[10px] font-mono text-[var(--ink-muted)]">
                              {s.testament}
                            </span>
                          )}
                        </div>
                        <p className="font-serif-scripture text-sm leading-relaxed text-[var(--ink)]/90">
                          {s.text}
                        </p>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
