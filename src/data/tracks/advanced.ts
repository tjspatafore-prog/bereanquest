import type { Lesson } from "./types";
import { ADVANCED_GENESIS_OPEN } from "./advanced-genesis-open";
import { ADVANCED_PART_1 } from "./advanced-part1";
import { ADVANCED_PART_2 } from "./advanced-part2";
import { ADVANCED_PART_3 } from "./advanced-part3";
import { ADVANCED_PART_4 } from "./advanced-part4";
import { ADVANCED_PART_5 } from "./advanced-part5";
import { ADVANCED_PART_6 } from "./advanced-part6";
import { ADVANCED_PART_7 } from "./advanced-part7";
import { ADVANCED_PART_8 } from "./advanced-part8";
import { ADVANCED_PART_9 } from "./advanced-part9";
import { ADVANCED_PART_10 } from "./advanced-part10";
import { ADVANCED_PART_11 } from "./advanced-part11";
import { ADVANCED_EXPANSION } from "./advanced-expansion";
import { ADVANCED_GUIDES } from "./advanced-guides";

export const ADVANCED_LESSONS: Lesson[] = [
  ...ADVANCED_GENESIS_OPEN,
  ...ADVANCED_PART_1,
  ...ADVANCED_PART_2,
  ...ADVANCED_PART_3,
  ...ADVANCED_PART_4,
  ...ADVANCED_PART_5,
  ...ADVANCED_PART_6,
  ...ADVANCED_PART_7,
  ...ADVANCED_PART_8,
  ...ADVANCED_PART_9,
  ...ADVANCED_PART_10,
  ...ADVANCED_PART_11,
  ...ADVANCED_EXPANSION,
].map((lesson) => {
  const guide = ADVANCED_GUIDES[lesson.id];
  if (!guide) return lesson;
  const q1 = lesson.quiz[0] ? { ...lesson.quiz[0], kind: "typology" as const } : undefined;
  const q2 = { ...guide.hermeneuticsQuestion, kind: "hermeneutics" as const };
  return {
    ...lesson,
    advancedGuide: guide,
    quiz: q1 ? [q1, q2] : [q2],
  };
});
