import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import type { Lesson, TrackMeta } from "@/data/tracks/types";
import { getLexiconEntry, getPassage } from "@/lib/bsb";

const PAGE_W = 612; // US Letter 8.5 in
const PAGE_H = 792; // US Letter 11 in
const MARGIN_X = 48;
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 48;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const COLOR_INK = rgb(0.11, 0.15, 0.23); // Deep navy-charcoal
const COLOR_MUTED = rgb(0.38, 0.42, 0.49);
const COLOR_GOLD = rgb(0.62, 0.46, 0.16);
const COLOR_BORDER = rgb(0.84, 0.82, 0.77);
const COLOR_CREAM = rgb(0.98, 0.97, 0.94);
const COLOR_SOFT_GOLD = rgb(0.98, 0.95, 0.87);

const CHAR_REPLACEMENTS: Record<string, string> = {
  "\u2192": "->",
  "\u2190": "<-",
  "\u2194": "<->",
  "\u21D2": "=>",
  "\u2260": "!=",
  "\u2264": "<=",
  "\u2265": ">=",
  "\u2248": "~",
  "\u2713": "[OK]",
  "\u2714": "[OK]",
  "\u2605": "*",
  "\u2606": "*",
  "\u2022": "*",
  "\u2026": "...",
  "\u2018": "'",
  "\u2019": "'",
  "\u201C": '"',
  "\u201D": '"',
  "\u00D7": "x",
  "\u02BE": "'", // ʾ aleph
  "\u02BF": "'", // ʿ ayin
  "\u02BC": "'",
  "\u02BB": "'",
  "\u02B9": "'",
  "\u01DD": "e", // ǝ schwa
  "\u0259": "e", // ə schwa
  "\u018E": "E",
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
  "\u0161": "sh",
  "\u0160": "Sh",
  "\u015B": "s",
  "\u015A": "S",
  "\u1E63": "s",
  "\u1E62": "S",
  "\u1E25": "ch",
  "\u1E24": "Ch",
  "\u1E6D": "t",
  "\u1E6C": "T",
  "\u1E6F": "th",
  "\u1E6E": "Th",
  "\u1E0F": "d",
  "\u1E0E": "D",
  "\u1E07": "b",
  "\u1E06": "B",
  "\u1E21": "g",
  "\u1E20": "G",
  "\u1E35": "k",
  "\u1E34": "K",
  "\u1E57": "p",
  "\u1E56": "P",
  "\u1E45": "n",
  "\u1E47": "n",
  "\u1E5B": "r",
};

/**
 * Normalizes markdown, Hebrew/Greek transliteration diacritics, and non-WinAnsi
 * characters into clean, readable WinAnsi-safe text for lightweight standard-font PDFs.
 */
export function toPdfText(raw: string): string {
  if (!raw) return "";
  let s = raw
    // Strip markdown bold/italic/code delimiters cleanly
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    // Strip raw Hebrew & Greek script blocks (transliterations sit alongside them)
    .replace(/[\u0590-\u05FF\u0370-\u03FF\u1F00-\u1FFF]+/g, "");

  // Normalize known transliteration & punctuation characters
  let mapped = "";
  for (const ch of s) {
    if (CHAR_REPLACEMENTS[ch] !== undefined) {
      mapped += CHAR_REPLACEMENTS[ch];
      continue;
    }
    const cp = ch.codePointAt(0) ?? 0;
    if (
      (cp >= 0x20 && cp <= 0x7e) ||
      cp === 0x00b7 || // middle dot
      cp === 0x2013 || // en dash
      cp === 0x2014 || // em dash
      (cp >= 0x00c0 && cp <= 0x00ff && cp !== 0x00d7)
    ) {
      mapped += ch;
    } else if (cp > 0x7e) {
      const base = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (base.length === 1 && base.charCodeAt(0) >= 0x20 && base.charCodeAt(0) <= 0x7e) {
        mapped += base;
      }
    }
  }

  s = mapped
    .replace(/\(\s*,?\s*\)/g, "")
    .replace(/\(\s*([,;:])\s*/g, "(")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

  return s;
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

interface FontSet {
  serif: PDFFont;
  serifBold: PDFFont;
  serifItalic: PDFFont;
  sans: PDFFont;
  sansBold: PDFFont;
}

class PdfWriter {
  doc: PDFDocument;
  fonts: FontSet;
  page: PDFPage;
  y: number;
  headerTitle: string;
  accent: RGB;

  constructor(doc: PDFDocument, fonts: FontSet, headerTitle: string, accent: RGB) {
    this.doc = doc;
    this.fonts = fonts;
    this.headerTitle = toPdfText(headerTitle);
    this.accent = accent;
    this.page = doc.addPage([PAGE_W, PAGE_H]);
    this.y = PAGE_H - MARGIN_TOP;
  }

  newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    this.y = PAGE_H - MARGIN_TOP;
  }

  ensureSpace(heightNeeded: number) {
    if (this.y - heightNeeded < MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
    const safe = toPdfText(text);
    if (!safe) return [];
    const words = safe.split(/\s+/);
    const lines: string[] = [];
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        if (font.widthOfTextAtSize(word, size) > maxWidth) {
          let chunk = "";
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, size) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  drawParagraph(
    text: string,
    opts: {
      font?: PDFFont;
      size?: number;
      lineHeight?: number;
      color?: RGB;
      indent?: number;
      spaceAfter?: number;
    } = {}
  ) {
    const font = opts.font ?? this.fonts.sans;
    const size = opts.size ?? 9.5;
    const lineHeight = opts.lineHeight ?? size * 1.42;
    const color = opts.color ?? COLOR_INK;
    const indent = opts.indent ?? 0;
    const maxWidth = CONTENT_W - indent;

    const lines = this.wrapText(text, font, size, maxWidth);
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      this.page.drawText(line, {
        x: MARGIN_X + indent,
        y: this.y - size,
        size,
        font,
        color,
      });
      this.y -= lineHeight;
    }
    if (opts.spaceAfter) {
      this.y -= opts.spaceAfter;
    }
  }

  drawSectionLabel(label: string) {
    this.ensureSpace(24);
    this.y -= 4;
    const safe = toPdfText(label).toUpperCase();
    this.page.drawText(safe, {
      x: MARGIN_X,
      y: this.y - 8,
      size: 8,
      font: this.fonts.sansBold,
      color: this.accent,
    });
    this.y -= 12;
    this.page.drawLine({
      start: { x: MARGIN_X, y: this.y },
      end: { x: PAGE_W - MARGIN_X, y: this.y },
      thickness: 0.6,
      color: COLOR_BORDER,
    });
    this.y -= 7;
  }

  drawCalloutBox(title: string, bodyLines: string[], fillColor: RGB, borderColor: RGB) {
    const padX = 10;
    const padY = 8;
    const innerW = CONTENT_W - padX * 2;
    const wrappedBlocks: { text: string; font: PDFFont; size: number; lh: number; color: RGB }[] =
      [];

    for (const line of this.wrapText(title, this.fonts.serifBold, 10.5, innerW)) {
      wrappedBlocks.push({
        text: line,
        font: this.fonts.serifBold,
        size: 10.5,
        lh: 14,
        color: COLOR_INK,
      });
    }
    for (const para of bodyLines) {
      for (const line of this.wrapText(para, this.fonts.sans, 9, innerW)) {
        wrappedBlocks.push({
          text: line,
          font: this.fonts.sans,
          size: 9,
          lh: 12.6,
          color: COLOR_INK,
        });
      }
    }

    const totalH = padY * 2 + wrappedBlocks.reduce((s, b) => s + b.lh, 0);
    if (totalH < PAGE_H - MARGIN_TOP - MARGIN_BOTTOM) {
      this.ensureSpace(totalH + 6);
    } else {
      this.ensureSpace(40);
    }

    if (totalH < PAGE_H - MARGIN_TOP - MARGIN_BOTTOM) {
      const boxBottom = this.y - totalH;
      this.page.drawRectangle({
        x: MARGIN_X,
        y: boxBottom,
        width: CONTENT_W,
        height: totalH,
        color: fillColor,
        borderColor,
        borderWidth: 0.75,
      });
      this.page.drawRectangle({
        x: MARGIN_X,
        y: boxBottom,
        width: 3,
        height: totalH,
        color: borderColor,
      });

      let cy = this.y - padY;
      for (const b of wrappedBlocks) {
        this.page.drawText(b.text, {
          x: MARGIN_X + padX,
          y: cy - b.size,
          size: b.size,
          font: b.font,
          color: b.color,
        });
        cy -= b.lh;
      }
      this.y = boxBottom - 8;
    } else {
      this.drawParagraph(title, {
        font: this.fonts.serifBold,
        size: 10.5,
        spaceAfter: 3,
      });
      for (const para of bodyLines) {
        this.drawParagraph(para, { font: this.fonts.sans, size: 9, indent: 8, spaceAfter: 3 });
      }
    }
  }

  stampHeadersAndFooters(skipCoverPage = false) {
    const pages = this.doc.getPages();
    const total = pages.length;
    const footerLeft = toPdfText("BereanQuest  ·  Berean Standard Bible (Public Domain)");
    pages.forEach((p, idx) => {
      if (skipCoverPage && idx === 0) return;
      p.drawText(this.headerTitle, {
        x: MARGIN_X,
        y: PAGE_H - 30,
        size: 7.5,
        font: this.fonts.sans,
        color: COLOR_MUTED,
      });
      p.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 35 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 35 },
        thickness: 0.4,
        color: COLOR_BORDER,
      });

      const footerRight = toPdfText(`Page ${idx + 1} of ${total}`);
      p.drawLine({
        start: { x: MARGIN_X, y: 34 },
        end: { x: PAGE_W - MARGIN_X, y: 34 },
        thickness: 0.4,
        color: COLOR_BORDER,
      });
      p.drawText(footerLeft, {
        x: MARGIN_X,
        y: 22,
        size: 7.5,
        font: this.fonts.sans,
        color: COLOR_MUTED,
      });
      const rightW = this.fonts.sans.widthOfTextAtSize(footerRight, 7.5);
      p.drawText(footerRight, {
        x: PAGE_W - MARGIN_X - rightW,
        y: 22,
        size: 7.5,
        font: this.fonts.sans,
        color: COLOR_MUTED,
      });
    });
  }
}

async function createFontSet(doc: PDFDocument): Promise<FontSet> {
  const [serif, serifBold, serifItalic, sans, sansBold] = await Promise.all([
    doc.embedFont(StandardFonts.TimesRoman),
    doc.embedFont(StandardFonts.TimesRomanBold),
    doc.embedFont(StandardFonts.TimesRomanItalic),
    doc.embedFont(StandardFonts.Helvetica),
    doc.embedFont(StandardFonts.HelveticaBold),
  ]);
  return { serif, serifBold, serifItalic, sans, sansBold };
}

function renderLessonContent(
  w: PdfWriter,
  lesson: Lesson,
  opts: { includeFullScripture: boolean; trackName: string; compact: boolean }
) {
  const badge = lesson.archived
    ? `${opts.trackName.toUpperCase()} ARCHIVE  ·  #${lesson.order}`
    : `${opts.trackName.toUpperCase()} TRACK  ·  LESSON ${lesson.order}`;
  const metaLine = `${badge}  ·  ${lesson.estimatedMinutes} min  ·  +${lesson.xpReward} XP${
    lesson.arcPart ? `  ·  ${lesson.arcPart}` : ""
  }`;

  w.ensureSpace(opts.compact ? 95 : 130);

  w.page.drawRectangle({
    x: MARGIN_X,
    y: w.y - 3,
    width: 36,
    height: 3,
    color: w.accent,
  });
  w.y -= 11;

  w.drawParagraph(metaLine, {
    font: w.fonts.sansBold,
    size: 7.5,
    color: w.accent,
    spaceAfter: 2,
  });

  if (!opts.compact) {
    w.drawParagraph(lesson.unit, {
      font: w.fonts.sans,
      size: 8.5,
      color: COLOR_MUTED,
      spaceAfter: 3,
    });
  }

  w.drawParagraph(lesson.title, {
    font: w.fonts.serifBold,
    size: opts.compact ? 13 : 17,
    lineHeight: opts.compact ? 16.5 : 21,
    color: COLOR_INK,
    spaceAfter: 3,
  });

  w.drawParagraph(lesson.subtitle, {
    font: w.fonts.serifItalic,
    size: opts.compact ? 9.5 : 10.5,
    color: COLOR_MUTED,
    spaceAfter: 6,
  });

  const refList = lesson.passages.map((p) => p.label).join("  |  ");
  if (opts.includeFullScripture) {
    w.drawSectionLabel(`Scripture Reading (BSB)  ·  ${refList}`);
    for (const p of lesson.passages) {
      const data = getPassage(p.bookCode, p.chapter, p.startVerse, p.endVerse);
      if (!data) continue;
      w.drawParagraph(p.label, {
        font: w.fonts.sansBold,
        size: 9,
        color: w.accent,
        spaceAfter: 2,
      });
      const verseText = data.verses.map((v) => `[${v.v}] ${v.t}`).join(" ");
      w.drawParagraph(verseText, {
        font: w.fonts.serif,
        size: 10,
        lineHeight: 14.5,
        color: COLOR_INK,
        indent: 6,
        spaceAfter: 6,
      });
    }
  } else {
    w.drawParagraph(`Scripture: ${refList}`, {
      font: w.fonts.sansBold,
      size: 8.5,
      color: COLOR_INK,
      spaceAfter: 4,
    });
  }

  if (!opts.compact) {
    w.drawSectionLabel("Historical & Cultural Context");
  }
  const hc = lesson.historicalContext;
  w.drawParagraph(
    `Era: ${hc.era}  |  Date: ${hc.date}  |  Author: ${hc.author}  |  Region: ${hc.region}`,
    {
      font: w.fonts.sansBold,
      size: 8,
      color: COLOR_MUTED,
      spaceAfter: 3,
    }
  );
  w.drawParagraph(hc.setting, {
    font: w.fonts.sans,
    size: opts.compact ? 8.8 : 9.5,
    lineHeight: opts.compact ? 12.2 : 13.6,
    spaceAfter: 4,
  });
  if (hc.archaeologyNote) {
    w.drawParagraph(`Archaeology & Text Note: ${hc.archaeologyNote}`, {
      font: w.fonts.serifItalic,
      size: opts.compact ? 8.6 : 9.2,
      color: COLOR_MUTED,
      indent: 6,
      spaceAfter: 4,
    });
  }
  if (hc.culturalInsights.length > 0 && !opts.compact) {
    for (const insight of hc.culturalInsights) {
      w.drawParagraph(`* ${insight}`, {
        font: w.fonts.sans,
        size: 9,
        indent: 8,
        spaceAfter: 2,
      });
    }
    w.y -= 2;
  }

  if (lesson.contextChips.length > 0) {
    if (!opts.compact) w.drawSectionLabel("Word Clues, Geography & Measurements");
    for (const chip of lesson.contextChips) {
      w.drawParagraph(`[${chip.label}] ${chip.detail}`, {
        font: w.fonts.sans,
        size: opts.compact ? 8.5 : 9,
        lineHeight: opts.compact ? 11.6 : 12.8,
        indent: 6,
        spaceAfter: 2,
      });
    }
  }

  if (lesson.verseCommentary.length > 0) {
    if (!opts.compact) w.drawSectionLabel("Verse-by-Verse Study Notes");
    for (const vc of lesson.verseCommentary) {
      w.drawParagraph(`${vc.ref}: ${vc.note}`, {
        font: w.fonts.sans,
        size: opts.compact ? 8.5 : 9.2,
        lineHeight: opts.compact ? 11.8 : 13,
        indent: 6,
        spaceAfter: 2.5,
      });
    }
  }

  if (lesson.featuredStrongs.length > 0) {
    const entries = lesson.featuredStrongs
      .map((code) => {
        const entry = getLexiconEntry(code);
        if (!entry) return code;
        const lang = entry.lang === "he" ? "Heb" : entry.lang === "arc" ? "Aram" : "Grk";
        return `${code} (${lang}: ${entry.translit} — "${entry.gloss}")`;
      })
      .join("  |  ");
    if (!opts.compact) {
      w.drawSectionLabel("Key Original-Language Roots (BSB Strong's)");
      w.drawParagraph(entries, { font: w.fonts.sans, size: 9, indent: 6, spaceAfter: 5 });
    } else {
      w.drawParagraph(`Key Roots: ${entries}`, {
        font: w.fonts.sansBold,
        size: 8,
        color: COLOR_MUTED,
        spaceAfter: 4,
      });
    }
  }

  const gc = lesson.godCharacterRecap;
  const attrs = gc.attributes.join("  ·  ");
  w.drawCalloutBox(
    `What We Learned About God's Character: ${gc.headline}`,
    [`Attributes: ${attrs}`, gc.summary],
    COLOR_SOFT_GOLD,
    COLOR_GOLD
  );

  if (lesson.quiz.length > 0) {
    if (!opts.compact) {
      w.drawSectionLabel("Knowledge Check Quiz");
      const letters = ["A", "B", "C", "D"];
      lesson.quiz.forEach((q, qi) => {
        w.drawParagraph(`${qi + 1}. ${q.prompt}`, {
          font: w.fonts.sansBold,
          size: 9.2,
          spaceAfter: 2,
        });
        q.options.forEach((opt, oi) => {
          w.drawParagraph(`${letters[oi] ?? oi + 1}) ${opt}`, {
            font: w.fonts.sans,
            size: 8.8,
            indent: 14,
            spaceAfter: 1.5,
          });
        });
        w.y -= 3;
      });

      w.drawSectionLabel("Quiz Answer Key & Explanations");
      lesson.quiz.forEach((q, qi) => {
        const ansLetter = letters[q.correctIndex] ?? String(q.correctIndex + 1);
        const ansText = q.options[q.correctIndex] ?? "";
        w.drawParagraph(`${qi + 1}. Answer: ${ansLetter}) ${ansText} — ${q.explanation}`, {
          font: w.fonts.sans,
          size: 8.8,
          indent: 6,
          spaceAfter: 2.5,
        });
      });
    } else {
      const letters = ["A", "B", "C", "D"];
      lesson.quiz.forEach((q, qi) => {
        const ans = q.options[q.correctIndex] ?? "";
        w.drawParagraph(
          `Q${qi + 1}: ${q.prompt}  [Ans: ${letters[q.correctIndex] ?? ""} - ${ans}]`,
          {
            font: w.fonts.sans,
            size: 8.2,
            lineHeight: 11.2,
            color: COLOR_MUTED,
            indent: 6,
            spaceAfter: 1.5,
          }
        );
      });
    }
  }

  w.drawParagraph(`Reflection: ${lesson.reflectionPrompt}`, {
    font: w.fonts.serifItalic,
    size: opts.compact ? 8.6 : 9.5,
    color: COLOR_INK,
    spaceAfter: opts.compact ? 10 : 6,
  });

  if (opts.compact) {
    w.ensureSpace(8);
    w.page.drawLine({
      start: { x: MARGIN_X, y: w.y },
      end: { x: PAGE_W - MARGIN_X, y: w.y },
      thickness: 0.5,
      color: COLOR_BORDER,
    });
    w.y -= 10;
  }
}

/**
 * Generates a clean, lightweight, printable PDF study sheet for a single lesson
 * including full BSB Scripture verses, Strong's word studies, context, quiz & answer key.
 */
export async function buildLessonPdf(
  lesson: Lesson,
  trackMeta?: TrackMeta
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(toPdfText(`BereanQuest — ${lesson.title}`));
  doc.setAuthor("BereanQuest");
  doc.setSubject(toPdfText(`${trackMeta?.name ?? lesson.track} Track · ${lesson.unit}`));
  doc.setCreator("BereanQuest Study Platform");

  const fonts = await createFontSet(doc);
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
    trackName,
    compact: false,
  });

  w.stampHeadersAndFooters(false);
  return doc.save({ useObjectStreams: true });
}

/**
 * Generates a lightweight, complete chronological PDF study workbook containing
 * ALL lessons in a track (Cover Page + Era Index + Every Lesson's Context,
 * Commentary, Strong's Roots, God's Character Recap, Quiz & Reflection).
 */
export async function buildTrackPdf(
  track: TrackMeta,
  lessons: Lesson[]
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(toPdfText(`BereanQuest — ${track.name} Track Complete Study Guide`));
  doc.setAuthor("BereanQuest");
  doc.setSubject(toPdfText(`${track.tagline} (${lessons.length} Chronological Lessons)`));
  doc.setCreator("BereanQuest Study Platform");

  const fonts = await createFontSet(doc);
  const accent = hexToRgb(track.color);
  const w = new PdfWriter(
    doc,
    fonts,
    `BereanQuest  ·  ${track.name} Track (${lessons.length} Chronological Lessons)`,
    accent
  );

  w.page.drawRectangle({
    x: 0,
    y: PAGE_H - 18,
    width: PAGE_W,
    height: 18,
    color: accent,
  });

  w.y = PAGE_H - 96;
  w.drawParagraph("BEREANQUEST  ·  CHRONOLOGICAL BIBLE STUDY WORKBOOK", {
    font: w.fonts.sansBold,
    size: 9,
    color: COLOR_GOLD,
    spaceAfter: 12,
  });

  w.drawParagraph(`${track.name} Track`, {
    font: w.fonts.serifBold,
    size: 32,
    lineHeight: 38,
    color: COLOR_INK,
    spaceAfter: 8,
  });

  w.drawParagraph(track.tagline, {
    font: w.fonts.serifItalic,
    size: 14,
    lineHeight: 19,
    color: accent,
    spaceAfter: 14,
  });

  w.drawParagraph(track.description, {
    font: w.fonts.sans,
    size: 10.5,
    lineHeight: 15.5,
    color: COLOR_INK,
    spaceAfter: 16,
  });

  const totalXp = lessons.reduce((sum, l) => sum + l.xpReward, 0);
  w.drawCalloutBox(
    "Complete Track Overview",
    [
      `Total Lessons: ${lessons.length} Chronological Lessons  ·  Pacing: ${track.pacing}`,
      `Total Lesson XP Available: +${totalXp.toLocaleString()} XP (plus +25 XP perfect quiz bonuses)`,
      `Best For: ${track.idealFor}`,
      "Scripture Basis: Berean Standard Bible (BSB, Public Domain) with Hebrew, Aramaic & Greek Strong's Roots",
    ],
    COLOR_CREAM,
    accent
  );

  const eraSummary: { unit: string; count: number; firstOrder: number; lastOrder: number }[] = [];
  for (const l of lessons) {
    const last = eraSummary[eraSummary.length - 1];
    if (last && last.unit === l.unit) {
      last.count++;
      last.lastOrder = l.order;
    } else {
      eraSummary.push({ unit: l.unit, count: 1, firstOrder: l.order, lastOrder: l.order });
    }
  }

  w.y -= 6;
  w.drawSectionLabel(`Chronological Eras Included (${eraSummary.length})`);
  for (const era of eraSummary) {
    w.drawParagraph(
      `${era.unit}  —  Lessons #${era.firstOrder}–#${era.lastOrder} (${era.count} lessons)`,
      {
        font: w.fonts.sans,
        size: 8.8,
        lineHeight: 12.6,
        indent: 4,
        spaceAfter: 1.5,
      }
    );
  }

  w.newPage();
  let currentEra = "";
  for (const lesson of lessons) {
    if (lesson.unit !== currentEra) {
      currentEra = lesson.unit;
      w.ensureSpace(46);
      w.page.drawRectangle({
        x: MARGIN_X,
        y: w.y - 24,
        width: CONTENT_W,
        height: 24,
        color: COLOR_CREAM,
        borderColor: accent,
        borderWidth: 0.75,
      });
      w.page.drawText(toPdfText(currentEra), {
        x: MARGIN_X + 10,
        y: w.y - 16,
        size: 10.5,
        font: w.fonts.serifBold,
        color: COLOR_INK,
      });
      w.y -= 34;
    }

    renderLessonContent(w, lesson, {
      includeFullScripture: false,
      trackName: track.name,
      compact: true,
    });
  }

  w.stampHeadersAndFooters(true);
  return doc.save({ useObjectStreams: true });
}
