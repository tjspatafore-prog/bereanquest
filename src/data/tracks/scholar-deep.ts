import type { Lesson, ScholarDeepUpgrade } from "./types";
import { SCHOLAR_DEEP_ERA_1 } from "./scholar-deep-era1";
import { SCHOLAR_DEEP_ERA_2 } from "./scholar-deep-era2";

/**
 * 6-Part Deep Scholar Upgrades (Chronological Cornerstones).
 * Wave 1: Era 1 (Creation & Primeval History, 12 lessons) +
 *         Era 2 (The Patriarchs & Job, 13 lessons) = 25 deeply crafted lessons.
 */
export const SCHOLAR_DEEP_UPGRADES: Record<string, ScholarDeepUpgrade> = {
  ...SCHOLAR_DEEP_ERA_1,
  ...SCHOLAR_DEEP_ERA_2,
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
