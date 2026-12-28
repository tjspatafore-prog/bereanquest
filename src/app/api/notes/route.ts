import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import { studyNotes } from "@/db/schema";
import { getServerSession } from "@/lib/auth";

const NoteUpsertSchema = z.object({
  id: z.string().min(1).max(120).optional(),
  refKey: z.string().min(1).max(160),
  title: z.string().min(1).max(160),
  content: z.string().min(1).max(20000),
});

export async function GET() {
  if (!isDatabaseConfigured()) return Response.json({ mode: "guest", notes: [] });
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) return Response.json({ mode: "guest", notes: [] });

  const db = getDb();
  const rows = await db
    .select()
    .from(studyNotes)
    .where(eq(studyNotes.userId, session.user.id));
  return Response.json({
    mode: "cloud",
    notes: rows
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .map((n) => ({
        id: n.id,
        refKey: n.refKey,
        title: n.title,
        content: n.content,
        updatedAt: n.updatedAt.toISOString(),
      })),
  });
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return Response.json({ mode: "guest" }, { status: 200 });
  }
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = NoteUpsertSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid note payload" }, { status: 400 });
  }

  const db = getDb();
  const isHighlight = parsed.data.refKey.startsWith("lesson-highlights:");
  const now = new Date();

  try {
    let existingRow: (typeof studyNotes.$inferSelect) | undefined;

    if (parsed.data.id) {
      const byId = await db
        .select()
        .from(studyNotes)
        .where(and(eq(studyNotes.id, parsed.data.id), eq(studyNotes.userId, session.user.id)))
        .limit(1);
      existingRow = byId[0];
    }

    if (!existingRow && isHighlight) {
      const byRef = await db
        .select()
        .from(studyNotes)
        .where(and(eq(studyNotes.userId, session.user.id), eq(studyNotes.refKey, parsed.data.refKey)))
        .limit(1);
      existingRow = byRef[0];
    }

    const id = existingRow ? existingRow.id : parsed.data.id || crypto.randomUUID();

    if (existingRow) {
      await db
        .update(studyNotes)
        .set({
          title: parsed.data.title,
          content: parsed.data.content,
          refKey: parsed.data.refKey,
          updatedAt: now,
        })
        .where(and(eq(studyNotes.id, id), eq(studyNotes.userId, session.user.id)));
    } else {
      await db.insert(studyNotes).values({
        id,
        userId: session.user.id,
        refKey: parsed.data.refKey,
        title: parsed.data.title,
        content: parsed.data.content,
        updatedAt: now,
      });
    }

    metric("bereanquest.journal.saved", 1, {
      outcome: "success",
      kind: isHighlight ? "highlight" : "note",
    });
    return Response.json({
      note: {
        id,
        refKey: parsed.data.refKey,
        title: parsed.data.title,
        content: parsed.data.content,
        updatedAt: now.toISOString(),
      },
    });
  } catch (err) {
    metric("bereanquest.journal.saved", 1, {
      outcome: "error",
      kind: isHighlight ? "highlight" : "note",
    });
    console.error("Save note error:", err);
    return Response.json({ error: "Failed to save note" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isDatabaseConfigured()) return Response.json({ mode: "guest" });
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });

  const db = getDb();
  await db
    .delete(studyNotes)
    .where(and(eq(studyNotes.id, id), eq(studyNotes.userId, session.user.id)));
  return Response.json({ ok: true });
}
