"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Columns2,
  Compass,
  Landmark,
  Languages,
  Layers,
  MapPin,
  Ruler,
  Sparkles,
  X,
} from "lucide-react";
import type { ContextHighlight, Lesson } from "@/data/tracks";
import type { BsbVerse, InterlinearToken, LexiconEntry } from "@/lib/bsb";
import type { LoadedPassageBlock } from "./LessonStudio";
import { groupPoeticStanzas, isPoeticBook, splitPoeticLines } from "@/lib/poetry";
import { RichText } from "./RichText";

interface HighlightSpan {
  start: number;
  end: number;
  kind: "root" | "context";
  root?: LexiconEntry;
  context?: ContextHighlight;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getContextIcon(kind: ContextHighlight["kind"]) {
  if (kind === "measure") return <Ruler className="h-3.5 w-3.5" />;
  if (kind === "geography") return <MapPin className="h-3.5 w-3.5" />;
  if (kind === "archaeology") return <Landmark className="h-3.5 w-3.5" />;
  if (kind === "word") return <Languages className="h-3.5 w-3.5" />;
  return <Compass className="h-3.5 w-3.5" />;
}

/**
 * Finds non-overlapping inline spans for Key Roots (featured Strong's surface phrases)
 * and Context & Scale highlights inside a plain text string.
 */
function findHighlights(
  text: string,
  rootPhrases: { phrase: string; entry: LexiconEntry }[],
  contextHighlights: ContextHighlight[],
  rootsOn: boolean,
  contextOn: boolean,
  usedRootCodes: Set<string>,
  usedContextMatches: Set<string>
): HighlightSpan[] {
  if (!text || (!rootsOn && !contextOn)) return [];

  const candidates: HighlightSpan[] = [];

  if (rootsOn) {
    for (const rp of rootPhrases) {
      if (usedRootCodes.has(rp.entry.code)) continue;
      const p = rp.phrase.trim();
      if (p.length < 2) continue;
      const re = new RegExp(`(?<![A-Za-z])${escapeRegExp(p)}(?![A-Za-z])`, "i");
      const m = re.exec(text);
      if (m) {
        candidates.push({
          start: m.index,
          end: m.index + m[0].length,
          kind: "root",
          root: rp.entry,
        });
      }
    }
  }

  if (contextOn) {
    for (const ch of contextHighlights) {
      const k = ch.match.toLowerCase();
      if (usedContextMatches.has(k)) continue;
      if (ch.match.trim().length < 2) continue;
      const re = new RegExp(`(?<![A-Za-z])${escapeRegExp(ch.match)}(?![A-Za-z])`, "i");
      const m = re.exec(text);
      if (m) {
        candidates.push({
          start: m.index,
          end: m.index + m[0].length,
          kind: "context",
          context: ch,
        });
      }
    }
  }

  // Sort by earliest start, then longest match (prefer roots on exact tie)
  candidates.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    const lenDiff = b.end - b.start - (a.end - a.start);
    if (lenDiff !== 0) return lenDiff;
    return a.kind === "root" ? -1 : 1;
  });

  const accepted: HighlightSpan[] = [];
  let cursor = 0;
  for (const c of candidates) {
    if (c.start < cursor) continue;
    accepted.push(c);
    cursor = c.end;
    if (c.kind === "root" && c.root) usedRootCodes.add(c.root.code);
    if (c.kind === "context" && c.context) usedContextMatches.add(c.context.match.toLowerCase());
  }
  return accepted;
}

function buildRootPhrasesForVerse(
  tokens: InterlinearToken[] | undefined,
  featuredSet: Set<string>,
  lexicon: Record<string, LexiconEntry>
): { phrase: string; entry: LexiconEntry }[] {
  if (!tokens || tokens.length === 0 || featuredSet.size === 0) return [];
  const out: { phrase: string; entry: LexiconEntry }[] = [];
  for (const tk of tokens) {
    const code = tk[1];
    if (!code || !featuredSet.has(code)) continue;
    const entry = lexicon[code];
    if (!entry) continue;
    // Strip leading articles/punctuation from interlinear gloss chunk for reliable matching
    const clean = tk[0]
      .replace(/^[.,;:!?\u201C\u201D\u2018\u2019"'()—–-]+/, "")
      .replace(/[.,;:!?\u201C\u201D\u2018\u2019"'()—–-]+$/, "")
      .trim();
    if (clean.length >= 2) {
      out.push({ phrase: clean, entry });
    }
    // Also try last content word for multi-word English tokens like "the LORD" or "intricately woven"
    const words = clean.split(/\s+/);
    if (words.length >= 2) {
      const last = words[words.length - 1];
      if (last.length >= 3) {
        out.push({ phrase: last, entry });
      }
    }
  }
  return out;
}

function passageIsPoetry(
  bookCode: string,
  chapter: number,
  lesson: Lesson
): boolean {
  if (isPoeticBook(bookCode)) return true;
  const g = lesson.intermediateGuide;
  if (!g) return false;
  if (
    g.stanzas?.some((s) => {
      if (s.bookCode && s.bookCode !== bookCode) return false;
      if (s.chapter !== undefined && s.chapter !== chapter) return false;
      return true;
    })
  ) {
    return true;
  }
  // Only apply blanket isPoetry flag on single-passage lessons so prose partners stay prose
  return Boolean(g.isPoetry) && lesson.passages.length === 1;
}

export function IntermediateStudyReader({
  lesson,
  trackColor,
  passages,
  lexicon,
  onSelectStrongs,
  onSplitLayoutChange,
}: {
  lesson: Lesson;
  trackColor: string;
  passages: LoadedPassageBlock[];
  lexicon: Record<string, LexiconEntry>;
  onSelectStrongs: (code: string) => void;
  onSplitLayoutChange?: (isSplit: boolean) => void;
}) {
  const guide = lesson.intermediateGuide!;
  const isPaired = passages.length === 2 && Boolean(guide.pairedMeta);

  const [rootsLensOn, setRootsLensOn] = useState(true);
  const [contextLensOn, setContextLensOn] = useState(false);
  const [interlinearOn, setInterlinearOn] = useState(false);
  const [activeTab, setActiveTab] = useState<0 | 1>(0);
  const [splitView, setSplitView] = useState(false);

  const [activePopup, setActivePopup] = useState<
    | { kind: "root"; entry: LexiconEntry }
    | { kind: "context"; item: ContextHighlight }
    | null
  >(null);

  const featuredSet = useMemo(() => new Set(lesson.featuredStrongs), [lesson.featuredStrongs]);

  const toggleSplit = (next: boolean) => {
    setSplitView(next);
    onSplitLayoutChange?.(next);
  };

  const renderAnnotatedText = (
    text: string,
    verse: BsbVerse,
    block: LoadedPassageBlock,
    usedRootCodes: Set<string>,
    usedContextMatches: Set<string>
  ) => {
    const rootPhrases = rootsLensOn
      ? buildRootPhrasesForVerse(block.interlinearTokens[String(verse.v)], featuredSet, lexicon)
      : [];
    const spans = findHighlights(
      text,
      rootPhrases,
      guide.contextHighlights,
      rootsLensOn,
      contextLensOn,
      usedRootCodes,
      usedContextMatches
    );
    if (spans.length === 0) return text;

    const nodes: React.ReactNode[] = [];
    let pos = 0;
    spans.forEach((sp, si) => {
      if (sp.start > pos) nodes.push(text.slice(pos, sp.start));
      const slice = text.slice(sp.start, sp.end);
      if (sp.kind === "root" && sp.root) {
        const entry = sp.root;
        const selected = activePopup?.kind === "root" && activePopup.entry.code === entry.code;
        nodes.push(
          <button
            key={`r-${verse.v}-${si}-${entry.code}`}
            type="button"
            onClick={() =>
              setActivePopup(selected ? null : { kind: "root", entry })
            }
            className={`inline font-inherit px-0.5 rounded transition cursor-pointer underline decoration-2 underline-offset-4 ${
              selected
                ? "bg-[var(--gold-soft)] decoration-[var(--gold)] text-[var(--ink)]"
                : "decoration-[var(--gold)]/70 hover:bg-[var(--gold-soft)]/55"
            }`}
            title={`Key Root: ${entry.translit} (${entry.code})`}
          >
            {slice}
          </button>
        );
      } else if (sp.kind === "context" && sp.context) {
        const item = sp.context;
        const selected = activePopup?.kind === "context" && activePopup.item.label === item.label;
        nodes.push(
          <button
            key={`c-${verse.v}-${si}-${item.match}`}
            type="button"
            onClick={() =>
              setActivePopup(selected ? null : { kind: "context", item })
            }
            className={`inline font-inherit px-0.5 rounded transition cursor-pointer underline decoration-dotted decoration-2 underline-offset-4 ${
              selected
                ? "bg-[var(--emerald-soft)] decoration-[var(--emerald)] text-[var(--ink)]"
                : "decoration-[var(--emerald)]/80 hover:bg-[var(--emerald-soft)]/60"
            }`}
            title={`Context note: ${item.label}`}
          >
            {slice}
          </button>
        );
      }
      pos = sp.end;
    });
    if (pos < text.length) nodes.push(text.slice(pos));
    return nodes;
  };

  const renderPassageBlock = (
    block: LoadedPassageBlock,
    sideLabel?: string,
    compactHeader = false
  ) => {
    const poetic = passageIsPoetry(block.bookCode, block.chapter, lesson);
    const usedRootCodes = new Set<string>();
    const usedContextMatches = new Set<string>();

    const stanzas = poetic
      ? groupPoeticStanzas(block.verses, guide.stanzas, block.bookCode, block.chapter)
      : [{ verses: block.verses }];

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2">
            {sideLabel && (
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: trackColor }}
              >
                {sideLabel}
              </span>
            )}
            <h2
              className={`font-serif-scripture font-semibold text-[var(--primary)] dark:text-[var(--gold)] ${
                compactHeader ? "text-base" : "text-lg"
              }`}
            >
              {block.label}
            </h2>
            {poetic && (
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border)]">
                Poetry
              </span>
            )}
          </div>
          <Link
            href={`/bible/${block.bookCode}/${block.chapter}`}
            className="text-[11px] text-[var(--ink-muted)] hover:text-[var(--gold)]"
          >
            Full chapter →
          </Link>
        </div>

        {interlinearOn ? (
          <div className="space-y-4">
            {block.verses.map((v) => {
              const interTokens = block.interlinearTokens[String(v.v)] ?? [];
              return (
                <div key={v.v} className="space-y-1">
                  {v.h && (
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] pt-1">
                      {v.h}
                    </div>
                  )}
                  <div className="flex flex-wrap items-start gap-x-2 gap-y-2.5 leading-snug">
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
                      const isFeatured = featuredSet.has(entry.code);
                      return (
                        <button
                          key={ti}
                          type="button"
                          onClick={() => onSelectStrongs(entry.code)}
                          className={`group text-left px-1.5 py-0.5 rounded-md border transition ${
                            isFeatured
                              ? "border-[var(--gold)]/70 bg-[var(--gold-soft)]/50"
                              : "border-transparent hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]/40"
                          }`}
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
                </div>
              );
            })}
          </div>
        ) : poetic ? (
          <div className="space-y-6">
            {stanzas.map((st, si) => (
              <div key={si} className="space-y-2.5">
                {st.label && (
                  <div className="flex items-center gap-2 pt-1">
                    <span className="h-px flex-1 max-w-[20px] bg-[var(--gold)]/60" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                      {st.label}
                    </span>
                    {st.rangeLabel && (
                      <span className="text-[11px] text-[var(--ink-muted)] font-mono">
                        ({st.rangeLabel})
                      </span>
                    )}
                    <span className="h-px flex-1 bg-[var(--border)]" />
                  </div>
                )}
                <div className="space-y-2 pl-1">
                  {st.verses.map((v) => {
                    const lines = splitPoeticLines(v.t);
                    return (
                      <div key={v.v} className="space-y-0.5">
                        {lines.map((ln, li) => (
                          <div
                            key={li}
                            className={`font-serif-scripture text-[1.06rem] leading-[1.7] ${
                              ln.indent === 1 ? "pl-5 sm:pl-8 text-[var(--ink)]/92" : "text-[var(--ink)]"
                            }`}
                          >
                            {li === 0 && (
                              <sup className="text-[10px] font-sans font-bold text-[var(--gold)] mr-1.5">
                                {v.v}
                              </sup>
                            )}
                            {renderAnnotatedText(
                              ln.text,
                              v,
                              block,
                              usedRootCodes,
                              usedContextMatches
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {block.verses.map((v) => (
              <div key={v.v} className="space-y-1">
                {v.h && (
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] pt-2">
                    {v.h}
                  </div>
                )}
                {v.sub && (
                  <div className="text-xs italic text-[var(--ink-muted)]">{v.sub}</div>
                )}
                <p className="font-serif-scripture text-[1.06rem] leading-[1.85]">
                  <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                    {v.v}
                  </sup>
                  {renderAnnotatedText(
                    v.t,
                    v,
                    block,
                    usedRootCodes,
                    usedContextMatches
                  )}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderPopup = () => {
    if (!activePopup) return null;
    if (activePopup.kind === "root") {
      const lx = activePopup.entry;
      return (
        <div className="rounded-xl border border-[var(--gold)]/60 bg-[var(--gold-soft)]/55 p-4 flex items-start justify-between gap-3">
          <div className="space-y-1 text-sm min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xl font-semibold ${
                  lx.lang === "el" ? "font-serif-scripture" : "font-hebrew"
                }`}
                dir={lx.lang === "el" ? "ltr" : "rtl"}
              >
                {lx.lemma}
              </span>
              <span className="italic text-[var(--ink-muted)]">{lx.translit}</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--gold)]">
                {lx.code}
              </span>
            </div>
            <p className="text-[var(--ink)] font-medium capitalize">{lx.gloss}</p>
            {lx.shortDef && (
              <p className="text-xs text-[var(--ink)]/85 leading-relaxed">
                {lx.shortDef}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs">
              <span className="text-[var(--ink-muted)]">
                Occurs {lx.count.toLocaleString()}× in the BSB
              </span>
              <button
                type="button"
                onClick={() => onSelectStrongs(lx.code)}
                className="font-semibold text-[var(--gold)] hover:underline"
              >
                Open full definition &amp; concordance →
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActivePopup(null)}
            className="p-1 rounded-lg hover:bg-[var(--card)]/70 text-[var(--ink-muted)] shrink-0"
            aria-label="Close root card"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      );
    }

    const item = activePopup.item;
    return (
      <div className="rounded-xl border border-[var(--emerald)]/50 bg-[var(--emerald-soft)]/60 p-4 flex items-start justify-between gap-3">
        <div className="space-y-1 text-sm min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--emerald)]">
            {getContextIcon(item.kind)}
            <span>{item.kind}</span>
          </div>
          <div className="font-semibold text-[var(--ink)]">{item.label}</div>
          <p className="text-[var(--ink)]/90 leading-relaxed">
            <RichText text={item.detail} />
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActivePopup(null)}
          className="p-1 rounded-lg hover:bg-[var(--card)]/70 text-[var(--ink-muted)] shrink-0"
          aria-label="Close context card"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="scholar-card overflow-hidden">
      {/* Study Lenses Toggle Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/70 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="h-4 w-4 text-[var(--gold)]" />
          <span>BSB Study Text</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {lesson.featuredStrongs.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setInterlinearOn(false);
                setRootsLensOn((v) => !v);
                if (activePopup?.kind === "root") setActivePopup(null);
              }}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition inline-flex items-center gap-1.5"
              style={
                !interlinearOn && rootsLensOn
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
              Key Roots ({lesson.featuredStrongs.length})
            </button>
          )}

          {guide.contextHighlights.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setInterlinearOn(false);
                setContextLensOn((v) => !v);
                if (activePopup?.kind === "context") setActivePopup(null);
              }}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition inline-flex items-center gap-1.5"
              style={
                !interlinearOn && contextLensOn
                  ? {
                      backgroundColor: "var(--emerald-soft)",
                      borderColor: "var(--emerald)",
                      color: "var(--ink)",
                    }
                  : {
                      backgroundColor: "var(--card)",
                      borderColor: "var(--border)",
                      color: "var(--ink-muted)",
                    }
              }
            >
              <Ruler className="h-3.5 w-3.5" />
              Context &amp; Scale ({guide.contextHighlights.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setInterlinearOn((v) => !v);
              setActivePopup(null);
            }}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition inline-flex items-center gap-1.5"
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
            <Layers className="h-3.5 w-3.5" />
            {interlinearOn ? "Interlinear: ON" : "Interlinear"}
          </button>
        </div>
      </div>

      {/* Inline Lens Explanation Card (sticks cleanly above text when a word/note is tapped) */}
      {!interlinearOn && activePopup && (
        <div className="px-5 pt-4">{renderPopup()}</div>
      )}

      {/* Subtle Lens Hint */}
      {!interlinearOn && (rootsLensOn || contextLensOn) && !activePopup && (
        <div className="px-5 sm:px-6 pt-3 text-[11px] text-[var(--ink-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
          {rootsLensOn && (
            <span>
              <span className="underline decoration-2 decoration-[var(--gold)] underline-offset-2">
                Solid gold
              </span>{" "}
              = Hebrew/Greek root
            </span>
          )}
          {contextLensOn && (
            <span>
              <span className="underline decoration-dotted decoration-2 decoration-[var(--emerald)] underline-offset-2">
                Dotted green
              </span>{" "}
              = measurement, place or custom
            </span>
          )}
        </div>
      )}

      {/* Paired Passage Bridge + Tabs / Split-Screen */}
      {isPaired && guide.pairedMeta ? (
        <div className="p-5 sm:p-6 space-y-5">
          {/* How They Connect Bridge Banner */}
          <div className="rounded-xl border border-[var(--gold)]/45 bg-[var(--gold-soft)]/45 px-4 py-3 flex items-start gap-2.5">
            <Sparkles className="h-4 w-4 text-[var(--gold)] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="text-[var(--ink)] uppercase tracking-wider text-[10px] mr-1.5">
                How They Connect:
              </strong>
              <span className="text-[var(--ink)]/92">
                <RichText text={guide.pairedMeta.connectionNote} />
              </span>
            </div>
          </div>

          {/* Tab Bar + Desktop Side-by-Side Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-1 gap-1">
              <button
                type="button"
                onClick={() => {
                  if (splitView) toggleSplit(false);
                  setActiveTab(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  !splitView && activeTab === 0
                    ? "bg-[var(--card)] text-[var(--ink)] shadow-sm border border-[var(--border)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                1. {guide.pairedMeta.leftLabel}
                <span className="hidden sm:inline font-normal opacity-75">
                  {" "}· {passages[0].label}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (splitView) toggleSplit(false);
                  setActiveTab(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  !splitView && activeTab === 1
                    ? "bg-[var(--card)] text-[var(--ink)] shadow-sm border border-[var(--border)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                2. {guide.pairedMeta.rightLabel}
                <span className="hidden sm:inline font-normal opacity-75">
                  {" "}· {passages[1].label}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleSplit(!splitView)}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                splitView
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              {splitView ? "Side-by-Side: ON" : "Compare Side-by-Side"}
            </button>
          </div>

          {splitView ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="scholar-surface p-4 sm:p-5">
                {renderPassageBlock(passages[0], guide.pairedMeta.leftLabel, true)}
              </div>
              <div className="scholar-surface p-4 sm:p-5">
                {renderPassageBlock(passages[1], guide.pairedMeta.rightLabel, true)}
              </div>
            </div>
          ) : (
            <div>
              {activeTab === 0
                ? renderPassageBlock(passages[0], guide.pairedMeta.leftLabel)
                : renderPassageBlock(passages[1], guide.pairedMeta.rightLabel)}
            </div>
          )}
        </div>
      ) : (
        <div className="p-5 sm:p-7 space-y-7">
          {passages.map((block, bIdx) => (
            <React.Fragment key={bIdx}>
              {renderPassageBlock(block)}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
