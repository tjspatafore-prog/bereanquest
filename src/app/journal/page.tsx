"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookMarked, NotebookPen, Plus, Trash2 } from "lucide-react";
import { useProgress } from "@/components/Providers";
import { formatDateShort } from "@/lib/utils";

export default function JournalPage() {
  const { state, saveNote, deleteNote, toggleBookmark } = useProgress();
  const [title, setTitle] = useState("");
  const [refKey, setRefKey] = useState("");
  const [content, setContent] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    await saveNote(refKey.trim() || "general", title.trim() || "Study Note", content.trim());
    setTitle("");
    setRefKey("");
    setContent("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Personal Archive
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">Study Journal & Bookmarks</h1>
        <p className="text-[var(--ink-muted)]">
          Capture reflections from lessons, verse insights, prayers, and bookmarked passages in one
          place.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* New Note Form */}
        <form onSubmit={handleAdd} className="lg:col-span-5 scholar-card p-6 space-y-4">
          <h2 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
            <Plus className="h-4 w-4 text-[var(--gold)]" /> New Journal Entry
          </h2>
          <div className="space-y-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (e.g. Thoughts on Psalm 23)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
            <input
              value={refKey}
              onChange={(e) => setRefKey(e.target.value)}
              placeholder="Passage reference (optional, e.g. PSA 23:1)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="Write your study note, question, or reflection…"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
          </div>
          <button
            type="submit"
            disabled={!content.trim()}
            className="w-full btn-primary py-2.5 text-sm disabled:opacity-40"
          >
            Save to Journal
          </button>
        </form>

        {/* Entries + Bookmarks */}
        <div className="lg:col-span-7 space-y-6">
          <section className="space-y-3">
            <h2 className="font-serif-scripture text-2xl font-semibold flex items-center gap-2">
              <NotebookPen className="h-5 w-5 text-[var(--gold)]" /> Notes ({state.notes.length})
            </h2>
            {state.notes.length === 0 ? (
              <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
                Your journal is empty. Add an entry on the left or save a reflection inside any
                lesson or verse!
              </div>
            ) : (
              state.notes.map((n) => (
                <div key={n.id} className="scholar-card p-5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-base">{n.title}</h3>
                      <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                        {n.refKey !== "general" && (
                          <span className="font-mono text-[var(--gold)] mr-2">{n.refKey}</span>
                        )}
                        {formatDateShort(n.updatedAt)}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteNote(n.id)}
                      className="text-[var(--ink-muted)] hover:text-[var(--terracotta)] p-1"
                      aria-label="Delete note"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{n.content}</p>
                </div>
              ))
            )}
          </section>

          <section className="space-y-3">
            <h2 className="font-serif-scripture text-2xl font-semibold flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-[var(--gold)]" /> Bookmarked Verses (
              {state.bookmarks.length})
            </h2>
            {state.bookmarks.length === 0 ? (
              <div className="scholar-surface p-6 text-center text-sm text-[var(--ink-muted)]">
                No bookmarked verses yet.{" "}
                <Link href="/bible" className="text-[var(--gold)] font-semibold underline">
                  Open BSB Reader →
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {state.bookmarks.map((b) => (
                  <div
                    key={b.id}
                    className="scholar-card px-4 py-3 flex items-center justify-between gap-2"
                  >
                    <Link
                      href={`/bible/${b.bookCode}/${b.chapter}`}
                      className="font-semibold text-sm hover:text-[var(--gold)] transition"
                    >
                      {b.label}
                    </Link>
                    <button
                      onClick={() => toggleBookmark(b.bookCode, b.chapter, b.verse, b.label)}
                      className="text-[var(--ink-muted)] hover:text-[var(--terracotta)] p-1"
                      aria-label="Remove bookmark"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
