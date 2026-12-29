import fs from "node:fs";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import type { Lesson, TrackMeta } from "@/data/tracks/types";
import { parseBeatDialogue } from "@/lib/dialogue";
import { groupPoeticStanzas, isPoeticBook, splitPoeticLines } from "@/lib/poetry";
import { shortGrammarTag } from "@/lib/scholar-helpers";
import { getBookMeta, getChapterInterlinear, getLexiconEntry, getPassage } from "@/lib/bsb";
import { stripMarkdown } from "@/components/RichText";
import { formatNoteRefLabel } from "@/lib/highlights";

const PAGE_W = 612; // US Letter 8.5 in
const PAGE_H = 792; // US Letter 11 in
const MARGIN_X = 44;
const MARGIN_TOP = 48;
const MARGIN_BOTTOM = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const COLOR_INK = rgb(0.11, 0.15, 0.23); // Deep navy-charcoal
const COLOR_MUTED = rgb(0.36, 0.4, 0.47);
const COLOR_GOLD = rgb(0.62, 0.46, 0.16);
const COLOR_BORDER = rgb(0.83, 0.81, 0.76);
const COLOR_CREAM = rgb(0.98, 0.97, 0.94);
const COLOR_SOFT_GOLD = rgb(0.98, 0.95, 0.87);

const FONTS_DIR = path.join(process.cwd(), "data", "fonts");

interface FontBuffers {
  serifRegular: Buffer;
  serifBold: Buffer;
  serifItalic: Buffer;
  hebrewRegular: Buffer;
  hebrewBold: Buffer;
}

let _fontBuffers: FontBuffers | null = null;
function loadFontBuffers(): FontBuffers {
  if (!_fontBuffers) {
    _fontBuffers = {
      serifRegular: fs.readFileSync(path.join(FONTS_DIR, "NotoSerif-Regular.ttf")),
      serifBold: fs.readFileSync(path.join(FONTS_DIR, "NotoSerif-Bold.ttf")),
      serifItalic: fs.readFileSync(path.join(FONTS_DIR, "NotoSerif-Italic.ttf")),
      hebrewRegular: fs.readFileSync(path.join(FONTS_DIR, "NotoSerifHebrew-Regular.ttf")),
      hebrewBold: fs.readFileSync(path.join(FONTS_DIR, "NotoSerifHebrew-Bold.ttf")),
    };
  }
  return _fontBuffers;
}

interface FontSet {
  // Fast WinAnsi Type 1 fonts for 99% of English prose (1-byte ASCII = tiny PDFs & blazing speed!)
  winRegular: PDFFont;
  winBold: PDFFont;
  winItalic: PDFFont;
  winCharSet: Set<number>;
  // Lazily embedded subsetted TrueType Unicode fonts for Greek, Hebrew & scholarly diacritics
  doc: PDFDocument;
  _unicodeRegular: PDFFont | null;
  _unicodeBold: PDFFont | null;
  _unicodeItalic: PDFFont | null;
  _hebrewRegular: PDFFont | null;
  _hebrewBold: PDFFont | null;
  _unicodeCharSet: Set<number> | null;
  _hebrewCharSet: Set<number> | null;
  _widthCache: Map<string, number>;
  ensureUnicodeFonts: () => Promise<void>;
  ensureHebrewFonts: () => Promise<void>;
}

const FALLBACK_CHAR_MAP: Record<string, string> = {
  "\u2192": "->",
  "\u2190": "<-",
  "\u2194": "<->",
  "\u21D2": "=>",
  "\u2260": "!=",
  "\u2264": "<=",
  "\u2265": ">=",
  "\u2248": "~",
  "\u2713": "v",
  "\u2714": "v",
  "\u2605": "*",
  "\u2606": "*",
  "\u02BE": "'", // ʾ aleph
  "\u02BF": "'", // ʿ ayin
  "\u02BC": "'",
  "\u02BB": "'",
  "\u02B9": "'",
  "\u01DD": "e",
  "\u0259": "e",
  "\u018E": "E",
  "\u1E07": "b",
  "\u1E06": "B",
  "\u1E0F": "d",
  "\u1E0E": "D",
  "\u1E21": "g",
  "\u1E20": "G",
  "\u1E25": "h",
  "\u1E24": "H",
  "\u1E35": "k",
  "\u1E34": "K",
  "\u1E57": "p",
  "\u1E56": "P",
  "\u1E63": "s",
  "\u1E62": "S",
  "\u1E6D": "t",
  "\u1E6C": "T",
  "\u1E6F": "t",
  "\u1E6E": "T",
  "\u0161": "s",
  "\u0160": "S",
  "\u015B": "s",
  "\u015A": "S",
  "\u0101": "a",
  "\u0100": "A",
  "\u0103": "a",
  "\u0102": "A",
  "\u0113": "e",
  "\u0112": "E",
  "\u0115": "e",
  "\u0114": "E",
  "\u012B": "i",
  "\u012A": "I",
  "\u012D": "i",
  "\u012C": "I",
  "\u014D": "o",
  "\u014C": "O",
  "\u014F": "o",
  "\u014E": "O",
  "\u016B": "u",
  "\u016A": "U",
  "\u016D": "u",
  "\u016C": "U",
  "\u00A0": " ",
  "\u2009": " ",
  "\u200B": "",
  "\u200E": "",
  "\u200F": "",
  "\uFEFF": "",
};

const HEBREW_CHAR_RE = /[\u0590-\u05FF\uFB1D-\uFB4F]/;
const HEBREW_COMBINING_RE = /[\u0591-\u05C7]/;
const GREEK_CHAR_RE = /[\u0370-\u03FF\u1F00-\u1FFF]/;

/**
 * Strips inline markdown (`***`, `**`, `*`, `` ` ``) and control/bidi characters
 * while keeping real Unicode Hebrew, Greek, diacritics, and punctuation.
 */
export function cleanPdfSource(raw: string): string {
  if (!raw) return "";
  return stripMarkdown(raw)
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, "")
    .replace(/\u00A0/g, " ")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function sanitizeForCharSet(text: string, charSet: Set<number>): string {
  let out = "";
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (cp === undefined) continue;
    if (charSet.has(cp)) {
      out += ch;
      continue;
    }
    const mapped = FALLBACK_CHAR_MAP[ch];
    if (mapped !== undefined) {
      for (const m of mapped) {
        const mcp = m.codePointAt(0);
        if (mcp !== undefined && charSet.has(mcp)) out += m;
      }
      continue;
    }
    const nfd = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (nfd && nfd !== ch) {
      let kept = "";
      for (const nc of nfd) {
        const ncp = nc.codePointAt(0);
        if (ncp !== undefined && charSet.has(ncp)) kept += nc;
      }
      if (kept) out += kept;
    }
  }
  return out;
}

/**
 * Reverses a Hebrew run in visual order BY GRAPHEME CLUSTER so niqqud vowel points
 * and cantillation marks remain attached to their base consonants.
 */
function reverseHebrewClusters(hebrew: string): string {
  const clusters: string[] = [];
  for (const ch of hebrew) {
    if (HEBREW_COMBINING_RE.test(ch) && clusters.length > 0) {
      clusters[clusters.length - 1] += ch;
    } else {
      clusters.push(ch);
    }
  }
  return clusters.reverse().join("");
}

export function makeSafeFilename(raw: string): string {
  return raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 96);
}

function hexToRgb(hex: string | undefined): RGB {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return COLOR_GOLD;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return rgb(r, g, b);
}

type FontStyle = "regular" | "bold" | "italic";

interface WrappedSegment {
  text: string;
  font: PDFFont;
  width: number;
}

interface WrappedLine {
  segments: WrappedSegment[];
  totalWidth: number;
}

function hasAnyHebrew(str: string): boolean {
  return HEBREW_CHAR_RE.test(str);
}

function hasAnyNonWinAnsi(str: string, winCharSet: Set<number>): boolean {
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp !== undefined && !winCharSet.has(cp)) return true;
  }
  return false;
}

function hasAnyUnicodeGreekOrSpecial(str: string, winCharSet: Set<number>): boolean {
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp === undefined || HEBREW_CHAR_RE.test(ch) || winCharSet.has(cp)) continue;
    if (GREEK_CHAR_RE.test(ch)) return true;
    // Keep arrows and scholarly diacritics mapped in FALLBACK_CHAR_MAP fast in WinAnsi
    if (FALLBACK_CHAR_MAP[ch] === undefined) return true;
  }
  return false;
}

class PdfWriter {
  doc: PDFDocument;
  fonts: FontSet;
  page: PDFPage;
  pageNumber: number;
  y: number;
  headerTitle: string;
  accent: RGB;

  constructor(doc: PDFDocument, fonts: FontSet, headerTitle: string, accent: RGB) {
    this.doc = doc;
    this.fonts = fonts;
    this.headerTitle = sanitizeForCharSet(cleanPdfSource(headerTitle), fonts.winCharSet);
    this.accent = accent;
    this.page = doc.addPage([PAGE_W, PAGE_H]);
    this.pageNumber = 1;
    this.y = PAGE_H - MARGIN_TOP;
  }

  newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    this.pageNumber++;
    this.y = PAGE_H - MARGIN_TOP;
  }

  ensureSpace(heightNeeded: number) {
    if (this.y - heightNeeded < MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  private winFont(style: FontStyle): PDFFont {
    if (style === "bold") return this.fonts.winBold;
    if (style === "italic") return this.fonts.winItalic;
    return this.fonts.winRegular;
  }

  private unicodeFont(style: FontStyle): PDFFont {
    if (style === "bold") return this.fonts._unicodeBold ?? this.fonts.winBold;
    if (style === "italic") return this.fonts._unicodeItalic ?? this.fonts.winItalic;
    return this.fonts._unicodeRegular ?? this.fonts.winRegular;
  }

  private hebrewFont(style: FontStyle): PDFFont {
    return style === "bold"
      ? (this.fonts._hebrewBold ?? this.fonts._hebrewRegular!)
      : this.fonts._hebrewRegular!;
  }

  private measure(text: string, font: PDFFont, fontKey: string, size: number): number {
    // Fast width cache avoids repeated fontkit calls on common Unicode/Greek/Hebrew lemmas
    if (fontKey.startsWith("w")) {
      return font.widthOfTextAtSize(text, size);
    }
    const cacheKey = `${fontKey}:${size}:${text}`;
    const cached = this.fonts._widthCache.get(cacheKey);
    if (cached !== undefined) return cached;
    const w = font.widthOfTextAtSize(text, size);
    if (this.fonts._widthCache.size < 4000) {
      this.fonts._widthCache.set(cacheKey, w);
    }
    return w;
  }

  /**
   * Splits a single word into WinAnsi (fast Type 1), NotoSerif (embedded Greek/Unicode),
   * and NotoSerifHebrew (embedded RTL Hebrew + niqqud) runs.
   */
  private resolveWordSegments(token: string, style: FontStyle, size: number): WrappedSegment[] {
    const winF = this.winFont(style);
    const winKey = `w${style[0]}`;

    // Fast path: 98%+ of tokens are pure ASCII/WinAnsi
    if (!hasAnyNonWinAnsi(token, this.fonts.winCharSet)) {
      return [{ text: token, font: winF, width: winF.widthOfTextAtSize(token, size) }];
    }

    const segs: WrappedSegment[] = [];
    let buf = "";
    let bufKind: "win" | "uni" | "heb" = "win";

    const flush = () => {
      if (!buf) return;
      if (bufKind === "win") {
        const safe = sanitizeForCharSet(buf, this.fonts.winCharSet);
        if (safe) segs.push({ text: safe, font: winF, width: winF.widthOfTextAtSize(safe, size) });
      } else if (bufKind === "heb") {
        const hebF = this.hebrewFont(style);
        const hSet = this.fonts._hebrewCharSet;
        if (hebF && hSet) {
          const safe = sanitizeForCharSet(buf, hSet);
          const visual = reverseHebrewClusters(safe);
          if (visual) {
            segs.push({
              text: visual,
              font: hebF,
              width: this.measure(visual, hebF, `h${style[0]}`, size),
            });
          }
        }
      } else {
        const uniF = this.unicodeFont(style);
        const uSet = this.fonts._unicodeCharSet;
        if (uSet) {
          const safe = sanitizeForCharSet(buf, uSet);
          if (safe) {
            segs.push({
              text: safe,
              font: uniF,
              width: this.measure(safe, uniF, `u${style[0]}`, size),
            });
          }
        } else {
          const safe = sanitizeForCharSet(buf, this.fonts.winCharSet);
          if (safe) segs.push({ text: safe, font: winF, width: winF.widthOfTextAtSize(safe, size) });
        }
      }
      buf = "";
    };

    for (const ch of token) {
      const cp = ch.codePointAt(0);
      if (cp === undefined) continue;

      // Keep Hebrew combining marks attached to the active Hebrew buffer
      if (HEBREW_COMBINING_RE.test(ch) && buf && bufKind === "heb") {
        buf += ch;
        continue;
      }

      let kind: "win" | "uni" | "heb";
      if (HEBREW_CHAR_RE.test(ch)) {
        kind = "heb";
      } else if (this.fonts.winCharSet.has(cp)) {
        kind = "win";
      } else if (GREEK_CHAR_RE.test(ch) || FALLBACK_CHAR_MAP[ch] === undefined) {
        kind = this.fonts._unicodeCharSet?.has(cp) ? "uni" : "win";
      } else {
        // Known scholarly transliteration / arrow -> compact WinAnsi mapping
        const mapped = FALLBACK_CHAR_MAP[ch];
        if (mapped) {
          if (bufKind !== "win") flush();
          bufKind = "win";
          buf += mapped;
          continue;
        }
        kind = "win";
      }

      if (!buf) {
        buf = ch;
        bufKind = kind;
      } else if (kind === bufKind) {
        buf += ch;
      } else {
        flush();
        buf = ch;
        bufKind = kind;
      }
    }
    flush();
    // Silence unused var warning in strict TS
    void winKey;
    return segs;
  }

  wrapText(raw: string, style: FontStyle, size: number, maxWidth: number): WrappedLine[] {
    const clean = cleanPdfSource(raw);
    if (!clean) return [];
    const winF = this.winFont(style);
    const spaceW = winF.widthOfTextAtSize(" ", size);
    const tokens = clean.split(/\s+/).filter(Boolean);
    const lines: WrappedLine[] = [];
    let currentSegs: WrappedSegment[] = [];
    let currentW = 0;

    const pushLine = () => {
      if (currentSegs.length > 0) {
        lines.push({ segments: currentSegs, totalWidth: currentW });
      }
      currentSegs = [];
      currentW = 0;
    };

    const appendSegments = (segs: WrappedSegment[], addSpaceBefore: boolean) => {
      if (addSpaceBefore && currentSegs.length > 0) {
        const prev = currentSegs[currentSegs.length - 1];
        if (prev && prev.font === winF) {
          prev.text += " ";
          prev.width += spaceW;
        } else {
          currentSegs.push({ text: " ", font: winF, width: spaceW });
        }
        currentW += spaceW;
      }
      for (const s of segs) {
        const prev = currentSegs[currentSegs.length - 1];
        if (prev && prev.font === s.font) {
          prev.text += s.text;
          prev.width += s.width;
        } else {
          currentSegs.push({ ...s });
        }
        currentW += s.width;
      }
    };

    for (const token of tokens) {
      const wordSegs = this.resolveWordSegments(token, style, size);
      if (wordSegs.length === 0) continue;
      const wordW = wordSegs.reduce((sum, s) => sum + s.width, 0);
      const needed = currentSegs.length > 0 ? spaceW + wordW : wordW;

      if (currentW + needed <= maxWidth) {
        appendSegments(wordSegs, currentSegs.length > 0);
      } else {
        if (currentSegs.length > 0) pushLine();
        if (wordW <= maxWidth) {
          appendSegments(wordSegs, false);
        } else {
          const safeWord = sanitizeForCharSet(token, this.fonts.winCharSet);
          let chunk = "";
          for (const ch of safeWord) {
            if (winF.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) {
                const cw = winF.widthOfTextAtSize(chunk, size);
                lines.push({ segments: [{ text: chunk, font: winF, width: cw }], totalWidth: cw });
              }
              chunk = ch;
            }
          }
          if (chunk) {
            const cw = winF.widthOfTextAtSize(chunk, size);
            currentSegs = [{ text: chunk, font: winF, width: cw }];
            currentW = cw;
          }
        }
      }
    }
    pushLine();
    return lines;
  }

  drawWrappedLine(page: PDFPage, line: WrappedLine, x: number, yBaseline: number, size: number, color: RGB) {
    let cx = x;
    for (const seg of line.segments) {
      if (!seg.text) continue;
      page.drawText(seg.text, {
        x: cx,
        y: yBaseline,
        size,
        font: seg.font,
        color,
      });
      cx += seg.width;
    }
  }

  drawParagraph(
    text: string,
    opts: {
      style?: FontStyle;
      size?: number;
      lineHeight?: number;
      color?: RGB;
      indent?: number;
      spaceAfter?: number;
    } = {}
  ) {
    const style = opts.style ?? "regular";
    const size = opts.size ?? 9.1;
    const lineHeight = opts.lineHeight ?? size * 1.36;
    const color = opts.color ?? COLOR_INK;
    const indent = opts.indent ?? 0;
    const maxWidth = CONTENT_W - indent;

    const lines = this.wrapText(text, style, size, maxWidth);
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      this.drawWrappedLine(this.page, line, MARGIN_X + indent, this.y - size, size, color);
      this.y -= lineHeight;
    }
    if (opts.spaceAfter) {
      this.y -= opts.spaceAfter;
    }
  }

  drawSectionLabel(label: string) {
    this.ensureSpace(22);
    this.y -= 3;
    const safe = sanitizeForCharSet(cleanPdfSource(label).toUpperCase(), this.fonts.winCharSet);
    this.page.drawText(safe, {
      x: MARGIN_X,
      y: this.y - 7.5,
      size: 7.5,
      font: this.fonts.winBold,
      color: this.accent,
    });
    this.y -= 11;
    this.page.drawLine({
      start: { x: MARGIN_X, y: this.y },
      end: { x: PAGE_W - MARGIN_X, y: this.y },
      thickness: 0.6,
      color: COLOR_BORDER,
    });
    this.y -= 6;
  }

  drawCalloutBox(title: string, bodyLines: string[], fillColor: RGB, borderColor: RGB, compact = false) {
    const padX = compact ? 8 : 10;
    const padY = compact ? 5.5 : 8;
    const innerW = CONTENT_W - padX * 2;
    const titleSize = compact ? 9 : 10.2;
    const bodySize = compact ? 7.9 : 9;
    const titleLh = titleSize * 1.3;
    const bodyLh = bodySize * 1.32;

    const wrappedBlocks: { line: WrappedLine; size: number; lh: number; color: RGB }[] = [];
    for (const line of this.wrapText(title, "bold", titleSize, innerW)) {
      wrappedBlocks.push({ line, size: titleSize, lh: titleLh, color: COLOR_INK });
    }
    for (const para of bodyLines) {
      for (const line of this.wrapText(para, "regular", bodySize, innerW)) {
        wrappedBlocks.push({ line, size: bodySize, lh: bodyLh, color: COLOR_INK });
      }
    }

    const totalH = padY * 2 + wrappedBlocks.reduce((s, b) => s + b.lh, 0);
    if (totalH < PAGE_H - MARGIN_TOP - MARGIN_BOTTOM) {
      this.ensureSpace(totalH + 4);
      const boxBottom = this.y - totalH;
      this.page.drawRectangle({
        x: MARGIN_X,
        y: boxBottom,
        width: CONTENT_W,
        height: totalH,
        color: fillColor,
        borderColor,
        borderWidth: 0.65,
      });
      this.page.drawRectangle({
        x: MARGIN_X,
        y: boxBottom,
        width: 2.8,
        height: totalH,
        color: borderColor,
      });
      let cy = this.y - padY;
      for (const b of wrappedBlocks) {
        this.drawWrappedLine(this.page, b.line, MARGIN_X + padX, cy - b.size, b.size, b.color);
        cy -= b.lh;
      }
      this.y = boxBottom - (compact ? 5.5 : 8);
    } else {
      this.drawParagraph(title, { style: "bold", size: titleSize, spaceAfter: 2 });
      for (const para of bodyLines) {
        this.drawParagraph(para, { style: "regular", size: bodySize, indent: 8, spaceAfter: 2 });
      }
    }
  }

  stampHeadersAndFooters(skipCoverPage = false) {
    const pages = this.doc.getPages();
    const total = pages.length;
    const footerLeft = sanitizeForCharSet(
      "BereanQuest  ·  Berean Standard Bible (Public Domain)",
      this.fonts.winCharSet
    );
    pages.forEach((p, idx) => {
      if (skipCoverPage && idx === 0) return;
      p.drawText(this.headerTitle, {
        x: MARGIN_X,
        y: PAGE_H - 27,
        size: 7.2,
        font: this.fonts.winRegular,
        color: COLOR_MUTED,
      });
      p.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 32 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 32 },
        thickness: 0.4,
        color: COLOR_BORDER,
      });

      const footerRight = `Page ${idx + 1} of ${total}`;
      p.drawLine({
        start: { x: MARGIN_X, y: 30 },
        end: { x: PAGE_W - MARGIN_X, y: 30 },
        thickness: 0.4,
        color: COLOR_BORDER,
      });
      p.drawText(footerLeft, {
        x: MARGIN_X,
        y: 18,
        size: 7.2,
        font: this.fonts.winRegular,
        color: COLOR_MUTED,
      });
      const rightW = this.fonts.winRegular.widthOfTextAtSize(footerRight, 7.2);
      p.drawText(footerRight, {
        x: PAGE_W - MARGIN_X - rightW,
        y: 18,
        size: 7.2,
        font: this.fonts.winRegular,
        color: COLOR_MUTED,
      });
    });
  }
}

async function createFontSet(doc: PDFDocument): Promise<FontSet> {
  doc.registerFontkit(fontkit);
  const [winRegular, winBold, winItalic] = await Promise.all([
    doc.embedFont(StandardFonts.TimesRoman),
    doc.embedFont(StandardFonts.TimesRomanBold),
    doc.embedFont(StandardFonts.TimesRomanItalic),
  ]);
  const winCharSet = new Set<number>(winRegular.getCharacterSet());

  const fsSet: FontSet = {
    winRegular,
    winBold,
    winItalic,
    winCharSet,
    doc,
    _unicodeRegular: null,
    _unicodeBold: null,
    _unicodeItalic: null,
    _hebrewRegular: null,
    _hebrewBold: null,
    _unicodeCharSet: null,
    _hebrewCharSet: null,
    _widthCache: new Map<string, number>(),
    async ensureUnicodeFonts() {
      if (this._unicodeRegular) return;
      const bufs = loadFontBuffers();
      const [reg, bold, ital] = await Promise.all([
        doc.embedFont(bufs.serifRegular, { subset: true }),
        doc.embedFont(bufs.serifBold, { subset: true }),
        doc.embedFont(bufs.serifItalic, { subset: true }),
      ]);
      this._unicodeRegular = reg;
      this._unicodeBold = bold;
      this._unicodeItalic = ital;
      this._unicodeCharSet = new Set<number>(reg.getCharacterSet());
    },
    async ensureHebrewFonts() {
      if (this._hebrewRegular) return;
      const bufs = loadFontBuffers();
      const [reg, bold] = await Promise.all([
        doc.embedFont(bufs.hebrewRegular, { subset: true }),
        doc.embedFont(bufs.hebrewBold, { subset: true }),
      ]);
      this._hebrewRegular = reg;
      this._hebrewBold = bold;
      this._hebrewCharSet = new Set<number>(reg.getCharacterSet());
    },
  };

  return fsSet;
}

/**
 * Scans lessons ahead of rendering so only the needed Unicode font families are embedded.
 */
async function prepareNeededUnicodeFonts(
  fonts: FontSet,
  lessons: Lesson[],
  includeStrongsRoots: boolean
): Promise<void> {
  let needHebrew = false;
  let needUnicode = false;

  const inspect = (s: string | undefined) => {
    if (!s || (needHebrew && needUnicode)) return;
    if (!needHebrew && hasAnyHebrew(s)) needHebrew = true;
    if (!needUnicode && hasAnyUnicodeGreekOrSpecial(s, fonts.winCharSet)) needUnicode = true;
  };

  for (const l of lessons) {
    inspect(l.title);
    inspect(l.subtitle);
    inspect(l.historicalContext.setting);
    inspect(l.historicalContext.archaeologyNote);
    for (const ci of l.historicalContext.culturalInsights) inspect(ci);
    for (const chip of l.contextChips) {
      inspect(chip.label);
      inspect(chip.detail);
    }
    for (const vc of l.verseCommentary) inspect(vc.note);
    inspect(l.godCharacterRecap.headline);
    inspect(l.godCharacterRecap.summary);
    for (const q of l.quiz) {
      inspect(q.prompt);
      inspect(q.explanation);
      for (const opt of q.options) inspect(opt);
    }
    inspect(l.reflectionPrompt);
    if (l.beginnerGuide) {
      inspect(l.beginnerGuide.beforeYouRead);
      for (const b of l.beginnerGuide.beats) {
        inspect(b.title);
        if (b.callout) {
          inspect(b.callout.label);
          inspect(b.callout.text);
        }
        if (b.quickCheck) {
          inspect(b.quickCheck.question);
          inspect(b.quickCheck.feedback);
          for (const opt of b.quickCheck.options) inspect(opt);
        }
      }
      inspect(l.beginnerGuide.spotlightVerse.whyItMatters);
      for (const w of l.beginnerGuide.inlineWords) {
        inspect(w.term);
        inspect(w.definition);
      }
    }
    if (l.intermediateGuide) {
      const ig = l.intermediateGuide;
      inspect(ig.eraShort);
      inspect(ig.dateShort);
      inspect(ig.chronologicalCue);
      if (ig.stanzas) {
        for (const s of ig.stanzas) inspect(s.label);
      }
      if (ig.pairedMeta) {
        inspect(ig.pairedMeta.leftLabel);
        inspect(ig.pairedMeta.rightLabel);
        inspect(ig.pairedMeta.connectionNote);
      }
      for (const ch of ig.contextHighlights) {
        inspect(ch.label);
        inspect(ch.detail);
      }
      inspect(ig.connectionQuestion.prompt);
      inspect(ig.connectionQuestion.explanation);
      for (const opt of ig.connectionQuestion.options) inspect(opt);
    }
    if (l.advancedGuide) {
      const ag = l.advancedGuide;
      inspect(ag.canonicalThread.arcTitle);
      for (const n of ag.canonicalThread.nodes) {
        inspect(n.ref);
        inspect(n.stage);
        inspect(n.summary);
      }
      for (const m of ag.movements) {
        inspect(m.label);
        inspect(m.fulfillmentTag);
      }
      inspect(ag.cultureContrast.cultureLabel);
      inspect(ag.cultureContrast.cultureView);
      inspect(ag.cultureContrast.scriptureLabel);
      inspect(ag.cultureContrast.scriptureSubversion);
      inspect(ag.hermeneuticsQuestion.prompt);
      inspect(ag.hermeneuticsQuestion.explanation);
      for (const opt of ag.hermeneuticsQuestion.options) inspect(opt);
    }
    if (l.scholarGuide) {
      const sg = l.scholarGuide;
      inspect(sg.discoveryHook);
      for (const gp of sg.grammarPoints) {
        inspect(gp.tag);
        inspect(gp.detail);
      }
      if (sg.cognates) {
        for (const cg of sg.cognates) {
          inspect(cg.language);
          inspect(cg.term);
          inspect(cg.meaning);
        }
      }
      if (sg.witnessCard) {
        inspect(sg.witnessCard.cruxTitle);
        inspect(sg.witnessCard.verdict);
        for (const c of sg.witnessCard.columns) {
          inspect(c.witness);
          inspect(c.reading);
          inspect(c.translation);
          inspect(c.note);
        }
      }
      if (sg.diagram) {
        inspect(sg.diagram.title);
        inspect(sg.diagram.takeaway);
        if (sg.diagram.kind === "chiasm") {
          for (const ln of sg.diagram.lines) inspect(ln.text);
        } else if (sg.diagram.kind === "wordplay") {
          for (const pr of sg.diagram.pairs) {
            inspect(pr.leftWord);
            inspect(pr.rightWord);
            inspect(pr.leftTranslit);
            inspect(pr.rightTranslit);
            inspect(pr.leftGloss);
            inspect(pr.rightGloss);
          }
        } else if (sg.diagram.kind === "meter") {
          for (const rw of sg.diagram.rows) {
            inspect(rw.badge);
            inspect(rw.script);
            inspect(rw.text);
          }
        }
      }
      inspect(sg.detective.prompt);
      inspect(sg.detective.explanation);
    }
    if (includeStrongsRoots) {
      for (const code of l.featuredStrongs) {
        const entry = getLexiconEntry(code);
        if (entry) inspect(entry.lemma);
      }
    }
    if (needHebrew && needUnicode) break;
  }

  await Promise.all([
    needHebrew ? fonts.ensureHebrewFonts() : Promise.resolve(),
    needUnicode ? fonts.ensureUnicodeFonts() : Promise.resolve(),
  ]);
}

const CHOICE_LETTERS = ["A", "B", "C", "D"];

function renderLessonContent(
  w: PdfWriter,
  lesson: Lesson,
  opts: {
    includeFullScripture: boolean;
    includeStrongsRoots: boolean;
    inlineAnswerKey: boolean;
    trackName: string;
    compact: boolean;
  }
) {
  const badge = lesson.archived
    ? `${opts.trackName.toUpperCase()} ARCHIVE  ·  #${lesson.order}`
    : `${opts.trackName.toUpperCase()} TRACK  ·  LESSON ${lesson.order}`;
  const metaLine = `${badge}  ·  ${lesson.estimatedMinutes} min  ·  +${lesson.xpReward} XP${
    lesson.arcPart ? `  ·  ${lesson.arcPart}` : ""
  }`;

  w.ensureSpace(opts.compact ? 84 : 130);

  w.page.drawRectangle({
    x: MARGIN_X,
    y: w.y - 2.5,
    width: 30,
    height: 2.5,
    color: w.accent,
  });
  w.y -= 8.5;

  w.drawParagraph(metaLine, {
    style: "bold",
    size: 7.2,
    color: w.accent,
    spaceAfter: 1.5,
  });

  if (!opts.compact) {
    w.drawParagraph(lesson.unit, {
      style: "regular",
      size: 8.2,
      color: COLOR_MUTED,
      spaceAfter: 2.5,
    });
  }

  w.drawParagraph(lesson.title, {
    style: "bold",
    size: opts.compact ? 11.4 : 16.5,
    lineHeight: opts.compact ? 14.5 : 20.5,
    color: COLOR_INK,
    spaceAfter: 1.8,
  });

  w.drawParagraph(lesson.subtitle, {
    style: "italic",
    size: opts.compact ? 8.5 : 10,
    lineHeight: opts.compact ? 11.2 : 13.5,
    color: COLOR_MUTED,
    spaceAfter: opts.compact ? 3.5 : 6,
  });

  const refList = lesson.passages.map((p) => p.label).join("  |  ");
  const useBeginnerBeats =
    lesson.track === "beginner" &&
    Boolean(lesson.beginnerGuide) &&
    opts.includeFullScripture;
  const useIntermediateGuide =
    lesson.track === "intermediate" && Boolean(lesson.intermediateGuide);
  const useAdvancedWorkbench =
    lesson.track === "advanced" && Boolean(lesson.advancedGuide);
  const useScholarLab =
    (lesson.track === "scholar" || lesson.track === "word-study") &&
    Boolean(lesson.scholarGuide);

  if (useScholarLab && lesson.scholarGuide) {
    const sg = lesson.scholarGuide;
    if (sg.scopeKind) {
      const scopeTag = sg.scopeKind === "macro-context" ? "Macro-Context" : "Micro-Zoom";
      w.drawParagraph(
        `${scopeTag}${sg.scopeSummary ? `  ·  ${sg.scopeSummary}` : ""}`,
        {
          style: "bold",
          size: opts.compact ? 7.3 : 8.2,
          color: COLOR_MUTED,
          spaceAfter: opts.compact ? 1.5 : 3,
        }
      );
    }
    w.drawParagraph(`Exegetical Discovery: ${sg.discoveryHook}`, {
      style: "italic",
      size: opts.compact ? 7.9 : 9.4,
      lineHeight: opts.compact ? 10.6 : 13.4,
      color: w.accent,
      indent: 5,
      spaceAfter: opts.compact ? 2.5 : 4.5,
    });

    if (!opts.compact) {
      // Single-lesson PDF: full focal-verse ribbon, deep 6-part unpacking, companion BSB quotes, witness card, diagram, grammar lab & detective challenge
      const fv = sg.focalVerse;
      const inter = getChapterInterlinear(fv.bookCode, fv.chapter);
      const tks = inter?.tokens[String(fv.verse)] ?? [];
      if (tks.length > 0 && inter) {
        const bookName = getBookMeta(fv.bookCode)?.name ?? fv.bookCode;
        w.drawSectionLabel(`Focal Verse Interlinear  ·  ${bookName} ${fv.chapter}:${fv.verse}`);
        const ribbonLine = tks
          .map(([word, code]) => {
            const lx = code ? inter.lexicon[code] : undefined;
            if (!lx) return word;
            const g = shortGrammarTag(lx.morph, lx.lang, lx.count);
            return `${lx.lemma} (${lx.translit} · ${g.tag}${g.isHapax ? "/Hapax" : ""}) "${word}" [${lx.code}]`;
          })
          .join("  |  ");
        w.drawParagraph(ribbonLine, {
          style: "regular",
          size: 8.4,
          lineHeight: 12.6,
          indent: 5,
          spaceAfter: 4,
        });
      }

      if (sg.wordUnpacking && sg.wordUnpacking.length > 0) {
        w.drawSectionLabel("Deep Word & Structural Unpacking");
        for (const wu of sg.wordUnpacking) {
          const lensLabel =
            wu.lens === "structure"
              ? "Literary Structure"
              : wu.lens === "canonical-echo"
              ? "Canonical & Typological Echo"
              : "Grammar & Syntax";
          const headParts = [wu.heading];
          if (wu.originalScript) headParts.push(wu.originalScript);
          if (wu.translit) headParts.push(`(${wu.translit})`);
          if (wu.strongs) headParts.push(`[${wu.strongs}]`);
          w.drawParagraph(`${headParts.join("  ")}  ·  ${lensLabel}`, {
            style: "bold",
            size: 8.8,
            color: w.accent,
            indent: 4,
            spaceAfter: 1,
          });
          w.drawParagraph(wu.body, {
            style: "regular",
            size: 8.8,
            lineHeight: 12.8,
            indent: 6,
            spaceAfter: 3.2,
          });
        }
      }

      if (sg.companionScriptures && sg.companionScriptures.length > 0) {
        w.drawSectionLabel("Scripture Interprets Scripture (BSB Companion Witnesses)");
        for (const cs of sg.companionScriptures) {
          const cp = getPassage(cs.bookCode, cs.chapter, cs.startVerse, cs.endVerse);
          w.drawParagraph(`${cs.ref}  ·  ${cs.role}`, {
            style: "bold",
            size: 8.8,
            color: COLOR_INK,
            indent: 4,
            spaceAfter: 1,
          });
          if (cp && cp.verses.length > 0) {
            const qt = cp.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
            w.drawParagraph(qt, {
              style: "italic",
              size: 8.4,
              lineHeight: 12.2,
              color: COLOR_MUTED,
              indent: 8,
              spaceAfter: 1.5,
            });
          }
          w.drawParagraph(cs.insight, {
            style: "regular",
            size: 8.6,
            lineHeight: 12.4,
            indent: 6,
            spaceAfter: 3.2,
          });
        }
      }

      if (sg.ancientWorldDepth) {
        w.drawCalloutBox(
          `Ancient World & Textual Depth: ${sg.ancientWorldDepth.headline}`,
          [sg.ancientWorldDepth.body],
          COLOR_CREAM,
          COLOR_MUTED,
          false
        );
      }

      if (sg.faithSignificance) {
        const fs = sg.faithSignificance;
        w.drawCalloutBox(
          `Why This Matters to Our Christian Faith: ${fs.headline}`,
          [
            `Christ & the Gospel: ${fs.gospelConnection}`,
            `Why God Put This Here: ${fs.whyItMatters}`,
            `Living It Out Today: ${fs.livingApplication}`,
          ],
          COLOR_SOFT_GOLD,
          COLOR_GOLD,
          false
        );
      }

      if (sg.witnessCard) {
        const wc = sg.witnessCard;
        const lines = wc.columns.map(
          (c) => `${c.witness}: ${c.reading} — "${c.translation}" (${c.note})`
        );
        lines.push(`Synthesis: ${wc.verdict}`);
        w.drawCalloutBox(
          `Manuscript Witnesses (${wc.verseRef}) — ${wc.cruxTitle}`,
          lines,
          COLOR_CREAM,
          w.accent,
          false
        );
      }

      if (sg.diagram) {
        const d = sg.diagram;
        w.drawSectionLabel(`Literary Structure — ${d.title}`);
        if (d.kind === "chiasm") {
          for (const ln of d.lines) {
            w.drawParagraph(
              `${ln.isPivot ? "[PIVOT] " : ""}${ln.tier} (${ln.ref}): ${ln.text}`,
              {
                style: ln.isPivot ? "bold" : "regular",
                size: 8.6,
                lineHeight: 12,
                color: ln.isPivot ? w.accent : COLOR_INK,
                indent: 6 + Math.min(ln.indent, 4) * 10,
                spaceAfter: 1.5,
              }
            );
          }
        } else if (d.kind === "wordplay") {
          for (const pr of d.pairs) {
            w.drawParagraph(
              `${pr.leftWord} (${pr.leftTranslit} · ${pr.leftRoots} "${pr.leftGloss}")  <->  ${pr.rightWord} (${pr.rightTranslit} · ${pr.rightRoots} "${pr.rightGloss}")  [${pr.relation}]`,
              { style: "regular", size: 8.7, lineHeight: 12.5, indent: 6, spaceAfter: 2 }
            );
          }
        } else {
          for (const rw of d.rows) {
            w.drawParagraph(
              `[${rw.badge}]${rw.script ? ` ${rw.script}` : ""} ${rw.text}${rw.ref ? ` (${rw.ref})` : ""}`,
              { style: "regular", size: 8.6, lineHeight: 12, indent: 6, spaceAfter: 1.5 }
            );
          }
        }
        w.drawParagraph(d.takeaway, {
          style: "italic",
          size: 8.3,
          color: COLOR_MUTED,
          indent: 6,
          spaceAfter: 4,
        });
      }

      w.drawSectionLabel("Grammar & Lexical Lab");
      for (const gp of sg.grammarPoints) {
        w.drawParagraph(`[${gp.tag}] ${gp.detail}`, {
          style: "regular",
          size: 8.7,
          lineHeight: 12.2,
          indent: 5,
          spaceAfter: 1.8,
        });
      }
      if (sg.cognates && sg.cognates.length > 0) {
        w.drawParagraph(
          `Cognates: ${sg.cognates.map((c) => `${c.language} ${c.term} ("${c.meaning}")`).join("  |  ")}`,
          { style: "italic", size: 8.4, color: COLOR_MUTED, indent: 5, spaceAfter: 3 }
        );
      }

      w.drawSectionLabel("Textual Detective Challenge");
      w.drawParagraph(sg.detective.prompt, {
        style: "bold",
        size: 8.8,
        indent: 5,
        spaceAfter: 1.5,
      });
      w.drawParagraph(`Solution: ${sg.detective.explanation}`, {
        style: "italic",
        size: 8.3,
        color: COLOR_MUTED,
        indent: 8,
        spaceAfter: 3.5,
      });
    } else {
      // Compact Track PDF: concise high-signal summaries
      if (sg.wordUnpacking && sg.wordUnpacking.length > 0) {
        const heads = sg.wordUnpacking.map((wu) => wu.heading).join("  ·  ");
        w.drawParagraph(`Key Unpacking: ${heads}`, {
          style: "regular",
          size: 7.4,
          color: COLOR_INK,
          indent: 5,
          spaceAfter: 1.5,
        });
      }
      if (sg.faithSignificance) {
        w.drawParagraph(
          `Why It Matters: ${sg.faithSignificance.headline} — ${sg.faithSignificance.whyItMatters}`,
          { style: "italic", size: 7.4, color: w.accent, indent: 5, spaceAfter: 1.5 }
        );
      }
      if (sg.witnessCard) {
        w.drawParagraph(
          `Witness Crux (${sg.witnessCard.verseRef} — ${sg.witnessCard.cruxTitle}): ${sg.witnessCard.verdict}`,
          { style: "regular", size: 7.4, color: COLOR_MUTED, indent: 5, spaceAfter: 1.5 }
        );
      }
      if (sg.diagram) {
        w.drawParagraph(
          `Literary Structure (${sg.diagram.title}): ${sg.diagram.takeaway}`,
          { style: "regular", size: 7.4, color: COLOR_MUTED, indent: 5, spaceAfter: 1.5 }
        );
      }
    }
  }

  if (useAdvancedWorkbench && lesson.advancedGuide) {
    const t = lesson.advancedGuide.canonicalThread;
    const chain = t.nodes.map((n) => `${n.ref} (${n.stage})`).join("  ->  ");
    w.drawParagraph(`Canonical Thread — ${t.arcTitle}: ${chain}`, {
      style: "bold",
      size: opts.compact ? 7.4 : 8.4,
      lineHeight: opts.compact ? 9.9 : 11.6,
      color: w.accent,
      spaceAfter: opts.compact ? 2.5 : 4.5,
    });
  }

  if (useIntermediateGuide && lesson.intermediateGuide) {
    const ig = lesson.intermediateGuide;
    w.drawParagraph(`${ig.eraShort}  ·  ${ig.dateShort}  ·  ${ig.chronologicalCue}`, {
      style: "bold",
      size: opts.compact ? 7.6 : 8.5,
      lineHeight: opts.compact ? 10.2 : 11.8,
      color: w.accent,
      spaceAfter: opts.compact ? 2.5 : 4.5,
    });
  }

  const renderSingleIntermediatePassage = (
    p: Lesson["passages"][number],
    headingLabel?: string
  ) => {
    const data = getPassage(p.bookCode, p.chapter, p.startVerse, p.endVerse);
    if (!data) return;
    const ig = lesson.intermediateGuide!;
    const matchingStanzas = (ig.stanzas ?? []).filter((s) => {
      if (s.bookCode && s.bookCode !== p.bookCode) return false;
      if (s.chapter !== undefined && s.chapter !== p.chapter) return false;
      return true;
    });
    const poetic =
      isPoeticBook(p.bookCode) ||
      matchingStanzas.length > 0 ||
      (Boolean(ig.isPoetry) && lesson.passages.length === 1);

    if (headingLabel) {
      w.ensureSpace(opts.compact ? 24 : 34);
      w.drawParagraph(headingLabel, {
        style: "bold",
        size: opts.compact ? 8 : 9.4,
        color: w.accent,
        spaceAfter: opts.compact ? 1.5 : 2.5,
      });
    } else if (!opts.compact) {
      w.drawParagraph(p.label, {
        style: "bold",
        size: 8.8,
        color: w.accent,
        spaceAfter: 1.5,
      });
    }

    if (poetic) {
      const groups = groupPoeticStanzas(data.verses, ig.stanzas, p.bookCode, p.chapter);
      groups.forEach((gr, gi) => {
        if (gr.label) {
          w.ensureSpace(opts.compact ? 20 : 28);
          w.drawParagraph(
            `${gr.label}${gr.rangeLabel ? ` (${gr.rangeLabel})` : ""}`,
            {
              style: "bold",
              size: opts.compact ? 7.5 : 8.6,
              color: COLOR_GOLD,
              indent: 4,
              spaceAfter: opts.compact ? 0.8 : 1.5,
            }
          );
        }
        for (const v of gr.verses) {
          const lines = splitPoeticLines(v.t);
          lines.forEach((ln, li) => {
            const text = li === 0 ? `[${v.v}] ${ln.text}` : ln.text;
            w.drawParagraph(text, {
              style: "regular",
              size: opts.compact ? 7.6 : 9.1,
              lineHeight: opts.compact ? 10 : 12.6,
              color: COLOR_INK,
              indent: ln.indent === 1 ? (opts.compact ? 14 : 18) : opts.compact ? 5 : 6,
              spaceAfter: li === lines.length - 1 ? (opts.compact ? 1.2 : 2) : 0.3,
            });
          });
        }
        if (gi < groups.length - 1) {
          w.y -= opts.compact ? 2 : 3.5;
        }
      });
    } else {
      const verseText = data.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
      w.drawParagraph(verseText, {
        style: "regular",
        size: opts.compact ? 7.9 : 9.4,
        lineHeight: opts.compact ? 10.7 : 13.6,
        color: COLOR_INK,
        indent: 5,
        spaceAfter: opts.compact ? 3.5 : 5,
      });
    }
  };

  if (useBeginnerBeats && lesson.beginnerGuide) {
    const guide = lesson.beginnerGuide;
    w.drawParagraph(`Before You Read: ${guide.beforeYouRead}`, {
      style: "italic",
      size: opts.compact ? 8 : 9.4,
      lineHeight: opts.compact ? 10.8 : 13.4,
      color: w.accent,
      indent: 5,
      spaceAfter: opts.compact ? 3.5 : 6,
    });

    guide.beats.forEach((beat, bi) => {
      const data = getPassage(beat.bookCode, beat.chapter, beat.startVerse, beat.endVerse);
      if (!data) return;
      const bookName = getBookMeta(beat.bookCode)?.name ?? beat.bookCode;
      const beatRef =
        beat.startVerse === beat.endVerse
          ? `${bookName} ${beat.chapter}:${beat.startVerse}`
          : `${bookName} ${beat.chapter}:${beat.startVerse}-${beat.endVerse}`;

      w.ensureSpace(opts.compact ? 36 : 52);
      w.drawParagraph(
        `Scene ${bi + 1}: ${beat.title}  ·  ${beatRef}`,
        {
          style: "bold",
          size: opts.compact ? 8.1 : 9.6,
          lineHeight: opts.compact ? 10.8 : 13,
          color: w.accent,
          spaceAfter: opts.compact ? 1.5 : 2.5,
        }
      );

      if (beat.dialogueMode) {
        const scriptLines = parseBeatDialogue(data.verses, beat.speakerOverrides);
        for (const line of scriptLines) {
          let lastVerse = -1;
          const pieces: string[] = [];
          for (const part of line.parts) {
            const prefix = part.verse !== lastVerse ? `[${part.verse}] ` : "";
            const isSameVerseCont = part.verse === lastVerse;
            lastVerse = part.verse;
            if (isSameVerseCont && pieces.length > 0) {
              pieces[pieces.length - 1] += part.text;
            } else {
              pieces.push(`${prefix}${part.text.trim()}`);
            }
          }
          const body = pieces.join(" ").replace(/\s+/g, " ").trim();
          const lineText =
            line.kind === "dialogue" && line.speaker ? `${line.speaker}: ${body}` : body;
          w.drawParagraph(lineText, {
            style: line.kind === "dialogue" ? "regular" : "italic",
            size: opts.compact ? 7.9 : 9.4,
            lineHeight: opts.compact ? 10.7 : 13.6,
            color: COLOR_INK,
            indent: line.kind === "dialogue" ? 12 : 5,
            spaceAfter: opts.compact ? 1.8 : 3,
          });
        }
      } else {
        const verseText = data.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
        w.drawParagraph(verseText, {
          style: "regular",
          size: opts.compact ? 7.9 : 9.4,
          lineHeight: opts.compact ? 10.7 : 13.6,
          color: COLOR_INK,
          indent: 5,
          spaceAfter: opts.compact ? 2.2 : 3.5,
        });
      }

      if (beat.callout) {
        w.drawParagraph(`${beat.callout.label}: ${beat.callout.text}`, {
          style: "italic",
          size: opts.compact ? 7.6 : 8.8,
          lineHeight: opts.compact ? 10.2 : 12.4,
          color: COLOR_MUTED,
          indent: 10,
          spaceAfter: opts.compact ? 3.5 : 5.5,
        });
      } else {
        w.y -= opts.compact ? 2 : 3.5;
      }
    });

    // Spotlight Verse Anchor Box
    const sv = guide.spotlightVerse;
    const svData = getPassage(sv.bookCode, sv.chapter, sv.verse, sv.verse);
    const svText = svData?.verses[0]?.t;
    if (svText) {
      w.drawCalloutBox(
        `If You Only Remember One Verse Today — ${sv.label}`,
        [`"${svText}"`, sv.whyItMatters],
        COLOR_SOFT_GOLD,
        COLOR_GOLD,
        opts.compact
      );
    }

    // Plain-English Key Words (no intimidating Strong's numbers on Beginner)
    if (guide.inlineWords.length > 0) {
      if (!opts.compact) {
        w.drawSectionLabel("Key Words to Know");
      }
      for (const iw of guide.inlineWords) {
        w.drawParagraph(`${iw.term}: ${iw.definition}`, {
          style: "regular",
          size: opts.compact ? 7.5 : 8.8,
          lineHeight: opts.compact ? 10 : 12.2,
          indent: 5,
          spaceAfter: 1.4,
        });
      }
      w.y -= opts.compact ? 1.5 : 3;
    }
  } else if (useIntermediateGuide && opts.includeFullScripture && lesson.intermediateGuide) {
    const ig = lesson.intermediateGuide;
    if (!opts.compact) {
      w.drawSectionLabel(`Scripture Reading (BSB)  ·  ${refList}`);
    }
    if (lesson.passages.length === 2 && ig.pairedMeta) {
      renderSingleIntermediatePassage(
        lesson.passages[0],
        `Part 1 — ${ig.pairedMeta.leftLabel}: ${lesson.passages[0].label}`
      );
      w.drawParagraph(`How They Connect: ${ig.pairedMeta.connectionNote}`, {
        style: "italic",
        size: opts.compact ? 7.6 : 8.7,
        lineHeight: opts.compact ? 10.1 : 12.2,
        color: COLOR_MUTED,
        indent: 8,
        spaceAfter: opts.compact ? 3 : 4.5,
      });
      renderSingleIntermediatePassage(
        lesson.passages[1],
        `Part 2 — ${ig.pairedMeta.rightLabel}: ${lesson.passages[1].label}`
      );
    } else {
      for (const p of lesson.passages) {
        renderSingleIntermediatePassage(p, opts.compact ? `Scripture (BSB): ${p.label}` : undefined);
      }
    }
  } else if (useAdvancedWorkbench && opts.includeFullScripture && lesson.advancedGuide) {
    const ag = lesson.advancedGuide;
    if (!opts.compact) {
      w.drawSectionLabel(`Scripture Reading (BSB)  ·  ${refList}`);
    }
    ag.movements.forEach((mv, mi) => {
      const data = getPassage(mv.bookCode, mv.chapter, mv.startVerse, mv.endVerse);
      if (!data) return;
      const bookName = getBookMeta(mv.bookCode)?.name ?? mv.bookCode;
      const mvRef =
        mv.startVerse === mv.endVerse
          ? `${bookName} ${mv.chapter}:${mv.startVerse}`
          : `${bookName} ${mv.chapter}:${mv.startVerse}-${mv.endVerse}`;

      w.ensureSpace(opts.compact ? 24 : 36);
      w.drawParagraph(`Movement ${mi + 1}: ${mv.label}  ·  ${mvRef}`, {
        style: "bold",
        size: opts.compact ? 7.9 : 9.3,
        color: w.accent,
        spaceAfter: mv.fulfillmentTag ? 0.8 : 1.8,
      });
      if (mv.fulfillmentTag) {
        w.drawParagraph(`-> ${mv.fulfillmentTag}`, {
          style: "italic",
          size: opts.compact ? 7.4 : 8.4,
          color: COLOR_MUTED,
          indent: 5,
          spaceAfter: opts.compact ? 1.5 : 2.5,
        });
      }

      if (isPoeticBook(mv.bookCode)) {
        for (const v of data.verses) {
          const lines = splitPoeticLines(v.t);
          lines.forEach((ln, li) => {
            const text = li === 0 ? `[${v.v}] ${ln.text}` : ln.text;
            w.drawParagraph(text, {
              style: "regular",
              size: opts.compact ? 7.5 : 9,
              lineHeight: opts.compact ? 9.8 : 12.4,
              color: COLOR_INK,
              indent: ln.indent === 1 ? (opts.compact ? 14 : 18) : opts.compact ? 5 : 6,
              spaceAfter: li === lines.length - 1 ? (opts.compact ? 1.1 : 1.9) : 0.3,
            });
          });
        }
      } else {
        const verseText = data.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
        w.drawParagraph(verseText, {
          style: "regular",
          size: opts.compact ? 7.5 : 9.3,
          lineHeight: opts.compact ? 10 : 13.4,
          color: COLOR_INK,
          indent: 5,
          spaceAfter: opts.compact ? 2.6 : 4.2,
        });
      }
    });

    const cc = ag.cultureContrast;
    w.drawCalloutBox(
      "Ancient World vs. Biblical Subversion",
      [
        `Ancient Culture (${cc.cultureLabel}): ${cc.cultureView}`,
        `Scripture Subversion (${cc.scriptureLabel}): ${cc.scriptureSubversion}`,
      ],
      COLOR_CREAM,
      w.accent,
      opts.compact
    );
  } else if (opts.includeFullScripture) {
    if (!opts.compact) {
      w.drawSectionLabel(`Scripture Reading (BSB)  ·  ${refList}`);
    } else {
      w.drawParagraph(`Scripture (BSB): ${refList}`, {
        style: "bold",
        size: 7.6,
        color: w.accent,
        spaceAfter: 1.5,
      });
    }
    for (const p of lesson.passages) {
      const data = getPassage(p.bookCode, p.chapter, p.startVerse, p.endVerse);
      if (!data) continue;
      if (!opts.compact) {
        w.drawParagraph(p.label, {
          style: "bold",
          size: 8.8,
          color: w.accent,
          spaceAfter: 1.5,
        });
      }
      const verseText = data.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
      const roomyFullVerse =
        opts.compact && (lesson.track === "beginner" || lesson.track === "intermediate");
      w.drawParagraph(verseText, {
        style: "regular",
        size: opts.compact ? (roomyFullVerse ? 7.9 : 7.5) : 9.4,
        lineHeight: opts.compact ? (roomyFullVerse ? 10.7 : 10) : 13.6,
        color: COLOR_INK,
        indent: 5,
        spaceAfter: opts.compact ? (roomyFullVerse ? 4.5 : 2.5) : 5,
      });
    }
  } else {
    w.drawParagraph(`Scripture: ${refList}`, {
      style: "bold",
      size: 8.1,
      color: COLOR_INK,
      spaceAfter: 2.5,
    });
  }

  if (
    !useBeginnerBeats &&
    (lesson.lookCloserPrompt ||
      lesson.track === "beginner" ||
      lesson.track === "intermediate")
  ) {
    const promptText =
      lesson.lookCloserPrompt ??
      "Pause over the verses above before reading the notes: What is the main action God takes here, and which word or promise stands out most to you?";
    w.drawParagraph(`Look Closer (Observe First): ${promptText}`, {
      style: "italic",
      size: opts.compact ? 7.7 : 8.9,
      lineHeight: opts.compact ? 10.4 : 12.6,
      color: w.accent,
      indent: 5,
      spaceAfter: opts.compact ? 3.5 : 5,
    });
  }

  if (!opts.compact) {
    w.drawSectionLabel("Historical & Cultural Context");
  }
  const hc = lesson.historicalContext;
  w.drawParagraph(
    `Era: ${hc.era}  |  Date: ${hc.date}  |  Author: ${hc.author}  |  Region: ${hc.region}`,
    {
      style: "bold",
      size: opts.compact ? 7.2 : 8,
      color: COLOR_MUTED,
      spaceAfter: 1.8,
    }
  );
  w.drawParagraph(hc.setting, {
    style: "regular",
    size: opts.compact ? 8 : 9.2,
    lineHeight: opts.compact ? 10.8 : 13.2,
    spaceAfter: opts.compact ? 2 : 4,
  });
  if (hc.archaeologyNote) {
    w.drawParagraph(`Archaeology & Text Note: ${hc.archaeologyNote}`, {
      style: "italic",
      size: opts.compact ? 7.8 : 8.9,
      lineHeight: opts.compact ? 10.4 : 12.6,
      color: COLOR_MUTED,
      indent: 5,
      spaceAfter: opts.compact ? 2 : 4,
    });
  }
  if (hc.culturalInsights.length > 0 && !opts.compact) {
    for (const insight of hc.culturalInsights) {
      w.drawParagraph(`• ${insight}`, {
        style: "regular",
        size: 8.8,
        indent: 8,
        spaceAfter: 1.8,
      });
    }
    w.y -= 2;
  }

  if (lesson.contextChips.length > 0) {
    if (!opts.compact) w.drawSectionLabel("Word Clues, Geography & Measurements");
    for (const chip of lesson.contextChips) {
      w.drawParagraph(`[${chip.label}] ${chip.detail}`, {
        style: "regular",
        size: opts.compact ? 7.6 : 8.8,
        lineHeight: opts.compact ? 10.2 : 12.4,
        indent: 5,
        spaceAfter: 1.3,
      });
    }
  }

  if (lesson.verseCommentary.length > 0) {
    if (!opts.compact) w.drawSectionLabel("Verse-by-Verse Study Notes");
    for (const vc of lesson.verseCommentary) {
      w.drawParagraph(`${vc.ref}: ${vc.note}`, {
        style: "regular",
        size: opts.compact ? 7.7 : 9,
        lineHeight: opts.compact ? 10.5 : 12.8,
        indent: 5,
        spaceAfter: 1.8,
      });
    }
  }

  if (opts.includeStrongsRoots && lesson.featuredStrongs.length > 0) {
    const entries = lesson.featuredStrongs
      .map((code) => {
        const entry = getLexiconEntry(code);
        if (!entry) return code;
        const lang = entry.lang === "he" ? "Heb" : entry.lang === "arc" ? "Aram" : "Grk";
        return `${code} (${lang}: ${entry.lemma} · ${entry.translit} — "${entry.gloss}")`;
      })
      .join("  |  ");
    if (!opts.compact) {
      w.drawSectionLabel("Key Original-Language Roots (BSB Strong's)");
      w.drawParagraph(entries, {
        style: "regular",
        size: 8.9,
        lineHeight: 13.2,
        indent: 5,
        spaceAfter: 4,
      });
    } else {
      w.drawParagraph(`Key Roots: ${entries}`, {
        style: "bold",
        size: 7.4,
        lineHeight: 10.2,
        color: COLOR_MUTED,
        spaceAfter: 2.5,
      });
    }
  }

  const gc = lesson.godCharacterRecap;
  const attrs = gc.attributes.join("  ·  ");
  w.drawCalloutBox(
    `What We Learned About God's Character: ${gc.headline}`,
    [`Attributes: ${attrs}`, gc.summary],
    COLOR_SOFT_GOLD,
    COLOR_GOLD,
    opts.compact
  );

  if (lesson.quiz.length > 0) {
    if (!opts.compact) {
      w.drawSectionLabel("Knowledge Check Quiz (Self-Test)");
    } else {
      w.drawParagraph("Self-Check Quiz (answers in back-matter Appendix)", {
        style: "bold",
        size: 7.5,
        color: w.accent,
        spaceAfter: 1.2,
      });
    }

    lesson.quiz.forEach((q, qi) => {
      const kindTag =
        q.kind === "connection"
          ? "[Connect the Dots] "
          : q.kind === "context"
          ? "[Context] "
          : q.kind === "typology"
          ? "[Typology & Structure] "
          : q.kind === "hermeneutics"
          ? "[Hermeneutics Check] "
          : "";
      w.drawParagraph(`${qi + 1}. ${kindTag}${q.prompt}`, {
        style: "bold",
        size: opts.compact ? 7.6 : 9,
        lineHeight: opts.compact ? 10.2 : 12.6,
        spaceAfter: 0.8,
      });
      q.options.forEach((opt, oi) => {
        w.drawParagraph(`${CHOICE_LETTERS[oi] ?? oi + 1}) ${opt}`, {
          style: "regular",
          size: opts.compact ? 7.3 : 8.6,
          lineHeight: opts.compact ? 9.8 : 12,
          indent: 11,
          spaceAfter: 0.6,
        });
      });
      w.y -= opts.compact ? 1.2 : 3;
    });

    if (opts.inlineAnswerKey) {
      w.drawSectionLabel("Quiz Answer Key & Explanations");
      lesson.quiz.forEach((q, qi) => {
        const ansLetter = CHOICE_LETTERS[q.correctIndex] ?? String(q.correctIndex + 1);
        const ansText = q.options[q.correctIndex] ?? "";
        const refSuffix = q.connectionRef ? ` (See ${q.connectionRef})` : "";
        w.drawParagraph(`${qi + 1}. ${ansLetter}) ${ansText} — ${q.explanation}${refSuffix}`, {
          style: "regular",
          size: 8.6,
          indent: 5,
          spaceAfter: 2.2,
        });
      });
    }
  }

  w.drawParagraph(`Reflection: ${lesson.reflectionPrompt}`, {
    style: "italic",
    size: opts.compact ? 7.7 : 9.2,
    lineHeight: opts.compact ? 10.4 : 13,
    color: COLOR_INK,
    spaceAfter: opts.compact ? 6 : 5,
  });

  if (opts.compact) {
    w.ensureSpace(6);
    w.page.drawLine({
      start: { x: MARGIN_X, y: w.y },
      end: { x: PAGE_W - MARGIN_X, y: w.y },
      thickness: 0.45,
      color: COLOR_BORDER,
    });
    w.y -= lesson.track === "beginner" || lesson.track === "intermediate" ? 10 : 7;
  }
}

/**
 * Generates a clean, lightweight, printable PDF study sheet for a single lesson
 * with embedded Hebrew & Greek Unicode fonts, full BSB Scripture verses, vetted
 * Strong's roots, 4-option self-check quiz, and separated answer key.
 */
export async function buildLessonPdf(
  lesson: Lesson,
  trackMeta?: TrackMeta
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(cleanPdfSource(`BereanQuest — ${lesson.title}`));
  doc.setAuthor("BereanQuest");
  doc.setSubject(cleanPdfSource(`${trackMeta?.name ?? lesson.track} Track · ${lesson.unit}`));
  doc.setCreator("BereanQuest Study Platform");

  const fonts = await createFontSet(doc);
  const isBeginner = (trackMeta?.id ?? lesson.track) === "beginner";
  await prepareNeededUnicodeFonts(fonts, [lesson], !isBeginner);

  const accent = hexToRgb(trackMeta?.color);
  const trackName = trackMeta?.name ?? lesson.track;
  const w = new PdfWriter(
    doc,
    fonts,
    `BereanQuest  ·  ${trackName} Track  ·  Lesson ${lesson.order}`,
    accent
  );

  renderLessonContent(w, lesson, {
    includeFullScripture: true,
    includeStrongsRoots: !isBeginner,
    inlineAnswerKey: true,
    trackName,
    compact: false,
  });

  w.stampHeadersAndFooters(false);
  return doc.save({ useObjectStreams: true, objectsPerTick: Infinity });
}

/**
 * Generates a lightweight, complete chronological PDF workbook for a track:
 * - Hybrid StandardFonts (fast, tiny ASCII) + lazily embedded subsetted Noto Serif Hebrew & Greek
 * - Cover Page + Page-Numbered Table of Contents (page 2)
 * - Full BSB Scripture verses for Beginner, Intermediate & Advanced
 *   (references only for Scholar & Archive to keep PDFs fast & compact)
 * - All 4 quiz options (A–D) inline with NO answer keys
 * - Back-matter Appendix: Quiz Answer Key & Explanations
 */
export async function buildTrackPdf(
  track: TrackMeta,
  lessons: Lesson[]
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(cleanPdfSource(`BereanQuest — ${track.name} Track Complete Study Guide`));
  doc.setAuthor("BereanQuest");
  doc.setSubject(cleanPdfSource(`${track.tagline} (${lessons.length} Chronological Lessons)`));
  doc.setCreator("BereanQuest Study Platform");

  const fonts = await createFontSet(doc);
  const isBeginner = track.id === "beginner";
  const isScholarOrArchive = track.id === "scholar" || track.name.toLowerCase() === "archive";
  const includeFullScripture = !isScholarOrArchive;

  await prepareNeededUnicodeFonts(fonts, lessons, !isBeginner);

  const accent = hexToRgb(track.color);
  const w = new PdfWriter(
    doc,
    fonts,
    `BereanQuest  ·  ${track.name} Track (${lessons.length} Lessons)`,
    accent
  );

  // === Page 1: Cover Page ===
  w.page.drawRectangle({
    x: 0,
    y: PAGE_H - 18,
    width: PAGE_W,
    height: 18,
    color: accent,
  });

  w.y = PAGE_H - 96;
  w.drawParagraph("BEREANQUEST  ·  CHRONOLOGICAL BIBLE STUDY WORKBOOK", {
    style: "bold",
    size: 8.8,
    color: COLOR_GOLD,
    spaceAfter: 12,
  });

  w.drawParagraph(`${track.name} Track`, {
    style: "bold",
    size: 32,
    lineHeight: 38,
    color: COLOR_INK,
    spaceAfter: 8,
  });

  w.drawParagraph(track.tagline, {
    style: "italic",
    size: 13.5,
    lineHeight: 18.5,
    color: accent,
    spaceAfter: 14,
  });

  w.drawParagraph(track.description, {
    style: "regular",
    size: 10.2,
    lineHeight: 15,
    color: COLOR_INK,
    spaceAfter: 18,
  });

  const totalXp = lessons.reduce((sum, l) => sum + l.xpReward, 0);
  w.drawCalloutBox(
    "Complete Workbook Overview",
    [
      `Total Lessons: ${lessons.length} Chronological Lessons  ·  Pacing: ${track.pacing}`,
      `Total Lesson XP Available: +${totalXp.toLocaleString()} XP (plus +25 XP perfect quiz bonuses)`,
      `Scripture Inclusion: ${
        includeFullScripture
          ? "Full Berean Standard Bible (BSB) text printed beside every lesson"
          : "BSB Scripture references printed (use online reader or single-lesson PDF for full chapter text)"
      }`,
      `Original Languages: Embedded Noto Serif Hebrew & Greek Unicode fonts${
        isBeginner ? " (Strong's IDs simplified for new readers)" : " with vetted lexical glosses"
      }`,
      "Self-Testing: All 4 quiz options (A–D) appear with each lesson; answers & explanations appear in the Back-Matter Appendix.",
      `Best For: ${track.idealFor}`,
    ],
    COLOR_CREAM,
    accent
  );

  // === Page 2: Reserved Table of Contents ===
  w.newPage();
  const tocPage = w.page;

  // === Lessons (starting on Page 3) ===
  w.newPage();
  interface EraEntry {
    unit: string;
    count: number;
    firstOrder: number;
    lastOrder: number;
    startPage: number;
  }
  const eraEntries: EraEntry[] = [];
  let currentEra = "";

  for (const lesson of lessons) {
    if (lesson.unit !== currentEra) {
      currentEra = lesson.unit;
      w.ensureSpace(44);
      const startPage = w.pageNumber;
      const last = eraEntries[eraEntries.length - 1];
      if (!last || last.unit !== currentEra) {
        eraEntries.push({
          unit: currentEra,
          count: 1,
          firstOrder: lesson.order,
          lastOrder: lesson.order,
          startPage,
        });
      }
      w.page.drawRectangle({
        x: MARGIN_X,
        y: w.y - 22,
        width: CONTENT_W,
        height: 22,
        color: COLOR_CREAM,
        borderColor: accent,
        borderWidth: 0.75,
      });
      const safeEra = sanitizeForCharSet(cleanPdfSource(currentEra), fonts.winCharSet);
      w.page.drawText(safeEra, {
        x: MARGIN_X + 10,
        y: w.y - 14.5,
        size: 10,
        font: fonts.winBold,
        color: COLOR_INK,
      });
      w.y -= 30;
    } else {
      const last = eraEntries[eraEntries.length - 1];
      if (last) {
        last.count++;
        last.lastOrder = lesson.order;
      }
    }

    renderLessonContent(w, lesson, {
      includeFullScripture,
      includeStrongsRoots: !isBeginner,
      inlineAnswerKey: false,
      trackName: track.name,
      compact: true,
    });
  }

  // === Back-Matter Appendix: Quiz Answer Key & Explanations ===
  w.newPage();
  const appendixStartPage = w.pageNumber;
  w.page.drawRectangle({
    x: MARGIN_X,
    y: w.y - 24,
    width: CONTENT_W,
    height: 24,
    color: COLOR_SOFT_GOLD,
    borderColor: COLOR_GOLD,
    borderWidth: 0.8,
  });
  w.page.drawText("APPENDIX: QUIZ ANSWER KEY & EXPLANATIONS", {
    x: MARGIN_X + 10,
    y: w.y - 16,
    size: 10.2,
    font: fonts.winBold,
    color: COLOR_INK,
  });
  w.y -= 34;

  for (const lesson of lessons) {
    if (!lesson.quiz || lesson.quiz.length === 0) continue;
    w.ensureSpace(22);
    w.drawParagraph(`Lesson #${lesson.order} — ${lesson.title}`, {
      style: "bold",
      size: 7.6,
      lineHeight: 9.8,
      color: w.accent,
      spaceAfter: 0.6,
    });
    lesson.quiz.forEach((q, qi) => {
      const letter = CHOICE_LETTERS[q.correctIndex] ?? String(q.correctIndex + 1);
      const ans = q.options[q.correctIndex] ?? "";
      w.drawParagraph(`Q${qi + 1}: ${letter}) ${ans} — ${q.explanation}`, {
        style: "regular",
        size: 7.1,
        lineHeight: 9.4,
        indent: 8,
        color: COLOR_INK,
        spaceAfter: 0.8,
      });
    });
    w.y -= 1.8;
  }

  // === Fill in Page 2 Table of Contents ===
  let tocY = PAGE_H - 64;
  tocPage.drawText("TABLE OF CONTENTS", {
    x: MARGIN_X,
    y: tocY,
    size: 16,
    font: fonts.winBold,
    color: COLOR_INK,
  });
  tocY -= 16;
  tocPage.drawText(
    sanitizeForCharSet(
      `${track.name} Track  ·  ${lessons.length} Chronological Lessons  ·  Includes Back-Matter Answer Key`,
      fonts.winCharSet
    ),
    {
      x: MARGIN_X,
      y: tocY,
      size: 8.8,
      font: fonts.winItalic,
      color: COLOR_MUTED,
    }
  );
  tocY -= 12;
  tocPage.drawLine({
    start: { x: MARGIN_X, y: tocY },
    end: { x: PAGE_W - MARGIN_X, y: tocY },
    thickness: 0.8,
    color: accent,
  });
  tocY -= 18;

  const rowH = Math.min(24, Math.max(15, (tocY - 90) / Math.max(eraEntries.length + 2, 1)));
  for (const era of eraEntries) {
    const label = sanitizeForCharSet(
      `${era.unit}  (L#${era.firstOrder}–#${era.lastOrder}, ${era.count} lessons)`,
      fonts.winCharSet
    );
    const pgStr = `p. ${era.startPage}`;
    const pgW = fonts.winBold.widthOfTextAtSize(pgStr, 8.6);
    const maxLabelW = CONTENT_W - pgW - 24;
    let display = label;
    while (display.length > 10 && fonts.winRegular.widthOfTextAtSize(display, 8.6) > maxLabelW) {
      display = display.slice(0, -4) + "...";
    }
    tocPage.drawText(display, {
      x: MARGIN_X,
      y: tocY,
      size: 8.6,
      font: fonts.winRegular,
      color: COLOR_INK,
    });
    const textW = fonts.winRegular.widthOfTextAtSize(display, 8.6);
    const dotStart = MARGIN_X + textW + 6;
    const dotEnd = PAGE_W - MARGIN_X - pgW - 6;
    if (dotEnd > dotStart + 8) {
      tocPage.drawLine({
        start: { x: dotStart, y: tocY + 2 },
        end: { x: dotEnd, y: tocY + 2 },
        thickness: 0.35,
        dashArray: [1.5, 2.5],
        color: COLOR_BORDER,
      });
    }
    tocPage.drawText(pgStr, {
      x: PAGE_W - MARGIN_X - pgW,
      y: tocY,
      size: 8.6,
      font: fonts.winBold,
      color: accent,
    });
    tocY -= rowH;
  }

  tocY -= 6;
  tocPage.drawLine({
    start: { x: MARGIN_X, y: tocY + 10 },
    end: { x: PAGE_W - MARGIN_X, y: tocY + 10 },
    thickness: 0.4,
    color: COLOR_BORDER,
  });
  const appLabel = "Appendix: Quiz Answer Key & Explanations (Self-Test Solutions)";
  const appPg = `p. ${appendixStartPage}`;
  const appPgW = fonts.winBold.widthOfTextAtSize(appPg, 8.8);
  tocPage.drawText(appLabel, {
    x: MARGIN_X,
    y: tocY - 4,
    size: 8.8,
    font: fonts.winBold,
    color: COLOR_INK,
  });
  tocPage.drawText(appPg, {
    x: PAGE_W - MARGIN_X - appPgW,
    y: tocY - 4,
    size: 8.8,
    font: fonts.winBold,
    color: COLOR_GOLD,
  });

  w.stampHeadersAndFooters(true);
  return doc.save({ useObjectStreams: true, objectsPerTick: Infinity });
}

export interface JournalPdfNote {
  title: string;
  refKey: string;
  content: string;
  updatedAt: string;
  tags?: string[];
  pinned?: boolean;
}

export interface JournalPdfBookmark {
  label: string;
  bookCode: string;
  chapter: number;
  verse: number;
}

/**
 * Generates a clean, printable PDF export of a student's Study Journal notes
 * (highlighting pinned Treasure Chest insights and tags) plus bookmarked verses.
 */
export async function buildJournalPdf(
  notes: JournalPdfNote[],
  bookmarks: JournalPdfBookmark[]
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle("BereanQuest — Personal Study Journal");
  doc.setAuthor("BereanQuest");
  doc.setSubject("Personal Study Notes, Treasure Chest Insights & Bookmarks");
  doc.setCreator("BereanQuest Study Platform");

  const fonts = await createFontSet(doc);
  let needHeb = false;
  let needUni = false;
  for (const n of notes) {
    const hay = `${n.title} ${n.content} ${n.refKey}`;
    if (!needHeb && hasAnyHebrew(hay)) needHeb = true;
    if (!needUni && hasAnyUnicodeGreekOrSpecial(hay, fonts.winCharSet)) needUni = true;
  }
  await Promise.all([
    needHeb ? fonts.ensureHebrewFonts() : Promise.resolve(),
    needUni ? fonts.ensureUnicodeFonts() : Promise.resolve(),
  ]);

  const w = new PdfWriter(doc, fonts, "BereanQuest  ·  Personal Study Journal", COLOR_GOLD);
  w.drawParagraph("BEREANQUEST  ·  PERSONAL STUDY JOURNAL", {
    style: "bold",
    size: 8.5,
    color: COLOR_GOLD,
    spaceAfter: 6,
  });
  w.drawParagraph("Study Notes & Treasure Chest", {
    style: "bold",
    size: 22,
    lineHeight: 27,
    color: COLOR_INK,
    spaceAfter: 4,
  });
  w.drawParagraph(
    `Exported ${new Date().toISOString().slice(0, 10)}  ·  ${notes.length} notes  ·  ${bookmarks.length} bookmarked verses`,
    { style: "italic", size: 9, color: COLOR_MUTED, spaceAfter: 12 }
  );

  const pinnedNotes = notes.filter((n) => n.pinned);
  const regularNotes = notes.filter((n) => !n.pinned);

  const drawNote = (n: JournalPdfNote) => {
    const metaParts: string[] = [];
    if (n.refKey && n.refKey !== "general") metaParts.push(formatNoteRefLabel(n.refKey));
    if (n.updatedAt) metaParts.push(n.updatedAt.slice(0, 10));
    if (n.tags && n.tags.length > 0) metaParts.push(n.tags.map((t) => `#${t}`).join(" "));
    const metaLine = metaParts.join("  ·  ");
    const contentLines = n.content
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (n.pinned) {
      w.drawCalloutBox(
        `★ ${n.title}`,
        metaLine ? [metaLine, ...contentLines] : contentLines,
        COLOR_SOFT_GOLD,
        COLOR_GOLD
      );
    } else {
      w.ensureSpace(36);
      w.drawParagraph(n.title, { style: "bold", size: 10.5, color: COLOR_INK, spaceAfter: 1.5 });
      if (metaLine) {
        w.drawParagraph(metaLine, { style: "italic", size: 8, color: COLOR_MUTED, spaceAfter: 2.5 });
      }
      if (contentLines.length > 1) {
        contentLines.forEach((line, idx) => {
          w.drawParagraph(line, {
            style: "regular",
            size: 9.2,
            lineHeight: 13.4,
            indent: line.startsWith("- ") ? 6 : 0,
            spaceAfter: idx === contentLines.length - 1 ? 8 : 2.2,
          });
        });
      } else {
        w.drawParagraph(n.content, { style: "regular", size: 9.2, lineHeight: 13.4, spaceAfter: 8 });
      }
      w.page.drawLine({
        start: { x: MARGIN_X, y: w.y + 3 },
        end: { x: PAGE_W - MARGIN_X, y: w.y + 3 },
        thickness: 0.4,
        color: COLOR_BORDER,
      });
      w.y -= 4;
    }
  };

  if (pinnedNotes.length > 0) {
    w.drawSectionLabel(`Treasure Chest (${pinnedNotes.length})`);
    for (const n of pinnedNotes) drawNote(n);
  }

  if (regularNotes.length > 0) {
    w.drawSectionLabel(`Journal Entries (${regularNotes.length})`);
    for (const n of regularNotes) drawNote(n);
  }

  if (notes.length === 0) {
    w.drawParagraph("No journal entries included in this export.", {
      style: "italic",
      size: 9.5,
      color: COLOR_MUTED,
      spaceAfter: 10,
    });
  }

  if (bookmarks.length > 0) {
    w.drawSectionLabel(`Bookmarked Verses (${bookmarks.length})`);
    const lines = bookmarks.map((b) => `• ${b.label}`);
    for (const line of lines) {
      w.drawParagraph(line, { style: "regular", size: 9, indent: 6, spaceAfter: 2 });
    }
  }

  w.stampHeadersAndFooters(false);
  return doc.save({ useObjectStreams: true, objectsPerTick: Infinity });
}
