"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookMarked,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Heart,
  Highlighter,
  NotebookPen,
  Plus,
  Search,
  Sparkles,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useProgress } from "@/components/Providers";
import { LESSONS } from "@/data/tracks";
import { computeCodexProgress } from "@/data/god-codex";
import {
  formatNoteRefLabel,
  HIGHLIGHT_COLOR_META,
  parseHighlightsFromContent,
  parseLessonHighlightRefKey,
  removeHighlightItem,
  serializeHighlightsToContent,
} from "@/lib/highlights";
import { formatDateShort } from "@/lib/utils";

const JOURNAL_META_KEY = "bereanquest_journal_meta_v1";
const PRESET_TAGS = ["faith", "covenant", "grace", "word-study", "prayer", "prophecy"];

interface NoteMeta {
  tags: string[];
  pinned: boolean;
}

type NoteMetaMap = Record<string, NoteMeta>;

function loadJournalMeta(): NoteMetaMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(JOURNAL_META_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as NoteMetaMap;
  } catch {
    return {};
  }
}

function saveJournalMeta(map: NoteMetaMap) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(JOURNAL_META_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export default function JournalPage() {
  const {
    state,
    saveNote,
    deleteNote,
    toggleBookmark,
    savePrayerStone,
    togglePrayerAnswered,
    deletePrayerStone,
  } = useProgress();
  const [title, setTitle] = useState("");
  const [refKey, setRefKey] = useState("");
  const [content, setContent] = useState("");
  const [formTags, setFormTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");
  const [pinOnSave, setPinOnSave] = useState(false);

  // Prayer Stones state
  const [prayerTitle, setPrayerTitle] = useState("");
  const [prayerText, setPrayerText] = useState("");
  const [answeringId, setAnsweringId] = useState<string | null>(null);
  const [answeredNoteDraft, setAnsweredNoteDraft] = useState("");

  const [metaMap, setMetaMap] = useState<NoteMetaMap>({});
  const [tab, setTab] = useState<"all" | "highlights" | "treasure" | "prayers">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("");
  const [exportingPdf, setExportingPdf] = useState(false);

  const codexSummary = useMemo(
    () => computeCodexProgress(LESSONS, Object.keys(state.completedLessons)),
    [state.completedLessons]
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMetaMap(loadJournalMeta());
      const params = new URLSearchParams(window.location.search);
      const t = params.get("tab");
      if (t === "highlights") {
        setTab("highlights");
      } else if (t === "treasure") {
        setTab("treasure");
      } else if (t === "prayers") {
        setTab("prayers");
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const handleAddPrayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerTitle.trim() || !prayerText.trim()) return;
    await savePrayerStone(prayerTitle.trim(), prayerText.trim());
    setPrayerTitle("");
    setPrayerText("");
  };

  const handleConfirmAnswered = async (id: string) => {
    await togglePrayerAnswered(id, true, answeredNoteDraft.trim() || null);
    setAnsweringId(null);
    setAnsweredNoteDraft("");
  };

  const updateMeta = (noteId: string, updater: (prev: NoteMeta) => NoteMeta) => {
    setMetaMap((prev) => {
      const next = {
        ...prev,
        [noteId]: updater(prev[noteId] ?? { tags: [], pinned: false }),
      };
      saveJournalMeta(next);
      return next;
    });
  };

  const toggleFormTag = (tag: string) => {
    const norm = tag.trim().toLowerCase();
    if (!norm) return;
    setFormTags((prev) =>
      prev.includes(norm) ? prev.filter((t) => t !== norm) : [...prev, norm]
    );
  };

  const handleAddCustomTag = () => {
    const norm = customTag.trim().toLowerCase().replace(/\s+/g, "-");
    if (!norm) return;
    if (!formTags.includes(norm)) setFormTags((prev) => [...prev, norm]);
    setCustomTag("");
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    const noteId = `note-${Date.now()}`;
    await saveNote(refKey.trim() || "general", title.trim() || "Study Note", content.trim(), noteId);
    if (formTags.length > 0 || pinOnSave) {
      updateMeta(noteId, () => ({ tags: formTags, pinned: pinOnSave }));
    }
    setTitle("");
    setRefKey("");
    setContent("");
    setFormTags([]);
    setCustomTag("");
    setPinOnSave(false);
  };

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const n of state.notes) {
      for (const t of metaMap[n.id]?.tags ?? []) set.add(t);
    }
    return Array.from(set).sort();
  }, [state.notes, metaMap]);

  const enrichedNotes = useMemo(() => {
    return state.notes.map((n) => {
      const highlightRef = parseLessonHighlightRefKey(n.refKey);
      const highlightItems = highlightRef ? parseHighlightsFromContent(n.content) : [];
      return {
        ...n,
        tags: metaMap[n.id]?.tags ?? [],
        pinned: Boolean(metaMap[n.id]?.pinned),
        highlightRef,
        highlightItems,
      };
    });
  }, [state.notes, metaMap]);

  const highlightCount = enrichedNotes.filter((n) => Boolean(n.highlightRef)).length;
  const treasureCount = enrichedNotes.filter((n) => n.pinned).length;

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedNotes
      .filter((n) => {
        if (tab === "highlights" && !n.highlightRef) return false;
        if (tab === "treasure" && !n.pinned) return false;
        if (activeTag && !n.tags.includes(activeTag)) return false;
        if (q) {
          const refLabel = formatNoteRefLabel(n.refKey);
          const hay = `${n.title} ${n.content} ${n.refKey} ${refLabel} ${n.tags.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [enrichedNotes, tab, activeTag, searchQuery]);

  const handleRemoveSingleHighlight = async (
    note: (typeof enrichedNotes)[number],
    index: number
  ) => {
    const remaining = removeHighlightItem(note.highlightItems, index);
    if (remaining.length === 0) {
      await deleteNote(note.id);
      return;
    }
    await saveNote(
      note.refKey,
      note.title,
      serializeHighlightsToContent(remaining),
      note.id
    );
  };

  const handleExportMarkdown = () => {
    const lines: string[] = [
      "# BereanQuest Study Journal",
      "",
      `Exported: ${new Date().toISOString().slice(0, 10)} · ${enrichedNotes.length} notes · ${state.bookmarks.length} bookmarks`,
      "",
    ];
    const pinned = enrichedNotes.filter((n) => n.pinned);
    const regular = enrichedNotes.filter((n) => !n.pinned);

    const writeSection = (heading: string, list: typeof enrichedNotes) => {
      if (list.length === 0) return;
      lines.push(`## ${heading}`, "");
      for (const n of list) {
        lines.push(`### ${n.pinned ? "★ " : ""}${n.title}`);
        const meta: string[] = [];
        if (n.refKey !== "general") {
          const label = n.highlightRef ? "Lesson" : "Passage";
          meta.push(`**${label}:** ${formatNoteRefLabel(n.refKey)}`);
        }
        meta.push(`**Updated:** ${n.updatedAt.slice(0, 10)}`);
        if (n.tags.length > 0) meta.push(`**Tags:** ${n.tags.map((t) => `#${t}`).join(" ")}`);
        lines.push(meta.join(" · "), "", n.content, "", "---", "");
      }
    };

    writeSection("Treasure Chest (Pinned Insights)", pinned);
    writeSection("Journal Entries", regular);

    if (state.bookmarks.length > 0) {
      lines.push("## Bookmarked Verses", "");
      for (const b of state.bookmarks) {
        lines.push(`- ${b.label}`);
      }
      lines.push("");
    }

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "BereanQuest-Study-Journal.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = async () => {
    setExportingPdf(true);
    try {
      const res = await fetch("/api/pdf/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes: enrichedNotes.map((n) => ({
            title: n.title,
            refKey: n.refKey,
            content: n.content,
            updatedAt: n.updatedAt,
            tags: n.tags,
            pinned: n.pinned,
          })),
          bookmarks: state.bookmarks.map((b) => ({
            label: b.label,
            bookCode: b.bookCode,
            chapter: b.chapter,
            verse: b.verse,
          })),
        }),
      });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "BereanQuest-Study-Journal.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
            Joshua 4 · Personal Archive &amp; Prayer Timeline
          </p>
          <h1 className="font-serif-scripture text-4xl font-semibold">My Stones of Remembrance</h1>
          <p className="text-[var(--ink-muted)]">
            Every reflection, highlighted insight, bookmarked verse, and answered prayer—stacked right here so you can look back on how God met you.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-2">
            <Link
              href="/codex"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] border border-[var(--gold)]/40 hover:border-[var(--gold)] transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Who God Is Codex: {codexSummary.unlockedCount}/{codexSummary.totalCount} unlocked →
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
              <Heart className="h-3.5 w-3.5" />
              {state.prayerStones.filter((p) => p.answered).length} Answered Prayers
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExportMarkdown}
            className="btn-outline px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <FileText className="h-3.5 w-3.5" /> Export Markdown
          </button>
          <button
            onClick={handleExportPdf}
            disabled={exportingPdf}
            className="btn-gold px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />{" "}
            {exportingPdf ? "Building PDF..." : "Export PDF"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: New Note Form or New Prayer Stone */}
        {tab === "prayers" ? (
          <form onSubmit={handleAddPrayer} className="lg:col-span-5 scholar-card p-6 space-y-4">
            <h2 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
              <Heart className="h-4 w-4 text-[var(--terracotta)]" /> Add a Prayer Stone
            </h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Write something you&apos;re asking God for today—you can come back later and mark it answered to remember His faithfulness.
            </p>
            <input
              value={prayerTitle}
              onChange={(e) => setPrayerTitle(e.target.value)}
              placeholder="Short title (e.g. Peace at home)"
              maxLength={140}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
            <textarea
              value={prayerText}
              onChange={(e) => setPrayerText(e.target.value)}
              rows={5}
              placeholder="Write your honest prayer here—short or long, God hears it all…"
              maxLength={4000}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
            />
            <button
              type="submit"
              disabled={!prayerTitle.trim() || !prayerText.trim()}
              className="w-full btn-gold py-2.5 text-sm disabled:opacity-40 cursor-pointer"
            >
              Save Prayer Stone
            </button>
          </form>
        ) : (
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

            {/* Quick Tags */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[var(--ink-muted)]">
                <Tag className="h-3 w-3" /> Tags
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_TAGS.map((t) => {
                  const selected = formTags.includes(t);
                  return (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleFormTag(t)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold border transition"
                      style={
                        selected
                          ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                          : { backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--ink-muted)" }
                      }
                    >
                      #{t}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-1.5">
                <input
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomTag();
                    }
                  }}
                  placeholder="Custom tag..."
                  className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/50 text-xs focus:outline-none focus:border-[var(--gold)]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomTag}
                  className="btn-outline px-3 py-1.5 text-xs"
                >
                  Add
                </button>
              </div>
              {formTags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {formTags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)] font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={pinOnSave}
                onChange={(e) => setPinOnSave(e.target.checked)}
                className="accent-[var(--gold)]"
              />
              <Star className="h-3.5 w-3.5 text-[var(--gold)]" /> Pin to Treasure Chest
            </label>
          </div>
          <button
            type="submit"
            disabled={!content.trim()}
            className="w-full btn-primary py-2.5 text-sm disabled:opacity-40"
          >
            Save to Journal
          </button>
        </form>
        )}

        {/* Entries + Bookmarks */}
        <div className="lg:col-span-7 space-y-6">
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-scripture text-2xl font-semibold flex items-center gap-2">
                {tab === "prayers" ? (
                  <>
                    <Heart className="h-5 w-5 text-[var(--terracotta)]" /> Prayers ({state.prayerStones.length})
                  </>
                ) : (
                  <>
                    <NotebookPen className="h-5 w-5 text-[var(--gold)]" /> Notes ({filteredNotes.length})
                  </>
                )}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setTab("all")}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer"
                  style={
                    tab === "all"
                      ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                      : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                  }
                >
                  All Notes ({enrichedNotes.length})
                </button>
                <button
                  onClick={() => setTab("prayers")}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border transition inline-flex items-center gap-1 cursor-pointer"
                  style={
                    tab === "prayers"
                      ? { backgroundColor: "var(--emerald-soft)", borderColor: "var(--emerald)" }
                      : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                  }
                >
                  <Heart className="h-3 w-3 text-[var(--terracotta)]" /> Prayers ({state.prayerStones.length})
                </button>
                <button
                  onClick={() => setTab("highlights")}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border transition inline-flex items-center gap-1 cursor-pointer"
                  style={
                    tab === "highlights"
                      ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                      : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                  }
                >
                  <Highlighter className="h-3 w-3 text-[var(--gold)]" /> Highlights ({highlightCount})
                </button>
                <button
                  onClick={() => setTab("treasure")}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border transition inline-flex items-center gap-1 cursor-pointer"
                  style={
                    tab === "treasure"
                      ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                      : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                  }
                >
                  <Star className="h-3 w-3 text-[var(--gold)]" /> Treasure Chest ({treasureCount})
                </button>
              </div>
            </div>

            {tab === "prayers" ? (
              <div className="space-y-3">
                {state.prayerStones.length === 0 ? (
                  <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
                    No prayer stones yet. Add one on the left—months from now, reading answered prayers builds real faith.
                  </div>
                ) : (
                  state.prayerStones.map((p) => (
                    <div
                      key={p.id}
                      className={`scholar-card p-5 space-y-3 ${
                        p.answered ? "border-[var(--emerald)]/60 bg-[var(--emerald-soft)]/25" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                p.answered
                                  ? "bg-[var(--emerald)] text-white"
                                  : "bg-[var(--gold-soft)] text-[var(--gold)]"
                              }`}
                            >
                              {p.answered ? "Answered Stone" : "Praying"}
                            </span>
                            <h3 className="font-semibold text-base">{p.title}</h3>
                          </div>
                          <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                            Added {formatDateShort(p.createdAt)}
                            {p.answered && p.answeredAt ? ` · Answered ${formatDateShort(p.answeredAt)}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deletePrayerStone(p.id)}
                          className="text-[var(--ink-muted)] hover:text-[var(--terracotta)] p-1 cursor-pointer"
                          aria-label="Delete prayer stone"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{p.requestText}</p>
                      {p.answered && p.answeredNote && (
                        <div className="rounded-lg bg-[var(--card)] border border-[var(--emerald)]/35 p-3 text-xs leading-relaxed">
                          <strong className="text-[var(--emerald)] block mb-0.5">How God answered:</strong>
                          {p.answeredNote}
                        </div>
                      )}
                      {answeringId === p.id ? (
                        <div className="space-y-2 pt-1">
                          <input
                            value={answeredNoteDraft}
                            onChange={(e) => setAnsweredNoteDraft(e.target.value)}
                            placeholder="Optional note: how did God answer or show up?"
                            className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs focus:outline-none focus:border-[var(--emerald)]"
                          />
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleConfirmAnswered(p.id)}
                              className="btn-primary px-3 py-1.5 text-xs cursor-pointer"
                            >
                              Place Answered Stone
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAnsweringId(null);
                                setAnsweredNoteDraft("");
                              }}
                              className="btn-outline px-3 py-1.5 text-xs cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="pt-1">
                          {p.answered ? (
                            <button
                              type="button"
                              onClick={() => togglePrayerAnswered(p.id, false)}
                              className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] underline cursor-pointer"
                            >
                              Move back to Praying
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setAnsweringId(p.id);
                                setAnsweredNoteDraft(p.answeredNote ?? "");
                              }}
                              className="btn-outline px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 border-[var(--emerald)]/50 text-[var(--emerald)] cursor-pointer"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" /> Mark as Answered
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <>

            {/* Search & Tag Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="h-3.5 w-3.5 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notes, verses, or tags..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs focus:outline-none focus:border-[var(--gold)]"
                />
              </div>
              {allTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 items-center">
                  <button
                    onClick={() => setActiveTag("")}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold border transition"
                    style={
                      !activeTag
                        ? { backgroundColor: "var(--surface)", borderColor: "var(--gold)" }
                        : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                    }
                  >
                    All tags
                  </button>
                  {allTags.map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTag(activeTag === t ? "" : t)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold border transition"
                      style={
                        activeTag === t
                          ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                          : { backgroundColor: "var(--card)", borderColor: "var(--border)" }
                      }
                    >
                      #{t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {filteredNotes.length === 0 ? (
              <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
                {tab === "highlights" && highlightCount === 0
                  ? "No lesson highlights yet. Select any text inside a lesson to highlight and save it here!"
                  : enrichedNotes.length === 0
                  ? "Your journal is empty. Add an entry on the left or save a reflection inside any lesson or verse!"
                  : "No notes match your current search or filter."}
              </div>
            ) : (
              filteredNotes.map((n) => (
                <div
                  key={n.id}
                  className={`scholar-card p-5 space-y-3 ${
                    n.pinned ? "border-[var(--gold)]/70 bg-[var(--gold-soft)]/20" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {n.highlightRef && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] dark:bg-[var(--gold-soft)] dark:text-[var(--gold)]">
                            <Highlighter className="h-3 w-3" />
                            {n.highlightRef.trackLabel} · Lesson {n.highlightRef.order}
                          </span>
                        )}
                        <h3 className="font-semibold text-base">{n.title}</h3>
                        {n.pinned && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                            Treasure Chest
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[var(--ink-muted)] mt-1">
                        {n.highlightRef ? (
                          <>
                            <span className="font-semibold text-[var(--gold)]">
                              {n.highlightItems.length}{" "}
                              {n.highlightItems.length === 1 ? "highlight" : "highlights"}
                            </span>
                            <span>·</span>
                            <Link
                              href={`/lessons/${n.highlightRef.slug}`}
                              className="inline-flex items-center gap-1 font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline"
                            >
                              Open Lesson <ExternalLink className="h-3 w-3" />
                            </Link>
                            <span>·</span>
                          </>
                        ) : (
                          n.refKey !== "general" && (
                            <span className="font-mono text-[var(--gold)]">{n.refKey}</span>
                          )
                        )}
                        <span>{formatDateShort(n.updatedAt)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() =>
                          updateMeta(n.id, (prev) => ({ ...prev, pinned: !prev.pinned }))
                        }
                        className={`p-1 rounded hover:bg-[var(--surface)] transition ${
                          n.pinned ? "text-[var(--gold)]" : "text-[var(--ink-muted)]"
                        }`}
                        aria-label={n.pinned ? "Unpin from Treasure Chest" : "Pin to Treasure Chest"}
                        title={n.pinned ? "Unpin from Treasure Chest" : "Pin to Treasure Chest"}
                      >
                        <Star className={`h-4 w-4 ${n.pinned ? "fill-current" : ""}`} />
                      </button>
                      <button
                        onClick={() => deleteNote(n.id)}
                        className="text-[var(--ink-muted)] hover:text-[var(--terracotta)] p-1"
                        aria-label={n.highlightRef ? "Delete all highlights for this lesson" : "Delete note"}
                        title={n.highlightRef ? "Delete all highlights for this lesson" : "Delete note"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {n.highlightRef && n.highlightItems.length > 0 ? (
                    <div className="space-y-2 pt-0.5">
                      {n.highlightItems.map((item, idx) => {
                        const meta = HIGHLIGHT_COLOR_META[item.color];
                        return (
                          <div
                            key={`${n.id}-hl-${idx}`}
                            className={`rounded-lg border-l-4 px-3.5 py-2.5 flex items-start justify-between gap-3 text-sm ${meta.borderClass} ${meta.bgClass}`}
                          >
                            <p className="leading-relaxed text-[var(--ink)]">“{item.text}”</p>
                            <button
                              type="button"
                              onClick={() => handleRemoveSingleHighlight(n, idx)}
                              className="p-0.5 rounded text-[var(--ink-muted)] hover:text-[var(--terracotta)] shrink-0 transition"
                              aria-label="Remove this highlight"
                              title="Remove this highlight"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{n.content}</p>
                  )}
                  {n.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {n.tags.map((t) => (
                        <button
                          key={t}
                          onClick={() => setActiveTag(t)}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--gold)] transition"
                        >
                          #{t}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
              </>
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
