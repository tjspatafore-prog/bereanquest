"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, Loader2, X } from "lucide-react";
import type { BsbVerse } from "@/lib/bsb";
import type { ParsedScriptureRef } from "@/lib/scripture-ref";

interface ChapterPayload {
  book: { code: string; name: string };
  chapter: number;
  verses: BsbVerse[];
}

export function CrossReferenceDrawer({
  reference,
  onClose,
}: {
  reference: ParsedScriptureRef | null;
  onClose: () => void;
}) {
  const [cache, setCache] = useState<Record<string, ChapterPayload>>({});
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const reqKey = reference ? `${reference.bookCode}:${reference.chapter}` : "";
  const fullRefKey = reference
    ? `${reference.bookCode}:${reference.chapter}:${reference.startVerse ?? ""}:${reference.endVerse ?? ""}`
    : "";
  const showFullChapter = Boolean(fullRefKey) && expandedKey === fullRefKey;
  const cachedPayload = reqKey ? cache[reqKey] ?? null : null;

  useEffect(() => {
    if (!reference) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reference, onClose]);

  useEffect(() => {
    if (!reference || cachedPayload) return;

    let cancelled = false;
    fetch(
      `/api/bible/chapter?book=${encodeURIComponent(reference.bookCode)}&chapter=${reference.chapter}`
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((d: ChapterPayload | null) => {
        if (cancelled) return;
        if (d) {
          setCache((prev) => ({ ...prev, [reqKey]: d }));
          setErrorKey((prev) => (prev === reqKey ? null : prev));
        } else {
          setErrorKey(reqKey);
        }
      })
      .catch(() => {
        if (!cancelled) setErrorKey(reqKey);
      });

    return () => {
      cancelled = true;
    };
  }, [reference, reqKey, cachedPayload]);

  if (!reference) return null;

  const payload = cachedPayload;
  const hasError = !cachedPayload && errorKey === reqKey;
  const loading = !cachedPayload && !hasError;

  const startV = reference.startVerse;
  const endV = reference.endVerse ?? reference.startVerse;
  const hasRange = startV !== undefined;

  const displayVerses = (() => {
    if (!payload) return [];
    if (!hasRange || showFullChapter) return payload.verses;
    const filtered = payload.verses.filter(
      (v) => v.v >= (startV ?? 1) && v.v <= (endV ?? 999)
    );
    return filtered.length > 0 ? filtered : payload.verses;
  })();

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close cross-reference drawer"
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
      />

      {/* Drawer Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${reference.label} Cross-Reference`}
        className="relative z-10 w-full max-w-md sm:max-w-lg h-full bg-[var(--card)] border-l border-[var(--border)] shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--surface)]/80 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--gold)] flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" /> Split-View Cross-Reference · BSB
            </div>
            <h2 className="font-serif-scripture text-xl font-semibold truncate mt-0.5">
              {reference.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {loading ? (
            <div className="py-12 flex items-center justify-center gap-2 text-sm text-[var(--ink-muted)]">
              <Loader2 className="h-4 w-4 animate-spin text-[var(--gold)]" />
              Loading {reference.label}...
            </div>
          ) : hasError || !payload ? (
            <div className="scholar-surface p-5 text-sm text-[var(--ink-muted)] space-y-2">
              <p>Could not load {reference.label} inline.</p>
              <Link
                href={`/bible/${reference.bookCode}/${reference.chapter}`}
                className="inline-flex items-center gap-1 text-[var(--gold)] font-semibold hover:underline"
              >
                Open chapter in Bible Reader <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <>
              {hasRange && (
                <div className="flex items-center justify-between gap-2 pb-1">
                  <span className="text-xs text-[var(--ink-muted)]">
                    {showFullChapter
                      ? `Showing all ${payload.verses.length} verses of ${payload.book.name} ${payload.chapter}`
                      : `Showing target passage (${displayVerses.length} ${
                          displayVerses.length === 1 ? "verse" : "verses"
                        })`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedKey(showFullChapter ? null : fullRefKey)
                    }
                    className="text-xs font-semibold text-[var(--gold)] hover:underline"
                  >
                    {showFullChapter ? "Focus target verses" : "Show full chapter"}
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {displayVerses.map((v) => {
                  const isHighlighted =
                    hasRange &&
                    showFullChapter &&
                    v.v >= (startV ?? 1) &&
                    v.v <= (endV ?? 999);
                  return (
                    <p
                      key={v.v}
                      className={`font-serif-scripture text-[1.04rem] leading-[1.8] rounded-lg px-2 py-1 ${
                        isHighlighted
                          ? "bg-[var(--gold-soft)]/70 border-l-2 border-[var(--gold)]"
                          : ""
                      }`}
                    >
                      <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                        {v.v}
                      </sup>
                      {v.t}
                    </p>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[var(--border)] bg-[var(--surface)]/65 flex items-center justify-between gap-3">
          <Link
            href={`/bible/${reference.bookCode}/${reference.chapter}`}
            className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline inline-flex items-center gap-1.5"
          >
            Open full chapter in Bible Reader <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="btn-outline px-3.5 py-1.5 text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
