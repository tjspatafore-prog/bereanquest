"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Heart,
  Languages,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import type { InlineWordDef, Lesson, StoryBeat } from "@/data/tracks";
import type { BsbVerse, LexiconEntry } from "@/lib/bsb";
import type { LoadedPassageBlock } from "./LessonStudio";
import { extractSpokenBeatText, parseBeatDialogue } from "@/lib/dialogue";
import { RichText } from "./RichText";

type PlaybackRate = 0.9 | 1 | 1.15;
type AudioSource = "idle" | "loading" | "mp3" | "browser";

function useBeatAudio(lessonSlug: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<number, string>>(new Map());
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const activeRunIdRef = useRef(0);

  const [playingBeat, setPlayingBeat] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [source, setSource] = useState<AudioSource>("idle");
  const [rate, setRate] = useState<PlaybackRate>(1);

  const stop = useCallback(() => {
    activeRunIdRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utterRef.current = null;
    setPlayingBeat(null);
    setIsPaused(false);
    setSource("idle");
  }, []);

  useEffect(() => {
    const cache = blobCacheRef.current;
    const runRef = activeRunIdRef;
    return () => {
      runRef.current++;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  const playBrowserSpeech = useCallback(
    (beatIndex: number, text: string, runId: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        stop();
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /(natural|neural|google|samantha|aria|ava)/i.test(v.name)) ??
        voices.find((v) => /^en[-_]/i.test(v.lang));
      if (preferred) utter.voice = preferred;

      utter.onend = () => {
        if (activeRunIdRef.current === runId) {
          setPlayingBeat(null);
          setIsPaused(false);
          setSource("idle");
        }
      };
      utter.onerror = () => {
        if (activeRunIdRef.current === runId) {
          setPlayingBeat(null);
          setIsPaused(false);
          setSource("idle");
        }
      };

      utterRef.current = utter;
      setPlayingBeat(beatIndex);
      setIsPaused(false);
      setSource("browser");
      window.speechSynthesis.speak(utter);
    },
    [rate, stop]
  );

  const togglePlay = useCallback(
    async (beatIndex: number, fallbackText: string) => {
      // If same beat is active, toggle pause/resume
      if (playingBeat === beatIndex && source !== "loading") {
        if (source === "mp3" && audioRef.current) {
          if (isPaused) {
            await audioRef.current.play().catch(() => {});
            setIsPaused(false);
          } else {
            audioRef.current.pause();
            setIsPaused(true);
          }
          return;
        }
        if (source === "browser" && typeof window !== "undefined" && "speechSynthesis" in window) {
          if (isPaused) {
            window.speechSynthesis.resume();
            setIsPaused(false);
          } else {
            window.speechSynthesis.pause();
            setIsPaused(true);
          }
          return;
        }
      }

      // Start fresh on this beat
      stop();
      const runId = activeRunIdRef.current;
      setPlayingBeat(beatIndex);
      setIsPaused(false);
      setSource("loading");

      const playBlobUrl = async (url: string) => {
        if (activeRunIdRef.current !== runId) return;
        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = url;
        audio.playbackRate = rate;
        audio.onended = () => {
          if (activeRunIdRef.current === runId) {
            setPlayingBeat(null);
            setIsPaused(false);
            setSource("idle");
          }
        };
        audio.onerror = () => {
          if (activeRunIdRef.current === runId) {
            playBrowserSpeech(beatIndex, fallbackText, runId);
          }
        };
        setSource("mp3");
        setIsPaused(false);
        await audio.play();
      };

      const cachedUrl = blobCacheRef.current.get(beatIndex);
      if (cachedUrl) {
        try {
          await playBlobUrl(cachedUrl);
          return;
        } catch {
          // fall through to browser speech
        }
      }

      try {
        const res = await fetch(
          `/api/tts?lesson=${encodeURIComponent(lessonSlug)}&beat=${beatIndex}`
        );
        if (activeRunIdRef.current !== runId) return;

        if (res.ok && res.headers.get("content-type")?.includes("audio")) {
          const blob = await res.blob();
          if (activeRunIdRef.current !== runId) return;
          const url = URL.createObjectURL(blob);
          blobCacheRef.current.set(beatIndex, url);
          await playBlobUrl(url);
          return;
        }
      } catch {
        // Fall through smoothly to browser TTS
      }

      if (activeRunIdRef.current === runId) {
        playBrowserSpeech(beatIndex, fallbackText, runId);
      }
    },
    [isPaused, lessonSlug, playBrowserSpeech, playingBeat, rate, source, stop]
  );

  const cycleRate = useCallback(() => {
    setRate((prev) => (prev === 0.9 ? 1 : prev === 1 ? 1.15 : 0.9));
  }, []);

  return { playingBeat, isPaused, source, rate, togglePlay, stop, cycleRate };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderWithInlineWords(
  text: string,
  inlineWords: InlineWordDef[],
  usedKeys: Set<string>,
  activeWord: InlineWordDef | null,
  onToggleWord: (def: InlineWordDef) => void
): React.ReactNode {
  if (!inlineWords.length || !text) return text;

  const candidates = inlineWords
    .filter((w) => w.match.trim().length > 0 && !usedKeys.has(w.match.toLowerCase()))
    .sort((a, b) => b.match.length - a.match.length);

  if (candidates.length === 0) return text;

  const nodes: React.ReactNode[] = [];
  let remaining = text;
  let keyIdx = 0;

  while (remaining.length > 0) {
    let bestIdx = -1;
    let bestLen = 0;
    let bestDef: InlineWordDef | null = null;

    for (const def of candidates) {
      const k = def.match.toLowerCase();
      if (usedKeys.has(k)) continue;
      const re = new RegExp(`(?<![A-Za-z])${escapeRegExp(def.match)}(?![A-Za-z])`, "i");
      const m = re.exec(remaining);
      if (m && (bestIdx === -1 || m.index < bestIdx || (m.index === bestIdx && m[0].length > bestLen))) {
        bestIdx = m.index;
        bestLen = m[0].length;
        bestDef = def;
      }
    }

    if (!bestDef || bestIdx === -1) {
      nodes.push(remaining);
      break;
    }

    if (bestIdx > 0) {
      nodes.push(remaining.slice(0, bestIdx));
    }

    const matchedText = remaining.slice(bestIdx, bestIdx + bestLen);
    usedKeys.add(bestDef.match.toLowerCase());
    const isActive = activeWord?.term === bestDef.term && activeWord?.match === bestDef.match;
    const defRef = bestDef;

    nodes.push(
      <button
        key={`iw-${keyIdx++}-${bestDef.match}`}
        type="button"
        onClick={() => onToggleWord(defRef)}
        className={`inline font-inherit underline decoration-dotted decoration-2 underline-offset-4 rounded px-0.5 transition cursor-pointer ${
          isActive
            ? "bg-[var(--gold-soft)] decoration-[var(--gold)] text-[var(--ink)]"
            : "decoration-[var(--gold)]/75 hover:bg-[var(--gold-soft)]/60"
        }`}
        title={`Tap to define "${defRef.term}"`}
      >
        {matchedText}
      </button>
    );

    remaining = remaining.slice(bestIdx + bestLen);
  }

  return nodes;
}

function getBeatVerses(passages: LoadedPassageBlock[], beat: StoryBeat): {
  verses: BsbVerse[];
  bookName: string;
  chapter: number;
  bookCode: string;
  interlinearTokens: Record<string, [string, string?][]>;
} {
  const block = passages.find(
    (p) => p.bookCode === beat.bookCode && p.chapter === beat.chapter
  );
  const verses = block
    ? block.verses.filter((v) => v.v >= beat.startVerse && v.v <= beat.endVerse)
    : [];
  return {
    verses,
    bookName: block?.bookName ?? beat.bookCode,
    chapter: beat.chapter,
    bookCode: beat.bookCode,
    interlinearTokens: block?.interlinearTokens ?? {},
  };
}

function formatBeatRef(bookName: string, beat: StoryBeat): string {
  return beat.startVerse === beat.endVerse
    ? `${bookName} ${beat.chapter}:${beat.startVerse}`
    : `${bookName} ${beat.chapter}:${beat.startVerse}–${beat.endVerse}`;
}

export function BeginnerStoryReader({
  lesson,
  trackColor,
  passages,
  lexicon,
  onSelectStrongs,
}: {
  lesson: Lesson;
  trackColor: string;
  passages: LoadedPassageBlock[];
  lexicon: Record<string, LexiconEntry>;
  onSelectStrongs: (code: string) => void;
}) {
  const guide = lesson.beginnerGuide!;
  const [mode, setMode] = useState<"guided" | "full">("guided");
  const [activeBeat, setActiveBeat] = useState(0);
  const [interlinearOn, setInterlinearOn] = useState(false);
  const [activeWord, setActiveWord] = useState<InlineWordDef | null>(null);
  const [quickCheckAnswers, setQuickCheckAnswers] = useState<Record<number, number>>({});
  const [visitedBeats, setVisitedBeats] = useState<Set<number>>(() => new Set([0]));
  const touchStartXRef = useRef<number | null>(null);

  const audio = useBeatAudio(lesson.slug);
  const totalBeats = guide.beats.length;

  const goToBeat = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(totalBeats - 1, nextIdx));
      if (clamped !== activeBeat) {
        audio.stop();
        setActiveWord(null);
      }
      setActiveBeat(clamped);
      setVisitedBeats((prev) => {
        if (prev.has(clamped)) return prev;
        const copy = new Set(prev);
        copy.add(clamped);
        return copy;
      });
    },
    [activeBeat, audio, totalBeats]
  );

  const switchMode = (nextMode: "guided" | "full") => {
    audio.stop();
    setActiveWord(null);
    setMode(nextMode);
  };

  const spotlightData = useMemo(() => {
    const sv = guide.spotlightVerse;
    const block = passages.find((p) => p.bookCode === sv.bookCode && p.chapter === sv.chapter);
    const verseObj = block?.verses.find((v) => v.v === sv.verse);
    return {
      ...sv,
      text: verseObj?.t ?? "",
    };
  }, [guide.spotlightVerse, passages]);

  const handleToggleWord = (def: InlineWordDef) => {
    setActiveWord((prev) =>
      prev && prev.term === def.term && prev.match === def.match ? null : def
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta < -60 && activeBeat < totalBeats - 1) {
      goToBeat(activeBeat + 1);
    } else if (delta > 60 && activeBeat > 0) {
      goToBeat(activeBeat - 1);
    }
  };

  const renderCallout = (beat: StoryBeat) => {
    if (!beat.callout) return null;
    const c = beat.callout;
    const isHeart = c.kind === "gods-heart";
    const isFact = c.kind === "did-you-know";
    const Icon = isHeart ? Heart : isFact ? Compass : Lightbulb;

    return (
      <div
        className={`rounded-xl border p-4 flex items-start gap-3 ${
          isHeart
            ? "border-[var(--gold)]/55 bg-[var(--gold-soft)]/70"
            : isFact
            ? "border-[var(--emerald)]/40 bg-[var(--emerald-soft)]/75"
            : "border-[var(--border)] bg-[var(--surface)]/85"
        }`}
      >
        <div
          className={`mt-0.5 shrink-0 h-7 w-7 rounded-full flex items-center justify-center ${
            isHeart
              ? "bg-[var(--gold)]/20 text-[var(--gold)]"
              : isFact
              ? "bg-[var(--emerald)]/20 text-[var(--emerald)]"
              : "bg-[var(--primary)]/15 text-[var(--primary)] dark:text-[var(--gold)]"
          }`}
        >
          <Icon className={`h-4 w-4 ${isHeart ? "fill-current" : ""}`} />
        </div>
        <div className="space-y-0.5 text-sm leading-relaxed">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]/80">
            {c.label}
          </div>
          <p className="text-[var(--ink)]/95">
            <RichText text={c.text} />
          </p>
        </div>
      </div>
    );
  };

  const renderQuickCheck = (beat: StoryBeat, beatIndex: number) => {
    if (!beat.quickCheck) return null;
    const qc = beat.quickCheck;
    const chosen = quickCheckAnswers[beatIndex];
    const answered = chosen !== undefined;
    const isRight = chosen === qc.correctIndex;

    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)] flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> Quick Tap Check
        </div>
        <p className="text-sm font-semibold">
          <RichText text={qc.question} />
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
          {qc.options.map((opt, oi) => {
            let style =
              "border-[var(--border)] bg-[var(--surface)]/50 hover:border-[var(--gold)] text-[var(--ink)]";
            if (answered && oi === qc.correctIndex) {
              style = "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink)] font-medium";
            } else if (answered && oi === chosen && !isRight) {
              style = "border-[var(--terracotta)] bg-red-500/10 text-[var(--ink)]";
            }
            return (
              <button
                key={oi}
                type="button"
                onClick={() =>
                  setQuickCheckAnswers((prev) => ({ ...prev, [beatIndex]: oi }))
                }
                className={`text-left px-3.5 py-2 rounded-lg border text-xs sm:text-sm transition ${style}`}
              >
                <RichText text={opt} />
              </button>
            );
          })}
        </div>
        {answered && (
          <div
            className={`text-xs leading-relaxed p-2.5 rounded-lg flex items-start gap-2 ${
              isRight
                ? "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                : "bg-red-500/10 text-[var(--terracotta)]"
            }`}
          >
            {isRight ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
            )}
            <span className="text-[var(--ink)]">
              <RichText text={qc.feedback} />
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderBeatScripture = (beat: StoryBeat, beatIndex: number) => {
    const info = getBeatVerses(passages, beat);
    const spokenText = extractSpokenBeatText(info.verses);
    const usedInlineKeys = new Set<string>();
    const isThisPlaying = audio.playingBeat === beatIndex;

    const audioControls = (
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => audio.togglePlay(beatIndex, spokenText)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition"
          style={
            isThisPlaying
              ? {
                  backgroundColor: "var(--gold-soft)",
                  borderColor: "var(--gold)",
                  color: "var(--ink)",
                }
              : {
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }
          }
          aria-label={isThisPlaying && !audio.isPaused ? "Pause read-aloud" : "Listen to this scene"}
        >
          {isThisPlaying && audio.source === "loading" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--gold)]" />
          ) : isThisPlaying && !audio.isPaused ? (
            <Pause className="h-3.5 w-3.5 text-[var(--gold)]" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[var(--gold)] fill-current" />
          )}
          <span>
            {isThisPlaying && audio.source === "loading"
              ? "Loading..."
              : isThisPlaying && !audio.isPaused
              ? "Pause"
              : isThisPlaying && audio.isPaused
              ? "Resume"
              : "Listen"}
          </span>
        </button>
        {isThisPlaying && (
          <>
            <button
              type="button"
              onClick={audio.cycleRate}
              className="px-2 py-1.5 rounded-full text-[11px] font-mono font-semibold border border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] transition"
              title="Change reading speed"
            >
              {audio.rate}x
            </button>
            <button
              type="button"
              onClick={audio.stop}
              className="p-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition"
              aria-label="Stop read-aloud"
              title="Stop"
            >
              <Square className="h-3 w-3 fill-current" />
            </button>
          </>
        )}
      </div>
    );

    const scriptLines =
      beat.dialogueMode && !interlinearOn
        ? parseBeatDialogue(info.verses, beat.speakerOverrides)
        : null;

    const showWordPopover =
      activeWord &&
      info.verses.some((v) =>
        new RegExp(`(?<![A-Za-z])${escapeRegExp(activeWord.match)}(?![A-Za-z])`, "i").test(v.t)
      );

    return (
      <div className="space-y-4">
        {/* Scene Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border)]">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
              Scene {beatIndex + 1} of {totalBeats} · {formatBeatRef(info.bookName, beat)}
            </div>
            <h3 className="font-serif-scripture text-xl sm:text-2xl font-semibold text-[var(--ink)]">
              <RichText text={beat.title} />
            </h3>
          </div>
          {audioControls}
        </div>

        {/* Scripture Body */}
        {interlinearOn ? (
          <div className="space-y-4">
            {info.verses.map((v) => {
              const interTokens = info.interlinearTokens[String(v.v)] ?? [];
              if (interTokens.length === 0) {
                return (
                  <p key={v.v} className="font-serif-scripture text-[1.1rem] leading-[1.9]">
                    <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                      {v.v}
                    </sup>
                    {v.t}
                  </p>
                );
              }
              return (
                <div key={v.v} className="flex flex-wrap items-start gap-x-2 gap-y-2.5 leading-snug">
                  <span className="text-xs font-bold text-[var(--gold)] mt-1 mr-0.5">{v.v}</span>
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
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : scriptLines ? (
          <div className="space-y-3">
            {scriptLines.map((line, li) => {
              let lastVerse = -1;
              if (line.kind === "narration") {
                return (
                  <p
                    key={li}
                    className="font-serif-scripture text-[1.05rem] leading-[1.85] text-[var(--ink)]/90"
                  >
                    {line.parts.map((part, pi) => {
                      const showNum = part.verse !== lastVerse;
                      lastVerse = part.verse;
                      return (
                        <React.Fragment key={pi}>
                          {showNum && (
                            <>
                              {pi > 0 && " "}
                              <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1">
                                {part.verse}
                              </sup>
                            </>
                          )}
                          {renderWithInlineWords(
                            part.text,
                            guide.inlineWords,
                            usedInlineKeys,
                            activeWord,
                            handleToggleWord
                          )}
                        </React.Fragment>
                      );
                    })}
                  </p>
                );
              }

              const toneStyles =
                line.speakerTone === "god"
                  ? "border-l-4 border-[var(--gold)] bg-[var(--gold-soft)]/55"
                  : line.speakerTone === "secondary"
                  ? "border-l-4 border-[var(--emerald)]/60 bg-[var(--emerald-soft)]/45"
                  : "border-l-4 border-[var(--primary)]/50 bg-[var(--surface)]/80";

              const badgeColor =
                line.speakerTone === "god"
                  ? "text-[var(--gold)]"
                  : line.speakerTone === "secondary"
                  ? "text-[var(--emerald)]"
                  : "text-[var(--primary)] dark:text-[#93aee8]";

              return (
                <div key={li} className={`rounded-r-xl px-4 py-3 space-y-1 ${toneStyles}`}>
                  {line.speaker && (
                    <div className={`text-[11px] font-bold uppercase tracking-wider ${badgeColor}`}>
                      {line.speaker}
                    </div>
                  )}
                  <p className="font-serif-scripture text-[1.08rem] leading-[1.8] text-[var(--ink)]">
                    {line.parts.map((part, pi) => {
                      const showNum = part.verse !== lastVerse;
                      lastVerse = part.verse;
                      return (
                        <React.Fragment key={pi}>
                          {showNum && (
                            <>
                              {pi > 0 && " "}
                              <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1">
                                {part.verse}
                              </sup>
                            </>
                          )}
                          {renderWithInlineWords(
                            part.text,
                            guide.inlineWords,
                            usedInlineKeys,
                            activeWord,
                            handleToggleWord
                          )}
                        </React.Fragment>
                      );
                    })}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3.5">
            {info.verses.map((v) => (
              <p key={v.v} className="font-serif-scripture text-[1.12rem] leading-[1.9] text-[var(--ink)]">
                <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                  {v.v}
                </sup>
                {renderWithInlineWords(
                  v.t,
                  guide.inlineWords,
                  usedInlineKeys,
                  activeWord,
                  handleToggleWord
                )}
              </p>
            ))}
          </div>
        )}

        {/* Inline Tap-to-Define Popover */}
        {showWordPopover && activeWord && (
          <div className="rounded-xl border border-[var(--gold)]/60 bg-[var(--gold-soft)]/50 p-4 flex items-start justify-between gap-3">
            <div className="space-y-1 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif-scripture font-bold text-[var(--ink)]">
                  {activeWord.term}
                </span>
                {activeWord.strongs && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--ink-muted)]">
                    {activeWord.strongs}
                  </span>
                )}
              </div>
              <p className="text-[var(--ink)]/90 leading-relaxed">{activeWord.definition}</p>
              {activeWord.strongs && (
                <button
                  type="button"
                  onClick={() => onSelectStrongs(activeWord.strongs!)}
                  className="text-xs font-semibold text-[var(--gold)] hover:underline pt-0.5"
                >
                  Open full Hebrew/Greek word study →
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setActiveWord(null)}
              className="p-1 rounded-lg hover:bg-[var(--card)]/70 text-[var(--ink-muted)]"
              aria-label="Close definition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Subtle hint when inline words exist and none is currently open */}
        {!interlinearOn && !activeWord && guide.inlineWords.length > 0 && (
          <p className="text-[11px] text-[var(--ink-muted)] flex items-center gap-1.5">
            <Volume2 className="h-3 w-3 text-[var(--gold)] shrink-0" />
            Tap <span className="underline decoration-dotted decoration-2 decoration-[var(--gold)] underline-offset-2">underlined words</span> for a quick meaning, or press <strong>Listen</strong> to hear this scene read aloud.
          </p>
        )}

        {/* Interleaved Commentary & Quick Check */}
        {renderCallout(beat)}
        {renderQuickCheck(beat, beatIndex)}
      </div>
    );
  };

  const progressPct = Math.round(((activeBeat + 1) / totalBeats) * 100);
  const currentBeat = guide.beats[activeBeat];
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
      {/* Before You Read 1-Sentence Hook */}
      <div className="rounded-2xl border border-[var(--gold)]/45 bg-[var(--gold-soft)]/50 px-5 py-4 flex items-start gap-3">
        <div className="mt-0.5 h-7 w-7 rounded-full bg-[var(--gold)]/20 text-[var(--gold)] flex items-center justify-center shrink-0">
          <BookOpen className="h-4 w-4" />
        </div>
        <div className="space-y-0.5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
            Before You Read
          </div>
          <p className="text-sm sm:text-base font-medium leading-relaxed text-[var(--ink)]">
            <RichText text={guide.beforeYouRead} />
          </p>
        </div>
      </div>

      {/* Mode Switcher + Interlinear Toggle + Scene Progress */}
      <div className="scholar-card overflow-hidden">
        <div className="px-4 sm:px-6 py-3 border-b border-[var(--border)] bg-[var(--surface)]/65 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5">
            <button
              type="button"
              onClick={() => switchMode("guided")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                mode === "guided"
                  ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Guided Story ({totalBeats} scenes)
            </button>
            <button
              type="button"
              onClick={() => switchMode("full")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                mode === "full"
                  ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              Full Passage
            </button>
          </div>

          <div className="flex items-center gap-2">
            {mode === "full" && (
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
                {interlinearOn ? "Interlinear: ON" : "Word-by-Word"}
              </button>
            )}
            {uniqueChapters.length === 1 && (
              <Link
                href={`/bible/${uniqueChapters[0].bookCode}/${uniqueChapters[0].chapter}`}
                className="text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--gold)]"
              >
                Full chapter →
              </Link>
            )}
          </div>
        </div>

        {/* Guided Mode Progress Bar */}
        {mode === "guided" && (
          <div className="h-1.5 bg-[var(--surface)] w-full overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: trackColor }}
            />
          </div>
        )}

        {/* Reader Body */}
        {mode === "guided" ? (
          <div
            className="p-5 sm:p-8 space-y-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Scene Pills */}
            <div className="flex flex-wrap gap-1.5">
              {guide.beats.map((b, i) => {
                const isCurrent = i === activeBeat;
                const isSeen = visitedBeats.has(i);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToBeat(i)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition inline-flex items-center gap-1 ${
                      isCurrent
                        ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                        : isSeen
                        ? "border-[var(--emerald)]/35 bg-[var(--emerald-soft)]/50 text-[var(--emerald)]"
                        : "border-[var(--border)] bg-[var(--surface)]/50 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span>{i + 1}.</span>
                    <span className="max-w-[140px] truncate">{b.title}</span>
                  </button>
                );
              })}
            </div>

            {renderBeatScripture(currentBeat, activeBeat)}

            {/* Stepper Controls */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToBeat(activeBeat - 1)}
                disabled={activeBeat === 0}
                className="btn-outline px-4 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>

              <div className="flex items-center gap-1.5" aria-label="Scene indicator">
                {guide.beats.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToBeat(i)}
                    aria-label={`Go to scene ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === activeBeat
                        ? "w-6 bg-[var(--gold)]"
                        : visitedBeats.has(i)
                        ? "w-2 bg-[var(--emerald)]/70"
                        : "w-2 bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>

              {activeBeat < totalBeats - 1 ? (
                <button
                  type="button"
                  onClick={() => goToBeat(activeBeat + 1)}
                  className="btn-gold px-5 py-2 text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  Next Scene <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href="#spotlight-verse"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--emerald-soft)] text-[var(--emerald)] border border-[var(--emerald)]/40 hover:opacity-90 transition"
                >
                  <CheckCircle2 className="h-4 w-4" /> All Scenes Read ↓
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-8 space-y-10">
            {guide.beats.map((b, i) => (
              <div
                key={i}
                className={i > 0 ? "pt-8 border-t border-[var(--border)]" : ""}
              >
                {renderBeatScripture(b, i)}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Spotlight Verse Anchor Card */}
      {spotlightData.text && (
        <section
          id="spotlight-verse"
          className="rounded-2xl border-2 border-[var(--gold)]/60 bg-gradient-to-br from-[var(--gold-soft)]/75 to-[var(--card)] p-6 sm:p-7 space-y-3"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
            <Sparkles className="h-4 w-4" /> If You Only Remember One Verse Today
          </div>
          <blockquote className="font-serif-scripture text-xl sm:text-2xl leading-relaxed text-[var(--ink)] italic">
            &ldquo;{spotlightData.text}&rdquo;
          </blockquote>
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
            — {spotlightData.label} (BSB)
          </div>
          <p className="text-sm text-[var(--ink)]/90 leading-relaxed pt-1 border-t border-[var(--gold)]/25">
            <RichText text={spotlightData.whyItMatters} />
          </p>
        </section>
      )}
    </div>
  );
}
