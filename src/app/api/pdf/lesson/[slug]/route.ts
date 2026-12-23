import { NextRequest } from "next/server";
import { getLessonBySlug, getTrackMeta } from "@/data/tracks";
import { buildLessonPdf, makeSafeFilename } from "@/lib/pdf";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return Response.json({ error: "Lesson not found" }, { status: 404 });
  }

  const trackMeta = getTrackMeta(lesson.track);
  const bytes = await buildLessonPdf(lesson, trackMeta);
  const orderPad = String(lesson.order).padStart(3, "0");
  const filename = makeSafeFilename(
    `BereanQuest-${trackMeta?.name ?? lesson.track}-Lesson-${orderPad}-${lesson.slug}.pdf`
  );

  return new Response(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
