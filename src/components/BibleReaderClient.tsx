"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Languages,
  NotebookPen,
  X,
} from "lucide-react";
import type { BsbBookMeta, BsbVerse, InterlinearToken, LexiconEntry } from "@/lib/bsb";
import { useProgress } from "./Providers";
import { WordStudyDrawer } from "./WordStudyDrawer";

export function BibleReaderClient({
  book,
  chapter,
  verses,
  interlinearTokens,
  lexicon,
  prevHref,
  nextHref,
}: {
  book: BsbBookMeta;
  chapter: number;
  verses: BsbVerse[];
  interlinearTokens: Record<string, InterlinearToken[]>;
  lexicon: Record<string, LexiconEntry>;
  prevHref: string | null;
  nextHref: string | null;
}) {
  const { state, toggleBookmark, saveNote } = useProgress();
  const [interlinearOn, setInterlinearOn] = useState(false);
  const [selectedStrongs, setSelectedStrongs] = useState<string | null>(null);
  const [noteVerse, setNoteVerse] = useState<BsbVerse | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const isBookmarked = (vNum: number) =>
    state.bookmarks.some(
      (b) => b.bookCode === book.code && b.chapter === chapter && b.verse === vNum
    );

  const handleSaveVerseNote = async () => {
    if (!noteVerse || !noteDraft.trim()) return;
    await saveNote(
      `${book.code}.${chapter}.${noteVerse.v}`,
      `${book.name} ${chapter}:${noteVerse.v}`,
      noteDraft.trim()
    );
    setNoteVerse(null);
    setNoteDraft("");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/bible"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All 66 Books
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setInterlinearOn((v) => !v)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border transition inline-flex items-center gap-1.5"
            style={
              interlinearOn
                ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
            }
          >
            <Languages className="h-3.5 w-3.5" />
            {interlinearOn ? "Interlinear: ON" : "Hebrew / Greek Interlinear"}
          </button>
        </div>
      </div>

      {/* Book Header */}
      <div className="scholar-card p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
              Berean Standard Bible · {book.dateRange}
            </p>
            <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold mt-0.5">
              {book.name} {chapter}
            </h1>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              {book.author} · {book.summary}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {prevHref && (
              <Link href={prevHref} className="btn-outline px-3 py-2 text-xs inline-flex items-center gap-1">
                <ArrowLeft className="h-3.5 w-3.5" /> Prev
              </Link>
            )}
            {nextHref && (
              <Link href={nextHref} className="btn-outline px-3 py-2 text-xs inline-flex items-center gap-1">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Chapter Jump Pills */}
        {book.chapters > 1 && (
          <div className="flex flex-wrap gap-1 pt-2 border-t border-[var(--border)] max-h-24 overflow-y-auto">
            {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chNum) => (
              <Link
                key={chNum}
                href={`/bible/${book.code}/${chNum}`}
                className="h-7 min-w-[28px] px-1.5 rounded text-xs font-medium flex items-center justify-center transition"
                style={
                  chNum === chapter
                    ? { backgroundColor: "var(--primary)", color: "var(--primary-fg)" }
                    : { backgroundColor: "var(--surface)", color: "var(--ink-muted)" }
                }
              >
                {chNum}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Scripture Body */}
      <article className="scholar-card p-6 sm:p-10 space-y-4">
        {verses.map((v) => {
          const marked = isBookmarked(v.v);
          const inter = interlinearTokens[String(v.v)] ?? [];
          return (
            <div key={v.v} className="group">
              {v.h && (
                <h2 className="font-serif-scripture text-xl font-semibold text-[var(--primary)] dark:text-[var(--gold)] pt-4 pb-1">
                  {v.h}
                </h2>
              )}
              {v.sub && <p className="text-xs italic text-[var(--ink-muted)] pb-1">{v.sub}</p>}

              <div className="flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  {interlinearOn && inter.length > 0 ? (
                    <div className="flex flex-wrap items-start gap-x-2 gap-y-2.5 py-1.5 border-b border-[var(--border)]/50">
                      <span className="text-xs font-bold text-[var(--gold)] mt-1">{v.v}</span>
                      {inter.map(([word, strongs], ti) => {
                        const lx = strongs ? lexicon[strongs] : null;
                        if (!lx) {
                          return (
                            <span key={ti} className="font-serif-scripture text-base">
                              {word}
                            </span>
                          );
                        }
                        return (
                          <button
                            key={ti}
                            onClick={() => setSelectedStrongs(lx.code)}
                            className="text-left px-1.5 py-0.5 rounded border border-transparent hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]/50 transition"
                          >
                            <span className="block font-serif-scripture text-base leading-tight">
                              {word}
                            </span>
                            <span
                              className={`block text-[11px] leading-tight mt-0.5 text-[var(--primary)] dark:text-[#93aee8] ${
                                lx.lang === "el" ? "font-serif-scripture" : "font-hebrew"
                              }`}
                              dir={lx.lang === "el" ? "ltr" : "rtl"}
                            >
                              {lx.lemma}
                            </span>
                            <span className="block text-[9px] font-mono text-[var(--ink-muted)]">
                              {lx.code}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-serif-scripture text-[1.12rem] leading-[1.9]">
                      <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                        {v.v}
                      </sup>
                      {v.t}
                    </p>
                  )}
                </div>

                {/* Verse Actions */}
                <div className="flex items-center gap-1 pt-1.5 opacity-60 sm:opacity-0 group-hover:opacity-100 transition shrink-0">
                  <button
                    onClick={() =>
                      toggleBookmark(book.code, chapter, v.v, `${book.name} ${chapter}:${v.v}`)
                    }
                    className={`p-1 rounded hover:bg-[var(--surface)] ${
                      marked ? "text-[var(--gold)] opacity-100" : "text-[var(--ink-muted)]"
                    }`}
                    title={marked ? "Remove bookmark" : "Bookmark verse"}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={marked ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => {
                      setNoteVerse(v);
                      setNoteDraft("");
                    }}
                    className="p-1 rounded hover:bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    title="Add note to journal"
                  >
                    <NotebookPen className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {v.x && v.x.length > 0 && (
                <div className="text-[11px] text-[var(--ink-muted)] pl-5 pt-0.5">
                  Cross-refs: {v.x.join(" · ")}
                </div>
              )}
            </div>
          );
        })}
      </article>

      {/* Bottom Chapter Nav */}
      <div className="flex justify-between pt-2">
        {prevHref ? (
          <Link href={prevHref} className="btn-outline px-4 py-2.5 text-sm inline-flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" /> Previous Chapter
          </Link>
        ) : (
          <span />
        )}
        {nextHref && (
          <Link href={nextHref} className="btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-1.5">
            Next Chapter <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Inline Verse Note Modal */}
      {noteVerse && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="scholar-card w-full max-w-md p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-scripture text-lg font-semibold">
                Note on {book.name} {chapter}:{noteVerse.v}
              </h3>
              <button onClick={() => setNoteVerse(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="font-serif-scripture text-xs text-[var(--ink-muted)] italic line-clamp-3">
              “{noteVerse.t}”
            </p>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={4}
              autoFocus
              placeholder="Write your observation, cross-reference, or prayer…"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 p-3 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setNoteVerse(null)} className="btn-outline px-4 py-2 text-xs">
                Cancel
              </button>
              <button
                onClick={handleSaveVerseNote}
                disabled={!noteDraft.trim()}
                className="btn-primary px-4 py-2 text-xs disabled:opacity-40"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      <WordStudyDrawer strongsCode={selectedStrongs} onClose={() => setSelectedStrongs(null)} />
    </div>
  );
}
