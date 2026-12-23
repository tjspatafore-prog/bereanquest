import fs from "node:fs";
import path from "node:path";
import { LEXICON_GLOSS_OVERRIDES, normalizeGloss } from "@/data/lexicon-glosses";

export interface BsbBookMeta {
  code: string;
  slug: string;
  name: string;
  testament: "OT" | "NT";
  category: string;
  chapters: number;
  verses: number;
  order: number;
  chronologicalEra: string;
  author: string;
  dateRange: string;
  summary: string;
}

export interface BsbManifest {
  translation: string;
  license: string;
  source: string;
  generatedAt: string;
  totalBooks: number;
  totalVerses: number;
  totalStrongs: number;
  books: BsbBookMeta[];
}

export interface BsbVerse {
  v: number;
  t: string;
  h?: string;
  sub?: string;
  x?: string[];
}

export interface BsbBookData {
  code: string;
  name: string;
  chapters: Record<string, BsbVerse[]>;
}

export type InterlinearToken = [string] | [string, string];

export interface LexiconEntry {
  code: string;
  lang: "he" | "arc" | "el";
  lemma: string;
  translit: string;
  gloss: string;
  morph: string;
  count: number;
  sampleRefs: string[];
}

interface RawLexiconEntry {
  l: "he" | "arc" | "el";
  w: string;
  tr: string;
  g: string;
  m: string;
  n: number;
  r: string[];
}

const DATA_ROOT = path.join(process.cwd(), "data", "bsb");

let _manifest: BsbManifest | null = null;
let _lexicon: Record<string, RawLexiconEntry> | null = null;
const _bookCache = new Map<string, BsbBookData>();
const _interlinearCache = new Map<string, Record<string, Record<string, InterlinearToken[]>>>();

export function getManifest(): BsbManifest {
  if (!_manifest) {
    const raw = fs.readFileSync(path.join(DATA_ROOT, "manifest.json"), "utf8");
    _manifest = JSON.parse(raw) as BsbManifest;
  }
  return _manifest;
}

export function getBookMeta(codeOrSlug: string): BsbBookMeta | null {
  const key = codeOrSlug.trim().toLowerCase();
  const manifest = getManifest();
  return (
    manifest.books.find(
      (b) => b.code.toLowerCase() === key || b.slug.toLowerCase() === key || b.name.toLowerCase() === key
    ) ?? null
  );
}

export function getBook(codeOrSlug: string): BsbBookData | null {
  const meta = getBookMeta(codeOrSlug);
  if (!meta) return null;
  const cached = _bookCache.get(meta.code);
  if (cached) return cached;
  const filePath = path.join(DATA_ROOT, "books", `${meta.code}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data = JSON.parse(fs.readFileSync(filePath, "utf8")) as BsbBookData;
  _bookCache.set(meta.code, data);
  return data;
}

export function getChapter(codeOrSlug: string, chapter: number): {
  meta: BsbBookMeta;
  chapter: number;
  verses: BsbVerse[];
} | null {
  const meta = getBookMeta(codeOrSlug);
  if (!meta) return null;
  const book = getBook(meta.code);
  if (!book) return null;
  const verses = book.chapters[String(chapter)];
  if (!verses) return null;
  return { meta, chapter, verses };
}

export function getPassage(
  codeOrSlug: string,
  chapter: number,
  startVerse?: number,
  endVerse?: number
): { meta: BsbBookMeta; chapter: number; verses: BsbVerse[] } | null {
  const ch = getChapter(codeOrSlug, chapter);
  if (!ch) return null;
  const start = startVerse ?? 1;
  const end = endVerse ?? 999;
  return {
    meta: ch.meta,
    chapter,
    verses: ch.verses.filter((v) => v.v >= start && v.v <= end),
  };
}

function loadRawLexicon(): Record<string, RawLexiconEntry> {
  if (!_lexicon) {
    const raw = fs.readFileSync(path.join(DATA_ROOT, "lexicon.json"), "utf8");
    _lexicon = JSON.parse(raw) as Record<string, RawLexiconEntry>;
  }
  return _lexicon;
}

export function getLexiconEntry(code: string): LexiconEntry | null {
  const normalized = code.trim().toUpperCase();
  const raw = loadRawLexicon()[normalized];
  if (!raw) return null;
  const override = LEXICON_GLOSS_OVERRIDES[normalized];
  return {
    code: normalized,
    lang: raw.l,
    lemma: raw.w,
    translit: override?.translit ?? raw.tr,
    gloss: normalizeGloss(normalized, raw.g),
    morph: raw.m,
    count: raw.n,
    sampleRefs: raw.r,
  };
}

export function getChapterInterlinear(
  codeOrSlug: string,
  chapter: number
): {
  tokens: Record<string, InterlinearToken[]>;
  lexicon: Record<string, LexiconEntry>;
} | null {
  const meta = getBookMeta(codeOrSlug);
  if (!meta) return null;
  let bookInter = _interlinearCache.get(meta.code);
  if (!bookInter) {
    const filePath = path.join(DATA_ROOT, "interlinear", `${meta.code}.json`);
    if (!fs.existsSync(filePath)) return null;
    bookInter = JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<
      string,
      Record<string, InterlinearToken[]>
    >;
    _interlinearCache.set(meta.code, bookInter);
  }
  const chTokens = bookInter[String(chapter)];
  if (!chTokens) return null;

  const rawLex = loadRawLexicon();
  const needed: Record<string, LexiconEntry> = {};
  for (const tokens of Object.values(chTokens)) {
    for (const tk of tokens) {
      const s = tk[1];
      if (s && !needed[s] && rawLex[s]) {
        const entry = rawLex[s];
        const override = LEXICON_GLOSS_OVERRIDES[s];
        needed[s] = {
          code: s,
          lang: entry.l,
          lemma: entry.w,
          translit: override?.translit ?? entry.tr,
          gloss: normalizeGloss(s, entry.g),
          morph: entry.m,
          count: entry.n,
          sampleRefs: entry.r,
        };
      }
    }
  }
  return { tokens: chTokens, lexicon: needed };
}

export function formatRefString(refKey: string): string {
  // e.g. "GEN.1.1" -> "Genesis 1:1"
  const parts = refKey.split(".");
  if (parts.length !== 3) return refKey;
  const meta = getBookMeta(parts[0]);
  if (!meta) return refKey;
  return `${meta.name} ${parts[1]}:${parts[2]}`;
}

export function getVerseByRef(refKey: string): {
  refKey: string;
  label: string;
  bookCode: string;
  chapter: number;
  verse: number;
  text: string;
} | null {
  const parts = refKey.split(".");
  if (parts.length !== 3) return null;
  const [code, chStr, vStr] = parts;
  const ch = Number(chStr);
  const v = Number(vStr);
  const chapterData = getChapter(code, ch);
  if (!chapterData) return null;
  const found = chapterData.verses.find((x) => x.v === v);
  if (!found) return null;
  return {
    refKey: `${chapterData.meta.code}.${ch}.${v}`,
    label: `${chapterData.meta.name} ${ch}:${v}`,
    bookCode: chapterData.meta.code,
    chapter: ch,
    verse: v,
    text: found.t,
  };
}

export interface BibleSearchResult {
  bookCode: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  testament: "OT" | "NT";
  category: string;
}

export function searchBible(
  query: string,
  options?: { testament?: string; category?: string; limit?: number }
): { results: BibleSearchResult[]; totalMatches: number } {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return { results: [], totalMatches: 0 };

  const limit = Math.min(options?.limit ?? 40, 100);
  const manifest = getManifest();
  const books = manifest.books.filter((b) => {
    if (options?.testament && options.testament !== "ALL" && b.testament !== options.testament) {
      return false;
    }
    if (options?.category && options.category !== "ALL" && b.category !== options.category) {
      return false;
    }
    return true;
  });

  const results: BibleSearchResult[] = [];
  let totalMatches = 0;

  for (const meta of books) {
    const book = getBook(meta.code);
    if (!book) continue;
    for (const [chKey, verses] of Object.entries(book.chapters)) {
      const chNum = Number(chKey);
      for (const v of verses) {
        if (v.t.toLowerCase().includes(q)) {
          totalMatches++;
          if (results.length < limit) {
            results.push({
              bookCode: meta.code,
              bookName: meta.name,
              chapter: chNum,
              verse: v.v,
              text: v.t,
              testament: meta.testament,
              category: meta.category,
            });
          }
        }
      }
    }
  }

  return { results, totalMatches };
}

export function searchLexicon(query: string, limit = 30): LexiconEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rawLex = loadRawLexicon();
  const out: LexiconEntry[] = [];

  for (const [code, entry] of Object.entries(rawLex)) {
    const override = LEXICON_GLOSS_OVERRIDES[code];
    const translit = override?.translit ?? entry.tr;
    const gloss = normalizeGloss(code, entry.g);
    if (
      code.toLowerCase() === q ||
      code.toLowerCase().startsWith(q) ||
      translit.toLowerCase().includes(q) ||
      gloss.toLowerCase().includes(q) ||
      entry.g.toLowerCase().includes(q) ||
      entry.w.includes(query.trim())
    ) {
      out.push({
        code,
        lang: entry.l,
        lemma: entry.w,
        translit,
        gloss,
        morph: entry.m,
        count: entry.n,
        sampleRefs: entry.r,
      });
    }
  }

  out.sort((a, b) => {
    const aExact = a.code.toLowerCase() === q ? 1 : 0;
    const bExact = b.code.toLowerCase() === q ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;
    return b.count - a.count;
  });

  return out.slice(0, Math.min(limit, 80));
}
