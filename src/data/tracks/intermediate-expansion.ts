import type { Lesson } from "./types";

/**
 * Intermediate Track Expansion:
 * - 3 additional Era 7 (Babylonian Exile) lessons deepening covenant hope (Jer 31, Ezk 37, Dan 9)
 * - 2 Era 8 closing bridge lessons ("The World Between the Testaments") connecting Malachi to Matthew 1
 */
export const INTERMEDIATE_EXPANSION: Lesson[] = [
  // === ERA 7: Fall of Jerusalem & Babylonian Exile (+3 lessons -> 6 total) ===
  {
    id: "int-e7-jer-31-new-covenant",
    slug: "int-e7-jeremiah-31-new-covenant-heart",
    track: "intermediate",
    unit: "Era 7: Fall of Jerusalem & Babylonian Exile (Jeremiah–Daniel)",
    order: 153,
    title: "Jeremiah 31: The New Covenant Written on the Heart",
    subtitle: "Jeremiah 31:31–34 — Right as Jerusalem falls, God promises a deeper covenant of inner renewal and forgiveness",
    xpReward: 160,
    pillar: "prophets",
    estimatedMinutes: 13,
    passages: [{ label: "Jeremiah 31:31–34", bookCode: "JER", chapter: 31, startVerse: 31, endVerse: 34 }],
    lookCloserPrompt:
      "Read vv. 31–34 and list the exact contrast between the covenant made at Sinai and the 'new covenant' God promises here. Who takes the initiative in every 'I will' statement?",
    historicalContext: {
      era: "Fall of Jerusalem & Babylonian Exile",
      date: "c. 587 BC",
      author: "Jeremiah",
      region: "Jerusalem / Babylonian Siege",
      setting: "While Babylon's armies burned Jerusalem's walls and Solomon's Temple, Jeremiah preached God's brightest promise of the entire Old Testament: a **New Covenant** (*bǝrîṯ ḥăḏāšāh*) that would not merely sit on cold stone tablets outside Israel, but be **written straight onto human hearts** by God Himself—culminating in Jesus raising the cup at the Last Supper (Luke 22:20) and Hebrews 8 quoting these exact verses verbatim.",
      archaeologyNote: "Lachish Ostraca (broken pottery army dispatches from c. 588 BC) capture the final frantic weeks of Judah's collapse—right when Jeremiah spoke of a covenant that no invading empire could ever shatter.",
      culturalInsights: [
        "Notice the unbroken covenant thread: Noah (creation preserved), Abraham (promise to nations), Sinai (Torah & worship), David (eternal King), and now Jeremiah's New Covenant (transformed hearts & complete forgiveness).",
        "The problem at Sinai was never God's holy Law—it was human hearts unable to keep it on their own.",
      ],
    },
    contextChips: [
      { label: "New Covenant (v. 31)", kind: "word", detail: "The only OT passage using the exact phrase 'new covenant'—Jesus quotes it at the Last Supper (Luke 22:20)!" },
      { label: "Forgiven & Remembered No More", kind: "culture", detail: "God pledges never to hold forgiven sins against His people again—fulfilled permanently at Calvary." },
    ],
    verseCommentary: [
      { ref: "Jer 31:33", note: "Four times God says 'I will'—salvation shifts from fragile human striving to God's faithful transforming work inside us." },
      { ref: "Jer 31:34", note: "Complete forgiveness of iniquity isn't a footnote; it is the unshakeable foundation of knowing God personally." },
    ],
    featuredStrongs: ["H1285", "H8451", "H3820", "H5545"],
    godCharacterRecap: {
      headline: "Even in the Ashes of Exile, God Promises a Covenant Written Inside Our Hearts and Full Forgiveness.",
      attributes: ["Covenant-Keeper", "Heart-Transformer", "Forgiving", "Hope-Giver"],
      summary: "When stone tablets were shattered and the Temple fell, God did not abandon His people—He promised a better covenant sealed in Jesus' blood, giving new hearts and sins remembered no more.",
    },
    quiz: [
      {
        prompt: "What major difference distinguishes the New Covenant in Jeremiah 31:33 from the covenant made at Mount Sinai?",
        options: [
          "God cancels the moral standards taught through Moses",
          "God writes His law on hearts rather than only on stone",
          "God limits the covenant strictly to Jerusalem's serving priests",
          "God replaces inner renewal with annual temple vows",
        ],
        correctIndex: 1,
        explanation: "Instead of resting only on external tablets, the New Covenant promises inner heart transformation anchored in complete forgiveness (Jer 31:33–34).",
      },
      {
        prompt: "Which New Testament moment explicitly quotes Jeremiah 31's 'new covenant' promise?",
        options: [
          "Jesus speaking to Nicodemus about the new birth",
          "Jesus raising the cup at the Last Supper",
          "Peter preaching on the day of Pentecost",
          "Jesus reading Isaiah in the Nazareth synagogue",
        ],
        correctIndex: 1,
        explanation: "At the Last Supper Jesus declared, 'This cup is the new covenant in My blood' (Luke 22:20), fulfilling Jeremiah's promise through His cross and resurrection.",
      },
    ],
    reflectionPrompt: "Where do you sense the difference between trying to obey God strictly from outward duty versus resting in a renewed heart forgiven by Christ?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "int-e7-ezk-37-dry-bones",
    slug: "int-e7-ezekiel-37-dry-bones-spirit",
    track: "intermediate",
    unit: "Era 7: Fall of Jerusalem & Babylonian Exile (Jeremiah–Daniel)",
    order: 154,
    title: "Ezekiel 37: The Valley of Dry Bones and the Spirit's Breath",
    subtitle: "Ezekiel 37:1–14 — God breathes resurrection life into a hopeless exile through His Spirit (`rûaḥ`)",
    xpReward: 160,
    pillar: "prophets",
    estimatedMinutes: 13,
    passages: [{ label: "Ezekiel 37:1–14", bookCode: "EZK", chapter: 37, startVerse: 1, endVerse: 14 }],
    lookCloserPrompt:
      "Notice how the Hebrew word 'rûaḥ' is translated three different ways in vv. 1–14 (Spirit, breath, wind). Mark where each one appears and how God brings life in two distinct stages.",
    historicalContext: {
      era: "Babylonian Exile",
      date: "c. 585 BC",
      author: "Ezekiel (priest & prophet in Babylon)",
      region: "Kebhar Canal (Babylon)",
      setting: "Exiled Israelites sighed, 'Our bones are dried up, our hope is gone.' God led Ezekiel into a valley of sun-bleached bones and asked a stunning question: 'Can these bones live?' Ezekiel answered with humble faith—'Sovereign LORD, You alone know'—and watched God's Word and Spirit (`rûaḥ`) raise an army from death.",
      archaeologyNote: "Al-Yahudu tablets (cuneiform clay records from Babylonia, 6th c. BC) document real Jewish exile settlements living along canals near Babylon—confirming Ezekiel's exact historical setting.",
      culturalInsights: [
        "Notice the Genesis 2:7 replay: first God forms the bodies (vv. 7–8), then He breathes His Spirit (`rûaḥ`) into them (vv. 9–10)—exile restoration is a brand-new Creation!",
        "The same resurrection power reaches straight across Pentecost (Acts 2) and Easter morning (Rom 8:11).",
      ],
    },
    contextChips: [
      { label: "Rûaḥ = Spirit / Breath / Wind", kind: "word", detail: "One Hebrew word woven ten times through vv. 1–14—linking wind, breath, and God's Holy Spirit!" },
      { label: "Genesis 2:7 Replayed", kind: "culture", detail: "Bodies formed first, then living breath poured in—God is the Author of New Creation." },
    ],
    verseCommentary: [
      { ref: "Ezk 37:3", note: "Ezekiel does not pretend the bones aren't dead—he tells the truth and hands the impossible straight to God's sovereignty." },
      { ref: "Ezk 37:14", note: "'I will put My Spirit in you and you will live'—real hope rests not on optimistic slogans, but on God's indwelling Spirit." },
    ],
    featuredStrongs: ["H7307", "H2421", "H3068"],
    godCharacterRecap: {
      headline: "No Situation Is Too Dead for God's Word and Spirit to Breathe Fresh Resurrection Life.",
      attributes: ["Life-Breathing", "Spirit-Pouring", "Sovereign", "Restoring"],
      summary: "When Israel felt completely finished in exile, God didn't offer a bandage—He promised resurrection. The God who spoke to dry bones still sends His Spirit to bring dead hearts to life.",
    },
    quiz: [
      {
        prompt: "What Hebrew word ties together 'Spirit,' 'breath,' and 'wind' throughout Ezekiel 37:1–14?",
        options: ["Bǝrîṯ, meaning covenant", "Rûaḥ, meaning breath or spirit", "Šālôm, meaning wholeness", "Tôrāh, meaning instruction"],
        correctIndex: 1,
        explanation: "The Hebrew word rûaḥ (H7307) ties together wind, breath, and Spirit ten times in vv. 1–14, echoing Genesis 1:2 and 2:7 to depict restoration as a new creation.",
      },
      {
        prompt: "What earlier Bible event is echoed when bodies form first (vv. 7–8) and then receive God's breath (vv. 9–10)?",
        options: [
          "The covenant ceremony sealed with Moses at Mount Sinai",
          "God forming Adam from dust and breathing life into him",
          "Joshua leading Israel dry-shod across the Jordan River",
          "Solomon dedicating the altar inside the first Temple",
        ],
        correctIndex: 1,
        explanation: "This two-stage revival deliberately echoes Genesis 2:7, showing that resurrection and spiritual renewal are God's fresh act of creation.",
      },
    ],
    reflectionPrompt: "What part of your life or prayers feels like 'dry bones' where you need to entrust the outcome to God's Spirit rather than your own strength?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "int-e7-dan-9-prayer",
    slug: "int-e7-daniel-9-repentance-covenant-hope",
    track: "intermediate",
    unit: "Era 7: Fall of Jerusalem & Babylonian Exile (Jeremiah–Daniel)",
    order: 155,
    title: "Daniel 9: Honest Repentance and Covenant Hope in Exile",
    subtitle: "Daniel 9:1–19 — Reading Jeremiah's scroll moves an aging statesman to weep, confess, and plead for God's mercy",
    xpReward: 160,
    pillar: "prophets",
    estimatedMinutes: 13,
    passages: [{ label: "Daniel 9:1–19", bookCode: "DAN", chapter: 9, startVerse: 1, endVerse: 19 }],
    lookCloserPrompt:
      "Count how many times Daniel says 'we' instead of 'they' when confessing Israel's sin. Why does he ask God to answer in v. 18—based on Israel's goodness, or God's great mercy?",
    historicalContext: {
      era: "Fall of Babylon → Early Persian Era",
      date: "c. 539 BC",
      author: "Daniel",
      region: "Babylon",
      setting: "After nearly 70 years in Babylon, Daniel was reading Jeremiah's prophecy (Jer 25:11; 29:10) and noticed the exile's appointed time was nearly complete. Notice what Scripture study sparked: **not lazy pride, but humble fasting and corporate prayer**. Even though Daniel himself lived faithfully, he prayed 'we have sinned' and rested his entire plea on God's great mercy—not human righteousness.",
      archaeologyNote: "In 539 BC, Persian King Cyrus captured Babylon virtually without a battle (recorded on the Nabonidus Chronicle)—opening the historical door for Israel's return within a year of Daniel's prayer.",
      culturalInsights: [
        "Daniel shows how true biblical prophecy fuels humility and prayer, never careless apathy.",
        "Verse 18 anchors every Christian prayer: 'We do not make requests of You because we are righteous, but because of Your great mercy.'",
      ],
    },
    contextChips: [
      { label: "Jeremiah's 70 Years", kind: "culture", detail: "Daniel studied Scripture already written—and turned God's promise into urgent, expectant prayer." },
      { label: "'Not Because We Are Righteous'", kind: "word", detail: "Pure grace theology centuries before Paul: prayer rests solely on God's steadfast love (`ḥeseḏ`)." },
    ],
    verseCommentary: [
      { ref: "Dan 9:2-3", note: "Bible study and prayer belong together. Knowing God's promise inspired Daniel to seek God earnestly, not sit back passively." },
      { ref: "Dan 9:18-19", note: "God acts 'for Your own sake'—His covenant faithfulness and honor guarantee mercy to humble hearts." },
    ],
    featuredStrongs: ["H2398", "H2617", "H4437"],
    godCharacterRecap: {
      headline: "God Is Faithful to His Written Promises—and Delights to Answer Prayers Grounded in Mercy, Not Pride.",
      attributes: ["Promise-Keeping", "Merciful", "Prayer-Hearing", "Forgiving"],
      summary: "Exile taught Israel that no empire is bigger than God's covenant. When Daniel read Jeremiah's scroll and knelt in humble confession, heaven moved swiftly to send restoration and a glimpse of the coming Messiah.",
    },
    quiz: [
      {
        prompt: "What prompted Daniel to begin his heartfelt prayer of confession in Daniel 9:2–3?",
        options: [
          "A royal decree banning prayer to Israel's God in Babylon",
          "Jeremiah's scroll showing the 70-year exile nearing its end",
          "A fresh vision of four beasts rising from the great sea",
          "Reports from Jerusalem claiming the Temple had been rebuilt",
        ],
        correctIndex: 1,
        explanation: "Reading Jeremiah's written promise (Jer 25:11; 29:10) moved Daniel not to passive waiting, but to fasting, confession, and expectant prayer.",
      },
      {
        prompt: "On what basis does Daniel ask God to hear and forgive in Daniel 9:18?",
        options: [
          "Israel's steady faithfulness during decades of exile",
          "Daniel's own blameless record inside the royal court",
          "God's great mercy rather than human righteousness",
          "Babylon's sudden collapse before Persian armies",
        ],
        correctIndex: 2,
        explanation: "Daniel explicitly anchors his appeal in God's steadfast covenant mercy (ḥeseḏ) and honor, never in Israel's or his own moral resume.",
      },
    ],
    reflectionPrompt: "What promise in Scripture can you turn into an honest, humble prayer for yourself or your community today?",
    unlocksFieldGuideIds: [],
  },

  // === ERA 8 CLOSING BRIDGE: The World Between the Testaments (+2 lessons) ===
  {
    id: "int-e8-between-empires",
    slug: "int-e8-between-testaments-persia-greece-maccabees",
    track: "intermediate",
    unit: "Era 8: Return from Exile & Persian Era (Ezra–Malachi)",
    order: 156,
    arcName: "Between the Testaments",
    arcPart: "Part 1 of 2",
    title: "Between the Testaments (Part 1): Persia, Greece & the Maccabees",
    subtitle: "Daniel 8:1–8 & 8:19–22 — How God guided 400 years of empires, Koine Greek, and the Septuagint before Jesus arrived",
    xpReward: 165,
    pillar: "history",
    estimatedMinutes: 14,
    passages: [
      { label: "Daniel 8:1–8", bookCode: "DAN", chapter: 8, startVerse: 1, endVerse: 8 },
      { label: "Daniel 8:19–22", bookCode: "DAN", chapter: 8, startVerse: 19, endVerse: 22 },
    ],
    lookCloserPrompt:
      "As you read Daniel 8's vision of the ram and the goat, notice the interpretation given directly in vv. 20–21. Why would God reveal the rise and fall of empires centuries ahead of time?",
    historicalContext: {
      era: "Intertestamental Bridge (400 Years)",
      date: "c. 430–63 BC",
      author: "Daniel (historical overview bridging Malachi → Matthew)",
      region: "Judea, Persia, Greece & Alexandria",
      setting: "Between **Malachi** (c. 430 BC) and **Matthew 1**, roughly 400 years passed—often called the 'Silent Years,' yet God was actively setting the stage for Christ. **1) Persian Era (539–332 BC)**: Judea lived peacefully as a temple province. **2) Alexander the Great & Greece (332–167 BC)**: Conquering Persia swiftly (matching Daniel 8's leaping goat!), Alexander spread **Koine Greek** across the Mediterranean—allowing the Old Testament to be translated into Greek (**the Septuagint / LXX**, c. 250–150 BC) and later letting the New Testament travel across the world in one shared language. **3) The Maccabean Revolt (167–164 BC)**: When Syrian ruler Antiochus IV Epiphanes desecrated the Temple and banned Torah observance, the faithful Maccabee family resisted, purified the altar, and sparked the celebration of **Hanukkah** (John 10:22).",
      archaeologyNote: "Hundreds of surviving papyri and the Dead Sea Scrolls confirm the widespread influence of both Hebrew Scripture and Greek translation (LXX) throughout the centuries leading up to Jesus.",
      culturalInsights: [
        "Even when no new canonical prophet wrote for four centuries, God kept every promise on schedule—turning pagan empires into tools for the Gospel.",
        "Jesus Himself visited the Temple during Hanukkah (the 'Festival of Dedication', John 10:22), honoring the faithfulness of Jewish endurance.",
      ],
    },
    contextChips: [
      { label: "Koine Greek & the LXX", kind: "word", detail: "The Greek Old Testament (Septuagint) gave the entire Mediterranean world Scripture—and became the Apostles' most quoted Bible!" },
      { label: "Hanukkah (John 10:22)", kind: "culture", detail: "Born from the Maccabean rededication of the Temple in 164 BC after Antiochus IV's desecration." },
    ],
    verseCommentary: [
      { ref: "Dan 8:20-21", note: "Long before Alexander marched east, Scripture explicitly identified the ram (Medo-Persia) and the goat (Greece)—displaying God's unshakeable sovereignty over history." },
    ],
    featuredStrongs: ["H4437", "H3444", "G2537"],
    godCharacterRecap: {
      headline: "Even During 400 Years Without a New Prophet, God Never Lost Control of a Single Empire or Century.",
      attributes: ["Sovereign-Over-History", "Preparing-the-Way", "Faithful", "Preserving"],
      summary: "The 'Silent Years' were never empty years. God used Persian peace, Greek language, the Septuagint Bible, and Maccabean courage to prepare the world for His Son to arrive right on time.",
    },
    quiz: [
      {
        prompt: "Which major contribution of the Greek era (332–167 BC) directly helped the early Church spread the Gospel across nations?",
        options: [
          "Translating the New Testament into imperial Latin early",
          "A shared Koine Greek language and the Greek Old Testament",
          "Ending local synagogue gatherings across the diaspora",
          "Uniting Judea and Persia under one shared priesthood",
        ],
        correctIndex: 1,
        explanation: "Alexander spread everyday Koine Greek across the Mediterranean, leading to the Septuagint (LXX) translation and allowing the Gospel message to travel across borders.",
      },
      {
        prompt: "Which Jewish festival remembered in John 10:22 traces back to the Maccabean rededication of the Temple in 164 BC?",
        options: [
          "Passover celebrating Israel's escape from Egypt",
          "Hanukkah celebrating the Temple's rededication",
          "Yom Kippur marking annual national atonement",
          "Pentecost celebrating the early grain harvest",
        ],
        correctIndex: 1,
        explanation: "Hanukkah, called the Festival of Dedication in John 10:22, commemorates the purification and rededication of the Temple in 164 BC after Antiochus IV Epiphanes defiled it.",
      },
    ],
    reflectionPrompt: "How does seeing God work behind the scenes during '400 silent years' strengthen your trust when He seems quiet in your own season of waiting?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "int-e8-between-fullness",
    slug: "int-e8-between-testaments-rome-synagogues-fullness",
    track: "intermediate",
    unit: "Era 8: Return from Exile & Persian Era (Ezra–Malachi)",
    order: 157,
    arcName: "Between the Testaments",
    arcPart: "Part 2 of 2",
    title: "Between the Testaments (Part 2): Rome, Synagogues & the Fullness of Time",
    subtitle: "Malachi 4:1–6 & Galatians 4:4–5 — Roman roads, Jewish groups, and how God prepared the exact stage for Jesus' birth",
    xpReward: 165,
    pillar: "history",
    estimatedMinutes: 14,
    passages: [
      { label: "Malachi 4:1–6", bookCode: "MAL", chapter: 4, startVerse: 1, endVerse: 6 },
      { label: "Galatians 4:4–5", bookCode: "GAL", chapter: 4, startVerse: 4, endVerse: 5 },
    ],
    lookCloserPrompt:
      "Read Galatians 4:4 alongside Malachi 4:2. What phrase shows that Jesus' birth did not happen by accident, and what two-part mission did God send Him to accomplish?",
    historicalContext: {
      era: "Intertestamental Bridge → First Century",
      date: "63 BC – 4 BC",
      author: "Malachi & Paul",
      region: "Roman Judea & Mediterranean World",
      setting: "In **63 BC**, Roman general Pompey entered Jerusalem, placing Judea under Roman control. When you turn the page to **Matthew 1**, every group you meet took shape during these bridge centuries: **Pharisees** (devoted to Scripture, synagogues & oral tradition, believing in resurrection); **Sadducees** (aristocratic temple priests holding only the Torah and denying resurrection); **Essenes** (separatist scribes preserving the Dead Sea Scrolls); and **Zealots** (revolutionaries longing to overthrow Rome). Meanwhile, **Roman roads**, relative peace (*Pax Romana*), and local **synagogues** in every major city gave the Gospel an unmatched global highway!",
      archaeologyNote: "Over 50,000 miles of paved Roman roads connected Europe, North Africa, and Asia—literally turning Paul's missionary journeys into a fast, connected network in the 'fullness of time.'",
      culturalInsights: [
        "Local synagogues grew during exile and spread across every Roman province—giving Jesus and Paul a ready-made weekly place to open Scripture and proclaim the Messiah.",
        "Galatians 4:4 celebrates God's perfect timing: when Greek language, Roman roads, and aching Jewish hope converged, God sent forth His Son.",
      ],
    },
    contextChips: [
      { label: "Pax Romana & Roads", kind: "geography", detail: "50,000+ miles of paved Roman highways plus safe sea lanes carried the Gospel across the empire in one generation!" },
      { label: "Pharisees · Sadducees · Essenes", kind: "culture", detail: "Understanding these first-century Jewish groups makes every conversation in the Gospels snap sharply into focus." },
    ],
    verseCommentary: [
      { ref: "Gal 4:4-5", note: "'When the set time had fully come'—every road, language, synagogue, and promise aligned precisely so God could adopt us as His children through His Son." },
    ],
    featuredStrongs: ["G5550", "G5206", "G3551"],
    godCharacterRecap: {
      headline: "God Sent His Son at the Exact Right Moment in History—Not One Day Late, Not One Day Early.",
      attributes: ["Master-Timer", "Promise-Fulfiller", "Adoption-Giver", "Sovereign"],
      summary: "Opening the Gospels is like stepping onto a stage carefully prepared by the Father for four centuries. Greek language, Roman peace, synagogues, and aching hope all met in one humble cradle in Bethlehem.",
    },
    quiz: [
      {
        prompt: "Which first-century Jewish group controlled the Jerusalem Temple priesthood and denied the resurrection of the dead?",
        options: [
          "Pharisees devoted to synagogues and oral tradition",
          "Sadducees from the priestly aristocracy",
          "Essenes living in separatist communities",
          "Zealots pressing to overthrow Roman rule",
        ],
        correctIndex: 1,
        explanation: "Sadducees were priestly elites who accepted only the five books of Moses and rejected the resurrection—sparking several debates with Jesus and Paul.",
      },
      {
        prompt: "What phrase in Galatians 4:4 captures God's precise historical timing in sending Jesus?",
        options: [
          "After the Roman Empire withdrew from Judea",
          "When the fullness of time had come",
          "Before the synagogues spread past Galilee",
          "Once the Second Temple walls were restored",
        ],
        correctIndex: 1,
        explanation: "Galatians 4:4 announces that at the exact appointed hour—when Roman roads, Koine Greek, synagogues, and Jewish hope converged—God sent forth His Son.",
      },
    ],
    reflectionPrompt: "As you move from Malachi into the Gospels, how does knowing God orchestrated every road and language encourage your confidence in His timing for your own life?",
    unlocksFieldGuideIds: [],
  },
];
