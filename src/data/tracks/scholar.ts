import type { Lesson } from "./types";
import { SCHOLAR_GENESIS_DEEP } from "./scholar-genesis-deep";
import { SCHOLAR_PART_1 } from "./scholar-part1";
import { SCHOLAR_PART_2 } from "./scholar-part2";
import { SCHOLAR_PART_3 } from "./scholar-part3";
import { SCHOLAR_PART_4 } from "./scholar-part4";
import { SCHOLAR_PART_5 } from "./scholar-part5";
import { SCHOLAR_PART_6 } from "./scholar-part6";
import { SCHOLAR_PART_7 } from "./scholar-part7";
import { SCHOLAR_PART_8 } from "./scholar-part8";
import { SCHOLAR_PART_9 } from "./scholar-part9";
import { SCHOLAR_PART_10 } from "./scholar-part10";
import { SCHOLAR_PART_11 } from "./scholar-part11";
import { SCHOLAR_PART_12 } from "./scholar-part12";
import { SCHOLAR_PART_13 } from "./scholar-part13";
import { SCHOLAR_PART_14 } from "./scholar-part14";
import { SCHOLAR_PART_15 } from "./scholar-part15";
import { SCHOLAR_PART_16 } from "./scholar-part16";
import { SCHOLAR_PART_17 } from "./scholar-part17";
import { SCHOLAR_PART_18 } from "./scholar-part18";
import { SCHOLAR_PART_19 } from "./scholar-part19";
import { SCHOLAR_PART_20 } from "./scholar-part20";
import { SCHOLAR_PART_21 } from "./scholar-part21";
import { SCHOLAR_PART_22 } from "./scholar-part22";
import { SCHOLAR_GUIDES } from "./scholar-guides";

export const SCHOLAR_LESSONS: Lesson[] = [
  ...SCHOLAR_GENESIS_DEEP,
  ...SCHOLAR_PART_1,
  ...SCHOLAR_PART_2,
  ...SCHOLAR_PART_3,
  ...SCHOLAR_PART_4,
  ...SCHOLAR_PART_5,
  ...SCHOLAR_PART_6,
  ...SCHOLAR_PART_7,
  ...SCHOLAR_PART_8,
  ...SCHOLAR_PART_9,
  ...SCHOLAR_PART_10,
  ...SCHOLAR_PART_11,
  ...SCHOLAR_PART_12,
  ...SCHOLAR_PART_13,
  ...SCHOLAR_PART_14,
  ...SCHOLAR_PART_15,
  ...SCHOLAR_PART_16,
  ...SCHOLAR_PART_17,
  ...SCHOLAR_PART_18,
  ...SCHOLAR_PART_19,
  ...SCHOLAR_PART_20,
  ...SCHOLAR_PART_21,
  ...SCHOLAR_PART_22,
].map((lesson) => ({
  ...lesson,
  scholarGuide: SCHOLAR_GUIDES[lesson.id] ?? lesson.scholarGuide,
}));
