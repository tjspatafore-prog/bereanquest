import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { and, eq, gte } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import { crewEncouragements, crewMembers } from "@/db/schema";
import { getServerSession } from "@/lib/auth";
import { CREW_PRESET_MAP } from "@/data/crews";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const EncourageSchema = z.object({
  crewId: z.string().min(1).max(120),
  presetKey: z.enum([
    "praying",
    "keep_going",
    "gods_got_you",
    "proud_of_you",
    "great_quest",
    "grace_today",
  ]),
  toUserId: z.string().min(1).max(120).optional(),
});

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ error: "Cloud account required." }, { status: 503, headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const parsed = EncourageSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid encouragement preset." }, { status: 400, headers: NO_STORE_HEADERS });
  }

  try {
    const db = getDb();
    const membership = await db
      .select()
      .from(crewMembers)
      .where(
        and(
          eq(crewMembers.crewId, parsed.data.crewId),
          eq(crewMembers.userId, session.user.id)
        )
      )
      .limit(1);
    if (!membership[0]) {
      return Response.json({ error: "Not a member of this Crew." }, { status: 403, headers: NO_STORE_HEADERS });
    }

    // Soft anti-spam limit: max 10 preset cheers per hour per user
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentSent = await db
      .select({ id: crewEncouragements.id })
      .from(crewEncouragements)
      .where(
        and(
          eq(crewEncouragements.fromUserId, session.user.id),
          gte(crewEncouragements.createdAt, oneHourAgo)
        )
      );
    if (recentSent.length >= 10) {
      return Response.json(
        { error: "You've sent plenty of cheers this hour—check back soon!" },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }

    const id = crypto.randomUUID();
    const now = new Date();
    await db.insert(crewEncouragements).values({
      id,
      crewId: parsed.data.crewId,
      fromUserId: session.user.id,
      toUserId: parsed.data.toUserId ?? null,
      presetKey: parsed.data.presetKey,
      createdAt: now,
    });

    const preset = CREW_PRESET_MAP[parsed.data.presetKey];
    metric("bereanquest.crew.encourage", 1, {
      preset: parsed.data.presetKey,
      outcome: "success",
    });
    return Response.json(
      {
        encouragement: {
          id,
          presetKey: parsed.data.presetKey,
          label: preset.label,
          message: preset.message,
          createdAt: now.toISOString(),
        },
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.crew.encourage", 1, {
      preset: parsed.data.presetKey,
      outcome: "error",
    });
    console.error("Crew encourage error:", err);
    return Response.json({ error: "Failed to send encouragement." }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
