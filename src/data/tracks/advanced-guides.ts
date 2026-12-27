import type { AdvancedStudyGuide } from "./types";
import { ADVANCED_GUIDES_PART_1 } from "./advanced-guides-part1";
import { ADVANCED_GUIDES_PART_2 } from "./advanced-guides-part2";
import { ADVANCED_GUIDES_PART_3 } from "./advanced-guides-part3";
import { ADVANCED_GUIDES_PART_4 } from "./advanced-guides-part4";
import { ADVANCED_GUIDES_PART_5 } from "./advanced-guides-part5";
import { ADVANCED_GUIDES_PART_6 } from "./advanced-guides-part6";
import { ADVANCED_GUIDES_PART_7 } from "./advanced-guides-part7";
import { ADVANCED_GUIDES_PART_8 } from "./advanced-guides-part8";

/**
 * Theological Workbench overlays for all 303 active Advanced Track lessons:
 * Canonical Thread maps, structural Theological Movements, Ancient World vs.
 * Biblical Subversion contrast cards, and Hermeneutics Check quiz questions.
 */
export const ADVANCED_GUIDES: Record<string, AdvancedStudyGuide> = {
  ...ADVANCED_GUIDES_PART_1,
  ...ADVANCED_GUIDES_PART_2,
  ...ADVANCED_GUIDES_PART_3,
  ...ADVANCED_GUIDES_PART_4,
  ...ADVANCED_GUIDES_PART_5,
  ...ADVANCED_GUIDES_PART_6,
  ...ADVANCED_GUIDES_PART_7,
  ...ADVANCED_GUIDES_PART_8,
};
