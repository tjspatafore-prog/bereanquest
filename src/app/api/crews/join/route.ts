import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import { crewMembers, crews } from "@/db/schema";
import { getServerSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const JoinCrewSchema = z.object({
  inviteCode: z.string().trim().min(3, "Enter a valid invite code.").max(24),
  displayName: z.string().trim().min(1, "Enter your first name or nickname.").max(40),
});

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ error: "Cloud account required for Crews." }, { status: 503, headers: NO_STORE_HEADERS });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Please sign in to join a Crew." }, { status: 401, headers: NO_STORE_HEADERS });
  }

  const parsed = JoinCrewSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid join request." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const db = getDb();
    const code = parsed.data.inviteCode.toUpperCase();
    const found = await db
      .select()
      .from(crews)
      .where(eq(crews.inviteCode, code))
      .limit(1);

    if (!found[0]) {
      return Response.json({ error: "No Crew found with that invite code." }, { status: 404, headers: NO_STORE_HEADERS });
    }

    await db
      .insert(crewMembers)
      .values({
        crewId: found[0].id,
        userId: session.user.id,
        displayName: parsed.data.displayName,
        role: "member",
      })
      .onConflictDoNothing();

    metric("bereanquest.crew.join", 1, { outcome: "success" });
    return Response.json(
      {
        joined: true,
        crew: {
          id: found[0].id,
          name: found[0].name,
          inviteCode: found[0].inviteCode,
        },
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    metric("bereanquest.crew.join", 1, { outcome: "error" });
    console.error("Join crew error:", err);
    return Response.json({ error: "Failed to join crew." }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
