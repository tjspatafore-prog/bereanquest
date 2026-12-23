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

const lex = JSON.parse(fs.readFileSync("data/bsb/lexicon.json", "utf8")) as Record<string, unknown>;
const bookCache = new Map<string, Record<string, { v: number; t: string }[]>>();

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
for (const track of ["beginner", "intermediate", "advanced", "scholar"] as TrackId[]) {
  const ls = getLessonsByTrack(track);
  let prevEra = 0;
  const dist = [0, 0, 0, 0];
  let totalQ = 0;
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
    }
  }
  const pcts = dist.map((c) => ((c / Math.max(totalQ, 1)) * 100).toFixed(1) + "%");
  console.log(`Quiz key distribution [${track}]:`, dist, `(${pcts.join(", ")})`);
  dist.forEach((c, idx) => {
    const share = c / Math.max(totalQ, 1);
    if (totalQ >= 40 && (share < 0.18 || share > 0.32)) {
      issues.push(
        `Skewed quiz key ${["A", "B", "C", "D"][idx]} in ${track}: ${(share * 100).toFixed(1)}% (${c}/${totalQ})`
      );
    }
  });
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
  }
  for (const s of l.featuredStrongs) {
    if (!lex[s]) {
      issues.push(`Missing Strongs in lexicon: ${l.id} -> ${s}`);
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

console.log("Issues found:", issues.length);
if (issues.length > 0) {
  console.log(issues.join("\n"));
  process.exit(1);
}
