import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import { prayerStones, userProfiles } from "@/db/schema";
import { getServerSession } from "@/lib/auth";
import { evaluateNewBadges } from "@/lib/gamification";
import {
  goalCompletions,
  lessonCompletions,
  studyNotes,
  unlockedFieldGuide,
  verseBookmarks,
} from "@/db/schema";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const CreatePrayerSchema = z.object({
  id: z.string().min(1).max(120).optional(),
  title: z.string().trim().min(1, "Please add a short title.").max(140),
  requestText: z.string().trim().min(1, "Please write your prayer.").max(4000),
});

const UpdatePrayerSchema = z.object({
  id: z.string().min(1).max(120),
  title: z.string().trim().min(1).max(140).optional(),
  requestText: z.string().trim().min(1).max(4000).optional(),
  answered: z.boolean().optional(),
  answeredNote: z.string().trim().max(2000).nullable().optional(),
});

function serializePrayer(row: typeof prayerStones.$inferSelect) {
  return {
    id: row.id,
    title: row.title,
    requestText: row.requestText,
    answered: row.answered,
    answeredNote: row.answeredNote ?? null,
    answeredAt: row.answeredAt ? row.answeredAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function checkPrayerBadges(userId: string) {
  const db = getDb();
  const [profileRows, lessons, notes, prayers] = await Promise.all([
    db.select().from(userProfiles).where(eq(userProfiles.userId, userId)).limit(1),
    db.select().from(lessonCompletions).where(eq(lessonCompletions.userId, userId)),
    db.select().from(studyNotes).where(eq(studyNotes.userId, userId)),
    db.select().from(prayerStones).where(eq(prayerStones.userId, userId)),
  ]);
  const profile = profileRows[0];
  if (!profile) return [];
  const completedLessons: Record<
    string,
    { lessonId: string; trackId: "beginner" | "intermediate" | "advanced" | "scholar" | "word-study"; quizScore: number; quizTotal: number; xpEarned: number; completedAt: string }
  > = {};
  for (const r of lessons) {
    completedLessons[r.lessonId] = {
      lessonId: r.lessonId,
      trackId: r.trackId as "beginner",
      quizScore: r.quizScore,
      quizTotal: r.quizTotal,
      xpEarned: r.xpEarned,
      completedAt: r.completedAt.toISOString(),
    };
  }
  const { newBadges, totalBonusXp } = evaluateNewBadges({
    streakCount: profile.streakCount,
    longestStreak: profile.longestStreak,
    completedLessons,
    dailyLessonCounts: profile.dailyLessonCountsJson ?? {},
    perfectQuizzesCount: profile.perfectQuizzesCount ?? 0,
    completedTopics: profile.completedTopicsJson ?? [],
    completedCategories: profile.completedCategoriesJson ?? [],
    completedEras: profile.completedErasJson ?? [],
    notes: notes.map((n) => ({
      id: n.id,
      refKey: n.refKey,
      title: n.title,
      content: n.content,
      updatedAt: n.updatedAt.toISOString(),
    })),
    earnedBadges: profile.earnedBadgesJson ?? [],
    completedDevotionals: profile.completedDevotionalsJson ?? [],
    completedLiveItOut: profile.completedLiveItOutJson ?? [],
    prayerStones: prayers.map(serializePrayer),
  });
  if (newBadges.length > 0) {
    await db
      .update(userProfiles)
      .set({
        earnedBadgesJson: Array.from(
          new Set([...(profile.earnedBadgesJson ?? []), ...newBadges.map((b) => b.id)])
        ),
        xp: profile.xp + totalBonusXp,
        updatedAt: new Date(),
      })
      .where(eq(userProfiles.userId, userId));
  }
  // Keep unused imports silent-safe note
  void goalCompletions;
  void unlockedFieldGuide;
  void verseBookmarks;
  return newBadges.map((b) => ({ id: b.id, name: b.name, bonusXp: b.bonusXp }));
}

export async function GET() {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest", prayers: [] }, { headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ mode: "guest", prayers: [] }, { headers: NO_STORE_HEADERS });
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(prayerStones)
      .where(eq(prayerStones.userId, session.user.id))
      .orderBy(desc(prayerStones.updatedAt));
    metric("bereanquest.prayer.action", 1, { action: "list", outcome: "success" });
    return Response.json(
      { mode: "cloud", prayers: rows.map(serializePrayer) },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.prayer.action", 1, { action: "list", outcome: "error" });
    console.error("Load prayers error:", err);
    return Response.json({ error: "Failed to load prayers" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest" }, { status: 200, headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }
  const parsed = CreatePrayerSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid prayer payload" }, { status: 400, headers: NO_STORE_HEADERS });
  }
  try {
    const db = getDb();
    const now = new Date();
    const id = parsed.data.id || crypto.randomUUID();
    const [created] = await db
      .insert(prayerStones)
      .values({
        id,
        userId: session.user.id,
        title: parsed.data.title,
        requestText: parsed.data.requestText,
        answered: false,
        answeredNote: null,
        answeredAt: null,
        createdAt: now,
        updatedAt: now,
      })
      .returning();
    metric("bereanquest.prayer.action", 1, { action: "create", outcome: "success" });
    return Response.json({ prayer: serializePrayer(created) }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    metric("bereanquest.prayer.action", 1, { action: "create", outcome: "error" });
    console.error("Create prayer error:", err);
    return Response.json({ error: "Failed to save prayer" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest" }, { status: 200, headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }
  const parsed = UpdatePrayerSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid update payload" }, { status: 400, headers: NO_STORE_HEADERS });
  }
  try {
    const db = getDb();
    const existingRows = await db
      .select()
      .from(prayerStones)
      .where(and(eq(prayerStones.id, parsed.data.id), eq(prayerStones.userId, session.user.id)))
      .limit(1);
    const existing = existingRows[0];
    if (!existing) {
      return Response.json({ error: "Prayer stone not found" }, { status: 404, headers: NO_STORE_HEADERS });
    }
    const now = new Date();
    const nextAnswered = parsed.data.answered ?? existing.answered;
    const [updated] = await db
      .update(prayerStones)
      .set({
        title: parsed.data.title ?? existing.title,
        requestText: parsed.data.requestText ?? existing.requestText,
        answered: nextAnswered,
        answeredNote:
          parsed.data.answeredNote !== undefined ? parsed.data.answeredNote : existing.answeredNote,
        answeredAt: nextAnswered ? existing.answeredAt ?? now : null,
        updatedAt: now,
      })
      .where(and(eq(prayerStones.id, parsed.data.id), eq(prayerStones.userId, session.user.id)))
      .returning();

    const newBadges = nextAnswered ? await checkPrayerBadges(session.user.id) : [];
    metric("bereanquest.prayer.action", 1, {
      action: nextAnswered && !existing.answered ? "answered" : "update",
      outcome: "success",
    });
    return Response.json(
      { prayer: serializePrayer(updated), newBadges },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.prayer.action", 1, { action: "update", outcome: "error" });
    console.error("Update prayer error:", err);
    return Response.json({ error: "Failed to update prayer" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest" }, { headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }
  const id = new URL(req.url).searchParams.get("id");
  if (!id) {
    return Response.json({ error: "Missing id" }, { status: 400, headers: NO_STORE_HEADERS });
  }
  try {
    const db = getDb();
    await db
      .delete(prayerStones)
      .where(and(eq(prayerStones.id, id), eq(prayerStones.userId, session.user.id)));
    metric("bereanquest.prayer.action", 1, { action: "delete", outcome: "success" });
    return Response.json({ ok: true }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    metric("bereanquest.prayer.action", 1, { action: "delete", outcome: "error" });
    console.error("Delete prayer error:", err);
    return Response.json({ error: "Failed to delete prayer" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
