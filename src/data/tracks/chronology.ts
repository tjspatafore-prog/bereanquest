import type { Lesson } from "./types";
import { SCHOLAR_DUPLICATE_ARCHIVE_REASONS } from "./scholar-curation";

export interface ChronologicalPosition {
  eraIndex: number;
  eraLabel: string;
  subRank: number;
  chapter: number;
  startVerse: number;
  endVerse: number;
}

export const ERA_LABELS: Record<number, string> = {
  1: "Era 1: Creation & Primeval History (Genesis 1–11)",
  2: "Era 2: The Patriarchs & Job (Genesis 12–50; Job)",
  3: "Era 3: Exodus, Sinai & Wilderness (Exodus–Deuteronomy)",
  4: "Era 4: Conquest, Judges & Ruth (Joshua–Ruth)",
  5: "Era 5: United Kingdom & Wisdom (Samuel, Psalms–Song)",
  6: "Era 6: Divided Kingdom & Pre-Exilic Prophets (Kings, Jonah–Habakkuk)",
  7: "Era 7: Fall of Jerusalem & Babylonian Exile (Jeremiah–Daniel)",
  8: "Era 8: Return from Exile & Persian Era (Ezra–Malachi)",
  9: "Era 9: The Gospels — Life, Cross & Resurrection of Jesus",
  10: "Era 10: Acts & the Early Apostolic Church (Acts, James–Romans)",
  11: "Era 11: Prison, Pastoral & General Epistles (Ephesians–Jude)",
  12: "Era 12: Revelation & New Creation (Revelation 1–22)",
  13: "Era 13: Cross-Canonical Synthesis & Graduation Capstones",
};

const SYNTHESIS_CAPSTONE_RE =
  /^(adv-w6-herm-|adv-w6-canon-|adv-canonical-capstone|adv-w6-capstone-300|sch-w7-cap-|sch-w7-grand-capstone-500)/;

const FINAL_CAPSTONE_IDS = new Set([
  "adv-w6-capstone-300",
  "sch-w7-grand-capstone-500",
]);

/**
 * Older Scholar Genesis 1–3 lessons superseded by the slow-paced, profound
 * Chronological Scholar Genesis 1–11 series (moved to /archive — full XP preserved!).
 */
const SUPERSEDED_ARCHIVE_REASONS: Record<string, string> = {
  "sch-gen-1-bara":
    "Superseded by the expanded Chronological Scholar Genesis 1–11 opening series (Aleph-Tav, Tōhû wā-Ḇōhû & Creation Days) — still awards full XP!",
  "sch-gen-1-tselem":
    "Superseded by Scholar Genesis 1:14–31 (Mōʿăḏîm & Ṣelem Image-Bearers) — still awards full XP!",
  "sch-w7-gen-1-moadim":
    "Superseded by Scholar Genesis 1:14–31 (Mōʿăḏîm & Ṣelem Image-Bearers) — still awards full XP!",
  "sch-w7-gen-2-shabat":
    "Superseded by Scholar Genesis 2:1–25 (Day 7 Šāḇaṯ & Eden's Sanctuary) — still awards full XP!",
  "sch-gen-2-ezer":
    "Superseded by Scholar Genesis 2:1–25 (Day 7 Šāḇaṯ, Priestly ʿĀḇaḏ/Šāmar & ʿĒzer) — still awards full XP!",
  "sch-w7-gen-3-ayyekkah":
    "Superseded by Scholar Genesis 3:1–15 (Serpent, Fall & First Gospel) — still awards full XP!",
  "sch-gen-3-protoevangelium":
    "Superseded by Scholar Genesis 3:1–15 (Serpent, Fall & Singular Seed) — still awards full XP!",
  "sch-psa-103-yetser":
    "Merged duplicate Psalm 103 study (kept Rāḥam & Yēṣer active in Scholar track) — still awards full XP!",
  "sch-w7-ecc-1-hebel":
    "Merged duplicate Ecclesiastes 1 Heḇel study (kept primary Heḇel lesson active) — still awards full XP!",
  "sch-w7-1ki-19-whisper":
    "Merged duplicate 1 Kings 19 Qôl Dǝmāmāh Daqqāh study (kept primary lesson active) — still awards full XP!",
  "sch-w7-jhn-3-anothen":
    "Merged duplicate John 3 Anōthen & Pneuma study (kept primary lesson active) — still awards full XP!",
  "sch-w7-act-17-bereans":
    "Merged duplicate Acts 17 Berean study (kept Eugenesteroi & Anakrinō active) — still awards full XP!",
  "sch-w7-eph-2-poiema":
    "Merged duplicate Ephesians 2 Poiēma study (kept Chariti & Poiēma active) — still awards full XP!",
  ...SCHOLAR_DUPLICATE_ARCHIVE_REASONS,
};

/**
 * Explicit tie-breaker order for our slow-paced Scholar Genesis 1–11 deep series
 * so Genesis 6:14 (Kōper pitch + Gen 7–8 Ararat) follows Genesis 6:9–22 (Tēḇāh Ark).
 */
const GENESIS_DEEP_ORDER: Record<string, number> = {
  "sch-deep-gen-1-aleph-tav": 101,
  "sch-deep-gen-1-tohu-bohu": 102,
  "sch-deep-gen-1-days-1-3": 103,
  "sch-deep-gen-1-days-4-6": 104,
  "sch-deep-gen-2-sanctuary": 105,
  "sch-gen-2-nephesh": 106,
  "sch-deep-gen-3-fall": 107,
  "sch-deep-gen-3-curse-blood": 108,
  "sch-gen-4-robets": 109,
  "sch-deep-gen-5-ten-names": 110,
  "sch-w6-gen-6-yetser": 111,
  "sch-deep-gen-6-tebah-ark": 112,
  "sch-deep-gen-6-koper-kippur": 113,
  "sch-w7-gen-9-qeshet": 114,
  "sch-w6-gen-11-balal": 115,
};

function getGospelStageRank(bookCode: string, chapter: number, startVerse: number): number {
  const gospelOrder: Record<string, number> = { MAT: 1, MRK: 2, LUK: 3, JHN: 4 };
  const g = gospelOrder[bookCode] ?? 5;

  // Stage 1: Eternity Prologue, Birth & Infancy
  if (bookCode === "JHN" && chapter === 1 && startVerse <= 18) return 10;
  if ((bookCode === "MAT" || bookCode === "LUK") && chapter <= 2) return 10 + g;

  // Stage 2: Baptism, Temptation & Early Ministry
  if (
    (bookCode === "MAT" && chapter <= 4) ||
    (bookCode === "MRK" && chapter === 1) ||
    (bookCode === "LUK" && chapter <= 4) ||
    (bookCode === "JHN" && chapter <= 4)
  ) {
    return 20 + g;
  }

  // Stage 3: Galilean Ministry, Sermon on the Mount, Parables & Miracles
  if (
    (bookCode === "MAT" && chapter <= 18) ||
    (bookCode === "MRK" && chapter <= 9) ||
    (bookCode === "LUK" && chapter <= 13) ||
    (bookCode === "JHN" && chapter <= 10)
  ) {
    return 30 + g;
  }

  // Stage 4: Road to Jerusalem & Later Judean Ministry
  if (
    (bookCode === "MAT" && chapter <= 20) ||
    (bookCode === "MRK" && chapter === 10) ||
    (bookCode === "LUK" && chapter <= 19) ||
    (bookCode === "JHN" && chapter <= 12)
  ) {
    return 40 + g;
  }

  // Stage 5A: Passion Week Entry, Olivet Discourse & Upper Room
  if (
    (bookCode === "MAT" && chapter <= 25) ||
    (bookCode === "MRK" && chapter <= 13) ||
    (bookCode === "LUK" && chapter <= 21) ||
    (bookCode === "JHN" && chapter <= 17)
  ) {
    return 50 + g;
  }

  // Stage 5B: Gethsemane, Trials & Crucifixion
  if (
    (bookCode === "MAT" && chapter <= 27) ||
    (bookCode === "MRK" && chapter <= 15) ||
    (bookCode === "LUK" && chapter <= 23) ||
    (bookCode === "JHN" && chapter <= 19)
  ) {
    return 60 + g;
  }

  // Stage 5C: Resurrection, Emmaus, Appearances & Great Commission
  return 70 + g;
}

const INTERTESTAMENTAL_BRIDGE_ORDER: Record<string, number> = {
  "int-e8-between-empires": 91,
  "int-e8-between-fullness": 92,
  "adv-e8-between-apocalyptic": 91,
  "adv-e8-between-second-temple": 92,
};

export function getChronologicalPosition(lesson: Lesson): ChronologicalPosition {
  if (SYNTHESIS_CAPSTONE_RE.test(lesson.id)) {
    const isFinal = FINAL_CAPSTONE_IDS.has(lesson.id);
    return {
      eraIndex: 13,
      eraLabel: ERA_LABELS[13],
      subRank: isFinal ? 9999 : lesson.order,
      chapter: 0,
      startVerse: 0,
      endVerse: 0,
    };
  }

  const bridgeRank = INTERTESTAMENTAL_BRIDGE_ORDER[lesson.id];
  if (bridgeRank !== undefined) {
    return {
      eraIndex: 8,
      eraLabel: ERA_LABELS[8],
      subRank: bridgeRank,
      chapter: 0,
      startVerse: 0,
      endVerse: 0,
    };
  }

  const p = lesson.passages[0];
  const book = p?.bookCode ?? "GEN";
  const chapter = p?.chapter ?? 1;
  const startVerse = p?.startVerse ?? 1;
  const endVerse = p?.endVerse ?? startVerse;

  // Era 1: Genesis 1–11
  if (book === "GEN" && chapter <= 11) {
    const customRank = GENESIS_DEEP_ORDER[lesson.id];
    return {
      eraIndex: 1,
      eraLabel: ERA_LABELS[1],
      subRank: customRank ?? 200,
      chapter: customRank ? 0 : chapter,
      startVerse: customRank ? 0 : startVerse,
      endVerse: customRank ? 0 : endVerse,
    };
  }

  // Era 2: Patriarchs & Job (Gen 12–50, Job)
  if (book === "GEN") {
    return { eraIndex: 2, eraLabel: ERA_LABELS[2], subRank: 1, chapter, startVerse, endVerse };
  }
  if (book === "JOB") {
    return { eraIndex: 2, eraLabel: ERA_LABELS[2], subRank: 2, chapter, startVerse, endVerse };
  }

  // Era 3: Exodus, Sinai & Wilderness (+ Psalm 90, Prayer of Moses!)
  if (book === "EXO") return { eraIndex: 3, eraLabel: ERA_LABELS[3], subRank: 1, chapter, startVerse, endVerse };
  if (book === "LEV") return { eraIndex: 3, eraLabel: ERA_LABELS[3], subRank: 2, chapter, startVerse, endVerse };
  if (book === "NUM") return { eraIndex: 3, eraLabel: ERA_LABELS[3], subRank: 3, chapter, startVerse, endVerse };
  if (book === "PSA" && chapter === 90) {
    return { eraIndex: 3, eraLabel: ERA_LABELS[3], subRank: 4, chapter, startVerse, endVerse };
  }
  if (book === "DEU") return { eraIndex: 3, eraLabel: ERA_LABELS[3], subRank: 5, chapter, startVerse, endVerse };

  // Era 4: Conquest, Judges & Ruth
  if (book === "JOS") return { eraIndex: 4, eraLabel: ERA_LABELS[4], subRank: 1, chapter, startVerse, endVerse };
  if (book === "JDG") return { eraIndex: 4, eraLabel: ERA_LABELS[4], subRank: 2, chapter, startVerse, endVerse };
  if (book === "RUT") return { eraIndex: 4, eraLabel: ERA_LABELS[4], subRank: 3, chapter, startVerse, endVerse };

  // Era 5: United Kingdom & Wisdom
  if (book === "1SA") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 1, chapter, startVerse, endVerse };
  if (book === "2SA") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 2, chapter, startVerse, endVerse };
  if (book === "1CH") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 3, chapter, startVerse, endVerse };
  if (book === "PSA" && chapter !== 137) {
    return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 4, chapter, startVerse, endVerse };
  }
  if (book === "PRO") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 5, chapter, startVerse, endVerse };
  if (book === "ECC") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 6, chapter, startVerse, endVerse };
  if (book === "SNG") return { eraIndex: 5, eraLabel: ERA_LABELS[5], subRank: 7, chapter, startVerse, endVerse };

  // Era 6: Divided Kingdom & Pre-Exilic Prophets
  const era6Map: Record<string, number> = {
    "1KI": 1,
    "2KI": 2,
    "2CH": 3,
    OBA: 4,
    JOL: 5,
    JON: 6,
    AMO: 7,
    HOS: 8,
    ISA: 9,
    MIC: 10,
    NAM: 11,
    ZEP: 12,
    HAB: 13,
  };
  if (era6Map[book]) {
    return { eraIndex: 6, eraLabel: ERA_LABELS[6], subRank: era6Map[book], chapter, startVerse, endVerse };
  }

  // Era 7: Fall of Jerusalem & Babylonian Exile
  if (book === "JER") return { eraIndex: 7, eraLabel: ERA_LABELS[7], subRank: 1, chapter, startVerse, endVerse };
  if (book === "LAM") return { eraIndex: 7, eraLabel: ERA_LABELS[7], subRank: 2, chapter, startVerse, endVerse };
  if (book === "PSA" && chapter === 137) {
    return { eraIndex: 7, eraLabel: ERA_LABELS[7], subRank: 3, chapter, startVerse, endVerse };
  }
  if (book === "EZK") return { eraIndex: 7, eraLabel: ERA_LABELS[7], subRank: 4, chapter, startVerse, endVerse };
  if (book === "DAN") return { eraIndex: 7, eraLabel: ERA_LABELS[7], subRank: 5, chapter, startVerse, endVerse };

  // Era 8: Return from Exile & Persian Era
  const era8Map: Record<string, number> = {
    EZR: 1,
    HAG: 2,
    ZEC: 3,
    EST: 4,
    NEH: 5,
    MAL: 6,
  };
  if (era8Map[book]) {
    return { eraIndex: 8, eraLabel: ERA_LABELS[8], subRank: era8Map[book], chapter, startVerse, endVerse };
  }

  // Era 9: The Gospels (Harmonized Life of Christ)
  if (book === "MAT" || book === "MRK" || book === "LUK" || book === "JHN") {
    return {
      eraIndex: 9,
      eraLabel: ERA_LABELS[9],
      subRank: getGospelStageRank(book, chapter, startVerse),
      chapter,
      startVerse,
      endVerse,
    };
  }

  // Era 10: Acts & Early Apostolic Letters (historical writing order)
  const era10Map: Record<string, number> = {
    ACT: 1,
    JAS: 2,
    GAL: 3,
    "1TH": 4,
    "2TH": 5,
    "1CO": 6,
    "2CO": 7,
    ROM: 8,
  };
  if (era10Map[book]) {
    return { eraIndex: 10, eraLabel: ERA_LABELS[10], subRank: era10Map[book], chapter, startVerse, endVerse };
  }

  // Era 11: Prison, Pastoral & General Epistles
  const era11Map: Record<string, number> = {
    EPH: 1,
    PHP: 2,
    COL: 3,
    PHM: 4,
    "1TI": 5,
    TIT: 6,
    "2TI": 7,
    HEB: 8,
    "1PE": 9,
    "2PE": 10,
    "1JN": 11,
    "2JN": 12,
    "3JN": 13,
    JUD: 14,
  };
  if (era11Map[book]) {
    return { eraIndex: 11, eraLabel: ERA_LABELS[11], subRank: era11Map[book], chapter, startVerse, endVerse };
  }

  // Era 12: Revelation & New Creation
  return { eraIndex: 12, eraLabel: ERA_LABELS[12], subRank: 1, chapter, startVerse, endVerse };
}

function fnv1aHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const FIXED_OPTION_RE =
  /\b(all of the above|none of the above|both a and b|both b and c|a and b|a, b, and c)\b/i;

/**
 * Deterministically permutes quiz option positions so A/B/C/D answer keys
 * sit evenly around ~25% each across every track while skipping meta-options
 * like "All of the above" or "Both A and B".
 */
export function rebalanceLessonQuizzes(lesson: Lesson): Lesson {
  if (!lesson.quiz || lesson.quiz.length === 0) return lesson;
  let changed = false;
  const newQuiz = lesson.quiz.map((q, qi) => {
    const n = q.options.length;
    if (n < 2) return q;
    if (q.options.some((opt) => FIXED_OPTION_RE.test(opt))) return q;
    const targetIdx = fnv1aHash(`${lesson.id}:${qi}`) % n;
    if (targetIdx === q.correctIndex) return q;

    const options = [...q.options];
    const tmp = options[targetIdx];
    options[targetIdx] = options[q.correctIndex];
    options[q.correctIndex] = tmp;
    changed = true;
    return {
      ...q,
      options,
      correctIndex: targetIdx,
    };
  });
  return changed ? { ...lesson, quiz: newQuiz } : lesson;
}

function compareChronological(a: Lesson, b: Lesson): number {
  const pa = getChronologicalPosition(a);
  const pb = getChronologicalPosition(b);
  if (pa.eraIndex !== pb.eraIndex) return pa.eraIndex - pb.eraIndex;
  if (pa.subRank !== pb.subRank) return pa.subRank - pb.subRank;
  if (pa.chapter !== pb.chapter) return pa.chapter - pb.chapter;
  if (pa.startVerse !== pb.startVerse) return pa.startVerse - pb.startVerse;
  if (pa.endVerse !== pb.endVerse) return pa.endVerse - pb.endVerse;
  return a.order - b.order;
}

export function organizeTrackCurriculum(
  rawLessons: Lesson[],
  protectedGoalIds: Set<string>
): { active: Lesson[]; archived: Lesson[] } {
  const activeCandidates: Lesson[] = [];
  const archived: Lesson[] = [];

  // 1) Separate explicitly superseded lessons into archive first
  for (const lesson of rawLessons) {
    const reason = SUPERSEDED_ARCHIVE_REASONS[lesson.id];
    if (reason && !protectedGoalIds.has(lesson.id)) {
      archived.push({
        ...lesson,
        archived: true,
        archiveReason: reason,
      });
    } else {
      activeCandidates.push(lesson);
    }
  }

  // 2) Sort remaining candidates chronologically
  activeCandidates.sort(compareChronological);

  // 3) Deduplicate exact same primary passage in Advanced & Scholar,
  //    keeping protectedGoalIds / deep-opening / Era 13 synthesis lessons active
  //    and placing alternate-angle twins in /archive with full XP!
  const seenPassage = new Map<string, Lesson>();
  const active: Lesson[] = [];

  for (const lesson of activeCandidates) {
    const isSynthesis = SYNTHESIS_CAPSTONE_RE.test(lesson.id);
    const isDedupeTrack =
      (lesson.track === "advanced" ||
        lesson.track === "scholar" ||
        lesson.track === "word-study") &&
      !isSynthesis;
    const isProtected =
      protectedGoalIds.has(lesson.id) || lesson.id.startsWith("sch-deep-");

    const p = lesson.passages[0];
    const passageKey = p
      ? `${lesson.track}:${p.bookCode}.${p.chapter}:${p.startVerse}-${p.endVerse}`
      : lesson.id;

    if (isDedupeTrack && seenPassage.has(passageKey)) {
      const prev = seenPassage.get(passageKey)!;
      const prevProtected =
        protectedGoalIds.has(prev.id) || prev.id.startsWith("sch-deep-");

      if (isProtected && !prevProtected) {
        const idx = active.findIndex((x) => x.id === prev.id);
        if (idx >= 0) {
          active[idx] = lesson;
        }
        seenPassage.set(passageKey, lesson);
        archived.push({
          ...prev,
          archived: true,
          archiveReason:
            "Alternate study angle archived during chronological reorganization — still awards full XP!",
        });
      } else if (!isProtected) {
        archived.push({
          ...lesson,
          archived: true,
          archiveReason:
            "Alternate study angle archived during chronological reorganization — still awards full XP!",
        });
      } else {
        active.push(lesson);
      }
    } else {
      if (isDedupeTrack) {
        seenPassage.set(passageKey, lesson);
      }
      active.push(lesson);
    }
  }

  // 4) Re-sort to guarantee strict chronological monotonicity, assign Era units & order 1..N,
  //    and deterministically rebalance quiz answer keys across A/B/C/D (~25% each)
  active.sort(compareChronological);
  const finalizedActive = active.map((lesson, idx) => {
    const pos = getChronologicalPosition(lesson);
    return rebalanceLessonQuizzes({
      ...lesson,
      order: idx + 1,
      unit: pos.eraLabel,
      archived: false,
    });
  });

  archived.sort(compareChronological);
  const finalizedArchived = archived.map((lesson, idx) => {
    const pos = getChronologicalPosition(lesson);
    return rebalanceLessonQuizzes({
      ...lesson,
      order: idx + 1,
      unit: pos.eraLabel,
      archived: true,
    });
  });

  return { active: finalizedActive, archived: finalizedArchived };
}
