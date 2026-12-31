import type { Lesson } from "./types";

/**
 * Intermediate Track — Chronological Genesis 1–3 Opening (Basic Revelation Level)
 */
export const INTERMEDIATE_GENESIS_OPEN: Lesson[] = [
  {
    id: "int-gen-1-creation-order",
    slug: "int-gen-1-creation-covenant-order",
    track: "intermediate",
    unit: "Era 1: Creation & Primeval History (Genesis 1–11)",
    order: 1,
    title: "Creation's Covenant Order & the Seventh-Day Blessing",
    subtitle: "Genesis 1:1–2:3—How the 6 days form and fill Earth, and why God made the Seventh Day holy",
    xpReward: 150,
    pillar: "context",
    estimatedMinutes: 10,
    passages: [
      { label: "Genesis 1:1–31", bookCode: "GEN", chapter: 1, startVerse: 1, endVerse: 31 },
      { label: "Genesis 2:1–3", bookCode: "GEN", chapter: 2, startVerse: 1, endVerse: 3 },
    ],
    historicalContext: {
      era: "Creation & Primeval History",
      date: "Beginning of Time",
      author: "Moses",
      region: "Ancient Near East",
      setting: "Israel heard Genesis 1 after leaving Egypt — a world packed with competing sun, river, and animal gods. Moses shows there is **only ONE Creator (`ʾĔlōhîm`)** who effortlessly **forms** three realms on Days 1–3 (light, sky/sea, land) and **fills** those exact three realms on Days 4–6 (sun/moon/stars, birds/fish, animals/people), crowning humanity in **His own image** and blessing **Day 7 (`Sabbath`)** as sacred rest.",
      archaeologyNote: "Unlike Egyptian and Babylonian myths where gods fought bloody battles to build the earth, Genesis 1 portrays **peaceful, spoken order** — every creature blessed and declared good.",
      culturalInsights: [
        "Notice the rhythmic pattern across Days 1–6: *'And God said… and it was so… and God saw that it was good.'*",
        "Calling the Seventh Day **holy** (`2:3`) establishes the rhythm of weekly worship and rest that shaped Israel right into Jesus' day.",
      ],
    },
    contextChips: [
      { label: "Days 1–3 Form / 4–6 Fill", kind: "culture", detail: "Day 1 ↔ Day 4 (light & lights), Day 2 ↔ Day 5 (sky/sea & birds/fish), Day 3 ↔ Day 6 (land & land life)." },
      { label: "Image of God (1:27)", kind: "word", detail: "Every man and woman reflects God's worth and is entrusted with caring stewardship over creation." },
    ],
    verseCommentary: [
      { ref: "Gen 1:1", note: "**`Bārāʾ` (`H1254`)** is reserved exclusively for God's creative power — everything begins with Him." },
      { ref: "Gen 2:3", note: "God rested not because He grew tired, but to **celebrate His finished work** and invite us to share His joy." },
    ],
    featuredStrongs: ["H1254", "H7307", "H7673"],
    godCharacterRecap: {
      headline: "God Is an Orderly, Generous Creator Who Designs Everything for Life and Joyful Rest!",
      attributes: ["Sovereign-Creator", "Order-Maker", "Dignity-Giver", "Sabbath-Blesser"],
      summary: "From the very first chapter, Scripture shows a **good King** who builds a flourishing home and calls us His image-bearers.",
    },
    quiz: [
      {
        prompt: "How do Days 1–3 and Days 4–6 of Genesis 1 pair together?",
        options: [
          "Days 4–6 repeat the same creations with greater detail",
          "Days 1–3 form three realms and Days 4–6 fill those realms",
          "Days 1–3 focus on earth while Days 4–6 focus only on heaven",
          "Days 4–6 reverse the order established on the first three days",
        ],
        correctIndex: 1,
        explanation: "God's symmetry directly answers 'formless and empty' in Genesis 1:2: Days 1–3 form light, sky/sea, and land, and Days 4–6 fill those exact realms with lights, birds/fish, and land creatures.",
      },
      {
        prompt: "Why did God bless and rest on the Seventh Day (Genesis 2:2–3)?",
        options: [
          "Because forming humanity drained His creative power",
          "To mark creation finished and set a holy rhythm of rest",
          "To pause His work until Adam completed the garden",
          "To separate heavenly worship from earthly labor",
        ],
        correctIndex: 1,
        explanation: "God did not rest from exhaustion; Sabbath rest celebrates His finished work and invites humanity into a sacred weekly rhythm of joy and trust.",
      },
    ],
    reflectionPrompt: "How does knowing you are made in God's image and invited into His rest reshape how you treat your work and your week?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "int-gen-3-fall-rescue",
    slug: "int-gen-3-fall-fig-leaves-covering",
    track: "intermediate",
    unit: "Era 1: Creation & Primeval History (Genesis 1–11)",
    order: 2,
    title: "The Fall, Fig Leaves & God's First Blood Covering",
    subtitle: "Genesis 3:1–24—How sin entered, why self-made coverings fail, and God's first promise of a Savior",
    xpReward: 150,
    pillar: "context",
    estimatedMinutes: 10,
    passages: [{ label: "Genesis 3:1–24", bookCode: "GEN", chapter: 3, startVerse: 1, endVerse: 24 }],
    historicalContext: {
      era: "Creation & Primeval History",
      date: "Eden Crisis",
      author: "Moses",
      region: "Garden of Eden",
      setting: "Genesis 3 explains why a good world now aches with shame, thorns, and death. Notice the serpent's tactic: twisting God's generous permission (*'eat freely of every tree'*, 2:16) into suspicion (*'Did God really say?'*). Instantly shame drives Adam and Eve to sew **fig leaves** and hide — yet God walks straight into the garden calling *'Where are you?'*, promises a **crushing Seed of the woman (3:15)**, and **clothes them in animal skins (3:21)** — foreshadowing Israel's entire sacrificial system!",
      archaeologyNote: "The **Cherubim** placed at Eden's eastern gate (`3:24`) became the exact guardian figures later embroidered on the Tabernacle veil (`Exod 26:31`).",
      culturalInsights: [
        "Genesis 3:15 is called the *Protoevangelium* ('first gospel') — the very first hint of Christ defeating Satan.",
        "Leaving Eden eastward sets up the Bible's lifelong journey back into God's presence.",
      ],
    },
    contextChips: [
      { label: "Genesis 3:15 Promise", kind: "word", detail: "Before Adam or Eve is sentenced, God promises the **woman's Seed (`zeraʿ`)** will crush the serpent's head!" },
      { label: "Skins vs. Fig Leaves", kind: "culture", detail: "Our handmade excuses (*fig leaves*) fail; **God provides a sacrificial covering (`3:21`)!**" },
    ],
    verseCommentary: [
      { ref: "Gen 3:9", note: "*'Where are you?'* isn't a question of lost location — it is **mercy inviting hiding sinners back into honest relationship!**" },
      { ref: "Gen 3:21", note: "The first death in Scripture happens so **guilty sinners can be clothed** — pointing directly to the Lamb of God." },
    ],
    featuredStrongs: ["H5175", "H2233", "H3742"],
    godCharacterRecap: {
      headline: "God Confronts Sin Honestly—and Immediately Steps In With a Promise and a Covering!",
      attributes: ["Truth-Keeper", "Seeking-Father", "Promise-Maker", "Merciful-Coverer"],
      summary: "Even on humanity's darkest day, **God met hiding rebels with grace, a rescue promise, and durable clothing.**",
    },
    quiz: [
      {
        prompt: "What was the serpent's very first strategy to tempt Eve in Genesis 3:1?",
        options: [
          "Threatening Eve with banishment from the garden",
          "Casting doubt on God's spoken word and goodness",
          "Promising Eve greater rule over Adam's household",
          "Claiming the tree belonged to rival garden spirits",
        ],
        correctIndex: 1,
        explanation: "By asking 'Did God really say?', the serpent twisted God's generous permission (Gen 2:16) into suspicion that God was withholding good.",
      },
      {
        prompt: "How does God providing **garments of skin** (Genesis 3:21) point forward to the rest of the Bible?",
        options: [
          "It marks the start of trade and weaving across Eden",
          "It foreshadows a sacrificial covering provided by God",
          "It cancels the requirement to till the ground daily",
          "It establishes leather garments exclusively for priests",
        ],
        correctIndex: 1,
        explanation: "Self-made fig leaves fade quickly; God's provision of animal skins anticipates Israel's sacrificial system and Christ's covering for human shame.",
      },
    ],
    reflectionPrompt: "When you mess up, do you run *into the bushes* like Adam and Eve, or step into the open to meet the Father's grace?",
    unlocksFieldGuideIds: [],
  },
];
