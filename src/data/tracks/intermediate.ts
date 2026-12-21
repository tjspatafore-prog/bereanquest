import type { Lesson } from "./types";
import { INTERMEDIATE_PART_1 } from "./intermediate-part1";
import { INTERMEDIATE_PART_2 } from "./intermediate-part2";
import { INTERMEDIATE_PART_3 } from "./intermediate-part3";

export const INTERMEDIATE_LESSONS: Lesson[] = [
  ...INTERMEDIATE_PART_1,
  ...INTERMEDIATE_PART_2,
  ...INTERMEDIATE_PART_3,
];
