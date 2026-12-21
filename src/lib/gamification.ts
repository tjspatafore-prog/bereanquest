export type TrackId = "beginner" | "intermediate" | "advanced" | "scholar";

export type PillarId =
  | "law"
  | "history"
  | "wisdom"
  | "prophets"
  | "gospels"
  | "epistles"
  | "languages"
  | "context";

export interface PillarMeta {
  id: PillarId;
  name: string;
  shortName: string;
  description: string;
  color: string;
}

export const PILLARS: PillarMeta[] = [
  { id: "law", name: "The Law (Torah)", shortName: "Law", description: "Genesis–Deuteronomy & Covenant Foundations", color: "#B68A35" },
  { id: "history", name: "History & Monarchy", shortName: "History", description: "Judges, Kings, Exile & Return", color: "#2C3E6B" },
  { id: "wisdom", name: "Wisdom & Poetry", shortName: "Wisdom", description: "Job, Psalms, Proverbs & Poetic Literature", color: "#2D6A4F" },
  { id: "prophets", name: "The Prophets", shortName: "Prophets", description: "Major & Minor Prophetic Voices", color: "#8C4A32" },
  { id: "gospels", name: "The Gospels", shortName: "Gospels", description: "Life, Ministry, Cross & Resurrection of Jesus", color: "#3C5A99" },
  { id: "epistles", name: "Acts & Epistles", shortName: "Epistles", description: "Early Church, Doctrine & New Creation", color: "#6B4E71" },
  { id: "languages", name: "Hebrew & Greek", shortName: "Languages", description: "Original-Language Roots & Word Studies", color: "#A67C2E" },
  { id: "context", name: "World & Context", shortName: "Context", description: "Geography, Archaeology, Measures & Culture", color: "#3D6B59" },
];

export interface LevelDefinition {
  level: number;
  title: string;
  minXp: number;
  tagline: string;
}

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: "Seeker", minXp: 0, tagline: "Taking the first steps into the story" },
  { level: 2, title: "Listener", minXp: 250, tagline: "Building a steady rhythm in Scripture" },
  { level: 3, title: "Pilgrim", minXp: 600, tagline: "Tracing God's covenants across the eras" },
  { level: 4, title: "Apprentice", minXp: 1100, tagline: "Connecting context, culture, and text" },
  { level: 5, title: "Berean", minXp: 1800, tagline: "Examining the Scriptures daily with eagerness" },
  { level: 6, title: "Scribe", minXp: 2700, tagline: "Mastering genres and cross-references" },
  { level: 7, title: "Interpreter", minXp: 3900, tagline: "Reading with sound hermeneutics" },
  { level: 8, title: "Historian", minXp: 5500, tagline: "Mapping empires, archaeology, and timelines" },
  { level: 9, title: "Exegete", minXp: 7800, tagline: "Unpacking Hebrew, Aramaic, and Greek roots" },
  { level: 10, title: "Master Scholar", minXp: 11000, tagline: "Deeply rooted across all sixty-six books" },
];

export interface LevelInfo {
  level: number;
  title: string;
  tagline: string;
  currentXp: number;
  levelMinXp: number;
  nextLevelXp: number | null;
  progressPct: number;
}

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = LEVELS[0];
  let next: LevelDefinition | null = LEVELS[1];

  for (let i = 0; i < LEVELS.length; i++) {
    if (safeXp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? null;
    }
  }

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      tagline: current.tagline,
      currentXp: safeXp,
      levelMinXp: current.minXp,
      nextLevelXp: null,
      progressPct: 100,
    };
  }

  const span = next.minXp - current.minXp;
  const progress = Math.min(100, Math.max(0, Math.round(((safeXp - current.minXp) / span) * 100)));

  return {
    level: current.level,
    title: current.title,
    tagline: current.tagline,
    currentXp: safeXp,
    levelMinXp: current.minXp,
    nextLevelXp: next.minXp,
    progressPct: progress,
  };
}

export function getPillarLevel(xp: number): { level: number; pct: number; nextAt: number } {
  const perLevel = 250;
  const level = Math.floor(xp / perLevel) + 1;
  const within = xp % perLevel;
  return {
    level,
    pct: Math.round((within / perLevel) * 100),
    nextAt: level * perLevel,
  };
}

export interface CompletedLessonRecord {
  lessonId: string;
  trackId: TrackId;
  quizScore: number;
  quizTotal: number;
  xpEarned: number;
  completedAt: string;
}

export interface BookmarkRecord {
  id: string;
  bookCode: string;
  chapter: number;
  verse: number;
  label: string;
  createdAt: string;
}

export interface StudyNoteRecord {
  id: string;
  refKey: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface BereanProgressState {
  mode: "guest" | "cloud";
  activeTrack: TrackId;
  xp: number;
  streakCount: number;
  longestStreak: number;
  graceDays: number;
  weeklyGoalDays: number;
  lastStudyDate: string | null;
  studyDays: string[];
  pillarXp: Record<string, number>;
  completedLessons: Record<string, CompletedLessonRecord>;
  claimedGoals: string[];
  completedTopics: string[];
  completedEras: string[];
  unlockedFieldGuide: string[];
  bookmarks: BookmarkRecord[];
  notes: StudyNoteRecord[];
}

export const INITIAL_PROGRESS_STATE: BereanProgressState = {
  mode: "guest",
  activeTrack: "beginner",
  xp: 0,
  streakCount: 0,
  longestStreak: 0,
  graceDays: 2,
  weeklyGoalDays: 4,
  lastStudyDate: null,
  studyDays: [],
  pillarXp: {},
  completedLessons: {},
  claimedGoals: [],
  completedTopics: [],
  completedEras: [],
  unlockedFieldGuide: ["unit-cubit", "geo-jerusalem-jericho"],
  bookmarks: [],
  notes: [],
};

/**
 * Computes a grace-friendly streak update. Missing 1-2 days consumes a Grace Day
 * instead of resetting the learner's streak.
 */
export function computeStreakUpdate(
  prev: Pick<BereanProgressState, "streakCount" | "longestStreak" | "graceDays" | "lastStudyDate" | "studyDays">,
  todayIso: string
) {
  const studyDaysSet = new Set(prev.studyDays);
  studyDaysSet.add(todayIso);
  const studyDays = Array.from(studyDaysSet).sort().slice(-30);

  if (prev.lastStudyDate === todayIso) {
    return {
      streakCount: Math.max(prev.streakCount, 1),
      longestStreak: Math.max(prev.longestStreak, prev.streakCount, 1),
      graceDays: prev.graceDays,
      lastStudyDate: todayIso,
      studyDays,
    };
  }

  let streakCount = 1;
  let graceDays = prev.graceDays;

  if (prev.lastStudyDate) {
    const prevDate = new Date(prev.lastStudyDate + "T00:00:00Z");
    const todayDate = new Date(todayIso + "T00:00:00Z");
    const diffDays = Math.round((todayDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streakCount = prev.streakCount + 1;
    } else if (diffDays === 2 && graceDays >= 1) {
      streakCount = prev.streakCount + 1;
      graceDays = graceDays - 1;
    } else if (diffDays === 3 && graceDays >= 2) {
      streakCount = prev.streakCount + 1;
      graceDays = graceDays - 2;
    }
  }

  // Earn a Grace Day back on every 7-day milestone (capped at 3)
  if (streakCount > 0 && streakCount % 7 === 0 && graceDays < 3) {
    graceDays = Math.min(3, graceDays + 1);
  }

  return {
    streakCount,
    longestStreak: Math.max(prev.longestStreak, streakCount),
    graceDays,
    lastStudyDate: todayIso,
    studyDays,
  };
}
