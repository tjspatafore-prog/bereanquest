import type { Lesson, ScholarDeepUpgrade } from "./types";
import { SCHOLAR_DEEP_ERA_1 } from "./scholar-deep-era1";
import { SCHOLAR_DEEP_ERA_2 } from "./scholar-deep-era2";
import { SCHOLAR_DEEP_ERA_3A } from "./scholar-deep-era3a";
import { SCHOLAR_DEEP_ERA_3B } from "./scholar-deep-era3b";
import { SCHOLAR_DEEP_ERA_4_5A } from "./scholar-deep-era4-5a";
import { SCHOLAR_DEEP_ERA_5B } from "./scholar-deep-era5b";
import { SCHOLAR_DEEP_ERA_6 } from "./scholar-deep-era6";
import { SCHOLAR_DEEP_ERA_7_8 } from "./scholar-deep-era7-8";
import { SCHOLAR_DEEP_ERA_9A } from "./scholar-deep-era9a";
import { SCHOLAR_DEEP_ERA_9B } from "./scholar-deep-era9b";
import { SCHOLAR_DEEP_ERA_10A } from "./scholar-deep-era10a";
import { SCHOLAR_DEEP_ERA_10B } from "./scholar-deep-era10b";
import { SCHOLAR_DEEP_ERA_11 } from "./scholar-deep-era11";
import { SCHOLAR_DEEP_ERA_12_13 } from "./scholar-deep-era12-13";

/**
 * 6-Part Deep Scholar Upgrades (Chronological Cornerstones — 166/166 Complete).
 * Wave 1: Era 1 (12) + Era 2 (13) = 25 lessons.
 * Wave A: Era 3 (20) + Era 4 (5) + Era 5 (20) = 45 lessons (70 total).
 * Wave B: Era 6 (15) + Era 7-8 (13) + Era 9 (20) = 48 lessons (118 total).
 * Wave C: Era 10 (20) + Era 11 (14) + Era 12-13 (14) = 48 lessons (166 total).
 */
export const SCHOLAR_DEEP_UPGRADES: Record<string, ScholarDeepUpgrade> = {
  ...SCHOLAR_DEEP_ERA_1,
  ...SCHOLAR_DEEP_ERA_2,
  ...SCHOLAR_DEEP_ERA_3A,
  ...SCHOLAR_DEEP_ERA_3B,
  ...SCHOLAR_DEEP_ERA_4_5A,
  ...SCHOLAR_DEEP_ERA_5B,
  ...SCHOLAR_DEEP_ERA_6,
  ...SCHOLAR_DEEP_ERA_7_8,
  ...SCHOLAR_DEEP_ERA_9A,
  ...SCHOLAR_DEEP_ERA_9B,
  ...SCHOLAR_DEEP_ERA_10A,
  ...SCHOLAR_DEEP_ERA_10B,
  ...SCHOLAR_DEEP_ERA_11,
  ...SCHOLAR_DEEP_ERA_12_13,
};

export function applyScholarDeepUpgrade(lesson: Lesson): Lesson {
  const up = SCHOLAR_DEEP_UPGRADES[lesson.id];
  if (!up || !lesson.scholarGuide) return lesson;

  return {
    ...lesson,
    title: up.title ?? lesson.title,
    subtitle: up.subtitle ?? lesson.subtitle,
    estimatedMinutes: up.estimatedMinutes ?? Math.max(lesson.estimatedMinutes, 20),
    passages: up.passages ?? lesson.passages,
    godCharacterRecap: up.godCharacterRecap ?? lesson.godCharacterRecap,
    quiz: up.quiz ?? lesson.quiz,
    reflectionPrompt: up.reflectionPrompt ?? lesson.reflectionPrompt,
    scholarGuide: {
      ...lesson.scholarGuide,
      scopeKind: up.scopeKind,
      scopeSummary: up.scopeSummary,
      discoveryHook: up.discoveryHook,
      wordUnpacking: up.wordUnpacking,
      companionScriptures: up.companionScriptures,
      ancientWorldDepth: up.ancientWorldDepth,
      faithSignificance: up.faithSignificance,
    },
  };
}
