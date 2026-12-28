"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Languages,
  ScrollText,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { Lesson } from "@/data/tracks";
import type { LexiconEntry } from "@/lib/bsb";
import type { LoadedPassageBlock } from "./LessonStudio";
import { deterministicShuffle, shortGrammarTag } from "@/lib/scholar-helpers";
import type { ParsedScriptureRef } from "@/lib/scripture-ref";
import { ScholarDiagramCard } from "./ScholarDiagrams";
import { RichText } from "./RichText";

export function ScholarExegesisLab({
  lesson,
  passages,
  lexicon,
  onSelectStrongs,
  onOpenRef,
}: {
  lesson: Lesson;
  passages: LoadedPassageBlock[];
  lexicon: Record<string, LexiconEntry>;
  onSelectStrongs: (code: string) => void;
  onOpenRef: (ref: ParsedScriptureRef) => void;
}) {
  const guide = lesson.scholarGuide!;
  const ribbonRef = useRef<HTMLDivElement | null>(null);

  const initialVerseKey = `${guide.focalVerse.bookCode}:${guide.focalVerse.chapter}:${guide.focalVerse.verse}`;
  const [selectedVerseKey, setSelectedVerseKey] = useState(initialVerseKey);
  const [rtlRibbon, setRtlRibbon] = useState(true);
  const [showFullPassage, setShowFullPassage] = useState(false);
  const [grammarOpen, setGrammarOpen] = useState(true);

  // Detective challenge state
  const [tapModeActive, setTapModeActive] = useState(false);
  const [tapGuessCode, setTapGuessCode] = useState<string | null>(null);

  // Match-pairs state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<Set<string>>(() => new Set());
  const [wrongPairKey, setWrongPairKey] = useState<string | null>(null);

  const allVerseOptions = useMemo(() => {
    const out: {
      key: string;
      label: string;
      bookCode: string;
      bookName: string;
      chapter: number;
      verse: number;
    }[] = [];
    for (const p of passages) {
      for (const v of p.verses) {
        out.push({
          key: `${p.bookCode}:${p.chapter}:${v.v}`,
          label: `${p.bookName} ${p.chapter}:${v.v}`,
          bookCode: p.bookCode,
          bookName: p.bookName,
          chapter: p.chapter,
          verse: v.v,
        });
      }
    }
    return out;
  }, [passages]);

  const activeVerseOpt =
    allVerseOptions.find((o) => o.key === selectedVerseKey) ??
    allVerseOptions.find((o) => o.key === initialVerseKey) ??
    allVerseOptions[0];

  const activeBlock = activeVerseOpt
    ? passages.find(
        (p) => p.bookCode === activeVerseOpt.bookCode && p.chapter === activeVerseOpt.chapter
      )
    : undefined;

  const ribbonTokens = useMemo(() => {
    if (!activeBlock || !activeVerseOpt) return [];
    const rawTokens = activeBlock.interlinearTokens[String(activeVerseOpt.verse)] ?? [];
    return rawTokens.map(([word, strongs], idx) => {
      const entry = strongs ? lexicon[strongs] : null;
      const g = entry
        ? shortGrammarTag(entry.morph, entry.lang, entry.count)
        : { tag: "", isHapax: false };
      return { idx, word, strongs, entry, tag: g.tag, isHapax: g.isHapax };
    });
  }, [activeBlock, activeVerseOpt, lexicon]);

  const isHebrewVerse = ribbonTokens.some(
    (tk) => tk.entry && (tk.entry.lang === "he" || tk.entry.lang === "arc")
  );

  const tapTargetStrongs =
    guide.detective.kind === "tap-word" ? guide.detective.targetStrongs : null;
  const tapSolved = Boolean(tapTargetStrongs && tapGuessCode === tapTargetStrongs);

  const handleRibbonCardClick = (code: string | undefined) => {
    if (!code) return;
    if (tapModeActive && tapTargetStrongs && !tapSolved) {
      setTapGuessCode(code);
      return;
    }
    onSelectStrongs(code);
  };

  // Match-pairs shuffled right column (deterministic for SSR/CSR hydration)
  const shuffledRights = useMemo(() => {
    if (guide.detective.kind !== "match-pairs") return [];
    return deterministicShuffle(
      guide.detective.pairs.map((p) => p.right),
      lesson.id
    );
  }, [guide.detective, lesson.id]);

  const allPairsMatched =
    guide.detective.kind === "match-pairs" &&
    matchedLefts.size === guide.detective.pairs.length;

  const handlePickRight = (rightVal: string) => {
    if (guide.detective.kind !== "match-pairs" || !selectedLeft) return;
    const target = guide.detective.pairs.find((p) => p.left === selectedLeft);
    if (target && target.right === rightVal) {
      setMatchedLefts((prev) => {
        const next = new Set(prev);
        next.add(selectedLeft);
        return next;
      });
      setSelectedLeft(null);
      setWrongPairKey(null);
    } else {
      setWrongPairKey(`${selectedLeft}::${rightVal}`);
    }
  };

  const resetMatchGame = () => {
    setMatchedLefts(new Set());
    setSelectedLeft(null);
    setWrongPairKey(null);
  };

  const focalVerseText = activeBlock?.verses.find(
    (v) => v.v === activeVerseOpt?.verse
  )?.t;

  const candidateRibbonTokens = useMemo(() => {
    if (guide.detective.kind !== "tap-word") return [];
    const block = passages.find(
      (p) =>
        p.bookCode === guide.focalVerse.bookCode && p.chapter === guide.focalVerse.chapter
    );
    const tks = block?.interlinearTokens[String(guide.focalVerse.verse)] ?? [];
    const seen = new Set<string>();
    return tks
      .map(([word, strongs]) => {
        const entry = strongs ? lexicon[strongs] : null;
        return { word, strongs, entry };
      })
      .filter((t): t is { word: string; strongs: string; entry: LexiconEntry } => {
        if (!t.strongs || !t.entry || seen.has(t.strongs)) return false;
        seen.add(t.strongs);
        return true;
      });
  }, [guide.detective, guide.focalVerse, lexicon, passages]);

  return (
    <div className="space-y-5">
      {/* 1. The Exegetical Hook (plain-English breakthrough, zero parenthetical clutter) */}
      <section className="rounded-2xl border border-[var(--gold)]/50 bg-[var(--gold-soft)]/45 px-5 py-4 space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)] flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> The Exegetical Discovery
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink)] font-medium">
          <RichText text={guide.discoveryHook} onScriptureRefClick={onOpenRef} />
        </p>
      </section>

      {/* 2. Interactive Word-by-Word Interlinear Ribbon */}
      <section
        ref={ribbonRef}
        className={`scholar-card overflow-hidden transition ${
          tapModeActive && !tapSolved ? "ring-2 ring-[var(--gold)]" : ""
        }`}
      >
        <div className="px-4 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/75 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <Languages className="h-4 w-4 text-[var(--gold)]" />
            <span>
              Interlinear Ribbon · {activeVerseOpt?.label ?? "Focal Verse"}
            </span>
            {tapModeActive && !tapSolved && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--gold)] text-[#16130d]">
                Tap Target Word
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {isHebrewVerse && (
              <button
                type="button"
                onClick={() => setRtlRibbon((v) => !v)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] transition"
                title="Switch horizontal word order"
              >
                {rtlRibbon ? "Order: RTL (Hebrew)" : "Order: LTR (English)"}
              </button>
            )}
            {activeVerseOpt && (
              <Link
                href={`/bible/${activeVerseOpt.bookCode}/${activeVerseOpt.chapter}`}
                className="text-[11px] text-[var(--ink-muted)] hover:text-[var(--gold)]"
              >
                Full chapter →
              </Link>
            )}
          </div>
        </div>

        {/* Verse selector pills (when passage spans multiple verses) */}
        {allVerseOptions.length > 1 && (
          <div className="px-4 sm:px-5 pt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {allVerseOptions.slice(0, 12).map((opt) => {
              const isFocal = opt.key === initialVerseKey;
              const isSel = opt.key === activeVerseOpt?.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedVerseKey(opt.key)}
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
                    isSel
                      ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                      : "border-[var(--border)] bg-[var(--surface)]/50 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isFocal ? "★ " : ""}
                  {opt.chapter}:{opt.verse}
                </button>
              );
            })}
          </div>
        )}

        {/* Word Cards */}
        <div className="p-4 sm:p-5 space-y-3">
          {ribbonTokens.length > 0 ? (
            <div
              className={`flex flex-wrap gap-2.5 ${
                isHebrewVerse && rtlRibbon ? "flex-row-reverse justify-end" : "justify-start"
              }`}
            >
              {ribbonTokens.map((tk) => {
                const entry = tk.entry;
                const isHeb = entry?.lang === "he" || entry?.lang === "arc";
                const isWrongGuess =
                  tapModeActive && tapGuessCode === tk.strongs && tk.strongs !== tapTargetStrongs;
                const isCorrectGuess =
                  tapSolved && tk.strongs === tapTargetStrongs;
                const isFeatured =
                  Boolean(tk.strongs && lesson.featuredStrongs.includes(tk.strongs));

                if (!entry) {
                  return (
                    <div
                      key={tk.idx}
                      className="min-w-[84px] rounded-xl border border-[var(--border)]/60 bg-[var(--surface)]/30 px-3 py-2.5 text-center flex flex-col justify-end"
                    >
                      <span className="text-xs font-serif-scripture text-[var(--ink-muted)]">
                        {tk.word}
                      </span>
                    </div>
                  );
                }

                return (
                  <button
                    key={tk.idx}
                    type="button"
                    onClick={() => handleRibbonCardClick(entry.code)}
                    className={`min-w-[104px] max-w-[150px] text-center rounded-xl border px-3 py-2.5 transition flex flex-col items-center gap-1 cursor-pointer ${
                      isCorrectGuess
                        ? "border-[var(--emerald)] bg-[var(--emerald-soft)] ring-2 ring-[var(--emerald)]"
                        : isWrongGuess
                        ? "border-[var(--terracotta)] bg-red-500/10"
                        : isFeatured
                        ? "border-[var(--gold)]/70 bg-[var(--gold-soft)]/30 hover:bg-[var(--gold-soft)]/60"
                        : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] hover:bg-[var(--surface)]/70"
                    }`}
                    title={`${entry.translit} (${entry.code}) — click to ${
                      tapModeActive && !tapSolved ? "select answer" : "open full word study"
                    }`}
                  >
                    {/* 1. Original-Language Lemma (strictly isolated bidi) */}
                    <span
                      className={`text-xl sm:text-2xl leading-snug text-[var(--primary)] dark:text-[#93aee8] ${
                        isHeb ? "font-hebrew" : "font-serif-scripture"
                      }`}
                      dir={isHeb ? "rtl" : "ltr"}
                    >
                      <bdi>{entry.lemma}</bdi>
                    </span>

                    {/* 2. Transliteration */}
                    <span className="text-[11px] italic text-[var(--ink-muted)] leading-tight truncate max-w-full">
                      {entry.translit}
                    </span>

                    {/* 3. Grammar Tag + Optional Hapax Badge */}
                    <div className="flex flex-wrap items-center justify-center gap-1">
                      <span className="text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)]">
                        {tk.tag}
                      </span>
                      {tk.isHapax && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40">
                          Hapax
                        </span>
                      )}
                    </div>

                    {/* 4. Surface English Gloss + Strong's */}
                    <span className="text-xs font-medium text-[var(--ink)] leading-tight mt-0.5">
                      {tk.word}
                    </span>
                    <span className="text-[9px] font-mono text-[var(--gold)]">{entry.code}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">
              Interlinear data unavailable for this verse.
            </p>
          )}

          {focalVerseText && (
            <div className="pt-2 border-t border-[var(--border)]/70 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <p className="font-serif-scripture italic text-[var(--ink)]/85 text-sm leading-relaxed">
                &ldquo;{focalVerseText}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setShowFullPassage((v) => !v)}
                className="text-[11px] font-semibold text-[var(--gold)] hover:underline shrink-0"
              >
                {showFullPassage ? "Hide full passage" : "Show full BSB passage"}
              </button>
            </div>
          )}

          {showFullPassage && (
            <div className="pt-3 border-t border-[var(--border)] space-y-4">
              {passages.map((block, bi) => (
                <div key={bi} className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                    {block.label}
                  </div>
                  {block.verses.map((v) => (
                    <p key={v.v} className="font-serif-scripture text-base leading-[1.8]">
                      <sup className="text-[10px] font-sans font-bold text-[var(--gold)] mr-1.5">
                        {v.v}
                      </sup>
                      {v.t}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Side-by-Side Manuscript Witness Card (MT | DSS | LXX | Targum) */}
      {guide.witnessCard && (
        <section className="scholar-card overflow-hidden">
          <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/75 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--terracotta)]">
              <ScrollText className="h-3.5 w-3.5" />
              <span>Manuscript Witnesses · {guide.witnessCard.cruxTitle}</span>
            </div>
            <span className="text-xs font-semibold">
              <RichText text={guide.witnessCard.verseRef} onScriptureRefClick={onOpenRef} />
            </span>
          </div>
          <div
            className={`grid grid-cols-1 ${
              guide.witnessCard.columns.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            } divide-y md:divide-y-0 md:divide-x divide-[var(--border)]`}
          >
            {guide.witnessCard.columns.map((col, ci) => {
              const isRtl = col.dir === "rtl";
              return (
                <div key={ci} className="p-4 space-y-2 flex flex-col">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--gold)]">
                    {col.witness}
                  </div>
                  <div
                    className={`text-xl font-semibold text-[var(--primary)] dark:text-[#93aee8] leading-snug ${
                      isRtl ? "font-hebrew text-right" : "font-serif-scripture"
                    }`}
                    dir={isRtl ? "rtl" : "ltr"}
                  >
                    <bdi>{col.reading}</bdi>
                  </div>
                  <div className="text-xs font-semibold text-[var(--ink)] italic">
                    &ldquo;{col.translation}&rdquo;
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed flex-1">
                    <RichText text={col.note} onScriptureRefClick={onOpenRef} />
                  </p>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-[var(--border)] bg-[var(--gold-soft)]/40 text-xs leading-relaxed text-[var(--ink)]">
            <strong className="uppercase tracking-wider text-[10px] text-[var(--gold)] mr-1.5">
              Textual Synthesis:
            </strong>
            <RichText text={guide.witnessCard.verdict} onScriptureRefClick={onOpenRef} />
          </div>
        </section>
      )}

      {/* 4. Visual Literary Diagram (Chiasm / Consonant Mirror / Acrostic Meter) */}
      {guide.diagram && <ScholarDiagramCard diagram={guide.diagram} onOpenRef={onOpenRef} />}

      {/* 5. Collapsible Grammar & Lexical Lab */}
      <section className="scholar-card overflow-hidden">
        <button
          type="button"
          onClick={() => setGrammarOpen((v) => !v)}
          className="w-full px-5 py-3.5 bg-[var(--surface)]/65 hover:bg-[var(--surface)] transition flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--primary)] dark:text-[var(--gold)]">
            <FlaskConical className="h-4 w-4 text-[var(--gold)]" />
            <span>Grammar &amp; Lexical Lab</span>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-[var(--ink-muted)] transition-transform ${
              grammarOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {grammarOpen && (
          <div className="p-5 border-t border-[var(--border)] space-y-4">
            <div className="space-y-2.5">
              {guide.grammarPoints.map((gp, gi) => (
                <div key={gi} className="scholar-surface p-3.5 space-y-1">
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)]">
                    {gp.tag}
                  </span>
                  <p className="text-sm leading-relaxed text-[var(--ink)]">
                    <RichText text={gp.detail} onScriptureRefClick={onOpenRef} />
                  </p>
                </div>
              ))}
            </div>

            {guide.cognates && guide.cognates.length > 0 && (
              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Comparative Ancient Cognates
                </div>
                <div className="flex flex-wrap gap-2">
                  {guide.cognates.map((cg, ci) => (
                    <div
                      key={ci}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs flex flex-wrap items-center gap-1.5"
                    >
                      <span className="font-bold text-[var(--primary)] dark:text-[#93aee8]">
                        {cg.language}:
                      </span>
                      <span className="italic font-medium text-[var(--ink)]">{cg.term}</span>
                      <span className="text-[var(--ink-muted)]">— {cg.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 6. Interactive Textual Detective Challenge */}
      <section className="rounded-2xl border-2 border-[var(--gold)]/45 bg-[var(--card)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            {guide.detective.kind === "tap-word" ? (
              <Search className="h-4 w-4" />
            ) : (
              <ArrowLeftRight className="h-4 w-4" />
            )}
            <span>
              Textual Detective ·{" "}
              {guide.detective.kind === "tap-word" ? "Tap the Word" : "Match the Pair"}
            </span>
          </div>
          {guide.detective.kind === "tap-word" && !tapSolved && (
            <button
              type="button"
              onClick={() => {
                setSelectedVerseKey(initialVerseKey);
                setTapModeActive((v) => !v);
                ribbonRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="text-xs font-semibold px-3 py-1 rounded-full border border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)] hover:opacity-90 transition"
            >
              {tapModeActive ? "Ribbon Mode Active ✓" : "Tap in Ribbon Above ↑"}
            </button>
          )}
        </div>

        <p className="text-sm sm:text-base font-semibold text-[var(--ink)] leading-snug">
          <RichText text={guide.detective.prompt} onScriptureRefClick={onOpenRef} />
        </p>

        {guide.detective.kind === "tap-word" ? (
          <div className="space-y-3">
            {/* Inline candidate pills for effortless 1-tap play right here too */}
            <div className="flex flex-wrap gap-2">
              {candidateRibbonTokens.map((tk) => {
                const isHeb = tk.entry.lang === "he" || tk.entry.lang === "arc";
                const pickedRight = tapSolved && tk.strongs === tapTargetStrongs;
                const pickedWrong = !tapSolved && tapGuessCode === tk.strongs;
                return (
                  <button
                    key={tk.strongs}
                    type="button"
                    disabled={tapSolved}
                    onClick={() => setTapGuessCode(tk.strongs)}
                    className={`px-3 py-2 rounded-xl border text-xs transition inline-flex items-center gap-2 ${
                      pickedRight
                        ? "border-[var(--emerald)] bg-[var(--emerald-soft)] font-semibold"
                        : pickedWrong
                        ? "border-[var(--terracotta)] bg-red-500/10"
                        : "border-[var(--border)] bg-[var(--surface)]/55 hover:border-[var(--gold)]"
                    }`}
                  >
                    <span
                      className={`text-base font-semibold ${
                        isHeb ? "font-hebrew" : "font-serif-scripture"
                      }`}
                      dir={isHeb ? "rtl" : "ltr"}
                    >
                      <bdi>{tk.entry.lemma}</bdi>
                    </span>
                    <span className="italic text-[var(--ink-muted)]">{tk.entry.translit}</span>
                  </button>
                );
              })}
            </div>

            {tapGuessCode && (
              <div
                className={`text-xs leading-relaxed p-3 rounded-xl flex items-start gap-2 ${
                  tapSolved
                    ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    : "bg-red-500/10 text-[var(--terracotta)]"
                }`}
              >
                {tapSolved ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <span className="text-[var(--ink)]">
                  {tapSolved ? (
                    <RichText text={guide.detective.explanation} onScriptureRefClick={onOpenRef} />
                  ) : (
                    "Not quite that word — look closely at the grammar tag and try another word!"
                  )}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Left Column */}
              <div className="space-y-2">
                {guide.detective.pairs.map((p) => {
                  const matched = matchedLefts.has(p.left);
                  const active = selectedLeft === p.left;
                  return (
                    <button
                      key={p.left}
                      type="button"
                      disabled={matched}
                      onClick={() => {
                        setSelectedLeft(active ? null : p.left);
                        setWrongPairKey(null);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ${
                        matched
                          ? "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink)] opacity-85"
                          : active
                          ? "border-[var(--gold)] bg-[var(--gold-soft)] font-semibold"
                          : "border-[var(--border)] bg-[var(--surface)]/55 hover:border-[var(--gold)]"
                      }`}
                    >
                      {matched && <CheckCircle2 className="h-3.5 w-3.5 inline text-[var(--emerald)] mr-1.5" />}
                      {p.left}
                    </button>
                  );
                })}
              </div>

              {/* Right Column (deterministically shuffled) */}
              <div className="space-y-2">
                {shuffledRights.map((r) => {
                  const owner = guide.detective.kind === "match-pairs"
                    ? guide.detective.pairs.find((p) => p.right === r)
                    : undefined;
                  const matched = Boolean(owner && matchedLefts.has(owner.left));
                  const isWrong = Boolean(selectedLeft && wrongPairKey === `${selectedLeft}::${r}`);
                  return (
                    <button
                      key={r}
                      type="button"
                      disabled={matched || !selectedLeft}
                      onClick={() => handlePickRight(r)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ${
                        matched
                          ? "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink)] opacity-85"
                          : isWrong
                          ? "border-[var(--terracotta)] bg-red-500/10"
                          : selectedLeft
                          ? "border-[var(--gold)]/60 bg-[var(--card)] hover:bg-[var(--gold-soft)]/50 cursor-pointer"
                          : "border-[var(--border)] bg-[var(--surface)]/35 text-[var(--ink-muted)]"
                      }`}
                    >
                      {matched && <CheckCircle2 className="h-3.5 w-3.5 inline text-[var(--emerald)] mr-1.5" />}
                      {r}
                    </button>
                  );
                })}
              </div>
            </div>

            {allPairsMatched ? (
              <div className="text-xs leading-relaxed p-3 rounded-xl bg-[var(--emerald-soft)] flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[var(--emerald)]" />
                  <span className="text-[var(--ink)]">
                    <RichText text={guide.detective.explanation} onScriptureRefClick={onOpenRef} />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={resetMatchGame}
                  className="text-[11px] font-semibold text-[var(--emerald)] hover:underline shrink-0"
                >
                  Reset
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-[var(--ink-muted)]">
                {selectedLeft
                  ? `Now tap the matching item on the right for "${selectedLeft}".`
                  : "Tap an item on the left, then tap its matching stem, gloss, or witness on the right."}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
