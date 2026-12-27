import type { IntermediateStudyGuide } from "./types";
import { INTERMEDIATE_GUIDES_PART_1 } from "./intermediate-guides-part1";
import { INTERMEDIATE_GUIDES_PART_2 } from "./intermediate-guides-part2";
import { INTERMEDIATE_GUIDES_PART_3 } from "./intermediate-guides-part3";
import { INTERMEDIATE_GUIDES_PART_4 } from "./intermediate-guides-part4";
import { INTERMEDIATE_GUIDES_PART_5 } from "./intermediate-guides-part5";

/**
 * Guided Study overlays for all 157 active Intermediate Track lessons:
 * 1-line chronological breadcrumb, poetic stanzas & parallelism, paired-passage
 * comparison metadata, inline Context & Scale lens highlights, and Connect-the-Dots Q2.
 */
export const INTERMEDIATE_GUIDES: Record<string, IntermediateStudyGuide> = {
  ...INTERMEDIATE_GUIDES_PART_1,
  ...INTERMEDIATE_GUIDES_PART_2,
  ...INTERMEDIATE_GUIDES_PART_3,
  ...INTERMEDIATE_GUIDES_PART_4,
  ...INTERMEDIATE_GUIDES_PART_5,
};
