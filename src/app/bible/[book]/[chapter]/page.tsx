import { notFound } from "next/navigation";
import { getChapter, getChapterInterlinear, getManifest } from "@/lib/bsb";
import { BibleReaderClient } from "@/components/BibleReaderClient";

export default async function BibleChapterPage({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>;
}) {
  const { book, chapter } = await params;
  const chNum = Number(chapter);
  if (!Number.isFinite(chNum) || chNum < 1) notFound();

  const data = getChapter(book, chNum);
  if (!data) notFound();

  const inter = getChapterInterlinear(data.meta.code, chNum);
  const manifest = getManifest();
  const idx = manifest.books.findIndex((b) => b.code === data.meta.code);

  let prevHref: string | null = null;
  if (chNum > 1) {
    prevHref = `/bible/${data.meta.code}/${chNum - 1}`;
  } else if (idx > 0) {
    const prevBook = manifest.books[idx - 1];
    prevHref = `/bible/${prevBook.code}/${prevBook.chapters}`;
  }

  let nextHref: string | null = null;
  if (chNum < data.meta.chapters) {
    nextHref = `/bible/${data.meta.code}/${chNum + 1}`;
  } else if (idx >= 0 && idx < manifest.books.length - 1) {
    const nextBook = manifest.books[idx + 1];
    nextHref = `/bible/${nextBook.code}/1`;
  }

  return (
    <BibleReaderClient
      book={data.meta}
      chapter={chNum}
      verses={data.verses}
      interlinearTokens={inter?.tokens ?? {}}
      lexicon={inter?.lexicon ?? {}}
      prevHref={prevHref}
      nextHref={nextHref}
    />
  );
}
