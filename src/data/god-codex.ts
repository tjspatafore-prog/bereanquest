import type { Lesson } from "@/data/tracks/types";

export interface GodCodexCard {
  id: string;
  name: string;
  subtitle: string;
  accentColor: string;
  category: "Heart" | "Power" | "Covenant" | "Presence";
  anchorRef: {
    label: string;
    bookCode: string;
    chapter: number;
    verse: number;
  };
  whatItMeansForYou: string;
  matchKeywords: string[];
}

/**
 * 30 canonical "Who God Is" collectible archetype cards.
 * Every raw `godCharacterRecap.attributes` entry across all 1,055 lessons
 * normalizes cleanly into one or more of these cards.
 */
export const GOD_CODEX_CARDS: GodCodexCard[] = [
  // Heart (8)
  {
    id: "running-father",
    name: "Running Father",
    subtitle: "Welcomes you back before you finish apologizing",
    accentColor: "#B68A35",
    category: "Heart",
    anchorRef: { label: "Luke 15:20", bookCode: "LUK", chapter: 15, verse: 20 },
    whatItMeansForYou: "No matter how far you have wandered or what shame you carry, God is not waiting with arms crossed—He runs toward you with grace.",
    matchKeywords: ["running", "welcom", "prodigal", "father", "adopt", "embrac", "reconcil", "approach", "hospital", "inviting", "accessible", "seeking"],
  },
  {
    id: "merciful",
    name: "Rich in Mercy",
    subtitle: "Gives compassion instead of the punishment we earned",
    accentColor: "#2D6A4F",
    category: "Heart",
    anchorRef: { label: "Ephesians 2:4", bookCode: "EPH", chapter: 2, verse: 4 },
    whatItMeansForYou: "God never gets tired of showing mercy. His compassion is bigger than your worst mistake.",
    matchKeywords: ["merc", "compassion", "tender", "pity", "kind", "sympath", "gentle", "soft", "clement", "lenient", "care", "loving", "love"],
  },
  {
    id: "forgiving-redeemer",
    name: "Debt-Canceler",
    subtitle: "Wipes the record clean at the cross",
    accentColor: "#8C4A32",
    category: "Heart",
    anchorRef: { label: "Colossians 2:14", bookCode: "COL", chapter: 2, verse: 14 },
    whatItMeansForYou: "Jesus did not leave a single charge hanging over your head. Forgiven means truly free.",
    matchKeywords: ["forgiv", "debt", "pardon", "atone", "redemp", "redeem", "ransom", "cancel", "cleans", "wash", "purif", "expat", "propiti", "absolv", "guilt"],
  },
  {
    id: "patient",
    name: "Slow to Anger",
    subtitle: "Holds steady when we stumble again and again",
    accentColor: "#3D6B59",
    category: "Heart",
    anchorRef: { label: "Exodus 34:6", bookCode: "EXO", chapter: 34, verse: 6 },
    whatItMeansForYou: "God gives you room to grow. He is not short-tempered with beginners or impatient with honest questions.",
    matchKeywords: ["patient", "slow-to-anger", "long-suffer", "forbear", "endur", "toleran", "unhurried", "gentle-pace", "second-chance", "persistent"],
  },
  {
    id: "gracious-giver",
    name: "Gracious & Generous",
    subtitle: "Loves giving good gifts we could never buy",
    accentColor: "#B68A35",
    category: "Heart",
    anchorRef: { label: "James 1:17", bookCode: "JAS", chapter: 1, verse: 17 },
    whatItMeansForYou: "You never have to hustle to earn God's smile. His grace comes first, freely and abundantly.",
    matchKeywords: ["graci", "generous", "abund", "gift", "overflow", "lavish", "bount", "free", "hospitalit", "good", "blessing", "bless"],
  },
  {
    id: "humble-servant",
    name: "Humble Servant",
    subtitle: "Stoops down to wash dusty feet",
    accentColor: "#2C3E6B",
    category: "Heart",
    anchorRef: { label: "Philippians 2:7", bookCode: "PHP", chapter: 2, verse: 7 },
    whatItMeansForYou: "The King of the universe isn't too important for your messy life. He gets low to lift you up.",
    matchKeywords: ["humbl", "servant", "meek", "lowly", "sacrific", "self-giving", "stoop", "suffering", "kenos", "condescend"],
  },
  {
    id: "healer-restorer",
    name: "Healer & Restorer",
    subtitle: "Turns broken ashes into something alive again",
    accentColor: "#2D6A4F",
    category: "Heart",
    anchorRef: { label: "Psalm 147:3", bookCode: "PSA", chapter: 147, verse: 3 },
    whatItMeansForYou: "What feels permanently ruined in your story is often the exact place God chooses to rebuild.",
    matchKeywords: ["heal", "restor", "mend", "rebuild", "renew", "transform", "rescue", "reviv", "comfort", "consol", "binds", "wholeness"],
  },
  {
    id: "global-hearted",
    name: "God of Every Nation",
    subtitle: "No favorites, no outsiders—everyone is invited",
    accentColor: "#6B4E71",
    category: "Heart",
    anchorRef: { label: "Revelation 7:9", bookCode: "REV", chapter: 7, verse: 9 },
    whatItMeansForYou: "Your background, accent, or past does not lock you out. God built His table big enough for every tribe and tongue.",
    matchKeywords: ["global", "nation", "unify", "equaliz", "dignif", "outsider", "inclusive", "world", "all-people", "gentile", "impartial", "mission", "bridge"],
  },

  // Power (8)
  {
    id: "creator",
    name: "Faithful Creator",
    subtitle: "Speaks light straight into empty darkness",
    accentColor: "#B68A35",
    category: "Power",
    anchorRef: { label: "Genesis 1:1", bookCode: "GEN", chapter: 1, verse: 1 },
    whatItMeansForYou: "If God can sculpt galaxies from nothing, He can bring purpose out of days that feel completely chaotic.",
    matchKeywords: ["creat", "author", "architect", "designer", "sculpt", "artist", "maker", "potter", "light", "order", "new-creator", "origin"],
  },
  {
    id: "sovereign-king",
    name: "Sovereign King",
    subtitle: "Nothing spins outside His rule",
    accentColor: "#2C3E6B",
    category: "Power",
    anchorRef: { label: "Psalm 103:19", bookCode: "PSA", chapter: 103, verse: 19 },
    whatItMeansForYou: "Even when headlines, leaders, or home life feel out of control, God has never left His throne.",
    matchKeywords: ["sovereign", "king", "ruler", "lord", "throne", "majest", "glori", "supreme", "authority", "control", "reign", "exalt", "transcend", "worthy", "awesom"],
  },
  {
    id: "mighty-deliverer",
    name: "Mighty Deliverer",
    subtitle: "Breaks chains and opens impossible seas",
    accentColor: "#8C4A32",
    category: "Power",
    anchorRef: { label: "Exodus 15:2", bookCode: "EXO", chapter: 15, verse: 2 },
    whatItMeansForYou: "You don't have to fight every battle in your own strength. God steps into traps humans cannot escape.",
    matchKeywords: ["deliver", "liberat", "mighty", "power", "strong", "unstop", "victor", "conquer", "triumph", "warrior", "overcom", "salvat", "savior", "save", "empow"],
  },
  {
    id: "shield-refuge",
    name: "Shield & Refuge",
    subtitle: "A safe harbor when storms hit hard",
    accentColor: "#3D6B59",
    category: "Power",
    anchorRef: { label: "Psalm 46:1", bookCode: "PSA", chapter: 46, verse: 1 },
    whatItMeansForYou: "When you need somewhere safe to catch your breath, God Himself becomes your fortress and protector.",
    matchKeywords: ["protect", "shield", "refuge", "shelter", "safe", "fortress", "guard", "defend", "anchor", "rock", "stronghold", "keeper"],
  },
  {
    id: "life-giver",
    name: "Resurrection Life-Giver",
    subtitle: "Brings dead things back to breathing life",
    accentColor: "#2D6A4F",
    category: "Power",
    anchorRef: { label: "John 11:25", bookCode: "JHN", chapter: 11, verse: 25 },
    whatItMeansForYou: "Because Jesus walked out of the tomb, hope never actually dies—not even on the darkest Friday.",
    matchKeywords: ["life", "resurrect", "living", "breath", "spirit", "vivif", "eternal", "immortal", "fruitful", "growth", "alive"],
  },
  {
    id: "all-wise",
    name: "All-Wise Counselor",
    subtitle: "Sees the whole map when you only see one step",
    accentColor: "#3C5A99",
    category: "Power",
    anchorRef: { label: "Proverbs 3:5", bookCode: "PRO", chapter: 3, verse: 5 },
    whatItMeansForYou: "You don't have to figure out your whole future tonight. God sees around corners you haven't reached yet.",
    matchKeywords: ["wise", "wisdom", "counsel", "knowing", "omnisci", "discern", "understand", "teacher", "instruct", "insight", "strategic", "mind", "illumin", "revelat"],
  },
  {
    id: "just-judge",
    name: "Righteous Judge",
    subtitle: "Notices every injustice and will set things right",
    accentColor: "#8C4A32",
    category: "Power",
    anchorRef: { label: "Deuteronomy 32:4", bookCode: "DEU", chapter: 32, verse: 4 },
    whatItMeansForYou: "Evil does not get the final word. God cares deeply about fairness, truth, and defending the vulnerable.",
    matchKeywords: ["just", "righteo", "fair", "judge", "justice", "equity", "upright", "vindicat", "account", "moral", "standard", "holy", "pure", "refin"],
  },
  {
    id: "eternal-unchanging",
    name: "Eternal & Unchanging",
    subtitle: "The same steady God yesterday, today, and forever",
    accentColor: "#6B4E71",
    category: "Power",
    anchorRef: { label: "Hebrews 13:8", bookCode: "HEB", chapter: 13, verse: 8 },
    whatItMeansForYou: "People change, schools change, moods change—God stays solid rock beneath your feet.",
    matchKeywords: ["eternal", "unchang", "immut", "consist", "steady", "everlast", "perman", "enduring", "timeless", "alpha", "omega", "ancient", "unshak"],
  },

  // Covenant (7)
  {
    id: "promise-keeper",
    name: "Promise-Keeper",
    subtitle: "Every single word He speaks holds true",
    accentColor: "#B68A35",
    category: "Covenant",
    anchorRef: { label: "Joshua 21:45", bookCode: "JOS", chapter: 21, verse: 45 },
    whatItMeansForYou: "You can bet your life on what God promised. Even when timing feels slow, He never drops a promise.",
    matchKeywords: ["promise", "covenant", "fulfill", "oath", "pledge", "loyal", "hesed", "steadfast", "faithful", "trustworth", "depend", "reliab", "true", "truth"],
  },
  {
    id: "provider",
    name: "Daily Provider",
    subtitle: "Supplies manna for today—right on time",
    accentColor: "#2D6A4F",
    category: "Covenant",
    anchorRef: { label: "Philippians 4:19", bookCode: "PHP", chapter: 4, verse: 19 },
    whatItMeansForYou: "God knows what you need before you even ask. He meets real-world needs step by step.",
    matchKeywords: ["provid", "supply", "manna", "bread", "sustain", "nourish", "provision", "resource", "jehovah-jireh"],
  },
  {
    id: "good-shepherd",
    name: "Good Shepherd",
    subtitle: "Leads gently beside quiet waters and knows your name",
    accentColor: "#3D6B59",
    category: "Covenant",
    anchorRef: { label: "Psalm 23:1", bookCode: "PSA", chapter: 23, verse: 1 },
    whatItMeansForYou: "You are not a number in a crowd. Jesus knows your voice, guides your steps, and walks through dark valleys with you.",
    matchKeywords: ["shepherd", "guide", "lead", "pastor", "flock", "path", "direct", "watchful", "attentive", "navigator"],
  },
  {
    id: "justifier-defender",
    name: "Advocate & Defender",
    subtitle: "Stands beside you when accusers speak loudly",
    accentColor: "#2C3E6B",
    category: "Covenant",
    anchorRef: { label: "Romans 8:33", bookCode: "ROM", chapter: 8, verse: 33 },
    whatItMeansForYou: "When guilt or people try to define you by your past, Jesus steps up as your defender in heaven's court.",
    matchKeywords: ["justif", "advocat", "defend", "interced", "mediat", "priest", "cover", "shielding", "champion", "kinsman", "goel"],
  },
  {
    id: "purpose-caller",
    name: "Purpose-Caller",
    subtitle: "Writes meaning into ordinary people's stories",
    accentColor: "#8C4A32",
    category: "Covenant",
    anchorRef: { label: "Ephesians 2:10", bookCode: "EPH", chapter: 2, verse: 10 },
    whatItMeansForYou: "God doesn't wait until you're perfect to invite you onto His team. He calls ordinary people into extraordinary purpose.",
    matchKeywords: ["call", "commission", "send", "equip", "anoint", "purpos", "masterpiece", "appoint", "elect", "chosen", "prepar", "plan"],
  },
  {
    id: "peace-maker",
    name: "Prince of Peace",
    subtitle: "Calms roaring waves outside and racing thoughts inside",
    accentColor: "#3C5A99",
    category: "Covenant",
    anchorRef: { label: "Philippians 4:7", bookCode: "PHP", chapter: 4, verse: 7 },
    whatItMeansForYou: "Shalom is more than quiet—it's deep wholeness right in the middle of a storm.",
    matchKeywords: ["peace", "shalom", "calm", "still", "quiet", "harmon", "wholeness", "sooth", "steady-heart"],
  },
  {
    id: "truth-speaker",
    name: "Honest & Truthful",
    subtitle: "Never hides behind masks or breaks His word",
    accentColor: "#6B4E71",
    category: "Covenant",
    anchorRef: { label: "John 14:6", bookCode: "JHN", chapter: 14, verse: 6 },
    whatItMeansForYou: "God doesn't play mind games. What He says about you in Scripture is solid reality you can stand on.",
    matchKeywords: ["truth", "honest", "transparent", "clear", "reveal", "light-bear", "unmask", "real", "authentic", "direct", "voice", "word", "scripture"],
  },

  // Presence (7)
  {
    id: "immanuel-near",
    name: "Immanuel · Near",
    subtitle: "Moves right into the neighborhood with us",
    accentColor: "#B68A35",
    category: "Presence",
    anchorRef: { label: "Psalm 139:7", bookCode: "PSA", chapter: 139, verse: 7 },
    whatItMeansForYou: "Even in a quiet bedroom at 2 AM, you are never actually alone. God draws closest when you feel furthest away.",
    matchKeywords: ["near", "present", "presence", "immanuel", "with-us", "close", "compan", "walk", "abid", "intim", "personal", "relational", "friend"],
  },
  {
    id: "indwelling-spirit",
    name: "Indwelling Spirit",
    subtitle: "Makes His home inside your heart, not just stone walls",
    accentColor: "#6B4E71",
    category: "Presence",
    anchorRef: { label: "1 Corinthians 3:16", bookCode: "1CO", chapter: 3, verse: 16 },
    whatItMeansForYou: "You don't have to travel to a cathedral to meet God. His Spirit lives right inside every believer.",
    matchKeywords: ["indwell", "spirit", "temple", "dwell", "tabernacle", "fill", "heart-home", "seal", "poured"],
  },
  {
    id: "prayer-hearing",
    name: "Prayer-Hearing God",
    subtitle: "Listens even when your prayer is just a sigh",
    accentColor: "#2D6A4F",
    category: "Presence",
    anchorRef: { label: "Psalm 34:17", bookCode: "PSA", chapter: 34, verse: 17 },
    whatItMeansForYou: "Fancy religious words aren't required. Honest whispers and messy prayers get God's full attention.",
    matchKeywords: ["prayer", "hear", "listen", "answer", "whisper", "cry", "groan", "attent", "notic", "sees", "el-roi", "heart-search"],
  },
  {
    id: "rest-giving",
    name: "Rest-Giving Lord",
    subtitle: "Built rest right into the rhythm of the week",
    accentColor: "#3D6B59",
    category: "Presence",
    anchorRef: { label: "Matthew 11:28", bookCode: "MAT", chapter: 11, verse: 28 },
    whatItMeansForYou: "God is not a taskmaster squeezing every ounce out of you. He invites tired souls to exhale and rest.",
    matchKeywords: ["rest", "sabbath", "refresh", "unburden", "yoke", "pace", "sanctuary", "pause", "gentle-whisper"],
  },
  {
    id: "encouraging-hope",
    name: "God of Hope",
    subtitle: "Plants bright promises inside dark waiting rooms",
    accentColor: "#B68A35",
    category: "Presence",
    anchorRef: { label: "Romans 15:13", bookCode: "ROM", chapter: 15, verse: 13 },
    whatItMeansForYou: "Christian hope isn't wishful thinking—it's trusting that the Author of the story writes good endings.",
    matchKeywords: ["encourag", "hope", "joy", "optimis", "bright", "dawn", "morning", "expect", "promis-future", "light-in-dark", "future", "celebrat", "delight"],
  },
  {
    id: "fear-not-courage",
    name: "Courage-Builder",
    subtitle: "Turns trembling hearts brave because He goes with you",
    accentColor: "#8C4A32",
    category: "Presence",
    anchorRef: { label: "Isaiah 41:10", bookCode: "ISA", chapter: 41, verse: 10 },
    whatItMeansForYou: "Being brave doesn't mean never feeling scared. It means remembering who is standing right beside you.",
    matchKeywords: ["courag", "brave", "fear", "bold", "steadfast", "confiden", "assur", "firm", "resilien", "strengthen"],
  },
  {
    id: "worship-worthy",
    name: "Beauty & Majesty",
    subtitle: "Worth every song, story, and thankful breath",
    accentColor: "#2C3E6B",
    category: "Presence",
    anchorRef: { label: "Psalm 27:4", bookCode: "PSA", chapter: 27, verse: 4 },
    whatItMeansForYou: "God isn't boring or distant—He is the source of every sunset, melody, and moment of real awe.",
    matchKeywords: ["beaut", "wonder", "awe", "song", "prais", "worship", "splend", "radiant", "shining", "lamb", "magnif", "marvel"],
  },
];

const CARD_ID_SET = new Set(GOD_CODEX_CARDS.map((c) => c.id));

/**
 * Maps a single raw attribute string from `lesson.godCharacterRecap.attributes`
 * into 1+ canonical Codex card IDs.
 */
export function mapAttributeToCodexIds(rawAttr: string): string[] {
  const norm = rawAttr.toLowerCase().trim();
  if (!norm) return [];
  const matches: string[] = [];
  for (const card of GOD_CODEX_CARDS) {
    if (card.matchKeywords.some((kw) => norm.includes(kw))) {
      matches.push(card.id);
    }
  }
  return matches.slice(0, 2);
}

/**
 * Guarantees every lesson resolves to at least 1 canonical Codex card.
 */
export function getLessonCodexCardIds(lesson: Lesson): string[] {
  const ids = new Set<string>();
  for (const attr of lesson.godCharacterRecap?.attributes ?? []) {
    for (const id of mapAttributeToCodexIds(attr)) ids.add(id);
  }
  if (ids.size === 0) {
    const fallbackText = `${lesson.godCharacterRecap?.headline ?? ""} ${lesson.godCharacterRecap?.summary ?? ""}`.toLowerCase();
    for (const card of GOD_CODEX_CARDS) {
      if (card.matchKeywords.some((kw) => fallbackText.includes(kw))) {
        ids.add(card.id);
        if (ids.size >= 2) break;
      }
    }
  }
  if (ids.size === 0) {
    ids.add("promise-keeper");
  }
  return Array.from(ids);
}

export function getCodexCardById(id: string): GodCodexCard | undefined {
  return CARD_ID_SET.has(id) ? GOD_CODEX_CARDS.find((c) => c.id === id) : undefined;
}

export interface CodexCardProgress {
  card: GodCodexCard;
  unlocked: boolean;
  unlockedFromLessonIds: string[];
  totalLessonCount: number;
}

export function computeCodexProgress(
  allLessons: Lesson[],
  completedLessonIds: string[]
): {
  cards: CodexCardProgress[];
  unlockedCount: number;
  totalCount: number;
} {
  const completedSet = new Set(completedLessonIds);
  const byCardAll = new Map<string, string[]>();
  const byCardDone = new Map<string, string[]>();

  for (const c of GOD_CODEX_CARDS) {
    byCardAll.set(c.id, []);
    byCardDone.set(c.id, []);
  }

  for (const lesson of allLessons) {
    if (lesson.archived) continue;
    const cardIds = getLessonCodexCardIds(lesson);
    for (const cid of cardIds) {
      byCardAll.get(cid)?.push(lesson.id);
      if (completedSet.has(lesson.id)) {
        byCardDone.get(cid)?.push(lesson.id);
      }
    }
  }

  const cards: CodexCardProgress[] = GOD_CODEX_CARDS.map((card) => {
    const doneIds = byCardDone.get(card.id) ?? [];
    return {
      card,
      unlocked: doneIds.length > 0,
      unlockedFromLessonIds: doneIds,
      totalLessonCount: (byCardAll.get(card.id) ?? []).length,
    };
  });

  return {
    cards,
    unlockedCount: cards.filter((c) => c.unlocked).length,
    totalCount: cards.length,
  };
}
