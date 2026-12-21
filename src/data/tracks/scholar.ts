import type { Lesson } from "./types";
import { SCHOLAR_PART_1 } from "./scholar-part1";
import { SCHOLAR_PART_2 } from "./scholar-part2";
import { SCHOLAR_PART_3 } from "./scholar-part3";
import { SCHOLAR_PART_4 } from "./scholar-part4";
import { SCHOLAR_PART_5 } from "./scholar-part5";
import { SCHOLAR_PART_6 } from "./scholar-part6";

export const SCHOLAR_LESSONS: Lesson[] = [
  ...SCHOLAR_PART_1,
  ...SCHOLAR_PART_2,
  ...SCHOLAR_PART_3,
  ...SCHOLAR_PART_4,
  ...SCHOLAR_PART_5,
  ...SCHOLAR_PART_6,
];
