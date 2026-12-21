import { notFound } from "next/navigation";
import { getTopicBySlug } from "@/data/topics";
import { getPassage } from "@/lib/bsb";
import { TopicWalkthrough } from "@/components/TopicWalkthrough";

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const loadedStops = topic.stops.map((s) => {
    const p = getPassage(s.bookCode, s.chapter, s.startVerse, s.endVerse);
    return {
      refLabel: s.refLabel,
      bookCode: s.bookCode,
      chapter: s.chapter,
      insight: s.insight,
      verses: p?.verses ?? [],
    };
  });

  return <TopicWalkthrough topic={topic} loadedStops={loadedStops} />;
}
