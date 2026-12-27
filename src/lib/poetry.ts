import type { BsbVerse } from "@/lib/bsb";
import type { PoetryStanza } from "@/data/tracks/types";

export const POETIC_BOOK_CODES = new Set(["PSA", "PRO", "JOB", "SNG", "LAM", "ECC"]);

export function isPoeticBook(bookCode: string): boolean {
  return POETIC_BOOK_CODES.has(bookCode.toUpperCase());
}

export interface PoeticLine {
  text: string;
  indent: 0 | 1;
}

function wordCount(s: string): number {
  const t = s.trim();
  return t ? t.split(/\s+/).length : 0;
}

/**
 * Splits a single poetic BSB verse into short rhythmic lines reflecting
 * Hebrew parallelism while preserving 100% of every character/word.
 */
export function splitPoeticLines(verseText: string): PoeticLine[] {
  const original = verseText.trim();
  if (!original) return [];

  // Step 1: Split on semicolons (keeping ';' at end of preceding piece)
  let chunks: string[] = [];
  const semiParts = original.split(/(?<=;)\s+/);
  if (semiParts.length > 1 && semiParts.every((p) => p.trim().length > 0)) {
    chunks = semiParts.map((p) => p.trim());
  } else {
    chunks = [original];
  }

  // Step 2: Split internal sentence breaks when both halves have >= 3 words
  const afterSentences: string[] = [];
  for (const chunk of chunks) {
    const parts = chunk.split(/(?<=[.?!][\u201D\u2019"')]*)\s+/);
    let cur = "";
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i].trim();
      if (!p) continue;
      if (!cur) {
        cur = p;
        continue;
      }
      const rest = parts.slice(i).join(" ").trim();
      if (wordCount(cur) >= 3 && wordCount(p) >= 3) {
        afterSentences.push(cur);
        cur = p;
      } else if (wordCount(cur) >= 3 && wordCount(rest) >= 3 && i === parts.length - 1) {
        afterSentences.push(cur);
        cur = p;
      } else {
        cur = `${cur} ${p}`;
      }
    }
    if (cur) afterSentences.push(cur);
  }

  // Step 3: Split on em-dash when both halves have >= 3 words
  const afterDashes: string[] = [];
  for (const chunk of afterSentences) {
    const idx = chunk.indexOf("\u2014");
    if (idx > 0) {
      const left = chunk.slice(0, idx + 1).trim();
      const right = chunk.slice(idx + 1).trim();
      if (wordCount(left) >= 3 && wordCount(right) >= 3) {
        afterDashes.push(left, right);
        continue;
      }
    }
    afterDashes.push(chunk);
  }

  // Step 4: Split on colon when prefix >= 3 words and suffix >= 4 words
  const afterColons: string[] = [];
  for (const chunk of afterDashes) {
    const idx = chunk.indexOf(":");
    if (idx > 0) {
      const left = chunk.slice(0, idx + 1).trim();
      const right = chunk.slice(idx + 1).trim();
      if (wordCount(left) >= 3 && wordCount(right) >= 4) {
        afterColons.push(left, right);
        continue;
      }
    }
    afterColons.push(chunk);
  }

  // Step 5: For long remaining lines (>= 9 words), split once on a balanced mid-line comma
  const finalTexts: string[] = [];
  for (const chunk of afterColons) {
    if (wordCount(chunk) < 9) {
      finalTexts.push(chunk);
      continue;
    }

    const totalLen = chunk.length;
    const conjRe = /,\s+(?=(?:and|but|yet|for|nor|or|so|that|who|which|when|where|while|because|lest|until)\b)/gi;
    let bestSplit = -1;
    let bestScore = Infinity;

    let m: RegExpExecArray | null;
    while ((m = conjRe.exec(chunk)) !== null) {
      const ratio = (m.index + 1) / totalLen;
      if (ratio >= 0.3 && ratio <= 0.72) {
        const left = chunk.slice(0, m.index + 1).trim();
        const right = chunk.slice(m.index + 1).trim();
        if (wordCount(left) >= 3 && wordCount(right) >= 3) {
          const score = Math.abs(ratio - 0.5);
          if (score < bestScore) {
            bestScore = score;
            bestSplit = m.index + 1;
          }
        }
      }
    }

    if (bestSplit === -1) {
      const anyCommaRe = /,\s+/g;
      while ((m = anyCommaRe.exec(chunk)) !== null) {
        const ratio = (m.index + 1) / totalLen;
        if (ratio >= 0.35 && ratio <= 0.68) {
          const left = chunk.slice(0, m.index + 1).trim();
          const right = chunk.slice(m.index + 1).trim();
          if (wordCount(left) >= 3 && wordCount(right) >= 3) {
            const score = Math.abs(ratio - 0.5);
            if (score < bestScore) {
              bestScore = score;
              bestSplit = m.index + 1;
            }
          }
        }
      }
    }

    if (bestSplit > 0) {
      const left = chunk.slice(0, bestSplit).trim();
      const right = chunk.slice(bestSplit).trim();
      finalTexts.push(left, right);
    } else {
      finalTexts.push(chunk);
    }
  }

  return finalTexts.map((text, idx) => ({
    text,
    indent: finalTexts.length >= 4 ? (idx % 2 === 0 ? 0 : 1) : idx === 0 ? 0 : 1,
  }));
}

export interface StanzaGroup {
  label?: string;
  rangeLabel?: string;
  verses: BsbVerse[];
}

function formatRange(start: number, end: number): string {
  return start === end ? `v. ${start}` : `vv. ${start}–${end}`;
}

/**
 * Groups verses into labeled stanzas for a passage without ever dropping a verse.
 */
export function groupPoeticStanzas(
  verses: BsbVerse[],
  stanzas?: PoetryStanza[],
  bookCode?: string,
  chapter?: number
): StanzaGroup[] {
  if (verses.length === 0) return [];
  const applicable = (stanzas ?? []).filter((s) => {
    if (s.bookCode && bookCode && s.bookCode !== bookCode) return false;
    if (s.chapter !== undefined && chapter !== undefined && s.chapter !== chapter) return false;
    return true;
  });

  if (applicable.length === 0) {
    return [{ verses }];
  }

  const used = new Set<number>();
  const groups: StanzaGroup[] = [];

  for (const s of applicable) {
    const matched = verses.filter((v) => v.v >= s.startVerse && v.v <= s.endVerse);
    if (matched.length > 0) {
      matched.forEach((v) => used.add(v.v));
      groups.push({
        label: s.label,
        rangeLabel: formatRange(s.startVerse, s.endVerse),
        verses: matched,
      });
    }
  }

  const leftovers = verses.filter((v) => !used.has(v.v));
  if (leftovers.length > 0) {
    groups.push({ verses: leftovers });
  }

  return groups;
}
