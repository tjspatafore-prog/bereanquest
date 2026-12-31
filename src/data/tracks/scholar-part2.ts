import type { Lesson } from "./types";

/**
 * Scholar Track — Part 2 (Orders 11–31):
 * Unit 3: Deep Hebrew & Aramaic Exegesis (11–20)
 * Unit 4: Deep Koine Greek Exegesis (21–31)
 */
export const SCHOLAR_PART_2: Lesson[] = [
  // ─── Unit 3: Deep Hebrew & Aramaic Exegesis ───
  {
    id: "sch-gen-3-protoevangelium",
    slug: "scholar-genesis-3-zera-shup",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 11,
    title: "The Protoevangelium: Zeraʿ & Šûp",
    subtitle: "Genesis 3:14–15—collective 'seed' narrowing to one victorious heel-bruised champion",
    xpReward: 250,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 3:14–15", bookCode: "GEN", chapter: 3, startVerse: 14, endVerse: 15 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "Primeval Prologue",
      author: "Moses (trad.)",
      region: "Eden",
      setting: "The Bible's very first Gospel promise arrives *inside a curse spoken to the serpent*—before a word of judgment even touches Adam or Eve.",
      archaeologyNote: "Toggle Interlinear to inspect *zeraʿ* (H2233, 'seed/offspring') and the rare verb *šûp* (H7779), repeated deliberately for both head and heel.",
      culturalInsights: ["Hebrew shifts smoothly from collective conflict to singular masculine pronoun **hûʾ ('HE will crush your head')**—pointing directly toward Galatians 3:16 and Romans 16:20."],
    },
    contextChips: [
      { label: "Šûp = Strike / Crush", kind: "word", detail: "Same verb twice, yet asymmetric anatomy: head blow is fatal; heel strike is survivable." },
      { label: "Singular Pronoun 'HE'", kind: "word", detail: "LXX renders *autos* (masculine.) even though Greek *sperma* ('seed') is neuter—highlighting an individual Deliverer." },
    ],
    verseCommentary: [
      { ref: "Gen 3:15", note: "The *woman's* seed (unusual in patriarchal genealogies.) subtly anticipates the virgin-born Savior crushing evil at the cost of His own bruised heel." },
    ],
    featuredStrongs: ["H2233", "H7779", "H5175"],
    godCharacterRecap: {
      headline: "God Announces Rescue Before Humanity Even Finishes Falling",
      attributes: ["Merciful-First", "Promise-Making", "Sovereign", "Evil-Conquering"],
      summary: "Even before Adam and Eve are exiled from Eden, God steps forward preaching the first sermon of hope—guaranteeing that evil will never have the final word.",
    },
    quiz: [
      {
        prompt: "What subtle grammatical clue in the LXX (Greek OT) of Gen 3:15 signals a single masculine Deliverer?",
        options: ["A plural verb attached to the collective noun for humanity", "Masculine pronoun autos modifying the neuter noun sperma", "A feminine participle referring back to Eve's descendants", "An active infinitive replacing the Hebrew imperfect verb"],
        correctIndex: 1,
        explanation: "The Greek LXX renders 'seed' with neuter sperma yet switches to masculine autos ('HE'), pointing intentionally toward an individual Deliverer."
      },
      {
        prompt: "What asymmetry separates the two strikes described by Hebrew *šûp* in Gen 3:15?",
        options: ["Both blows represent equal, mutually fatal strikes ending both lineages", "A head blow is fatal whereas a heel strike wounds without ending victory", "The heel strike comes last and reverses the earlier bruising of the head", "The verb šûp shifts from a literal serpent bite to a purely agricultural curse"],
        correctIndex: 1,
        explanation: "Although Hebrew repeats šûp twice, the anatomy is asymmetric: Calvary wounds the King's heel while fatally shattering the serpent's authority."
      },
    ],
    reflectionPrompt: "Compare Genesis 3:15 with Romans 16:20 ('crush Satan under your feet'). How does the promise widen to the church?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-gen-15-aman",
    slug: "scholar-genesis-15-heemin-chashab",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 12,
    title: "Heʾĕmîn & Ḥāšaḇ: Credited Righteousness",
    subtitle: "Genesis 15:1–6—the Hiphil stem of 'amen' and covenant accounting",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 15:1–6", bookCode: "GEN", chapter: 15, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "c. 2085 BC",
      author: "Moses (trad.)",
      region: "Mamre / Hebron Night Sky",
      setting: "Paul builds the entire engine of Romans 4 and Galatians 3 right out of **one blazing Hebrew sentence** containing six words: Genesis 15:6.",
      archaeologyNote: "*Heʾĕmîn* (Hiphil stem of *ʾāman*, root of **'Amen!'**) describes **resting one's full weight solidly onto God's faithful promise**—never wishful crossing of fingers.",
      culturalInsights: ["*Ḥāšaḇ* ('credited / reckoned', LXX *elogisthē*, Rom 4:3) is a bookkeeping verb transferring a royal value onto an account that did not earn it."],
    },
    contextChips: [
      { label: "Hiphil ʾĀman = Lean Weight", kind: "word", detail: "Source of 'Amen!'—treating God's promise as solid bedrock." },
      { label: "Ḥāšaḇ = Elogisthē", kind: "word", detail: "Same accounting term grounding Justification by Faith across the entire NT." },
    ],
    verseCommentary: [
      { ref: "Gen 15:6", note: "Hebrew *we-heʾĕmîn* (weqatal/perfective) signals **ongoing settled trust**, not a one-second spark—Abraham kept trusting right through years of barren silence." },
    ],
    featuredStrongs: ["H539", "H2803", "H3068"],
    godCharacterRecap: {
      headline: "God Credits Righteousness Freely to Empty-Handed Trust",
      attributes: ["Trustworthy", "Grace-Crediting", "Promise-Keeper", "Shield-&-Reward"],
      summary: "Before circumcision, before Sinai, and before a single sacrifice law existed, God showed His timeless way of saving: He speaks promise, we say 'Amen' with our weight, and He writes 'Righteous' beside our name.",
    },
    quiz: [
      {
        prompt: "Which familiar worship word shares the exact Hebrew root of *heʾĕmîn* ('believed') in Gen 15:6?",
        options: ["Selah", "Amen", "Hallelujah", "Hosanna"],
        correctIndex: 1,
        explanation: "Heʾĕmîn is the Hiphil stem of ʾāman, the root of 'Amen'—resting one's full weight solidly on God's rock-solid, reliable promise."
      },
      {
        prompt: "Which Greek verb translates *ḥāšaḇ* ('credited') in the LXX and Romans 4:3?",
        options: ["logizomai", "paradidōmi", "apolyō", "charizomai"],
        correctIndex: 0,
        explanation: "Both the LXX and Romans 4:3 translate ḥāšaḇ with logizomai (elogisthē), an accounting verb meaning 'credited' or 'reckoned' freely to faith."
      },
    ],
    reflectionPrompt: "Where are you tempted to 'work off' an account God already offered to credit freely through trust?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-exo-3-ehyeh",
    slug: "scholar-exodus-3-ehyeh-yhwh",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 13,
    title: "ʾEhyeh ʾĂšer ʾEhyeh & the Tetragrammaton",
    subtitle: "Exodus 3:13–15—imperfect dynamic presence vs. static Greek philosophy",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Exodus 3:13–15", bookCode: "EXO", chapter: 3, startVerse: 13, endVerse: 15 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1446 BC",
      author: "Moses",
      region: "Mount Horeb / Sinai",
      setting: "Hebrew *ʾehyeh* (first-person imperfect of *hāyāh*, 'to be') carries dynamic covenant fidelity—**'I AM / I will always faithfully BE WITH YOU.'**—rather than detached abstract ontology.",
      archaeologyNote: "The four-letter covenant Name **YHWH** (Tetragrammaton) shifts *hāyāh* from first-person (*ʾEhyeh*, 'I AM') to third-person (*YHWH*, 'HE IS / causes to be')—appearing **~6,800 times** across the OT.",
      culturalInsights: ["In John 8:58, Jesus boldly invokes LXX *Egō eimi* ('Before Abraham was, **I AM.**')—provoking immediate pickup of stones for blasphemy."],
    },
    contextChips: [
      { label: "ʾEhyeh ↔ YHWH", kind: "word", detail: "1st-person 'I AM' matches 3rd-person 'HE IS'—unfolding active rescue." },
      { label: "~6,800 OT Occurrences", kind: "archaeology", detail: "English Bibles signal YHWH with small-caps LORD (reverent Jewish Qere tradition)." },
    ],
    verseCommentary: [
      { ref: "Exo 3:14–15", note: "God ties His eternal Name *simultaneously* to cosmic self-existence AND personal patriarchs: 'God of Abraham, Isaac, and Jacob.'" },
    ],
    featuredStrongs: ["H1961", "H3068", "H430"],
    godCharacterRecap: {
      headline: "The Self-Existent God Promises Dynamic, Faithful Presence",
      attributes: ["Self-Existent", "Ever-Present", "Unchanging", "Personal"],
      summary: "God isn't a passive philosophical concept sitting outside history. He is the burning-bush Presence who bends low to enslaved voices and vows: *'I will be right there with you.'*",
    },
    quiz: [
      {
        prompt: "What verb shift connects God's phrase 'ʾEhyeh' ('I AM') to the covenant Name 'YHWH'?",
        options: ["First-person to third-person of hāyāh", "Active participle to passive imperative", "Plural noun to singular construct state", "Perfective past to Aramaic cohortative"],
        correctIndex: 0,
        explanation: "God's 'ʾEhyeh' (1st person, 'I AM') corresponds to YHWH (3rd person, 'HE IS') from hāyāh, highlighting active, faithful presence across generations."
      },
      {
        prompt: "Why do most English Bibles print 'LORD' in small caps in the Old Testament?",
        options: ["To mark poetic parallel lines inherited from Sinai liturgy", "To distinguish the covenant Name YHWH from Adonai", "To indicate words originally preserved in Imperial Aramaic", "To highlight verses cited directly by New Testament authors"],
        correctIndex: 1,
        explanation: "Small-caps LORD reflects ancient Jewish Qere reverence for the Tetragrammaton YHWH, distinguishing the personal covenant Name from the title Adonai ('Lord')."
      },
    ],
    reflectionPrompt: "How does shifting 'I AM' from abstract philosophy to 'I will faithfully BE with you' comfort Moses—and us?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-deut-6-shema",
    slug: "scholar-deuteronomy-6-echad-meod",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 14,
    title: "Shema Exegesis: ʾEḥād & Mǝʾōd",
    subtitle: "Deuteronomy 6:4–9—compound unity, *lēḇāḇ*, *nepeš*, and 'very-ness'",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Deuteronomy 6:4–9", bookCode: "DEU", chapter: 6, startVerse: 4, endVerse: 9 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1406 BC",
      author: "Moses",
      region: "Plains of Moab",
      setting: "Daily morning and evening confession of Israel for three millennia—surrounded by Canaanite polytheism splitting rain, fertility, war, and harvest across rival gods.",
      archaeologyNote: "**Qumran (Dead Sea) phylacteries (*tefillin*)** and mezuzah parchment scrolls preserve Deuteronomy 6:4–9 strapped literally onto foreheads and doorposts.",
      culturalInsights: ["*ʾEḥād* (H259, 'one') is used of **compound unity** (like husband & wife becoming *bāśār ʾeḥād*, 'one flesh', Gen 2:24)—unlike *yāḥîḏ* (strictly solitary 'only one')."],
    },
    contextChips: [
      { label: "ʾEḥād = Unified One", kind: "word", detail: "Undivided allegiance to one unique God—never excluding Triune harmony." },
      { label: "Mǝʾōd = 'Very-ness'", kind: "word", detail: "Normally an adverb ('very'), turned into a noun: love God with all your *muchness*." },
    ],
    verseCommentary: [
      { ref: "Deu 6:5", note: "*Lēḇāḇ* (thought/will), *nepeš* (entire living self, not disembodied ghost.), and *mǝʾōd* (every resource, strength & margin.)." },
    ],
    featuredStrongs: ["H259", "H3966", "H3068"],
    godCharacterRecap: {
      headline: "The One True God Deserves Wholehearted, Undivided Joyful Love",
      attributes: ["One", "Unique", "Relational", "Home-Centered"],
      summary: "God asks for *all* of us—mind, whole life, and every ounce of *mǝʾōd*—not to squeeze us dry, but because rival idols shatter hearts while undivided love heals them.",
    },
    quiz: [
      {
        prompt: "What is grammatically unusual about the Hebrew word 'mǝʾōd' (translated 'strength/might') in Deut 6:5?",
        options: ["It is a dual noun reserved strictly for covenant treaties", "Normally an adverb, here used as a noun for capacity", "It is an archaic infinitive meaning silence before the sanctuary", "It is an Egyptian loanword describing physical endurance alone"],
        correctIndex: 1,
        explanation: "Hebrew mǝʾōd normally functions as an adverb ('very' or 'exceedingly'), turned here into a noun—loving God with all your 'muchness' and resources."
      },
      {
        prompt: "Where else in Genesis does *ʾeḥād* ('one') express unity-in-diversity?",
        options: ["Genesis 2:24", "Genesis 11:9", "Genesis 19:1", "Genesis 28:12"],
        correctIndex: 0,
        explanation: "Genesis 2:24 uses ʾeḥād for husband and wife becoming 'one flesh,' showing compound unity that harmonizes seamlessly with NT Trinitarian fullness."
      },
    ],
    reflectionPrompt: "What does loving God with all your *mǝʾōd* ('very-ness') look like in one ordinary habit tomorrow?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psalm-23-shepherd",
    slug: "scholar-psalm-23-salmaweth-radap",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 15,
    title: "Psalm 23: Ṣalmāweṯ & Rādap",
    subtitle: "The pronoun pivot at v. 4 ('He' → 'You') and goodness *hunting* us down.",
    xpReward: 250,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Psalm 23:1–6", bookCode: "PSA", chapter: 23, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Judean Wilderness Ravines",
      setting: "In the **exact mathematical center** of Psalm 23 (26 Hebrew words before, 26 after.), the psalm pivots from talking *about* God (**He**) to praying *straight TO* God (**'For YOU are with me.'**).",
      archaeologyNote: "Two-syllable Hebrew *ṣalmāweṯ* (H6757) holds **double beauty**: literal *ṣalmût* (**'deepest shadow/darkness'**) AND folk-etymological resonance *ṣēl + māweṯ* (**'shadow of death'**).",
      culturalInsights: ["Verse 6 verb *yirḏəpûnî* (**rādap**, H7291) doesn't politely 'follow'—it means **'vigorously PURSUE / hunt down.'** (same verb used for Pharaoh chasing Israel.)."],
    },
    contextChips: [
      { label: "Center Pivot: 'YOU'", kind: "word", detail: "Dark valleys move theology from 3rd-person lecture to 1st-person intimacy." },
      { label: "Rādap = Pursue Relentlessly", kind: "word", detail: "Goodness & ḥesed aren't timid puppies—they hunt you down all your days." },
    ],
    verseCommentary: [
      { ref: "Psa 23:4", note: "Both shepherd's *rod* (defense against wolves) and *staff* (guiding crook) comfort anxious sheep walking canyon shadows." },
    ],
    featuredStrongs: ["H6757", "H7291", "H2617"],
    godCharacterRecap: {
      headline: "Goodness & Covenant Love Relentlessly Pursue Us Even in Dark Ravines",
      attributes: ["Shepherd", "With-Us", "Pursuing", "Generous-Host"],
      summary: "When shadows drop lowest, God moves closest—switching our language from 'He' to 'You' while His steadfast love actively chases us all the way home.",
    },
    quiz: [
      {
        prompt: "What subtle pronoun change happens right at the exact center of Psalm 23 (v. 4)?",
        options: ["First-person 'I' shifts to communal first-person plural 'we'", "Third-person 'He' shifts intimately to second-person 'You'", "Second-person address shifts outward to third-person warning", "Singular shepherd shifts abruptly to royal plural majesty"],
        correctIndex: 1,
        explanation: "At the exact center of Psalm 23 (v. 4), dark valleys turn third-person theology ('He leads') into intimate second-person prayer ('You are with me')."
      },
      {
        prompt: "What intensity sits inside Hebrew 'rādap' ('follow' in v. 6)?",
        options: ["Trail cautiously at a respectful distance", "Pursue vigorously and chase down relentlessly", "Stand watch quietly outside the sheepfold gate", "Return steadily along a familiar mountain trail"],
        correctIndex: 1,
        explanation: "Hebrew rādap is an energetic pursuit verb (used elsewhere of armies chasing enemies), portraying goodness and ḥesed actively tracking God's sheep."
      },
    ],
    reflectionPrompt: "Read Psalm 23 aloud pausing on 'You are with me' and 'pursue me.' Which phrase lands freshest today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psalm-51-sin",
    slug: "scholar-psalm-51-three-words-for-sin",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 16,
    title: "Psalm 51: Three Hebrew Words for Sin",
    subtitle: "Pešaʿ, ʿĀwōn & Ḥaṭṭāʾṯ—plus why David begs for *bārāʾ!*",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 51:1–12", bookCode: "PSA", chapter: 51, startVerse: 1, endVerse: 12 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 990 BC (After Nathan's confrontation)",
      author: "David",
      region: "Jerusalem Palace",
      setting: "Echoing Exodus 34:7, David stacks all **three foundational OT words for human failure**—refusing to minimize Bathsheba/Uriah with polite excuses.",
      archaeologyNote: "Inspect all three in Interlinear: **pešaʿ** (H6588, deliberate *rebellion/breach*), **ʿāwōn** (H5771, *twisted/bent* distortion), and **ḥaṭṭāʾṯ** (H2398, *missing the mark*).",
      culturalInsights: ["In verse 10 ('Create in me a clean heart'), David deliberately picks **bārāʾ** (H1254)—the **exact Genesis 1:1 verb reserved solely for God.**"],
    },
    contextChips: [
      { label: "Pešaʿ · ʿĀwōn · Ḥaṭṭāʾṯ", kind: "word", detail: "Rebellion + twisted guilt + missing the mark—complete honest confession." },
      { label: "Bārāʾ (Gen 1:1 Verb)", kind: "word", detail: "David admits a broken heart needs nothing less than *new-creation* power." },
    ],
    verseCommentary: [
      { ref: "Psa 51:1", note: "David appeals straight to **ḥesed** (steadfast love) and plural **raḥămîm** (abundant compassions)—echoing Exodus 34:6." },
    ],
    featuredStrongs: ["H6588", "H5771", "H2398", "H1254"],
    godCharacterRecap: {
      headline: "Only Creator-Power Forgives So Completely—And God Gladly Uses It",
      attributes: ["Merciful", "Blotting-Out", "Re-Creating", "Joy-Restoring"],
      summary: "David doesn't ask God to slap a coat of paint over a cracked heart; he begs the Genesis 1 Creator to *bārāʾ* a brand-new heart inside him—and God restores the joy of salvation.",
    },
    quiz: [
      {
        prompt: "Which Genesis 1:1 verb does David invoke in Psalm 51:10 ('Create in me a clean heart')?",
        options: ["bārāʾ", "ʾāmar", "yāṣar", "bānāh"],
        correctIndex: 0,
        explanation: "David invokes bārāʾ—the Genesis 1:1 verb reserved solely for God—confessing that a clean heart requires divine creative power, not mere self-reform."
      },
      {
        prompt: "What distinct nuance does Hebrew *pešaʿ* (H6588) emphasize among sin words?",
        options: ["Unintentional error in ceremonial detail", "Willful breach of covenant trust or rebellion", "Twisted inner guilt lingering from past folly", "Careless arrow falling just short of its target"],
        correctIndex: 1,
        explanation: "Alongside ḥaṭṭāʾṯ ('missing the mark') and ʿāwōn ('twisted guilt'), pešaʿ specifically names deliberate rebellion and breach of relationship."
      },
    ],
    reflectionPrompt: "Why is asking God to *create* (*bārāʾ*) a clean heart far more freeing than promising to 'do better alone'?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isaiah-53-asham",
    slug: "scholar-isaiah-53-asham-nasa",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 17,
    title: "Isaiah 53: ʾĀšām & Nāśāʾ Substitution",
    subtitle: "Levitical guilt offering language inside the Fourth Servant Song",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 19,
    passages: [{ label: "Isaiah 53:4–12", bookCode: "ISA", chapter: 53, startVerse: 4, endVerse: 12 }],
    historicalContext: {
      era: "Divided Kingdom / Exile Preview",
      date: "c. 700 BC (Great Isaiah Scroll 1QIsaᵃ c. 125 BC!)",
      author: "Isaiah",
      region: "Jerusalem / Qumran Witness",
      setting: "Discovered intact in Cave 1 at Qumran (1947), the **24-foot Great Isaiah Scroll (1QIsaᵃ)** confirms Isaiah 53 circulated in full **over a century before Jesus' birth.**",
      archaeologyNote: "Two surgical Levitical words power vv. 10–12: **ʾāšām** (H817, **reparation/guilt offering**, Lev 5–6 paying *full debt + restitution*.) and **nāśāʾ** (H5375, *carrying away* sin like the Yom Kippur scapegoat.).",
      culturalInsights: ["In **v. 10–11**, right *after* His death and grave (v. 9), the Servant **'sees His offspring, prolongs His days, and sees light'**—explicit **resurrection** implied inside the OT."],
    },
    contextChips: [
      { label: "1QIsaᵃ (~125 BC)", kind: "archaeology", detail: "Full 24-ft Dead Sea Scroll proves zero post-Christian tampering." },
      { label: "ʾĀšām = Reparation", kind: "word", detail: "Pays both legal penalty AND full restorative debt." },
    ],
    verseCommentary: [
      { ref: "Isa 53:11–12", note: "Note the *substitutionary interchange*: the **Righteous One** bears **many's iniquities** (*ʿāwōn*) so many are counted righteous—directly fueling 2 Cor 5:21." },
    ],
    featuredStrongs: ["H817", "H5375", "H5771", "H7965"],
    godCharacterRecap: {
      headline: "God Willingly Lays Our Crushed Peace Upon the Righteous Servant",
      attributes: ["Substitutionary", "Healing", "Justifying", "Vindicating"],
      summary: "Forgiveness never sweeps sin under a carpet. The punishment that bought our *šālôm* fell straight upon the Servant's shoulders—and God raised Him to see the joyful family He redeemed.",
    },
    quiz: [
      {
        prompt: "What astonishing archaeological discovery preserves Isaiah 53 ~125 years before Christ?",
        options: ["Great Isaiah Scroll 1QIsaᵃ", "Nash Papyrus Decalogue sheet", "Codex Leningradensis folio", "Silver Ketef Hinnom amulet"],
        correctIndex: 0,
        explanation: "Discovered in Qumran Cave 1 (1947), the 24-foot Great Isaiah Scroll (1QIsaᵃ, c. 125 BC) confirms Isaiah 53 circulated intact over a century before Christ."
      },
      {
        prompt: "What Levitical sacrifice term sits behind 'guilt offering' in Isaiah 53:10?",
        options: ["ʾāšām", "ʿōlāh", "šəlāmîm", "minḥāh"],
        correctIndex: 0,
        explanation: "Levitical ʾāšām denotes the guilt or reparation offering paying full debt and restitution—the Servant restores what humanity broke."
      },
    ],
    reflectionPrompt: "Read Isaiah 53:5 inserting your own name in 'our/we.' How does *ʾāšām* deepen gratitude for the cross?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jeremiah-31-karath",
    slug: "scholar-jeremiah-31-karath-berith",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 18,
    title: "Kāraṯ Bǝrîṯ: Cutting the New Covenant",
    subtitle: "Jeremiah 31:31–34—blood-ratified idiom & Torah written on the heart",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Jeremiah 31:31–34", bookCode: "JER", chapter: 31, startVerse: 31, endVerse: 34 }],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 587 BC",
      author: "Jeremiah",
      region: "Besieged Jerusalem",
      setting: "This single paragraph is the **longest continuous Old Testament quotation inside the entire New Testament** (Hebrews 8:8–12).",
      archaeologyNote: "Hebrew never says 'make' a covenant—it literally says **kāraṯ bǝrîṯ** (**'CUT a covenant'**), recalling sacrificial animals split in half (Genesis 15:10; Jer 34:18).",
      culturalInsights: ["Contrast: **stone tablets** (external pressure, Sinai) → **heart** (internal desire, Pentecost.). Note *kî* ('for') anchoring everything in v. 34: *'For I will forgive… and remember their sin no more.'*"],
    },
    contextChips: [
      { label: "Kāraṯ = Cut Covenant", kind: "word", detail: "Echoes Genesis 15's blazing torch passing between halved animals." },
      { label: "Longest NT Quotation", kind: "archaeology", detail: "Hebrews 8:8–12 cites vv. 31–34 verbatim to celebrate Christ's superior mediation." },
    ],
    verseCommentary: [
      { ref: "Jer 31:34", note: "'Remember no more' never implies divine amnesia—it is a **legal vow** never to prosecute forgiven sins again." },
    ],
    featuredStrongs: ["H3772", "H1285", "H8451"],
    godCharacterRecap: {
      headline: "God Cuts a Self-Secured Covenant Built on Unbreakable Forgiveness",
      attributes: ["Covenant-Cutter", "Heart-Writer", "Forgiving", "Personal"],
      summary: "When stone tablets met stubborn hearts, God didn't lower the standard or abandon His people. He promised a New Covenant written inside the heart—grounded forever in His vow to stop counting our sins.",
    },
    quiz: [
      {
        prompt: "Why does Hebrew use the verb *kāraṯ* ('to cut') alongside *bǝrîṯ* ('covenant')?",
        options: ["From inscribing treaty clauses into soft clay tablets", "From halving sacrificial animals to seal an oath", "From dividing inherited land evenly between covenant tribes", "From pruning olive branches during the annual harvest rite"],
        correctIndex: 1,
        explanation: "Hebrew kāraṯ bǝrîṯ ('cut a covenant') recalls halved sacrifices (Gen 15:10; Jer 34:18), dramatizing: 'May I become like this sacrifice if I break this oath.'"
      },
      {
        prompt: "What Hebrew legal promise underpins 'I will remember their sins no more'?",
        options: ["Divine omniscience voluntarily erases historical awareness", "A binding vow never to prosecute forgiven sin again", "The legal record is deferred until the final harvest", "Earlier violations are downgraded to unintentional faults"],
        correctIndex: 1,
        explanation: "'Remember their sin no more' implies legal commitment, not amnesia—God pledges never to reopen charges against pardoned covenant people."
      },
    ],
    reflectionPrompt: "How does knowing Torah moves from *external stone* to *internal heart* reframe obedience as freedom?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-daniel-7-aramaic",
    slug: "scholar-daniel-7-bar-enash-aramaic",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 19,
    title: "Aramaic Exegesis: Bar ʾĔnāš in Daniel 7",
    subtitle: "Why Daniel 2:4b–7:28 switches languages—and riding the storm clouds.",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 19,
    passages: [{ label: "Daniel 7:9–14", bookCode: "DAN", chapter: 7, startVerse: 9, endVerse: 14 }],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 553 BC",
      author: "Daniel",
      region: "Babylon",
      setting: "Surprise. **Daniel 2:4b through 7:28 isn't written in Hebrew—it switches seamlessly into *Imperial Aramaic***, the *lingua franca* of the nations—because these chapters address *global Gentile empires.*",
      archaeologyNote: "Aramaic **bar ʾĕnāš** (H1247 + H606, **'one like a son of man'**) contrasts dramatically with four mutated monstrous beasts rising from chaos seas—yet He **rides the clouds of heaven**.",
      culturalInsights: ["In Ugaritic **Baal texts** and throughout Scripture (Ps 104:3; Isa 19:1), **riding the clouds belongs EXCLUSIVELY to Almighty God**—which explains why the High Priest *tore his robes* in Mark 14:62 when Jesus quoted Daniel 7:13."],
    },
    contextChips: [
      { label: "Aramaic Section (2:4–7:28)", kind: "word", detail: "Switches to the empire's trade language—proclaiming God reigns over all nations." },
      { label: "Cloud-Rider = Divine Title", kind: "archaeology", detail: "Only Yahweh rides the clouds—making v. 13–14 notable high Christology." },
    ],
    verseCommentary: [
      { ref: "Dan 7:14", note: "Note the Aramaic verb *yiplǝḥûn* (**'serve/worship'**)—every use of *pǝlaḥ* across Daniel denotes **religious worship offered strictly to Deity.**" },
    ],
    featuredStrongs: ["H1247", "H606", "H5769"],
    godCharacterRecap: {
      headline: "The Ancient of Days Shares Eternal Worship With the Cloud-Riding Son of Man",
      attributes: ["Ancient-of-Days", "Just-Judge", "Eternal-King", "Worthy-of-Worship"],
      summary: "Human kingdoms roar like beasts and collapse into dust—but the truly *human* One riding heaven's clouds receives global, everlasting worship and hands that kingdom to His saints.",
    },
    quiz: [
      {
        prompt: "In what ancient language were Daniel 2:4b through 7:28 originally composed?",
        options: ["Imperial Aramaic", "Biblical Hebrew", "Classical Syriac", "Koine Greek"],
        correctIndex: 0,
        explanation: "Daniel 2:4b–7:28 switches into Imperial Aramaic, the international trade language of the Babylonian and Persian empires, addressing global nations."
      },
      {
        prompt: "Why did the High Priest tear his robes in Mark 14:62–64 when Jesus quoted Daniel 7:13?",
        options: ["Cloud-riding and pǝlaḥ worship belong to God alone", "Using Aramaic in the temple violated oral tradition", "Claiming the title bypassed the Davidic genealogy", "Daniel 7 was restricted to priestly fast readings"],
        correctIndex: 0,
        explanation: "In Scripture, riding the clouds and receiving pǝlaḥ worship belong exclusively to Almighty God, so Jesus' Mark 14:62 claim stunned the Sanhedrin."
      },
    ],
    reflectionPrompt: "Why was 'Son of Man' Jesus' single favorite self-title across the four Gospels?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-micah-6-chesed",
    slug: "scholar-micah-6-mishpat-chesed",
    track: "scholar",
    unit: "Unit 3: Deep Hebrew & Aramaic Exegesis",
    order: 20,
    title: "Mišpāṭ, Ḥesed & Haṣnēaʿ Lekeṯ",
    subtitle: "Micah 6:6–8—covenant lawsuit ethics beyond inflated ritual bribes",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Micah 6:6–8", bookCode: "MIC", chapter: 6, startVerse: 6, endVerse: 8 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 720 BC",
      author: "Micah of Moresheth",
      region: "Judean Shephelah (Rural Foothills)",
      setting: "In a cosmic **rîḇ (covenant lawsuit)** with mountains called as jurors, a panicked worshiper tries to buy off God: *1,000 rams? 10,000 rivers of oil? My own firstborn?*",
      archaeologyNote: "Three sparkling Hebrew ethics anchor v. 8: **mišpāṭ** (H4941, *restorative justice*), **ḥesed** (H2617, *loyal covenant love*), and **haṣnēaʿ lekeṯ** (*walk humbly/mindfully*—a **hapax legomenon** appearing only here as an infinitive.).",
      culturalInsights: ["God rejects pagan child-sacrifice bribery outright: *He has already told you, O mortal, what is **ṭôḇ** (good).*"],
    },
    contextChips: [
      { label: "10,000 Rivers of Oil", kind: "measure", detail: "Absurd hyperbolic exaggeration mocking attempts to *bribe* a holy God." },
      { label: "Haṣnēaʿ = Careful Humility", kind: "word", detail: "Rare verb picturing attentive, modest steps kept in sync with God." },
    ],
    verseCommentary: [
      { ref: "Mic 6:8", note: "Note the verbs: *do* justice, **love** mercy (don't grudgingly perform it.), *walk humbly* alongside **your** God." },
    ],
    featuredStrongs: ["H4941", "H2617", "H2896"],
    godCharacterRecap: {
      headline: "God Never Asks for Bribes—He Wants Hearts Shaped Like His Own",
      attributes: ["Just", "Mercy-Loving", "Clear", "Humble-Seeking"],
      summary: "Religiosity tries to cut deals with 10,000 rivers of oil so life stays unchanged. God wants something infinitely richer: justice for the vulnerable, joyful *ḥesed*, and humble daily friendship.",
    },
    quiz: [
      {
        prompt: "What does Micah 6:6–7 satirize with '10,000 rivers of oil' and 'my firstborn'?",
        options: ["Extravagant temple budgets required under later monarchy", "Trying to bribe God with rituals instead of justice", "Pagan festival recipes imported from neighboring Phoenicia", "Annual tithe quotas assigned to wealthy Judean landowners"],
        correctIndex: 1,
        explanation: "Micah uses hyperbolic exaggeration—1,000 rams, 10,000 rivers of oil, even a firstborn—to expose transactional attempts to buy off a holy God."
      },
      {
        prompt: "What nuance distinguishes *love mercy* (*ʾăhaḇat ḥesed*) in Micah 6:8?",
        options: ["Performing duty with solemn, restrained reluctance", "Cherishing loyal covenant kindness eagerly and warmly", "Reserving mercy exclusively for observant insiders", "Replacing courtroom justice with private forgiveness"],
        correctIndex: 1,
        explanation: "Micah asks worshipers to love ḥesed rather than merely tolerate or check off kindness—engaging affection as well as external conduct."
      },
    ],
    reflectionPrompt: "Where do you sense the difference between *tolerating* mercy and genuinely *loving* it?",
    unlocksFieldGuideIds: [],
  },

  // ─── Unit 4: Deep Koine Greek Exegesis ───
  {
    id: "sch-matt-5-pleroo",
    slug: "scholar-matthew-5-pleroo-katalyo",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 21,
    title: "Plēroō vs. Katalyō: Fulfilling the Law",
    subtitle: "Matthew 5:17–20—architectural dismantling vs. filling Torah to the brim",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Matthew 5:17–20", bookCode: "MAT", chapter: 5, startVerse: 17, endVerse: 20 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 28",
      author: "Matthew",
      region: "Hillside above Capernaum",
      setting: "Before preaching the six soaring antitheses ('You have heard… but I say to you.'), Jesus prevents misunderstanding using two vivid opposite Greek verbs.",
      archaeologyNote: "**Katalyō** (G2647) means *demolish/loosen stone from stone* (same verb in Matt 24:2 for tearing down the Temple.); **plēroō** (G4137) means *fill full to the brim / bring to intended goal.*",
      culturalInsights: ["The **iota** (*yod*, smallest Hebrew letter `י`) and **stroke** (*keraia*, tiny serif horn differentiating `ד`/`ר` or `ב`/`כ`) guarantee Scripture's finest precision stands."],
    },
    contextChips: [
      { label: "Katalyō vs. Plēroō", kind: "word", detail: "Not abolishing the acorn—growing it into its full intended oak tree." },
      { label: "Iota & Serif (Keraia)", kind: "archaeology", detail: "Yod (`י`) + tiny pen-stroke show scribal precision in Second Temple scrolls." },
    ],
    verseCommentary: [
      { ref: "Mat 5:20", note: "Surpassing the scribes' righteousness isn't *more* external rule-counting—it is **heart-deep Kingdom righteousness** born of grace." },
    ],
    featuredStrongs: ["G4137", "G2647", "G3551"],
    godCharacterRecap: {
      headline: "Jesus Completes Every Syllable of God's Story—Never Canceling a Drop",
      attributes: ["Fulfiller", "Truthful", "Consistent", "Heart-Seeking"],
      summary: "The Old Testament wasn't a failed rough draft God threw in the bin. Every law, promise, and prophecy blossoms to its designed fullness straight inside Jesus Christ.",
    },
    quiz: [
      {
        prompt: "What contrast sits between Greek *katalyō* and *plēroō* in Matthew 5:17?",
        options: ["Dismantle vs. bring to intended completion", "Conceal vs. publish openly in the synagogues", "Translate literally vs. adapt for Gentiles", "Suspend temporarily vs. enforce permanently"],
        correctIndex: 0,
        explanation: "Katalyō means demolish stone from stone, whereas plēroō means fill to the brim—Jesus brings the Law and Prophets to their God-intended goal."
      },
      {
        prompt: "Which tiny Hebrew letter corresponds to 'smallest letter' (*iota*) in Matt 5:18?",
        options: ["Yod (י)", "Aleph (א)", "Shin (ש)", "Mem (מ)"],
        correctIndex: 0,
        explanation: "Greek iota corresponds to Hebrew yod (י), the smallest consonant in the square script, affirming Scripture's enduring precision."
      },
    ],
    reflectionPrompt: "How does viewing the OT as an *acorn blooming into Jesus' oak* clarify difficult Torah passages?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-john-3-anothen",
    slug: "scholar-john-3-anothen-pneuma",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 22,
    title: "Anōthen & Pneuma: Double Meanings in John 3",
    subtitle: "John 3:3–8—intentional Greek ambiguity (*again / from above* & *wind / Spirit*)",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 3:1–8", bookCode: "JHN", chapter: 3, startVerse: 1, endVerse: 8 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 27",
      author: "John the Apostle",
      region: "Jerusalem Nighttime Rooftop",
      setting: "John is the master of **Johannine double-meaning**. Nicodemus—Israel's top teacher—keeps hearing the *earthly* layer while Jesus presses the *heavenly* layer.",
      archaeologyNote: "Watch **two deliberate puns** spark v. 3–8: **anōthen** (G509) means both *'again'* AND *'from above.'*; **pneuma** (G4151) means both *'wind'* AND *'Spirit.'* (mirroring Hebrew *rûaḥ*.).",
      culturalInsights: ["Water + Spirit (v. 5) reaches straight back to **Ezekiel 36:25–27**—which Nicodemus *should* have recognized immediately (v. 10)."],
    },
    contextChips: [
      { label: "Anōthen = Again / Above", kind: "word", detail: "Nicodemus heard 'second try'; Jesus meant 'new birth FROM heaven.'" },
      { label: "Pneuma = Wind / Spirit", kind: "word", detail: "Invisible cause, unmistakable life-changing effects." },
    ],
    verseCommentary: [
      { ref: "Jhn 3:3, 8", note: "You cannot climb up to heaven by tutoring harder—new birth *happens to you* from above by God's sovereign Spirit." },
    ],
    featuredStrongs: ["G509", "G4151", "G932"],
    godCharacterRecap: {
      headline: "God Doesn't Patch Old Lives—He Births Us Fresh From Above",
      attributes: ["Regenerating", "Sovereign-Spirit", "Patient-Teacher", "Heaven-Sending"],
      summary: "Even the smartest religious teacher on earth needed *birth from above*. Thank God it is a gift dropped straight out of heaven—free like the wind, unmistakable in its transformed life.",
    },
    quiz: [
      {
        prompt: "What dual meaning powers Jesus' use of *anōthen* in John 3:3?",
        options: ["Inside and outside", "Again and from above", "Quickly and patiently", "Publicly and in secret"],
        correctIndex: 1,
        explanation: "John uses anōthen intentionally for both 'again' and 'from above': spiritual rebirth is a fresh start bestowed supernaturally from heaven."
      },
      {
        prompt: "Which Old Testament promise combines 'clean water' and 'new Spirit' (explaining John 3:5)?",
        options: ["Ezekiel 36:25–27", "Isaiah 55:1–3", "Jeremiah 2:13", "Zechariah 13:1"],
        correctIndex: 0,
        explanation: "Ezekiel 36:25–27 unites cleansing water and a new Spirit, explaining why Jesus expected Nicodemus—Israel's teacher—to grasp His meaning."
      },
    ],
    reflectionPrompt: "How does knowing *anōthen* means 'from above' free you from trying to manufacture spiritual growth alone?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-john-19-tetelestai",
    slug: "scholar-john-19-tetelestai-perfect",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 23,
    title: "Tetelestai: The Perfect Tense of Calvary",
    subtitle: "John 19:28–30—ancient papyrus tax receipts stamped 'Paid in Full.'",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 19:28–30", bookCode: "JHN", chapter: 19, startVerse: 28, endVerse: 30 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 30 (Passover Friday)",
      author: "John the Apostle",
      region: "Golgotha, outside Jerusalem",
      setting: "In Greek, Jesus didn't sigh 'I'm finished.' He shouted a **single triumphant verb**: **Tetelestai!** (Perfect Passive Indicative of *teleō*, G5055).",
      archaeologyNote: "Archaeologists recovered **first-century Egyptian papyrus invoices and tax receipts** literally stamped across the bottom with the word **`ΤΕΤΕΛΕΣΤΑΙ`—'PAID IN FULL.'**",
      culturalInsights: ["The **Greek Perfect Tense** expresses a **completed past action whose results stand permanently active right now.** (Also note v. 30: Jesus actively *handed over* His spirit—never ripped from Him.)"],
    },
    contextChips: [
      { label: "Perfect Tense Force", kind: "word", detail: "Accomplished once in history, *permanently finished* forever." },
      { label: "Papyrus Receipt Stamp", kind: "archaeology", detail: "Everyday merchants stamped *tetelestai* on debts erased to zero." },
    ],
    verseCommentary: [
      { ref: "Jhn 19:29", note: "A **hyssop branch** lifts the sponge to Jesus—matching the **hyssop branch** that painted Passover lamb blood across Egypt's doorposts (Exo 12:22)." },
    ],
    featuredStrongs: ["G5055", "G4151", "G4716"],
    godCharacterRecap: {
      headline: "The True Passover Lamb Stamps Our Debt 'Paid in Full' Forever",
      attributes: ["Accomplishing", "Sovereign-in-Death", "Debt-Canceling", "Final-Victory"],
      summary: "Nothing remains for guilty sinners to tack onto Calvary's invoice. Completed once, standing true forever: *Tetelestai*.",
    },
    quiz: [
      {
        prompt: "What unique nuance does the **Greek Perfect Tense** carry in *Tetelestai* (John 19:30)?",
        options: ["A continuous past effort that gradually fades over time", "A completed past act with permanent abiding results", "A near-future guarantee awaiting confirmation at judgment", "A repeated liturgical cycle renewed at each annual feast"],
        correctIndex: 1,
        explanation: "Greek perfect passive tetelestai means 'It stands finished'—accomplished once at Calvary with abiding, permanent effect."
      },
      {
        prompt: "Which Passover detail from Exodus 12:22 reappears right in John 19:29?",
        options: ["A cedar pole", "A hyssop branch", "A linen sash", "A bronze basin"],
        correctIndex: 1,
        explanation: "The hyssop branch lifting the sponge in John 19:29 echoes Exodus 12:22, subtly framing Jesus as the ultimate Passover Lamb."
      },
    ],
    reflectionPrompt: "Where in your conscience are you still making 'installment payments' on a debt Jesus stamped *Tetelestai*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-acts-17-bereans",
    slug: "scholar-acts-17-bereans",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 24,
    title: "Eugenesteroi & Anakrinō: The Berean Method",
    subtitle: "Acts 17:10–12—forensic examination and *prothymia* eagerness",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Acts 17:10–15", bookCode: "ACT", chapter: 17, startVerse: 10, endVerse: 15 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 50",
      author: "Luke",
      region: "Berea, Macedonia",
      setting: "The namesake verse of **BereanQuest**. Examine Luke's pointed Greek vocabulary describing healthy Christian intellectual honesty.",
      archaeologyNote: "**Eugenesteroi** (comparative of *eugenēs*, G2104) meant literally *'more well-born / noble-natured'*—Luke redefines true nobility not by bloodline, but by **teachable openness paired with disciplined verification.**",
      culturalInsights: ["**Anakrinō** (G350, *present active participle*: **'kept on examining daily.'**) is Luke's courtroom verb used later when governors cross-examined Paul (Luke 23:14; Acts 24:8)."],
    },
    contextChips: [
      { label: "Eugenēs = True Nobility", kind: "word", detail: "Openness without gullibility—neither cynical dismissal nor lazy acceptance." },
      { label: "Anakrinō = Forensic Check", kind: "word", detail: "Daily present-tense habit sifting claims carefully against Scripture." },
    ],
    verseCommentary: [
      { ref: "Act 17:11–12", note: "Note the outcome (*oun*, 'therefore'): **Many of them believed.** Honest Scripture study fuels faith—it never suffocates it." },
    ],
    featuredStrongs: ["G2104", "G350", "G4100"],
    godCharacterRecap: {
      headline: "God Honors Eager Hearts Who Test Every Claim Against His Word",
      attributes: ["Truthful", "Scrutiny-Welcoming", "Clear", "Faith-Inviting"],
      summary: "Real truth never fears the light of honest examination. When learners pair joyful *prothymia* (eagerness) with daily *anakrinō* (careful checking), faith grows deep, unshakeable roots.",
    },
    quiz: [
      {
        prompt: "What does the comparative Greek adjective *eugenesteroi* (G2104) normally denote outside Acts 17?",
        options: ["Wealthier by inherited land and civic rank", "More noble-born and open-hearted in character", "More rigorously trained in Greek rhetoric", "Older and senior in local synagogue office"],
        correctIndex: 1,
        explanation: "Outside Acts 17, eugenesteroi denotes noble birth or finer character; Luke redefines true nobility as teachable openness paired with verification."
      },
      {
        prompt: "What legal nuance sits inside the present participle *anakrinontes* (G350)?",
        options: ["Scanning scrolls rapidly during Sabbath worship", "Careful, ongoing courtroom-style cross-examination", "Debating philosophical allegories with outsiders", "Memorizing prophetic chapters verbatim each week"],
        correctIndex: 1,
        explanation: "Luke uses the forensic participle anakrinontes—also applied when governors examined Paul—describing patient, daily verification against Scripture."
      },
    ],
    reflectionPrompt: "Do you tend more toward uncritical acceptance or defensive skepticism—and how does Berean study balance both?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-1-dynamis",
    slug: "scholar-romans-1-dynamis-euangelion",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 25,
    title: "Dynamis & Dikaiosynē Theou in Romans 1",
    subtitle: "Romans 1:16–17—the thesis statement launching the entire epistle",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Romans 1:16–17", bookCode: "ROM", chapter: 1, startVerse: 16, endVerse: 17 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome (Empire Capital!)",
      setting: "In Rome—city of legions, marble triumphs, and raw imperial power—Paul boldly proclaims the **euangelion** (a word Rome used for **Caesar's military victories.**) belongs to a crucified Jew.",
      archaeologyNote: "Notice the **Priene Calendar Inscription (9 BC)** calling Caesar Augustus' birthday *euangelion* ('good news') for the world. Paul hijacks Rome's propaganda word for **King Jesus.**",
      culturalInsights: ["*Dikaiosynē Theou* ('righteousness of God') transformed **Martin Luther's** life—shifting from terrifying divine demand to **God's saving, covenant-faithful gift received by faith.**"],
    },
    contextChips: [
      { label: "Priene Inscription (9 BC)", kind: "archaeology", detail: "'Good news' (*euangelion*) was Roman imperial vocabulary for a new reigning Lord." },
      { label: "From Faith to Faith", kind: "word", detail: "Echoing Habakkuk 2:4—faith from very first breath all the way home." },
    ],
    verseCommentary: [
      { ref: "Rom 1:16", note: "Note: the Gospel doesn't merely *explain* salvation—it **IS** God's unleashed **dynamis** (power) delivering everyone who trusts." },
    ],
    featuredStrongs: ["G1411", "G1343", "G4102"],
    godCharacterRecap: {
      headline: "The Gospel Unleashes God's Own Saving Power—Never Mere Advice",
      attributes: ["Powerful", "Unashamed-Mercy", "Righteousness-Giving", "Global"],
      summary: "Good advice tells tired people to jump higher; the *euangelion* announces a reigning King whose righteousness lifts us straight off the floor by faith alone.",
    },
    quiz: [
      {
        prompt: "What political context made *euangelion* ('gospel') bold in first-century Rome?",
        options: ["Stoic philosophers coined it for detachment from civic duty", "Rome used it for Caesar's birth, accession, and victories", "Synagogue elders restricted it to priestly temple decrees", "Tax collectors stamped it on imperial census receipts"],
        correctIndex: 1,
        explanation: "As the Priene Inscription (9 BC) confirms, euangelion was Roman imperial propaganda for Caesar—making Paul's proclamation of King Jesus remarkably bold."
      },
      {
        prompt: "Which Old Testament prophet does Paul quote to anchor Romans 1:17?",
        options: ["Habakkuk 2:4", "Obadiah 1:17", "Joel 2:32", "Malachi 3:1"],
        correctIndex: 0,
        explanation: "Paul quotes Habakkuk 2:4 ('The righteous will live by faith') to anchor his thesis statement launching the entire epistle to the Romans."
      },
    ],
    reflectionPrompt: "Why does Paul say 'I am not ashamed'—where does modern culture subtly tempt us to apologize for the Gospel?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-8-katakrima",
    slug: "scholar-romans-8-katakrima-pneuma",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 26,
    title: "Ouden Katakrima: Zero Sentence Remains",
    subtitle: "Romans 8:1–4—word order emphasis, *peri hamartias*, and Spirit-life",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Romans 8:1–4", bookCode: "ROM", chapter: 8, startVerse: 1, endVerse: 4 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "In Greek, **OUDEN** ('not one / NONE.') is slammed into the **very first word position** for forceful emphasis: **`Οὐδὲν ἄρα νῦν κατάκριμα`**—**'ZERO therefore NOW condemnation.'**",
      archaeologyNote: "In v. 3, **`περὶ ἁμαρτίας`** (*peri hamartias*, 'concerning sin') is the **exact LXX technical phrase for the Levitical *sin offering* (`ḥaṭṭāʾṯ`)**—Jesus stepped directly onto our altar.",
      culturalInsights: ["Contrast: *'righteous requirement'* (*dikaiōma*, **singular.**) is **fulfilled *IN* us** (passive verb—God's Spirit produces what law demanded.)."],
    },
    contextChips: [
      { label: "Ouden Placed First", kind: "word", detail: "Greek word-order drumbeat: 'not one DROP of penal sentence remains.'" },
      { label: "Peri Hamartias = Sin Offering", kind: "word", detail: "LXX Leviticus shorthand directly embedded in Romans 8:3." },
    ],
    verseCommentary: [
      { ref: "Rom 8:1–4", note: "Note the key word **nyn ('NOW')**—total acquittal isn't postponed until Judgment Day; it covers you *right this second* in Christ Jesus." },
    ],
    featuredStrongs: ["G2631", "G4151", "G4561"],
    godCharacterRecap: {
      headline: "God Condemned Sin *in the Son's Flesh* So Zero Condemnation Touches You",
      attributes: ["Acquitting", "Sending", "Sin-Defeating", "Spirit-Giving"],
      summary: "God didn't ignore sin—He sent His own Son as the *peri hamartias* offering to sentence sin once for all, leaving **not one syllable of condemnation** left for anyone wrapped in Jesus.",
    },
    quiz: [
      {
        prompt: "What does placing *Ouden* ('NONE/ZERO') as the very first Greek word of Romans 8:1 achieve?",
        options: ["It softens the verdict by placing the verb near the end", "It fronts the denial for maximum rhetorical emphasis", "It echoes a standard Hellenistic courtroom greeting", "It signals a conditional future promise for the faithful"],
        correctIndex: 1,
        explanation: "Placing ouden ('none/zero') first in Greek clause order acts like heavy underline—not a shred of condemning verdict remains in Christ."
      },
      {
        prompt: "What Old Testament sacrificial phrase translates *peri hamartias* in Romans 8:3?",
        options: ["Peace fellowship offering", "Levitical sin offering", "Annual grain firstfruits", "Evening drink libation"],
        correctIndex: 1,
        explanation: "In the Greek Septuagint of Leviticus, peri hamartias ('for sin') is the technical term for the sin offering, embedding temple atonement inside Paul's argument."
      },
    ],
    reflectionPrompt: "Speak Romans 8:1 slowly aloud replacing 'those' with 'me'—what anxious inner voice does *ouden* quiet?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-1cor-13-agape",
    slug: "scholar-1-corinthians-13-agape-verbs",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 27,
    title: "Agapē in 15 Action Verbs (Not Adjectives)",
    subtitle: "1 Corinthians 13:4–8—why love is behavior, not fleeting sentiment",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "1 Corinthians 13:4–8", bookCode: "1CO", chapter: 13, startVerse: 4, endVerse: 8 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 55",
      author: "Paul",
      region: "Ephesus → Corinth",
      setting: "We read 1 Corinthians 13 at weddings—yet Paul wrote it as a **loving surgical rebuke** right in the middle of fighting church members obsessed with flashy spiritual gifts.",
      archaeologyNote: "English translates **'love is patient, love is kind'** with adjectives—in **original Greek, all FIFTEEN descriptions are active *VERBS*.** Love *acts patiently*, *practices kindness*, *refuses to envy*.",
      culturalInsights: ["*Ou logizetai to kakon* ('keeps no record of wrongs', v. 5) borrows **the exact bookkeeping verb (`logizomai`) from Romans 4.**—love refuses to keep a ledger of grudges."],
    },
    contextChips: [
      { label: "15 Active Verbs", kind: "word", detail: "Greek treats *agapē* strictly by *what it actively does*, not merely how it feels." },
      { label: "Logizetai = Ledger Book", kind: "word", detail: "Exact accounting term from Romans 4—love closes the resentment spreadsheet." },
    ],
    verseCommentary: [
      { ref: "1Co 13:4–7", note: "Try the classic devotional test: swap the word **'love'** with **'Jesus'**—every line fits flawlessly; then swap your own name to feel grace." },
    ],
    featuredStrongs: ["G26", "G3049", "G4102"],
    godCharacterRecap: {
      headline: "God's Own Character Defines Agapē—Never Passing Emotion",
      attributes: ["Patient", "Kind", "Ledger-Erasing", "Never-Failing"],
      summary: "Long before Paul calls us to *act* like this, **God Himself loved us first**—patiently absorbing our wrongs, shutting the accusation ledger, and never failing.",
    },
    quiz: [
      {
        prompt: "What grammatical surprise appears in Greek throughout 1 Corinthians 13:4–7?",
        options: ["Every trait is framed as a passive feeling or inner mood", "All fifteen traits are active verbs, not adjectives", "Every clause shifts into second-person plural imperatives", "Every sentence relies on Latin loanwords from Corinth"],
        correctIndex: 1,
        explanation: "Paul describes agapē using fifteen active verbs rather than passive adjectives, presenting love as concrete, chosen, costly action."
      },
      {
        prompt: "Which accounting metaphor lies behind 'keeps no record of wrongs' (v. 5)?",
        options: ["Refusing to enter debts in a ledger", "Destroying public civic tax archives", "Transferring land titles to creditors", "Weighing silver coins before witnesses"],
        correctIndex: 0,
        explanation: "The verb logizomai is the same bookkeeping term used in Romans 4: love refuses to record paid offenses in a running resentment ledger."
      },
    ],
    reflectionPrompt: "Which of the 15 active verbs in 1 Corinthians 13:4–7 stretches your daily habits most right now?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-gal-2-synestauromai",
    slug: "scholar-galatians-2-synestauromai",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 28,
    title: "Synestaurōmai: Co-Crucified Union",
    subtitle: "Galatians 2:20—perfect passive tense & living by the Son's faithfulness",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Galatians 2:19–21", bookCode: "GAL", chapter: 2, startVerse: 19, endVerse: 21 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 48–49",
      author: "Paul",
      region: "Antioch → Galatia",
      setting: "Paul's soaring autobiography of Gospel freedom packed into a single explosive verse—guarding justification by faith against legalistic add-ons.",
      archaeologyNote: "**Synestaurōmai** (G4957, compound *syn* 'with' + *stauroō* 'crucify') stands in **Perfect Passive Indicative**: **'I HAVE BEEN co-crucified with Christ (and still remain so.)'**",
      culturalInsights: ["Watch the striking move from *universal* to *intensely personal*: **'who loved *ME* and gave Himself for *ME*.'**—every believer can read that singular pronoun straight into their heart."],
    },
    contextChips: [
      { label: "Synestaurōmai (Perf. Pass.)", kind: "word", detail: "Once-for-all union with Calvary that reshapes every breath today." },
      { label: "Singular 'ME' × 2", kind: "word", detail: "Christ's love wasn't vague group charity—He had *your* name in mind." },
    ],
    verseCommentary: [
      { ref: "Gal 2:21", note: "Sharpest logic in the NT: *If self-effort could buy righteousness, **Christ died for nothing.***" },
    ],
    featuredStrongs: ["G4957", "G4102", "G5485"],
    godCharacterRecap: {
      headline: "Christ's Living Presence Replaces Exhausted Self-Improvement",
      attributes: ["Indwelling", "Personal-Lover", "Self-Giving", "Grace-Defending"],
      summary: "The old self demanding 'earn your keep' died on Golgotha alongside Jesus—now Christ Himself lives inside us, loving *me* personally and breathing His own strength through faith.",
    },
    quiz: [
      {
        prompt: "What does the Greek **Perfect Passive** verb *synestaurōmai* (G4957) communicate?",
        options: ["A future martyrdom awaiting every faithful apostle", "A past union with Christ yielding ongoing present results", "A daily moral discipline achieved by individual willpower", "A temporary symbolic vow enacted only during baptism"],
        correctIndex: 1,
        explanation: "The Greek perfect passive synestaurōmai expresses a completed co-crucifixion with Christ whose liberating effect continues permanently right now."
      },
      {
        prompt: "According to Galatians 2:21, what happens if righteousness comes through keeping the Law?",
        options: ["Law and grace cooperate equally in justification", "Christ died needlessly and without purpose", "Faith supplements the remaining legal requirements", "Mosaic rituals remain valid strictly for Gentile converts"],
        correctIndex: 1,
        explanation: "Paul argues starkly in Galatians 2:21 that if righteousness could come through the Law, free grace would be nullified and Christ died for nothing."
      },
    ],
    reflectionPrompt: "Pause over 'who loved *me* and gave Himself for *me*.' Where do you doubt that personal focus?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-eph-2-poiema",
    slug: "scholar-ephesians-2-poiema-grace",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 29,
    title: "Chariti & Poiēma: God's Handcrafted Poem",
    subtitle: "Ephesians 2:8–10—prepositions *dia*, *ek*, *ouk ex*, and *epi*",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Ephesians 2:8–10", bookCode: "EPH", chapter: 2, startVerse: 8, endVerse: 10 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 60–62",
      author: "Paul",
      region: "Rome → Ephesus",
      setting: "Three surgical verses balance **salvation by pure grace** with **purposeful good works**—powered by tiny Greek prepositions.",
      archaeologyNote: "**Poiēma** (G4161) gives English the word **`POEM`**. Literally *'work of art / handcrafted masterpiece'*—only **two NT uses**: God's cosmos (Rom 1:20) and redeemed believers (Eph 2:10).",
      culturalInsights: ["Also notice gender grammar in v. 8: *touto* (**'THIS'**, neuter.) cannot modify feminine *charis* or feminine *pistis* alone—it encompasses the **ENTIRE package of salvation** as *God's free gift.*"],
    },
    contextChips: [
      { label: "Poiēma = Masterpiece / Poem", kind: "word", detail: "Root of English 'poem'—we are God's artistic craftsmanship in Christ." },
      { label: "By Grace ≠ From Works", kind: "word", detail: "Good works are the **result** (v. 10), never the **entrance ticket** (v. 9)." },
    ],
    verseCommentary: [
      { ref: "Eph 2:10", note: "Note the closing verb *proētoimasen*—God **prepared good works in advance** like a custom-tailored path waiting for us to walk into." },
    ],
    featuredStrongs: ["G5485", "G4102", "G4161"],
    godCharacterRecap: {
      headline: "The Master Artist Saves Us Freely—Then Crafts Us Into Living Poetry",
      attributes: ["Grace-Giver", "Master-Artisan", "Purpose-Designing", "Generous"],
      summary: "We are never rescued *because* of our resume—yet the moment grace raises us up, God sets us dancing inside good works He lovingly drafted for us beforehand.",
    },
    quiz: [
      {
        prompt: "Which English literary word descends directly from Greek *poiēma* (G4161) in Eph 2:10?",
        options: ["Prologue", "Poem", "Parable", "Chronicle"],
        correctIndex: 1,
        explanation: "English 'poem' descends directly from Greek poiēma, denoting a handcrafted work of art or bespoke masterpiece shaped by God's design."
      },
      {
        prompt: "What exact relationship separates 'good works' in vv. 8–9 vs. v. 10?",
        options: ["Good works purchase salvation before grace completes it", "Believers are saved apart from works yet created for good works", "Good works apply to Israel while grace applies to Gentiles", "Good works are optional disciplines disconnected from new life"],
        correctIndex: 1,
        explanation: "Verses 8–10 reverse cause and effect: we are never saved by works, yet we are recreated in Christ for good works as grace's natural fruit."
      },
    ],
    reflectionPrompt: "How does thinking of yourself as God's *poiēma* ('poem') replace frantic striving with joyful craft?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-2tim-3-theopneustos",
    slug: "scholar-2-timothy-3-theopneustos",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 30,
    title: "Theopneustos: God-Breathed Textual Exegesis",
    subtitle: "2 Timothy 3:14–17—*hapax legomenon*, syntax & *exērtismenos*",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "2 Timothy 3:14–17", bookCode: "2TI", chapter: 3, startVerse: 14, endVerse: 17 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 66–67",
      author: "Paul",
      region: "Roman Mamertine Dungeon → Ephesus",
      setting: "Paul's final surviving charge before martyrdom—defining the nature, authority, and practical fruit of Scripture in a single **hapax legomenon** (word occurring once in the entire NT).",
      archaeologyNote: "**Theopneustos** (G2315) = *theos* ('God') + *pneō* ('breathe/blow out'). Notice **active out-breathing**—not 'inspired' in the romantic poet sense, rather **'spired/breathed OUT by God.'**",
      culturalInsights: ["Paired verb **exērtismenos** (v. 17, 'thoroughly equipped') described a **fully outfitted cargo vessel** loaded with every sail, rope, and ration needed for the voyage."],
    },
    contextChips: [
      { label: "Hapax: Theopneustos", kind: "word", detail: "Appears only once in the entire Greek Bible—emphasis on divine *origin*." },
      { label: "Outfitted Ship Image", kind: "culture", detail: "*Exērtismenos* = fully stocked, ready to sail into every good work." },
    ],
    verseCommentary: [
      { ref: "2Ti 3:16", note: "Note the Greek omits 'is'—reading either *'Every Scripture is God-breathed AND useful'* or *'God-breathed Scripture is also useful'*; either affirms full divine authority." },
    ],
    featuredStrongs: ["G2315", "G4102", "G1343"],
    godCharacterRecap: {
      headline: "God's Own Breath Outfits Ordinary Travelers for Every Good Work",
      attributes: ["Speaking", "Authoritative", "Sufficient", "Equipping"],
      summary: "The pages before your eyes aren't dead ancient artifacts. God literally breathed His life and wisdom out through human authors so His people sail fully equipped into love.",
    },
    quiz: [
      {
        prompt: "What does the compound *theopneustos* (G2315) literally convey more accurately than modern 'inspired'?",
        options: ["Humanly elevated by insight", "God-breathed out from Himself", "Angelic dictation in visions", "Historically curated by scribes"],
        correctIndex: 1,
        explanation: "Compound theopneustos literally means 'God-breathed' (breathed out by God), locating Scripture's origin and enduring authority in Him rather than human genius."
      },
      {
        prompt: "What real-world image informs *exērtismenos* ('thoroughly equipped') in v. 17?",
        options: ["A ship fully outfitted for voyage", "A scribe's desk stocked with ink", "A cistern sealed against drought", "A soldier resting beside his shield"],
        correctIndex: 0,
        explanation: "In Koine usage, exērtismenos could describe a fully rigged, provisioned ship—picturesquely showing Scripture completely equips believers for every good work."
      },
    ],
    reflectionPrompt: "Where do you want to rely more directly on God's *theopneustos* breath instead of secondary opinions?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-1john-4-hilasmos",
    slug: "scholar-1-john-4-hilasmos-love",
    track: "scholar",
    unit: "Unit 4: Deep Koine Greek Exegesis",
    order: 31,
    title: "Hilasmos & 'God IS Love' Exegesis",
    subtitle: "1 John 4:7–10—comparing *hilasmos* with Romans 3's *hilastērion*",
    xpReward: 275,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "1 John 4:7–10", bookCode: "1JN", chapter: 4, startVerse: 7, endVerse: 10 }],
    historicalContext: {
      era: "Johannine Letters & New Creation",
      date: "c. AD 85–95",
      author: "John the Apostle",
      region: "Ephesus",
      setting: "In Greco-Roman paganism, terrified humans brought sacrifices **to appease angry gods**. John flips the entire universe upside down: **GOD HIMSELF sent the sacrifice *because* He IS love.**",
      archaeologyNote: "Compare cognates: **hilastērion** (G2435, Rom 3:25 — *the place/mercy seat*) and **hilasmos** (G2434, 1 John 2:2; 4:10 — *the atoning sacrifice itself.*).",
      culturalInsights: ["Grammar guard in v. 8: *Ho Theos agapē estin* (**'God IS love'**) has the definite article on **God** only—meaning reversible *'Love is God'* is **grammatically wrong.** God defines love; love never defines God."],
    },
    contextChips: [
      { label: "Hilasmos vs. Hilastērion", kind: "word", detail: "The atoning sacrifice (John) + the golden mercy seat (Paul) = Jesus." },
      { label: "Article Rule (v. 8)", kind: "word", detail: "Never flip into 'love is God'—the living God defines true *agapē*." },
    ],
    verseCommentary: [
      { ref: "1Jn 4:10", note: "Note the *order* of eternity: **not** that we loved God first, **BUT** that *He loved us* and sent His Son as our *hilasmos*." },
    ],
    featuredStrongs: ["G2434", "G26", "G5485"],
    godCharacterRecap: {
      headline: "God Didn't Start Loving Us Because of the Cross—He Sent the Cross Because He IS Love.",
      attributes: ["Essence-of-Love", "Initiator", "Atoning-Sacrifice", "Sender"],
      summary: "Every pagan myth got God backward. The true Creator didn't wait for appeasement—out of His eternal loving heart, He stepped forward and became the *hilasmos* Himself.",
    },
    quiz: [
      {
        prompt: "How does 1 John 4:10 shatter pagan assumptions about sacrifice?",
        options: ["It argues that animal offerings always appeased God automatically", "Instead of humans placating a reluctant deity, God Himself initiates the sacrifice", "It replaces love for God with strict observance of temple purity rituals", "It teaches that sacrifice was merely a civic tribute owed to local rulers"],
        correctIndex: 1,
        explanation: "In pagan religion, mortals bribed hesitant gods; in 1 John 4:10, God initiates out of love and sends His own Son as the hilasmos (atoning sacrifice)."
      },
      {
        prompt: "Why does Greek grammar forbid reversing 'God is love' (1 Jn 4:8) into 'love is God'?",
        options: ["Only ho Theos carries the definite article, keeping God as subject", "Greek forbids abstract nouns from standing before finite verbs", "Agapē appears in a rare plural form marking divine attributes", "The sentence omits a linking verb, leaving love as a direct object"],
        correctIndex: 0,
        explanation: "Because only 'God' (ho Theos) takes the article, 'God' remains the subject and 'love' the predicate—defining God's character rather than reducing God to an abstraction."
      },
    ],
    reflectionPrompt: "How does reading 'not that we loved God, but that He loved us first' lift pressure off your heart today?",
    unlocksFieldGuideIds: [],
  },
];
