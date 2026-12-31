import type { Lesson } from "./types";

/**
 * Advanced Track Expansion — "The World Between the Testaments" Bridge (Era 8 -> Era 9)
 * Deepening Second Temple historical, textual, and canonical preparation for the Gospels.
 */
export const ADVANCED_EXPANSION: Lesson[] = [
  {
    id: "adv-e8-between-apocalyptic",
    slug: "adv-e8-between-testaments-daniel-lxx-second-temple",
    track: "advanced",
    unit: "Era 8: Return from Exile & Persian Era (Ezra–Malachi)",
    order: 302,
    arcName: "Between the Testaments",
    arcPart: "Part 1 of 2",
    title: "Between the Testaments (Part 1): Daniel's Empires, the Septuagint & Second Temple Fidelity",
    subtitle: "Daniel 11:2–4 & 11:31–35 — Prophetic sovereignty over Persia, Greece, and Seleucid crisis preparing the Gospel stage",
    xpReward: 210,
    pillar: "history",
    estimatedMinutes: 15,
    passages: [
      { label: "Daniel 11:2–4", bookCode: "DAN", chapter: 11, startVerse: 2, endVerse: 4 },
      { label: "Daniel 11:31–35", bookCode: "DAN", chapter: 11, startVerse: 31, endVerse: 35 },
    ],
    historicalContext: {
      era: "Intertestamental / Second Temple Bridge",
      date: "c. 430–130 BC",
      author: "Daniel (bridging Malachi → New Testament)",
      region: "Judea, Ptolemaic Egypt & Seleucid Syria",
      setting: "Bridging Malachi to Matthew requires tracking **three interlocking shifts**. **1) Imperial succession**: Persian dominance gave way to Alexander the Great (332 BC) and his four divided successor kingdoms (Daniel 11:4)—placing Judea squarely on the contested frontier between Ptolemaic Egypt and Seleucid Syria. **2) The Septuagint (LXX, c. 250–150 BC)**: Translating Hebrew Scripture into **Koine Greek** in Alexandria armed diaspora synagogues and later furnished roughly two-thirds of Old Testament quotations inside the New Testament. **3) The Antiochus IV crisis (167–164 BC)**: Desecrating the Temple altar ('abomination of desolation,' echoed in Matt 24:15) sparked Maccabean resistance and crystallized Jewish longing for God's decisive vindication.",
      archaeologyNote: "Coins, papyri from Zenon's archive, and Second Temple scrolls illuminate the rapid Hellenization of Judea—highlighting why faithful families guarded Torah and Messianic hope so fiercely.",
      culturalInsights: [
        "Daniel 11:32 anchors Second Temple faithfulness: 'The people who know their God will stand firm and take action.'",
        "The LXX provided key Greek vocabulary—*kyrios* for YHWH, *christos* for *māšîaḥ*, *ekklēsia* for Israel's assembly—ready-made for New Testament theology.",
      ],
    },
    contextChips: [
      { label: "LXX Theological Bridge", kind: "word", detail: "Greek terms like *christos*, *kyrios*, *hilastērion*, and *ekklēsia* carried OT covenant meaning straight into the NT!" },
      { label: "Antiochus IV Typology", kind: "archaeology", detail: "His 167 BC altar desecration became a real historical shadow pointing ahead to Jesus' Olivet warning (Matt 24:15)." },
    ],
    verseCommentary: [
      { ref: "Dan 11:32", note: "Note the contrast between flattery/compromise and knowing God personally: true endurance flows from deep covenant fidelity." },
      { ref: "Dan 11:35", note: "Suffering does not signal God's defeat; it refines, purifies, and prepares His people for His appointed hour." },
    ],
    featuredStrongs: ["H4437", "G1577", "G4102"],
    godCharacterRecap: {
      headline: "God Turns Shifting Empires and Translated Scrolls Into the Exact Vocabulary of the Gospel.",
      attributes: ["Sovereign-Architect", "Refining", "Covenant-Preserver", "Faithful"],
      summary: "Even amid imperial oppression and cultural pressure, God preserved His Word, forged a global Greek theological vocabulary, and kept Messianic hope burning bright until Bethlehem.",
    },
    quiz: [
      {
        prompt: "Why is the Greek Septuagint (LXX) considered a vital theological bridge between the Old and New Testaments?",
        options: [
          "It permanently replaced the Hebrew Bible in Jerusalem's Temple liturgy and scribal schools",
          "It translated key covenant terms into the shared Greek vocabulary used by NT authors",
          "It harmonized the prophetic books with Greco-Roman philosophy to win imperial patronage",
          "It served as the sole authoritative canon for the Sadducees during the first century",
        ],
        correctIndex: 1,
        explanation: "The Septuagint (LXX, c. 250–150 BC) rendered core Hebrew covenant terms—such as *māšîaḥ* as *christos*, YHWH as *kyrios*, and the assembly as *ekklēsia*—giving diaspora synagogues and New Testament authors a shared Greek Scripture saturated with Old Testament theology.",
      },
      {
        prompt: "Which phrase in Daniel 11:32 describes those who resist imperial compromise during crisis?",
        options: [
          "The wise who withdraw from Judea into desert settlements",
          "The people who know their God will stand firm and take action",
          "The faithful who preserve silence until foreign rule ends",
          "The scribes who negotiate treaties with royal officials",
        ],
        correctIndex: 1,
        explanation: "Daniel 11:32 contrasts compromising flatterers with those whose deep relational knowledge of God produces resilient courage and faithful action under imperial pressure.",
      },
    ],
    reflectionPrompt: "How does seeing God shape language itself (*kyrios, christos, ekklēsia*) through the Septuagint deepen your awe for Scripture's unity?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "adv-e8-between-second-temple",
    slug: "adv-e8-between-testaments-second-temple-scrolls-fullness",
    track: "advanced",
    unit: "Era 8: Return from Exile & Persian Era (Ezra–Malachi)",
    order: 303,
    arcName: "Between the Testaments",
    arcPart: "Part 2 of 2",
    title: "Between the Testaments (Part 2): Second Temple Sects, Dead Sea Scrolls & the Fullness of Time",
    subtitle: "Isaiah 40:3–5 & Galatians 4:4–7 — Qumran textual witness, Messianic expectations, and Rome's prepared stage for Christ",
    xpReward: 215,
    pillar: "history",
    estimatedMinutes: 15,
    passages: [
      { label: "Isaiah 40:3–5", bookCode: "ISA", chapter: 40, startVerse: 3, endVerse: 5 },
      { label: "Galatians 4:4–7", bookCode: "GAL", chapter: 4, startVerse: 4, endVerse: 7 },
    ],
    historicalContext: {
      era: "Second Temple Judaism → Roman Judea",
      date: "130 BC – 4 BC",
      author: "Isaiah & Paul",
      region: "Qumran, Galilee & Jerusalem",
      setting: "Opening **Matthew 1** drops us into a vivid Second Temple world shaped over four centuries. **Dead Sea Scrolls (Qumran, 1947)**—including the **Great Isaiah Scroll (`1QIsaᵃ`, c. 125 BC)**—not only confirmed the breathtaking stability of our Hebrew Old Testament, they showed devout communities literally camping in the wilderness meditating on **Isaiah 40:3** ('Prepare the way of the LORD!'). Meanwhile, **Pharisees** (resurrection & oral halakhah), **Sadducees** (Temple aristocracy), **Herodian rulers**, and **Zealots** wrestled over *how* God would end exile. Into that exact tension walked **John the Baptist** (echoing Isa 40:3) and **the incarnate Son** (`Gal 4:4`, *plērōma tou chronou*).",
      archaeologyNote: "Found in 1947 caves above the Dead Sea, `1QIsaᵃ` predates previously oldest complete Hebrew Isaiah manuscripts by roughly **1,000 years**—and matches the Masoretic text with remarkable fidelity.",
      culturalInsights: [
        "Note why Second Temple Jews still felt 'in exile' even while living in Judea: foreign kings ruled Jerusalem, David's throne stood empty, and the glory cloud had not returned to Herod's Temple.",
        "Jesus arrives announcing the **end of true exile**, stepping onto Israel's stage as the returning Glory of YHWH (John 1:14) and David's eternal King.",
      ],
    },
    contextChips: [
      { label: "1QIsaᵃ (Dead Sea Scrolls)", kind: "archaeology", detail: "c. 125 BC complete Isaiah scroll confirming extraordinary textual preservation across a millennium!" },
      { label: "Plērōma tou Chronou", kind: "word", detail: "Galatians 4:4—'fullness of time': Rome's roads, Greek tongue, synagogues, and aching Messianic hope aligned." },
    ],
    verseCommentary: [
      { ref: "Isa 40:3", note: "Both Qumran scribes and John the Baptist cited Isaiah 40:3—yet John revealed the highway was being cleared not for an army, but for the Lamb of God." },
      { ref: "Gal 4:4-5", note: "Notice **two simultaneous truths**: born under Law (fulfilling Israel's covenant) *so that* we receive full adoption (*huiothesia*) as sons and daughters." },
    ],
    featuredStrongs: ["G5550", "G5206", "G4102"],
    godCharacterRecap: {
      headline: "Every Scroll Preserved, Every Road Paved, and Every Longing Heart Met in the Fullness of Time.",
      attributes: ["Word-Preserving", "Exact-Timing", "Exile-Ending", "Adopting-Father"],
      summary: "When we step from Malachi into Matthew, we discover God was never absent during the 400-year bridge. His Word stood intact, the nations shared one highway, and the long-awaited King walked straight onto the scene.",
    },
    quiz: [
      {
        prompt: "What major textual discovery in 1947 revealed a complete Hebrew Isaiah scroll dating roughly 1,000 years earlier than previous medieval manuscripts?",
        options: [
          "The Elephantine Papyri, preserving Aramaic letters from a Jewish garrison in southern Egypt",
          "The Dead Sea Scrolls at Qumran, including the Great Isaiah Scroll",
          "The Cairo Genizah archive, documenting medieval synagogue life across the Mediterranean",
          "The Nag Hammadi codices, preserving later Gnostic interpretations of the Hebrew prophets",
        ],
        correctIndex: 1,
        explanation: "Discovered in 1947, the Dead Sea Scrolls included the Great Isaiah Scroll (1QIsaᵃ, c. 125 BC), roughly 1,000 years older than previously known complete Hebrew Isaiah manuscripts, confirming remarkable fidelity in scribal transmission.",
      },
      {
        prompt: "Why did many faithful Second Temple Jews still speak of living in 'exile' even though they lived back inside Judea?",
        options: [
          "Roman governors had permanently banned synagogue readings and halted the annual Passover pilgrim feasts",
          "Foreign empires ruled Judea, David's throne stood empty, and God's glory had not filled the Temple",
          "Most Judean communities had lost access to the Torah scrolls and abandoned hope in a future Messiah",
          "The priesthood had replaced the Sinai covenant entirely with Hellenistic civic laws and philosophy",
        ],
        correctIndex: 1,
        explanation: "Although Judeans lived back in the land, Second Temple longing persisted because foreign rulers governed Jerusalem, the Davidic throne remained vacant, and the visible glory cloud had not returned as in Exodus 40 or 1 Kings 8. Jesus arrives announcing the end of true exile as God's indwelling glory (John 1:14).",
      },
    ],
    reflectionPrompt: "How does seeing Jesus end Israel's deepest exile in the 'fullness of time' deepen your confidence that God keeps promises across centuries?",
    unlocksFieldGuideIds: [],
  },
];
