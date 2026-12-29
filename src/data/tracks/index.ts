export * from "./types";
export { ERA_LABELS, getChronologicalPosition } from "./chronology";
import type { TrackId } from "@/lib/gamification";
import { GOAL_PATHS } from "@/data/goals";
import { BEGINNER_LESSONS } from "./beginner";
import { INTERMEDIATE_LESSONS } from "./intermediate";
import { ADVANCED_LESSONS } from "./advanced";
import { SCHOLAR_LESSONS, WORD_STUDY_LESSONS } from "./scholar";
import { organizeTrackCurriculum } from "./chronology";
import { TRACKS, type Lesson, type TrackMeta } from "./types";

const PROTECTED_GOAL_LESSON_IDS = new Set(
  GOAL_PATHS.filter((g) => g.kind === "lessons").flatMap((g) => g.requiredIds)
);

const organizedBeginner = organizeTrackCurriculum(BEGINNER_LESSONS, PROTECTED_GOAL_LESSON_IDS);
const organizedIntermediate = organizeTrackCurriculum(
  INTERMEDIATE_LESSONS,
  PROTECTED_GOAL_LESSON_IDS
);
const organizedAdvanced = organizeTrackCurriculum(ADVANCED_LESSONS, PROTECTED_GOAL_LESSON_IDS);
const organizedScholar = organizeTrackCurriculum(SCHOLAR_LESSONS, PROTECTED_GOAL_LESSON_IDS);
const organizedWordStudy = organizeTrackCurriculum(WORD_STUDY_LESSONS, PROTECTED_GOAL_LESSON_IDS);

/**
 * Active chronological lessons across all 5 tracks (Genesis 1:1 -> Revelation 22:21).
 */
export const LESSONS: Lesson[] = [
  ...organizedBeginner.active,
  ...organizedIntermediate.active,
  ...organizedAdvanced.active,
  ...organizedScholar.active,
  ...organizedWordStudy.active,
];

/**
 * Superseded or alternate-angle lessons preserved in the Archive tab (/archive).
 * Fully playable with quizzes, interlinear BSB text, and full XP toward Level 100!
 */
export const ARCHIVED_LESSONS: Lesson[] = [
  ...organizedBeginner.archived,
  ...organizedIntermediate.archived,
  ...organizedAdvanced.archived,
  ...organizedScholar.archived,
  ...organizedWordStudy.archived,
];

/**
 * Complete catalog (active chronological + archived bonus lessons).
 */
export const ALL_LESSONS: Lesson[] = [...LESSONS, ...ARCHIVED_LESSONS];

export function getTrackMeta(id: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function getLessonsByTrack(track: TrackId): Lesson[] {
  return LESSONS.filter((l) => l.track === track).sort((a, b) => a.order - b.order);
}

export function getArchivedLessons(track?: TrackId): Lesson[] {
  const list = track
    ? ARCHIVED_LESSONS.filter((l) => l.track === track)
    : ARCHIVED_LESSONS;
  return [...list].sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug || l.id === slug);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
