export interface GoalPath {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badgeName: string;
  bonusXp: number;
  kind: "lessons" | "eras" | "topics";
  requiredIds: string[];
  accentColor: string;
  href: string;
}

export const GOAL_PATHS: GoalPath[] = [
  {
    id: "goal-foundations",
    title: "Foundations of the Story",
    subtitle: "Beginner Track Goal",
    description:
      "Walk through the key chapters from Creation to the Spirit-filled life—including the iconic stories of Saul, David, and Psalm 23.",
    badgeName: "Cornerstone Builder",
    bonusXp: 350,
    kind: "lessons",
    requiredIds: [
      "beg-creation",
      "beg-abraham",
      "beg-saul-david",
      "beg-psalm-23",
      "beg-jesus-nicodemus",
      "beg-life-in-spirit",
    ],
    accentColor: "#2D6A4F",
    href: "/tracks/beginner",
  },
  {
    id: "goal-covenant-law",
    title: "Kings, Law & Covenant",
    subtitle: "Intermediate Track Goal",
    description:
      "Understand the Passover, Leviticus holiness laws that shaped Jesus' world, Elijah on Carmel, and the Sermon on the Mount.",
    badgeName: "Covenant Keeper",
    bonusXp: 450,
    kind: "lessons",
    requiredIds: [
      "int-passover",
      "int-leviticus-atonement",
      "int-deborah",
      "int-elijah-carmel",
      "int-sermon-mount",
      "int-grace-ephesians",
    ],
    accentColor: "#2C3E6B",
    href: "/tracks/intermediate",
  },
  {
    id: "goal-prophets-hope",
    title: "Prophets & Messianic Hope",
    subtitle: "Advanced Track Goal",
    description:
      "Connect Isaiah's Suffering Servant, Daniel's Son of Man, Jonah's mercy, Hebrews' High Priest, and Romans 3 justification.",
    badgeName: "Watchman of Hope",
    bonusXp: 550,
    kind: "lessons",
    requiredIds: [
      "adv-isaiah-53",
      "adv-daniel-7",
      "adv-jonah",
      "adv-hebrews-9",
      "adv-romans-3",
    ],
    accentColor: "#8C4A32",
    href: "/tracks/advanced",
  },
  {
    id: "goal-original-languages",
    title: "Original Languages & Exegesis",
    subtitle: "Scholar Track Goal",
    description:
      "Complete all five deep Hebrew & Greek exegesis modules: Bara, Chesed & Berith, Logos, Hilasterion, and New Creation temple theology.",
    badgeName: "Master Lexicographer",
    bonusXp: 700,
    kind: "lessons",
    requiredIds: [
      "sch-gen-1-bara",
      "sch-exo-34-chesed",
      "sch-jhn-1-logos",
      "sch-rom-3-hilasterion",
      "sch-rev-21-temple",
    ],
    accentColor: "#B68A35",
    href: "/tracks/scholar",
  },
  {
    id: "goal-redemptive-timeline",
    title: "Walk the Redemptive Timeline",
    subtitle: "Chronological Goal",
    description:
      "Explore and mark complete at least 6 major eras of the biblical timeline—learning who overlapped with whom across history.",
    badgeName: "Keeper of the Timeline",
    bonusXp: 400,
    kind: "eras",
    requiredIds: [
      "creation-patriarchs",
      "exodus-wilderness",
      "united-kingdom",
      "divided-kingdom",
      "life-of-christ",
      "consummation",
    ],
    accentColor: "#6B4E71",
    href: "/chronological",
  },
  {
    id: "goal-core-themes",
    title: "Heart of the Gospel Topics",
    subtitle: "Topical Mastery Goal",
    description:
      "Complete 4 foundational topical studies tracing Righteousness, the Blood, the Cross, and Faith across both Testaments.",
    badgeName: "Theology Explorer",
    bonusXp: 350,
    kind: "topics",
    requiredIds: ["righteousness", "the-blood", "the-cross", "faith"],
    accentColor: "#3C5A99",
    href: "/topics",
  },
];

export function evaluateGoalProgress(
  goal: GoalPath,
  state: {
    completedLessons: Record<string, unknown>;
    completedEras: string[];
    completedTopics: string[];
    claimedGoals: string[];
  }
) {
  let completedCount = 0;
  for (const id of goal.requiredIds) {
    if (goal.kind === "lessons" && state.completedLessons[id]) completedCount++;
    if (goal.kind === "eras" && state.completedEras.includes(id)) completedCount++;
    if (goal.kind === "topics" && state.completedTopics.includes(id)) completedCount++;
  }
  const totalCount = goal.requiredIds.length;
  const pct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const isComplete = completedCount >= totalCount;
  const isClaimed = state.claimedGoals.includes(goal.id);
  return { completedCount, totalCount, pct, isComplete, isClaimed };
}
