import { NextRequest } from "next/server";
import {
  ARCHIVED_LESSONS,
  getLessonsByTrack,
  getTrackMeta,
  type TrackMeta,
} from "@/data/tracks";
import type { TrackId } from "@/lib/gamification";
import { buildTrackPdf, makeSafeFilename } from "@/lib/pdf";

export const dynamic = "force-dynamic";

const ARCHIVE_TRACK_META: TrackMeta = {
  id: "scholar",
  name: "Archive",
  tagline: "Archived & Alternate-Angle Bonus XP Lessons",
  pacing: "Self-Paced · Bonus XP Collection",
  description:
    "Earlier and alternate-angle lessons preserved during BereanQuest's chronological reorganization so every student can study them offline and earn full XP.",
  idealFor: "Learners exploring bonus word studies and additional historical angles.",
  color: "#B68A35",
  badge: "Archive",
  xpPerLessonRange: "185–275 XP",
  targetLessonCount: ARCHIVED_LESSONS.length,
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ track: string }> }
) {
  const { track } = await context.params;

  let meta: TrackMeta | undefined;
  let lessons;

  if (track === "archive") {
    meta = ARCHIVE_TRACK_META;
    lessons = ARCHIVED_LESSONS;
  } else {
    meta = getTrackMeta(track);
    if (!meta) {
      return Response.json({ error: "Track not found" }, { status: 404 });
    }
    lessons = getLessonsByTrack(meta.id as TrackId);
  }

  const bytes = await buildTrackPdf(meta, lessons);
  const filename = makeSafeFilename(
    `BereanQuest-${meta.name}-Track-All-${lessons.length}-Lessons.pdf`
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
