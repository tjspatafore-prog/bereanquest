import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { desc, eq, gte, inArray } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import {
  crewEncouragements,
  crewMembers,
  crews,
  lessonCompletions,
} from "@/db/schema";
import { getServerSession } from "@/lib/auth";
import { CREW_PRESET_MAP, generateCrewInviteCode, type CrewPresetKey } from "@/data/crews";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const CreateCrewSchema = z.object({
  name: z.string().trim().min(2, "Crew name must be at least 2 characters.").max(60),
  displayName: z.string().trim().min(1, "Enter your first name or cabin nickname.").max(40),
  weeklyGoalQuests: z.number().int().min(1).max(500).optional(),
  codePrefix: z.string().trim().max(8).optional(),
});

export async function GET() {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest", crews: [] }, { headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ mode: "guest", crews: [] }, { headers: NO_STORE_HEADERS });
  }

  try {
    const db = getDb();
    const myMemberships = await db
      .select()
      .from(crewMembers)
      .where(eq(crewMembers.userId, session.user.id));

    if (myMemberships.length === 0) {
      return Response.json({ mode: "cloud", crews: [] }, { headers: NO_STORE_HEADERS });
    }

    const crewIds = myMemberships.map((m) => m.crewId);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [crewRows, allMembers, recentCheers] = await Promise.all([
      db.select().from(crews).where(inArray(crews.id, crewIds)),
      db.select().from(crewMembers).where(inArray(crewMembers.crewId, crewIds)),
      db
        .select()
        .from(crewEncouragements)
        .where(inArray(crewEncouragements.crewId, crewIds))
        .orderBy(desc(crewEncouragements.createdAt)),
    ]);

    const memberUserIds = Array.from(new Set(allMembers.map((m) => m.userId)));
    const weeklyCompletions =
      memberUserIds.length > 0
        ? await db
            .select({ userId: lessonCompletions.userId, completedAt: lessonCompletions.completedAt })
            .from(lessonCompletions)
            .where(gte(lessonCompletions.completedAt, weekAgo))
        : [];

    const weeklyCountByUser = new Map<string, number>();
    for (const c of weeklyCompletions) {
      if (memberUserIds.includes(c.userId)) {
        weeklyCountByUser.set(c.userId, (weeklyCountByUser.get(c.userId) ?? 0) + 1);
      }
    }

    const displayNameByCrewUser = new Map<string, string>();
    for (const m of allMembers) {
      displayNameByCrewUser.set(`${m.crewId}:${m.userId}`, m.displayName);
    }

    const payload = crewRows.map((crew) => {
      const members = allMembers
        .filter((m) => m.crewId === crew.id)
        .map((m) => ({
          id: m.userId === session.user.id ? "me" : `member-${m.id}`,
          displayName: m.displayName,
          role: m.role,
          isMe: m.userId === session.user.id,
          weeklyQuests: weeklyCountByUser.get(m.userId) ?? 0,
        }));
      const weeklyTotalQuests = members.reduce((sum, m) => sum + m.weeklyQuests, 0);
      const encouragements = recentCheers
        .filter((e) => e.crewId === crew.id)
        .slice(0, 20)
        .map((e) => {
          const preset = CREW_PRESET_MAP[e.presetKey as CrewPresetKey];
          return {
            id: e.id,
            fromName: displayNameByCrewUser.get(`${crew.id}:${e.fromUserId}`) ?? "A crew member",
            toName: e.toUserId
              ? displayNameByCrewUser.get(`${crew.id}:${e.toUserId}`) ?? "Everyone"
              : "Everyone",
            presetKey: e.presetKey,
            label: preset?.label ?? "Encouragement",
            message: preset?.message ?? "Praying for you today!",
            createdAt: e.createdAt.toISOString(),
          };
        });

      const myRole =
        myMemberships.find((m) => m.crewId === crew.id)?.role ?? "member";

      return {
        id: crew.id,
        name: crew.name,
        inviteCode: crew.inviteCode,
        weeklyGoalQuests: crew.weeklyGoalQuests,
        weeklyTotalQuests,
        myRole,
        memberCount: members.length,
        members,
        encouragements,
        createdAt: crew.createdAt.toISOString(),
      };
    });

    metric("bereanquest.crew.list", 1, { outcome: "success" });
    return Response.json({ mode: "cloud", crews: payload }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    metric("bereanquest.crew.list", 1, { outcome: "error" });
    console.error("Load crews error:", err);
    return Response.json({ error: "Failed to load crews" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ error: "Cloud account required for Crews." }, { status: 503, headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Please sign in to create a Crew." }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const parsed = CreateCrewSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid crew details." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const db = getDb();
    const crewId = crypto.randomUUID();
    const inviteCode = generateCrewInviteCode(parsed.data.codePrefix || parsed.data.name);

    const [created] = await db
      .insert(crews)
      .values({
        id: crewId,
        name: parsed.data.name,
        inviteCode,
        createdByUserId: session.user.id,
        weeklyGoalQuests: parsed.data.weeklyGoalQuests ?? 15,
      })
      .returning();

    await db.insert(crewMembers).values({
      crewId: created.id,
      userId: session.user.id,
      displayName: parsed.data.displayName,
      role: "leader",
    });

    metric("bereanquest.crew.create", 1, { outcome: "success" });
    return Response.json(
      {
        crew: {
          id: created.id,
          name: created.name,
          inviteCode: created.inviteCode,
          weeklyGoalQuests: created.weeklyGoalQuests,
        },
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.crew.create", 1, { outcome: "error" });
    console.error("Create crew error:", err);
    return Response.json({ error: "Failed to create crew." }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
