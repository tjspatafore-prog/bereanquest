export type TrackId = "beginner" | "intermediate" | "advanced" | "scholar" | "word-study";

export type LearningStyle = "listen" | "read" | "visual" | "deep";

export interface ReadingComfortPrefs {
  fontScale?: "normal" | "large" | "xlarge";
  lineHeight?: "normal" | "relaxed";
  focusMode?: boolean;
  autoAudio?: boolean;
}

export interface MoodCheckInRecord {
  date: string;
  moodId: string;
}

export interface PrayerStoneRecord {
  id: string;
  title: string;
  requestText: string;
  answered: boolean;
  answeredNote: string | null;
  answeredAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export const HEART_XP_REWARDS = {
  audio: 15,
  reflection: 20,
  live_it_out: 25,
  devotional: 25,
  mood_checkin: 10,
} as const;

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
  tier: string;
  minXp: number;
  tagline: string;
}

const RANK_TIERS: { tier: string; tagline: string }[] = [
  { tier: "Seeker", tagline: "Taking your first eager steps into the story of God" },
  { tier: "Listener", tagline: "Building a steady, daily rhythm in Scripture" },
  { tier: "Pilgrim", tagline: "Walking through God's covenants from Genesis onward" },
  { tier: "Apprentice", tagline: "Connecting context, culture, and ancient geography" },
  { tier: "Berean", tagline: "Examining the Scriptures every day with eagerness" },
  { tier: "Scribe", tagline: "Mastering literary genres, categories, and cross-references" },
  { tier: "Interpreter", tagline: "Reading with sound hermeneutics and faithfulness" },
  { tier: "Historian", tagline: "Mapping empires, archaeology, and overlapping timelines" },
  { tier: "Exegete", tagline: "Unpacking Hebrew, Aramaic, and Greek roots in depth" },
  { tier: "Master Scholar", tagline: "Deeply rooted across all sixty-six books of Scripture" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/**
 * 100 Progressive Levels — Level 2 starts at 120 XP (achievable right after Lesson 1!),
 * with the XP gap increasing by +38 XP every level up to Level 100 (~199,980 XP).
 * Designed so the complete curriculum across all tracks plus bonuses carries learners to Lv 100.
 */
export const LEVELS: LevelDefinition[] = (() => {
  const out: LevelDefinition[] = [];
  let cumulative = 0;
  for (let lvl = 1; lvl <= 100; lvl++) {
    const tierIdx = Math.min(9, Math.floor((lvl - 1) / 10));
    const subIdx = (lvl - 1) % 10;
    const rank = RANK_TIERS[tierIdx];
    out.push({
      level: lvl,
      tier: rank.tier,
      title: lvl === 100 ? "Grand Berean Scholar" : `${rank.tier} ${ROMAN[subIdx]}`,
      minXp: cumulative,
      tagline: rank.tagline,
    });
    cumulative += Math.round(120 + (lvl - 1) * 38);
  }
  return out;
})();

export interface LevelInfo {
  level: number;
  title: string;
  tier: string;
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
    } else {
      break;
    }
  }

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      tier: current.tier,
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
    tier: current.tier,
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
  learningStyle: LearningStyle;
  dailyMinutes: number;
  onboardingCompleted: boolean;
  readingComfort: ReadingComfortPrefs;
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
  completedCategories: string[];
  completedEras: string[];
  completedDevotionals: string[];
  completedLiveItOut: string[];
  audioListenedLessons: string[];
  reflectedLessons: string[];
  moodCheckIns: MoodCheckInRecord[];
  prayerStones: PrayerStoneRecord[];
  earnedBadges: string[];
  dailyLessonCounts: Record<string, number>;
  perfectQuizzesCount: number;
  unlockedFieldGuide: string[];
  bookmarks: BookmarkRecord[];
  notes: StudyNoteRecord[];
}

export const INITIAL_PROGRESS_STATE: BereanProgressState = {
  mode: "guest",
  activeTrack: "beginner",
  learningStyle: "read",
  dailyMinutes: 10,
  onboardingCompleted: false,
  readingComfort: {
    fontScale: "normal",
    lineHeight: "normal",
    focusMode: false,
    autoAudio: false,
  },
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
  completedCategories: [],
  completedEras: [],
  completedDevotionals: [],
  completedLiveItOut: [],
  audioListenedLessons: [],
  reflectedLessons: [],
  moodCheckIns: [],
  prayerStones: [],
  earnedBadges: [],
  dailyLessonCounts: {},
  perfectQuizzesCount: 0,
  unlockedFieldGuide: ["unit-cubit", "geo-jerusalem-jericho"],
  bookmarks: [],
  notes: [],
};

// ===================== ACHIEVEMENT BADGES (26 Badges with Bonus XP) =====================
export interface BadgeDefinition {
  id: string;
  name: string;
  category: "Streaks" | "Daily Burst" | "Lessons" | "Quizzes" | "Exploration" | "Heart & Faith";
  description: string;
  bonusXp: number;
  accentColor: string;
  check: (s: BadgeEvalInput) => boolean;
}

export interface BadgeEvalInput {
  streakCount: number;
  longestStreak: number;
  totalLessons: number;
  beginnerLessons: number;
  maxLessonsInOneDay: number;
  perfectQuizzesCount: number;
  completedTopicsCount: number;
  completedCategoriesCount: number;
  completedErasCount: number;
  notesCount: number;
  devotionalsCount: number;
  answeredPrayersCount: number;
  liveItOutCount: number;
}

export const BADGES: BadgeDefinition[] = [
  // Streaks
  { id: "streak-3", name: "3-Day Rhythm", category: "Streaks", description: "Study 3 days in a row", bonusXp: 50, accentColor: "#2D6A4F", check: (s) => s.longestStreak >= 3 },
  { id: "streak-7", name: "Faithful Week", category: "Streaks", description: "Study 7 days in a row", bonusXp: 150, accentColor: "#2C3E6B", check: (s) => s.longestStreak >= 7 },
  { id: "streak-14", name: "Fortnight Devotion", category: "Streaks", description: "Study 14 days in a row", bonusXp: 300, accentColor: "#8C4A32", check: (s) => s.longestStreak >= 14 },
  { id: "streak-30", name: "30-Day Lamp", category: "Streaks", description: "Study 30 days in a row", bonusXp: 750, accentColor: "#B68A35", check: (s) => s.longestStreak >= 30 },
  { id: "streak-100", name: "Centurion of the Word", category: "Streaks", description: "Study 100 days in a row", bonusXp: 2000, accentColor: "#6B4E71", check: (s) => s.longestStreak >= 100 },

  // Daily Bursts
  { id: "daily-2", name: "Double Portion", category: "Daily Burst", description: "Complete 2 lessons in one day", bonusXp: 75, accentColor: "#2D6A4F", check: (s) => s.maxLessonsInOneDay >= 2 },
  { id: "daily-5", name: "Eager Berean", category: "Daily Burst", description: "Complete 5 lessons in one day", bonusXp: 250, accentColor: "#2C3E6B", check: (s) => s.maxLessonsInOneDay >= 5 },
  { id: "daily-10", name: "Deep Dive Day", category: "Daily Burst", description: "Complete 10 lessons in one day", bonusXp: 600, accentColor: "#B68A35", check: (s) => s.maxLessonsInOneDay >= 10 },

  // Lesson Milestones
  { id: "lessons-1", name: "First Step", category: "Lessons", description: "Complete your very first lesson", bonusXp: 50, accentColor: "#2D6A4F", check: (s) => s.totalLessons >= 1 },
  { id: "lessons-10", name: "Gathering Momentum", category: "Lessons", description: "Complete 10 lessons", bonusXp: 200, accentColor: "#3C5A99", check: (s) => s.totalLessons >= 10 },
  { id: "lessons-25", name: "Quarter Century", category: "Lessons", description: "Complete 25 lessons", bonusXp: 500, accentColor: "#2C3E6B", check: (s) => s.totalLessons >= 25 },
  { id: "lessons-50", name: "Halfway Hero", category: "Lessons", description: "Complete 50 lessons", bonusXp: 1000, accentColor: "#8C4A32", check: (s) => s.totalLessons >= 50 },
  { id: "lessons-75", name: "75-Lesson Scholar", category: "Lessons", description: "Complete 75 lessons", bonusXp: 1500, accentColor: "#B68A35", check: (s) => s.totalLessons >= 75 },
  { id: "lessons-150", name: "Seasoned Student", category: "Lessons", description: "Complete 150 lessons", bonusXp: 3000, accentColor: "#6B4E71", check: (s) => s.totalLessons >= 150 },
  { id: "track-beginner-complete", name: "Foundations Graduate", category: "Lessons", description: "Complete all 84 Beginner lessons", bonusXp: 2000, accentColor: "#B68A35", check: (s) => s.beginnerLessons >= 84 },

  // Quizzes
  { id: "quiz-perfect-1", name: "Sharp Mind", category: "Quizzes", description: "Ace your first lesson quiz (100%)", bonusXp: 75, accentColor: "#2D6A4F", check: (s) => s.perfectQuizzesCount >= 1 },
  { id: "quiz-perfect-10", name: "Examining Daily", category: "Quizzes", description: "Earn 100% on 10 different quizzes", bonusXp: 350, accentColor: "#B68A35", check: (s) => s.perfectQuizzesCount >= 10 },

  // Cross-Mode Exploration
  { id: "topic-first", name: "Thread Tracer", category: "Exploration", description: "Complete your first Topical Study", bonusXp: 100, accentColor: "#3C5A99", check: (s) => s.completedTopicsCount >= 1 },
  { id: "category-first", name: "Genre Guide", category: "Exploration", description: "Complete your first Category Study", bonusXp: 100, accentColor: "#2C3E6B", check: (s) => s.completedCategoriesCount >= 1 },
  { id: "category-all", name: "Whole Counsel", category: "Exploration", description: "Complete all 10 Scripture Categories", bonusXp: 750, accentColor: "#B68A35", check: (s) => s.completedCategoriesCount >= 10 },
  { id: "timeline-3", name: "Time Traveler", category: "Exploration", description: "Study 3 Chronological Eras", bonusXp: 150, accentColor: "#6B4E71", check: (s) => s.completedErasCount >= 3 },
  { id: "journal-3", name: "Scribe's Notebook", category: "Exploration", description: "Write 3 reflections or study notes", bonusXp: 100, accentColor: "#8C4A32", check: (s) => s.notesCount >= 3 },

  // Heart & Daily Faith
  { id: "devo-first", name: "Morning Spark", category: "Heart & Faith", description: "Complete your first daily devotional", bonusXp: 50, accentColor: "#B68A35", check: (s) => s.devotionalsCount >= 1 },
  { id: "devo-7", name: "Dawn Rhythm", category: "Heart & Faith", description: "Start 7 days with God in Morning Spark", bonusXp: 200, accentColor: "#2D6A4F", check: (s) => s.devotionalsCount >= 7 },
  { id: "live-it-out-5", name: "Doer of the Word", category: "Heart & Faith", description: "Check off 5 Live It Out challenges", bonusXp: 150, accentColor: "#3C5A99", check: (s) => s.liveItOutCount >= 5 },
  { id: "prayer-answered", name: "Stone of Remembrance", category: "Heart & Faith", description: "Record your first answered prayer", bonusXp: 100, accentColor: "#6B4E71", check: (s) => s.answeredPrayersCount >= 1 },
];

export function evaluateNewBadges(
  state: Pick<
    BereanProgressState,
    | "streakCount"
    | "longestStreak"
    | "completedLessons"
    | "dailyLessonCounts"
    | "perfectQuizzesCount"
    | "completedTopics"
    | "completedCategories"
    | "completedEras"
    | "notes"
    | "earnedBadges"
  > &
    Partial<
      Pick<
        BereanProgressState,
        "completedDevotionals" | "completedLiveItOut" | "prayerStones"
      >
    >
): { newBadges: BadgeDefinition[]; totalBonusXp: number } {
  const lessonsArr = Object.values(state.completedLessons);
  const maxLessonsInOneDay = Object.values(state.dailyLessonCounts ?? {}).reduce(
    (m, n) => (n > m ? n : m),
    0
  );
  const input: BadgeEvalInput = {
    streakCount: state.streakCount,
    longestStreak: Math.max(state.longestStreak, state.streakCount),
    totalLessons: lessonsArr.length,
    beginnerLessons: lessonsArr.filter((l) => l.trackId === "beginner").length,
    maxLessonsInOneDay,
    perfectQuizzesCount: state.perfectQuizzesCount,
    completedTopicsCount: state.completedTopics.length,
    completedCategoriesCount: state.completedCategories.length,
    completedErasCount: state.completedEras.length,
    notesCount: state.notes.length,
    devotionalsCount: (state.completedDevotionals ?? []).length,
    liveItOutCount: (state.completedLiveItOut ?? []).length,
    answeredPrayersCount: (state.prayerStones ?? []).filter((p) => p.answered).length,
  };

  const already = new Set(state.earnedBadges ?? []);
  const newBadges = BADGES.filter((b) => !already.has(b.id) && b.check(input));
  const totalBonusXp = newBadges.reduce((sum, b) => sum + b.bonusXp, 0);
  return { newBadges, totalBonusXp };
}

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
  const studyDays = Array.from(studyDaysSet).sort().slice(-120);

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
