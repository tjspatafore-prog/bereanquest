"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Highlighter, X } from "lucide-react";
import type { Lesson } from "@/data/tracks/types";
import {
  addHighlightItem,
  buildLessonHighlightTitle,
  getLessonHighlightRefKey,
  HIGHLIGHT_COLOR_META,
  HIGHLIGHT_COLORS,
  normalizeHighlightText,
  parseHighlightsFromContent,
  removeHighlightItem,
  serializeHighlightsToContent,
  type HighlightColor,
  type LessonHighlightItem,
} from "@/lib/highlights";
import { useProgress } from "./Providers";

interface CustomHighlightRegistry {
  set(name: string, highlight: object): void;
  delete(name: string): boolean;
}

interface HighlightConstructor {
  new (...ranges: Range[]): object;
}

function getHighlightRegistry(): {
  registry: CustomHighlightRegistry;
  HighlightCtor: HighlightConstructor;
} | null {
  if (typeof window === "undefined" || typeof CSS === "undefined") return null;
  const cssObj = CSS as unknown as { highlights?: CustomHighlightRegistry };
  const winObj = window as unknown as { Highlight?: HighlightConstructor };
  if (!cssObj.highlights || typeof winObj.Highlight !== "function") return null;
  return { registry: cssObj.highlights, HighlightCtor: winObj.Highlight };
}

interface CharPosition {
  node: Text;
  offset: number;
}

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return true;
  if (el.closest('[data-highlight-ui="true"]')) return true;
  const tag = el.tagName;
  return tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT";
}

function buildNormalizedTextIndex(root: HTMLElement): {
  text: string;
  lower: string;
  positions: CharPosition[];
} {
  const chars: string[] = [];
  const positions: CharPosition[] = [];
  let prevWasSpace = true;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || shouldSkipElement(parent)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const value = textNode.nodeValue ?? "";
    for (let i = 0; i < value.length; i += 1) {
      const ch = value[i];
      if (/\s/.test(ch)) {
        if (!prevWasSpace) {
          chars.push(" ");
          positions.push({ node: textNode, offset: i });
          prevWasSpace = true;
        }
      } else {
        chars.push(ch);
        positions.push({ node: textNode, offset: i });
        prevWasSpace = false;
      }
    }
    current = walker.nextNode();
  }

  while (chars.length > 0 && chars[chars.length - 1] === " ") {
    chars.pop();
    positions.pop();
  }

  const text = chars.join("");
  return { text, lower: text.toLowerCase(), positions };
}

function paintHighlights(root: HTMLElement, items: LessonHighlightItem[]) {
  const api = getHighlightRegistry();
  if (!api) return;
  const { registry, HighlightCtor } = api;

  if (items.length === 0) {
    for (const color of HIGHLIGHT_COLORS) {
      registry.delete(HIGHLIGHT_COLOR_META[color].cssName);
    }
    return;
  }

  const { lower, positions } = buildNormalizedTextIndex(root);
  const rangesByColor: Record<HighlightColor, Range[]> = {
    gold: [],
    emerald: [],
    sky: [],
    rose: [],
  };

  for (const item of items) {
    const needle = normalizeHighlightText(item.text).toLowerCase();
    if (needle.length < 3) continue;

    let searchFrom = 0;
    let matches = 0;
    while (searchFrom <= lower.length - needle.length && matches < 12) {
      const startIdx = lower.indexOf(needle, searchFrom);
      if (startIdx < 0) break;
      const endIdx = startIdx + needle.length - 1;
      const startPos = positions[startIdx];
      const endPos = positions[endIdx];
      if (startPos && endPos) {
        try {
          const range = document.createRange();
          range.setStart(startPos.node, startPos.offset);
          range.setEnd(endPos.node, Math.min(endPos.offset + 1, endPos.node.length));
          rangesByColor[item.color].push(range);
        } catch {
          // ignore stale range errors
        }
      }
      searchFrom = startIdx + needle.length;
      matches += 1;
    }
  }

  for (const color of HIGHLIGHT_COLORS) {
    const key = HIGHLIGHT_COLOR_META[color].cssName;
    const list = rangesByColor[color];
    if (list.length > 0) {
      registry.set(key, new HighlightCtor(...list));
    } else {
      registry.delete(key);
    }
  }
}

function clearPaintedHighlights() {
  const api = getHighlightRegistry();
  if (!api) return;
  for (const color of HIGHLIGHT_COLORS) {
    api.registry.delete(HIGHLIGHT_COLOR_META[color].cssName);
  }
}

function isEditableOrUiNode(node: Node | null): boolean {
  if (!node) return false;
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el) return false;
  return Boolean(
    el.closest('input, textarea, select, [contenteditable="true"], [data-highlight-ui="true"]')
  );
}

interface FloatingSelection {
  text: string;
  top: number;
  left: number;
}

export function LessonHighlighter({
  lesson,
  trackName,
  children,
}: {
  lesson: Pick<Lesson, "id" | "track" | "order" | "slug" | "title">;
  trackName: string;
  children: React.ReactNode;
}) {
  const { state, saveNote, deleteNote } = useProgress();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [floating, setFloating] = useState<FloatingSelection | null>(null);
  const [selectedColor, setSelectedColor] = useState<HighlightColor>("gold");
  const [panelOpen, setPanelOpen] = useState(false);

  const refKey = useMemo(() => getLessonHighlightRefKey(lesson), [lesson]);
  const noteTitle = useMemo(
    () => buildLessonHighlightTitle(trackName, lesson.order, lesson.title),
    [trackName, lesson.order, lesson.title]
  );

  const lessonNote = useMemo(
    () => state.notes.find((n) => n.refKey === refKey) ?? null,
    [state.notes, refKey]
  );

  const highlights = useMemo(
    () => (lessonNote ? parseHighlightsFromContent(lessonNote.content) : []),
    [lessonNote]
  );

  const handleAddHighlight = useCallback(
    async (rawText: string, color: HighlightColor) => {
      const result = addHighlightItem(highlights, rawText, color);
      setSelectedColor(color);
      setFloating(null);
      try {
        window.getSelection()?.removeAllRanges();
      } catch {
        // ignore selection clear errors
      }
      if (!result.added && !result.updated) return;
      const serialized = serializeHighlightsToContent(result.items);
      if (!serialized) return;
      await saveNote(refKey, noteTitle, serialized, lessonNote?.id);
    },
    [highlights, refKey, noteTitle, lessonNote?.id, saveNote]
  );

  const handleRemoveHighlight = useCallback(
    async (index: number) => {
      if (!lessonNote) return;
      const nextItems = removeHighlightItem(highlights, index);
      if (nextItems.length === 0) {
        await deleteNote(lessonNote.id);
        setPanelOpen(false);
        return;
      }
      await saveNote(refKey, noteTitle, serializeHighlightsToContent(nextItems), lessonNote.id);
    },
    [highlights, lessonNote, refKey, noteTitle, saveNote, deleteNote]
  );

  // Listen for text selection inside lesson content
  useEffect(() => {
    let selectionTimer: number | null = null;

    const evaluateSelection = () => {
      const root = containerRef.current;
      if (!root) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setFloating(null);
        return;
      }

      const anchor = sel.anchorNode;
      const focus = sel.focusNode;
      if (!anchor || !focus) {
        setFloating(null);
        return;
      }

      if (!root.contains(anchor) || !root.contains(focus)) {
        setFloating(null);
        return;
      }

      if (isEditableOrUiNode(anchor) || isEditableOrUiNode(focus)) {
        setFloating(null);
        return;
      }

      const normalized = normalizeHighlightText(sel.toString());
      if (normalized.length < 3) {
        setFloating(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setFloating(null);
        return;
      }

      const toolbarHalfWidth = 132;
      const centerX = rect.left + rect.width / 2;
      const clampedLeft = Math.min(
        Math.max(centerX, toolbarHalfWidth + 12),
        window.innerWidth - toolbarHalfWidth - 12
      );
      const placeAbove = rect.top > 72;
      const top = placeAbove
        ? Math.max(12, rect.top - 52)
        : Math.min(window.innerHeight - 56, rect.bottom + 10);

      setFloating({
        text: normalized,
        top,
        left: clampedLeft,
      });
    };

    const scheduleEvaluate = () => {
      if (selectionTimer !== null) window.clearTimeout(selectionTimer);
      selectionTimer = window.setTimeout(evaluateSelection, 45);
    };

    const handleScrollOrResize = () => {
      setFloating(null);
    };

    document.addEventListener("mouseup", scheduleEvaluate);
    document.addEventListener("keyup", scheduleEvaluate);
    document.addEventListener("selectionchange", scheduleEvaluate);
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);

    return () => {
      if (selectionTimer !== null) window.clearTimeout(selectionTimer);
      document.removeEventListener("mouseup", scheduleEvaluate);
      document.removeEventListener("keyup", scheduleEvaluate);
      document.removeEventListener("selectionchange", scheduleEvaluate);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
  }, []);

  // Paint saved highlights onto DOM using CSS Custom Highlight API (zero DOM mutation)
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    paintHighlights(root, highlights);

    let debounceTimer: number | null = null;
    const observer = new MutationObserver(() => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        paintHighlights(root, highlights);
      }, 100);
    });

    observer.observe(root, { childList: true, subtree: true });

    return () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      observer.disconnect();
      clearPaintedHighlights();
    };
  }, [highlights]);

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Compact Highlights Status / Drawer Bar */}
      <div
        data-highlight-ui="true"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/65 overflow-hidden"
      >
        <div className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Highlighter className="h-3.5 w-3.5 text-[var(--gold)] shrink-0" />
            {highlights.length > 0 ? (
              <>
                <span className="font-semibold text-[var(--ink)]">
                  Lesson {lesson.order} Highlights
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] font-bold text-[10px]">
                  {highlights.length} saved
                </span>
              </>
            ) : (
              <span className="text-[var(--ink-muted)] truncate">
                Select any text in this lesson to highlight &amp; save it to your Study Journal
              </span>
            )}
          </div>

          {highlights.length > 0 && (
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPanelOpen((v) => !v)}
                className="inline-flex items-center gap-1 font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] transition"
              >
                {panelOpen ? "Hide" : "Show"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${panelOpen ? "rotate-180" : ""}`}
                />
              </button>
              <Link
                href="/journal?tab=highlights"
                className="font-semibold text-[var(--gold)] hover:underline"
              >
                Open in Journal →
              </Link>
            </div>
          )}
        </div>

        {panelOpen && highlights.length > 0 && (
          <div className="px-3.5 pb-3.5 pt-2 border-t border-[var(--border)] space-y-2">
            {highlights.map((item, idx) => {
              const meta = HIGHLIGHT_COLOR_META[item.color];
              return (
                <div
                  key={`${idx}-${item.text.slice(0, 24)}`}
                  className={`rounded-lg border-l-4 px-3 py-2 flex items-start justify-between gap-2.5 text-xs ${meta.borderClass} ${meta.bgClass}`}
                >
                  <p className="leading-relaxed text-[var(--ink)]">“{item.text}”</p>
                  <button
                    type="button"
                    onClick={() => handleRemoveHighlight(idx)}
                    className="p-0.5 rounded text-[var(--ink-muted)] hover:text-[var(--terracotta)] shrink-0 transition"
                    aria-label="Remove highlight"
                    title="Remove highlight"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lesson Content */}
      {children}

      {/* Floating Text Selection Highlight Toolbar */}
      {floating && (
        <div
          data-highlight-ui="true"
          style={{
            top: floating.top,
            left: floating.left,
            transform: "translateX(-50%)",
          }}
          className="fixed z-50 flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-elevated)] px-2.5 py-1.5 shadow-lg"
          onMouseDown={(e) => e.preventDefault()}
        >
          {HIGHLIGHT_COLORS.map((color) => {
            const meta = HIGHLIGHT_COLOR_META[color];
            const isActive = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => handleAddHighlight(floating.text, color)}
                title={`Highlight in ${meta.label}`}
                aria-label={`Highlight in ${meta.label}`}
                className={`h-5 w-5 rounded-full border transition hover:scale-110 ${meta.swatchClass} ${
                  isActive ? "ring-2 ring-[var(--ink)]/40 ring-offset-1 ring-offset-[var(--card-elevated)]" : ""
                }`}
              />
            );
          })}
          <span className="h-4 w-px bg-[var(--border)] mx-0.5" />
          <button
            type="button"
            onClick={() => handleAddHighlight(floating.text, selectedColor)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--gold)] text-[#16130d] text-[11px] font-bold hover:opacity-90 transition whitespace-nowrap"
          >
            <Highlighter className="h-3 w-3" /> Highlight
          </button>
          <button
            type="button"
            onClick={() => setFloating(null)}
            className="p-0.5 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink)] transition"
            aria-label="Dismiss highlight toolbar"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
