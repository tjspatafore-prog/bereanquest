import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import {
  goalCompletions,
  lessonCompletions,
  prayerStones,
  studyNotes,
  unlockedFieldGuide,
  userProfiles,
  verseBookmarks,
} from "@/db/schema";
import {
  getServerSession,
  isAuthSecretConfigured,
  isGoogleAuthConfigured,
} from "@/lib/auth";
import {
  computeStreakUpdate,
  evaluateNewBadges,
  HEART_XP_REWARDS,
  INITIAL_PROGRESS_STATE,
  type BereanProgressState,
  type LearningStyle,
  type TrackId,
} from "@/lib/gamification";
import { getTodayIso } from "@/lib/utils";
import { getLessonById } from "@/data/tracks";
import { GOAL_PATHS } from "@/data/goals";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const ReadingComfortSchema = z.object({
  fontScale: z.enum(["normal", "large", "xlarge"]).optional(),
  lineHeight: z.enum(["normal", "relaxed"]).optional(),
  focusMode: z.boolean().optional(),
  autoAudio: z.boolean().optional(),
});

const ProgressActionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("set_track"),
    trackId: z.enum(["beginner", "intermediate", "advanced", "scholar", "word-study"]),
  }),
  z.object({
    action: z.literal("save_onboarding"),
    trackId: z.enum(["beginner", "intermediate", "advanced", "scholar", "word-study"]),
    learningStyle: z.enum(["listen", "read", "visual", "deep"]),
    dailyMinutes: z.number().int().min(2).max(120),
    readingComfort: ReadingComfortSchema.optional(),
  }),
  z.object({
    action: z.literal("update_reading_comfort"),
    readingComfort: ReadingComfortSchema,
  }),
  z.object({
    action: z.literal("record_engagement_xp"),
    lessonId: z.string().min(1).max(120),
    kind: z.enum(["audio", "reflection", "live_it_out"]),
  }),
  z.object({
    action: z.literal("complete_devotional"),
    devotionalId: z.string().min(1).max(120),
    dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  }),
  z.object({
    action: z.literal("record_mood_checkin"),
    moodId: z.string().min(1).max(60),
    dateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  }),
  z.object({
    action: z.literal("complete_lesson"),
    lessonId: z.string().min(1).max(80),
    quizScore: z.number().int().min(0).max(20),
    quizTotal: z.number().int().min(0).max(20),
  }),
  z.object({
    action: z.literal("claim_goal"),
    goalId: z.string().min(1).max(80),
  }),
  z.object({
    action: z.literal("toggle_topic"),
    topicId: z.string().min(1).max(80),
    xpReward: z.number().int().min(0).max(500).optional(),
    pillar: z.string().max(40).optional(),
  }),
  z.object({
    action: z.literal("toggle_category"),
    categoryId: z.string().min(1).max(80),
    xpReward: z.number().int().min(0).max(500).optional(),
    pillar: z.string().max(40).optional(),
  }),
  z.object({
    action: z.literal("toggle_era"),
    eraId: z.string().min(1).max(80),
    xpReward: z.number().int().min(0).max(500).optional(),
  }),
  z.object({
    action: z.literal("unlock_field_guide"),
    entryId: z.string().min(1).max(80),
  }),
  z.object({
    action: z.literal("set_weekly_goal"),
    days: z.number().int().min(1).max(7),
  }),
  z.object({
    action: z.literal("complete_review"),
    cardsReviewed: z.number().int().min(1).max(50),
    correctCount: z.number().int().min(0).max(50),
  }),
]);

async function ensureProfile(userId: string) {
  const db = getDb();
  const existing = await db
    .select()
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);

  if (existing[0]) return existing[0];

  const [created] = await db
    .insert(userProfiles)
    .values({
      userId,
      activeTrack: "beginner",
      learningStyle: "read",
      dailyMinutes: 10,
      onboardingCompleted: false,
      readingComfortJson: {},
      xp: 0,
      streakCount: 0,
      longestStreak: 0,
      graceDays: 2,
      weeklyGoalDays: 4,
      completedErasJson: [],
      completedTopicsJson: [],
      completedCategoriesJson: [],
      completedDevotionalsJson: [],
      completedLiveItOutJson: [],
      audioListenedLessonsJson: [],
      reflectedLessonsJson: [],
      moodCheckInsJson: [],
      earnedBadgesJson: [],
      dailyLessonCountsJson: {},
      perfectQuizzesCount: 0,
      pillarXpJson: {},
      studyDaysJson: [],
    })
    .returning();
  return created;
}

async function loadCloudProgress(userId: string): Promise<BereanProgressState> {
  const db = getDb();
  const profile = await ensureProfile(userId);
  const [lessons, goals, bookmarks, notes, fg, prayers] = await Promise.all([
    db.select().from(lessonCompletions).where(eq(lessonCompletions.userId, userId)),
    db.select().from(goalCompletions).where(eq(goalCompletions.userId, userId)),
    db.select().from(verseBookmarks).where(eq(verseBookmarks.userId, userId)),
    db.select().from(studyNotes).where(eq(studyNotes.userId, userId)),
    db.select().from(unlockedFieldGuide).where(eq(unlockedFieldGuide.userId, userId)),
    db.select().from(prayerStones).where(eq(prayerStones.userId, userId)),
  ]);

  const completedLessons: BereanProgressState["completedLessons"] = {};
  for (const row of lessons) {
    completedLessons[row.lessonId] = {
      lessonId: row.lessonId,
      trackId: row.trackId as TrackId,
      quizScore: row.quizScore,
      quizTotal: row.quizTotal,
      xpEarned: row.xpEarned,
      completedAt: row.completedAt.toISOString(),
    };
  }

  return {
    mode: "cloud",
    activeTrack: (profile.activeTrack as TrackId) || "beginner",
    learningStyle: (profile.learningStyle as LearningStyle) || "read",
    dailyMinutes: profile.dailyMinutes ?? 10,
    onboardingCompleted: Boolean(profile.onboardingCompleted),
    readingComfort: {
      fontScale: "normal",
      lineHeight: "normal",
      focusMode: false,
      autoAudio: false,
      ...(profile.readingComfortJson ?? {}),
    },
    xp: profile.xp,
    streakCount: profile.streakCount,
    longestStreak: profile.longestStreak,
    graceDays: profile.graceDays,
    weeklyGoalDays: profile.weeklyGoalDays,
    lastStudyDate: profile.lastStudyDate,
    studyDays: profile.studyDaysJson ?? [],
    pillarXp: profile.pillarXpJson ?? {},
    completedLessons,
    claimedGoals: goals.map((g) => g.goalId),
    completedTopics: profile.completedTopicsJson ?? [],
    completedCategories: profile.completedCategoriesJson ?? [],
    completedEras: profile.completedErasJson ?? [],
    completedDevotionals: profile.completedDevotionalsJson ?? [],
    completedLiveItOut: profile.completedLiveItOutJson ?? [],
    audioListenedLessons: profile.audioListenedLessonsJson ?? [],
    reflectedLessons: profile.reflectedLessonsJson ?? [],
    moodCheckIns: profile.moodCheckInsJson ?? [],
    prayerStones: prayers
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .map((p) => ({
        id: p.id,
        title: p.title,
        requestText: p.requestText,
        answered: p.answered,
        answeredNote: p.answeredNote ?? null,
        answeredAt: p.answeredAt ? p.answeredAt.toISOString() : null,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
    earnedBadges: profile.earnedBadgesJson ?? [],
    dailyLessonCounts: profile.dailyLessonCountsJson ?? {},
    perfectQuizzesCount: profile.perfectQuizzesCount ?? 0,
    unlockedFieldGuide: Array.from(
      new Set(["unit-cubit", "geo-jerusalem-jericho", ...fg.map((f) => f.entryId)])
    ),
    bookmarks: bookmarks.map((b) => ({
      id: String(b.id),
      bookCode: b.bookCode,
      chapter: b.chapter,
      verse: b.verse,
      label: b.label,
      createdAt: b.createdAt.toISOString(),
    })),
    notes: notes
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .map((n) => ({
        id: n.id,
        refKey: n.refKey,
        title: n.title,
        content: n.content,
        updatedAt: n.updatedAt.toISOString(),
      })),
  };
}

async function syncEarnedBadges(userId: string) {
  const db = getDb();
  const state = await loadCloudProgress(userId);
  const { newBadges, totalBonusXp } = evaluateNewBadges(state);
  if (newBadges.length === 0) return { state, newBadges: [] };

  const updatedBadges = Array.from(new Set([...state.earnedBadges, ...newBadges.map((b) => b.id)]));
  await db
    .update(userProfiles)
    .set({
      earnedBadgesJson: updatedBadges,
      xp: state.xp + totalBonusXp,
      updatedAt: new Date(),
    })
    .where(eq(userProfiles.userId, userId));

  return {
    state: { ...state, earnedBadges: updatedBadges, xp: state.xp + totalBonusXp },
    newBadges,
  };
}

export async function GET() {
  const googleAuthEnabled = isGoogleAuthConfigured();
  const authSecretConfigured = isAuthSecretConfigured();
  if (!isDatabaseConfigured()) {
    return Response.json(
      {
        mode: "guest",
        databaseConfigured: false,
        authSecretConfigured,
        googleAuthEnabled,
        user: null,
        state: INITIAL_PROGRESS_STATE,
      },
      { headers: NO_STORE_HEADERS }
    );
  }

  if (!authSecretConfigured) {
    return Response.json(
      {
        mode: "guest",
        databaseConfigured: true,
        authSecretConfigured: false,
        googleAuthEnabled,
        user: null,
        state: INITIAL_PROGRESS_STATE,
      },
      { headers: NO_STORE_HEADERS }
    );
  }

  try {
    await ensureDatabaseSchema();
  } catch (err) {
    console.error("Database schema init error:", err);
    return Response.json(
      {
        mode: "guest",
        databaseConfigured: true,
        authSecretConfigured,
        googleAuthEnabled,
        user: null,
        state: INITIAL_PROGRESS_STATE,
      },
      { headers: NO_STORE_HEADERS }
    );
  }

  const session = await getServerSession();
  if (!session?.user) {
    return Response.json(
      {
        mode: "guest",
        databaseConfigured: true,
        authSecretConfigured,
        googleAuthEnabled,
        user: null,
        state: INITIAL_PROGRESS_STATE,
      },
      { headers: NO_STORE_HEADERS }
    );
  }

  try {
    const state = await loadCloudProgress(session.user.id);
    metric("bereanquest.progress.sync", 1, { outcome: "success", mode: "cloud" });
    return Response.json(
      {
        mode: "cloud",
        databaseConfigured: true,
        authSecretConfigured,
        googleAuthEnabled,
        user: {
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
        },
        state,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.progress.sync", 1, { outcome: "error", mode: "cloud" });
    console.error("Load progress error:", err);
    return Response.json(
      { error: "Failed to load progress" },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest", message: "PostgreSQL not configured" }, { status: 200 });
  }

  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = ProgressActionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const db = getDb();
  const userId = session.user.id;
  const body = parsed.data;
  const profile = await ensureProfile(userId);
  const today = getTodayIso();

  try {
    if (body.action === "set_track") {
      await db
        .update(userProfiles)
        .set({ activeTrack: body.trackId, updatedAt: new Date() })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "save_onboarding") {
      const nextComfort = {
        fontScale: "normal" as const,
        lineHeight: "normal" as const,
        focusMode: false,
        autoAudio: body.learningStyle === "listen",
        ...(profile.readingComfortJson ?? {}),
        ...(body.readingComfort ?? {}),
      };
      await db
        .update(userProfiles)
        .set({
          activeTrack: body.trackId,
          learningStyle: body.learningStyle,
          dailyMinutes: body.dailyMinutes,
          onboardingCompleted: true,
          readingComfortJson: nextComfort,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
      metric("bereanquest.onboarding.completed", 1, {
        track: body.trackId,
        style: body.learningStyle,
      });
    } else if (body.action === "update_reading_comfort") {
      await db
        .update(userProfiles)
        .set({
          readingComfortJson: {
            ...(profile.readingComfortJson ?? {}),
            ...body.readingComfort,
          },
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "record_engagement_xp") {
      const audioSet = new Set(profile.audioListenedLessonsJson ?? []);
      const reflectedSet = new Set(profile.reflectedLessonsJson ?? []);
      const liveSet = new Set(profile.completedLiveItOutJson ?? []);
      let xpDelta = 0;

      if (body.kind === "audio" && !audioSet.has(body.lessonId)) {
        audioSet.add(body.lessonId);
        xpDelta = HEART_XP_REWARDS.audio;
      } else if (body.kind === "reflection" && !reflectedSet.has(body.lessonId)) {
        reflectedSet.add(body.lessonId);
        xpDelta = HEART_XP_REWARDS.reflection;
      } else if (body.kind === "live_it_out" && !liveSet.has(body.lessonId)) {
        liveSet.add(body.lessonId);
        xpDelta = HEART_XP_REWARDS.live_it_out;
      }

      if (xpDelta > 0) {
        const streak = computeStreakUpdate(
          {
            streakCount: profile.streakCount,
            longestStreak: profile.longestStreak,
            graceDays: profile.graceDays,
            lastStudyDate: profile.lastStudyDate,
            studyDays: profile.studyDaysJson ?? [],
          },
          today
        );
        const lesson = getLessonById(body.lessonId);
        const pillarXp = { ...(profile.pillarXpJson ?? {}) };
        const p = lesson?.pillar ?? "context";
        pillarXp[p] = (pillarXp[p] ?? 0) + xpDelta;
        await db
          .update(userProfiles)
          .set({
            xp: profile.xp + xpDelta,
            pillarXpJson: pillarXp,
            streakCount: streak.streakCount,
            longestStreak: streak.longestStreak,
            graceDays: streak.graceDays,
            lastStudyDate: streak.lastStudyDate,
            studyDaysJson: streak.studyDays,
            audioListenedLessonsJson: Array.from(audioSet),
            reflectedLessonsJson: Array.from(reflectedSet),
            completedLiveItOutJson: Array.from(liveSet),
            updatedAt: new Date(),
          })
          .where(eq(userProfiles.userId, userId));
      }
      metric("bereanquest.engagement.xp", 1, {
        kind: body.kind,
        awarded: xpDelta > 0 ? "yes" : "repeat",
      });
    } else if (body.action === "complete_devotional") {
      const dateKey = body.dateIso ?? today;
      const entryKey = `${dateKey}:${body.devotionalId}`;
      const devoList = new Set(profile.completedDevotionalsJson ?? []);
      const alreadyToday = Array.from(devoList).some((k) => k.startsWith(`${dateKey}:`));
      const xpDelta = alreadyToday ? 0 : HEART_XP_REWARDS.devotional;
      devoList.add(entryKey);

      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        dateKey
      );
      await db
        .update(userProfiles)
        .set({
          xp: profile.xp + xpDelta,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          completedDevotionalsJson: Array.from(devoList).slice(-365),
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
      metric("bereanquest.devotional.completed", 1, {
        awarded: xpDelta > 0 ? "yes" : "repeat",
      });
    } else if (body.action === "record_mood_checkin") {
      const dateKey = body.dateIso ?? today;
      const checkIns = [...(profile.moodCheckInsJson ?? [])];
      const alreadyToday = checkIns.some((c) => c.date === dateKey);
      const xpDelta = alreadyToday ? 0 : HEART_XP_REWARDS.mood_checkin;
      checkIns.push({ date: dateKey, moodId: body.moodId });

      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        dateKey
      );
      await db
        .update(userProfiles)
        .set({
          xp: profile.xp + xpDelta,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          moodCheckInsJson: checkIns.slice(-90),
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
      metric("bereanquest.mood.checkin", 1, {
        mood: body.moodId,
        awarded: xpDelta > 0 ? "yes" : "repeat",
      });
    } else if (body.action === "set_weekly_goal") {
      await db
        .update(userProfiles)
        .set({ weeklyGoalDays: body.days, updatedAt: new Date() })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "unlock_field_guide") {
      await db
        .insert(unlockedFieldGuide)
        .values({ userId, entryId: body.entryId })
        .onConflictDoNothing();
    } else if (body.action === "complete_lesson") {
      const lesson = getLessonById(body.lessonId);
      if (!lesson) {
        return Response.json({ error: "Lesson not found" }, { status: 404 });
      }
      const existing = await db
        .select()
        .from(lessonCompletions)
        .where(eq(lessonCompletions.userId, userId));
      const alreadyDone = existing.some((r) => r.lessonId === lesson.id);

      const isPerfect = body.quizTotal > 0 && body.quizScore === body.quizTotal;
      const quizBonus = isPerfect ? 25 : body.quizScore * 5;
      const xpToAward = alreadyDone ? 0 : lesson.xpReward + quizBonus;

      await db
        .insert(lessonCompletions)
        .values({
          userId,
          lessonId: lesson.id,
          trackId: lesson.track,
          quizScore: body.quizScore,
          quizTotal: body.quizTotal,
          xpEarned: lesson.xpReward + quizBonus,
        })
        .onConflictDoNothing();

      for (const fgId of lesson.unlocksFieldGuideIds) {
        await db
          .insert(unlockedFieldGuide)
          .values({ userId, entryId: fgId })
          .onConflictDoNothing();
      }

      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        today
      );

      const dailyCounts = { ...(profile.dailyLessonCountsJson ?? {}) };
      if (!alreadyDone) {
        dailyCounts[today] = (dailyCounts[today] ?? 0) + 1;
      }

      const pillarXp = { ...(profile.pillarXpJson ?? {}) };
      if (xpToAward > 0) {
        pillarXp[lesson.pillar] = (pillarXp[lesson.pillar] ?? 0) + xpToAward;
        if (lesson.featuredStrongs.length > 0) {
          pillarXp.languages = (pillarXp.languages ?? 0) + 20;
        }
        if (lesson.contextChips.length > 0) {
          pillarXp.context = (pillarXp.context ?? 0) + 15;
        }
      }

      await db
        .update(userProfiles)
        .set({
          xp: profile.xp + xpToAward,
          pillarXpJson: pillarXp,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          dailyLessonCountsJson: dailyCounts,
          perfectQuizzesCount:
            (profile.perfectQuizzesCount ?? 0) + (!alreadyDone && isPerfect ? 1 : 0),
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));

      metric("bereanquest.lesson.completed", 1, {
        outcome: alreadyDone ? "repeat" : "new",
        track: lesson.track,
      });
    } else if (body.action === "claim_goal") {
      const goal = GOAL_PATHS.find((g) => g.id === body.goalId);
      if (!goal) {
        return Response.json({ error: "Goal not found" }, { status: 404 });
      }
      const existingGoals = await db
        .select()
        .from(goalCompletions)
        .where(eq(goalCompletions.userId, userId));
      if (!existingGoals.some((g) => g.goalId === goal.id)) {
        await db
          .insert(goalCompletions)
          .values({ userId, goalId: goal.id, xpBonus: goal.bonusXp })
          .onConflictDoNothing();
        await db
          .update(userProfiles)
          .set({ xp: profile.xp + goal.bonusXp, updatedAt: new Date() })
          .where(eq(userProfiles.userId, userId));
      }
    } else if (body.action === "toggle_topic") {
      const topics = new Set(profile.completedTopicsJson ?? []);
      let xpDelta = 0;
      const pillarXp = { ...(profile.pillarXpJson ?? {}) };
      if (!topics.has(body.topicId)) {
        topics.add(body.topicId);
        xpDelta = body.xpReward ?? 100;
        const p = body.pillar ?? "context";
        pillarXp[p] = (pillarXp[p] ?? 0) + xpDelta;
      }
      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        today
      );
      await db
        .update(userProfiles)
        .set({
          completedTopicsJson: Array.from(topics),
          xp: profile.xp + xpDelta,
          pillarXpJson: pillarXp,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "toggle_category") {
      const cats = new Set(profile.completedCategoriesJson ?? []);
      let xpDelta = 0;
      const pillarXp = { ...(profile.pillarXpJson ?? {}) };
      if (!cats.has(body.categoryId)) {
        cats.add(body.categoryId);
        xpDelta = body.xpReward ?? 100;
        const p = body.pillar ?? "context";
        pillarXp[p] = (pillarXp[p] ?? 0) + xpDelta;
      }
      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        today
      );
      await db
        .update(userProfiles)
        .set({
          completedCategoriesJson: Array.from(cats),
          xp: profile.xp + xpDelta,
          pillarXpJson: pillarXp,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "toggle_era") {
      const eras = new Set(profile.completedErasJson ?? []);
      let xpDelta = 0;
      const pillarXp = { ...(profile.pillarXpJson ?? {}) };
      if (!eras.has(body.eraId)) {
        eras.add(body.eraId);
        xpDelta = body.xpReward ?? 75;
        pillarXp.history = (pillarXp.history ?? 0) + xpDelta;
        pillarXp.context = (pillarXp.context ?? 0) + 20;
      }
      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        today
      );
      await db
        .update(userProfiles)
        .set({
          completedErasJson: Array.from(eras),
          xp: profile.xp + xpDelta,
          pillarXpJson: pillarXp,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: streak.graceDays,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
    } else if (body.action === "complete_review") {
      const xpDelta = Math.min(body.cardsReviewed * 15, 150);
      const pillarXp = { ...(profile.pillarXpJson ?? {}) };
      pillarXp.context = (pillarXp.context ?? 0) + Math.round(xpDelta / 2);
      pillarXp.languages = (pillarXp.languages ?? 0) + (xpDelta - Math.round(xpDelta / 2));
      const streak = computeStreakUpdate(
        {
          streakCount: profile.streakCount,
          longestStreak: profile.longestStreak,
          graceDays: profile.graceDays,
          lastStudyDate: profile.lastStudyDate,
          studyDays: profile.studyDaysJson ?? [],
        },
        today
      );
      const nextGrace =
        body.cardsReviewed >= 5 ? Math.min(5, streak.graceDays + 1) : streak.graceDays;
      await db
        .update(userProfiles)
        .set({
          xp: profile.xp + xpDelta,
          pillarXpJson: pillarXp,
          streakCount: streak.streakCount,
          longestStreak: streak.longestStreak,
          graceDays: nextGrace,
          lastStudyDate: streak.lastStudyDate,
          studyDaysJson: streak.studyDays,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, userId));
    }

    const { state, newBadges } = await syncEarnedBadges(userId);
    return Response.json({
      mode: "cloud",
      state,
      newBadges: newBadges.map((b) => ({ id: b.id, name: b.name, bonusXp: b.bonusXp })),
    });
  } catch (err) {
    console.error("Update progress error:", err);
    return Response.json({ error: "Failed to save progress" }, { status: 500 });
  }
}
