"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Languages, Loader2, Search } from "lucide-react";
import type { BsbBookMeta, BibleSearchResult, LexiconEntry } from "@/lib/bsb";
import { WordStudyDrawer } from "./WordStudyDrawer";

export function BibleExplorer({ books }: { books: BsbBookMeta[] }) {
  const [testament, setTestament] = useState<"ALL" | "OT" | "NT">("ALL");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"text" | "strongs">("text");
  const [searching, setSearching] = useState(false);
  const [textResults, setTextResults] = useState<BibleSearchResult[]>([]);
  const [lexResults, setLexResults] = useState<LexiconEntry[]>([]);
  const [totalMatches, setTotalMatches] = useState<number | null>(null);
  const [selectedStrongs, setSelectedStrongs] = useState<string | null>(null);

  const otBooks = books.filter((b) => b.testament === "OT");
  const ntBooks = books.filter((b) => b.testament === "NT");

  const runSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    try {
      const url = `/api/bible/search?q=${encodeURIComponent(query.trim())}&mode=${mode}&testament=${testament}&limit=40`;
      const res = await fetch(url);
      if (res.ok) {
        const d = await res.json();
        setTotalMatches(d.totalMatches);
        if (mode === "strongs") {
          setLexResults(d.results ?? []);
          setTextResults([]);
        } else {
          setTextResults(d.results ?? []);
          setLexResults([]);
        }
      }
    } finally {
      setSearching(false);
    }
  };

  const renderGrid = (list: BsbBookMeta[], title: string) => (
    <section className="space-y-4">
      <h2 className="font-serif-scripture text-2xl font-semibold border-b border-[var(--border)] pb-2">
        {title} ({list.length})
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {list.map((b) => (
          <Link
            key={b.code}
            href={`/bible/${b.code}/1`}
            className="scholar-card p-4 hover:border-[var(--gold)] transition group space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif-scripture text-lg font-semibold group-hover:text-[var(--gold)] transition">
                {b.name}
              </span>
              <span className="text-[11px] text-[var(--ink-muted)] font-mono">{b.chapters} ch</span>
            </div>
            <p className="text-xs text-[var(--ink-muted)] line-clamp-2 leading-relaxed">
              {b.summary}
            </p>
            <div className="text-[10px] text-[var(--gold)] font-medium pt-0.5">{b.dateRange}</div>
          </Link>
        ))}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Berean Standard Bible · Public Domain
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">
          66-Book BSB Reader & Search
        </h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Instant offline-ready access to all 31,102 verses with clickable Hebrew, Aramaic, and
          Greek Strong&apos;s alignments—zero rate limits, zero verse caps.
        </p>
      </div>

      {/* Unified Search Bar */}
      <div className="scholar-card p-5 space-y-4">
        <form onSubmit={runSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === "text"
                  ? "Search all 31,102 verses (e.g. 'shepherd', 'righteousness', 'atonement')…"
                  : "Search Hebrew/Greek lexicon (e.g. 'H2617', 'chesed', 'logos', 'grace')…"
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode(mode === "text" ? "strongs" : "text")}
              className="btn-outline px-3.5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {mode === "text" ? (
                <>
                  <BookOpen className="h-3.5 w-3.5" /> Verse Text
                </>
              ) : (
                <>
                  <Languages className="h-3.5 w-3.5 text-[var(--gold)]" /> Strong&apos;s
                </>
              )}
            </button>
            <button type="submit" disabled={searching} className="btn-primary px-5 py-2.5 text-sm">
              {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex gap-1.5">
            {(["ALL", "OT", "NT"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTestament(t)}
                className="px-3 py-1 rounded-full border font-medium transition"
                style={
                  testament === t
                    ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                    : { backgroundColor: "var(--surface)", borderColor: "var(--border)" }
                }
              >
                {t === "ALL" ? "All Books (66)" : t === "OT" ? "Old Testament (39)" : "New Testament (27)"}
              </button>
            ))}
          </div>
          {totalMatches !== null && (
            <button
              onClick={() => {
                setTotalMatches(null);
                setTextResults([]);
                setLexResults([]);
                setQuery("");
              }}
              className="text-[var(--gold)] font-semibold hover:underline"
            >
              Clear {totalMatches.toLocaleString()} results
            </button>
          )}
        </div>

        {/* Verse Results */}
        {textResults.length > 0 && (
          <div className="pt-3 border-t border-[var(--border)] space-y-2.5 max-h-[420px] overflow-y-auto">
            {textResults.map((r, i) => (
              <Link
                key={i}
                href={`/bible/${r.bookCode}/${r.chapter}`}
                className="block scholar-surface p-3.5 hover:border-[var(--gold)] transition"
              >
                <div className="text-xs font-bold text-[var(--primary)] dark:text-[var(--gold)] mb-0.5">
                  {r.bookName} {r.chapter}:{r.verse}
                </div>
                <p className="font-serif-scripture text-sm leading-relaxed">{r.text}</p>
              </Link>
            ))}
          </div>
        )}

        {/* Lexicon Results */}
        {lexResults.length > 0 && (
          <div className="pt-3 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[420px] overflow-y-auto">
            {lexResults.map((lx) => (
              <button
                key={lx.code}
                onClick={() => setSelectedStrongs(lx.code)}
                className="text-left scholar-surface p-3.5 hover:border-[var(--gold)] transition flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold text-[var(--gold)]">
                    {lx.code} · {lx.count}×
                  </div>
                  <div className="text-sm font-semibold capitalize truncate">
                    {lx.gloss || "—"}
                  </div>
                  <div className="text-xs italic text-[var(--ink-muted)] truncate">{lx.translit}</div>
                  {lx.shortDef && (
                    <div className="text-[11px] text-[var(--ink-muted)] line-clamp-2 pt-0.5 leading-snug">
                      {lx.shortDef}
                    </div>
                  )}
                </div>
                <span
                  className={`text-2xl shrink-0 ${
                    lx.lang === "el" ? "font-serif-scripture" : "font-hebrew"
                  }`}
                  dir={lx.lang === "el" ? "ltr" : "rtl"}
                >
                  {lx.lemma}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Book Directory */}
      {(testament === "ALL" || testament === "OT") && renderGrid(otBooks, "Old Testament")}
      {(testament === "ALL" || testament === "NT") && renderGrid(ntBooks, "New Testament")}

      <WordStudyDrawer strongsCode={selectedStrongs} onClose={() => setSelectedStrongs(null)} />
    </div>
  );
}
