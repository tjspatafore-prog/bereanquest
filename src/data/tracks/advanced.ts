import type { Lesson } from "./types";
import { ADVANCED_PART_1 } from "./advanced-part1";
import { ADVANCED_PART_2 } from "./advanced-part2";

export const ADVANCED_LESSONS: Lesson[] = [
  ...ADVANCED_PART_1,
  ...ADVANCED_PART_2,
];
