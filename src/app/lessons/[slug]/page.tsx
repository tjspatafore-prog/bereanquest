import { notFound } from "next/navigation";
import {
  getArchivedLessons,
  getLessonBySlug,
  getLessonsByTrack,
  getTrackMeta,
} from "@/data/tracks";
import { getChapterInterlinear, getLexiconEntry, getPassage, type LexiconEntry } from "@/lib/bsb";
import { LessonStudio, type LoadedPassageBlock } from "@/components/LessonStudio";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  const trackMeta = getTrackMeta(lesson.track);
  const trackLessons = lesson.archived
    ? getArchivedLessons(lesson.track)
    : getLessonsByTrack(lesson.track);
  const curIdx = trackLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = curIdx >= 0 ? trackLessons[curIdx + 1] ?? null : null;

  const lexicon: Record<string, LexiconEntry> = {};
  const passages: LoadedPassageBlock[] = [];

  for (const p of lesson.passages) {
    const data = getPassage(p.bookCode, p.chapter, p.startVerse, p.endVerse);
    const inter = getChapterInterlinear(p.bookCode, p.chapter);
    if (data) {
      if (inter?.lexicon) {
        Object.assign(lexicon, inter.lexicon);
      }
      passages.push({
        label: p.label,
        bookCode: data.meta.code,
        bookName: data.meta.name,
        chapter: data.chapter,
        verses: data.verses,
        interlinearTokens: inter?.tokens ?? {},
      });
    }
  }

  for (const code of lesson.featuredStrongs) {
    if (!lexicon[code]) {
      const entry = getLexiconEntry(code);
      if (entry) lexicon[code] = entry;
    }
  }

  return (
    <LessonStudio
      lesson={lesson}
      trackColor={trackMeta?.color ?? "#2C3E6B"}
      trackName={trackMeta?.name ?? lesson.track}
      trackLessonCount={trackLessons.length}
      passages={passages}
      lexicon={lexicon}
      nextLessonSlug={nextLesson?.slug ?? null}
      nextLessonTitle={nextLesson?.title ?? null}
    />
  );
}
