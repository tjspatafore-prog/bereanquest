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
import { MASTER_SCHOLAR_IDS, SCHOLAR_DUPLICATE_ARCHIVE_REASONS } from "./scholar-curation";
import { applyScholarDeepUpgrade } from "./scholar-deep";

const LEGACY_SCHOLAR_ARCHIVE_IDS = new Set([
  "sch-gen-1-bara",
  "sch-gen-1-tselem",
  "sch-w7-gen-1-moadim",
  "sch-w7-gen-2-shabat",
  "sch-gen-2-ezer",
  "sch-w7-gen-3-ayyekkah",
  "sch-gen-3-protoevangelium",
  "sch-psa-103-yetser",
  "sch-w7-ecc-1-hebel",
  "sch-w7-1ki-19-whisper",
  "sch-w7-jhn-3-anothen",
  "sch-w7-act-17-bereans",
  "sch-w7-eph-2-poiema",
  ...Object.keys(SCHOLAR_DUPLICATE_ARCHIVE_REASONS),
]);

const ALL_ORIGINAL_LANG_LESSONS: Lesson[] = [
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
]
  .map((lesson) => ({
    ...lesson,
    scholarGuide: SCHOLAR_GUIDES[lesson.id] ?? lesson.scholarGuide,
  }))
  .map(applyScholarDeepUpgrade);

export const SCHOLAR_LESSONS: Lesson[] = ALL_ORIGINAL_LANG_LESSONS.filter(
  (lesson) => MASTER_SCHOLAR_IDS.has(lesson.id) || LEGACY_SCHOLAR_ARCHIVE_IDS.has(lesson.id)
);

export const WORD_STUDY_LESSONS: Lesson[] = ALL_ORIGINAL_LANG_LESSONS.filter(
  (lesson) => !MASTER_SCHOLAR_IDS.has(lesson.id) && !LEGACY_SCHOLAR_ARCHIVE_IDS.has(lesson.id)
).map((lesson) => ({
  ...lesson,
  track: "word-study",
}));
