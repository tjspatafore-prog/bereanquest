import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { getChapter, getChapterInterlinear } from "@/lib/bsb";

export async function GET(req: NextRequest) {
  const startedAt = performance.now();
  const { searchParams } = new URL(req.url);
  const book = searchParams.get("book") || "GEN";
  const chapterParam = Number(searchParams.get("chapter") || "1");
  const wantInterlinear = searchParams.get("interlinear") === "1";

  if (!Number.isFinite(chapterParam) || chapterParam < 1) {
    metric("bereanquest.bible.chapter_ms", performance.now() - startedAt, { outcome: "invalid" });
    return Response.json({ error: "Invalid chapter number" }, { status: 400 });
  }

  try {
    const ch = getChapter(book, chapterParam);
    if (!ch) {
      metric("bereanquest.bible.chapter_ms", performance.now() - startedAt, { outcome: "not_found" });
      return Response.json({ error: "Passage not found" }, { status: 404 });
    }

    const interlinear = wantInterlinear ? getChapterInterlinear(ch.meta.code, chapterParam) : null;
    metric("bereanquest.bible.chapter_ms", performance.now() - startedAt, {
      outcome: "success",
      mode: wantInterlinear ? "interlinear" : "plain",
    });

    return Response.json({
      book: ch.meta,
      chapter: ch.chapter,
      verses: ch.verses,
      interlinear,
    });
  } catch (err) {
    metric("bereanquest.bible.chapter_ms", performance.now() - startedAt, { outcome: "error" });
    console.error("Chapter API error:", err);
    return Response.json({ error: "Failed to load chapter" }, { status: 500 });
  }
}
