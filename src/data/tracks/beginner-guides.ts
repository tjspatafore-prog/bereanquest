import type { BeginnerReadingGuide } from "./types";
import { BEGINNER_GUIDES_PART_1 } from "./beginner-guides-part1";
import { BEGINNER_GUIDES_PART_2 } from "./beginner-guides-part2";
import { BEGINNER_GUIDES_PART_3 } from "./beginner-guides-part3";
import { BEGINNER_GUIDES_PART_4 } from "./beginner-guides-part4";

/**
 * Handcrafted Guided Story overlays for all 84 active Beginner Track lessons:
 * Before You Read hook, 2–6 Story Beats (3–5 verses each), dialogue cues,
 * interleaved insights & quick-checks, Spotlight Verse, and inline word definitions.
 */
export const BEGINNER_GUIDES: Record<string, BeginnerReadingGuide> = {
  ...BEGINNER_GUIDES_PART_1,
  ...BEGINNER_GUIDES_PART_2,
  ...BEGINNER_GUIDES_PART_3,
  ...BEGINNER_GUIDES_PART_4,
};
