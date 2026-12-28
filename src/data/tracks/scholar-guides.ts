import type { ScholarStudyGuide } from "./types";
import { SCHOLAR_GUIDES_PART_1 } from "./scholar-guides-part1";
import { SCHOLAR_GUIDES_PART_2 } from "./scholar-guides-part2";
import { SCHOLAR_GUIDES_PART_3 } from "./scholar-guides-part3";
import { SCHOLAR_GUIDES_PART_4 } from "./scholar-guides-part4";
import { SCHOLAR_GUIDES_PART_5 } from "./scholar-guides-part5";
import { SCHOLAR_GUIDES_PART_6 } from "./scholar-guides-part6";
import { SCHOLAR_GUIDES_PART_7 } from "./scholar-guides-part7";
import { SCHOLAR_GUIDES_PART_8 } from "./scholar-guides-part8";
import { SCHOLAR_GUIDES_PART_9 } from "./scholar-guides-part9";
import { SCHOLAR_GUIDES_PART_10 } from "./scholar-guides-part10";

/**
 * Digital Exegesis Lab overlays for all 448 active Scholar Track lessons:
 * Interlinear Ribbon focal verses, Manuscript Witness comparison cards,
 * Chiasm/Wordplay/Meter diagrams, Exegetical Discovery + Grammar Lab,
 * and interactive Textual Detective challenges.
 */
export const SCHOLAR_GUIDES: Record<string, ScholarStudyGuide> = {
  ...SCHOLAR_GUIDES_PART_1,
  ...SCHOLAR_GUIDES_PART_2,
  ...SCHOLAR_GUIDES_PART_3,
  ...SCHOLAR_GUIDES_PART_4,
  ...SCHOLAR_GUIDES_PART_5,
  ...SCHOLAR_GUIDES_PART_6,
  ...SCHOLAR_GUIDES_PART_7,
  ...SCHOLAR_GUIDES_PART_8,
  ...SCHOLAR_GUIDES_PART_9,
  ...SCHOLAR_GUIDES_PART_10,
};
