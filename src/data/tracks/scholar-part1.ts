import type { Lesson } from "./types";

/**
 * Scholar Track — Part 1 (Orders 1–10)
 */
export const SCHOLAR_PART_1: Lesson[] = [
  {
    id: "sch-gen-1-bara",
    slug: "scholar-genesis-bara-tohu",
    track: "scholar",
    unit: "Unit 1: Hebrew & Aramaic Exegesis",
    order: 1,
    title: "Hebrew Exegesis: Bārāʾ & Tōhū wā-Bōhū",
    subtitle: "Genesis 1:1–5 syntax, rhythm, and cosmic temple cosmology",
    xpReward: 240,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 1:1–5", bookCode: "GEN", chapter: 1, startVerse: 1, endVerse: 5 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "ANE Literary Dialogue",
      author: "Moses (trad.)",
      region: "Ancient Levant",
      setting: "Seven Hebrew words (28 letters) intentionally patterned around sacred wholeness.",
      archaeologyNote: "Inspect ʾēṯ (H853), bārāʾ (H1254), and rûaḥ (H7307) in the interlinear viewer.",
      culturalInsights: ["Days 1–3 form realms solving tōhū; Days 4–6 populate realms solving bōhū."],
    },
    contextChips: [
      { label: "7 Words / 28 Letters", kind: "word", detail: "Mathematical symmetry preparing the 7-day Sabbath sanctuary." },
    ],
    verseCommentary: [
      { ref: "Gen 1:1–2", note: "Plural-form ʾĕlōhîm + singular verb bārāʾ anchors strict monotheism with royal majesty." },
    ],
    featuredStrongs: ["H7225", "H1254", "H430", "H8414", "H7307"],
    godCharacterRecap: {
      headline: "The Transcendent Creator Hovers Tenderly Like a Bird",
      attributes: ["Transcendent", "Monotheistic", "Tender", "Sovereign"],
      summary: "Even the grammar of Genesis 1:1–2 unites striking cosmic transcendence with intimate, eagle-like care (*mərāḥep̱eṯ*, cf. Deut 32:11).",
    },
    quiz: [
      {
        prompt: "What grammatical feature distinguishes 'ʾĕlōhîm bārāʾ' in Gen 1:1?",
        options: ["Plural-form noun with a singular verb", "Singular-form noun with a plural verb", "Dual-form noun with an imperfect verb", "Construct-chain noun with a participle"],
        correctIndex: 0,
        explanation: "The plural-form noun ʾĕlōhîm paired with the singular verb bārāʾ asserts undivided monotheistic sovereignty with royal majesty."
      },
      {
        prompt: "Where else in the Torah does mərāḥep̱eṯ ('hovering') occur?",
        options: ["Deuteronomy 32:11", "Leviticus 11:13", "Exodus 14:21", "Numbers 22:28"],
        correctIndex: 0,
        explanation: "In Deuteronomy 32:11, mərāḥep̱eṯ describes an eagle brooding protectively over its young, portraying nurturing creative presence."
      },
    ],
    reflectionPrompt: "Toggle Interlinear ON and inspect ʾēṯ (H853) and rûaḥ (H7307). What nuance stands out?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-exo-34-chesed",
    slug: "scholar-exodus-34-chesed",
    track: "scholar",
    unit: "Unit 1: Hebrew & Aramaic Exegesis",
    order: 2,
    title: "The Character Creed: Ḥesed & ʾĕmeṯ",
    subtitle: "Exegesis of Exodus 34:1–10—the most quoted verse in the OT",
    xpReward: 250,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Exodus 34:1–10", bookCode: "EXO", chapter: 34, startVerse: 1, endVerse: 10 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC",
      author: "Moses",
      region: "Mount Sinai",
      setting: "After the golden calf, God reveals His glory primarily through preaching His ethical *Name*.",
      archaeologyNote: "Echoed in Ps 86, 103, 145, Joel 2, Jonah 4, Nah 1, and Neh 9.",
      culturalInsights: ["ʾerek ʾappayim literally means 'long of nostrils/breathing'—patient restraint."],
    },
    contextChips: [
      { label: "Grace & Truth Echo", kind: "culture", detail: "John 1:14 directly renders ḥesed we-ʾĕmeṯ in Jesus." },
    ],
    verseCommentary: [
      { ref: "Exo 34:6–7", note: "Mercy multiplies to thousands; accountability addresses unrepentant sin to 3rd/4th." },
    ],
    featuredStrongs: ["H7349", "H2587", "H2617", "H571"],
    godCharacterRecap: {
      headline: "God Defines Himself First as Compassionate & Gracious",
      attributes: ["Raḥûm (Compassionate)", "Ḥannûn (Gracious)", "Patient", "Abundant-in-Ḥesed"],
      summary: "When asked to reveal His deepest glory, God leads with womb-deep compassion (*raḥûm*, linked to *reḥem*, 'womb') and abounding steadfast covenant love.",
    },
    quiz: [
      {
        prompt: "Which NT phrase echoes 'ḥesed we-ʾĕmeṯ' directly?",
        options: ["John 1:14", "Matthew 5:17", "Acts 1:8", "Romans 3:21"],
        correctIndex: 0,
        explanation: "John 1:14 directly echoes Hebrew ḥesed we-ʾĕmeṯ with the phrase 'full of grace and truth,' presenting Jesus as the embodied Sinai glory."
      },
      {
        prompt: "What does 'slow to anger' literally picture in Hebrew?",
        options: ["Long of nostrils, slow to exhale", "Heavy of hands, reluctant to strike", "Quiet of lips, guarded in speech", "Measured of steps, unhurried in pace"],
        correctIndex: 0,
        explanation: "Hebrew ʾerek ʾappayim literally pictures 'long of nostrils' or slow breathing, vividly contrasting patient restraint with flaring rage."
      },
    ],
    reflectionPrompt: "Compare Exodus 34:6 in interlinear with Jonah 4:2. Why does the exact same creed delight Moses yet anger Jonah?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-num-6-aaronic",
    slug: "scholar-numbers-6-priestly-blessing",
    track: "scholar",
    unit: "Unit 1: Hebrew & Aramaic Exegesis",
    order: 3,
    title: "The Aaronic Blessing & Ketef Hinnom",
    subtitle: "Numbers 6:22–27—the oldest surviving Bible text ever dug from earth.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Numbers 6:22–27", bookCode: "NUM", chapter: 6, startVerse: 22, endVerse: 27 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC (silver amulets c. 600 BC)",
      author: "Moses",
      region: "Sinai / Jerusalem",
      setting: "Three cascading poetic lines expanding progressively: 3 words → 5 words → 7 words (15 words total, 60 Hebrew letters.).",
      archaeologyNote: "Two tiny **Ketef Hinnom silver scrolls** (c. 600 BC) unearthed outside Jerusalem preserve this blessing—**400 years older** than the Dead Sea Scrolls.",
      culturalInsights: ["'Make His face shine' conveys royal smile, favor, and delight—never reluctant tolerance."],
    },
    contextChips: [
      { label: "Ketef Hinnom (600 BC)", kind: "archaeology", detail: "Oldest known physical fragment of biblical text ever recovered." },
      { label: "3 → 5 → 7 Words", kind: "word", detail: "Crescendo poetic structure culminating in *šālôm*—wholeness." },
    ],
    verseCommentary: [
      { ref: "Num 6:27", note: "Blessing puts God's *Name* directly on His people—a sign of belonging and royal care." },
    ],
    featuredStrongs: ["H1288", "H8104", "H7965", "H6440"],
    godCharacterRecap: {
      headline: "God Turns His Smiling Face Toward His People With Šālôm",
      attributes: ["Blessing", "Protective", "Gracious", "Peace-Giving"],
      summary: "Even before reaching Canaan, God commands His priests to speak delight, protection, grace, and wholeness (*šālôm*) over His camp—putting His own Name gently on every forehead.",
    },
    quiz: [
      {
        prompt: "What astonishing archaeological discovery preserves Numbers 6:24–26 from ~600 BC?",
        options: ["Ketef Hinnom silver amulets", "Lachish ostraca letters", "Merneptah victory stele", "Mesha Moabite basalt stele"],
        correctIndex: 0,
        explanation: "Two tiny Ketef Hinnom silver scrolls (c. 600 BC) preserve Numbers 6:24–26, predating the Dead Sea Scrolls by roughly 400 years."
      },
      {
        prompt: "How do the three blessing lines expand in Hebrew word count?",
        options: ["3, then 5, then 7 Hebrew words", "7, then 5, then 3 Hebrew words", "3, then 4, then 5 Hebrew words", "4, then 4, then 4 Hebrew words"],
        correctIndex: 0,
        explanation: "The blessing expands in a deliberate poetic crescendo (3 → 5 → 7 words, 15 total) culminating in šālôm—wholeness and flourishing."
      },
    ],
    reflectionPrompt: "Speak Numbers 6:24–26 slowly as a blessing over someone you love today.",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-6-holy",
    slug: "scholar-isaiah-6-trisagion",
    track: "scholar",
    unit: "Unit 1: Hebrew & Aramaic Exegesis",
    order: 4,
    title: "The Trisagion: Qādōš × 3",
    subtitle: "Isaiah 6:1–8—Hebrew superlatives, hem of the robe & cleansing coal",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Isaiah 6:1–8", bookCode: "ISA", chapter: 6, startVerse: 1, endVerse: 8 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "740 BC (Year King Uzziah died)",
      author: "Isaiah",
      region: "Jerusalem Temple",
      setting: "Hebrew has no '-est' ending for adjectives; repeating a word twice signals intensity, and repeating *three times* (*qādōš, qādōš, qādōš*) is the only triple-superlative attribute in Scripture.",
      archaeologyNote: "In John 12:41, John astonishingly says Isaiah saw *Jesus'* glory in this temple vision.",
      culturalInsights: ["Seraphim literally means 'burning ones'—covering eyes and feet in reverence."],
    },
    contextChips: [
      { label: "Only Triple Attribute", kind: "word", detail: "Never 'love, love, love' or 'just, just, just'—uniquely 'Holy, Holy, Holy.'" },
    ],
    verseCommentary: [
      { ref: "Isa 6:6–7", note: "Atonement (*təkuppār*, root *kaphar*) comes from the *altar*, cleansing guilty lips into mission." },
    ],
    featuredStrongs: ["H6918", "H3519", "H3722"],
    godCharacterRecap: {
      headline: "God's Unmatched Holiness Purifies Rather Than Destroys the Humble",
      attributes: ["Thrice-Holy", "Glorious", "Purifying", "Commissioning"],
      summary: "Encountering God's blazing holiness breaks pride immediately—yet God rushes a live coal straight from His altar to heal, forgive, and send us out.",
    },
    quiz: [
      {
        prompt: "Why do the seraphim repeat 'qādōš' ('holy') three times in Hebrew?",
        options: ["It marks a liturgical chant calling the congregation to respond", "Hebrew uses repetition to express superlative intensity", "It signals three distinct angelic choirs singing in sequence", "It fulfills a Levitical rule requiring triple temple declarations"],
        correctIndex: 1,
        explanation: "Because Hebrew lacks an '-est' suffix, repetition signals intensity. Repeating qādōš three times highlights the unmatched perfection of God's holiness."
      },
      {
        prompt: "Whose glory does John 12:41 reveal Isaiah actually saw in Isaiah 6?",
        options: ["King Solomon's", "Jesus Christ's", "King David's", "Prophet Moses'"],
        correctIndex: 1,
        explanation: "John 12:41 cites Isaiah's vision and explicitly states Isaiah saw Jesus' glory, a striking NT affirmation of Christ's eternal deity."
      },
    ],
    reflectionPrompt: "Notice the order in Isaiah 6: awe → confession → cleansing → 'Here am I, send me.' Which step resonates most right now?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-1-logos",
    slug: "scholar-john-1-logos",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 5,
    title: "The Logos Prologue",
    subtitle: "John 1:1–18: Imperfect verbs, anarthrous Theos & Tabernacle theology",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 19,
    passages: [{ label: "John 1:1–18", bookCode: "JHN", chapter: 1, startVerse: 1, endVerse: 18 }],
    historicalContext: {
      era: "Life of Christ / Johannine Literature",
      date: "c. AD 85–95",
      author: "John the Apostle",
      region: "Ephesus",
      setting: "Weaves Genesis 1, Jewish Memra/Wisdom, and Greek Logos into a hymn of the Incarnation.",
      archaeologyNote: "Toggle Interlinear to inspect ἦν (imperfect) vs. ἐγένετο (aorist).",
      culturalInsights: ["*eskēnōsen* ('tabernacled') echoes Hebrew *šākan* (Shekinah dwelling.)."],
    },
    contextChips: [
      { label: "ēn vs. egeneto", kind: "word", detail: "Eternal existence vs. coming into being—precise ontological line." },
    ],
    verseCommentary: [
      { ref: "John 1:1c", note: "Qualitative anarthrous *Theos* affirms full deity while *pros ton Theon* keeps Father and Son distinct." },
    ],
    featuredStrongs: ["G746", "G3056", "G2316", "G4637", "G5485"],
    godCharacterRecap: {
      headline: "The Eternal God Pitched His Tent Right Beside Us",
      attributes: ["Eternal", "Personal", "Incarnate", "Full-of-Grace-&-Truth"],
      summary: "No one had ever seen God—yet the Word who always stood face-to-face with the Father stepped into human skin to make the Father unmistakably known.",
    },
    quiz: [
      {
        prompt: "What verb tense contrast separates the Logos from created things in John 1:1–3?",
        options: ["Imperfect ēn vs. aorist egeneto", "Present estin vs. future estai", "Aorist ēn vs. perfect gegonen", "Passive ēn vs. middle egeneto"],
        correctIndex: 0,
        explanation: "The imperfect ēn conveys continual eternal existence for the Logos, whereas the aorist egeneto marks things coming into being in time."
      },
      {
        prompt: "What OT reality does eskēnōsen ('dwelt/tabernacled') evoke?",
        options: ["The wilderness Tabernacle", "The stone Temple of Herod", "The altar on Mount Moriah", "The pillar of Sinai cloud"],
        correctIndex: 0,
        explanation: "Greek eskēnōsen ('tabernacled') echoes Hebrew šākan and the wilderness meeting tent, depicting Jesus as God's living dwelling place."
      },
    ],
    reflectionPrompt: "Inspect G3056 (Logos) and G2316 (Theos) in interlinear. How does Greek word order guard Trinity orthodoxy?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-3-hilasterion",
    slug: "scholar-romans-3-hilasterion",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 6,
    title: "Dikaiosynē & Hilastērion Exegesis",
    subtitle: "Lexical study of Romans 3:21–26 and pistis Christou",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 20,
    passages: [{ label: "Romans 3:21–26", bookCode: "ROM", chapter: 3, startVerse: 21, endVerse: 26 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Stacks three rich metaphors inside two verses: court, slave market, and Yom Kippur mercy seat.",
      archaeologyNote: "Papyri confirm *dōrean* means 'without charge or cause'—pure free grace.",
      culturalInsights: ["*hilastērion* translates Hebrew *kappōreṯ* in the LXX."],
    },
    contextChips: [
      { label: "Dōrean (Freely)", kind: "word", detail: "Zero hidden invoice—grace without cause." },
    ],
    verseCommentary: [
      { ref: "Rom 3:25", note: "What happened hidden behind the temple veil once a year is now publicly displayed (*proetheto*) on Golgotha." },
    ],
    featuredStrongs: ["G1343", "G1344", "G2435", "G629", "G4102"],
    godCharacterRecap: {
      headline: "God Publicly Displays Both Righteousness & Mercy at Calvary",
      attributes: ["Righteous", "Justifier", "Mercy-Seat", "Generous"],
      summary: "Christ unites courtroom acquittal, marketplace liberation, and temple atonement into one finished act—forever proving God is wholly just and wholly gracious.",
    },
    quiz: [
      {
        prompt: "Which Hebrew word does Greek hilastērion translate in the LXX?",
        options: ["kappōreṯ", "mizmorîm", "šəlāmîm", "miškānîm"],
        correctIndex: 0,
        explanation: "In the Septuagint, Greek hilastērion translates Hebrew kappōreṯ—the golden mercy seat covering the Ark, sprinkled with blood on Yom Kippur."
      },
      {
        prompt: "Which three metaphors stack inside Rom 3:24–25?",
        options: ["Law court, slave market, and altar", "Synagogue, harvest field, and palace", "Battlefield, banquet hall, and harbor", "Vineyard, sheepfold, and watchtower"],
        correctIndex: 0,
        explanation: "Romans 3:24–25 stacks courtroom acquittal (justified), marketplace liberation (redeemed), and temple atonement (hilastērion) in two verses."
      },
    ],
    reflectionPrompt: "Hold together Jesus' faithful obedience AND our trusting faith when reading Romans 3:22.",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-php-2-kenosis",
    slug: "scholar-philippians-2-kenosis",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 7,
    title: "The Kenosis Hymn: Morphē & Ekenōsen",
    subtitle: "Philippians 2:5–11—self-emptying humility and Isaiah 45:23 fulfillment",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Philippians 2:5–11", bookCode: "PHP", chapter: 2, startVerse: 5, endVerse: 11 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 61",
      author: "Paul",
      region: "Rome → Philippi",
      setting: "One of the earliest Christian hymns in existence—showing high Christology thriving within 25–30 years of Calvary.",
      archaeologyNote: "Paul quotes **Isaiah 45:23** ('every knee will bow'), originally spoken exclusively of Yahweh, directly of *Jesus*.",
      culturalInsights: ["*ekenōsen* ('emptied Himself') didn't mean subtracting divinity—it meant *adding* servant humanity without clutching status."],
    },
    contextChips: [
      { label: "Morphē vs. Schēma", kind: "word", detail: "Morphē denotes essential nature; Christ emptied privilege, not divine essence." },
    ],
    verseCommentary: [
      { ref: "Php 2:8–9", note: "Roman crucifixion was the lowest imaginable shame—so God exalted Jesus to the absolute highest Name (*Kyrios*)." },
    ],
    featuredStrongs: ["G3444", "G2758", "G2962"],
    godCharacterRecap: {
      headline: "God's Greatness Looks Like Downward-Moving Humility",
      attributes: ["Humble", "Self-Giving", "Exalted", "Lord-of-All"],
      summary: "Adam grasped upward to be like God; Jesus stooped downward all the way to a slave's cross—forever redefining power as selfless love.",
    },
    quiz: [
      {
        prompt: "Which OT passage stating every knee bows to Yahweh alone does Paul apply to Jesus in v. 10–11?",
        options: ["Isaiah 45:23", "Psalm 110:1", "Jeremiah 31:34", "Zechariah 14:9"],
        correctIndex: 0,
        explanation: "Paul applies Isaiah 45:23—originally spoken exclusively of Yahweh—directly to Jesus, confessing His full deity early in church history."
      },
      {
        prompt: "What does 'emptied Himself' (ekenōsen) primarily mean in context of v. 7?",
        options: ["He surrendered His divine attributes during earthly ministry", "He laid aside divine privilege to take a servant's form", "He exchanged His eternal nature for a purely angelic body", "He concealed His resurrection glory until the second coming"],
        correctIndex: 1,
        explanation: "In context, ekenōsen ('emptied Himself') means adding humble servant humanity without clutching privilege, not subtracting divine essence."
      },
    ],
    reflectionPrompt: "Where does Philippians 2:5–8 gently confront how we instinctively defend our own status?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-2co-5-reconcile",
    slug: "scholar-2-corinthians-5-katallage",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 8,
    title: "Katallagē & the Great Exchange",
    subtitle: "2 Corinthians 5:14–21—new creation (kainē ktisis) and imputed righteousness",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "2 Corinthians 5:14–21", bookCode: "2CO", chapter: 5, startVerse: 14, endVerse: 21 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 55–56",
      author: "Paul",
      region: "Macedonia → Corinth",
      setting: "Paul defends his humble ministry by unveiling the heart of reconciliation (*katallagē*) and double imputation.",
      archaeologyNote: "'Ambassador' (*presbeuō*) was an official imperial envoy speaking on behalf of the reigning sovereign.",
      culturalInsights: ["*kainē ktisis* ('new creation') encompasses both personal rebirth AND cosmic renewal."],
    },
    contextChips: [
      { label: "Double Imputation", kind: "word", detail: "Our sin credited to Christ; His righteousness credited to us—pure grace." },
    ],
    verseCommentary: [
      { ref: "2 Co 5:21", note: "He who knew zero sin *was made* a sin offering so we become the righteousness of God in Him." },
    ],
    featuredStrongs: ["G2643", "G2537", "G1343"],
    godCharacterRecap: {
      headline: "God Initiates Reconciliation & Makes Us Ambassadors of Peace",
      attributes: ["Reconciler", "Grace-Initiating", "Exchanging", "Creator-of-New"],
      summary: "God didn't wait for rebels to negotiate truce terms. He stepped forward in Christ, absorbed our ledger, handed us His own righteousness, and trusted us with the message of peace.",
    },
    quiz: [
      {
        prompt: "What does the 'Great Exchange' describe in 2 Corinthians 5:21?",
        options: ["Israel exchanges the Mosaic covenant for Gentile temple access", "Christ bears our sin so we become God's righteousness in Him", "Believers trade spiritual gifts for earthly stewardship roles", "Apostles replace angelic mediators in presenting daily prayers"],
        correctIndex: 1,
        explanation: "2 Corinthians 5:21 states double imputation: the sinless Christ was made a sin offering so believers become the righteousness of God in Him."
      },
      {
        prompt: "What Greek diplomatic image describes believers in v. 20?",
        options: ["Imperial ambassadors delivering the sovereign's appeal", "Civic magistrates settling local marketplace disputes", "Military heralds announcing a fortress surrender", "Synagogue scribes reading the ancestral law"],
        correctIndex: 0,
        explanation: "Greek presbeuō pictures an official royal envoy authorized to speak on behalf of the reigning King, carrying God's invitation of reconciliation."
      },
    ],
    reflectionPrompt: "How does acting as an 'ambassador' change your tone in difficult conversations?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-heb-1-exegesis",
    slug: "scholar-hebrews-1-charakter",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 9,
    title: "Apaugasma & Charaktēr in Hebrews 1",
    subtitle: "Hebrews 1:1–4—Christ as the radiance and exact imprint of God's essence",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Hebrews 1:1–4", bookCode: "HEB", chapter: 1, startVerse: 1, endVerse: 4 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 65–69",
      author: "Anonymous",
      region: "Jewish-Christian audience",
      setting: "One soaring Greek sentence packed with seven striking declarations about the Son.",
      archaeologyNote: "*Charaktēr* described the engraved metal die pressing an exact wax/coin stamp—giving us English 'character'.",
      culturalInsights: ["*Apaugasma* means active radiance shining out from light—you cannot separate sun from sunlight."],
    },
    contextChips: [
      { label: "Charaktēr = Coin Die", kind: "word", detail: "Exact imprint of God's *hypostasis* (essential being)." },
    ],
    verseCommentary: [
      { ref: "Heb 1:3", note: "Holding the universe (*pherōn*—carrying it purposefully forward toward its goal.) then *sitting down* because purification is finished." },
    ],
    featuredStrongs: ["G541", "G5481", "G5287"],
    godCharacterRecap: {
      headline: "God Spoke His Final, Perfect Word in His Son",
      attributes: ["Speaking", "Radiant", "Exact-Image", "Finished-Work"],
      summary: "Priests in the OT never had chairs inside the temple because sacrifices never stopped. Jesus *sat down*—His purification of sin is complete forever.",
    },
    quiz: [
      {
        prompt: "What ancient craft image lies behind Greek charaktēr ('exact representation')?",
        options: ["A metal die pressing an exact stamp", "A scribe copying letters onto papyrus", "A mason carving stone for a temple gate", "A potter shaping wet clay on a wheel"],
        correctIndex: 0,
        explanation: "Greek charaktēr named the engraved die stamping coins or seals, signifying that Jesus bears the exact imprint of God's essential being (hypostasis)."
      },
      {
        prompt: "Why is Jesus *sitting down* at God's right hand (v. 3) so deeply meaningful?",
        options: ["It marks a temporary recess before returning to offer another sacrifice", "OT priests lacked chairs; sitting signals finished work", "It recalls a Levitical custom observed after each seasonal Day of Atonement", "It highlights the quiet dignity expected of elders teaching in the synagogue"],
        correctIndex: 1,
        explanation: "OT priests worked continually without chairs, whereas Christ sat down at God's right hand because His purification for sins is permanently finished."
      },
    ],
    reflectionPrompt: "Where are you standing anxiously trying to finish work Jesus already sat down from?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rev-21-temple",
    slug: "scholar-revelation-21-new-creation",
    track: "scholar",
    unit: "Unit 2: Koine Greek Exegesis",
    order: 10,
    title: "New Creation & Temple-City Exegesis",
    subtitle: "Revelation 21:1–8 completing the Genesis 1–2 arc",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Revelation 21:1–8", bookCode: "REV", chapter: 21, startVerse: 1, endVerse: 8 }],
    historicalContext: {
      era: "Johannine Letters & New Creation",
      date: "c. AD 95",
      author: "John the Apostle",
      region: "Patmos → New Creation",
      setting: "Revelation 21 unites Genesis 1–2 and Ezekiel 40–48: heaven comes *down* so creation itself is healed.",
      archaeologyNote: "12,000 stadia cubed (~1,400 mi.) replicates the Holy of Holies cube (1 Ki 6:20).",
      culturalInsights: ["*kainos* = qualitatively renewed; not *neos* (unrelated replacement)."],
    },
    contextChips: [
      { label: "Kainos vs. Neos", kind: "word", detail: "Creation redeemed and glorified—echoing Romans 8:21." },
    ],
    verseCommentary: [
      { ref: "Rev 21:3–5", note: "*skēnē* closes the tabernacle arc forever: 'I am making *all things new*.'" },
    ],
    featuredStrongs: ["G2537", "G4633", "G3772", "G1093"],
    godCharacterRecap: {
      headline: "The Alpha & Omega Makes All Things New Forever",
      attributes: ["Alpha & Omega", "Restorer", "Indwelling", "Promise-Keeper"],
      summary: "Nothing good is lost in God's economy. From Genesis' light through John's tabernacle to Revelation's cube-city, God personally dwells with healed humanity forever.",
    },
    quiz: [
      {
        prompt: "What OT sanctuary shape does the New Jerusalem replicate in Rev 21:16?",
        options: ["The perfect cube of the Holy of Holies", "The oblong court of the bronze altar", "The terraced plaza of Herod's outer wall", "The circular plan of the ancient tent"],
        correctIndex: 0,
        explanation: "Measured at 12,000 stadia cubed, the New Jerusalem mirrors the cubical Holy of Holies (1 Kings 6:20)—the whole city becomes God's direct dwelling."
      },
      {
        prompt: "What does kainos emphasize in 'new heaven and new earth'?",
        options: ["Qualitative renewal and restoration", "Brand-new replacement from nothing", "Invisible spiritualized existence", "Temporary renewal pending a final age"],
        correctIndex: 0,
        explanation: "Unlike neos (chronologically recent or unrelated), kainos emphasizes qualitative renewal—God heals and glorifies creation rather than abandoning it."
      },
    ],
    reflectionPrompt: "How does renewed-creation hope dignify faithful work, art, and love today?",
    unlocksFieldGuideIds: [],
  },
];
