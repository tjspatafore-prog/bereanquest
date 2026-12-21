import type { PillarId, TrackId } from "@/lib/gamification";

export interface TrackMeta {
  id: TrackId;
  name: string;
  tagline: string;
  pacing: string;
  description: string;
  idealFor: string;
  color: string;
  badge: string;
  xpPerLessonRange: string;
  targetLessonCount: number;
}

export const TRACKS: TrackMeta[] = [
  {
    id: "beginner",
    name: "Beginner",
    tagline: "Core Stories, God's Character & Big-Picture Faith",
    pacing: "Bite-Sized · ~10–20 Verses / Lesson",
    description:
      "75 complete lessons walking from the 7 days of creation and the Fall through Noah, Babel, Abraham, Isaac, Jacob, Joseph, Moses, Joshua, Samson, Samuel, Saul & David, Job, Esther, Psalms, Proverbs, Daniel, Jonah, the Gospels, Acts, Romans, Paul, John, and Revelation—each ending with a recap of God's character!",
    idealFor: "New readers, returning learners, families, and anyone building a rock-solid faith foundation.",
    color: "#2D6A4F",
    badge: "75 Lessons Live",
    xpPerLessonRange: "100–130 XP",
    targetLessonCount: 75,
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "Covenant, Law & Historical Context",
    pacing: "Steady · Multi-Chapter Context",
    description:
      "Connect the dots between Old Testament foundations and the world of Jesus—Passover, major Leviticus laws, Judges, Elijah & Elisha, prophets, parables, and the Early Church.",
    idealFor: "Students familiar with major stories who want cultural, geographic, and covenant clarity.",
    color: "#2C3E6B",
    badge: "105 Live · Growing to 150",
    xpPerLessonRange: "145–175 XP",
    targetLessonCount: 150,
  },
  {
    id: "advanced",
    name: "Advanced",
    tagline: "Prophecy, Hermeneutics & Cross-Testament Links",
    pacing: "Deep · Theological Synthesis",
    description:
      "Trace messianic prophecies, apocalyptic symbolism, and New Testament theological arguments grounded in empires, archaeology, and literary context.",
    idealFor: "Committed students ready for rigorous theological synthesis and sound interpretation.",
    color: "#8C4A32",
    badge: "90 Live · Growing to 300",
    xpPerLessonRange: "185–220 XP",
    targetLessonCount: 300,
  },
  {
    id: "scholar",
    name: "Scholar",
    tagline: "Hebrew, Aramaic & Greek Exegesis",
    pacing: "Intensive · Word-by-Word",
    description:
      "Dive into original-language roots, morphology, temple cosmology, and ancient Near Eastern parallels directly through the BSB Hebrew & Greek interlinear.",
    idealFor: "Deep-dive learners, teachers, and future theologians hungry for original-text precision.",
    color: "#B68A35",
    badge: "56 Live · Growing to 500",
    xpPerLessonRange: "235–275 XP",
    targetLessonCount: 500,
  },
];

export interface LessonContextChip {
  label: string;
  kind: "measure" | "geography" | "culture" | "archaeology" | "word";
  detail: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonPassageRef {
  label: string;
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
}

export interface GodCharacterRecap {
  headline: string;
  attributes: string[];
  summary: string;
}

export interface Lesson {
  id: string;
  slug: string;
  track: TrackId;
  unit: string;
  order: number;
  arcName?: string;
  arcPart?: string;
  title: string;
  subtitle: string;
  xpReward: number;
  pillar: PillarId;
  estimatedMinutes: number;
  passages: LessonPassageRef[];
  historicalContext: {
    era: string;
    date: string;
    author: string;
    region: string;
    setting: string;
    archaeologyNote: string;
    culturalInsights: string[];
  };
  contextChips: LessonContextChip[];
  verseCommentary: { ref: string; note: string }[];
  featuredStrongs: string[];
  godCharacterRecap: GodCharacterRecap;
  quiz: QuizQuestion[];
  reflectionPrompt: string;
  unlocksFieldGuideIds: string[];
}
