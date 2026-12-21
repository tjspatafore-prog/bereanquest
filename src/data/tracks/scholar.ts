import type { Lesson } from "./types";
import { SCHOLAR_PART_1 } from "./scholar-part1";
import { SCHOLAR_PART_2 } from "./scholar-part2";

export const SCHOLAR_LESSONS: Lesson[] = [
  ...SCHOLAR_PART_1,
  ...SCHOLAR_PART_2,
];
