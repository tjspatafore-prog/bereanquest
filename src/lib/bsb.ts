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

export interface StrongsDefinition {
  strongsDef: string;
  usage?: string;
  derivation?: string;
  pronunciation?: string;
}

export interface LexiconEntry {
  code: string;
  lang: "he" | "arc" | "el";
  lemma: string;
  translit: string;
  gloss: string;
  morph: string;
  count: number;
  sampleRefs: string[];
  shortDef?: string;
}

interface RawStrongsDef {
  d?: string;
  u?: string;
  e?: string;
  p?: string;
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
let _strongsDefs: Record<string, RawStrongsDef> | null = null;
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

function loadStrongsDefs(): Record<string, RawStrongsDef> {
  if (!_strongsDefs) {
    const filePath = path.join(DATA_ROOT, "strongs-defs.json");
    if (!fs.existsSync(filePath)) {
      _strongsDefs = {};
    } else {
      const raw = fs.readFileSync(filePath, "utf8");
      _strongsDefs = JSON.parse(raw) as Record<string, RawStrongsDef>;
    }
  }
  return _strongsDefs;
}

export function getStrongsDefinition(code: string): StrongsDefinition | null {
  const normalized = code.trim().toUpperCase();
  const defs = loadStrongsDefs();
  const base = normalized.replace(/[A-Z]+$/, "");
  const raw = defs[normalized] ?? defs[base];
  if (!raw || (!raw.d && !raw.u && !raw.e && !raw.p)) return null;
  return {
    strongsDef: raw.d ?? "",
    usage: raw.u,
    derivation: raw.e,
    pronunciation: raw.p,
  };
}

function makeShortDef(code: string): string | undefined {
  const def = getStrongsDefinition(code);
  if (!def) return undefined;
  const src = (def.strongsDef || def.usage || "").trim();
  if (!src) return undefined;
  if (src.length <= 185) return src;
  const cut = src.slice(0, 185);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, "")}…`;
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
    shortDef: makeShortDef(normalized),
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
          shortDef: makeShortDef(s),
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
    const shortDef = makeShortDef(code);
    const fullDefText = q.length >= 3 ? getStrongsDefinition(code)?.strongsDef ?? "" : "";
    if (
      code.toLowerCase() === q ||
      code.toLowerCase().startsWith(q) ||
      translit.toLowerCase().includes(q) ||
      gloss.toLowerCase().includes(q) ||
      entry.g.toLowerCase().includes(q) ||
      entry.w.includes(query.trim()) ||
      (q.length >= 3 && fullDefText.toLowerCase().includes(q))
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
        shortDef,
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

/**
 * Decodes compact BSB/Robinson/Hebrew morphology codes into clear, readable descriptions.
 */
export function decodeMorphology(morph: string, lang: "he" | "arc" | "el"): string {
  if (!morph) return "Unparsed grammatical form";
  const m = morph.trim();

  if (lang === "el") {
    const parts = m.split("-");
    const posMap: Record<string, string> = {
      V: "Verb",
      N: "Noun",
      Adj: "Adjective",
      A: "Adjective",
      Adv: "Adverb",
      P: "Pronoun",
      R: "Pronoun",
      Prep: "Preposition",
      Conj: "Conjunction",
      C: "Conjunction",
      Art: "Article",
      T: "Article",
      Prt: "Particle",
      I: "Interjection",
      D: "Demonstrative",
    };
    const tenseMap: Record<string, string> = {
      P: "Present",
      I: "Imperfect",
      F: "Future",
      A: "Aorist",
      R: "Perfect",
      L: "Pluperfect",
    };
    const voiceMap: Record<string, string> = {
      A: "Active",
      M: "Middle",
      P: "Passive",
      "M/P": "Middle/Passive",
      D: "Deponent",
    };
    const moodMap: Record<string, string> = {
      I: "Indicative",
      S: "Subjunctive",
      O: "Optative",
      M: "Imperative",
      N: "Infinitive",
      P: "Participle",
    };
    const caseMap: Record<string, string> = {
      N: "Nominative",
      G: "Genitive",
      D: "Dative",
      A: "Accusative",
      V: "Vocative",
    };
    const genderMap: Record<string, string> = { M: "Masculine", F: "Feminine", N: "Neuter" };
    const numMap: Record<string, string> = { S: "Singular", P: "Plural" };

    const out: string[] = [];
    const pos = posMap[parts[0]] ?? parts[0];
    out.push(pos);

    if (parts[0] === "V" && parts[1] && parts[1].length === 3) {
      const [t, v, md] = parts[1].split("");
      if (tenseMap[t]) out.push(tenseMap[t]);
      if (voiceMap[v]) out.push(voiceMap[v]);
      if (moodMap[md]) out.push(moodMap[md]);
      if (parts[2]) {
        if (/^[123][SP]$/.test(parts[2])) {
          out.push(`${parts[2][0]}${parts[2][0] === "1" ? "st" : parts[2][0] === "2" ? "nd" : "rd"} ${numMap[parts[2][1]]}`);
        } else if (parts[2].length === 3) {
          if (caseMap[parts[2][0]]) out.push(caseMap[parts[2][0]]);
          if (genderMap[parts[2][1]]) out.push(genderMap[parts[2][1]]);
          if (numMap[parts[2][2]]) out.push(numMap[parts[2][2]]);
        }
      }
      return out.join(" · ");
    }

    if (parts[1] && /^[NGDAV][MFN][SP]$/.test(parts[1])) {
      out.push(caseMap[parts[1][0]]);
      out.push(genderMap[parts[1][1]]);
      out.push(numMap[parts[1][2]]);
      return out.join(" · ");
    }
    return parts.length > 1 ? `${pos} (${parts.slice(1).join(" ")})` : pos;
  }

  // Hebrew & Aramaic BSB morphology tokens (e.g., "V-Qal-Perf-3ms", "N-ms", "Prep-l | N-fsc")
  const hebTokens: Record<string, string> = {
    V: "Verb",
    N: "Noun",
    Adj: "Adjective",
    Adv: "Adverb",
    Prep: "Preposition",
    Conj: "Conjunction",
    Art: "Definite Article",
    Pro: "Pronoun",
    DirObjM: "Direct-Object Marker",
    Prt: "Particle",
    Interj: "Interjection",
    Qal: "Qal (simple active)",
    Nifal: "Niphal (passive/reflexive)",
    Piel: "Piel (intensive)",
    Pual: "Pual (intensive passive)",
    Hifil: "Hiphil (causative)",
    Hofal: "Hophal (causative passive)",
    Hitpael: "Hitpael (reflexive)",
    Perf: "Perfect",
    Imperf: "Imperfect",
    ConsecImperf: "Wayyiqtol (narrative)",
    Ptcpl: "Participle",
    Imp: "Imperative",
    Inf: "Infinitive",
    ms: "Masc. Sing.",
    mp: "Masc. Pl.",
    fs: "Fem. Sing.",
    fp: "Fem. Pl.",
    msc: "Masc. Sing. Construct",
    fsc: "Fem. Sing. Construct",
    mpc: "Masc. Pl. Construct",
    fpc: "Fem. Pl. Construct",
    cs: "Common Sing.",
    cp: "Common Pl.",
    "3ms": "3rd Masc. Sing.",
    "3fs": "3rd Fem. Sing.",
    "3mp": "3rd Masc. Pl.",
    "3cp": "3rd Common Pl.",
    "2ms": "2nd Masc. Sing.",
    "2fs": "2nd Fem. Sing.",
    "2mp": "2nd Masc. Pl.",
    "1cs": "1st Sing.",
    "1cp": "1st Pl.",
  };

  return m
    .split("|")
    .map((segment) =>
      segment
        .trim()
        .split("-")
        .map((t) => hebTokens[t] ?? t)
        .join(" · ")
    )
    .join(" + ");
}

export interface ConcordanceBookStat {
  bookCode: string;
  bookName: string;
  testament: "OT" | "NT";
  count: number;
}

export interface ConcordanceOccurrence {
  refKey: string;
  label: string;
  bookCode: string;
  bookName: string;
  testament: "OT" | "NT";
  chapter: number;
  verse: number;
  text: string;
}

interface CachedConcordance {
  total: number;
  otCount: number;
  ntCount: number;
  books: ConcordanceBookStat[];
  hits: { bookCode: string; bookName: string; testament: "OT" | "NT"; chapter: number; verse: number }[];
}

const _concordanceCache = new Map<string, CachedConcordance>();

function getOrBuildConcordance(code: string): CachedConcordance {
  const normalized = code.trim().toUpperCase();
  const cached = _concordanceCache.get(normalized);
  if (cached) return cached;

  const isGreek = normalized.startsWith("G");
  const isHebrew = normalized.startsWith("H");
  const manifest = getManifest();
  const booksToScan = manifest.books.filter((b) =>
    isGreek ? b.testament === "NT" : isHebrew ? b.testament === "OT" : true
  );

  let otCount = 0;
  let ntCount = 0;
  const books: ConcordanceBookStat[] = [];
  const hits: CachedConcordance["hits"] = [];

  for (const meta of booksToScan) {
    let bookInter = _interlinearCache.get(meta.code);
    if (!bookInter) {
      const filePath = path.join(DATA_ROOT, "interlinear", `${meta.code}.json`);
      if (!fs.existsSync(filePath)) continue;
      bookInter = JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<
        string,
        Record<string, InterlinearToken[]>
      >;
      _interlinearCache.set(meta.code, bookInter);
    }

    let bookCount = 0;
    const chKeys = Object.keys(bookInter).sort((a, b) => Number(a) - Number(b));
    for (const chKey of chKeys) {
      const chObj = bookInter[chKey];
      const vKeys = Object.keys(chObj).sort((a, b) => Number(a) - Number(b));
      for (const vKey of vKeys) {
        const tokens = chObj[vKey];
        if (tokens.some((tk) => tk[1] === normalized)) {
          bookCount++;
          if (hits.length < 2500) {
            hits.push({
              bookCode: meta.code,
              bookName: meta.name,
              testament: meta.testament,
              chapter: Number(chKey),
              verse: Number(vKey),
            });
          }
        }
      }
    }

    if (bookCount > 0) {
      if (meta.testament === "OT") otCount += bookCount;
      else ntCount += bookCount;
      books.push({
        bookCode: meta.code,
        bookName: meta.name,
        testament: meta.testament,
        count: bookCount,
      });
    }
  }

  const result: CachedConcordance = {
    total: otCount + ntCount,
    otCount,
    ntCount,
    books,
    hits,
  };

  if (_concordanceCache.size >= 200) {
    const firstKey = _concordanceCache.keys().next().value;
    if (firstKey) _concordanceCache.delete(firstKey);
  }
  _concordanceCache.set(normalized, result);
  return result;
}

export function getStrongsConcordance(
  code: string,
  options?: { testament?: "ALL" | "OT" | "NT"; bookCode?: string; limit?: number }
): {
  total: number;
  otCount: number;
  ntCount: number;
  books: ConcordanceBookStat[];
  occurrences: ConcordanceOccurrence[];
} {
  const data = getOrBuildConcordance(code);
  const testament = options?.testament ?? "ALL";
  const bookFilter = options?.bookCode?.trim().toUpperCase() || "";
  const limit = Math.min(Math.max(options?.limit ?? 40, 1), 80);

  const filtered = data.hits.filter((h) => {
    if (testament !== "ALL" && h.testament !== testament) return false;
    if (bookFilter && h.bookCode !== bookFilter) return false;
    return true;
  });

  const occurrences: ConcordanceOccurrence[] = [];
  for (const h of filtered.slice(0, limit)) {
    const ch = getChapter(h.bookCode, h.chapter);
    const v = ch?.verses.find((x) => x.v === h.verse);
    if (!v) continue;
    occurrences.push({
      refKey: `${h.bookCode}.${h.chapter}.${h.verse}`,
      label: `${h.bookName} ${h.chapter}:${h.verse}`,
      bookCode: h.bookCode,
      bookName: h.bookName,
      testament: h.testament,
      chapter: h.chapter,
      verse: h.verse,
      text: v.t,
    });
  }

  return {
    total: data.total,
    otCount: data.otCount,
    ntCount: data.ntCount,
    books: data.books,
    occurrences,
  };
}
