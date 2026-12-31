"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Heart,
  Landmark,
  Languages,
  MapPin,
  NotebookPen,
  Ruler,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import type { Lesson } from "@/data/tracks";
import type { BsbVerse, InterlinearToken, LexiconEntry } from "@/lib/bsb";
import { getCodexCardById, getLessonCodexCardIds } from "@/data/god-codex";
import { getLessonLiveItOut } from "@/data/live-it-out";
import { buildCounselorDiscussionCard } from "@/data/crews";
import { AudioListenButton } from "./AudioListenButton";
import { useProgress } from "./Providers";
import { WordStudyDrawer } from "./WordStudyDrawer";
import { PdfDownloadButton } from "./PdfDownloadButton";
import { RichText } from "./RichText";
import { BeginnerStoryReader } from "./BeginnerStoryReader";
import { IntermediateStudyReader } from "./IntermediateStudyReader";
import { AdvancedWorkbenchReader } from "./AdvancedWorkbenchReader";
import { ScholarExegesisLab } from "./ScholarExegesisLab";
import { CrossReferenceDrawer } from "./CrossReferenceDrawer";
import { LessonHighlighter } from "./LessonHighlighter";
import type { ParsedScriptureRef } from "@/lib/scripture-ref";

export interface LoadedPassageBlock {
  label: string;
  bookCode: string;
  bookName: string;
  chapter: number;
  verses: BsbVerse[];
  interlinearTokens: Record<string, InterlinearToken[]>;
}

export interface LoadedCompanionPassage {
  ref: string;
  bookCode: string;
  bookName: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  role: string;
  insight: string;
  verses: BsbVerse[];
}

export function LessonStudio({
  lesson,
  trackColor,
  trackName,
  trackLessonCount,
  passages,
  companionPassages = [],
  lexicon,
  nextLessonSlug,
  nextLessonTitle,
}: {
  lesson: Lesson;
  trackColor: string;
  trackName: string;
  trackLessonCount?: number;
  passages: LoadedPassageBlock[];
  companionPassages?: LoadedCompanionPassage[];
  lexicon: Record<string, LexiconEntry>;
  nextLessonSlug: string | null;
  nextLessonTitle: string | null;
}) {
  const {
    state,
    completeLesson,
    saveNote,
    recordEngagementXp,
    updateReadingComfort,
  } = useProgress();
  const isOriginalLangTrack = lesson.track === "scholar" || lesson.track === "word-study";
  const [interlinearOn, setInterlinearOn] = useState(isOriginalLangTrack);
  const [selectedStrongs, setSelectedStrongs] = useState<string | null>(null);
  const [activeChip, setActiveChip] = useState<number>(0);
  const [showMeta, setShowMeta] = useState(false);
  const [showGroupMode, setShowGroupMode] = useState(false);
  const [intermediateSplit, setIntermediateSplit] = useState(false);
  const [selectedCrossRef, setSelectedCrossRef] = useState<ParsedScriptureRef | null>(null);

  const fontScale = state.readingComfort?.fontScale ?? "normal";
  const relaxedLines = state.readingComfort?.lineHeight === "relaxed";
  const focusMode = Boolean(state.readingComfort?.focusMode);
  const audioEarned = state.audioListenedLessons.includes(lesson.id);
  const reflectionEarned = state.reflectedLessons.includes(lesson.id);
  const liveItOutEarned = state.completedLiveItOut.includes(lesson.id);
  const liveItOutText = getLessonLiveItOut(lesson);
  const codexCards = getLessonCodexCardIds(lesson)
    .map((id) => getCodexCardById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const counselorCard = buildCounselorDiscussionCard(lesson);
  const firstPassageText =
    passages[0]?.verses.map((v) => v.t).join(" ") || lesson.subtitle;
  const comfortClass = `${
    fontScale === "xlarge"
      ? "text-[1.15rem]"
      : fontScale === "large"
      ? "text-[1.07rem]"
      : ""
  } ${relaxedLines ? "leading-[1.95]" : ""}`;

  const isBeginnerGuided = lesson.track === "beginner" && Boolean(lesson.beginnerGuide);
  const isIntermediateGuided =
    lesson.track === "intermediate" && Boolean(lesson.intermediateGuide);
  const isAdvancedWorkbench =
    lesson.track === "advanced" && Boolean(lesson.advancedGuide);
  const isScholarLab = isOriginalLangTrack && Boolean(lesson.scholarGuide);
  const isDeepScholar = Boolean(
    isScholarLab &&
      lesson.scholarGuide?.wordUnpacking?.length &&
      lesson.scholarGuide?.faithSignificance
  );
  const onRefClick =
    isAdvancedWorkbench || isScholarLab
      ? (ref: ParsedScriptureRef) => setSelectedCrossRef(ref)
      : undefined;

  // Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Journal reflection
  const [reflection, setReflection] = useState("");
  const [savedReflection, setSavedReflection] = useState(false);

  const alreadyCompleted = state.completedLessons[lesson.id];
  const allAnswered = lesson.quiz.every((_, idx) => answers[idx] !== undefined);
  const score = lesson.quiz.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitQuiz = async () => {
    setSubmitted(true);
    await completeLesson(lesson.id, score, lesson.quiz.length);
  };

  const handleSaveReflection = async () => {
    if (!reflection.trim()) return;
    await saveNote(`lesson:${lesson.id}`, `Reflection: ${lesson.title}`, reflection.trim());
    await recordEngagementXp(lesson.id, "reflection");
    setSavedReflection(true);
  };

  const chipIcon = (kind: string) => {
    if (kind === "measure") return <Ruler className="h-3.5 w-3.5" />;
    if (kind === "geography") return <MapPin className="h-3.5 w-3.5" />;
    if (kind === "archaeology") return <Landmark className="h-3.5 w-3.5" />;
    if (kind === "word") return <Languages className="h-3.5 w-3.5" />;
    return <Compass className="h-3.5 w-3.5" />;
  };

  return (
    <div className={`mx-auto ${focusMode ? "max-w-3xl" : "max-w-6xl"} px-4 sm:px-6 py-8 sm:py-10 space-y-8 transition-all`}>
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={lesson.archived ? "/archive" : `/tracks/${lesson.track}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />{" "}
          {lesson.archived ? "Back to Lesson Archive" : `Back to ${trackName} Track`}
        </Link>
        {alreadyCompleted && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Completed (Best quiz: {alreadyCompleted.quizScore}/{alreadyCompleted.quizTotal})
          </span>
        )}
      </div>

      {/* Reading Comfort, Universal Audio & Counselor Group Bar */}
      <div className="scholar-surface px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <AudioListenButton
            ttsUrl={`/api/tts?lesson=${encodeURIComponent(lesson.slug)}&passage=0`}
            fallbackText={`${lesson.title}. ${firstPassageText}`}
            label={audioEarned ? "Listen Again" : "Listen (+15 XP)"}
            compact
            autoHighlight={
              state.learningStyle === "listen" || Boolean(state.readingComfort?.autoAudio)
            }
            onListened={() => recordEngagementXp(lesson.id, "audio")}
          />
          {(lesson.track === "beginner" || lesson.track === "intermediate") && (
            <button
              type="button"
              onClick={() => setShowGroupMode((v) => !v)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition inline-flex items-center gap-1.5 cursor-pointer ${
                showGroupMode
                  ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:border-[var(--gold)]"
              }`}
            >
              <Users className="h-3.5 w-3.5 text-[var(--gold)]" />
              <span>{showGroupMode ? "Hide Group Mode" : "Lead With a Group"}</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--ink-muted)] mr-1 hidden sm:inline">
            Comfort
          </span>
          {(["normal", "large", "xlarge"] as const).map((sz, i) => (
            <button
              type="button"
              key={sz}
              onClick={() => updateReadingComfort({ fontScale: sz })}
              className={`px-2 py-1 rounded-md border font-bold cursor-pointer ${
                fontScale === sz
                  ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)]"
              }`}
              title={`Text size: ${sz}`}
            >
              {i === 0 ? "A" : i === 1 ? "A+" : "A++"}
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              updateReadingComfort({ lineHeight: relaxedLines ? "normal" : "relaxed" })
            }
            className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer ${
              relaxedLines
                ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)]"
            }`}
          >
            Airy
          </button>
          <button
            type="button"
            onClick={() => updateReadingComfort({ focusMode: !focusMode })}
            className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer ${
              focusMode
                ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)]"
            }`}
          >
            Focus
          </button>
        </div>
      </div>

      {/* Counselor / Cabin Group Discussion Mode */}
      {showGroupMode && (
        <section className="rounded-2xl border-2 border-[var(--primary)]/35 bg-[var(--card)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--primary)] dark:text-[var(--gold)]">
              <Users className="h-4 w-4" /> Counselor &amp; Small-Group Guide
            </div>
            <span className="text-xs text-[var(--ink-muted)]">
              ~{counselorCard.estimatedMinutes} min · {counselorCard.passageSummary}
            </span>
          </div>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            <strong className="text-[var(--ink)]">Open with:</strong> {counselorCard.storyFocus}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {counselorCard.discussionQuestions.map((q, idx) => (
              <div key={idx} className="scholar-surface p-3.5 text-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--gold)] block mb-1">
                  Discussion Question {idx + 1}
                </span>
                {q}
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-[var(--emerald-soft)]/55 border border-[var(--emerald)]/30 p-3.5 text-xs sm:text-sm italic">
            <strong className="not-italic text-[var(--emerald)] block mb-0.5 text-[10px] uppercase tracking-widest">
              Closing Group Prayer
            </strong>
            {counselorCard.closingPrayer}
          </div>
        </section>
      )}

      <div className={comfortClass}>
      <LessonHighlighter lesson={lesson} trackName={trackName}>
      {/* Header Banner */}
      <div className="scholar-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className="font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
              style={{ backgroundColor: trackColor }}
            >
              {lesson.archived ? `${trackName} Archive · #${lesson.order}` : `${trackName} · Lesson ${lesson.order}`}
            </span>
            {isIntermediateGuided && trackLessonCount ? (
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-muted)]">
                Lesson {lesson.order} of {trackLessonCount}
              </span>
            ) : null}
            {lesson.archived && (
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-[var(--surface)] text-[var(--ink-muted)]">
                Archived Bonus · Full XP
              </span>
            )}
            {lesson.arcName && (
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                {lesson.arcName} {lesson.arcPart ? `· ${lesson.arcPart}` : ""}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
              <Clock className="h-3.5 w-3.5" /> {lesson.estimatedMinutes} min
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" /> +{lesson.xpReward} XP (+25 perfect quiz)
            </span>
          </div>
          <PdfDownloadButton
            href={`/api/pdf/lesson/${lesson.slug}`}
            label="Download PDF"
            loadingLabel="Building PDF..."
            fallbackFilename={`BereanQuest-Lesson-${lesson.order}.pdf`}
          />
        </div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {lesson.unit}
        </div>
        <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold leading-tight">
          <RichText text={lesson.title} />
        </h1>
        <p className="text-[var(--ink-muted)] text-base leading-relaxed">
          <RichText text={lesson.subtitle} />
        </p>

        {/* Historical Context Metadata Strip (collapsible on Beginner & 1-line breadcrumb on Intermediate) */}
        {isBeginnerGuided ? (
          <div className="pt-1 space-y-3">
            <button
              type="button"
              onClick={() => setShowMeta((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border)] bg-[var(--surface)]/75 hover:border-[var(--gold)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition"
            >
              <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" />
              <span>
                {lesson.historicalContext.region} · {lesson.historicalContext.era}
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[var(--gold)]">
                {showMeta ? "Hide" : "Details"}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showMeta ? "rotate-180" : ""}`}
              />
            </button>
            {showMeta && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Era</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.era}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Date</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.date}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Author</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.author}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Region</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.region}</div>
                </div>
              </div>
            )}
          </div>
        ) : isIntermediateGuided && lesson.intermediateGuide ? (
          <div className="pt-1 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <Compass className="h-3.5 w-3.5 text-[var(--primary)] dark:text-[var(--gold)] shrink-0" />
                <span className="font-bold text-[var(--primary)] dark:text-[var(--gold)]">
                  {lesson.intermediateGuide.eraShort}
                </span>
                <span className="text-[var(--ink-muted)]">•</span>
                <span className="font-semibold text-[var(--ink)]">
                  {lesson.intermediateGuide.dateShort}
                </span>
                <span className="text-[var(--ink-muted)] hidden sm:inline">•</span>
                <span className="text-[var(--ink-muted)] w-full sm:w-auto pl-5 sm:pl-0">
                  {lesson.intermediateGuide.chronologicalCue}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowMeta((v) => !v)}
                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-[var(--gold)] hover:opacity-80 shrink-0 ml-auto"
              >
                {showMeta ? "Hide Details" : "Author & Region"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showMeta ? "rotate-180" : ""}`}
                />
              </button>
            </div>
            {showMeta && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Era</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.era}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Date</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.date}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Author</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.author}</div>
                </div>
                <div className="scholar-surface p-3">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Region</div>
                  <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.region}</div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="scholar-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Era</div>
              <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.era}</div>
            </div>
            <div className="scholar-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Date</div>
              <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.date}</div>
            </div>
            <div className="scholar-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Author</div>
              <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.author}</div>
            </div>
            <div className="scholar-surface p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Region</div>
              <div className="text-xs font-semibold mt-0.5">{lesson.historicalContext.region}</div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area: Guided Story Reader for Beginner vs Split Study Desk for Other Tracks */}
      {isBeginnerGuided ? (
        <div className="space-y-6">
          <BeginnerStoryReader
            lesson={lesson}
            trackColor={trackColor}
            passages={passages}
            lexicon={lexicon}
            onSelectStrongs={setSelectedStrongs}
          />

          {/* Collapsible Dig Deeper Section (keeps all rich context available without clutter) */}
          <details className="scholar-card group overflow-hidden">
            <summary className="px-5 py-4 cursor-pointer list-none flex items-center justify-between gap-3 hover:bg-[var(--surface)]/50 transition select-none">
              <div className="flex items-center gap-2.5">
                <Landmark className="h-4 w-4 text-[var(--gold)]" />
                <span className="font-serif-scripture text-lg font-semibold">
                  Dig Deeper (Optional)
                </span>
                <span className="text-xs text-[var(--ink-muted)] hidden sm:inline">
                  Culture notes, archaeology &amp; full verse commentary
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-6 pt-2 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-serif-scripture text-base font-semibold">
                  Verse-by-Verse Notes
                </h3>
                {lesson.verseCommentary.map((c, idx) => (
                  <div key={idx} className="scholar-surface p-4 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                      {c.ref}
                    </div>
                    <p className="text-sm leading-relaxed">
                      <RichText text={c.note} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-5 space-y-4">
                {lesson.contextChips.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="font-serif-scripture text-base font-semibold">
                      Units, Geography &amp; Culture
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {lesson.contextChips.map((chip, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveChip(idx)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition"
                          style={
                            activeChip === idx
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
                          {chipIcon(chip.kind)}
                          {chip.label}
                        </button>
                      ))}
                    </div>
                    <div className="scholar-surface p-3.5 text-sm leading-relaxed">
                      <div className="text-[10px] uppercase tracking-wider font-bold text-[var(--gold)] mb-1">
                        {lesson.contextChips[activeChip]?.kind}
                      </div>
                      <RichText
                  text={lesson.contextChips[activeChip]?.detail}
                  onScriptureRefClick={onRefClick}
                />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <h3 className="font-serif-scripture text-base font-semibold">
                    Setting &amp; Archaeology
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    <RichText text={lesson.historicalContext.setting} />
                  </p>
                  <div className="scholar-surface p-3.5 text-xs leading-relaxed">
                    <strong className="text-[var(--ink)] block mb-1">
                      Archaeological &amp; Literary Note
                    </strong>
                    <RichText text={lesson.historicalContext.archaeologyNote} />
                  </div>
                  <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] list-disc pl-4">
                    {lesson.historicalContext.culturalInsights.map((ci, i) => (
                      <li key={i} className="leading-relaxed">
                        <RichText text={ci} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </details>
        </div>
      ) : isIntermediateGuided && intermediateSplit ? (
      <div className="space-y-6">
        <IntermediateStudyReader
          lesson={lesson}
          trackColor={trackColor}
          passages={passages}
          lexicon={lexicon}
          onSelectStrongs={setSelectedStrongs}
          onSplitLayoutChange={setIntermediateSplit}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {(lesson.lookCloserPrompt || lesson.track === "intermediate") && (
              <div className="rounded-2xl border border-[var(--gold)]/45 bg-[var(--surface)]/80 p-5 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                  Look Closer · Observe Before Reading Notes
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink)]/90 italic">
                  <RichText
                    text={
                      lesson.lookCloserPrompt ??
                      "Pause over the verses above before reading the commentary: What is the main action God takes here, and which word or promise stands out most to you?"
                    }
                  />
                </p>
              </div>
            )}
            <div className="scholar-card p-6 space-y-4">
              <h3 className="font-serif-scripture text-xl font-semibold">Verse-by-Verse Commentary</h3>
              <div className="space-y-3">
                {lesson.verseCommentary.map((c, idx) => (
                  <div key={idx} className="scholar-surface p-4 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                      {c.ref}
                    </div>
                    <p className="text-sm leading-relaxed">
                      <RichText text={c.note} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <aside className="lg:col-span-5 space-y-5">
            {lesson.contextChips.length > 0 && (
              <div className="scholar-card p-5 space-y-3.5">
                <h3 className="font-serif-scripture text-lg font-semibold">
                  Units, Geography &amp; Culture Notes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {lesson.contextChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveChip(idx)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition"
                      style={
                        activeChip === idx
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
                      {chipIcon(chip.kind)}
                      {chip.label}
                    </button>
                  ))}
                </div>
                <div className="scholar-surface p-4 text-sm leading-relaxed">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-[var(--gold)] mb-1">
                    {lesson.contextChips[activeChip]?.kind}
                  </div>
                  <RichText
                  text={lesson.contextChips[activeChip]?.detail}
                  onScriptureRefClick={onRefClick}
                />
                </div>
              </div>
            )}
            {lesson.featuredStrongs.length > 0 && (
              <div className="scholar-card p-5 space-y-3">
                <h3 className="font-serif-scripture text-lg font-semibold flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[var(--gold)]" /> Key Hebrew / Greek Roots
                </h3>
                <div className="space-y-2">
                  {lesson.featuredStrongs.map((code) => {
                    const lx = lexicon[code];
                    if (!lx) return null;
                    return (
                      <button
                        key={code}
                        onClick={() => setSelectedStrongs(code)}
                        className="w-full text-left scholar-surface p-3 hover:border-[var(--gold)] transition flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-[var(--gold)]">
                              {code}
                            </span>
                            <span className="text-xs italic text-[var(--ink-muted)] truncate">
                              {lx.translit}
                            </span>
                          </div>
                          <div className="text-sm font-medium capitalize truncate">
                            {lx.gloss || "Inspect word"}
                          </div>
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
                    );
                  })}
                </div>
              </div>
            )}
            <div className="scholar-card p-5 space-y-3">
              <h3 className="font-serif-scripture text-lg font-semibold flex items-center gap-2">
                <Landmark className="h-4 w-4 text-[var(--gold)]" /> Setting &amp; Archaeology
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                <RichText text={lesson.historicalContext.setting} />
              </p>
              <div className="scholar-surface p-3.5 text-xs leading-relaxed">
                <strong className="text-[var(--ink)] block mb-1">Archaeological &amp; Literary Note</strong>
                <RichText text={lesson.historicalContext.archaeologyNote} />
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] list-disc pl-4">
                {lesson.historicalContext.culturalInsights.map((ci, i) => (
                  <li key={i} className="leading-relaxed">
                    <RichText text={ci} />
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Scripture Pane */}
        <div className="lg:col-span-7 space-y-5">
          {isIntermediateGuided ? (
            <IntermediateStudyReader
              lesson={lesson}
              trackColor={trackColor}
              passages={passages}
              lexicon={lexicon}
              onSelectStrongs={setSelectedStrongs}
              onSplitLayoutChange={setIntermediateSplit}
            />
          ) : isAdvancedWorkbench ? (
            <AdvancedWorkbenchReader
              lesson={lesson}
              trackColor={trackColor}
              passages={passages}
              lexicon={lexicon}
              onSelectStrongs={setSelectedStrongs}
              onOpenRef={setSelectedCrossRef}
            />
          ) : isScholarLab ? (
            <ScholarExegesisLab
              lesson={lesson}
              passages={passages}
              companionPassages={companionPassages}
              lexicon={lexicon}
              mode={lesson.track === "word-study" ? "word-study" : "scholar"}
              onSelectStrongs={setSelectedStrongs}
              onOpenRef={setSelectedCrossRef}
            />
          ) : (
          <div className="scholar-card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen className="h-4 w-4 text-[var(--gold)]" />
                Berean Standard Bible (BSB)
              </div>
              <button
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
                {interlinearOn ? "Hebrew/Greek Interlinear: ON" : "Enable Interlinear Words"}
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-7">
              {passages.map((block, bIdx) => (
                <div key={bIdx} className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--border)]">
                    <h2 className="font-serif-scripture text-lg font-semibold text-[var(--primary)] dark:text-[var(--gold)]">
                      {block.label}
                    </h2>
                    <Link
                      href={`/bible/${block.bookCode}/${block.chapter}`}
                      className="text-[11px] text-[var(--ink-muted)] hover:text-[var(--gold)]"
                    >
                      Read full chapter →
                    </Link>
                  </div>

                  {block.verses.map((v) => {
                    const interTokens = block.interlinearTokens[String(v.v)] ?? [];
                    return (
                      <div key={v.v} className="space-y-1">
                        {v.h && (
                          <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)] pt-2">
                            {v.h}
                          </div>
                        )}
                        {v.sub && (
                          <div className="text-xs italic text-[var(--ink-muted)]">{v.sub}</div>
                        )}
                        {interlinearOn && interTokens.length > 0 ? (
                          <div className="flex flex-wrap items-start gap-x-2 gap-y-2.5 leading-snug pt-1">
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
                                  onClick={() => setSelectedStrongs(entry.code)}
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
                        ) : (
                          <p className="font-serif-scripture text-[1.08rem] leading-[1.85]">
                            <sup className="text-[11px] font-sans font-bold text-[var(--gold)] mr-1.5">
                              {v.v}
                            </sup>
                            {v.t}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          )}

          {/* Look Closer Observation Prompt (teaches active reading before commentary!) */}
          {(lesson.lookCloserPrompt ||
            lesson.track === "beginner" ||
            lesson.track === "intermediate") && (
            <div className="rounded-2xl border border-[var(--gold)]/45 bg-[var(--surface)]/80 p-5 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
                Look Closer · Observe Before Reading Notes
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink)]/90 italic">
                <RichText
                  text={
                    lesson.lookCloserPrompt ??
                    "Pause over the verses above before reading the commentary: What is the main action God takes here, and which word or promise stands out most to you?"
                  }
                />
              </p>
            </div>
          )}

          {/* Verse-by-Verse Commentary (hidden when replaced by Deep 6-Part Word Unpacking) */}
          {!isDeepScholar && (
          <div className="scholar-card p-6 space-y-4">
            <h3 className="font-serif-scripture text-xl font-semibold">Verse-by-Verse Commentary</h3>
            <div className="space-y-3">
              {lesson.verseCommentary.map((c, idx) => (
                <div key={idx} className="scholar-surface p-4 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] dark:text-[var(--gold)]">
                    <RichText text={c.ref} onScriptureRefClick={onRefClick} />
                  </div>
                  <p className="text-sm leading-relaxed">
                    <RichText text={c.note} onScriptureRefClick={onRefClick} />
                  </p>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>

        {/* Context Sidebar */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Interactive Context Chips */}
          {lesson.contextChips.length > 0 && (
            <div className="scholar-card p-5 space-y-3.5">
              <h3 className="font-serif-scripture text-lg font-semibold">
                Units, Geography & Culture Notes
              </h3>
              <div className="flex flex-wrap gap-2">
                {lesson.contextChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveChip(idx)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition"
                    style={
                      activeChip === idx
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
                    {chipIcon(chip.kind)}
                    {chip.label}
                  </button>
                ))}
              </div>
              <div className="scholar-surface p-4 text-sm leading-relaxed">
                <div className="text-[10px] uppercase tracking-wider font-bold text-[var(--gold)] mb-1">
                  {lesson.contextChips[activeChip]?.kind}
                </div>
                <RichText
                  text={lesson.contextChips[activeChip]?.detail}
                  onScriptureRefClick={onRefClick}
                />
              </div>
            </div>
          )}

          {/* Featured Strong's Word Studies (hidden on Beginner to keep onboarding calm & jargon-free) */}
          {lesson.track !== "beginner" && lesson.featuredStrongs.length > 0 && (
            <div className="scholar-card p-5 space-y-3">
              <h3 className="font-serif-scripture text-lg font-semibold flex items-center gap-2">
                <Languages className="h-4 w-4 text-[var(--gold)]" /> Key Hebrew / Greek Roots
              </h3>
              <div className="space-y-2">
                {lesson.featuredStrongs.map((code) => {
                  const lx = lexicon[code];
                  if (!lx) return null;
                  return (
                    <button
                      key={code}
                      onClick={() => setSelectedStrongs(code)}
                      className="w-full text-left scholar-surface p-3 hover:border-[var(--gold)] transition flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[var(--gold)]">
                            {code}
                          </span>
                          <span className="text-xs italic text-[var(--ink-muted)] truncate">
                            {lx.translit}
                          </span>
                        </div>
                        <div className="text-sm font-medium capitalize truncate">
                          {lx.gloss || "Inspect word"}
                        </div>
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
                  );
                })}
              </div>
            </div>
          )}

          {/* Archaeology & Culture */}
          <div className="scholar-card p-5 space-y-3">
            <h3 className="font-serif-scripture text-lg font-semibold flex items-center gap-2">
              <Landmark className="h-4 w-4 text-[var(--gold)]" /> Setting & Archaeology
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              <RichText text={lesson.historicalContext.setting} onScriptureRefClick={onRefClick} />
            </p>
            <div className="scholar-surface p-3.5 text-xs leading-relaxed">
              <strong className="text-[var(--ink)] block mb-1">Archaeological & Literary Note</strong>
              <RichText text={lesson.historicalContext.archaeologyNote} onScriptureRefClick={onRefClick} />
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] list-disc pl-4">
              {lesson.historicalContext.culturalInsights.map((ci, i) => (
                <li key={i} className="leading-relaxed">
                  <RichText text={ci} onScriptureRefClick={onRefClick} />
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      )}

      {/* What We Learned About God's Character Recap */}
      <section className="rounded-2xl border-2 border-[var(--gold)]/50 bg-[var(--gold-soft)]/55 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
          <Heart className="h-4 w-4 fill-current" /> What We Learned About God&apos;s Character
        </div>
        <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold">
          <RichText text={lesson.godCharacterRecap.headline} />
        </h2>
        <div className="flex flex-wrap gap-2">
          {lesson.godCharacterRecap.attributes.map((attr) => (
            <span
              key={attr}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--gold)]/40 text-[var(--ink)]"
            >
              {attr}
            </span>
          ))}
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink)]/90">
          <RichText text={lesson.godCharacterRecap.summary} onScriptureRefClick={onRefClick} />
        </p>
        {codexCards.length > 0 && (
          <div className="pt-2 border-t border-[var(--gold)]/30 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[var(--ink-muted)]">Codex Cards:</span>
            {codexCards.map((card) => (
              <Link
                key={card.id}
                href={`/codex?card=${card.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold border border-[var(--gold)]/50 bg-[var(--card)] hover:border-[var(--gold)] transition"
              >
                <Sparkles className="h-3 w-3 text-[var(--gold)]" />
                <span>{card.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>
      </LessonHighlighter>
      </div>

      {/* Live It Out Today (+25 XP Heart Challenge) */}
      <section className="scholar-card p-5 sm:p-6 border-l-4 border-l-[var(--emerald)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--emerald)]">
            <Heart className="h-3.5 w-3.5" /> Live It Out Today
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink)]">
            {liveItOutText}
          </p>
        </div>
        <button
          type="button"
          onClick={() => recordEngagementXp(lesson.id, "live_it_out")}
          className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition cursor-pointer ${
            liveItOutEarned
              ? "bg-[var(--emerald-soft)] text-[var(--emerald)] border border-[var(--emerald)]/40"
              : "btn-primary"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{liveItOutEarned ? "Lived It Out · +25 XP" : "I'll Do This (+25 XP)"}</span>
        </button>
      </section>

      {/* Knowledge Check Quiz */}
      <section className="scholar-card p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
            Check What Stuck · Zero-Shame Practice
          </p>
          <h2 className="font-serif-scripture text-2xl font-semibold mt-0.5">
            Finish &amp; Claim +{lesson.xpReward} XP
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Wrong answers never punish your streak—you earn full quest XP for showing up, plus +25 bonus XP for a perfect check.
          </p>
        </div>

        <div className="space-y-6">
          {lesson.quiz.map((q, qIdx) => {
            const chosen = answers[qIdx];
            const isRight = chosen === q.correctIndex;
            return (
              <div key={qIdx} className="space-y-2.5">
                {q.kind && (
                  <span
                    className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      q.kind === "connection" || q.kind === "hermeneutics"
                        ? "border-[var(--emerald)]/45 bg-[var(--emerald-soft)]/70 text-[var(--emerald)]"
                        : "border-[var(--gold)]/45 bg-[var(--gold-soft)]/60 text-[var(--gold)]"
                    }`}
                  >
                    {q.kind === "connection"
                      ? "Connect the Dots"
                      : q.kind === "typology"
                      ? "Typology & Structure"
                      : q.kind === "hermeneutics"
                      ? "Hermeneutics Check"
                      : "Context & Observation"}
                  </span>
                )}
                <p className="font-semibold text-sm sm:text-base">
                  {qIdx + 1}. <RichText text={q.prompt} />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const selected = chosen === oIdx;
                    let borderStyle = "border-[var(--border)] bg-[var(--surface)]/50";
                    if (submitted && oIdx === q.correctIndex) {
                      borderStyle = "border-[var(--emerald)] bg-[var(--emerald-soft)]";
                    } else if (submitted && selected && !isRight) {
                      borderStyle = "border-[var(--terracotta)] bg-red-500/10";
                    } else if (selected) {
                      borderStyle = "border-[var(--gold)] bg-[var(--gold-soft)]";
                    }
                    return (
                      <button
                        key={oIdx}
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`text-left px-4 py-3 rounded-xl border text-sm transition ${borderStyle}`}
                      >
                        <RichText text={opt} />
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div
                    className={`text-xs p-3 rounded-lg flex items-start gap-2 ${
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
                    <span className="leading-relaxed text-[var(--ink)]">
                      <RichText text={q.explanation} onScriptureRefClick={onRefClick} />
                      {q.connectionRef && (
                        onRefClick ? (
                          <span className="ml-1.5 font-semibold text-[var(--emerald)]">
                            (Cross-reference:{" "}
                            <RichText text={q.connectionRef} onScriptureRefClick={onRefClick} />)
                          </span>
                        ) : (
                          <span className="ml-1.5 font-semibold text-[var(--emerald)]">
                            (Cross-reference: {q.connectionRef})
                          </span>
                        )
                      )}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]">
          {!submitted ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={!allAnswered}
              className="btn-primary px-6 py-2.5 text-sm disabled:opacity-40"
            >
              Submit Quiz & Claim XP
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-sm">
                Score: {score}/{lesson.quiz.length}
                {score === lesson.quiz.length && " — Perfect bonus (+25 XP)!"}
              </span>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setAnswers({});
                }}
                className="btn-outline px-4 py-2 text-xs"
              >
                Retake Quiz
              </button>
            </div>
          )}

          {nextLessonSlug && (
            <Link
              href={`/lessons/${nextLessonSlug}`}
              className="btn-gold px-5 py-2.5 text-sm inline-flex items-center gap-2"
            >
              Next: {nextLessonTitle} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Reflection Prompt -> Journal */}
      <section className="scholar-card p-6 space-y-3">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-5 w-5 text-[var(--gold)]" />
          <h3 className="font-serif-scripture text-xl font-semibold">Reflection & Study Journal</h3>
        </div>
        <p className="text-sm text-[var(--ink-muted)] italic">
          <RichText text={lesson.reflectionPrompt} />
        </p>
        <textarea
          value={reflection}
          onChange={(e) => {
            setReflection(e.target.value);
            setSavedReflection(false);
          }}
          rows={3}
          placeholder="Write your thoughts, questions, or prayer here..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 p-3 text-sm focus:outline-none focus:border-[var(--gold)]"
        />
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={handleSaveReflection}
            disabled={!reflection.trim()}
            className="btn-outline px-4 py-2 text-xs font-semibold disabled:opacity-40 cursor-pointer"
          >
            {savedReflection
              ? reflectionEarned
                ? "✓ Saved to My Stones (+20 XP)"
                : "✓ Saved to My Stones"
              : reflectionEarned
              ? "Save Reflection"
              : "Save Reflection (+20 XP)"}
          </button>
          <Link href="/journal" className="text-xs text-[var(--gold)] hover:underline">
            View My Stones →
          </Link>
        </div>
      </section>

      <WordStudyDrawer strongsCode={selectedStrongs} onClose={() => setSelectedStrongs(null)} />
      <CrossReferenceDrawer
        reference={selectedCrossRef}
        onClose={() => setSelectedCrossRef(null)}
      />
    </div>
  );
}
