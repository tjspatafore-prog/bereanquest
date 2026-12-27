import type { Lesson } from "./types";
import { BEGINNER_PART_1 } from "./beginner-part1";
import { BEGINNER_PART_2 } from "./beginner-part2";
import { BEGINNER_EXPANSION } from "./beginner-expansion";
import { BEGINNER_GUIDES } from "./beginner-guides";

export const BEGINNER_LESSONS: Lesson[] = [
  ...BEGINNER_PART_1,
  ...BEGINNER_PART_2,
  ...BEGINNER_EXPANSION,
].map((lesson) => ({
  ...lesson,
  beginnerGuide: BEGINNER_GUIDES[lesson.id] ?? lesson.beginnerGuide,
}));
