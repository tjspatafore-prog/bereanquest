/**
 * Pure TypeScript Bible reference parser and inline scanner.
 * Safe for both client components and server/PDF utilities (zero Node-only imports).
 */

export interface ParsedScriptureRef {
  raw: string;
  label: string;
  bookCode: string;
  bookName: string;
  chapter: number;
  startVerse?: number;
  endVerse?: number;
}

interface BookEntry {
  code: string;
  name: string;
  singleChapter?: boolean;
  aliases: string[];
}

const BOOKS: BookEntry[] = [
  { code: "GEN", name: "Genesis", aliases: ["Genesis", "Gen", "Ge", "Gn"] },
  { code: "EXO", name: "Exodus", aliases: ["Exodus", "Exod", "Exo", "Ex"] },
  { code: "LEV", name: "Leviticus", aliases: ["Leviticus", "Lev", "Lv"] },
  { code: "NUM", name: "Numbers", aliases: ["Numbers", "Num", "Nm"] },
  { code: "DEU", name: "Deuteronomy", aliases: ["Deuteronomy", "Deut", "Deu", "Dt"] },
  { code: "JOS", name: "Joshua", aliases: ["Joshua", "Josh", "Jos"] },
  { code: "JDG", name: "Judges", aliases: ["Judges", "Judg", "Jdg", "Jg"] },
  { code: "RUT", name: "Ruth", aliases: ["Ruth", "Rut", "Ru"] },
  { code: "1SA", name: "1 Samuel", aliases: ["1 Samuel", "1 Sam", "1Sam", "1 Sa", "1Sa", "1Sm"] },
  { code: "2SA", name: "2 Samuel", aliases: ["2 Samuel", "2 Sam", "2Sam", "2 Sa", "2Sa", "2Sm"] },
  { code: "1KI", name: "1 Kings", aliases: ["1 Kings", "1 Kgs", "1Kgs", "1 Ki", "1Ki", "1Kg"] },
  { code: "2KI", name: "2 Kings", aliases: ["2 Kings", "2 Kgs", "2Kgs", "2 Ki", "2Ki", "2Kg"] },
  { code: "1CH", name: "1 Chronicles", aliases: ["1 Chronicles", "1 Chron", "1Chron", "1 Chr", "1Chr", "1 Ch", "1Ch"] },
  { code: "2CH", name: "2 Chronicles", aliases: ["2 Chronicles", "2 Chron", "2Chron", "2 Chr", "2Chr", "2 Ch", "2Ch"] },
  { code: "EZR", name: "Ezra", aliases: ["Ezra", "Ezr"] },
  { code: "NEH", name: "Nehemiah", aliases: ["Nehemiah", "Neh", "Ne"] },
  { code: "EST", name: "Esther", aliases: ["Esther", "Esth", "Est"] },
  { code: "JOB", name: "Job", aliases: ["Job", "Jb"] },
  { code: "PSA", name: "Psalms", aliases: ["Psalms", "Psalm", "Psa", "Ps"] },
  { code: "PRO", name: "Proverbs", aliases: ["Proverbs", "Prov", "Pro", "Prv", "Pr"] },
  { code: "ECC", name: "Ecclesiastes", aliases: ["Ecclesiastes", "Eccles", "Eccl", "Ecc", "Qoh"] },
  { code: "SNG", name: "Song of Songs", aliases: ["Song of Songs", "Song of Solomon", "Song", "Sng", "SoS", "Cant"] },
  { code: "ISA", name: "Isaiah", aliases: ["Isaiah", "Isa", "Is"] },
  { code: "JER", name: "Jeremiah", aliases: ["Jeremiah", "Jer", "Je"] },
  { code: "LAM", name: "Lamentations", aliases: ["Lamentations", "Lam", "La"] },
  { code: "EZK", name: "Ezekiel", aliases: ["Ezekiel", "Ezek", "Ezk", "Ez"] },
  { code: "DAN", name: "Daniel", aliases: ["Daniel", "Dan", "Da", "Dn"] },
  { code: "HOS", name: "Hosea", aliases: ["Hosea", "Hos", "Ho"] },
  { code: "JOL", name: "Joel", aliases: ["Joel", "Jol", "Jl"] },
  { code: "AMO", name: "Amos", aliases: ["Amos", "Amo", "Am"] },
  { code: "OBA", name: "Obadiah", singleChapter: true, aliases: ["Obadiah", "Obad", "Oba", "Ob"] },
  { code: "JON", name: "Jonah", aliases: ["Jonah", "Jon", "Jnh"] },
  { code: "MIC", name: "Micah", aliases: ["Micah", "Mic", "Mc"] },
  { code: "NAM", name: "Nahum", aliases: ["Nahum", "Nah", "Nam", "Na"] },
  { code: "HAB", name: "Habakkuk", aliases: ["Habakkuk", "Hab", "Hb"] },
  { code: "ZEP", name: "Zephaniah", aliases: ["Zephaniah", "Zeph", "Zep", "Zp"] },
  { code: "HAG", name: "Haggai", aliases: ["Haggai", "Hag", "Hg"] },
  { code: "ZEC", name: "Zechariah", aliases: ["Zechariah", "Zech", "Zec", "Zc"] },
  { code: "MAL", name: "Malachi", aliases: ["Malachi", "Mal", "Ml"] },
  { code: "MAT", name: "Matthew", aliases: ["Matthew", "Matt", "Mat", "Mt"] },
  { code: "MRK", name: "Mark", aliases: ["Mark", "Mrk", "Mk"] },
  { code: "LUK", name: "Luke", aliases: ["Luke", "Luk", "Lk"] },
  { code: "JHN", name: "John", aliases: ["John", "Jhn", "Jn"] },
  { code: "ACT", name: "Acts", aliases: ["Acts", "Act", "Ac"] },
  { code: "ROM", name: "Romans", aliases: ["Romans", "Rom", "Ro", "Rm"] },
  { code: "1CO", name: "1 Corinthians", aliases: ["1 Corinthians", "1 Cor", "1Cor", "1 Co", "1Co"] },
  { code: "2CO", name: "2 Corinthians", aliases: ["2 Corinthians", "2 Cor", "2Cor", "2 Co", "2Co"] },
  { code: "GAL", name: "Galatians", aliases: ["Galatians", "Gal", "Ga"] },
  { code: "EPH", name: "Ephesians", aliases: ["Ephesians", "Eph"] },
  { code: "PHP", name: "Philippians", aliases: ["Philippians", "Phil", "Php", "Pp"] },
  { code: "COL", name: "Colossians", aliases: ["Colossians", "Col"] },
  { code: "1TH", name: "1 Thessalonians", aliases: ["1 Thessalonians", "1 Thess", "1Thess", "1 Thes", "1Thes", "1 Th", "1Th"] },
  { code: "2TH", name: "2 Thessalonians", aliases: ["2 Thessalonians", "2 Thess", "2Thess", "2 Thes", "2Thes", "2 Th", "2Th"] },
  { code: "1TI", name: "1 Timothy", aliases: ["1 Timothy", "1 Tim", "1Tim", "1 Ti", "1Ti"] },
  { code: "2TI", name: "2 Timothy", aliases: ["2 Timothy", "2 Tim", "2Tim", "2 Ti", "2Ti"] },
  { code: "TIT", name: "Titus", aliases: ["Titus", "Tit"] },
  { code: "PHM", name: "Philemon", singleChapter: true, aliases: ["Philemon", "Phlm", "Phm", "Philem"] },
  { code: "HEB", name: "Hebrews", aliases: ["Hebrews", "Heb"] },
  { code: "JAS", name: "James", aliases: ["James", "Jas", "Jm"] },
  { code: "1PE", name: "1 Peter", aliases: ["1 Peter", "1 Pet", "1Pet", "1 Pe", "1Pe", "1Pt"] },
  { code: "2PE", name: "2 Peter", aliases: ["2 Peter", "2 Pet", "2Pet", "2 Pe", "2Pe", "2Pt"] },
  { code: "1JN", name: "1 John", aliases: ["1 John", "1 Jn", "1Jn", "1 Jhn", "1Jhn"] },
  { code: "2JN", name: "2 John", singleChapter: true, aliases: ["2 John", "2 Jn", "2Jn", "2 Jhn", "2Jhn"] },
  { code: "3JN", name: "3 John", singleChapter: true, aliases: ["3 John", "3 Jn", "3Jn", "3 Jhn", "3Jhn"] },
  { code: "JUD", name: "Jude", singleChapter: true, aliases: ["Jude", "Jud"] },
  { code: "REV", name: "Revelation", aliases: ["Revelation", "Rev", "Re"] },
];

const ALIAS_MAP = new Map<string, BookEntry>();
const ALL_ALIASES: string[] = [];

for (const b of BOOKS) {
  for (const a of b.aliases) {
    ALIAS_MAP.set(a.toLowerCase().replace(/\./g, ""), b);
    ALL_ALIASES.push(a);
  }
}

// Sort longest alias first so "1 Samuel" matches before "Samuel", "Song of Songs" before "Song", "Phil" before "Ph"
ALL_ALIASES.sort((a, b) => b.length - a.length);

// Require at least 2-letter abbreviations with explicit chapter numbers to avoid false positives
const SCAN_ALIASES = ALL_ALIASES.filter((a) => a.length >= 2).map((a) =>
  a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+")
);

// Matches e.g.: "Heb 1:8–9", "1 Ki 8:10-11", "Acts 2", "Gen 1:1–2:3", "Rom. 10:6–8", "Jude 24"
const REF_SCAN_RE = new RegExp(
  `(?<![A-Za-z0-9])(${SCAN_ALIASES.join("|")})\\.?\\s+(\\d{1,3})(?::(\\d{1,3})(?:\\s*[\\u2013\\u2014-]\\s*(?:(\\d{1,3}):)?(\\d{1,3}))?)?(?![A-Za-z0-9])`,
  "g"
);

// Very short 2-letter aliases are only matched when followed by `:verse` (prevents "Is 2" or "Am 3" false positives!)
const SHORT_AMBIGUOUS_ALIASES = new Set(["is", "am", "la", "ne", "ex", "ge", "gn", "lv", "nm", "dt", "jg", "ru", "ez", "da", "dn", "ho", "jl", "ob", "mc", "na", "hb", "zp", "hg", "zc", "ml", "mt", "mk", "lk", "jn", "ac", "ro", "rm", "ga", "pp", "jm", "re"]);

function buildParsed(
  raw: string,
  aliasRaw: string,
  num1: string,
  num2?: string,
  num3?: string,
  num4?: string
): ParsedScriptureRef | null {
  const key = aliasRaw.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ").trim();
  const book = ALIAS_MAP.get(key);
  if (!book) return null;

  // Reject bare 2-letter ambiguous alias without `:verse`
  if (SHORT_AMBIGUOUS_ALIASES.has(key) && !num2) return null;

  const first = Number(num1);
  if (!Number.isFinite(first) || first < 1) return null;

  // Single-chapter books: "Jude 24" means chapter 1 verse 24; "Jude 1:24" also means chapter 1 verse 24
  let chapter = first;
  let startVerse: number | undefined;
  let endVerse: number | undefined;

  if (book.singleChapter && !num2) {
    chapter = 1;
    startVerse = first;
    endVerse = first;
  } else {
    if (num2) {
      startVerse = Number(num2);
      if (!num3 && num4) {
        endVerse = Number(num4);
      } else if (num3 && num4) {
        // Cross-chapter range like Gen 1:1–2:3 — open chapter 1 starting at v.1 to end of chapter
        endVerse = 999;
      } else {
        endVerse = startVerse;
      }
    }
  }

  const label =
    startVerse === undefined
      ? `${book.name} ${chapter}`
      : endVerse === undefined || endVerse === startVerse
      ? `${book.name} ${chapter}:${startVerse}`
      : endVerse >= 999
      ? `${book.name} ${chapter}:${startVerse}+`
      : `${book.name} ${chapter}:${startVerse}–${endVerse}`;

  return {
    raw: raw.trim(),
    label,
    bookCode: book.code,
    bookName: book.name,
    chapter,
    startVerse,
    endVerse,
  };
}

/**
 * Parses a single Bible reference string like "Heb 1:8–9", "Acts 2", or "Jude 24".
 */
export function parseScriptureRef(input: string): ParsedScriptureRef | null {
  if (!input) return null;
  REF_SCAN_RE.lastIndex = 0;
  const m = REF_SCAN_RE.exec(input.trim());
  if (!m) return null;
  return buildParsed(m[0], m[1], m[2], m[3], m[4], m[5]);
}

export type TextOrRefSegment =
  | { kind: "text"; text: string }
  | { kind: "ref"; text: string; ref: ParsedScriptureRef };

/**
 * Splits text into plain text segments and detected explicit Bible references.
 */
export function splitTextWithScriptureRefs(text: string): TextOrRefSegment[] {
  if (!text) return [];
  const out: TextOrRefSegment[] = [];
  let cursor = 0;
  REF_SCAN_RE.lastIndex = 0;

  let m: RegExpExecArray | null;
  while ((m = REF_SCAN_RE.exec(text)) !== null) {
    const parsed = buildParsed(m[0], m[1], m[2], m[3], m[4], m[5]);
    if (!parsed) continue;
    if (m.index > cursor) {
      out.push({ kind: "text", text: text.slice(cursor, m.index) });
    }
    out.push({ kind: "ref", text: m[0], ref: parsed });
    cursor = m.index + m[0].length;
  }

  if (cursor < text.length) {
    out.push({ kind: "text", text: text.slice(cursor) });
  }
  return out;
}
