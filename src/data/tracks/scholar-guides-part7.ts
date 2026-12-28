import type { ScholarStudyGuide } from "./types";
import { SCHOLAR_GUIDES_PART_7A } from "./scholar-guides-part7a";
import { SCHOLAR_GUIDES_PART_7B } from "./scholar-guides-part7b";

export const SCHOLAR_GUIDES_PART_7: Record<string, ScholarStudyGuide> = {
  ...SCHOLAR_GUIDES_PART_7A,
  ...SCHOLAR_GUIDES_PART_7B,
};
