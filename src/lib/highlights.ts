export type HighlightColor = "gold" | "emerald" | "sky" | "rose";

export interface LessonHighlightItem {
  text: string;
  color: HighlightColor;
}

export interface ParsedLessonHighlightRef {
  track: string;
  trackLabel: string;
  order: number;
  slug: string;
}

export const LESSON_HIGHLIGHT_REF_PREFIX = "lesson-highlights:";
export const HIGHLIGHT_COLORS: HighlightColor[] = ["gold", "emerald", "sky", "rose"];

export const HIGHLIGHT_COLOR_META: Record<
  HighlightColor,
  {
    label: string;
    cssName: string;
    swatchClass: string;
    borderClass: string;
    bgClass: string;
    dotColor: string;
  }
> = {
  gold: {
    label: "Gold",
    cssName: "bq-gold",
    swatchClass: "bg-amber-300 border-amber-500",
    borderClass: "border-l-amber-400 dark:border-l-amber-500",
    bgClass: "bg-amber-100/50 dark:bg-amber-500/12",
    dotColor: "#eab308",
  },
  emerald: {
    label: "Green",
    cssName: "bq-emerald",
    swatchClass: "bg-emerald-300 border-emerald-500",
    borderClass: "border-l-emerald-500 dark:border-l-emerald-400",
    bgClass: "bg-emerald-100/45 dark:bg-emerald-500/12",
    dotColor: "#10b981",
  },
  sky: {
    label: "Blue",
    cssName: "bq-sky",
    swatchClass: "bg-sky-300 border-sky-500",
    borderClass: "border-l-sky-500 dark:border-l-sky-400",
    bgClass: "bg-sky-100/50 dark:bg-sky-500/14",
    dotColor: "#0ea5e9",
  },
  rose: {
    label: "Rose",
    cssName: "bq-rose",
    swatchClass: "bg-rose-300 border-rose-500",
    borderClass: "border-l-rose-400 dark:border-l-rose-400",
    bgClass: "bg-rose-100/45 dark:bg-rose-500/12",
    dotColor: "#f43f5e",
  },
};

const TRACK_LABELS: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  scholar: "Scholar",
  "word-study": "Word Study",
};

const MAX_REF_KEY_LEN = 150;
const MAX_TITLE_LEN = 155;
const MAX_SNIPPET_LEN = 1200;

export function getLessonHighlightRefKey(lesson: {
  track: string;
  order: number;
  slug: string;
}): string {
  const prefix = `${LESSON_HIGHLIGHT_REF_PREFIX}${lesson.track}:${lesson.order}:`;
  const remaining = Math.max(0, MAX_REF_KEY_LEN - prefix.length);
  const slug = lesson.slug.length > remaining ? lesson.slug.slice(0, remaining) : lesson.slug;
  return `${prefix}${slug}`;
}

export function isLessonHighlightRefKey(refKey: string): boolean {
  return refKey.startsWith(LESSON_HIGHLIGHT_REF_PREFIX);
}

export function parseLessonHighlightRefKey(refKey: string): ParsedLessonHighlightRef | null {
  if (!refKey.startsWith(LESSON_HIGHLIGHT_REF_PREFIX)) return null;
  const rest = refKey.slice(LESSON_HIGHLIGHT_REF_PREFIX.length);
  const firstColon = rest.indexOf(":");
  if (firstColon <= 0) return null;
  const secondColon = rest.indexOf(":", firstColon + 1);
  if (secondColon <= firstColon + 1) return null;

  const track = rest.slice(0, firstColon).toLowerCase();
  const orderStr = rest.slice(firstColon + 1, secondColon);
  const slug = rest.slice(secondColon + 1);
  const order = Number.parseInt(orderStr, 10);

  if (!track || !Number.isFinite(order) || order < 0 || !slug) return null;

  const trackLabel =
    TRACK_LABELS[track] ?? track.charAt(0).toUpperCase() + track.slice(1);

  return { track, trackLabel, order, slug };
}

export function formatNoteRefLabel(refKey: string): string {
  const parsed = parseLessonHighlightRefKey(refKey);
  if (parsed) {
    return `${parsed.trackLabel} · Lesson ${parsed.order}`;
  }
  return refKey;
}

export function buildLessonHighlightTitle(
  trackName: string,
  order: number,
  lessonTitle: string
): string {
  const raw = `${trackName} · Lesson ${order} Highlights — ${lessonTitle}`;
  if (raw.length <= MAX_TITLE_LEN) return raw;
  return `${raw.slice(0, MAX_TITLE_LEN - 1).trimEnd()}…`;
}

export function normalizeHighlightText(raw: string): string {
  const normalized = raw.replace(/\s+/g, " ").trim();
  if (normalized.length <= MAX_SNIPPET_LEN) return normalized;
  return normalized.slice(0, MAX_SNIPPET_LEN).trimEnd();
}

function parseColorLabel(label: string): HighlightColor {
  const lower = label.toLowerCase();
  if (lower === "green" || lower === "emerald") return "emerald";
  if (lower === "blue" || lower === "sky") return "sky";
  if (lower === "rose" || lower === "pink") return "rose";
  return "gold";
}

export function serializeHighlightsToContent(items: LessonHighlightItem[]): string {
  return items
    .map((item) => {
      const text = normalizeHighlightText(item.text);
      if (!text) return "";
      const label = HIGHLIGHT_COLOR_META[item.color].label;
      return `- [${label}] "${text}"`;
    })
    .filter(Boolean)
    .join("\n");
}

const TAGGED_LINE_RE = /^(?:[-•*]\s+)?\[(Gold|Green|Emerald|Blue|Sky|Rose|Pink)\]\s+"(.+)"$/i;

export function parseHighlightsFromContent(content: string): LessonHighlightItem[] {
  if (!content) return [];
  const items: LessonHighlightItem[] = [];
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(TAGGED_LINE_RE);
    if (match) {
      const color = parseColorLabel(match[1]);
      const text = normalizeHighlightText(match[2]);
      if (text) items.push({ text, color });
      continue;
    }
    const stripped = line
      .replace(/^[-•*]\s+/, "")
      .replace(/^["“](.+)["”]$/, "$1")
      .trim();
    const text = normalizeHighlightText(stripped);
    if (text) items.push({ text, color: "gold" });
  }
  return items;
}

export function addHighlightItem(
  existing: LessonHighlightItem[],
  text: string,
  color: HighlightColor
): { items: LessonHighlightItem[]; added: boolean; updated: boolean } {
  const norm = normalizeHighlightText(text);
  if (!norm) return { items: existing, added: false, updated: false };

  const key = norm.toLowerCase();
  const idx = existing.findIndex((item) => normalizeHighlightText(item.text).toLowerCase() === key);
  if (idx >= 0) {
    if (existing[idx].color === color) {
      return { items: existing, added: false, updated: false };
    }
    const next = existing.map((item, i) => (i === idx ? { ...item, color } : item));
    return { items: next, added: false, updated: true };
  }

  return {
    items: [...existing, { text: norm, color }],
    added: true,
    updated: false,
  };
}

export function removeHighlightItem(
  existing: LessonHighlightItem[],
  index: number
): LessonHighlightItem[] {
  return existing.filter((_, i) => i !== index);
}
