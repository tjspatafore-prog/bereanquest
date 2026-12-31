import fs from "node:fs";
import {
  ALL_LESSONS,
  ARCHIVED_LESSONS,
  LESSONS,
  getChronologicalPosition,
  getLessonsByTrack,
} from "../src/data/tracks";
import { LEVELS, BADGES, type TrackId } from "../src/lib/gamification";
import { GOAL_PATHS } from "../src/data/goals";
import { parseScriptureRef } from "../src/lib/scripture-ref";
import {
  GOD_CODEX_CARDS,
  getCodexCardById,
  getLessonCodexCardIds,
} from "../src/data/god-codex";
import {
  WORD_STUDY_TOPICS,
  WORD_STUDY_TOPIC_MAP,
} from "../src/data/word-study-topics";
import { MORNING_DEVOTIONALS } from "../src/data/devotionals";
import { MOOD_REFUGE_ITEMS } from "../src/data/mood-refuge";
import { getLessonLiveItOut } from "../src/data/live-it-out";

const lex = JSON.parse(fs.readFileSync("data/bsb/lexicon.json", "utf8")) as Record<string, unknown>;
const bookCache = new Map<string, Record<string, { v: number; t: string }[]>>();
const interCache = new Map<string, Record<string, Record<string, ([string] | [string, string])[]>>>();

function getInter(code: string) {
  if (!interCache.has(code)) {
    const raw = JSON.parse(fs.readFileSync(`data/bsb/interlinear/${code}.json`, "utf8")) as Record<
      string,
      Record<string, ([string] | [string, string])[]>
    >;
    interCache.set(code, raw);
  }
  return interCache.get(code)!;
}

function getBook(code: string) {
  if (!bookCache.has(code)) {
    const raw = JSON.parse(fs.readFileSync(`data/bsb/books/${code}.json`, "utf8")) as {
      chapters: Record<string, { v: number; t: string }[]>;
    };
    bookCache.set(code, raw.chapters);
  }
  return bookCache.get(code)!;
}

const counts = {
  beginner: getLessonsByTrack("beginner").length,
  intermediate: getLessonsByTrack("intermediate").length,
  advanced: getLessonsByTrack("advanced").length,
  scholar: getLessonsByTrack("scholar").length,
  "word-study": getLessonsByTrack("word-study").length,
};

console.log(
  "Active track counts:",
  counts,
  "Active total:",
  LESSONS.length,
  "Archived:",
  ARCHIVED_LESSONS.length,
  "Grand total:",
  ALL_LESSONS.length
);
const deepScholarCount = getLessonsByTrack("scholar").filter(
  (l) =>
    Boolean(l.scholarGuide?.wordUnpacking?.length) &&
    Boolean(l.scholarGuide?.companionScriptures?.length) &&
    Boolean(l.scholarGuide?.faithSignificance)
).length;
console.log("Deep 6-Part Scholar lessons:", deepScholarCount, "/", counts.scholar);
console.log("Levels:", LEVELS.length, "Lv2:", LEVELS[1].minXp, "Lv100:", LEVELS[99].minXp);
console.log("Badges:", BADGES.length);

const ids = new Set<string>();
const slugs = new Set<string>();
const activeIds = new Set<string>(LESSONS.map((l) => l.id));
const issues: string[] = [];

for (let i = 1; i < LEVELS.length; i++) {
  if (LEVELS[i].minXp <= LEVELS[i - 1].minXp) {
    issues.push(`Non-monotonic level ${i}`);
  }
}

// Verify strict chronological era monotonicity and quiz key balance across every active track
for (const track of ["beginner", "intermediate", "advanced", "scholar", "word-study"] as TrackId[]) {
  const ls = getLessonsByTrack(track);
  let prevEra = 0;
  const dist = [0, 0, 0, 0];
  let totalQ = 0;
  let longestCorrect = 0;
  let parenTells = 0;
  let exclTells = 0;
  for (const l of ls) {
    const pos = getChronologicalPosition(l);
    if (pos.eraIndex < prevEra) {
      issues.push(
        `Non-chronological order in ${track}: #${l.order} ${l.id} (era ${pos.eraIndex} < ${prevEra})`
      );
    }
    prevEra = pos.eraIndex;
    for (const q of l.quiz) {
      if (q.correctIndex >= 0 && q.correctIndex < 4) {
        dist[q.correctIndex]++;
        totalQ++;
      }
      const lens = q.options.map((o) => o.length);
      const maxLen = Math.max(...lens);
      if (
        lens.filter((x) => x === maxLen).length === 1 &&
        lens[q.correctIndex] === maxLen
      ) {
        longestCorrect++;
      }
      const cOpt = q.options[q.correctIndex] ?? "";
      const others = q.options.filter((_, i) => i !== q.correctIndex);
      if (cOpt.includes("(") && others.every((o) => !o.includes("("))) {
        parenTells++;
      }
      if (cOpt.includes("!") && others.every((o) => !o.includes("!"))) {
        exclTells++;
      }
    }
  }
  const pcts = dist.map((c) => ((c / Math.max(totalQ, 1)) * 100).toFixed(1) + "%");
  const longestPct = (longestCorrect / Math.max(totalQ, 1)) * 100;
  const parenPct = (parenTells / Math.max(totalQ, 1)) * 100;
  console.log(
    `Quiz key distribution [${track}]:`,
    dist,
    `(${pcts.join(", ")}) | longest=${longestCorrect}/${totalQ} (${longestPct.toFixed(1)}%) | parenTells=${parenTells} | exclTells=${exclTells}`
  );
  dist.forEach((c, idx) => {
    const share = c / Math.max(totalQ, 1);
    if (totalQ >= 40 && (share < 0.18 || share > 0.32)) {
      issues.push(
        `Skewed quiz key ${["A", "B", "C", "D"][idx]} in ${track}: ${(share * 100).toFixed(1)}% (${c}/${totalQ})`
      );
    }
  });
  if (totalQ > 0 && longestPct > 35) {
    issues.push(
      `Quiz length bias in ${track}: correct answer is strictly longest ${longestPct.toFixed(1)}% (${longestCorrect}/${totalQ}) — target <= 35%`
    );
  }
  if (exclTells > 0) {
    issues.push(
      `Quiz exclamation tell in ${track}: ${exclTells} questions have '!' only in the correct answer`
    );
  }
  if (totalQ > 0 && parenPct > 2) {
    issues.push(
      `Quiz parenthesis tell in ${track}: ${parenTells}/${totalQ} (${parenPct.toFixed(1)}%) have '(' only in the correct answer`
    );
  }
}

for (const l of ALL_LESSONS) {
  if (ids.has(l.id)) issues.push(`Duplicate id: ${l.id}`);
  if (slugs.has(l.slug)) issues.push(`Duplicate slug: ${l.slug}`);
  ids.add(l.id);
  slugs.add(l.slug);

  if (
    !l.godCharacterRecap?.headline ||
    !l.godCharacterRecap?.summary ||
    !l.godCharacterRecap?.attributes?.length
  ) {
    issues.push(`Missing godCharacterRecap: ${l.id}`);
  }
  if (!l.quiz || l.quiz.length < 2) {
    issues.push(`Short quiz: ${l.id}`);
  }
  if (l.scholarGuide?.wordUnpacking) {
    for (const wu of l.scholarGuide.wordUnpacking) {
      if (wu.strongs && !lex[wu.strongs]) {
        issues.push(`Unknown wordUnpacking Strong's ${wu.strongs} in ${l.id}`);
      }
    }
  }
  if (l.scholarGuide?.companionScriptures) {
    for (const cs of l.scholarGuide.companionScriptures) {
      try {
        const book = getBook(cs.bookCode);
        const ch = book[String(cs.chapter)];
        if (!ch) {
          issues.push(`Missing companion chapter ${cs.bookCode} ${cs.chapter} in ${l.id}`);
          continue;
        }
        const slice = ch.filter((v) => v.v >= cs.startVerse && v.v <= cs.endVerse);
        if (slice.length === 0) {
          issues.push(
            `Empty companion range ${cs.bookCode} ${cs.chapter}:${cs.startVerse}-${cs.endVerse} in ${l.id}`
          );
        }
      } catch {
        issues.push(`Missing companion book ${cs.bookCode} in ${l.id}`);
      }
    }
  }
  const lessonVerseKeys: string[] = [];
  const lessonVerseTexts: string[] = [];
  for (const p of l.passages) {
    const chs = getBook(p.bookCode);
    const vs = (chs[String(p.chapter)] || []).filter(
      (v) => v.v >= p.startVerse && v.v <= p.endVerse
    );
    if (vs.length === 0) {
      issues.push(
        `Empty passage: ${l.id} -> ${p.bookCode} ${p.chapter}:${p.startVerse}-${p.endVerse}`
      );
    }
    for (const v of vs) {
      lessonVerseKeys.push(`${p.bookCode}.${p.chapter}.${v.v}`);
      lessonVerseTexts.push(v.t);
    }
  }
  for (const s of l.featuredStrongs) {
    if (!lex[s]) {
      issues.push(`Missing Strongs in lexicon: ${l.id} -> ${s}`);
    }
  }

  // Validate Scholar Exegesis Lab Guides for all active Scholar lessons
  if (l.track === "scholar" && !l.archived) {
    const sg = l.scholarGuide;
    if (!sg) {
      issues.push(`Missing scholarGuide on active Scholar lesson: ${l.id}`);
    } else {
      if (!sg.discoveryHook?.trim()) {
        issues.push(`Empty discoveryHook on ${l.id}`);
      }
      if (!sg.grammarPoints || sg.grammarPoints.length < 1) {
        issues.push(`Missing grammarPoints on ${l.id}`);
      }
      const fv = sg.focalVerse;
      const fvKey = `${fv.bookCode}.${fv.chapter}.${fv.verse}`;
      if (!lessonVerseKeys.includes(fvKey)) {
        issues.push(`focalVerse not in lesson passages on ${l.id}: ${fvKey}`);
      }
      const inter = getInter(fv.bookCode);
      const tks = inter[String(fv.chapter)]?.[String(fv.verse)] ?? [];
      if (tks.length === 0) {
        issues.push(`focalVerse missing interlinear tokens on ${l.id}: ${fvKey}`);
      }
      if (sg.detective.kind === "tap-word") {
        const target = sg.detective.targetStrongs;
        const present = tks.some((tk) => tk[1] === target);
        if (!present) {
          issues.push(
            `tap-word targetStrongs ${target} not in focalVerse ${fvKey} on ${l.id}`
          );
        }
      } else if (sg.detective.kind === "match-pairs") {
        if (!sg.detective.pairs || sg.detective.pairs.length < 2 || sg.detective.pairs.length > 4) {
          issues.push(`Invalid match-pairs count on ${l.id}`);
        } else {
          const lefts = new Set(sg.detective.pairs.map((p) => p.left));
          const rights = new Set(sg.detective.pairs.map((p) => p.right));
          if (lefts.size !== sg.detective.pairs.length || rights.size !== sg.detective.pairs.length) {
            issues.push(`Duplicate match-pairs label on ${l.id}`);
          }
        }
      }
      if (sg.witnessCard) {
        if (sg.witnessCard.columns.length < 2 || !sg.witnessCard.verdict?.trim()) {
          issues.push(`Incomplete witnessCard on ${l.id}`);
        }
      }
      if (sg.diagram) {
        if (sg.diagram.kind === "chiasm") {
          const pivots = sg.diagram.lines.filter((ln) => ln.isPivot).length;
          if (sg.diagram.lines.length < 3 || pivots > 2) {
            issues.push(`Invalid chiasm diagram on ${l.id} (lines=${sg.diagram.lines.length}, pivots=${pivots})`);
          }
        } else if (sg.diagram.kind === "wordplay") {
          if (sg.diagram.pairs.length < 1) {
            issues.push(`Empty wordplay diagram on ${l.id}`);
          }
        } else if (sg.diagram.kind === "meter") {
          if (sg.diagram.rows.length < 2) {
            issues.push(`Short meter diagram on ${l.id}`);
          }
        }
      }
    }
  }

  // Validate Advanced Workbench Guides for all active Advanced lessons
  if (l.track === "advanced" && !l.archived) {
    const ag = l.advancedGuide;
    if (!ag) {
      issues.push(`Missing advancedGuide on active Advanced lesson: ${l.id}`);
    } else {
      const ct = ag.canonicalThread;
      if (!ct?.arcTitle?.trim() || !ct.nodes || ct.nodes.length < 3 || ct.nodes.length > 6) {
        issues.push(`Invalid canonicalThread on ${l.id}`);
      } else {
        const currentCount = ct.nodes.filter((n) => n.isCurrent).length;
        if (currentCount !== 1) {
          issues.push(`canonicalThread must have exactly 1 isCurrent node on ${l.id} (got ${currentCount})`);
        }
        for (const n of ct.nodes) {
          const parsed = parseScriptureRef(n.ref);
          if (!parsed) {
            issues.push(`Unparseable canonicalThread ref on ${l.id}: "${n.ref}"`);
          } else {
            const chs = getBook(parsed.bookCode);
            if (!chs[String(parsed.chapter)]) {
              issues.push(`canonicalThread ref chapter missing in BSB on ${l.id}: "${n.ref}" -> ${parsed.bookCode} ${parsed.chapter}`);
            }
          }
        }
      }

      if (!ag.movements || ag.movements.length < 1) {
        issues.push(`Missing movements on ${l.id}`);
      } else {
        if (lessonVerseKeys.length >= 12 && ag.movements.length < 2) {
          issues.push(`Long lesson (${lessonVerseKeys.length}v) needs >=2 movements on ${l.id}`);
        }
        const mvKeys: string[] = [];
        for (const m of ag.movements) {
          if (!m.label?.trim()) issues.push(`Empty movement label on ${l.id}`);
          const chs = getBook(m.bookCode);
          const vs = (chs[String(m.chapter)] || []).filter(
            (v) => v.v >= m.startVerse && v.v <= m.endVerse
          );
          if (vs.length === 0) {
            issues.push(`Empty movement range on ${l.id}: ${m.bookCode} ${m.chapter}:${m.startVerse}-${m.endVerse}`);
          }
          for (const v of vs) mvKeys.push(`${m.bookCode}.${m.chapter}.${v.v}`);
        }
        if (
          mvKeys.length !== lessonVerseKeys.length ||
          mvKeys.some((k, i) => k !== lessonVerseKeys[i])
        ) {
          issues.push(
            `Movement verse parity mismatch on ${l.id}: expected ${lessonVerseKeys.length}, got ${mvKeys.length}`
          );
        }
      }

      const cc = ag.cultureContrast;
      if (
        !cc?.cultureLabel?.trim() ||
        !cc?.cultureView?.trim() ||
        !cc?.scriptureLabel?.trim() ||
        !cc?.scriptureSubversion?.trim()
      ) {
        issues.push(`Incomplete cultureContrast on ${l.id}`);
      }

      if (l.quiz.length !== 2) {
        issues.push(`Expected 2 quiz questions on Advanced lesson ${l.id}, got ${l.quiz.length}`);
      } else {
        if (l.quiz[0].kind !== "typology") {
          issues.push(`Quiz Q1 missing kind="typology" on ${l.id}`);
        }
        if (l.quiz[1].kind !== "hermeneutics") {
          issues.push(`Quiz Q2 missing kind="hermeneutics" on ${l.id}`);
        }
        if (l.quiz[1].options.length !== 4 || l.quiz[1].correctIndex < 0 || l.quiz[1].correctIndex > 3) {
          issues.push(`Invalid Q2 options/correctIndex on ${l.id}`);
        }
      }
    }
  }

  // Validate Intermediate Study Guides for all active Intermediate lessons
  if (l.track === "intermediate" && !l.archived) {
    const ig = l.intermediateGuide;
    if (!ig) {
      issues.push(`Missing intermediateGuide on active Intermediate lesson: ${l.id}`);
    } else {
      if (!ig.eraShort?.trim() || !ig.dateShort?.trim() || !ig.chronologicalCue?.trim()) {
        issues.push(`Missing breadcrumb fields on ${l.id}`);
      }
      if (l.passages.length === 2) {
        if (
          !ig.pairedMeta?.leftLabel?.trim() ||
          !ig.pairedMeta?.rightLabel?.trim() ||
          !ig.pairedMeta?.connectionNote?.trim()
        ) {
          issues.push(`Missing pairedMeta on paired Intermediate lesson: ${l.id}`);
        }
      }
      const POETIC_BOOKS = new Set(["PSA", "PRO", "JOB", "SNG", "LAM", "ECC"]);
      const poeticPassages = l.passages.filter(
        (p) =>
          POETIC_BOOKS.has(p.bookCode) ||
          (ig.stanzas ?? []).some((s) => {
            if (s.bookCode && s.bookCode !== p.bookCode) return false;
            if (s.chapter !== undefined && s.chapter !== p.chapter) return false;
            return true;
          }) ||
          (Boolean(ig.isPoetry) && l.passages.length === 1)
      );
      if (poeticPassages.length > 0) {
        if (!ig.stanzas || ig.stanzas.length < 1) {
          issues.push(`Missing stanzas on poetic Intermediate lesson: ${l.id}`);
        } else {
          for (const pp of poeticPassages) {
            const chs = getBook(pp.bookCode);
            const expectedKeys = (chs[String(pp.chapter)] || [])
              .filter((v) => v.v >= pp.startVerse && v.v <= pp.endVerse)
              .map((v) => `${pp.bookCode}.${pp.chapter}.${v.v}`);
            const actualKeys: string[] = [];
            for (const s of ig.stanzas) {
              const sBook = s.bookCode ?? pp.bookCode;
              const sChap = s.chapter ?? pp.chapter;
              if (sBook !== pp.bookCode || sChap !== pp.chapter) continue;
              const svs = (chs[String(pp.chapter)] || []).filter(
                (v) => v.v >= s.startVerse && v.v <= s.endVerse
              );
              for (const v of svs) actualKeys.push(`${pp.bookCode}.${pp.chapter}.${v.v}`);
            }
            if (
              actualKeys.length !== expectedKeys.length ||
              actualKeys.some((k, i) => k !== expectedKeys[i])
            ) {
              issues.push(
                `Stanza coverage mismatch on ${l.id} (${pp.label}): expected ${expectedKeys.length}, got ${actualKeys.length}`
              );
            }
          }
        }
      }
      if (!ig.contextHighlights || ig.contextHighlights.length < 1) {
        issues.push(`Missing contextHighlights on ${l.id}`);
      } else {
        const joinedText = lessonVerseTexts.join(" ");
        for (const ch of ig.contextHighlights) {
          const escaped = ch.match.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const re = new RegExp(`(?<![A-Za-z])${escaped}(?![A-Za-z])`, "i");
          if (!ch.match.trim() || !re.test(joinedText)) {
            issues.push(`contextHighlight match not found in verses: ${l.id} -> "${ch.match}"`);
          }
        }
      }
      if (l.quiz.length !== 2) {
        issues.push(`Expected 2 quiz questions on Intermediate lesson ${l.id}, got ${l.quiz.length}`);
      } else {
        if (l.quiz[0].kind !== "context") {
          issues.push(`Quiz Q1 missing kind="context" on ${l.id}`);
        }
        if (l.quiz[1].kind !== "connection") {
          issues.push(`Quiz Q2 missing kind="connection" on ${l.id}`);
        }
        if (l.quiz[1].options.length !== 4 || l.quiz[1].correctIndex < 0 || l.quiz[1].correctIndex > 3) {
          issues.push(`Invalid Q2 options/correctIndex on ${l.id}`);
        }
      }
    }
  }

  // Validate Beginner Reading Guides for all active Beginner lessons
  if (l.track === "beginner" && !l.archived) {
    const g = l.beginnerGuide;
    if (!g) {
      issues.push(`Missing beginnerGuide on active Beginner lesson: ${l.id}`);
    } else {
      if (!g.beforeYouRead?.trim()) {
        issues.push(`Empty beforeYouRead: ${l.id}`);
      }
      if (!g.beats || g.beats.length < 2 || g.beats.length > 6) {
        issues.push(`Invalid beat count (${g.beats?.length ?? 0}) on ${l.id} (expected 2–6)`);
      } else {
        const beatVerseKeys: string[] = [];
        g.beats.forEach((b, bi) => {
          if (!b.title?.trim()) issues.push(`Empty beat title: ${l.id} beat ${bi}`);
          const chs = getBook(b.bookCode);
          const vs = (chs[String(b.chapter)] || []).filter(
            (v) => v.v >= b.startVerse && v.v <= b.endVerse
          );
          if (vs.length === 0 || vs.length > 6) {
            issues.push(
              `Beat verse count out of range (${vs.length}) on ${l.id} beat ${bi} (${b.bookCode} ${b.chapter}:${b.startVerse}-${b.endVerse})`
            );
          }
          for (const v of vs) {
            beatVerseKeys.push(`${b.bookCode}.${b.chapter}.${v.v}`);
          }
          if (!b.callout && !b.quickCheck) {
            issues.push(`Beat missing callout/quickCheck: ${l.id} beat ${bi}`);
          }
          if (b.quickCheck) {
            if (
              b.quickCheck.options.length < 2 ||
              b.quickCheck.correctIndex < 0 ||
              b.quickCheck.correctIndex >= b.quickCheck.options.length
            ) {
              issues.push(`Invalid quickCheck on ${l.id} beat ${bi}`);
            }
          }
        });
        if (
          beatVerseKeys.length !== lessonVerseKeys.length ||
          beatVerseKeys.some((k, i) => k !== lessonVerseKeys[i])
        ) {
          issues.push(
            `Beat verse parity mismatch on ${l.id}: expected ${lessonVerseKeys.length} [${lessonVerseKeys[0]}..${lessonVerseKeys[lessonVerseKeys.length - 1]}], got ${beatVerseKeys.length}`
          );
        }
      }
      // Validate spotlightVerse
      const sv = g.spotlightVerse;
      const svKey = `${sv.bookCode}.${sv.chapter}.${sv.verse}`;
      if (!lessonVerseKeys.includes(svKey)) {
        issues.push(`Spotlight verse not in lesson passages: ${l.id} -> ${svKey}`);
      }
      if (!sv.whyItMatters?.trim()) {
        issues.push(`Empty spotlight whyItMatters: ${l.id}`);
      }
      // Validate inlineWords match lesson text or Strong's
      if (!g.inlineWords || g.inlineWords.length < 1) {
        issues.push(`Missing inlineWords on ${l.id}`);
      } else {
        const joinedText = lessonVerseTexts.join(" ");
        for (const iw of g.inlineWords) {
          const escaped = iw.match.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const re = new RegExp(`(?<![A-Za-z])${escaped}(?![A-Za-z])`, "i");
          const matchesText = iw.match.trim().length > 0 && re.test(joinedText);
          if (!matchesText) {
            issues.push(`inlineWord match not found in verses: ${l.id} -> "${iw.match}"`);
          }
          if (iw.strongs && !lex[iw.strongs]) {
            issues.push(`inlineWord Strongs missing in lexicon: ${l.id} -> ${iw.strongs}`);
          }
        }
      }
    }
  }
}

for (const g of GOAL_PATHS) {
  if (g.kind === "lessons") {
    for (const req of g.requiredIds) {
      if (!activeIds.has(req)) {
        issues.push(`Goal ${g.id} references missing/archived lesson: ${req}`);
      }
    }
  }
}

// Validate God Codex cards & 100% active lesson mapping
for (const card of GOD_CODEX_CARDS) {
  try {
    const chs = getBook(card.anchorRef.bookCode);
    const vs = (chs[String(card.anchorRef.chapter)] || []).filter(
      (v) => v.v === card.anchorRef.verse
    );
    if (vs.length === 0) {
      issues.push(`Codex card bad anchorRef: ${card.id} -> ${card.anchorRef.label}`);
    }
  } catch {
    issues.push(`Codex card missing book: ${card.id} -> ${card.anchorRef.bookCode}`);
  }
}
for (const l of LESSONS) {
  if (getLessonCodexCardIds(l).length === 0) {
    issues.push(`Active lesson unmapped to any God Codex card: ${l.id}`);
  }
  if (!getLessonLiveItOut(l).trim()) {
    issues.push(`Active lesson missing liveItOut step: ${l.id}`);
  }
}

// Validate Word Study topic tags (all 282 active lessons)
const validWsTopics = new Set(WORD_STUDY_TOPICS.map((t) => t.id));
for (const l of getLessonsByTrack("word-study")) {
  const tags = WORD_STUDY_TOPIC_MAP[l.id];
  if (!tags || tags.length === 0) {
    issues.push(`Word Study lesson missing topic tags: ${l.id}`);
  } else {
    for (const t of tags) {
      if (!validWsTopics.has(t)) {
        issues.push(`Word Study lesson ${l.id} has invalid topic tag: ${t}`);
      }
    }
  }
}

// Validate Morning Spark devotionals (60)
const activeSlugs = new Set(LESSONS.map((l) => l.slug));
for (const d of MORNING_DEVOTIONALS) {
  try {
    const chs = getBook(d.anchorRef.bookCode);
    const vs = (chs[String(d.anchorRef.chapter)] || []).filter(
      (v) => v.v >= d.anchorRef.startVerse && v.v <= d.anchorRef.endVerse
    );
    if (vs.length === 0) {
      issues.push(`Devotional bad anchorRef: ${d.id} -> ${d.anchorRef.label}`);
    }
  } catch {
    issues.push(`Devotional missing book: ${d.id} -> ${d.anchorRef.bookCode}`);
  }
  if (!activeSlugs.has(d.relatedLessonSlug)) {
    issues.push(`Devotional bad relatedLessonSlug: ${d.id} -> ${d.relatedLessonSlug}`);
  }
  if (!getCodexCardById(d.godAttributeId)) {
    issues.push(`Devotional bad godAttributeId: ${d.id} -> ${d.godAttributeId}`);
  }
}

// Validate Mood Refuge items (10 moods, 30 cards)
for (const mood of MOOD_REFUGE_ITEMS) {
  for (const c of mood.cards) {
    try {
      const chs = getBook(c.anchorRef.bookCode);
      const vs = (chs[String(c.anchorRef.chapter)] || []).filter(
        (v) => v.v >= c.anchorRef.startVerse && v.v <= c.anchorRef.endVerse
      );
      if (vs.length === 0) {
        issues.push(`Mood card bad anchorRef: ${c.id} -> ${c.anchorRef.label}`);
      }
    } catch {
      issues.push(`Mood card missing book: ${c.id} -> ${c.anchorRef.bookCode}`);
    }
    if (!activeSlugs.has(c.relatedLessonSlug)) {
      issues.push(`Mood card bad relatedLessonSlug: ${c.id} -> ${c.relatedLessonSlug}`);
    }
    if (!getCodexCardById(c.godAttributeId)) {
      issues.push(`Mood card bad godAttributeId: ${c.id} -> ${c.godAttributeId}`);
    }
  }
}
console.log(
  `Student packs verified: ${GOD_CODEX_CARDS.length} Codex cards, ${MORNING_DEVOTIONALS.length} devotionals, ${MOOD_REFUGE_ITEMS.length} moods (${MOOD_REFUGE_ITEMS.reduce((a, m) => a + m.cards.length, 0)} cards), ${getLessonsByTrack("word-study").length} tagged Word Studies.`
);

console.log("Issues found:", issues.length);
if (issues.length > 0) {
  console.log(issues.join("\n"));
  process.exit(1);
}
