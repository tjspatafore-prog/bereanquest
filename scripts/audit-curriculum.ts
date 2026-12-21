import fs from "node:fs";
import { LESSONS, getLessonsByTrack } from "../src/data/tracks";
import { LEVELS, BADGES } from "../src/lib/gamification";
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

console.log("Track counts:", counts, "Total:", LESSONS.length);
console.log("Levels:", LEVELS.length, "Lv2:", LEVELS[1].minXp, "Lv100:", LEVELS[99].minXp);
console.log("Badges:", BADGES.length);

const ids = new Set<string>();
const slugs = new Set<string>();
const issues: string[] = [];

for (let i = 1; i < LEVELS.length; i++) {
  if (LEVELS[i].minXp <= LEVELS[i - 1].minXp) {
    issues.push(`Non-monotonic level ${i}`);
  }
}

for (const l of LESSONS) {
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
      issues.push(`Empty passage: ${l.id} -> ${p.bookCode} ${p.chapter}:${p.startVerse}-${p.endVerse}`);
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
      if (!ids.has(req)) {
        issues.push(`Goal ${g.id} references missing lesson: ${req}`);
      }
    }
  }
}

console.log("Issues found:", issues.length);
if (issues.length > 0) {
  console.log(issues.join("\n"));
  process.exit(1);
}
