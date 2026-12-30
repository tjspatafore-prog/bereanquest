import type { Lesson, ScholarDeepUpgrade } from "./types";
import { SCHOLAR_DEEP_ERA_1 } from "./scholar-deep-era1";
import { SCHOLAR_DEEP_ERA_2 } from "./scholar-deep-era2";
import { SCHOLAR_DEEP_ERA_3A } from "./scholar-deep-era3a";
import { SCHOLAR_DEEP_ERA_3B } from "./scholar-deep-era3b";
import { SCHOLAR_DEEP_ERA_4_5A } from "./scholar-deep-era4-5a";
import { SCHOLAR_DEEP_ERA_5B } from "./scholar-deep-era5b";

/**
 * 6-Part Deep Scholar Upgrades (Chronological Cornerstones).
 * Wave 1: Era 1 (12) + Era 2 (13) = 25 lessons.
 * Wave A: Era 3 (20) + Era 4 (5) + Era 5 (20) = 45 lessons (70 total).
 */
export const SCHOLAR_DEEP_UPGRADES: Record<string, ScholarDeepUpgrade> = {
  ...SCHOLAR_DEEP_ERA_1,
  ...SCHOLAR_DEEP_ERA_2,
  ...SCHOLAR_DEEP_ERA_3A,
  ...SCHOLAR_DEEP_ERA_3B,
  ...SCHOLAR_DEEP_ERA_4_5A,
  ...SCHOLAR_DEEP_ERA_5B,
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
