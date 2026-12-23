export type SrsRating = "again" | "good" | "easy";

export interface SrsCardState {
  lessonId: string;
  box: number; // 0..4
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewedAt: string; // ISO
  reviewsCount: number;
}

export type SrsMap = Record<string, SrsCardState>;

export const SRS_STORAGE_KEY = "bereanquest_srs_v1";
export const SRS_INTERVALS_DAYS = [1, 3, 7, 21, 60] as const;

export function addDaysIso(baseIso: string, days: number): string {
  const [y, m, d] = baseIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function loadSrsMap(): SrsMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as SrsMap;
  } catch {
    return {};
  }
}

export function saveSrsMap(map: SrsMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function getNextIntervalDays(box: number): number {
  const clamped = Math.max(0, Math.min(SRS_INTERVALS_DAYS.length - 1, box));
  return SRS_INTERVALS_DAYS[clamped];
}

export function getDueLessonIds(
  completedLessonIds: string[],
  srsMap: SrsMap,
  todayIso: string
): string[] {
  const due: string[] = [];
  for (const id of completedLessonIds) {
    const card = srsMap[id];
    if (!card || card.nextReviewDate <= todayIso) {
      due.push(id);
    }
  }
  due.sort((a, b) => {
    const da = srsMap[a]?.nextReviewDate ?? "0000-00-00";
    const db = srsMap[b]?.nextReviewDate ?? "0000-00-00";
    return da.localeCompare(db);
  });
  return due;
}

export function getMasteredCount(completedLessonIds: string[], srsMap: SrsMap): number {
  return completedLessonIds.filter((id) => (srsMap[id]?.box ?? 0) >= 3).length;
}

export function getNextScheduledDate(
  completedLessonIds: string[],
  srsMap: SrsMap,
  todayIso: string
): string | null {
  let soonest: string | null = null;
  for (const id of completedLessonIds) {
    const d = srsMap[id]?.nextReviewDate;
    if (d && d > todayIso && (!soonest || d < soonest)) {
      soonest = d;
    }
  }
  return soonest;
}

export function recordCardRating(
  srsMap: SrsMap,
  lessonId: string,
  rating: SrsRating,
  todayIso: string
): SrsMap {
  const prev = srsMap[lessonId];
  const prevBox = prev?.box ?? 0;

  let nextBox = prevBox;
  if (rating === "again") {
    nextBox = 0;
  } else if (rating === "good") {
    nextBox = Math.min(SRS_INTERVALS_DAYS.length - 1, prevBox + 1);
  } else {
    nextBox = Math.min(SRS_INTERVALS_DAYS.length - 1, prevBox + 2);
  }

  const intervalDays = rating === "again" ? 1 : getNextIntervalDays(nextBox);
  return {
    ...srsMap,
    [lessonId]: {
      lessonId,
      box: nextBox,
      nextReviewDate: addDaysIso(todayIso, intervalDays),
      lastReviewedAt: new Date().toISOString(),
      reviewsCount: (prev?.reviewsCount ?? 0) + 1,
    },
  };
}
