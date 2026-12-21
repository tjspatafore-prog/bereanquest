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
}

export const TRACKS: TrackMeta[] = [
  {
    id: "beginner",
    name: "Beginner",
    tagline: "Core Stories & Big-Picture Faith",
    pacing: "Gentle · Curated Chapters",
    description:
      "Walk through the landmark chapters and unforgettable stories that shape Christianity—without getting bogged down. For example, instead of reading all of 1 Samuel, you step straight into the anointing of David and the Valley of Elah.",
    idealFor: "New readers, returning learners, or anyone wanting the big story of God clearly in view.",
    color: "#2D6A4F",
    badge: "Start Here",
    xpPerLessonRange: "100–120 XP",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "Covenant, Law & Historical Context",
    pacing: "Steady · Thematic Chapters",
    description:
      "Connect the dots between Old Testament foundations and the world of Jesus. Rather than all of Leviticus, explore the major atonement and holiness laws that defined first-century Jewish life, alongside judges, prophets, and the Sermon on the Mount.",
    idealFor: "Students familiar with major stories who want cultural, geographic, and covenant clarity.",
    color: "#2C3E6B",
    badge: "Build Depth",
    xpPerLessonRange: "140–165 XP",
  },
  {
    id: "advanced",
    name: "Advanced",
    tagline: "Prophecy, Hermeneutics & Cross-Testament Links",
    pacing: "Deep · Full Theological Units",
    description:
      "Trace messianic prophecies, apocalyptic symbolism, and New Testament theological arguments across Isaiah 53, Daniel 7, Jonah, Hebrews 9, and Romans 3—grounded in empires, archaeology, and literary context.",
    idealFor: "Committed students ready for rigorous theological synthesis and sound interpretation.",
    color: "#8C4A32",
    badge: "Go Deeper",
    xpPerLessonRange: "180–210 XP",
  },
  {
    id: "scholar",
    name: "Scholar",
    tagline: "Hebrew, Aramaic & Greek Exegesis",
    pacing: "Intensive · Word-by-Word",
    description:
      "Dive into original-language roots, morphology, temple cosmology, and ancient Near Eastern parallels. Click directly through BSB Hebrew & Greek interlinear tokens for Bara, Chesed, Logos, Hilasterion, and New Creation.",
    idealFor: "Deep-dive learners, teachers, and future theologians hungry for original-text precision.",
    color: "#B68A35",
    badge: "Exegesis",
    xpPerLessonRange: "230–260 XP",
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

export interface Lesson {
  id: string;
  slug: string;
  track: TrackId;
  order: number;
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
  quiz: QuizQuestion[];
  reflectionPrompt: string;
  unlocksFieldGuideIds: string[];
}

export const LESSONS: Lesson[] = [
  // ================= BEGINNER TRACK (6 lessons) =================
  {
    id: "beg-creation",
    slug: "creation-and-image-of-god",
    track: "beginner",
    order: 1,
    title: "Creation & the Image of God",
    subtitle: "Why the Bible opens with order, goodness, and human dignity",
    xpReward: 100,
    pillar: "law",
    estimatedMinutes: 10,
    passages: [
      { label: "Genesis 1:1–5, 26–31", bookCode: "GEN", chapter: 1, startVerse: 1, endVerse: 10 },
      { label: "Genesis 1:26–31", bookCode: "GEN", chapter: 1, startVerse: 26, endVerse: 31 },
    ],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "Foundational Pre-History (written c. 1445 BC)",
      author: "Moses (trad.)",
      region: "Ancient Near East",
      setting: "Contrasts sharply with Babylonian myths where humans are made as slave labor from warring gods' blood.",
      archaeologyNote: "Ancient Mesopotamian epics like Enuma Elish highlight how revolutionary Genesis 1 was: one sovereign God creating peacefully by His word and calling humanity His royal image.",
      culturalInsights: [
        "Ancient kings placed stone 'images' (statues) in distant provinces to represent their rule—Genesis says every person bears God's living image.",
        "Calling the result 'very good' affirms the goodness of the physical world, work, and rest.",
      ],
    },
    contextChips: [
      { label: "Morning & Evening", kind: "culture", detail: "Hebrew days begin at sundown ('there was evening, and there was morning'), which is why Sabbath begins Friday at sunset." },
      { label: "Bara (created)", kind: "word", detail: "Hebrew bārāʾ (H1254) is reserved exclusively for God's creative activity—never used of human craftsmen." },
    ],
    verseCommentary: [
      { ref: "Gen 1:1", note: "A sweeping headline summarizing the whole chapter: God stands outside time and space as the purposeful Creator of everything." },
      { ref: "Gen 1:26–27", note: "Both male and female equally bear God's image—giving every human life inherent dignity regardless of wealth or status." },
    ],
    featuredStrongs: ["H1254", "H430", "H7307"],
    quiz: [
      {
        prompt: "What does it mean in Genesis 1:27 that humanity is made in the 'image of God'?",
        options: [
          "Humans share God's physical body size",
          "Humans reflect God's character and represent His rule on earth",
          "Only kings and priests represent God",
          "Humans can create worlds out of nothing",
        ],
        correctIndex: 1,
        explanation: "Unlike ancient empires where only the king was the god's image, Genesis grants every man and woman royal dignity as God's representatives.",
      },
      {
        prompt: "How does God bring light and order into creation in Genesis 1?",
        options: ["By fighting a sea monster", "By speaking His word", "By carving stone", "Through a council of gods"],
        correctIndex: 1,
        explanation: "God effortlessly speaks ('And God said...'), emphasizing His absolute sovereignty compared to violent Near Eastern myths.",
      },
    ],
    reflectionPrompt: "How does seeing yourself and everyone around you as bearing God's image change the way you treat someone difficult today?",
    unlocksFieldGuideIds: ["unit-cubit"],
  },
  {
    id: "beg-abraham",
    slug: "call-of-abraham",
    track: "beginner",
    order: 2,
    title: "The Call & Promise to Abraham",
    subtitle: "The rescue plan that begins with one family to bless all nations",
    xpReward: 100,
    pillar: "law",
    estimatedMinutes: 10,
    passages: [{ label: "Genesis 12:1–9", bookCode: "GEN", chapter: 12, startVerse: 1, endVerse: 9 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "c. 2000–1850 BC",
      author: "Moses (trad.)",
      region: "Ur → Haran → Canaan (~1,000-mile journey)",
      setting: "Abraham left urban comfort in Mesopotamia to live as a tent-dwelling nomad in Canaan.",
      archaeologyNote: "Excavations at Ur reveal a wealthy, sophisticated city with multi-story brick homes and ziggurat worship—showing the enormous faith leaving it required.",
      culturalInsights: [
        "Traveling from Haran to Shechem covered roughly 400 miles on foot with flocks and tents.",
        "Leaving father's household meant giving up legal protection and ancestral inheritance.",
      ],
    },
    contextChips: [
      { label: "~400 miles", kind: "geography", detail: "The trek from Haran to central Canaan took weeks or months moving slowly with livestock and elders." },
      { label: "All families of the earth", kind: "culture", detail: "Right after humanity scattered at Babel (Gen 11), God promises to reunite blessing across every nation through Abraham's line—fulfilled in Jesus!" },
    ],
    verseCommentary: [
      { ref: "Gen 12:1–3", note: "Notice the 'blessed to be a blessing' rhythm: God chooses one family not to exclude others, but to reach every people group." },
      { ref: "Gen 12:7", note: "Building altars marks Canaan as worship ground—Abraham walks forward without owning more than a tent." },
    ],
    featuredStrongs: ["H1288", "H1471"],
    quiz: [
      {
        prompt: "What was the ultimate global purpose of God's promise to Abraham in Genesis 12:3?",
        options: [
          "To make one city richer than Ur",
          "To bless all families/nations of the earth through his line",
          "To hide Israel permanently from the world",
          "To end farming in Canaan",
        ],
        correctIndex: 1,
        explanation: "God blessed Abraham so that His blessing would spread outward to every nation—a promise the New Testament connects directly to Jesus.",
      },
      {
        prompt: "What makes Abraham's departure from Haran so striking?",
        options: ["He had a detailed GPS map", "He stepped out in trust without yet seeing the destination", "He was forced out by a flood", "He was already king of Canaan"],
        correctIndex: 1,
        explanation: "Genesis 12:1 simply says 'to the land that I will show you,' modeling faith as trusting God step by step.",
      },
    ],
    reflectionPrompt: "Where in life might God be asking you to trust Him before you can see the whole map?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "beg-saul-david",
    slug: "saul-and-david",
    track: "beginner",
    order: 3,
    title: "Saul, David & the Valley of Elah",
    subtitle: "A curated journey through 1 Samuel's defining chapters of heart over stature",
    xpReward: 120,
    pillar: "history",
    estimatedMinutes: 14,
    passages: [
      { label: "1 Samuel 16:1–13 (David Anointed)", bookCode: "1SA", chapter: 16, startVerse: 1, endVerse: 13 },
      { label: "1 Samuel 17:41–50 (David & Goliath)", bookCode: "1SA", chapter: 17, startVerse: 41, endVerse: 50 },
    ],
    historicalContext: {
      era: "United Kingdom",
      date: "c. 1025–1010 BC",
      author: "Samuel / Nathan / Gad (trad.)",
      region: "Bethlehem & Valley of Elah (Judah)",
      setting: "Rather than reading every battle and genealogy in 1 Samuel, this Beginner lesson zooms straight into the story pivot: King Saul looked impressive on the outside, yet God chose a young shepherd whose heart trusted Him.",
      archaeologyNote: "At nearby Khirbet Qeiyafa overlooking the Elah Valley, archaeologists uncovered a fortified Israelite gate city dating directly to King Saul/David's era (c. 1000 BC).",
      culturalInsights: [
        "Goliath's height ('six cubits and a span') equals ~9 ft 9 in in the Hebrew text (~6 ft 9 in in older Greek/Dead Sea Scroll manuscripts)—either way, a terrifying giant warrior!",
        "A bronze-tipped javelin and iron spearhead (600 shekels ≈ 15 lb!) were cutting-edge Philistine military tech; Israel mostly lacked iron weapons.",
      ],
    },
    contextChips: [
      { label: "6 cubits & a span", kind: "measure", detail: "Standard cubit (~18 in) + span (~9 in). Goliath's bronze coat weighed 5,000 shekels (~125 lb)!" },
      { label: "Valley of Elah", kind: "geography", detail: "A strategic pass linking Philistine Gath to Judah's hills—about 15 miles southwest of Jerusalem." },
      { label: "Shepherd's Sling", kind: "culture", detail: "Far from a toy! Ancient slingers were elite skirmishers able to hurl dense river stones over 100 mph with deadly accuracy." },
    ],
    verseCommentary: [
      { ref: "1 Sam 16:7", note: "The heartbeat of the whole book: 'Man looks at the outward appearance, but the LORD looks at the heart.'" },
      { ref: "1 Sam 17:45–47", note: "David's real weapon isn't bravado—it's theological clarity: 'the battle is the LORD's.' He fights so the whole earth knows Israel has a living God." },
    ],
    featuredStrongs: ["H3820", "H1732", "H7462"],
    quiz: [
      {
        prompt: "What key principle explains why God chose young David over his taller older brothers?",
        options: [
          "David owned iron armor",
          "The LORD looks at the heart, not outward appearance",
          "David was the oldest son",
          "Saul demanded David be picked",
        ],
        correctIndex: 1,
        explanation: "1 Samuel 16:7 reverses human leadership instincts—God values faithful devotion over height or status.",
      },
      {
        prompt: "Why was the Valley of Elah strategically critical?",
        options: [
          "It had gold mines",
          "It was a main corridor straight into Judah's hill country toward Bethlehem and Jerusalem",
          "It bordered Egypt's Nile River",
          "It was an island fortress",
        ],
        correctIndex: 1,
        explanation: "Losing the Valley of Elah would have given the Philistines a direct route up into Israel's heartland.",
      },
      {
        prompt: "According to 1 Samuel 17:45, in whose name did David step onto the battlefield?",
        options: ["King Saul's army", "His own strength", "The LORD of Hosts", "The elders of Bethlehem"],
        correctIndex: 2,
        explanation: "David trusted in the covenant God of Israel ('the LORD of Hosts') rather than armor or human odds.",
      },
    ],
    reflectionPrompt: "Where in your week do you feel outmatched like David facing Goliath—and what does remembering 'the battle is the LORD's' shift in your mindset?",
    unlocksFieldGuideIds: ["geo-elah-valley", "unit-span"],
  },
  {
    id: "beg-psalm-23",
    slug: "the-shepherd-psalm",
    track: "beginner",
    order: 4,
    title: "The LORD Is My Shepherd",
    subtitle: "Reading Psalm 23 with real Judean shepherd imagery",
    xpReward: 100,
    pillar: "wisdom",
    estimatedMinutes: 9,
    passages: [{ label: "Psalm 23:1–6", bookCode: "PSA", chapter: 23, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "United Kingdom",
      date: "c. 1000 BC",
      author: "David (former shepherd turned king)",
      region: "Judean Wilderness Hills",
      setting: "In ancient Israel, shepherds led from the front—guiding flocks between sparse desert wadis to green spring pastures and calm drinking pools.",
      archaeologyNote: "Ancient Near Eastern kings routinely called themselves 'shepherds' of their people; David boldly declares that even the king has a Shepherd!",
      culturalInsights: [
        "Rod (short heavy club) defended against wolves and lions; Staff (long crooked stick) rescued stuck sheep gently.",
        "Anointing a sheep's head with olive oil repelled biting summer insects and soothed scrapes from thorny terrain.",
      ],
    },
    contextChips: [
      { label: "Darkest Valley", kind: "geography", detail: "The Hebrew phrase ṣalmāweṯ evokes deep shadowed canyons in the Judean wilderness where sunlight barely reaches the rocky floor." },
      { label: "Goodness & Mercy (Chesed)", kind: "word", detail: "The Hebrew verb for 'follow' (rādap) actually means 'eagerly pursue'—God's loyal love (chesed) actively chases you down!" },
    ],
    verseCommentary: [
      { ref: "Ps 23:4", note: "Notice the pronoun shift from 'He' (vv. 1–3) to 'You' (vv. 4–5)! In the darkest valley, talking *about* God turns into talking *with* God." },
      { ref: "Ps 23:6", note: "David moves from pasture to banquet hall—promising lifelong covenant hospitality in God's house." },
    ],
    featuredStrongs: ["H7462", "H2617"],
    quiz: [
      {
        prompt: "What subtle shift happens in Psalm 23:4 when the singer enters the dark valley?",
        options: [
          "The psalm switches from talking *about* God ('He') to talking directly *to* God ('You')",
          "The shepherd leaves the sheep behind",
          "It changes from poetry to a tax list",
          "David forgets God's name",
        ],
        correctIndex: 0,
        explanation: "Suffering brings intimacy: 'for You are with me; Your rod and Your staff, they comfort me.'",
      },
      {
        prompt: "In ancient shepherd life, what was the primary purpose of the rod?",
        options: ["Cooking bread", "Defending the flock from predators", "Measuring grain", "Writing letters"],
        correctIndex: 1,
        explanation: "The sturdy rod protected sheep from threats while the curved staff gently guided them back onto the path.",
      },
    ],
    reflectionPrompt: "Read Psalm 23 slowly as a prayer. Which single phrase does your soul need most right now?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "beg-jesus-nicodemus",
    slug: "jesus-and-nicodemus",
    track: "beginner",
    order: 5,
    title: "Born Again: Jesus & Nicodemus",
    subtitle: "The nighttime conversation that gives us John 3:16",
    xpReward: 110,
    pillar: "gospels",
    estimatedMinutes: 11,
    passages: [{ label: "John 3:1–18", bookCode: "JHN", chapter: 3, startVerse: 1, endVerse: 18 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 27–28 (Early Jerusalem Ministry)",
      author: "John the Apostle",
      region: "Jerusalem",
      setting: "Nicodemus was a respected Pharisee and member of the Sanhedrin (Israel's ruling council) visiting Jesus discreetly under cover of night.",
      archaeologyNote: "Mikva'ot (ritual immersion baths) discovered around Jerusalem's Temple Mount illuminate why water cleansing imagery immediately resonated with first-century Jewish leaders.",
      culturalInsights: [
        "The Greek word anōthen means *both* 'again' and 'from above'—Jesus plays deliberately on both meanings.",
        "Jesus connects Himself to Moses lifting the bronze serpent (Numbers 21), foreshadowing the cross.",
      ],
    },
    contextChips: [
      { label: "Born Again / From Above", kind: "word", detail: "Greek anōthen carries a rich double meaning: a brand-new spiritual birth that comes down from heaven." },
      { label: "Wind / Spirit", kind: "word", detail: "Both Greek pneuma and Hebrew ruach mean wind, breath, and Spirit—invisible yet unmistakably real in its effects." },
    ],
    verseCommentary: [
      { ref: "John 3:16", note: "God's love (agapē) initiates salvation—He didn't send His Son to condemn a broken world, but to rescue it." },
      { ref: "John 3:17", note: "Often forgotten next to v. 16! Mercy, not condemnation, is the mission statement of Jesus' first coming." },
    ],
    featuredStrongs: ["G25", "G4102", "G4151"],
    quiz: [
      {
        prompt: "What double meaning does the Greek word anōthen carry in John 3:3?",
        options: ["'Rich' and 'famous'", "'Again' and 'from above'", "'Fast' and 'quiet'", "'Old' and 'new'"],
        correctIndex: 1,
        explanation: "Nicodemus hears only 'born again' physically, while Jesus points to a spiritual birth 'from above' by the Spirit.",
      },
      {
        prompt: "According to John 3:17, why did God send His Son into the world?",
        options: [
          "To condemn the world immediately",
          "So that the world might be saved through Him",
          "To replace the Roman senate",
          "To teach only Pharisees",
        ],
        correctIndex: 1,
        explanation: "Jesus arrives on a rescue mission driven by God's extravagant love.",
      },
    ],
    reflectionPrompt: "Why do you think God made eternal life about trusting a Person (Jesus) rather than passing a moral perfection test?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "beg-life-in-spirit",
    slug: "life-in-the-spirit",
    track: "beginner",
    order: 6,
    title: "No Condemnation: Life in the Spirit",
    subtitle: "The mountaintop chapter of assurance in Romans 8",
    xpReward: 120,
    pillar: "epistles",
    estimatedMinutes: 12,
    passages: [
      { label: "Romans 8:1–6", bookCode: "ROM", chapter: 8, startVerse: 1, endVerse: 6 },
      { label: "Romans 8:31–39", bookCode: "ROM", chapter: 8, startVerse: 31, endVerse: 39 },
    ],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul (written from Corinth)",
      region: "Sent to house churches in Rome",
      setting: "Roman Christians faced social pressure, cultural division between Jewish and Gentile believers, and looming imperial persecution.",
      archaeologyNote: "Unlike grand marble pagan temples, first-century Roman Christians gathered in modest apartment homes (insulae) and villas—making letters read aloud their lifeblood.",
      culturalInsights: [
        "Under Roman law, adoption permanently secured full inheritance rights and a brand-new family name.",
      ],
    },
    contextChips: [
      { label: "No Condemnation", kind: "word", detail: "Greek katakrima refers to the final guilty verdict and penalty—completely removed for those united with Christ." },
      { label: "More Than Conquerors", kind: "word", detail: "Hypernikōmen—super-victors, triumphing even through hardship rather than merely avoiding it." },
    ],
    verseCommentary: [
      { ref: "Rom 8:1", note: "Starts with the verdict *first*: freedom from guilt fuels obedience, never the other way around." },
      { ref: "Rom 8:38–39", note: "Paul spans every conceivable fear—death, life, powers, present, future—and declares none can sever God's love in Christ." },
    ],
    featuredStrongs: ["G26", "G4151"],
    quiz: [
      {
        prompt: "What does Paul say stands over believers who are 'in Christ Jesus' in Romans 8:1?",
        options: ["A probation period", "Now no condemnation", "Weekly temple sacrifice", "Hidden guilt"],
        correctIndex: 1,
        explanation: "Because Christ bore judgment at the cross, the final guilty verdict is gone forever.",
      },
      {
        prompt: "Which of the following can separate a believer from God's love according to Romans 8:38–39?",
        options: ["Angels or rulers", "Hardship and danger", "Things present or future", "Nothing in all creation"],
        correctIndex: 3,
        explanation: "Paul's grand climax affirms that literally nothing in creation can break God's love in Christ Jesus.",
      },
    ],
    reflectionPrompt: "What voice of accusation or fear tends to whisper loudest to you, and how does Romans 8:31–39 answer it?",
    unlocksFieldGuideIds: [],
  },

  // ================= INTERMEDIATE TRACK (6 lessons) =================
  {
    id: "int-passover",
    slug: "the-passover-deliverance",
    track: "intermediate",
    order: 1,
    title: "The Passover Lamb",
    subtitle: "Exodus 12 and the deliverance meal Jesus transformed into Communion",
    xpReward: 140,
    pillar: "law",
    estimatedMinutes: 14,
    passages: [{ label: "Exodus 12:1–14", bookCode: "EXO", chapter: 12, startVerse: 1, endVerse: 14 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1446 BC",
      author: "Moses",
      region: "Goshen, Eastern Nile Delta (Egypt)",
      setting: "Israel's final night in Egypt—before the tenth plague struck, God instituted a rescue ritual that reset Israel's entire calendar.",
      archaeologyNote: "Egyptian wall reliefs vividly depict Semitic pastoralist workers in the eastern Delta and the central role of Egypt's state deities (which the ten plagues directly confronted).",
      culturalInsights: [
        "Every plague challenged an Egyptian god—culminating in Pharaoh's own household, since Pharaoh claimed divine status.",
        "Eating with belt tucked, sandals on, and staff in hand taught urgency: deliverance happens at God's signal.",
      ],
    },
    contextChips: [
      { label: "Twilight", kind: "measure", detail: "Hebrew literally reads 'between the two evenings'—roughly 3:00–5:00 PM, the exact afternoon hour Jesus died during Passover week!" },
      { label: "Unleavened Bread", kind: "culture", detail: "Zero time to let dough rise symbolized total readiness to leave slavery behind forever." },
    ],
    verseCommentary: [
      { ref: "Exo 12:2", note: "Passover literally becomes Month 1 of Israel's calendar—time itself restarts around redemption!" },
      { ref: "Exo 12:13", note: "The blood marks homes belonging to God's covenant shelter—later echoed by John the Baptist calling Jesus 'the Lamb of God.'" },
    ],
    featuredStrongs: ["H6453", "H1818"],
    quiz: [
      {
        prompt: "Why did God tell Israel to make the Passover month the 'first month' of their year?",
        options: [
          "To match Roman harvest taxes",
          "Because redemption defines their brand-new identity and calendar",
          "Because Egypt had no calendar",
          "To avoid summer heat",
        ],
        correctIndex: 1,
        explanation: "Israel's history is forever measured from the moment God redeemed them out of slavery.",
      },
      {
        prompt: "Which New Testament practice directly grew out of Jesus celebrating the Passover meal?",
        options: ["The Lord's Supper / Communion", "Circumcision", "Temple incense burning", "Building synagogues"],
        correctIndex: 0,
        explanation: "At the Last Supper (a Passover meal), Jesus revealed Himself as the true Passover Lamb sealing the New Covenant.",
      },
    ],
    reflectionPrompt: "How does viewing Communion as the fulfillment of Passover deepen what happens at the Lord's Table?",
    unlocksFieldGuideIds: ["unit-omer"],
  },
  {
    id: "int-leviticus-atonement",
    slug: "leviticus-atonement-and-holiness",
    track: "intermediate",
    order: 2,
    title: "Major Laws of Leviticus",
    subtitle: "Yom Kippur & Holiness—shaping Jewish life in Jesus' day",
    xpReward: 165,
    pillar: "law",
    estimatedMinutes: 16,
    passages: [
      { label: "Leviticus 16:15–30 (Day of Atonement)", bookCode: "LEV", chapter: 16, startVerse: 15, endVerse: 30 },
      { label: "Leviticus 19:9–18 (Everyday Holiness)", bookCode: "LEV", chapter: 19, startVerse: 9, endVerse: 18 },
    ],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC",
      author: "Moses",
      region: "Mount Sinai",
      setting: "Rather than reading every ritual regulation in Leviticus, this lesson focuses on the twin pillars shaping first-century Judaism: annual cleansing on the Day of Atonement (Lev 16) and loving your neighbor in everyday justice (Lev 19).",
      archaeologyNote: "In Second Temple Jerusalem, Yom Kippur was the single day each year the High Priest entered the Holy of Holies—directly explaining the awe behind Hebrews 9 and the torn temple veil!",
      culturalInsights: [
        "Gleaning laws (Lev 19:9–10) acted as Israel's built-in welfare system—leaving field edges for the poor and foreigner (seen in Ruth!).",
        "When Jesus named the 'second greatest commandment' ('Love your neighbor as yourself'), He was quoting Leviticus 19:18!",
      ],
    },
    contextChips: [
      { label: "Ephah / Field Corners", kind: "culture", detail: "Leaving grain edges unharvested let widows like Ruth gather an entire ephah (~20 quarts) of barley with dignity." },
      { label: "Kaphar (Atonement)", kind: "word", detail: "Hebrew kāphar (H3722) means to cover, wipe clean, or ransom—root of Yom Kippur." },
    ],
    verseCommentary: [
      { ref: "Lev 16:21–22", note: "The scapegoat visibly carries Israel's confessed sins 'into a remote area'—picturing total removal of guilt (cf. Ps 103:12)." },
      { ref: "Lev 19:18", note: "Ritual worship and social ethics never split apart in Leviticus: a holy God creates a fair, generous, truthful community." },
    ],
    featuredStrongs: ["H3722", "H6944"],
    quiz: [
      {
        prompt: "What was the single most sacred day of the year described in Leviticus 16?",
        options: ["Purim", "Day of Atonement (Yom Kippur)", "Hanukkah", "Day of Trumpets"],
        correctIndex: 1,
        explanation: "On Yom Kippur the High Priest entered the Holy of Holies to make atonement for the sanctuary and all Israel's sins.",
      },
      {
        prompt: "Which famous command quoted by Jesus comes directly from Leviticus 19:18?",
        options: [
          "Bless those who curse you",
          "Love your neighbor as yourself",
          "Go and make disciples",
          "Turn the other cheek",
        ],
        correctIndex: 1,
        explanation: "Leviticus 19 pairs ritual holiness with tangible justice, honesty, and neighbor love.",
      },
    ],
    reflectionPrompt: "Why is it helpful to see Leviticus as God's grace-filled guide for *living near a holy God* rather than a dry rulebook?",
    unlocksFieldGuideIds: ["unit-ephah"],
  },
  {
    id: "int-deborah",
    slug: "deborah-and-judges-cycle",
    track: "intermediate",
    order: 3,
    title: "Deborah & the Cycle of Judges",
    subtitle: "Courage, prophetic leadership, and Israel's recurring crisis",
    xpReward: 145,
    pillar: "history",
    estimatedMinutes: 13,
    passages: [{ label: "Judges 4:1–16", bookCode: "JDG", chapter: 4, startVerse: 1, endVerse: 16 }],
    historicalContext: {
      era: "Conquest & Judges",
      date: "c. 1200–1100 BC",
      author: "Samuel (trad.)",
      region: "Jezreel Valley & Mount Tabor",
      setting: "Before Israel had kings, tribal alliances often fractured. Canaanite king Jabin dominated the flat plains using 900 iron-fitted chariots.",
      archaeologyNote: "Hazor (Jabin's royal seat) has been extensively excavated as the largest Bronze Age city in Canaan, showing massive fortified walls and burn layers.",
      culturalInsights: [
        "Iron chariots were terrifying tanks on dry valley floors—until a sudden storm (Judges 5:4, 21) flooded the Kishon River and bogged them in mud!",
      ],
    },
    contextChips: [
      { label: "900 Iron Chariots", kind: "culture", detail: "Chariots ruled flat valleys like Jezreel, explaining why Israel hid in the hills until God turned the terrain itself into an ally." },
      { label: "Mount Tabor", kind: "geography", detail: "A dramatic dome-shaped hill (~1,886 ft) giving Barak high ground overlooking the Kishon plain." },
    ],
    verseCommentary: [
      { ref: "Jdg 4:4–5", note: "Deborah serves as both prophetess and judge—holding court beneath a palm tree as a trusted voice of wisdom in turbulent times." },
      { ref: "Jdg 4:14", note: "Deborah calls Barak forward with faith: 'Has not the LORD gone out before you?'" },
    ],
    featuredStrongs: ["H8199"],
    quiz: [
      {
        prompt: "What technological advantage made Sisera's Canaanite army seem unstoppable in Judges 4?",
        options: ["Naval warships", "900 iron chariots", "Stone catapults", "Archers on camels"],
        correctIndex: 1,
        explanation: "On flat valley terrain, iron chariots overwhelmed foot soldiers—highlighting God's dramatic rescue in the storm-flooded Kishon.",
      },
      {
        prompt: "What recurring cycle structures the entire book of Judges?",
        options: [
          "Sin → Oppression → Cry for help → Deliverance (repeated)",
          "Fasting → Silence → Victory → Exile",
          "Building → Flooding → Rebuilding",
          "Prophecy → Poetry → Genealogy",
        ],
        correctIndex: 0,
        explanation: "Judges reveals Israel's downward spiral and sets up their longing for a righteous, faithful King.",
      },
    ],
    reflectionPrompt: "Who is a wise, courageous voice in your life who encourages you to step out in faith like Deborah did for Barak?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "int-elijah-carmel",
    slug: "elijah-on-mount-carmel",
    track: "intermediate",
    order: 4,
    title: "Elijah on Mount Carmel",
    subtitle: "Fire, drought, and confronting idolatry on Baal's own mountain",
    xpReward: 155,
    pillar: "history",
    estimatedMinutes: 14,
    passages: [{ label: "1 Kings 18:20–39", bookCode: "1KI", chapter: 18, startVerse: 20, endVerse: 39 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 860 BC (Reign of Ahab & Jezebel)",
      author: "Jeremiah (trad.)",
      region: "Mount Carmel, Northern Israel",
      setting: "After 3.5 years of drought, Elijah challenged 450 prophets of Baal directly on Mount Carmel—one of the lush peaks most associated with Baal, the Canaanite storm god.",
      archaeologyNote: "Ivory plaques excavated from Samaria (Ahab's capital) confirm the luxurious wealth and Phoenician cultural influence Jezebel imported into Israel.",
      culturalInsights: [
        "Twelve stones in Elijah's rebuilt altar signaled unity across *all* twelve tribes—even though the nation was politically split.",
        "Drenching the altar with 12 jars of precious water during a brutal drought made a human trick impossible.",
      ],
    },
    contextChips: [
      { label: "Mount Carmel", kind: "geography", detail: "1,791 ft coastal ridge overlooking the Mediterranean—normally lush with dew and rain, making drought a direct blow to Baal's claim." },
      { label: "Two Seah Trench", kind: "measure", detail: "A trench holding roughly 2 seahs (~14–15 quarts) of seed, soaked three times over with water." },
    ],
    verseCommentary: [
      { ref: "1 Ki 18:21", note: "'How long will you waver between two opinions?' Covenant faith demands wholehearted allegiance, not hedging bets between God and idols." },
      { ref: "1 Ki 18:37", note: "Elijah's calm prayer focuses entirely on God's heart: 'so that these people will know that You, LORD, are God, and that You are turning their hearts back again.'" },
    ],
    featuredStrongs: ["H430", "H4196"],
    quiz: [
      {
        prompt: "Why was choosing Mount Carmel and starting a drought such a direct challenge to Baal?",
        options: [
          "Baal was worshipped as the storm/rain/lightning god and Carmel was his lush stronghold",
          "It was close to Egypt",
          "It had the biggest gold market",
          "No Israelites lived nearby",
        ],
        correctIndex: 0,
        explanation: "By controlling rain and answering by lightning-fire, the LORD decisively exposed Baal's emptiness.",
      },
      {
        prompt: "Why did Elijah rebuild the altar using twelve stones?",
        options: [
          "It was the smallest pile possible",
          "To recall all twelve tribes united under one covenant with the LORD",
          "One for each month of drought",
          "To hide the water jars",
        ],
        correctIndex: 1,
        explanation: "Despite the divided kingdom, Elijah reminded Israel of their shared identity as God's twelve-tribe covenant family.",
      },
    ],
    reflectionPrompt: "What modern 'halfway compromises' make it tempting to waver between God and lesser securities?",
    unlocksFieldGuideIds: ["geo-mount-carmel", "arch-tel-dan"],
  },
  {
    id: "int-sermon-mount",
    slug: "sermon-on-the-mount",
    track: "intermediate",
    order: 5,
    title: "The Sermon on the Mount",
    subtitle: "The Beatitudes and Kingdom righteousness in Matthew 5",
    xpReward: 155,
    pillar: "gospels",
    estimatedMinutes: 14,
    passages: [{ label: "Matthew 5:1–20", bookCode: "MAT", chapter: 5, startVerse: 1, endVerse: 20 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 28–29",
      author: "Matthew",
      region: "Hills above the Sea of Galilee (near Capernaum)",
      setting: "Matthew intentionally echoes Moses ascending Mount Sinai: Jesus goes up a mountainside, sits down as a Rabbi of authority, and unveils the true heart of God's Law.",
      archaeologyNote: "First-century basalt ruins at Capernaum and the natural amphitheater slope near Tabgha show how Jesus' voice could easily carry to large hillside crowds.",
      culturalInsights: [
        "Jewish teachers sat down to deliver authoritative teaching and stood to read Scripture.",
        "Salt in the ancient world prevented decay and enhanced flavor—a vital preservative before refrigeration.",
      ],
    },
    contextChips: [
      { label: "Blessed (Makarios)", kind: "word", detail: "Means flourishing, enviable wholeness—not dependent on shallow happiness or comfort." },
      { label: "Iota & Stroke", kind: "culture", detail: "The tiny Hebrew letter yod (י) and decorative stroke—Jesus affirms the lasting truth of every word of the OT." },
    ],
    verseCommentary: [
      { ref: "Mat 5:3–10", note: "Jesus flips worldly honor upside down: the humble, grieving, gentle, and peacemakers inherit the true Kingdom." },
      { ref: "Mat 5:17", note: "'Fulfill' (plēroō) means bringing the Law and Prophets to their intended destination—not erasing them, but completing their promise in Himself." },
    ],
    featuredStrongs: ["G3107", "G1343", "G932"],
    quiz: [
      {
        prompt: "What Old Testament moment does Matthew deliberately echo as Jesus teaches from the hillside?",
        options: ["Noah entering the ark", "Moses receiving the Law on Mount Sinai", "Solomon dedicating the temple", "Daniel in the lions' den"],
        correctIndex: 1,
        explanation: "Jesus is portrayed as the greater Moses revealing the heart-level fulfillment of God's covenant law.",
      },
      {
        prompt: "What does Jesus say He came to do with the Law and the Prophets in Matthew 5:17?",
        options: ["Abolish them completely", "Ignore them", "Fulfill them", "Hide them"],
        correctIndex: 2,
        explanation: "Everything in the OT finds its completion and fullest expression in Jesus' life, teaching, and cross.",
      },
    ],
    reflectionPrompt: "Which Beatitude challenges your usual definition of a 'blessed' or successful life the most?",
    unlocksFieldGuideIds: ["geo-galilee-basin"],
  },
  {
    id: "int-grace-ephesians",
    slug: "saved-by-grace-ephesians-2",
    track: "intermediate",
    order: 6,
    title: "Saved by Grace, One New Humanity",
    subtitle: "Ephesians 2 on dead-to-alive grace and erasing dividing walls",
    xpReward: 155,
    pillar: "epistles",
    estimatedMinutes: 13,
    passages: [{ label: "Ephesians 2:1–22", bookCode: "EPH", chapter: 2, startVerse: 1, endVerse: 22 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 60–62 (Roman imprisonment)",
      author: "Paul",
      region: "Ephesus (Asia Minor / Western Turkey)",
      setting: "Ephesus boasted the monumental Temple of Artemis—one of the Seven Wonders of the Ancient World—making Paul's temple metaphor electric.",
      archaeologyNote: "Two actual Greek warning inscriptions survived from Jerusalem's Second Temple 'dividing wall' (soreg), threatening death to any Gentile who crossed into the inner courts!",
      culturalInsights: [
        "When Paul celebrates Christ tearing down 'the dividing wall of hostility,' Jewish and Gentile readers pictured that very temple barrier shattered.",
      ],
    },
    contextChips: [
      { label: "Workmanship (Poiēma)", kind: "word", detail: "Greek poiēma gives us our English word 'poem'—we are God's handcrafted masterpiece shaped in Christ." },
      { label: "Dividing Wall", kind: "archaeology", detail: "A 4.5-foot stone barrier in Herod's temple kept Gentiles separated from Israel's inner courts—abolished spiritually in Christ!" },
    ],
    verseCommentary: [
      { ref: "Eph 2:8–10", note: "Good works are never the *root* of salvation (vv. 8–9), yet they are always the joyful *fruit* prepared for us (v. 10)." },
      { ref: "Eph 2:19–22", note: "The Church isn't a social club—it is God's living temple built from Jew and Gentile united on the cornerstone of Jesus." },
    ],
    featuredStrongs: ["G5485", "G4102", "G4161"],
    quiz: [
      {
        prompt: "What real physical structure in Jerusalem stood behind Paul's 'dividing wall of hostility' metaphor?",
        options: [
          "The wall separating Gentile and inner Jewish courts at the Temple",
          "The wall of Jericho",
          "Hadrian's Wall in Britain",
          "A marketplace fence in Corinth",
        ],
        correctIndex: 0,
        explanation: "Archaeologists recovered warning stones from Herod's temple wall barring Gentiles—making Christ's reconciliation astonishing.",
      },
      {
        prompt: "How do good works relate to salvation in Ephesians 2:8–10?",
        options: [
          "They purchase grace from God",
          "They are the joyful purpose we are created for *after* being saved by grace",
          "They are unnecessary",
          "They only apply to apostles",
        ],
        correctIndex: 1,
        explanation: "We are saved *by* grace through faith, *for* good works prepared by God.",
      },
    ],
    reflectionPrompt: "How does knowing you are God's poiēma ('handiwork/masterpiece') change how you approach your gifts and relationships?",
    unlocksFieldGuideIds: [],
  },

  // ================= ADVANCED TRACK (5 lessons) =================
  {
    id: "adv-isaiah-53",
    slug: "the-suffering-servant-isaiah-53",
    track: "advanced",
    order: 1,
    title: "The Suffering Servant",
    subtitle: "Isaiah 53, the Great Isaiah Scroll, and substitutionary atonement",
    xpReward: 185,
    pillar: "prophets",
    estimatedMinutes: 16,
    passages: [{ label: "Isaiah 53:1–12", bookCode: "ISA", chapter: 53, startVerse: 1, endVerse: 12 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 700 BC",
      author: "Isaiah son of Amoz",
      region: "Jerusalem, Kingdom of Judah",
      setting: "The fourth and crowning 'Servant Song' in Isaiah (following 42, 49, 50) unveils an astonishing paradox: victory achieved through innocent suffering.",
      archaeologyNote: "The Great Isaiah Scroll (1QIsaᵃ) discovered at Qumran dates to c. 125 BC—over a century *before* Jesus—confirming Isaiah 53 was unchanged before Christianity existed.",
      culturalInsights: [
        "Written in poetic prophetic perfect tense (past verbs describing future certainty) to underscore the inevitability of God's redemption.",
        "Over 40 New Testament passages quote or echo Isaiah 53 (e.g., Acts 8, 1 Peter 2, Romans 4, John 12).",
      ],
    },
    contextChips: [
      { label: "Qumran Great Scroll", kind: "archaeology", detail: "24-foot leather scroll preserving all 66 chapters of Isaiah almost identically to medieval Hebrew Bibles 1,000 years later!" },
      { label: "Guilt Offering (Āšām)", kind: "word", detail: "Directly links back to Leviticus 5—the Servant's life is laid down as the legal restitution paying for sin." },
    ],
    verseCommentary: [
      { ref: "Isa 53:4–6", note: "A staggering reversal: the Servant doesn't suffer for His *own* failures, but bears the collective iniquity laid on Him by the LORD." },
      { ref: "Isa 53:10–12", note: "After being 'cut off from the land of the living,' He *sees His offspring* and His days are *prolonged*—quietly pointing to resurrection triumph!" },
    ],
    featuredStrongs: ["H7965", "H5771", "H6662"],
    quiz: [
      {
        prompt: "Why is the Great Isaiah Scroll from the Dead Sea Scrolls so significant for studying Isaiah 53?",
        options: [
          "It was written in English",
          "It predates Jesus by over 100 years and matches our modern Hebrew text closely",
          "It omits chapter 53 entirely",
          "It was found in Rome",
        ],
        correctIndex: 1,
        explanation: "Dating to c. 125 BC, the scroll proves Isaiah 53 was written well before Christ and preserved with remarkable fidelity.",
      },
      {
        prompt: "What detail in Isaiah 53:10–11 quietly foreshadows resurrection after the Servant's death?",
        options: [
          "He refuses to die",
          "After His soul is made a guilt offering, He sees light, prolongs His days, and justifies many",
          "He sails to Tarshish",
          "His tomb is lost",
        ],
        correctIndex: 1,
        explanation: "Being killed (v. 8–9) yet afterward seeing offspring, prospering, and dividing spoil (v. 10–12) points directly to vindication beyond the grave.",
      },
    ],
    reflectionPrompt: "Where do you see the tension between human expectation ('no stately form') and God's saving wisdom in Isaiah 53?",
    unlocksFieldGuideIds: ["arch-dead-sea-scrolls"],
  },
  {
    id: "adv-daniel-7",
    slug: "daniel-7-son-of-man",
    track: "advanced",
    order: 2,
    title: "Four Beasts & the Son of Man",
    subtitle: "Decoding apocalyptic imagery in Daniel 7 (written in Aramaic!)",
    xpReward: 195,
    pillar: "prophets",
    estimatedMinutes: 16,
    passages: [{ label: "Daniel 7:1–14", bookCode: "DAN", chapter: 7, startVerse: 1, endVerse: 14 }],
    historicalContext: {
      era: "Exile",
      date: "c. 553 BC",
      author: "Daniel",
      region: "Babylon",
      setting: "Chapters 2–7 of Daniel are uniquely written in *Aramaic* (the international empire language of Babylon & Persia) to address the nations directly!",
      archaeologyNote: "Neo-Babylonian reliefs along the Ishtar Gate prominently featured winged lions—matching the very first beast emerging from Daniel's chaotic sea.",
      culturalInsights: [
        "In apocalyptic literature, chaotic seas represent rebellious nations and hybrid beasts represent brutal, dehumanizing empires.",
        "Jesus used 'Son of Man' as His favorite self-title over 80 times—reaching straight back to Daniel 7:13–14!",
      ],
    },
    contextChips: [
      { label: "Aramaic Section", kind: "word", detail: "BSB interlinear tags Daniel 2:4b–7:28 as Aramaic—distinct from Hebrew—signaling a message for all earthly empires." },
      { label: "Riding the Clouds", kind: "culture", detail: "In the Old Testament, *only* God rides the clouds (Ps 104:3, Isa 19:1)—making Jesus' quote of Dan 7:13 at His trial a breathtaking claim to divinity!" },
    ],
    verseCommentary: [
      { ref: "Dan 7:9–10", note: "The courtroom of the Ancient of Days eclipses earthly tyranny: kingdoms roar, yet God calmly opens the books and holds final judgment." },
      { ref: "Dan 7:13–14", note: "In contrast to grotesque beasts, true dominion is handed to one who is truly *human* ('like a son of man') yet shares divine cloud-riding glory." },
    ],
    featuredStrongs: ["H5971", "H4437"],
    quiz: [
      {
        prompt: "What language is Daniel 7 uniquely written in (along with chapters 2–6)?",
        options: ["Latin", "Aramaic", "Egyptian", "Koine Greek"],
        correctIndex: 1,
        explanation: "Aramaic was the diplomatic lingua franca of Babylon and Persia, underscoring God's sovereignty over all nations.",
      },
      {
        prompt: "Why was Jesus' reference to Daniel 7:13 ('coming on the clouds') at His trial so explosive?",
        options: [
          "Cloud-riding imagery in the OT was reserved for God alone, signaling a divine claim",
          "Clouds were banned in Roman law",
          "It predicted heavy rain in Jerusalem",
          "It rejected the Old Testament",
        ],
        correctIndex: 0,
        explanation: "By uniting 'Son of Man' with divine cloud-riding authority, Jesus explicitly claimed equality with God's everlasting throne.",
      },
    ],
    reflectionPrompt: "How does Daniel 7's vision of God's unshakeable kingdom reframe your anxiety about unstable earthly politics?",
    unlocksFieldGuideIds: ["arch-cyrus-cylinder"],
  },
  {
    id: "adv-jonah",
    slug: "jonah-and-reluctant-mercy",
    track: "advanced",
    order: 3,
    title: "Jonah & Nineveh's Repentance",
    subtitle: "The satirical Minor Prophet exposing narrow nationalism vs. God's heart",
    xpReward: 180,
    pillar: "prophets",
    estimatedMinutes: 14,
    passages: [
      { label: "Jonah 1:1–6", bookCode: "JON", chapter: 1, startVerse: 1, endVerse: 6 },
      { label: "Jonah 4:1–11", bookCode: "JON", chapter: 4, startVerse: 1, endVerse: 11 },
    ],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 780–750 BC (2 Kings 14:25)",
      author: "Jonah / Anonymous",
      region: "Joppa → Tarshish? vs. Nineveh (~550 mi NE)",
      setting: "Nineveh was the brutal capital of Assyria, famous for skinning captives alive and piling skulls outside city gates—explaining why Jonah despised showing them mercy.",
      archaeologyNote: "Massive palace reliefs from Nineveh (now in the British Museum) depict the ruthless warfare that gave Israel deep trauma toward Assyria.",
      culturalInsights: [
        "Joppa to Tarshish (likely southern Spain) was ~2,000+ miles in the exact opposite direction from Nineveh!",
        "Notice the irony: pagan sailors and even cows repent promptly, while the Hebrew prophet sulks!",
      ],
    },
    contextChips: [
      { label: "550 mi vs. 2,000+ mi", kind: "geography", detail: "Jonah sailed roughly four times farther west to escape a 550-mile overland mission northeast!" },
      { label: "Citing Exodus 34:6", kind: "word", detail: "In Jonah 4:2, Jonah quotes God's gracious creed—as a *complaint*! He knew God would forgive Nineveh if they repented." },
    ],
    verseCommentary: [
      { ref: "Jon 4:2", note: "This is the theological heart of the book: Jonah didn't flee out of fear of failure—he fled out of fear that God would *succeed* in saving Israel's enemy!" },
      { ref: "Jon 4:11", note: "The book ends with an open question aimed straight at the reader—inviting us to share God's compassion for outsiders." },
    ],
    featuredStrongs: ["H2617", "H7356"],
    quiz: [
      {
        prompt: "According to Jonah 4:2, why did Jonah originally run away to Tarshish?",
        options: [
          "He was afraid of heights",
          "He knew God was gracious and compassionate and might forgive Nineveh",
          "He forgot the road to Assyria",
          "He had no sandals",
        ],
        correctIndex: 1,
        explanation: "Jonah quoted Exodus 34:6 bitterly—revealing his resentment toward God's mercy for Israel's enemy.",
      },
      {
        prompt: "How does the book of Jonah deliberately end?",
        options: [
          "With a coronation ceremony",
          "With an open question from God inviting readers to examine their own hearts",
          "With Nineveh's immediate destruction",
          "With a temple blueprint",
        ],
        correctIndex: 1,
        explanation: "God's final question leaves us wondering: will we resent grace or rejoice in it?",
      },
    ],
    reflectionPrompt: "Who is a 'Ninevite'—someone hard to love—whom God might be inviting you to pray for instead of resent?",
    unlocksFieldGuideIds: ["geo-nineveh"],
  },
  {
    id: "adv-hebrews-9",
    slug: "christ-our-high-priest",
    track: "advanced",
    order: 4,
    title: "Christ Our Eternal High Priest",
    subtitle: "Connecting Leviticus 16 to Hebrews 9's once-for-all redemption",
    xpReward: 200,
    pillar: "epistles",
    estimatedMinutes: 16,
    passages: [{ label: "Hebrews 9:1–14", bookCode: "HEB", chapter: 9, startVerse: 1, endVerse: 14 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 65–69 (likely before AD 70 temple destruction)",
      author: "Anonymous apostolic teacher",
      region: "Written to Jewish-Christian communities",
      setting: "Tempted by persecution to drift back toward familiar temple rituals, believers needed to see that every shadow in Leviticus has found its substance in Christ.",
      archaeologyNote: "First-century silver half-shekel temple taxes and inscriptions describing the Holy of Holies emphasize how startlingly bold Hebrews' claim was: the curtain is open through Jesus!",
      culturalInsights: [
        "Hebrews argues from 'lesser to greater' (kal vachomer, classic Jewish rabbinic logic): if animal blood cleaned externally, how much more does Christ's willing self-offering cleanse the conscience!",
      ],
    },
    contextChips: [
      { label: "Conscience (Syneidēsis)", kind: "word", detail: "Animal sacrifices could reset ceremonial status, but only Christ's blood cleanses inner guilt permanently." },
      { label: "Once for All (Ephapax)", kind: "word", detail: "No annual repeat needed—Jesus' single sacrifice stands unrepeatable and complete forever." },
    ],
    verseCommentary: [
      { ref: "Heb 9:11–12", note: "Jesus enters not an earthly tent built by human hands, but heaven itself—not with bull or goat blood, but His own." },
      { ref: "Heb 9:14", note: "Cleansing isn't merely to stop feeling bad; it sets us free 'to serve the living God!'" },
    ],
    featuredStrongs: ["G129", "G3085", "G4893"],
    quiz: [
      {
        prompt: "What crucial difference does Hebrews 9:12–14 contrast between animal sacrifices and Christ's sacrifice?",
        options: [
          "Animal sacrifices were never commanded",
          "Christ entered the true heavenly sanctuary *once for all* with His own blood, cleansing the conscience",
          "Christ needed to repeat His sacrifice annually",
          "Temple furniture disappeared in Moses' day",
        ],
        correctIndex: 1,
        explanation: "The earthly tabernacle was a shadow pointing to Christ's permanent, conscience-cleansing redemption.",
      },
      {
        prompt: "What ultimate goal does Hebrews 9:14 give for having our consciences cleansed?",
        options: ["To withdraw from people", "To serve the living God", "To gain wealth", "To stop reading the Old Testament"],
        correctIndex: 1,
        explanation: "Grace frees us from dead works and guilt so we can joyfully serve the living God.",
      },
    ],
    reflectionPrompt: "How does Hebrews 9 help transform how you read dense Old Testament tabernacle and sacrifice chapters?",
    unlocksFieldGuideIds: ["arch-siloam"],
  },
  {
    id: "adv-romans-3",
    slug: "justification-and-righteousness-romans-3",
    track: "advanced",
    order: 5,
    title: "Just & the Justifier",
    subtitle: "The pivotal hinge paragraph of the entire New Testament",
    xpReward: 210,
    pillar: "epistles",
    estimatedMinutes: 17,
    passages: [{ label: "Romans 3:21–26", bookCode: "ROM", chapter: 3, startVerse: 21, endVerse: 26 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "After spending 2.5 chapters demonstrating that *both* Gentiles and Jews stand guilty before God, Paul bursts open with two electric words: 'But now...'",
      archaeologyNote: "First-century Roman slave markets give vivid backdrop to *apolytrosis* ('redemption')—the price paid to buy a captive's freedom papers.",
      culturalInsights: [
        "Luther famously called Romans 3:21–26 the 'chief point and the very central place of the Epistle and of the whole Bible.'",
      ],
    },
    contextChips: [
      { label: "Hilasterion (Propitiation)", kind: "word", detail: "Greek for the golden 'mercy seat' lid on the Ark of the Covenant where Yom Kippur blood met God's holiness." },
      { label: "Redemption (Apolytrōsis)", kind: "word", detail: "Literally buying back a prisoner or slave out of bondage through a ransom payment." },
    ],
    verseCommentary: [
      { ref: "Rom 3:21–22", note: "Righteousness is revealed *apart from the law*, yet *witnessed by the Law and the Prophets*—the OT was pointing here all along!" },
      { ref: "Rom 3:25–26", note: "The cross resolves the deepest moral tension in Scripture: how a holy God forgives sinners without shrugging at sin." },
    ],
    featuredStrongs: ["G1343", "G2435", "G629"],
    quiz: [
      {
        prompt: "What dilemma does Romans 3:26 show the cross uniquely resolves?",
        options: [
          "How to unite Rome and Sparta",
          "How God remains completely righteous/just *and* justifies the sinner who trusts Jesus",
          "How to rebuild Solomon's temple",
          "How to translate Greek into Latin",
        ],
        correctIndex: 1,
        explanation: "At the cross, sin is truly judged AND sinners are freely forgiven—upholding both God's justice and mercy.",
      },
      {
        prompt: "In the Greek Old Testament, what object does hilastērion ('atonement / propitiation') refer to?",
        options: ["The bronze laver", "The golden mercy seat cover of the Ark of the Covenant", "The silver trumpets", "Aaron's turban"],
        correctIndex: 1,
        explanation: "Paul portrays Jesus Himself as the true meeting place of God's holiness and forgiving mercy.",
      },
    ],
    reflectionPrompt: "Why does Paul say in v. 21 that the Law and the Prophets *testify* to salvation by faith rather than contradict it?",
    unlocksFieldGuideIds: ["arch-pilate-stone"],
  },

  // ================= SCHOLAR TRACK (5 lessons) =================
  {
    id: "sch-gen-1-bara",
    slug: "scholar-genesis-bara-tohu",
    track: "scholar",
    order: 1,
    title: "Hebrew Exegesis: Bārāʾ & Tōhū wā-Bōhū",
    subtitle: "Genesis 1:1–5 syntax, rhythm, and cosmic temple cosmology",
    xpReward: 235,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Genesis 1:1–5", bookCode: "GEN", chapter: 1, startVerse: 1, endVerse: 5 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "Ancient Near Eastern Literary Dialogue",
      author: "Moses (trad.)",
      region: "Fertile Crescent / Ancient Levant",
      setting: "Examine the opening seven Hebrew words of Genesis 1:1 (28 letters!) and how Genesis frames the cosmos as God's ordered sanctuary-temple.",
      archaeologyNote: "Toggle Interlinear below to inspect bərêšîṯ (H7225), bārāʾ (H1254), ʾĕlōhîm (H430), and the untranslated direct-object marker ʾēṯ (H853)!",
      culturalInsights: [
        "tōhū wā-bōhū ('formless and void') is a rhyming Hebrew word pair indicating unformed potential awaiting structure (Days 1–3) and inhabitants (Days 4–6).",
        "Notice the untranslated Hebrew particle ʾēṯ ('Aleph-Tav', first & last letters of the Hebrew alphabet)—the grammar marker of the definite direct object.",
      ],
    },
    contextChips: [
      { label: "7 Words / 28 Letters", kind: "word", detail: "The opening Hebrew verse is mathematically balanced around the sacred number 7, preparing the 7-day Sabbath pinnacle." },
      { label: "Forming → Filling", kind: "culture", detail: "Days 1–3 resolve tōhū (formless realms: light, sky/sea, land); Days 4–6 resolve bōhū (filling those realms: luminaries, birds/fish, animals/humans)." },
    ],
    verseCommentary: [
      { ref: "Gen 1:1", note: "bārāʾ appears with singular verb alongside plural-form ʾĕlōhîm—classic Hebrew grammar of majesty uniting transcendence with undivided oneness." },
      { ref: "Gen 1:2", note: "mərāḥep̱eṯ ('hovering') appears only here and Deuteronomy 32:11 (an eagle fluttering over its nest)—signaling tender, attentive creative care." },
    ],
    featuredStrongs: ["H7225", "H1254", "H430", "H8414", "H7307"],
    quiz: [
      {
        prompt: "What grammatical feature makes 'ʾĕlōhîm bārāʾ' in Genesis 1:1 remarkable in Hebrew?",
        options: [
          "Both are feminine",
          "Plural-form noun ʾĕlōhîm paired with a *singular* verb bārāʾ",
          "There is no verb",
          "It is written in Greek",
        ],
        correctIndex: 1,
        explanation: "The singular verb anchors Israel's strict monotheism while the plural-form noun emphasizes majesty and fullness.",
      },
      {
        prompt: "Where else in the Torah does the rare verb mərāḥep̱eṯ ('hovering', Gen 1:2) appear?",
        options: ["Leviticus 11", "Deuteronomy 32:11 (an eagle brooding over its young)", "Numbers 22", "Exodus 14"],
        correctIndex: 1,
        explanation: "The Spirit hovers not like an angry storm god, but with attentive, life-giving tenderness over creation.",
      },
    ],
    reflectionPrompt: "Toggle Interlinear ON for Genesis 1:1–5 and inspect the Strong's entry for ʾēṯ (H853) and rûaḥ (H7307). What nuance jumped out?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-exo-34-chesed",
    slug: "scholar-exodus-34-chesed",
    track: "scholar",
    order: 2,
    title: "The Character Creed: Ḥesed & ʾĕmeṯ",
    subtitle: "Exegesis of Exodus 34:1–10, the most quoted verse in the Old Testament",
    xpReward: 245,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Exodus 34:1–10", bookCode: "EXO", chapter: 34, startVerse: 1, endVerse: 10 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC (After Golden Calf Renewal)",
      author: "Moses",
      region: "Mount Sinai",
      setting: "Right after Israel shattered the covenant with the golden calf, Moses asks to see God's glory. God responds not with a light show alone, but by preaching His own *Name*.",
      archaeologyNote: "Exodus 34:6–7 echoes across Numbers 14, Psalm 86, 103, 145, Joel 2, Jonah 4, Nahum 1, and Nehemiah 9—the Old Testament's own theological creed!",
      culturalInsights: [
        "ʾerek ʾappayim ('slow to anger') literally means 'long of nostrils'—idiomatically, taking a deep slow breath rather than flaring hot!",
        "John 1:14 ('full of grace and truth') directly translates the paired Hebrew concepts ḥesed we-ʾĕmeṯ!",
      ],
    },
    contextChips: [
      { label: "Long of Nostrils", kind: "word", detail: "Hebrew ʾerek ʾappayim is an unforgettable physical idiom for God's patient restraint." },
      { label: "Grace & Truth Echo", kind: "culture", detail: "John 1:14 deliberately casts Jesus as the walking, living embodiment of Exodus 34:6!" },
    ],
    verseCommentary: [
      { ref: "Exo 34:6", note: "The five-fold litany begins with mercy before justice: raḥûm (womb-compassion), ḥannûn (gracious), slow to anger, abounding in ḥesed (covenant love) and ʾĕmeṯ (truth/faithfulness)." },
      { ref: "Exo 34:7", note: "Notice the asymmetry: mercy multiplies to *thousands* (of generations), while accountability confronts unrepentant sin to the 3rd/4th." },
    ],
    featuredStrongs: ["H7349", "H2587", "H2617", "H571"],
    quiz: [
      {
        prompt: "Which New Testament prologue phrase directly echoes the Hebrew pair 'ḥesed we-ʾĕmeṯ' of Exodus 34:6?",
        options: [
          "John 1:14 — 'full of grace and truth'",
          "Matthew 1:1 — 'son of Abraham'",
          "Acts 1:8 — 'ends of the earth'",
          "Revelation 1:1 — 'things to come'",
        ],
        correctIndex: 0,
        explanation: "When the Word 'tabernacles' among us full of grace and truth, John echoes both the Sinai tabernacle and Exodus 34:6!",
      },
      {
        prompt: "What does the Hebrew idiom underlying 'slow to anger' literally mean?",
        options: ["Quiet of feet", "Long of nostrils/breathing", "Heavy of shoulder", "Deep of pocket"],
        correctIndex: 1,
        explanation: "It paints a vivid contrast with flaring fury: God takes a long, patient breath before judging.",
      },
    ],
    reflectionPrompt: "How does noticing the asymmetry between mercy ('thousands') and judgment ('third and fourth') reshape your theology of God's heart?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-1-logos",
    slug: "scholar-john-1-logos",
    track: "scholar",
    order: 3,
    title: "The Logos Prologue",
    subtitle: "John 1:1–18: Imperfect verbs, anarthrous Theos & Tabernacle theology",
    xpReward: 250,
    pillar: "languages",
    estimatedMinutes: 19,
    passages: [{ label: "John 1:1–18", bookCode: "JHN", chapter: 1, startVerse: 1, endVerse: 18 }],
    historicalContext: {
      era: "Life of Christ / Johannine Literature",
      date: "c. AD 85–95",
      author: "John the Apostle",
      region: "Ephesus",
      setting: "John weaves Genesis 1 ('In the beginning'), Jewish Wisdom/Word theology (Memra), and Hellenistic philosophy (Logos) into a stunning hymn of the Incarnation.",
      archaeologyNote: "Toggle Interlinear to inspect ἦν (imperfect 'was continuously existing') versus ἐγένετο (aorist 'came into being' / 'became').",
      culturalInsights: [
        "In v. 1c ('kai Theos ēn ho Logos'), placing *Theos* before the verb without the article highlights qualitative deity (what the Word *is* in essence) without collapsing the Father and Son into one person!",
        "eskēnōsen in v. 14 literally means 'pitched His tent / tabernacled among us'—fulfilling Exodus 40!",
      ],
    },
    contextChips: [
      { label: "ēn vs. egeneto", kind: "word", detail: "The Word continuously *was* (ēn, imperfect) in eternity; creation *came into being* (egeneto, aorist). Clear ontological distinction!" },
      { label: "Tabernacled (eskēnōsen)", kind: "word", detail: "Greek verb sharing consonants with Hebrew šākan ('dwell')—root of Shekinah glory!" },
    ],
    verseCommentary: [
      { ref: "John 1:1", note: "Three balanced clauses: eternity (v. 1a), personal distinction *pros ton Theon* ('face-to-face with God', v. 1b), and shared divine nature (*Theos ēn ho Logos*, v. 1c)." },
      { ref: "John 1:14", note: "John merges Sinai's tent of meeting with the revelation of Exodus 34:6: we beheld His glory, full of grace and truth." },
    ],
    featuredStrongs: ["G746", "G3056", "G2316", "G4637", "G5485"],
    quiz: [
      {
        prompt: "What verb contrast in John 1:1–3 separates the eternal Word from created things?",
        options: [
          "Present vs. future",
          "ēn (imperfect: continually existed) vs. egeneto (aorist: came into being)",
          "Passive vs. active",
          "Singular vs. dual",
        ],
        correctIndex: 1,
        explanation: "The Word never 'began'—He already existed continuously when everything else came into being through Him.",
      },
      {
        prompt: "What Old Testament reality does the Greek verb eskēnōsen ('dwelt/tabernacled', John 1:14) evoke?",
        options: [
          "The Tower of Babel",
          "The wilderness Tabernacle where God's glory dwelled among Israel",
          "Solomon's merchant fleet",
          "Joshua's siege of Ai",
        ],
        correctIndex: 1,
        explanation: "Jesus becomes the living meeting place between heaven and earth.",
      },
    ],
    reflectionPrompt: "Inspect Greek G3056 (Logos) and G2316 (Theos) in the interlinear viewer. How does the Word order of John 1:1c prevent both modalism and polytheism?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-3-hilasterion",
    slug: "scholar-romans-3-hilasterion",
    track: "scholar",
    order: 4,
    title: "Dikaiosynē & Hilastērion Exegesis",
    subtitle: "Lexical study of Romans 3:21–26 and the debate over 'faith of/in Christ'",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 20,
    passages: [{ label: "Romans 3:21–26", bookCode: "ROM", chapter: 3, startVerse: 21, endVerse: 26 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Examine two famous scholarly discussions inside one paragraph: the LXX background of hilastērion (propitiation vs. expiation) and the genitive phrase *pistis Iēsou Christou* (objective 'faith in Christ' vs. subjective 'faithfulness of Christ').",
      archaeologyNote: "Greek papyri from the Roman era confirm *dōrean* (v. 24, 'freely/as a gift') also describes something done 'without cause' (cf. John 15:25 'hated me without cause')—underscoring pure unmerited grace!",
      culturalInsights: [
        "In the Septuagint (LXX), *hilastērion* translates Hebrew *kappōreṯ*—the solid-gold mercy seat cover of the Ark (Exod 25:17, Lev 16:14).",
        "Notice how Paul links *both* justice/satisfaction (propitiation) AND cleansing/removal (expiation) at the cross.",
      ],
    },
    contextChips: [
      { label: "Dōrean (Freely)", kind: "word", detail: "Means 'without charge or cause'—grace has zero hidden invoice." },
      { label: "Pistis Christou", kind: "word", detail: "Scholars note Paul holds both truths: Jesus' faithful obedience achieves salvation, and our trusting faith receives it." },
    ],
    verseCommentary: [
      { ref: "Rom 3:24", note: "Stacked triple metaphor in one sentence: legal court (*dikaioumenoi*, justified), slave market (*apolytrōsis*, redeemed), and temple altar (*hilastērion*, mercy seat)!" },
      { ref: "Rom 3:25", note: "God 'publicly displayed' (*proetheto*) Christ—contrasting the hidden dark Holy of Holies once a year with an open cross visible to the whole world!" },
    ],
    featuredStrongs: ["G1343", "G1344", "G2435", "G629", "G4102"],
    quiz: [
      {
        prompt: "Which Hebrew Old Testament word does Greek hilastērion regularly translate in the Septuagint?",
        options: ["šālôm (peace)", "kappōreṯ (the golden mercy seat cover of the Ark)", "bārāʾ (create)", "dāḇār (word)"],
        correctIndex: 1,
        explanation: "On Yom Kippur blood was sprinkled on the kappōreṯ/hilastērion—now publicly fulfilled at the cross!",
      },
      {
        prompt: "Which three metaphors does Paul stack together inside Romans 3:24–25?",
        options: [
          "Farming, fishing, and sailing",
          "Law court (justified), marketplace (redeemed), and temple altar (mercy seat)",
          "Warfare, running, and boxing",
          "Music, poetry, and painting",
        ],
        correctIndex: 1,
        explanation: "No single metaphor is large enough to contain the cross, so Paul unites legal, liberation, and sacrificial imagery.",
      },
    ],
    reflectionPrompt: "Why is it helpful to hold together both the 'faithfulness of Christ' and our 'faith in Christ' when studying Romans 3:22?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rev-21-temple",
    slug: "scholar-revelation-21-new-creation",
    track: "scholar",
    order: 5,
    title: "New Creation & Temple-City Exegesis",
    subtitle: "Revelation 21:1–8 completing the Genesis 1–2 arc",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Revelation 21:1–8", bookCode: "REV", chapter: 21, startVerse: 1, endVerse: 8 }],
    historicalContext: {
      era: "Johannine Letters & New Creation",
      date: "c. AD 95",
      author: "John the Apostle",
      region: "Island of Patmos → Seven Churches of Asia",
      setting: "Revelation 21 deliberately parallels Genesis 1–2 and Ezekiel 40–48: God doesn't merely evacuate believers *out* of creation—He renews heaven and earth so His dwelling (*skēnē*) comes down *here*.",
      archaeologyNote: "In Revelation 21:16, the New Jerusalem is a perfect *cube*—matching the exact geometric shape of the Holy of Holies (1 Kings 6:20)! The entire city becomes the Holy of Holies.",
      culturalInsights: [
        "Note *kainos* ('new in quality/renewed') rather than *neos* ('brand new in time/unrelated')—signaling redeemed continuity, not annihilation.",
        "'No longer any sea' (v. 1) echoes Daniel 7's chaotic sea of beastly empires—not abolishing oceans, but ending chaos, threat, and separation!",
      ],
    },
    contextChips: [
      { label: "Kainos vs. Neos", kind: "word", detail: "Greek kainos emphasizes qualitative renewal—creation healed and glorified, echoing Romans 8:21." },
      { label: "Perfect Cube City", kind: "measure", detail: "12,000 stadia (~1,400 miles) cubed! Both width, length, and height are equal—just like the Holy of Holies in Solomon's temple." },
    ],
    verseCommentary: [
      { ref: "Rev 21:3", note: "skēnē ('dwelling/tabernacle') closes the arc started in Exodus 25 and incarnated in John 1:14—now cosmic and unbreakable!" },
      { ref: "Rev 21:5", note: "Notice the exact precision: NOT 'I am making all *new things*,' but 'I am making *all things new*!'" },
    ],
    featuredStrongs: ["G2537", "G4633", "G3772", "G1093"],
    quiz: [
      {
        prompt: "What geometric shape of the Old Testament sanctuary does the New Jerusalem replicate in Revelation 21:16?",
        options: ["A pyramid", "A perfect cube—the Holy of Holies", "An octagon", "A semicircle"],
        correctIndex: 1,
        explanation: "Because God dwells directly with His people, there is no longer a separate inner sanctuary—the whole city is the Holy of Holies.",
      },
      {
        prompt: "What does the Greek adjective kainos (used in 'new heaven and new earth') emphasize?",
        options: [
          "Qualitative renewal and transformation",
          "Temporary replacement",
          "Purely digital existence",
          "Complete erasure of memory",
        ],
        correctIndex: 0,
        explanation: "God restores and glorifies His creation rather than abandoning it—making 'all things new.'",
      },
    ],
    reflectionPrompt: "How does knowing the biblical story ends with heaven *coming down to a renewed earth* reshape how you live today?",
    unlocksFieldGuideIds: [],
  },
];

export function getTrackMeta(id: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function getLessonsByTrack(track: TrackId): Lesson[] {
  return LESSONS.filter((l) => l.track === track).sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug || l.id === slug);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
