import { MORNING_DEVOTIONALS, getTodaysDevotional } from "@/data/devotionals";
import { MOOD_REFUGE_ITEMS } from "@/data/mood-refuge";
import { getPassage } from "@/lib/bsb";
import { fetchPhanerosisDaily } from "@/lib/phanerosis";
import {
  DevotionalHubClient,
  type ResolvedDevotional,
  type ResolvedMoodItem,
} from "@/components/DevotionalHubClient";

export const dynamic = "force-dynamic";

export default async function DevotionalPage({
  searchParams,
}: {
  searchParams: Promise<{ mood?: string; mode?: string }>;
}) {
  const sp = await searchParams;
  const todays = getTodaysDevotional();
  const todayIndex = Math.max(
    0,
    MORNING_DEVOTIONALS.findIndex((d) => d.id === todays.id)
  );

  const resolvedDevotionals: ResolvedDevotional[] = MORNING_DEVOTIONALS.map((d) => {
    const p = getPassage(
      d.anchorRef.bookCode,
      d.anchorRef.chapter,
      d.anchorRef.startVerse,
      d.anchorRef.endVerse
    );
    const verseText = p ? p.verses.map((v) => v.t).join(" ") : "";
    return { ...d, verseText };
  });

  const resolvedMoods: ResolvedMoodItem[] = MOOD_REFUGE_ITEMS.map((m) => ({
    ...m,
    cards: m.cards.map((c) => {
      const p = getPassage(
        c.anchorRef.bookCode,
        c.anchorRef.chapter,
        c.anchorRef.startVerse,
        c.anchorRef.endVerse
      );
      const verseText = p ? p.verses.map((v) => v.t).join(" ") : "";
      return { ...c, verseText };
    }),
  }));

  const phanerosisDaily = await fetchPhanerosisDaily();
  const initialMode =
    sp.mode === "phanerosis"
      ? "phanerosis"
      : sp.mode === "spark"
      ? "spark"
      : undefined;

  return (
    <DevotionalHubClient
      devotionals={resolvedDevotionals}
      todayIndex={todayIndex}
      moods={resolvedMoods}
      phanerosisDaily={phanerosisDaily}
      initialMood={sp.mood}
      initialMode={initialMode}
    />
  );
}
