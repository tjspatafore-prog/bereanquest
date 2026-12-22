import { NextRequest } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { ensureDatabaseSchema, getDb, isDatabaseConfigured } from "@/db";
import { verseBookmarks } from "@/db/schema";
import { getServerSession } from "@/lib/auth";

const BookmarkSchema = z.object({
  bookCode: z.string().min(2).max(10),
  chapter: z.number().int().min(1).max(200),
  verse: z.number().int().min(1).max(200),
  label: z.string().max(120).optional(),
});

export async function GET() {
  if (!isDatabaseConfigured()) return Response.json({ mode: "guest", bookmarks: [] });
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) return Response.json({ mode: "guest", bookmarks: [] });

  const db = getDb();
  const rows = await db
    .select()
    .from(verseBookmarks)
    .where(eq(verseBookmarks.userId, session.user.id));

  return Response.json({
    mode: "cloud",
    bookmarks: rows.map((b) => ({
      id: String(b.id),
      bookCode: b.bookCode,
      chapter: b.chapter,
      verse: b.verse,
      label: b.label,
      createdAt: b.createdAt.toISOString(),
    })),
  });
}

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) return Response.json({ mode: "guest" });
  await ensureDatabaseSchema();
  const session = await getServerSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = BookmarkSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid bookmark payload" }, { status: 400 });
  }

  const db = getDb();
  const { bookCode, chapter, verse, label } = parsed.data;
  const existing = await db
    .select()
    .from(verseBookmarks)
    .where(
      and(
        eq(verseBookmarks.userId, session.user.id),
        eq(verseBookmarks.bookCode, bookCode),
        eq(verseBookmarks.chapter, chapter),
        eq(verseBookmarks.verse, verse)
      )
    )
    .limit(1);

  if (existing[0]) {
    await db
      .delete(verseBookmarks)
      .where(eq(verseBookmarks.id, existing[0].id));
    return Response.json({ removed: true, id: String(existing[0].id) });
  }

  const [created] = await db
    .insert(verseBookmarks)
    .values({
      userId: session.user.id,
      bookCode,
      chapter,
      verse,
      label: label || `${bookCode} ${chapter}:${verse}`,
    })
    .returning();

  return Response.json({
    removed: false,
    bookmark: {
      id: String(created.id),
      bookCode: created.bookCode,
      chapter: created.chapter,
      verse: created.verse,
      label: created.label,
      createdAt: created.createdAt.toISOString(),
    },
  });
}
