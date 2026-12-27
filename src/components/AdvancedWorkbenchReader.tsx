"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  GitBranch,
  Landmark,
  Languages,
  Sparkles,
} from "lucide-react";
import type { Lesson, TheologicalMovement } from "@/data/tracks";
import type { LexiconEntry } from "@/lib/bsb";
import type { LoadedPassageBlock } from "./LessonStudio";
import { isPoeticBook, splitPoeticLines } from "@/lib/poetry";
import { parseScriptureRef, type ParsedScriptureRef } from "@/lib/scripture-ref";
import { RichText } from "./RichText";

function movementToneBorder(tone?: TheologicalMovement["tone"]): string {
  if (tone === "navy") return "border-l-[var(--primary)]";
  if (tone === "emerald") return "border-l-[var(--emerald)]";
  if (tone === "terracotta") return "border-l-[var(--terracotta)]";
  return "border-l-[var(--gold)]";
}

function movementToneBadge(tone?: TheologicalMovement["tone"]): string {
  if (tone === "navy") return "bg-[var(--primary)]/12 text-[var(--primary)] dark:text-[#93aee8]";
  if (tone === "emerald") return "bg-[var(--emerald-soft)] text-[var(--emerald)]";
  if (tone === "terracotta") return "bg-red-500/10 text-[var(--terracotta)]";
  return "bg-[var(--gold-soft)] text-[var(--gold)]";
}

export function AdvancedWorkbenchReader({
  lesson,
  trackColor,
  passages,
  lexicon,
  onSelectStrongs,
  onOpenRef,
}: {
  lesson: Lesson;
  trackColor: string;
  passages: LoadedPassageBlock[];
  lexicon: Record<string, LexiconEntry>;
  onSelectStrongs: (code: string) => void;
  onOpenRef: (ref: ParsedScriptureRef) => void;
}) {
  const guide = lesson.advancedGuide!;
  const thread = guide.canonicalThread;
  const currentIdx = Math.max(
    0,
    thread.nodes.findIndex((n) => n.isCurrent)
  );
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(currentIdx);
  const [interlinearOn, setInterlinearOn] = useState(false);

  // All movements default open for <= 3 movements, first 2 open if 4+ very long chapters? Keep all open by default so full study flow is immediately scannable with 1-tap Collapse All!
  const [collapsed, setCollapsed] = useState<Set<number>>(() => new Set());

  const activeNode = thread.nodes[activeNodeIdx] ?? thread.nodes[0];
  const activeNodeParsed = useMemo(
    () => (activeNode ? parseScriptureRef(activeNode.ref) : null),
    [activeNode]
  );

  const toggleMovement = (idx: number) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const allCollapsed =
    guide.movements.length > 0 && collapsed.size === guide.movements.length;

  const toggleAllMovements = () => {
    if (allCollapsed) {
      setCollapsed(new Set());
    } else {
      setCollapsed(new Set(guide.movements.map((_, i) => i)));
    }
  };

  const uniqueChapters = useMemo(() => {
    const seen = new Set<string>();
    return passages.filter((p) => {
      const k = `${p.bookCode}:${p.chapter}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }, [passages]);

  return (
    <div className="space-y-5">
      {/* 1. Canonical Thread Map */}
      <section className="scholar-card p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--terracotta)]">
            <GitBranch className="h-3.5 w-3.5" />
            <span>Canonical Thread · {thread.arcTitle}</span>
          </div>
          <span className="text-[11px] text-[var(--ink-muted)]">
            Tap any milestone to view its role &amp; passage
          </span>
        </div>

        {/* Clickable Horizontal Arc */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {thread.nodes.map((node, ni) => {
            const isSelected = ni === activeNodeIdx;
            const isCurrent = Boolean(node.isCurrent);
            return (
              <React.Fragment key={ni}>
                <button
                  type="button"
                  onClick={() => setActiveNodeIdx(ni)}
                  className={`shrink-0 text-left px-3 py-2 rounded-xl border text-xs transition ${
                    isSelected
                      ? "shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface)]/65 hover:border-[var(--gold)]"
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: isCurrent ? trackColor : "var(--gold-soft)",
                          borderColor: isCurrent ? trackColor : "var(--gold)",
                          color: isCurrent ? "#ffffff" : "var(--ink)",
                        }
                      : undefined
                  }
                >
                  <div className="font-bold whitespace-nowrap flex items-center gap-1.5">
                    {isCurrent && (
                      <span
                        className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-white/25 text-white"
                            : "bg-[var(--terracotta)]/15 text-[var(--terracotta)]"
                        }`}
                      >
                        Here
                      </span>
                    )}
                    <span>{node.ref}</span>
                  </div>
                  <div
                    className={`text-[10px] whitespace-nowrap mt-0.5 ${
                      isSelected && isCurrent ? "text-white/85" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {node.stage}
                  </div>
                </button>
                {ni < thread.nodes.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]/80" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Node Synthesis Card */}
        {activeNode && (
          <div className="scholar-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs sm:text-sm min-w-0 flex-1">
              <div className="font-bold text-[var(--ink)]">
                {activeNode.stage}{" "}
                <span className="font-normal text-[var(--ink-muted)]">· {activeNode.ref}</span>
              </div>
              <p className="text-[var(--ink)]/90 leading-relaxed">
                <RichText text={activeNode.summary} onScriptureRefClick={onOpenRef} />
              </p>
            </div>
            {activeNodeParsed && (
              <button
                type="button"
                onClick={() => onOpenRef(activeNodeParsed)}
                className="shrink-0 btn-outline px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 hover:border-[var(--gold)]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[var(--gold)]" />
                Read {activeNode.ref}
              </button>
            )}
          </div>
        )}
      </section>

      {/* 2. Structural Theological Movements Scripture Card */}
      <div className="scholar-card overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/70 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <BookOpen className="h-4 w-4 text-[var(--gold)]" />
            <span>BSB Theological Workbench</span>
            {uniqueChapters.length === 1 && (
              <Link
                href={`/bible/${uniqueChapters[0].bookCode}/${uniqueChapters[0].chapter}`}
                className="text-[11px] font-normal text-[var(--ink-muted)] hover:text-[var(--gold)] ml-1"
              >
                Full chapter →
              </Link>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {guide.movements.length >= 2 && (
              <button
                type="button"
                onClick={toggleAllMovements}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition"
              >
                {allCollapsed ? "Expand All" : "Collapse All"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setInterlinearOn((v) => !v)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border transition inline-flex items-center gap-1.5"
              style={
                interlinearOn
                  ? {
                      backgroundColor: "var(--gold-soft)",
                      borderColor: "var(--gold)",
                      color: "var(--ink)",
                    }
                  : {
                      backgroundColor: "var(--card)",
                      borderColor: "var(--border)",
                      color: "var(--ink-muted)",
                    }
              }
            >
              <Languages className="h-3.5 w-3.5" />
              {interlinearOn ? "Interlinear: ON" : "Interlinear"}
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {guide.movements.map((mv, mi) => {
            const block = passages.find(
              (p) => p.bookCode === mv.bookCode && p.chapter === mv.chapter
            );
            const verses = block
              ? block.verses.filter((v) => v.v >= mv.startVerse && v.v <= mv.endVerse)
              : [];
            const poetic = isPoeticBook(mv.bookCode);
            const isOpen = !collapsed.has(mi);
            const rangeText =
              mv.startVerse === mv.endVerse
                ? `${block?.bookName ?? mv.bookCode} ${mv.chapter}:${mv.startVerse}`
                : `${block?.bookName ?? mv.bookCode} ${mv.chapter}:${mv.startVerse}–${mv.endVerse}`;

            return (
              <div
                key={mi}
                className={`rounded-xl border border-[var(--border)] border-l-4 ${movementToneBorder(
                  mv.tone
                )} bg-[var(--card)] overflow-hidden`}
              >
                <button
                  type="button"
                  onClick={() => toggleMovement(mi)}
                  className="w-full text-left px-4 py-3 bg-[var(--surface)]/45 hover:bg-[var(--surface)]/80 transition flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${movementToneBadge(
                          mv.tone
                        )}`}
                      >
                        Movement {mi + 1} · {rangeText}
                      </span>
                      {poetic && (
                        <span className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
                          Poetry
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-scripture text-base sm:text-lg font-semibold text-[var(--ink)]">
                      {mv.label}
                    </h3>
                    {mv.fulfillmentTag && (
                      <p className="text-xs text-[var(--ink-muted)] leading-snug">
                        <span className="font-semibold text-[var(--gold)] mr-1">→</span>
                        <RichText text={mv.fulfillmentTag} onScriptureRefClick={onOpenRef} />
                      </p>
                    )}
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 mt-1 text-[var(--ink-muted)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 py-4 space-y-3 border-t border-[var(--border)]/70">
                    {interlinearOn ? (
                      verses.map((v) => {
                        const interTokens = block?.interlinearTokens[String(v.v)] ?? [];
                        return (
                          <div key={v.v} className="flex flex-wrap items-start gap-x-2 gap-y-2.5 leading-snug">
                            <span className="text-xs font-bold text-[var(--gold)] mt-1 mr-0.5">
                              {v.v}
                            </span>
                            {interTokens.map(([word, strongs], ti) => {
                              const entry = strongs ? lexicon[strongs] : null;
                              if (!entry) {
                                return (
                                  <span key={ti} className="font-serif-scripture text-base">
                                    {word}
                                  </span>
                                );
                              }
                              return (
                                <button
                                  key={ti}
                                  type="button"
                                  onClick={() => onSelectStrongs(entry.code)}
                                  className="group text-left px-1.5 py-0.5 rounded-md border border-transparent hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]/50 transition"
                                  title={`${entry.translit} (${entry.code}) — click to inspect`}
                                >
                                  <span className="block font-serif-scripture text-base font-medium leading-tight">
                                    {word}
                                  </span>
                                  <span
                                    className={`block text-[11px] leading-tight mt-0.5 ${
                                      entry.lang === "el"
                                        ? "font-serif-scripture text-[var(--primary)] dark:text-[#93aee8]"
                                        : "font-hebrew text-[var(--primary)] dark:text-[#93aee8]"
                                    }`}
                                    dir={entry.lang === "el" ? "ltr" : "rtl"}
                                  >
                                    {entry.lemma}
                                  </span>
                                  <span className="block text-[9px] font-mono text-[var(--ink-muted)]">
                                    {entry.code}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })
                    ) : poetic ? (
                      <div className="space-y-2">
                        {verses.map((v) => {
                          const lines = splitPoeticLines(v.t);
                          return (
                            <div key={v.v} className="space-y-0.5">
                              {lines.map((ln, li) => (
                                <div
                                  key={li}
                                  className={`font-serif-scripture text-[1.04rem] leading-[1.7] ${
                                    ln.indent === 1
                                      ? "pl-5 sm:pl-8 text-[var(--ink)]/92"
                                      : "text-[var(--ink)]"
                                  }`}
                                >
                                  {li === 0 && (
                                    <sup className="text-[10px] font-sans font-bold text-[var(--gold)] mr-1.5">
                                      {v.v}
                                    </sup>
                                  )}
                                  {ln.text}
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      verses.map((v) => (
                        <p key={v.v} className="font-serif-scripture text-[1.05rem] leading-[1.82]">
                          <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                            {v.v}
                          </sup>
                          {v.t}
                        </p>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Ancient World vs. Biblical Subversion Contrast Card */}
      <section className="scholar-card overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/70 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
          <Landmark className="h-3.5 w-3.5" />
          <span>Ancient World vs. Biblical Subversion</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          <div className="p-5 space-y-1.5 bg-[var(--surface)]/30">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Ancient Culture · {guide.cultureContrast.cultureLabel}
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink)]/90">
              <RichText
                text={guide.cultureContrast.cultureView}
                onScriptureRefClick={onOpenRef}
              />
            </p>
          </div>
          <div className="p-5 space-y-1.5 bg-[var(--gold-soft)]/35">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--terracotta)] flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Scripture Subversion · {guide.cultureContrast.scriptureLabel}
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink)]">
              <RichText
                text={guide.cultureContrast.scriptureSubversion}
                onScriptureRefClick={onOpenRef}
              />
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
