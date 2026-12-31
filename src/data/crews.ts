import type { Lesson } from "@/data/tracks/types";
import { getLessonLiveItOut } from "@/data/live-it-out";

export type CrewPresetKey =
  | "praying"
  | "keep_going"
  | "gods_got_you"
  | "proud_of_you"
  | "great_quest"
  | "grace_today";

export interface CrewEncouragementPreset {
  key: CrewPresetKey;
  label: string;
  message: string;
  icon: "heart" | "flame" | "shield" | "sparkles" | "award" | "sun";
  accentColor: string;
}

/**
 * Child-safe preset encouragements ONLY — zero open/free-text chat so
 * camp-to-home Crews remain completely safe for minors and youth groups.
 */
export const CREW_ENCOURAGEMENT_PRESETS: CrewEncouragementPreset[] = [
  {
    key: "praying",
    label: "Praying for you",
    message: "Praying for you today—you're not walking alone.",
    icon: "heart",
    accentColor: "#B68A35",
  },
  {
    key: "keep_going",
    label: "Keep going",
    message: "One small step at a time. Keep showing up!",
    icon: "flame",
    accentColor: "#8C4A32",
  },
  {
    key: "gods_got_you",
    label: "God's got you",
    message: "God's got you today—breathe and trust His peace.",
    icon: "shield",
    accentColor: "#2C3E6B",
  },
  {
    key: "proud_of_you",
    label: "Proud of you",
    message: "So proud of you for opening the Word today!",
    icon: "sparkles",
    accentColor: "#2D6A4F",
  },
  {
    key: "great_quest",
    label: "Great quest!",
    message: "Awesome job finishing a quest with the crew!",
    icon: "award",
    accentColor: "#6B4E71",
  },
  {
    key: "grace_today",
    label: "Grace for today",
    message: "Missed a day? Zero guilt—grace meets you right here.",
    icon: "sun",
    accentColor: "#3D6B59",
  },
];

export const CREW_PRESET_MAP: Record<CrewPresetKey, CrewEncouragementPreset> = Object.fromEntries(
  CREW_ENCOURAGEMENT_PRESETS.map((p) => [p.key, p])
) as Record<CrewPresetKey, CrewEncouragementPreset>;

export function generateCrewInviteCode(prefix = "CREW"): string {
  const cleanPrefix = prefix
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6) || "CREW";
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${cleanPrefix}-${suffix}`;
}

export interface CounselorDiscussionCard {
  lessonId: string;
  lessonTitle: string;
  passageSummary: string;
  estimatedMinutes: number;
  storyFocus: string;
  discussionQuestions: [string, string];
  godCharacterTakeaway: string;
  closingPrayer: string;
  liveItOut: string;
}

/**
 * Generates a ready-to-lead cabin / small-group discussion card from any lesson
 * so counselors can teach right from BereanQuest during camp and kids see the
 * exact same flow when they get home.
 */
export function buildCounselorDiscussionCard(lesson: Lesson): CounselorDiscussionCard {
  const passageSummary = lesson.passages.map((p) => p.label).join(" · ");
  const storyFocus =
    lesson.beginnerGuide?.beforeYouRead ||
    lesson.subtitle ||
    lesson.historicalContext.setting;

  const firstAttr = lesson.godCharacterRecap.attributes[0] ?? "faithful";
  const q1 =
    lesson.beginnerGuide?.beats?.[0]?.quickCheck?.question ||
    `What moment in "${lesson.title}" stood out to you most, and why?`;
  const q2 = `This passage shows God is ${firstAttr.toLowerCase()}. Where do you need to trust that about Him back home this week?`;

  const liveItOut = getLessonLiveItOut(lesson);

  return {
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    passageSummary,
    estimatedMinutes: Math.max(8, Math.min(20, lesson.estimatedMinutes + 3)),
    storyFocus,
    discussionQuestions: [q1, q2],
    godCharacterTakeaway: `${lesson.godCharacterRecap.headline} — ${lesson.godCharacterRecap.summary}`,
    closingPrayer: `Lord, thank You for showing us today that You are ${lesson.godCharacterRecap.attributes.slice(0, 2).join(" and ").toLowerCase() || "faithful and near"}. Help every person in this group remember Your Word this week and walk in Your peace. Amen.`,
    liveItOut,
  };
}
