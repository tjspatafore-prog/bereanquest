import { NextRequest } from "next/server";
import { z } from "zod";
import { buildJournalPdf } from "@/lib/pdf";

export const dynamic = "force-dynamic";

const JournalExportSchema = z.object({
  notes: z
    .array(
      z.object({
        title: z.string().max(200),
        refKey: z.string().max(120).default("general"),
        content: z.string().max(20000),
        updatedAt: z.string().max(64).default(""),
        tags: z.array(z.string().max(40)).max(20).optional(),
        pinned: z.boolean().optional(),
      })
    )
    .max(500),
  bookmarks: z
    .array(
      z.object({
        label: z.string().max(120),
        bookCode: z.string().max(16),
        chapter: z.number().int().min(1).max(200),
        verse: z.number().int().min(1).max(200),
      })
    )
    .max(500)
    .default([]),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = JournalExportSchema.safeParse(json);
    if (!parsed.success) {
      return Response.json({ error: "Invalid journal export payload" }, { status: 400 });
    }

    const bytes = await buildJournalPdf(parsed.data.notes, parsed.data.bookmarks);
    return new Response(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="BereanQuest-Study-Journal.pdf"',
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    console.error("Journal PDF export error:", err);
    return Response.json({ error: "Failed to build journal PDF" }, { status: 500 });
  }
}
