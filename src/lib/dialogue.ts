import type { BsbVerse } from "@/lib/bsb";

export type SpeakerTone = "god" | "primary" | "secondary";

export interface ScriptLinePart {
  verse: number;
  text: string;
  isQuote: boolean;
}

export interface ScriptLine {
  kind: "narration" | "dialogue";
  speaker?: string;
  speakerTone?: SpeakerTone;
  parts: ScriptLinePart[];
}

const KNOWN_SPEAKERS: { re: RegExp; label: string }[] = [
  { re: /\bthe\s+LORD\s+God\b/i, label: "The LORD God" },
  { re: /\bthe\s+LORD\b/i, label: "The LORD" },
  { re: /\bGod\b/, label: "God" },
  { re: /\bJesus\b/i, label: "Jesus" },
  { re: /\bthe\s+Son\s+of\s+Man\b/i, label: "Jesus" },
  { re: /\bthe\s+Spirit\b/, label: "The Spirit" },
  { re: /\ba\s+voice\b/i, label: "A Voice" },
  { re: /\bthe\s+angel\s+of\s+the\s+LORD\b/i, label: "Angel of the LORD" },
  { re: /\bthe\s+angel\b/i, label: "The Angel" },
  { re: /\bthe\s+serpent\b/i, label: "The Serpent" },
  { re: /\bthe\s+woman\b/i, label: "The Woman" },
  { re: /\bEve\b/i, label: "Eve" },
  { re: /\bthe\s+man\b/i, label: "The Man" },
  { re: /\bAdam\b/i, label: "Adam" },
  { re: /\bNoah\b/i, label: "Noah" },
  { re: /\bAbram\b/i, label: "Abram" },
  { re: /\bAbraham\b/i, label: "Abraham" },
  { re: /\bSarah\b/i, label: "Sarah" },
  { re: /\bIsaac\b/i, label: "Isaac" },
  { re: /\bJacob\b/i, label: "Jacob" },
  { re: /\bJoseph\b/i, label: "Joseph" },
  { re: /\bhis\s+brothers\b/i, label: "His Brothers" },
  { re: /\bthe\s+brothers\b/i, label: "The Brothers" },
  { re: /\bPharaoh(?:'s|\u2019s)\s+daughter\b/i, label: "Pharaoh's Daughter" },
  { re: /\bPharaoh\b/i, label: "Pharaoh" },
  { re: /\bMoses\b/i, label: "Moses" },
  { re: /\bAaron\b/i, label: "Aaron" },
  { re: /\bJoshua\b/i, label: "Joshua" },
  { re: /\bManoah\b/i, label: "Manoah" },
  { re: /\bDelilah\b/i, label: "Delilah" },
  { re: /\bSamson\b/i, label: "Samson" },
  { re: /\bHannah\b/i, label: "Hannah" },
  { re: /\bSamuel\b/i, label: "Samuel" },
  { re: /\bEli\b/, label: "Eli" },
  { re: /\bSaul\b/i, label: "Saul" },
  { re: /\bJesse\b/i, label: "Jesse" },
  { re: /\bGoliath\b/i, label: "Goliath" },
  { re: /\bthe\s+Philistine\b/i, label: "Goliath" },
  { re: /\bJonathan\b/i, label: "Jonathan" },
  { re: /\bDavid\b/i, label: "David" },
  { re: /\bNathan\b/i, label: "Nathan" },
  { re: /\bJob\b/, label: "Job" },
  { re: /\bElijah\b/i, label: "Elijah" },
  { re: /\bJezebel\b/i, label: "Jezebel" },
  { re: /\bAhab\b/i, label: "Ahab" },
  { re: /\bthe\s+captain\b/i, label: "The Captain" },
  { re: /\bthe\s+sailors\b/i, label: "The Sailors" },
  { re: /\bJonah\b/i, label: "Jonah" },
  { re: /\bIsaiah\b/i, label: "Isaiah" },
  { re: /\bKing\s+Nebuchadnezzar\b/i, label: "King Nebuchadnezzar" },
  { re: /\bNebuchadnezzar\b/i, label: "Nebuchadnezzar" },
  { re: /\bShadrach,\s+Meshach,\s+and\s+Abednego\b/i, label: "The Three Friends" },
  { re: /\bKing\s+Darius\b/i, label: "King Darius" },
  { re: /\bthe\s+king\b/i, label: "The King" },
  { re: /\bDaniel\b/i, label: "Daniel" },
  { re: /\bMordecai\b/i, label: "Mordecai" },
  { re: /\bEsther\b/i, label: "Esther" },
  { re: /\bHaman\b/i, label: "Haman" },
  { re: /\bNehemiah\b/i, label: "Nehemiah" },
  { re: /\bthe\s+shepherds\b/i, label: "The Shepherds" },
  { re: /\bJohn\s+the\s+Baptist\b/i, label: "John" },
  { re: /\bJohn\b/, label: "John" },
  { re: /\bthe\s+tempter\b/i, label: "The Tempter" },
  { re: /\bthe\s+devil\b/i, label: "The Devil" },
  { re: /\bNicodemus\b/i, label: "Nicodemus" },
  { re: /\bPhilip\b/i, label: "Philip" },
  { re: /\bAndrew\b/i, label: "Andrew" },
  { re: /\bthe\s+disciples\b/i, label: "The Disciples" },
  { re: /\bthe\s+father\b/i, label: "The Father" },
  { re: /\bthe\s+younger\s+son\b/i, label: "The Son" },
  { re: /\bhis\s+son\b/i, label: "The Son" },
  { re: /\bPilate\b/i, label: "Pilate" },
  { re: /\bthe\s+chief\s+priests\b/i, label: "Chief Priests" },
  { re: /\bMary\b/i, label: "Mary" },
  { re: /\bPeter\b/i, label: "Peter" },
  { re: /\bPaul\b/i, label: "Paul" },
  { re: /\bAnanias\b/i, label: "Ananias" },
  { re: /\bCornelius\b/i, label: "Cornelius" },
  { re: /\bthe\s+jailer\b/i, label: "The Jailer" },
  { re: /\bthe\s+elder\b/i, label: "The Elder" },
  { re: /\bthe\s+Israelites\b/i, label: "Israel" },
  { re: /\bthe\s+people\b/i, label: "The People" },
  { re: /\bthe\s+crowd\b/i, label: "The Crowd" },
  { re: /\bshe\s+(?:replied|answered|said|cried|asked)\b/i, label: "She" },
  { re: /\bhe\s+(?:replied|answered|said|cried|asked)\b/i, label: "He" },
  { re: /\bthey\s+(?:replied|answered|said|cried|asked)\b/i, label: "They" },
];

const SPEECH_VERB_RE =
  /\b(said|asked|replied|answered|told|called|cried|declared|whispered|shouted|spoke|commanded|proclaimed|exclaimed|interrupted|continued|responded|prayed|sang|announced|warned|demanded|begged|urged|muttered|whispered)\b/i;

function isGodSpeaker(label?: string): boolean {
  if (!label) return false;
  return /^(the\s+lord(\s+god)?|god|jesus|the\s+spirit|a\s+voice|the\s+one\s+on\s+the\s+throne|the\s+alpha)/i.test(
    label.trim()
  );
}

function inferSpeakerFromTag(tagText: string): string | undefined {
  const cleaned = tagText.trim();
  if (!cleaned) return undefined;
  // Prefer subjects BEFORE a speech verb when present ("Then the LORD God said to the woman")
  const verbMatch = SPEECH_VERB_RE.exec(cleaned);
  const subjectClause = verbMatch ? cleaned.slice(0, verbMatch.index) : cleaned;
  // Also check shortly after the verb in inverted BSB tags ("asked the LORD God")
  const afterVerb = verbMatch ? cleaned.slice(verbMatch.index + verbMatch[0].length) : "";

  const searchIn = (chunk: string): string | undefined => {
    for (const { re, label } of KNOWN_SPEAKERS) {
      if (re.test(chunk) && !["She", "He", "They"].includes(label)) {
        return label;
      }
    }
    return undefined;
  };

  const before = searchIn(subjectClause);
  if (before) return before;

  if (afterVerb) {
    // Strip leading "to <addressee>" so "said to the woman" doesn't match "The Woman" as speaker
    const withoutAddressee = afterVerb.replace(/^\s*(?:to|unto)\s+[^,.;]+/i, "").trim();
    const after = searchIn(withoutAddressee);
    if (after) return after;
  }

  for (const { re, label } of KNOWN_SPEAKERS) {
    if (re.test(cleaned)) {
      if (["She", "He", "They"].includes(label)) return undefined;
      return label;
    }
  }
  return undefined;
}

function inferAddresseeFromTag(tagText: string): string | undefined {
  const m = /\b(?:to|unto)\s+([^,.;:!?]+)/i.exec(tagText);
  if (!m) return undefined;
  const target = m[1].trim();
  for (const { re, label } of KNOWN_SPEAKERS) {
    if (re.test(target) && !["She", "He", "They"].includes(label)) {
      return label;
    }
  }
  return undefined;
}

interface RawSegment {
  verse: number;
  text: string;
  isQuote: boolean;
  /** True if this segment started a brand new quoted speech (\u201C) */
  openedQuote: boolean;
  /** True if this segment closed the current quoted speech (\u201D) */
  closedQuote: boolean;
}

/**
 * Splits a verse's text into alternating narration/quote segments while keeping
 * every single character of the original BSB text intact (no drops, no rewrites).
 */
function segmentVerse(
  verseNum: number,
  text: string,
  initialInQuote: boolean
): { segments: RawSegment[]; endInQuote: boolean } {
  const segments: RawSegment[] = [];
  let inQuote = initialInQuote;
  let buf = "";
  let segOpened = false;

  const flush = (closed: boolean) => {
    if (buf.length > 0) {
      segments.push({
        verse: verseNum,
        text: buf,
        isQuote: inQuote,
        openedQuote: segOpened,
        closedQuote: closed,
      });
      buf = "";
      segOpened = false;
    }
  };

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\u201C" && !inQuote) {
      flush(false);
      inQuote = true;
      segOpened = true;
      buf += ch;
    } else if (ch === "\u201D" && inQuote) {
      buf += ch;
      flush(true);
      inQuote = false;
    } else {
      buf += ch;
    }
  }
  flush(false);

  return { segments, endInQuote: inQuote };
}

/**
 * Formats a sequence of BSB verses into clean narration and dialogue script lines.
 *
 * Invariant: Concatenating all `parts.map((p) => p.text)` (normalized for whitespace)
 * preserves 100% of the exact BSB verse text and retains every verse number.
 */
export function parseBeatDialogue(
  verses: BsbVerse[],
  speakerOverrides?: Record<number, string>
): ScriptLine[] {
  if (verses.length === 0) return [];

  const allSegs: RawSegment[] = [];
  let inQuote = false;
  for (const v of verses) {
    const res = segmentVerse(v.v, v.t, inQuote);
    allSegs.push(...res.segments);
    inQuote = res.endInQuote;
  }

  // Track which speaker tone each non-God speaker gets
  const toneMap = new Map<string, SpeakerTone>();
  let nextHumanTone: "primary" | "secondary" = "primary";
  const getTone = (speaker?: string): SpeakerTone => {
    if (!speaker) return "primary";
    if (isGodSpeaker(speaker)) return "god";
    const key = speaker.toLowerCase();
    const existing = toneMap.get(key);
    if (existing) return existing;
    const assigned = nextHumanTone;
    nextHumanTone = nextHumanTone === "primary" ? "secondary" : "primary";
    toneMap.set(key, assigned);
    return assigned;
  };

  const lines: ScriptLine[] = [];
  let currentLine: ScriptLine | null = null;
  let lastSpeaker: string | undefined;
  let lastAddressee: string | undefined;
  const usedOverrideVerses = new Set<number>();

  const isInlineSpeechTag = (txt: string): boolean => {
    const t = txt.trim();
    if (!t) return true;
    // Short speech attribution between two quote pieces of the same sentence:
    // e.g., "the serpent told the woman." or "he replied," or "asked the LORD God."
    return t.length <= 72 && SPEECH_VERB_RE.test(t) && !/[!?]/.test(t);
  };

  const pushPart = (line: ScriptLine, seg: RawSegment) => {
    line.parts.push({ verse: seg.verse, text: seg.text, isQuote: seg.isQuote });
  };

  for (let i = 0; i < allSegs.length; i++) {
    const seg = allSegs[i];
    const trimmed = seg.text.trim();
    if (!trimmed) {
      // Whitespace-only separator: attach to current line so zero characters are lost
      if (currentLine) pushPart(currentLine, seg);
      continue;
    }

    if (!seg.isQuote) {
      const prev = allSegs[i - 1];
      const next = allSegs[i + 1];

      // Check if this narration is a short inline speech tag bridging a split quote
      // e.g., "You will not surely die," the serpent told the woman. "For God knows..."
      const bridgesQuote =
        prev?.isQuote &&
        next?.isQuote &&
        currentLine?.kind === "dialogue" &&
        isInlineSpeechTag(seg.text) &&
        !(
          speakerOverrides?.[next.verse] &&
          !usedOverrideVerses.has(next.verse) &&
          currentLine.speaker &&
          speakerOverrides[next.verse] !== currentLine.speaker
        );

      // Or a trailing tag at the end of a dialogue turn: e.g., ", she replied."
      const trailingTag =
        prev?.isQuote &&
        currentLine?.kind === "dialogue" &&
        isInlineSpeechTag(seg.text) &&
        (!next || next.verse !== seg.verse || next.isQuote);

      // Wait: only treat narration as introducing a NEW quote if it didn't immediately
      // follow a quote in the same mid-sentence tag (e.g. `he replied, “and I ate.”` bridges!)
      const introducesNextQuote =
        !bridgesQuote &&
        next?.isQuote &&
        next.openedQuote &&
        /[:,]\s*$/.test(seg.text) &&
        SPEECH_VERB_RE.test(seg.text);

      if (bridgesQuote) {
        pushPart(currentLine!, seg);
        continue;
      }

      if (trailingTag && !introducesNextQuote) {
        const inferred =
          (!usedOverrideVerses.has(seg.verse) ? speakerOverrides?.[seg.verse] : undefined) ??
          inferSpeakerFromTag(seg.text);
        if (inferred && !currentLine!.speaker) {
          currentLine!.speaker = inferred;
          currentLine!.speakerTone = getTone(inferred);
          lastSpeaker = inferred;
        }
        pushPart(currentLine!, seg);
        continue;
      }

      if (introducesNextQuote) {
        const addr = inferAddresseeFromTag(seg.text);
        if (addr) lastAddressee = addr;
        const line: ScriptLine = { kind: "narration", parts: [] };
        pushPart(line, seg);
        lines.push(line);
        currentLine = line;
        continue;
      }

      if (currentLine && currentLine.kind === "narration") {
        pushPart(currentLine, seg);
      } else {
        const line: ScriptLine = { kind: "narration", parts: [] };
        pushPart(line, seg);
        lines.push(line);
        currentLine = line;
      }
      continue;
    }

    // seg.isQuote === true
    const prev = allSegs[i - 1];
    const next = allSegs[i + 1];

    // Check if this continues an already-open quote across a verse boundary
    if (!seg.openedQuote && currentLine?.kind === "dialogue") {
      pushPart(currentLine, seg);
      continue;
    }

    // Check if this continues a quote interrupted by an inline speech tag ("A," he said, "B.")
    const prevPrev = allSegs[i - 2];
    const continuedAfterInlineTag =
      seg.openedQuote &&
      prev &&
      !prev.isQuote &&
      prevPrev?.isQuote &&
      currentLine?.kind === "dialogue" &&
      currentLine.parts.some((p) => p.text === prev.text && p.verse === prev.verse) &&
      !(
        speakerOverrides?.[seg.verse] &&
        !usedOverrideVerses.has(seg.verse) &&
        currentLine.speaker &&
        speakerOverrides[seg.verse] !== currentLine.speaker
      );

    if (continuedAfterInlineTag) {
      const tagTrim = prev.text.trim();
      const tagSpeaker = inferSpeakerFromTag(tagTrim);
      const sameSpeaker =
        !tagSpeaker ||
        !currentLine!.speaker ||
        tagSpeaker.toLowerCase() === currentLine!.speaker.toLowerCase();
      if (sameSpeaker && tagTrim.length <= 72 && /[,:.]$/.test(tagTrim)) {
        pushPart(currentLine!, seg);
        continue;
      }
    }

    // Treat parenthetical glosses like `(which means “Teacher”).` as narration,
    // not a brand-new dialogue turn.
    const prevUnclosedParen =
      prev &&
      !prev.isQuote &&
      prev.text.lastIndexOf("(") > prev.text.lastIndexOf(")");

    if (prevUnclosedParen && currentLine?.kind === "narration") {
      pushPart(currentLine, seg);
      continue;
    }

    // Determine speaker for this new dialogue line
    let speaker: string | undefined;
    let prevNonSpaceIdx = i - 1;
    while (prevNonSpaceIdx >= 0 && !allSegs[prevNonSpaceIdx].text.trim()) {
      prevNonSpaceIdx--;
    }
    const prevNonSpace = prevNonSpaceIdx >= 0 ? allSegs[prevNonSpaceIdx] : undefined;
    const isSameVerseSecondTurn =
      Boolean(prevNonSpace?.isQuote && prevNonSpace.verse === seg.verse);

    if (!isSameVerseSecondTurn && speakerOverrides?.[seg.verse] && !usedOverrideVerses.has(seg.verse)) {
      speaker = speakerOverrides[seg.verse];
      usedOverrideVerses.add(seg.verse);
    }
    if (!speaker && next && !next.isQuote && isInlineSpeechTag(next.text)) {
      speaker = inferSpeakerFromTag(next.text);
      // Pronoun tag (e.g. `she replied,`) right after `X said to Y` -> attribute to addressee Y!
      if (!speaker && isSameVerseSecondTurn && lastAddressee) {
        speaker = lastAddressee;
      }
    }
    if (!speaker && !isSameVerseSecondTurn && prev && !prev.isQuote && SPEECH_VERB_RE.test(prev.text)) {
      speaker = inferSpeakerFromTag(prev.text);
    }
    if (!speaker && !isSameVerseSecondTurn && prev && !prev.isQuote) {
      speaker = inferSpeakerFromTag(prev.text);
    }
    if (!speaker && isSameVerseSecondTurn && lastAddressee && lastAddressee !== lastSpeaker) {
      speaker = lastAddressee;
    }

    // If a mid-verse second quote follows a closed quote directly with NO tag or override, alternate? Better to check override or tag.
    if (!speaker && prev?.isQuote && lastSpeaker) {
      speaker = undefined;
    }

    // If the narration immediately preceding ONLY introduced this quote AND didn't have other sentences, we keep it visible above as narration so the exact BSB text stays 100% intact.
    const line: ScriptLine = {
      kind: "dialogue",
      speaker,
      speakerTone: getTone(speaker),
      parts: [],
    };
    pushPart(line, seg);
    lines.push(line);
    currentLine = line;
    if (speaker) lastSpeaker = speaker;
  }

  // Second pass: merge any empty narration wrappers and assign fallback label ONLY if missing on dialogue with an adjacent override
  return lines.filter((l) => l.parts.some((p) => p.text.trim().length > 0));
}

/**
 * Extracts clean, natural read-aloud Scripture text for a story beat
 * (no verse numbers, no brackets, normalized whitespace).
 */
export function extractSpokenBeatText(verses: BsbVerse[]): string {
  return verses
    .map((v) => v.t.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
