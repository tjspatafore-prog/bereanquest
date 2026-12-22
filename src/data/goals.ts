export interface GoalPath {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badgeName: string;
  bonusXp: number;
  kind: "lessons" | "eras" | "topics" | "categories";
  requiredIds: string[];
  accentColor: string;
  href: string;
}

export const GOAL_PATHS: GoalPath[] = [
  {
    id: "goal-beginnings",
    title: "Beginnings of the Story",
    subtitle: "Beginner Unit 1 Goal",
    description:
      "Complete all 9 lessons of Genesis 1–11—the 7 days of creation, the Fall, Noah's flood, and the Tower of Babel.",
    badgeName: "Genesis Explorer",
    bonusXp: 400,
    kind: "lessons",
    requiredIds: [
      "beg-01-creation-days-1-4",
      "beg-02-creation-days-5-7",
      "beg-03-garden-of-eden",
      "beg-04-the-fall",
      "beg-05-first-gospel-promise",
      "beg-06-noah-ark",
      "beg-07-the-flood",
      "beg-08-rainbow-covenant",
      "beg-09-tower-of-babel",
    ],
    accentColor: "#2D6A4F",
    href: "/tracks/beginner",
  },
  {
    id: "goal-beginner-75",
    title: "Beginner Track Mastery",
    subtitle: "All 75 Beginner Lessons",
    description:
      "Journey from Genesis 1 all the way through Revelation 21 across all 75 bite-sized faith-foundation lessons.",
    badgeName: "Foundations Master",
    bonusXp: 2000,
    kind: "lessons",
    requiredIds: [
      "beg-01-creation-days-1-4",
      "beg-10-abraham-call",
      "beg-19-meant-for-good",
      "beg-22-passover-lamb",
      "beg-25-ten-commandments",
      "beg-30-samson-final-prayer",
      "beg-35-david-goliath-1",
      "beg-36-david-goliath-2",
      "beg-37-david-goliath-3",
      "beg-44-psalm-23",
      "beg-49-lions-den-2",
      "beg-51-jonah-mercy",
      "beg-52-birth-of-jesus",
      "beg-60-the-cross",
      "beg-61-resurrection",
      "beg-62-pentecost",
      "beg-67-romans-8",
      "beg-75-revelation-21",
    ],
    accentColor: "#B68A35",
    href: "/tracks/beginner",
  },
  {
    id: "goal-covenant-law",
    title: "Kings, Law & Covenant",
    subtitle: "Intermediate Path Goal",
    description:
      "Connect Passover, Leviticus holiness laws, Ruth, Elijah, Hezekiah, Nehemiah, and the Sermon on the Mount.",
    badgeName: "Covenant Keeper",
    bonusXp: 600,
    kind: "lessons",
    requiredIds: [
      "int-passover",
      "int-leviticus-atonement",
      "int-deuteronomy-shema",
      "int-ruth-redeemer",
      "int-elijah-carmel",
      "int-hezekiah-tunnel",
      "int-sermon-mount",
      "int-grace-ephesians",
    ],
    accentColor: "#2C3E6B",
    href: "/tracks/intermediate",
  },
  {
    id: "goal-prophets-hope",
    title: "Prophets & Messianic Hope",
    subtitle: "Advanced Path Goal",
    description:
      "Connect Isaiah 53, Jeremiah's New Covenant, Ezekiel's Dry Bones, Daniel 7, Habakkuk, Hebrews 9, and Romans 3.",
    badgeName: "Watchman of Hope",
    bonusXp: 750,
    kind: "lessons",
    requiredIds: [
      "adv-isaiah-53",
      "adv-jeremiah-31",
      "adv-ezekiel-37",
      "adv-daniel-7",
      "adv-habakkuk-faith",
      "adv-hebrews-9",
      "adv-romans-3",
    ],
    accentColor: "#8C4A32",
    href: "/tracks/advanced",
  },
  {
    id: "goal-original-languages",
    title: "Original Languages & Exegesis",
    subtitle: "Scholar Path Goal",
    description:
      "Complete key Hebrew & Greek exegesis modules from Bārāʾ and Ketef Hinnom to Logos, Hilastērion & New Creation.",
    badgeName: "Master Lexicographer",
    bonusXp: 1000,
    kind: "lessons",
    requiredIds: [
      "sch-deep-gen-1-aleph-tav",
      "sch-exo-34-chesed",
      "sch-num-6-aaronic",
      "sch-isa-6-holy",
      "sch-jhn-1-logos",
      "sch-rom-3-hilasterion",
      "sch-php-2-kenosis",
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
      "Mark complete at least 6 major eras of the biblical timeline—learning who overlapped with whom across history.",
    badgeName: "Keeper of the Timeline",
    bonusXp: 450,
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
      "Complete 4 foundational topical studies tracing Righteousness, the Blood, the Cross, and Faith across Scripture.",
    badgeName: "Theology Explorer",
    bonusXp: 400,
    kind: "topics",
    requiredIds: ["righteousness", "the-blood", "the-cross", "faith"],
    accentColor: "#3C5A99",
    href: "/topics",
  },
  {
    id: "goal-categories",
    title: "Master the 10 Divisions",
    subtitle: "Categorical Study Goal",
    description:
      "Study all 10 major categories of Scripture—from the Law and Minor Prophets to the Gospels and Epistles.",
    badgeName: "Whole Counsel Scholar",
    bonusXp: 750,
    kind: "categories",
    requiredIds: [
      "law",
      "judges-monarchy",
      "history",
      "wisdom",
      "major-prophets",
      "minor-prophets",
      "gospels",
      "acts",
      "pauline",
      "general-revelation",
    ],
    accentColor: "#3D6B59",
    href: "/categories",
  },
];

export function evaluateGoalProgress(
  goal: GoalPath,
  state: {
    completedLessons: Record<string, unknown>;
    completedEras: string[];
    completedTopics: string[];
    completedCategories?: string[];
    claimedGoals: string[];
  }
) {
  let completedCount = 0;
  for (const id of goal.requiredIds) {
    if (goal.kind === "lessons" && state.completedLessons[id]) completedCount++;
    if (goal.kind === "eras" && state.completedEras.includes(id)) completedCount++;
    if (goal.kind === "topics" && state.completedTopics.includes(id)) completedCount++;
    if (goal.kind === "categories" && state.completedCategories?.includes(id)) completedCount++;
  }
  const totalCount = goal.requiredIds.length;
  const pct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const isComplete = completedCount >= totalCount;
  const isClaimed = state.claimedGoals.includes(goal.id);
  return { completedCount, totalCount, pct, isComplete, isClaimed };
}
