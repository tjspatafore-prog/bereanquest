import type { Lesson } from "./types";
import { ADVANCED_PART_1 } from "./advanced-part1";
import { ADVANCED_PART_2 } from "./advanced-part2";
import { ADVANCED_PART_3 } from "./advanced-part3";
import { ADVANCED_PART_4 } from "./advanced-part4";

export const ADVANCED_LESSONS: Lesson[] = [
  ...ADVANCED_PART_1,
  ...ADVANCED_PART_2,
  ...ADVANCED_PART_3,
  ...ADVANCED_PART_4,
];
