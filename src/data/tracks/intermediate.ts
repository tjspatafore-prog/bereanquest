import type { Lesson } from "./types";
import { INTERMEDIATE_GENESIS_OPEN } from "./intermediate-genesis-open";
import { INTERMEDIATE_PART_1 } from "./intermediate-part1";
import { INTERMEDIATE_PART_2 } from "./intermediate-part2";
import { INTERMEDIATE_PART_3 } from "./intermediate-part3";
import { INTERMEDIATE_PART_4 } from "./intermediate-part4";
import { INTERMEDIATE_PART_5 } from "./intermediate-part5";
import { INTERMEDIATE_PART_6 } from "./intermediate-part6";
import { INTERMEDIATE_EXPANSION } from "./intermediate-expansion";

export const INTERMEDIATE_LESSONS: Lesson[] = [
  ...INTERMEDIATE_GENESIS_OPEN,
  ...INTERMEDIATE_PART_1,
  ...INTERMEDIATE_PART_2,
  ...INTERMEDIATE_PART_3,
  ...INTERMEDIATE_PART_4,
  ...INTERMEDIATE_PART_5,
  ...INTERMEDIATE_PART_6,
  ...INTERMEDIATE_EXPANSION,
];
