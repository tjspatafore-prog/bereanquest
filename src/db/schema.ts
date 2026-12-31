import {
  pgTable,
  text,
  integer,
  timestamp,
  boolean,
  jsonb,
  uniqueIndex,
  serial,
} from "drizzle-orm/pg-core";

// ============================================
// Better Auth Core Tables
// ============================================
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ============================================
// BereanQuest Learning & Gamification Tables
// ============================================
export interface ReadingComfortDbPrefs {
  fontScale?: "normal" | "large" | "xlarge";
  lineHeight?: "normal" | "relaxed";
  focusMode?: boolean;
  autoAudio?: boolean;
}

export interface MoodCheckInDbRecord {
  date: string;
  moodId: string;
}

export const userProfiles = pgTable("user_profiles", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  activeTrack: text("active_track").notNull().default("beginner"),
  learningStyle: text("learning_style").notNull().default("read"),
  dailyMinutes: integer("daily_minutes").notNull().default(10),
  onboardingCompleted: boolean("onboarding_completed").notNull().default(false),
  readingComfortJson: jsonb("reading_comfort_json").$type<ReadingComfortDbPrefs>().notNull().default({}),
  xp: integer("xp").notNull().default(0),
  streakCount: integer("streak_count").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  graceDays: integer("grace_days").notNull().default(2),
  weeklyGoalDays: integer("weekly_goal_days").notNull().default(4),
  lastStudyDate: text("last_study_date"),
  completedErasJson: jsonb("completed_eras_json").$type<string[]>().notNull().default([]),
  completedTopicsJson: jsonb("completed_topics_json").$type<string[]>().notNull().default([]),
  completedCategoriesJson: jsonb("completed_categories_json").$type<string[]>().notNull().default([]),
  completedDevotionalsJson: jsonb("completed_devotionals_json").$type<string[]>().notNull().default([]),
  completedLiveItOutJson: jsonb("completed_live_it_out_json").$type<string[]>().notNull().default([]),
  audioListenedLessonsJson: jsonb("audio_listened_lessons_json").$type<string[]>().notNull().default([]),
  reflectedLessonsJson: jsonb("reflected_lessons_json").$type<string[]>().notNull().default([]),
  moodCheckInsJson: jsonb("mood_check_ins_json").$type<MoodCheckInDbRecord[]>().notNull().default([]),
  earnedBadgesJson: jsonb("earned_badges_json").$type<string[]>().notNull().default([]),
  dailyLessonCountsJson: jsonb("daily_lesson_counts_json").$type<Record<string, number>>().notNull().default({}),
  perfectQuizzesCount: integer("perfect_quizzes_count").notNull().default(0),
  pillarXpJson: jsonb("pillar_xp_json")
    .$type<Record<string, number>>()
    .notNull()
    .default({}),
  studyDaysJson: jsonb("study_days_json").$type<string[]>().notNull().default([]),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const lessonCompletions = pgTable(
  "lesson_completions",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    lessonId: text("lesson_id").notNull(),
    trackId: text("track_id").notNull(),
    quizScore: integer("quiz_score").notNull().default(0),
    quizTotal: integer("quiz_total").notNull().default(0),
    xpEarned: integer("xp_earned").notNull().default(0),
    completedAt: timestamp("completed_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("lesson_completions_user_lesson_idx").on(
      table.userId,
      table.lessonId
    ),
  ]
);

export const goalCompletions = pgTable(
  "goal_completions",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    goalId: text("goal_id").notNull(),
    xpBonus: integer("xp_bonus").notNull().default(0),
    completedAt: timestamp("completed_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("goal_completions_user_goal_idx").on(table.userId, table.goalId),
  ]
);

export const verseBookmarks = pgTable(
  "verse_bookmarks",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    bookCode: text("book_code").notNull(),
    chapter: integer("chapter").notNull(),
    verse: integer("verse").notNull(),
    label: text("label").notNull().default(""),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("verse_bookmarks_user_ref_idx").on(
      table.userId,
      table.bookCode,
      table.chapter,
      table.verse
    ),
  ]
);

export const studyNotes = pgTable("study_notes", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  refKey: text("ref_key").notNull(),
  title: text("title").notNull().default("Study Note"),
  content: text("content").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const unlockedFieldGuide = pgTable(
  "unlocked_field_guide",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    entryId: text("entry_id").notNull(),
    unlockedAt: timestamp("unlocked_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("unlocked_field_guide_user_entry_idx").on(
      table.userId,
      table.entryId
    ),
  ]
);

export const prayerStones = pgTable("prayer_stones", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  requestText: text("request_text").notNull(),
  answered: boolean("answered").notNull().default(false),
  answeredNote: text("answered_note"),
  answeredAt: timestamp("answered_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ============================================
// Camp-to-Home Child-Safe Crews Tables
// ============================================
export const crews = pgTable("crews", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  inviteCode: text("invite_code").notNull().unique(),
  createdByUserId: text("created_by_user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  weeklyGoalQuests: integer("weekly_goal_quests").notNull().default(15),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const crewMembers = pgTable(
  "crew_members",
  {
    id: serial("id").primaryKey(),
    crewId: text("crew_id")
      .notNull()
      .references(() => crews.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    displayName: text("display_name").notNull(),
    role: text("role").notNull().default("member"),
    joinedAt: timestamp("joined_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("crew_members_crew_user_idx").on(table.crewId, table.userId),
  ]
);

export const crewEncouragements = pgTable("crew_encouragements", {
  id: text("id").primaryKey(),
  crewId: text("crew_id")
    .notNull()
    .references(() => crews.id, { onDelete: "cascade" }),
  fromUserId: text("from_user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  toUserId: text("to_user_id").references(() => user.id, { onDelete: "set null" }),
  presetKey: text("preset_key").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
