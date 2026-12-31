import type { Lesson } from "./types";

/**
 * Scholar Track — Part 5 (Orders 82–101):
 * Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis
 */
export const SCHOLAR_PART_5: Lesson[] = [
  {
    id: "sch-psa-2-nashaq",
    slug: "scholar-psalm-2-nashaq-bar",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 82,
    title: "Naššəqû-Bar: Aramaic 'Son' Inside Psalm 2",
    subtitle: "Psalm 2:7–12—kissing the *Son* (*bar*) & the double *ʾašrê* bookend.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 2:7–12", bookCode: "PSA", chapter: 2, startVerse: 7, endVerse: 12 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem / Zion",
      setting: "In v. 7 God uses classic Hebrew **`בֵּן` (*bēn*)**—then in v. 12 David startlingly commands foreign Gentile kings using **Aramaic `בַּר` (*bar* — 'Son.')**: **`נַשְּׁקוּ־בַר` ('Kiss the *Son*.')**.",
      archaeologyNote: "Why switch to international **Aramaic *bar***? Because David is **addressing foreign nations.** Kissing a royal hand/feet was the classic **ancient Near Eastern vassal surrender ritual**—welcoming rebels back as honored friends.",
      culturalInsights: ["Paired with **Psalm 1:1**, **ʾašrê (H835, 'Blessed.')** welds Psalms 1–2 into one twin doorway: **meditating on *Tôrāh* + taking refuge in the *Son*.**"],
    },
    contextChips: [
      { label: "Aramaic 'Bar' for Nations", kind: "word", detail: "Echoes Prov 31:2 & Daniel 7:13—cross-border royal invitation." },
      { label: "Kiss = Surrender Homage", kind: "culture", detail: "Rebels aren't executed—they're welcomed into *refuge* (*ḥāsāh*, H4268)." },
    ],
    verseCommentary: [
      { ref: "Psa 2:12", note: "Note the **notable closing beatitude**: *'Blessed are all who **take refuge in HIM**.'*—same exact trust-verb reserved solely for *Yahweh*." },
    ],
    featuredStrongs: ["H5401", "H4268", "H835"],
    godCharacterRecap: {
      headline: "The Father Shares His Own Refuge Exclusively With the Enthroned Son",
      attributes: ["Enthroned", "Refuge-Offering", "Mercy-Before-Wrath", "Global-King"],
      summary: "Even after warning rebellious kings of judgment, God swings the door wide open with a kiss of peace: **trust the Son and call Him your Refuge.**",
    },
    quiz: [
      {
        prompt: "What subtle linguistic switch explains *bar* ('son') in Psalm 2:12 instead of Hebrew *bēn* (v. 7)?",
        options: ["A scribal slip confusing two similar consonants in copying", "Aramaic bar suits foreign kings, avoids clashing pēn", "A Greek loanword imported during the Second Temple era", "An archaic Hebrew dual noun referring to royal siblings"],
        correctIndex: 1,
        explanation: "Using Aramaic bar ('son') addresses international kings fittingly and avoids the awkward phonetic clash of bēn beside pēn ('lest')."
      },
      {
        prompt: "Why is inviting nations to 'take refuge in Him' (the Son) notable high Christology?",
        options: ["Earthly kings rarely offered legal asylum to fugitives", "In Psalms, refuge is offered to Yahweh alone", "Davidic monarchs lacked authority to pardon foreign rebels", "Only priests inside Zion could shelter accused criminals"],
        correctIndex: 1,
        explanation: "Everywhere else in the Psalter, taking refuge belongs exclusively to Yahweh—placing divine refuge directly in the Messiah-Son."
      },
    ],
    reflectionPrompt: "Do you respond to Jesus' sovereignty more like *resisting territory*—or running joyfully into *refuge*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-8-elohim",
    slug: "scholar-psalm-8-elohim-glory",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 83,
    title: "Mē-ʾĔlōhîm: Lower Than *God* or *Angels*?",
    subtitle: "Psalm 8:4–6—translating *ʾĕlōhîm* between MT, LXX & Hebrews 2:7.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 8:4–6", bookCode: "PSA", chapter: 8, startVerse: 4, endVerse: 6 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "Here is a **textbook example of why Hebrew + LXX + NT comparison excites scholars.** In v. 5, Hebrew reads **`מֵאֱלֹהִים` (*mē-ʾĕlōhîm*, H430 — 'lower than *God / heavenly beings*')**.",
      archaeologyNote: "Two centuries *before* Jesus, the **Greek Septuagint (LXX)** rendered *ʾĕlōhîm* conservatively as **`ἀγγέλους` ('angels')**—and **Hebrews 2:7 quotes the LXX directly** showing how Jesus temporarily stepped *lower than angels* in His Incarnation before **being crowned with *kāḇôḏ* (glory, H3519).**",
      culturalInsights: ["Paired verb **pāqad** (*'mindful of / care for'*) denotes **active visiting supervision**—never merely remembering a birthday card."],
    },
    contextChips: [
      { label: "MT ʾĔlōhîm ↔ LXX Angels", kind: "word", detail: "Honest textual transparency uniting Genesis 1:26 image with Hebrews 2:9." },
      { label: "Pāqad = Active Visiting", kind: "word", detail: "God stoops straight down to visit and elevate frail dust." },
    ],
    verseCommentary: [
      { ref: "Psa 8:5", note: "What *crown* wraps mortal heads? **`כָּבוֹד וְהָדָר`** (*kāḇôḏ wǝ-hāḏār* — **glory and royal splendor**), exact royal terms used of God Himself in Ps 21:5." },
    ],
    featuredStrongs: ["H430", "H3519", "H3068"],
    godCharacterRecap: {
      headline: "The Eternal Son Stepped 'A Little Lower' Just to Lift Fragile Humans Back to Glory",
      attributes: ["Majestic", "Visiting-Grace", "Crowning", "Humble-Savior"],
      summary: "Even before telescopes discovered 2 trillion galaxies, David marveled that *God actively visits us*—and Hebrews proves Jesus literally wore our dust to restore our crown.",
    },
    quiz: [
      {
        prompt: "Why do some English Bibles read 'angels' in Psalm 8:5 while others read 'God / heavenly beings'?",
        options: ["Two rival psalm editions differed over human origins", "Hebrew has ʾĕlōhîm while the Greek LXX rendered angelous", "Latin copyists misread a marginal gloss from Job 38", "Modern translations substitute angels for stylistic rhythm"],
        correctIndex: 1,
        explanation: "Hebrew ʾĕlōhîm can mean 'God' or 'heavenly beings'; the ancient Greek LXX translated it angelous, which Hebrews 2:7 later quotes."
      },
      {
        prompt: "What richer action sits inside Hebrew *pāqad* ('care for' / 'mindful of', v. 4)?",
        options: ["Briefly glancing downward from a distant throne", "Active, caring personal visitation and attention", "Recording human deeds inside a courtroom ledger", "Testing fragile mortals through sudden discipline"],
        correctIndex: 1,
        explanation: "Hebrew pāqad goes far beyond passive noticing—it conveys God personally coming down to visit, attend, and steward."
      },
    ],
    reflectionPrompt: "How does knowing *ʾĕlōhîm* placed humanity right beside royal glory recalibrate your view of every person you meet?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-16-chasid",
    slug: "scholar-psalm-16-chasid-shachat",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 84,
    title: "Ḥāsîḏ & Šaḥaṯ: 'The Pit / Decay' in Psalm 16",
    subtitle: "Psalm 16:8–11—Qere/Ketiv spelling & why LXX reads *diaphthora* ('decay.')",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 16:8–11", bookCode: "PSA", chapter: 16, startVerse: 8, endVerse: 11 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "Dive right inside **Jewish Masoretic textual treasures.** In v. 10, the printed *Ketiv* reads **plural `חֲסִידֶיךָ`** while the traditional spoken *Qere* (and **almost all manuscripts + Acts 2:27.**) reads **SINGULAR `חֲסִידְךָ` (*ḥăsîḏǝḵā*, H2623 — 'Your *Faithful / Holy One*').**",
      archaeologyNote: "And watch **`שָׁחַת` (*šaḥaṯ*, H7845 — 'the Pit')**: linked to root *šāḥat* ('corrupt/decay'), explaining why the LXX translated **`διαφθοράν` ('decay/corruption')**—fueling Peter's blazing Pentecost logic (Acts 2:27).",
      culturalInsights: ["And read **`נֶצַח` (*nēṣaḥ*, H5331 — 'forever / eternal victory.')** in v. 11: **unbroken everlasting pleasures.**"],
    },
    contextChips: [
      { label: "Singular 'Holy One' (Qere)", kind: "word", detail: "Qere + Dead Sea Scroll + LXX + Acts 2 all lock onto *one* Faithful Messiah." },
      { label: "Šaḥaṯ = Pit ↔ Decay", kind: "word", detail: "Links tomb preservation straight to Jesus' third-day empty grave." },
    ],
    verseCommentary: [
      { ref: "Psa 16:8", note: "Note **Acts 2:25** reads *'I saw the Lord always before me'*—**Jesus' own joyful courage walking straight through Gethsemane.**" },
    ],
    featuredStrongs: ["H2623", "H7845", "H5331"],
    godCharacterRecap: {
      headline: "God Refused to Let His Faithful One Decay—Opening Eternity's Path of Life.",
      attributes: ["Unabandoning", "Resurrection-Power", "Path-of-Life", "Eternal-Joy"],
      summary: "Because death couldn't hold the true *Ḥāsîḏ* inside *šaḥaṯ*, every trusting soul follows straight along His exact **path of life** into unquenchable pleasures forever.",
    },
    quiz: [
      {
        prompt: "What textual agreement supports singular *ḥăsîḏǝḵā* ('Your Holy/Faithful One') in Psalm 16:10?",
        options: ["Only late medieval Latin codices and private commentaries", "The Masoretic Qere, Greek Septuagint, and Acts 2:27", "Exclusively Aramaic Targums written after the temple fell", "Unpointed scrolls lacking parallel ancient translations"],
        correctIndex: 1,
        explanation: "Singular ḥăsîḏǝḵā ('Your Faithful/Holy One') enjoys strong agreement across the Masoretic Qere, LXX, and Peter's Pentecost sermon."
      },
      {
        prompt: "Which twin meaning links Hebrew *šaḥaṯ* ('the Pit', H7845) to the LXX's *diaphthora* ('decay')?",
        options: ["An echo between dry cisterns and stone fortress walls", "Semantic overlap between grave-pit and bodily decay", "A pun pairing sea trenches with sunken merchant ships", "An idiom linking deep grain silos with winter famine"],
        correctIndex: 1,
        explanation: "Hebrew šaḥaṯ ('the Pit') overlaps with decay/corruption, explaining the LXX's diaphthora and Peter's argument beside David's tomb."
      },
    ],
    reflectionPrompt: "How does knowing Jesus literally prayed *'You will make known to me the path of life'* turn fear of death into hope?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-22-kaari",
    slug: "scholar-psalm-22-kaari-hands",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 85,
    title: "Kāʾărî vs. Kārû: Hands & Feet in Psalm 22:16",
    subtitle: "How **one tiny Hebrew vowel stroke (`י` vs. `ו`)** lights up Dead Sea Scroll 5/6ḤevPs.",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Psalm 22:16–18", bookCode: "PSA", chapter: 22, startVerse: 16, endVerse: 18 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC (DSS **5/6ḤevPs** c. AD 50–100!)",
      author: "David",
      region: "Jerusalem / Nahal Hever Cave",
      setting: "Dive straight into **elite textual criticism.** In late medieval Masoretic Bibles, Psalm 22:16 prints **`כָּאֲרִי` (*kāʾărî*, H738 — literally `'like a lion'`.)**—leaving an incomplete sentence: *'like a lion my hands and feet.'*",
      archaeologyNote: "**striking archaeological confirmation.** Two centuries *before* Jesus, **the Greek LXX** translated **`ὤρυξαν` ('they PIERCED/DUG.', H3738 — *kārû*)**. AND in **Nahal Hever (Dead Sea Scroll `5/6ḤevPs`)**, scholars found **clear `כארו` (`kārû` / `kāʾărû` — *'they pierced.'*)** with a long final *waw* (`ו`), not tiny *yod* (`י`).",
      culturalInsights: ["Just **one tiny vertical millimeter of ink** separates Hebrew *yod* (`י`) from *waw* (`ו`)—and **LXX + Nahal Hever + Syriac + Vulgate** preserve the seamless piercing reading centuries before Calvary."],
    },
    contextChips: [
      { label: "י (yod) vs. ו (waw)", kind: "archaeology", detail: "Tiny scribe stroke difference illuminated by Dead Sea Nahal Hever scroll." },
      { label: "Kārû = Dig / Pierce (H3738)", kind: "word", detail: "Matches Greek *ōryxan*—written ~1,000 years before Roman crucifixion." },
    ],
    verseCommentary: [
      { ref: "Psa 22:18", note: "Note the **two distinct garments** fulfilled precisely in **John 19:23–24**: dividing outer robes *AND* **casting lots for one seamless tunic.**" },
    ],
    featuredStrongs: ["H738", "H3738", "H3068"],
    godCharacterRecap: {
      headline: "Not Even One Millimeter of Ink Can Hide the Pierced Hands of the Righteous King",
      attributes: ["Prophetic-Precision", "Pierced-Savior", "Vindicated", "Scripture-Preserving"],
      summary: "Textual criticism doesn't shrink faith—it deepens awe. Dead Sea fragments and ancient Greek witnesses snap Psalm 22:16 cleanly onto Calvary's pierced hands and feet.",
    },
    quiz: [
      {
        prompt: "Which two nearly identical Hebrew letters explain the famous reading difference in Psalm 22:16?",
        options: ["Broad aleph compared with a sharp three-pronged shin", "Short yod 'like a lion' vs. longer waw 'pierced'", "Square-cornered bet compared with curved-edge dalet", "Closed final mem compared with straight-stemmed nun"],
        correctIndex: 1,
        explanation: "A single stroke length separates yod (י, kāʾărî 'like a lion') from waw (ו, kārû 'they pierced')—classic scribal confusion resolved by ancient witnesses."
      },
      {
        prompt: "Which ancient witnesses *agree* with 'they pierced my hands and feet'?",
        options: ["Solely late Renaissance translations printed after AD 1500", "Greek LXX, Dead Sea scroll 5/6ḤevPs, Syriac, and Vulgate", "Exclusively private letters quoted by medieval commentators", "Arabic paraphrases detached from older Hebrew manuscripts"],
        correctIndex: 1,
        explanation: "Independent ancient witnesses—including the pre-Christian LXX and Dead Sea fragment 5/6ḤevPs—converge behind 'they pierced.'"
      },
    ],
    reflectionPrompt: "How does seeing real manuscript tools work calmly build *greater* trust in Scripture?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-46-selah",
    slug: "scholar-psalm-46-harpu-selah",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 86,
    title: "Harpû & Selāh: Musical Pauses Amid Chaos",
    subtitle: "Psalm 46:1–11—the Hiphil imperative *'DROP IT.'* & *3× Selah* breathers.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Psalm 46:1–11", bookCode: "PSA", chapter: 46, startVerse: 1, endVerse: 11 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 701 BC",
      author: "Sons of Korah",
      region: "Jerusalem",
      setting: "Psalm 46 places **`סֶלָה` (*selāh*, H5542 — 71× in Psalms.)** at the **end of every single stanza** (vv. 3, 7, 11)—inviting terrified listeners to **STOP, breathe, and let roaring strings quiet panic.**",
      archaeologyNote: "Watch **Hebrew `הַרְפּוּ` (*harpû*, Hiphil plural imperative of *rāpāh*)** in v. 10: literally **'Drop your hands. Go limp. Release your grip.'**—**not** 'stay awkwardly silent in yoga,' rather **'stop trying to fight God's war yourself.'**",
      culturalInsights: ["Paired title **Māḥăseh** (H4268, *'refuge'*) frames the psalm alongside **'the God of Jacob is our fortress.'**—remembering God faithfully guarded even *limping schemer Jacob.*"],
    },
    contextChips: [
      { label: "Selāh × 3 Stanza Breaks", kind: "word", detail: "LXX translates *diapsalma*—musical interlude pausing to let truth soak deep." },
      { label: "Harpû = Release Grip", kind: "word", detail: "Stop white-knuckling control and breathe—*He* will be exalted." },
    ],
    verseCommentary: [
      { ref: "Psa 46:7, 11", note: "Note **one line dropped from v. 3**—only **vv. 7 & 11** echo the great refrain, building unstoppable certainty: **'The LORD Almighty *IS* with us.'**" },
    ],
    featuredStrongs: ["H5542", "H4268", "H430"],
    godCharacterRecap: {
      headline: "Pause *Selāh* Inside the Earthquake—Release Control Because God Is With Us.",
      attributes: ["Refuge", "With-Us", "Spear-Snapping", "God-of-Jacob"],
      summary: "We think stillness requires calm weather. Psalm 46 drops *selāh* straight between falling mountains—inviting exhausted fists to open and whisper, **'He is God.'**",
    },
    quiz: [
      {
        prompt: "What forceful physical meaning sits inside *harpû* ('Be still.' in Psalm 46:10)?",
        options: ["Whisper softly while entering the inner sanctuary", "Drop your hands and cease anxious striving", "Retreat steadily downhill behind fortified gates", "Grip your shield tightly until the trumpet sounds"],
        correctIndex: 1,
        explanation: "Hebrew harpû ('Be still') literally commands 'let drop / release your hands'—surrendering white-knuckled control invites real peace."
      },
      {
        prompt: "How does the ancient Greek Septuagint translate the mysterious Hebrew term *selāh* (H5542)?",
        options: ["Chant loudly with cymbals", "Diapsalma, musical pause", "Answer in choral unison", "Repeat the opening stanza"],
        correctIndex: 1,
        explanation: "The Greek Septuagint translates selāh as diapsalma—a musical pause or interlude inviting listeners to stop and absorb truth."
      },
    ],
    reflectionPrompt: "Read Psalm 46 pausing **five full silent seconds** at every *Selāh*—what anxious muscle unclenches?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-90-maon",
    slug: "scholar-psalm-90-maon-olam",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 87,
    title: "Māʿôn & ʿÔlām: Moses' Tent-Dwelling Theology",
    subtitle: "Psalm 90:1–4 & 12–17—merism of eternity (*mē-ʿōlām ʿaḏ-ʿōlām*.)",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [
      { label: "Psalm 90:1–4", bookCode: "PSA", chapter: 90, startVerse: 1, endVerse: 4 },
      { label: "Psalm 90:12–17", bookCode: "PSA", chapter: 90, startVerse: 12, endVerse: 17 },
    ],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445–1406 BC",
      author: "Moses",
      region: "Sinai Wilderness",
      setting: "For forty nomadic years, Israel had **no permanent postal address**—only woven goat-hair tents. Moses lifts his eyes declaring **God Himself is our `מָעוֹן` (*māʿôn*, H4583 — 'permanent dwelling/den/home.')**",
      archaeologyNote: "Watch **Hebrew's ultimate eternity merism in v. 2**: **`מֵעוֹלָם עַד־עוֹלָם אַתָּה אֵל`** — **'From *vanishing-past* (`ʿōlām`) to *vanishing-future* (`ʿōlām`), YOU are God.'** (Zero beginning, zero ending.)",
      culturalInsights: ["And read **v. 17's poetic wordplay**: **`וִיהִי נֹעַם אֲדֹנָי עָלֵינוּ`** (**'May the *beauty/favor* (*nōʿam*) of the Lord rest on us.'**)—and **'establish the work of our hands' repeated × 2**."],
    },
    contextChips: [
      { label: "Māʿôn = Home for Nomads", kind: "word", detail: "Used both for God's sanctuary AND a mountain lion's unshakeable safe lair." },
      { label: "Merism: ʿÔlām → ʿÔlām", kind: "word", detail: "Time's twin horizons meet effortlessly inside the Eternal Creator." },
    ],
    verseCommentary: [
      { ref: "Psa 90:12", note: "Note the goal of *numbering fleeting days*: **'that we may *bring/gain a heart of wisdom*.'** (never gloomy obsession with clocks.)." },
    ],
    featuredStrongs: ["H4583", "H5769", "H2617"],
    godCharacterRecap: {
      headline: "Even When Earthly Addresses Shift, the Eternal God Remains Our Unchanging Home",
      attributes: ["Dwelling-Place", "From-Everlasting", "Ḥesed-Satisfying", "Beauty-Establishing"],
      summary: "We pack cardboard boxes moving town to town; Moses teaches **every believer carries a permanent address: *in the Lord, generation to generation.***",
    },
    quiz: [
      {
        prompt: "What profound irony powers Moses calling God our *māʿôn* ('dwelling place', H4583)?",
        options: ["Moses composed it while reigning in an Egyptian palace", "Homeless tent-dwellers found lasting home in God Himself", "The noun originally described a sturdy harbor breakwater", "Israel had already built stone homes throughout Shiloh"],
        correctIndex: 1,
        explanation: "Calling God Israel's māʿôn ('dwelling place') carries poignant irony from wandering tents—preparing 2 Peter 3:8's quote of v. 4."
      },
      {
        prompt: "What Hebrew poetic device forms 'from everlasting to everlasting' (v. 2)?",
        options: ["Merism uniting opposite horizons", "Acrostic following Hebrew letters", "Chiasm inverting parallel clauses", "Hyperbole stressing mortal sorrow"],
        correctIndex: 0,
        explanation: "'From everlasting to everlasting' uses merism—joining opposite extremes to express unbounded eternity outside mortal time."
      },
    ],
    reflectionPrompt: "How does knowing *God Himself is your permanent home* ease anxiety about changing seasons or moves?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-103-yetser",
    slug: "scholar-psalm-103-racham-goel",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 88,
    title: "Raḥămîm & Yēṣer: Remembering We Are Dust",
    subtitle: "Psalm 103:8–14—womb-deep pity + the *potter's frame* (*yēṣer*, H3336).",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 103:8–14", bookCode: "PSA", chapter: 103, startVerse: 8, endVerse: 14 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "In v. 14, David borrows **the exact potter-forming root of Genesis 2:7 (`יֵצֶר`, *yēṣer*, H3336 — 'our formed frame.')** + **`עָפָר` (*ʿāpār*, H6083 — 'dust.')**.",
      archaeologyNote: "Watch **two striking spatial measurements**: **(1)** *Height* of **heavens above earth** = measure of His *ḥesed* (v. 11 — **infinite vertical.**); **(2)** *Distance* of **east from west** = removal of sin (v. 12 — **infinite horizontal.**)—forming the **exact shape of a CROSS.**",
      culturalInsights: ["Paired verb **`רָחַם` (*rāḥam*, H7356)** grows straight out of **`reḥem` ('womb')**—uniting **fatherly tenderness with motherly instinct.**"],
    },
    contextChips: [
      { label: "Yēṣer = Gen 2:7 Potter Frame", kind: "word", detail: "The Potter *knows* clay cracks easily—zero shock when we stumble." },
      { label: "Cross-Shaped Mercy Math", kind: "word", detail: "Heaven-to-earth *vertical* + east-to-west *horizontal* = unmeasured grace." },
    ],
    verseCommentary: [
      { ref: "Psa 103:10", note: "Note the **double negative relief**: God *does not* treat us as sins deserve, and *does not* repay per iniquities—pure grace." },
    ],
    featuredStrongs: ["H7356", "H3336", "H6083"],
    godCharacterRecap: {
      headline: "The Potter Never Mocks Weak Clay—He Knows Our Frame and Multiplies Compassion.",
      attributes: ["Womb-Compassionate", "Potter-Understanding", "Unmeasured-Mercy", "Sin-Removing"],
      summary: "If you beat yourself up for being tired, finite, or fragile, stop and read **Psalm 103:14**: **God never forgot you're made of dust—and He loves you anyway.**",
    },
    quiz: [
      {
        prompt: "Which Genesis 2:7 creation link explains Hebrew *yēṣer* ('frame/form', H3336) in Psalm 103:14?",
        options: ["A shipwright sealing wooden planks with desert pitch", "The potter-root yāṣar shaping our fragile human clay", "A stonemason polishing pillars inside the courtyard", "A weaver threading colored yarn across a wooden loom"],
        correctIndex: 1,
        explanation: "Psalm 103:14's yēṣer recalls Genesis 2:7's potter verb yāṣar—God formed our fragile frame and never expects clay to act like titanium."
      },
      {
        prompt: "What anatomical root gives *raḥămîm* ('compassion', H7356) its deep warmth?",
        options: ["Strong hands", "Womb, reḥem", "Bowed knees", "Broad shoulders"],
        correctIndex: 1,
        explanation: "Hebrew raḥămîm ('compassion') grows from reḥem ('womb'), blending fierce nurturing devotion with tender fatherly pity."
      },
    ],
    reflectionPrompt: "Where are you judging yourself *harsher* than the Potter who remembers you're fragile dust?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-110-neum",
    slug: "scholar-psalm-110-adon-melchizedek",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 89,
    title: "Nǝʾum YHWH lǝ-ʾĂḏōnî: Syntax of Psalm 110",
    subtitle: "Psalm 110:1–4—prophetic oracle formula & God's irrevocable priestly oath.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 110:1–4", bookCode: "PSA", chapter: 110, startVerse: 1, endVerse: 4 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "Opening **prophetic oracle marker `נְאֻם יְהוָה` (*nǝʾum YHWH*, H5002 — 'declaration of the LORD.')** occurs **almost exclusively inside major prophets**—signaling David receives **direct heavenly throne-room eavesdropping.**",
      archaeologyNote: "Watch the **unpointed consonantal Hebrew text**: **`לַאדֹנִי`** (*la-ʾăḏōnî* = 'to my *Lord*', sovereign superior)—not *ʾăḏōnāy* exclusively, yet placed **at Yahweh's right hand (`lîmînî`)**, the position of shared royal equality.",
      culturalInsights: ["And read **v. 4's double lock**: **`נִשְׁבַּע יְהוָה וְלֹא יִנָּחֵם`** — **'The LORD has sworn *and will not change His mind.* You are a priest (`kōhēn`, H3548.) forever.'**—cemented forever in **Hebrews 7:21.**"],
    },
    contextChips: [
      { label: "Nǝʾum YHWH Formula", kind: "word", detail: "Direct divine decree heard by David inside heaven's throne council." },
      { label: "Irrevocable Oath (v. 4)", kind: "word", detail: "Zero expiration date—uniting throne + altar permanently in Jesus." },
    ],
    verseCommentary: [
      { ref: "Psa 110:1", note: "Note **two-stage victory**: *first* **seated** (*already reigning.*), *then* enemies progressively laid beneath His feet (**1 Cor 15:25.**)." },
    ],
    featuredStrongs: ["H5002", "H3548", "H5769"],
    godCharacterRecap: {
      headline: "God Swore One Unbreakable Oath: Our King Serves Forever as Our Priest.",
      attributes: ["Oath-Swearing", "Never-Relenting", "Right-Hand-Ruler", "Eternal-Priest"],
      summary: "No earthly priest survived past death, and no king legally stepped onto the altar. God locked *both* offices permanently inside **Jesus**, seated right now at the Father's side.",
    },
    quiz: [
      {
        prompt: "What prophetic authority marker opens Psalm 110:1 (*nǝʾum YHWH*, H5002)?",
        options: ["A liturgical tempo marking sung by temple harpists", "Solemn oracle-formula marking direct divine speech", "An ancient royal seal stamped onto copper treaties", "A geographic phrase locating David's hilltop camp"],
        correctIndex: 1,
        explanation: "Nǝʾum YHWH ('oracle/declaration of the LORD') is a high prophetic authority formula—David overhears the Father enthroning the Son."
      },
      {
        prompt: "Why does Hebrews 7:20–21 celebrate Psalm 110:4 as superior to Aaron's priesthood?",
        options: ["It waived priestly vestments during festival service", "God sealed this priesthood with an irrevocable oath", "It required far smaller animal sacrifices annually", "It relocated the altar permanently outside Jerusalem"],
        correctIndex: 1,
        explanation: "Hebrews 7:20–21 stresses that unlike Aaron's line, Melchizedek's order was confirmed by God's sworn oath—Jesus never dies or retires."
      },
    ],
    reflectionPrompt: "How does knowing **Psalm 110:1** is quoted 25+ times in the NT reshape how you see Jesus *reigning right now*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-119-eight",
    slug: "scholar-psalm-119-acrostic-eight",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 90,
    title: "The Eight Torah Synonyms & Aleph-Beth Craft",
    subtitle: "Psalm 119:1–16—alphabetical artistry + hiding *ʾimrāh* inside the heart.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 119:1–16", bookCode: "PSA", chapter: 119, startVerse: 1, endVerse: 16 }],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 500–450 BC",
      author: "Anonymous Sage",
      region: "Judea",
      setting: "Talk about **master-level Hebrew poetry.** Across **176 verses**, virtually **every single verse** weaves **one of *eight* Torah synonyms**: *tôrāh* (instruction), *dāḇār* (word), *mišpāṭ* (judgment), *ʿēḏûṯ* (testimony), *miṣwāh* (command), *ḥōq* (statute), *piqqûḏ* (precept), *ʾimrāh* (promise/word).",
      archaeologyNote: "Watch **two sparkling opening *ʾašrê* ('blessed.', H835)** bookend vv. 1–2—echoing Psalm 1:1. Notice **v. 11**'s famous memorizing verb **`צָפַנְתִּי` (*ṣāpantî* — 'treasured / tucked safely away.')**: storing Scripture like gold coins inside a heart-vault.",
      culturalInsights: ["And read **v. 16**: **`אֶשְׁתַּעֲשָׁע`** (*ʾeštaʿăšaʿ* — **'I will *delight* myself'**—same exuberant root for **children laughing joyfully playing.**)"],
    },
    contextChips: [
      { label: "8 Synonyms × 22 Letters", kind: "word", detail: "176 verses showcasing Scripture's richness from every angle." },
      { label: "Ṣāpan = Treasure-Vault", kind: "word", detail: "Not robotic rote drills—storing priceless promises safely inside." },
    ],
    verseCommentary: [
      { ref: "Psa 119:11", note: "Note the **protective fruit**: treasuring *God's own word* inside the *lēḇ* quietly disarms temptation *before* it hits." },
    ],
    featuredStrongs: ["H835", "H8451", "H1697"],
    godCharacterRecap: {
      headline: "God's Word Isn't Dry Legal Paper—It's a Treasure Chest Sparking Childlike Delight.",
      attributes: ["Instruction-Giver", "Trustworthy-Word", "Heart-Protecting", "Delight-Inspiring"],
      summary: "Nobody spends hours crafting a 176-line alphabetic love poem for a tax code. Meeting the Author turns every page from duty into **playing joyfully with treasure.**",
    },
    quiz: [
      {
        prompt: "What poetic meaning enriches *ṣāpantî* ('I have hidden/treasured', v. 11) beyond merely concealing?",
        options: ["Concealing forbidden scrolls from occupying armies", "Storing precious valuables inside an inner chest", "Setting aside older laws after entering the land", "Locking temple doors once evening prayers conclude"],
        correctIndex: 1,
        explanation: "Hebrew ṣāpantî ('hidden/treasured') pictures banking priceless wealth inside your heart—ready right when temptation strikes."
      },
      {
        prompt: "What joyful picture hides inside the Hitpael verb 'delight in' (*ʾeštaʿăšaʿ*, v. 16)?",
        options: ["Solemn sighing beneath heavy obligation", "Childlike, exuberant delight and enjoyment", "Grim endurance through exhausting trials", "Quiet withdrawal from everyday community"],
        correctIndex: 1,
        explanation: "Hitpael ʾeštaʿăšaʿ glows with playful, wholehearted delight—Psalm 119 celebrates loving the Word rather than enduring it grudgingly."
      },
    ],
    reflectionPrompt: "Pick **one** single short promise to *ṣāpan* (treasure) inside your heart-vault for this entire week.",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-139-pala",
    slug: "scholar-psalm-139-raqam-pala",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 91,
    title: "Niplēʾṯî & Rāqam: 'Fearfully & Wonderfully Made'",
    subtitle: "Psalm 139:13–18—*pālāʾ* wonder root + *gōlem* (unformed embryonic form.)",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Psalm 139:13–18", bookCode: "PSA", chapter: 139, startVerse: 13, endVerse: 18 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "Dive right inside **three rare Hebrew gems** forming one of Scripture's most beloved hymns of human worth.",
      archaeologyNote: "**(1) `נִפְלֵיתִי` (*pālāʾ*, H6381 — 'wonderfully made')**: the **exact miracle root** describing the Red Sea parting and **Judges 13's *Peliʾî*.** **(2) `רֻקַּמְתִּי` (*rāqam*, H7551 — 'intricately woven')**: royal multicolored **embroidery**. **(3) `גָּלְמִי` (*gōlem*, v. 16 — *hapax legomenon.*)**: **unformed embryo / rolled-up scroll.**",
      culturalInsights: ["And read **v. 17–18**: God's **thoughts toward you outnumber *every grain of sand*.**—waking up morning after morning, **'I am STILL with You.'**"],
    },
    contextChips: [
      { label: "Pālāʾ = Miracle Root", kind: "word", detail: "Your very personhood shares the word used for God's grandest wonders." },
      { label: "Gōlem = Rolled Scroll", kind: "word", detail: "Only OT occurrence—God sees beauty even before one day finishes unfolding." },
    ],
    verseCommentary: [
      { ref: "Psa 139:13", note: "Note **`קָנִיתָ` (*qānâ*)** + **`סָכַךְ` (*sākak*, 'knitted')**: God didn't outsource human bodies—His own hands wove them directly." },
    ],
    featuredStrongs: ["H6381", "H7551", "H5315"],
    godCharacterRecap: {
      headline: "You Are Not an Assembly-Line Accident—You Are Miraculous Royal Embroidery.",
      attributes: ["Miracle-Maker", "Master-Embroiderer", "Sand-Count-Thoughts", "Ever-With-You"],
      summary: "If self-loathing whispers you're flawed scrap, trace the Hebrew verbs of vv. 14–16: *pālāʾ* (wonder.), *rāqam* (tapestry.), and **countless thoughts of affection outlasting the beach.**",
    },
    quiz: [
      {
        prompt: "What astonishing Hebrew root links 'wonderfully made' (Ps 139:14) to the Angel's name in Judges 13:18?",
        options: ["pālāʾ", "šîr", "mālak", "bārāʾ"],
        correctIndex: 0,
        explanation: "Pālāʾ ('marvelous/miraculous beyond comprehension') links Psalm 139:14 directly to the Angel's wondrous name in Judges 13:18."
      },
      {
        prompt: "Where else in Scripture does *rāqam* (H7551, 'intricately woven') appear?",
        options: ["Forging hammered brass trumpets for assembly calls", "Embroidering the ornate curtains of the Tabernacle", "Casting bronze anchors for ships sailing from Tarshish", "Stamping silver shekels weighed in temple treasuries"],
        correctIndex: 1,
        explanation: "Hebrew rāqam ('intricately woven') describes the embroidered sanctuary curtains—human life is crafted like sacred temple art."
      },
    ],
    reflectionPrompt: "How does trading self-criticism for *'I praise You because Your works are marvelous.'* heal gratitude today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-pro-8-amon",
    slug: "scholar-proverbs-8-amon-craftsman",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 92,
    title: "Qānāh & ʾĀmôn: Wisdom's Playful Role in Creation",
    subtitle: "Proverbs 8:22–31—*master craftsman* vs. *delighting child* at creation's dawn.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Proverbs 8:22–31", bookCode: "PRO", chapter: 8, startVerse: 22, endVerse: 31 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 950 BC",
      author: "Solomon",
      region: "Cosmic Creation Stage",
      setting: "In the 4th century, **Proverbs 8:22** sparked the famous Arian debate. **Check Hebrew `קָנָה` (*qānāh*, H7069.)** carefully: it means **'possessed / acquired / brought forth'**, *not* *bārāʾ* ('created out of nothing').",
      archaeologyNote: "And watch **`אָמוֹן` (*ʾāmôn*, H525, v. 30)**: scholars trace two sparkling nuances—**(1) master craftsman / architect** (Akkadian *ummânu*.) AND **(2) cherished nursling/child** laughing beside the Father's workbench.",
      culturalInsights: ["Read **v. 30–31**—pure heaven-lit joy: **'filled with *delight* day after day, *rejoicing* always in His presence, and *delighting in humanity*.'**—shattering grim pagan myths of bored gods."],
    },
    contextChips: [
      { label: "Qānāh ≠ Bārāʾ", kind: "word", detail: "Crucial Nicene distinction: poetic personified Wisdom, not Jesus 'created.'" },
      { label: "ʾĀmôn = Master Artisan", kind: "archaeology", detail: "Akkadian *ummânu*—wisdom joyfully co-designing cosmos with God." },
    ],
    verseCommentary: [
      { ref: "Pro 8:31", note: "Wait: what is Wisdom's **favorite** spot in the whole galaxy? Not black holes or gold stars—**'rejoicing in His whole world and delighting in *mankind*.'**" },
    ],
    featuredStrongs: ["H7069", "H525", "H2451"],
    godCharacterRecap: {
      headline: "Creation Wasn't Grimm Duty—God Sculpted Every Atom Laughing With Delight.",
      attributes: ["Joyful-Architect", "Master-Craftsman", "Delighting-In-Us", "All-Wise"],
      summary: "Even before one river flowed, Wisdom danced straight beside God's blueprint—because God *genuinely loves* the world and delights deeply in human children.",
    },
    quiz: [
      {
        prompt: "What vital Hebrew distinction prevents misreading Proverbs 8:22 as claiming Christ is a created being?",
        options: ["It uses an Aramaic verb that disappeared after Solomon's reign", "Poetic Wisdom using qānāh 'possessed,' not bārāʾ", "The clause omits a subject, leaving creation's timeline uncertain", "Greek translators substituted logos exclusively in Proverbs 8:22"],
        correctIndex: 1,
        explanation: "Both genre (poetic personification of Wisdom) and lexicon (qānāh means 'possessed/acquired,' not bārāʾ 'created') safeguard Trinitarian orthodoxy."
      },
      {
        prompt: "What Akkadian loanword illuminates *ʾāmôn* ('craftsman', H525) in Proverbs 8:30?",
        options: ["Ziggurat", "Ummânu, master artisan", "Shekel", "Sukkal, court envoy"],
        correctIndex: 1,
        explanation: "Akkadian ummânu ('master craftsman/architect') illuminates ʾāmôn in Proverbs 8:30—Wisdom rejoices like an artist framing creation."
      },
    ],
    reflectionPrompt: "How does picturing God *delighting joyfully in humanity* (v. 31) shift the tone of your morning prayers?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-pro-31-chayil",
    slug: "scholar-proverbs-31-eshet-chayil",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 93,
    title: "ʾĒšeṯ Ḥayil: Acrostic Valor & *Yirʾaṯ YHWH*",
    subtitle: "Proverbs 31:10–12 & 28–31—*military valor* crowning the whole book of Proverbs.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [
      { label: "Proverbs 31:10–12", bookCode: "PRO", chapter: 31, startVerse: 10, endVerse: 12 },
      { label: "Proverbs 31:28–31", bookCode: "PRO", chapter: 31, startVerse: 28, endVerse: 31 },
    ],
    historicalContext: {
      era: "Monarchy / Wisdom Compilation",
      date: "c. 950–700 BC",
      author: "King Lemuel's Mother",
      region: "Israelite Home & Market",
      setting: "In ancient Hebrew poetry, **acrostic `א → ת` (Aleph to Tav)** signals **total completeness**. Even cooler: Jewish tradition holds families recite Proverbs 31 Friday evening at Sabbath dinner cheering **'*Eshet Chayil.*'**",
      archaeologyNote: "Watch **the brilliant canon stitch**: Proverbs **1:7** opens on **`יִרְאַת יְהוָה` (*yirʾaṯ YHWH*, H3374)**—and **Proverbs 31:30** closes the *entire 31-chapter book* on the **exact SAME PHRASE: 'a woman who *fears the LORD* is to be praised.'**",
      culturalInsights: ["And watch **Ruth 3:11**: **foreign Moabite widow Ruth** is the **only real woman in the Bible explicitly called *ʾēšeṯ ḥayil***—linking straight after Proverbs in Hebrew Bible order."],
    },
    contextChips: [
      { label: "1:7 ↔ 31:30 Bookends", kind: "word", detail: "The *fear of the LORD* literally wraps all 31 chapters front to back." },
      { label: "Ḥayil = Warrior Courage", kind: "word", detail: "Applied to mighty warriors—and Ruth + Proverbs 31. Never timid passivity." },
    ],
    verseCommentary: [
      { ref: "Pro 31:30", note: "Note **heḇel** ('fleeting vapor', *Ecclesiastes.*): *'Charm is deceitful and beauty is **heḇel** (brief mist.)—only fearing the LORD lasts.'*" },
    ],
    featuredStrongs: ["H2451", "H3374", "H3068"],
    godCharacterRecap: {
      headline: "God Values Fearless, Wise, Generous Character Over Fleeting Surface Mist",
      attributes: ["Dignity-Granting", "Wisdom-Crowning", "Justice-Honoring", "Enduring-Praise"],
      summary: "The closing verse of Proverbs refuses to flatter vanity—cheering **resourceful, compassionate, God-fearing strength** whose real fruit shines publicly at the city gates.",
    },
    quiz: [
      {
        prompt: "What exact phrase bookends the entire 31-chapter book of Proverbs (1:7 and 31:30)?",
        options: ["'Build lasting storehouses'", "'The fear of the LORD'", "'Honor distant princes'", "'Guard quiet solitude'"],
        correctIndex: 1,
        explanation: "Yirʾaṯ YHWH ('the fear of the LORD') bookends the entire 31-chapter book of Proverbs at 1:7 and 31:30."
      },
      {
        prompt: "Which Ecclesiastes keyword (*heḇel*) warns about fleeting physical appearance in Proverbs 31:30?",
        options: ["šālôm", "heḇel", "ḥesed", "bārāʾ"],
        correctIndex: 1,
        explanation: "Proverbs 31:30 warns charm is deceptive and beauty is heḇel ('fleeting vapor/mist')—godly character outlasts passing appearance."
      },
    ],
    reflectionPrompt: "Do you quietly praise *surface charm* louder than *resourceful, faithful character* in yourself or others?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-7-almah",
    slug: "scholar-isaiah-7-almah-immanuel",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 94,
    title: "ʿAlmāh vs. Bǝṯûlāh: Isaiah 7:14 Lexicon",
    subtitle: "Inspecting Hebrew *ʿalmāh* (H5959), *bǝṯûlāh* (H1330) & LXX *parthenos.*",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Isaiah 7:13–14", bookCode: "ISA", chapter: 7, startVerse: 13, endVerse: 14 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 734 BC",
      author: "Isaiah",
      region: "Jerusalem",
      setting: "Internet debates endlessly argue **'Why didn't Isaiah write *bǝṯûlāh* instead of *ʿalmāh*?'** Check the actual **Old Testament lexical usage**—it clears the fog in 60 seconds.",
      archaeologyNote: "**(1) *Bǝṯûlāh*** (H1330) **CAN** actually describe a *married/widowed* young woman (Joel 1:8.). **(2) *ʿAlmāh*** (H5959, 7× in OT — Rebekah, Miriam, etc.) **never ONCE refers to a married woman**—always an **unmarried virgin girl of marriageable age.** **AND** pre-Christian Jewish LXX translators rendered *ʿalmāh* straight into **`παρθένος` (*parthenos* — 'virgin.')**.",
      culturalInsights: ["And watch the **Hebrew pronoun shift**: Ahaz asks privately, yet Isaiah addresses **`לָכֶם` (*lākem* — 'to YOU *all*, House of David.' — PLURAL.)**—widening the sign far beyond Ahaz straight into **Jesus.**"],
    },
    contextChips: [
      { label: "ʿAlmāh = Always Unmarried", kind: "word", detail: "Zero OT examples of a married *ʿalmāh*—paired with LXX *parthenos.*" },
      { label: "Plural 'You all' (v. 14)", kind: "word", detail: "Addressed to the whole *House of David*, stretching straight to Bethlehem." },
    ],
    verseCommentary: [
      { ref: "Isa 7:14", note: "Note the **definitive article `הָעַלְמָה` (*hā-ʿalmāh*)**: **'*THE* virgin'**—a specific promised birth sign (*ʾōṯ*) far eclipsing ordinary childbirth." },
    ],
    featuredStrongs: ["H5959", "H1330", "H430"],
    godCharacterRecap: {
      headline: "God Gives His Own Unshakeable Sign—Immanuel, God *Literally* With Us.",
      attributes: ["Promise-Keeping", "Miracle-Sign", "Immanuel", "Davidic-Faithful"],
      summary: "Even when cowardly Ahaz refused to ask for a sign pretending false piety, God smiled right past him straight to Mary's womb: **Behold, *THE* virgin will conceive.**",
    },
    quiz: [
      {
        prompt: "What crucial lexical fact clarifies Hebrew *ʿalmāh* (H5959) vs. *bǝṯûlāh* (H1330)?",
        options: ["ʿAlmāh specifically denotes a widow awaiting remarriage", "ʿAlmāh never marks a married woman, and LXX rendered parthenos", "Bǝṯûlāh never appears anywhere inside prophetic literature", "Both nouns are strictly interchangeable legal synonyms"],
        correctIndex: 1,
        explanation: "Across the OT, ʿalmāh never describes a married woman, and pre-Christian Greek translators rendered it parthenos ('virgin')."
      },
      {
        prompt: "What grammatical clue in Isaiah 7:14 widens the sign beyond King Ahaz alone?",
        options: ["An Aramaic verb ending typical of exile decrees", "Plural lākem addressing the whole House of David", "A past-tense participle referring to earlier kings", "A dual pronoun linking Judah and Northern Israel"],
        correctIndex: 1,
        explanation: "Switching to plural lākem ('to you all') widens Isaiah's sign beyond Ahaz alone across the entire Davidic line."
      },
    ],
    reflectionPrompt: "How does checking *actual* OT lexical usage (instead of internet rumors) build calm scholarly confidence?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-9-gibbor",
    slug: "scholar-isaiah-9-el-gibbor",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 95,
    title: "ʾĒl Gibbôr & Śar-Šālôm: Isaiah 9:6 Exegesis",
    subtitle: "Why **Isaiah 10:21** proves *Mighty God* means **fully *divine* Messiah.**",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Isaiah 9:6–7", bookCode: "ISA", chapter: 9, startVerse: 6, endVerse: 7 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 732 BC",
      author: "Isaiah",
      region: "Jerusalem / Galilee Horizon",
      setting: "Could **`אֵל גִּבּוֹר` (*ʾĒl Gibbôr*, 'Mighty God')** merely mean 'strong human hero'? **Flip *one single chapter forward* to Isaiah 10:21.**",
      archaeologyNote: "Check **Isaiah 10:21**. The **exact IDENTICAL two-word title `אֵל גִּבּוֹר` (*ʾĒl Gibbôr*, H1368)** refers **unmistakably to Almighty YAHWEH Himself.** Isaiah literally never wastes that title on a mere mortal.",
      culturalInsights: ["Watch **all four throne titles** balance transcendence + tender care: **Wonderful Counselor** (*Peleʾ Yôʿēṣ*) · **Mighty God** (*ʾĒl Gibbôr*) · **Everlasting Father** (*ʾĂḇî-ʿAḏ* = 'Father of Eternity.') · **Prince of Peace** (*Śar-Šālôm*, H7965.)."],
    },
    contextChips: [
      { label: "Isa 9:6 = Isa 10:21", kind: "word", detail: "Exact same *ʾĒl Gibbôr* proves Isaiah envisioned a *truly divine* Child." },
      { label: "Endless Expanding Šālôm", kind: "word", detail: "To the *increase* of His peace there will be **no END** (*ʾên qēṣ*, v. 7)." },
    ],
    verseCommentary: [
      { ref: "Isa 9:6", note: "Note **`yulaḏ-lānû` ('born *TO US*')** + **`nittan-lānû` ('given *TO US*')**—pure Christmas gift grammar: *humanity born, Deity given.*" },
    ],
    featuredStrongs: ["H1368", "H7965", "H5769"],
    godCharacterRecap: {
      headline: "The Child Born in a Manger Carries the Exact Title of Almighty Yahweh: *ʾĒl Gibbôr.*",
      attributes: ["Wonderful-Counselor", "Mighty-God", "Father-of-Eternity", "Prince-of-Peace"],
      summary: "We didn't invent Jesus' deity at a 4th-century council—**Isaiah 9:6 shouted it 700 years before Bethlehem**, guaranteeing peace on earth **will never stop expanding.**",
    },
    quiz: [
      {
        prompt: "Which nearby verse in Isaiah proves *ʾĒl Gibbôr* ('Mighty God') denotes full divine Yahweh rather than a mere human king?",
        options: ["Isaiah 1:1", "Isaiah 10:21", "Isaiah 20:1", "Isaiah 39:1"],
        correctIndex: 1,
        explanation: "Just one chapter later, Isaiah 10:21 applies the exact title ʾĒl Gibbôr ('Mighty God') unmistakably to Almighty Yahweh Himself."
      },
      {
        prompt: "What subtle grace nuance separates 'a Child is *born*' from 'a Son is *given*' (Isa 9:6)?",
        options: ["Pure poetic parallelism without distinct nuance", "Born in humanity yet given as God's eternal gift", "Describing two sequential rulers over Jerusalem", "Contrasting royal birth with priestly consecration"],
        correctIndex: 1,
        explanation: "'A child is born' affirms genuine human infancy while 'a son is given' points to the pre-existent gift of God."
      },
    ],
    reflectionPrompt: "Which of the four throne titles (*Counselor, Mighty God, Everlasting Father, Prince of Peace*) meets today's need sharpest?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-52-yazzeh",
    slug: "scholar-isaiah-52-53-yazzeh",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 96,
    title: "Yazzeh & Hāšēḵ: The Shocking Opening of Isa 53",
    subtitle: "Isaiah 52:13–15 & 53:1–3—*'sprinkle'* vs. *'startle'* nations & *yārûm.*",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [
      { label: "Isaiah 52:13–15", bookCode: "ISA", chapter: 52, startVerse: 13, endVerse: 15 },
      { label: "Isaiah 53:1–3", bookCode: "ISA", chapter: 53, startVerse: 1, endVerse: 3 },
    ],
    historicalContext: {
      era: "Exile Preview / Comfort Oracles",
      date: "c. 700 BC (DSS **1QIsaᵃ** c. 125 BC!)",
      author: "Isaiah",
      region: "Jerusalem / Qumran Cave 1",
      setting: "Sadly, the medieval chapter break split **the Fourth Servant Song** awkwardly right after 52:15. **Read 52:13 straight into 53:1**: kings **clamp hands over mouths in stunned shock.**",
      archaeologyNote: "Watch **two explosive verbs in 52:13–15**: **(1)** **`יָרוּם וְנִשָּׂא וְגָבַהּ`** (H5375.)—the **exact triple exaltation verbs used of *Yahweh's throne* in Isaiah 6:1 & 57:15.** **(2)** **`יַזֶּה` (*yazzeh*)** — classic Torah verb for **'SPRINKLE' blood/water for purification** (Lev 4:6; 16:14 — *so He will sprinkle **many nations.**)*",
      culturalInsights: ["And read **53:1**: **`'Who has believed our report?'`**—God's mightiest **arm** looks astonishingly like **a tender green shoot poking from parched dirt.**"],
    },
    contextChips: [
      { label: "Triple Throne Verbs", kind: "word", detail: "Exalted + Lifted Up (*nāśāʾ*) + High—exact Isaiah 6:1 majesty." },
      { label: "Yazzeh = Priestly Sprinkle", kind: "word", detail: "Purifying *many nations* straight from Leviticus 16 atonement imagery." },
    ],
    verseCommentary: [
      { ref: "Isa 53:2–3", note: "What cures worldly celebrity obsession? God's Savior carried **zero movie-star glamour**—only **deepest solidarity with sorrows.**" },
    ],
    featuredStrongs: ["H5375", "H3068", "H1697"],
    godCharacterRecap: {
      headline: "God Exalts His Marred Servant Straight to Isaiah 6's Highest Throne.",
      attributes: ["High-&-Lifted-Up", "Nation-Sprinkling", "Sorrow-Acquainted", "Humble-Root"],
      summary: "Nobody standing beneath Golgotha guessed that blood-marred silhouette was **Yahweh's victorious arm.** Yet Isaiah 52:13 already shouted: **He will be lifted up and exalted very high.**",
    },
    quiz: [
      {
        prompt: "Which earlier Isaiah chapter uses the exact same 'high and lifted up' exaltation verbs applied to the Servant (52:13)?",
        options: ["Isaiah 6:1", "Isaiah 1:18", "Isaiah 20:4", "Isaiah 39:8"],
        correctIndex: 0,
        explanation: "Isaiah 52:13 applies the exact 'high and lifted up' exaltation verbs from Isaiah 6:1's throne vision directly to the Servant."
      },
      {
        prompt: "What priestly Leviticus action does Hebrew *yazzeh* ('sprinkle', Isa 52:15) recall?",
        options: ["Scattering seed grain across newly plowed furrows", "Sprinkling blood or water for purifying many nations", "Sweeping stone ash cleanly from the altar platform", "Measuring linen curtains before erecting the tent"],
        correctIndex: 1,
        explanation: "Hebrew yazzeh ('sprinkle') recalls Levitical priestly sprinkling—uniting global astonishment with purifying covenant atonement."
      },
    ],
    reflectionPrompt: "Why do *we* still instinctively overlook humble, unflashy servants while clapping for loud status?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-61-bashar",
    slug: "scholar-isaiah-61-bashar-deror",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 97,
    title: "Bāśar, Peʾēr & ʾĒp̱er: Isaiah 61 Wordplay",
    subtitle: "Isaiah 61:1–3—Hebrew anagram turning *ashes* into *royal crowns.*",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Isaiah 61:1–3", bookCode: "ISA", chapter: 61, startVerse: 1, endVerse: 3 }],
    historicalContext: {
      era: "Exile Preview / Comfort Oracles",
      date: "c. 700 BC",
      author: "Isaiah",
      region: "Jerusalem Horizon",
      setting: "In Hebrew, **`לְבַשֵׂר` (*lǝḇaśśēr*, Piel of *bāśar*, H1319)**—**'to proclaim good news.'**—became the **Septuagint's direct doorway to Greek `εὐαγγελίζομαι` ('GOSPEL.')**.",
      archaeologyNote: "Watch the **most unforgettable Hebrew anagram in the Prophets** (v. 3): **`אֵפֶר` (*ʾēp̱er*, H665 — 'mourning ashes')** rearranged letter-by-letter into **`פְּאֵר` (*peʾēr*, H6287 — 'ornate turban/crown of beauty.')**.",
      culturalInsights: ["And read the **closing mission purpose** (v. 3): **'*so that* they may be called oaks of righteousness—a planting of the LORD for the display of His *splendor.*'**"],
    },
    contextChips: [
      { label: "Bāśar → Euangelizō", kind: "word", detail: "Direct OT root behind the entire New Testament word 'Gospel'." },
      { label: "ʾĒ-P-R ↔ P-ʾĒ-R Anagram", kind: "word", detail: "Same three consonants literally flipped from grief into celebration." },
    ],
    verseCommentary: [
      { ref: "Isa 61:1", note: "Note **all three Persons** quietly woven right here: *Spirit of the Lord* + *Lord God* + *Anointed Servant*—fulfilled at **Luke 4:18–21.**" },
    ],
    featuredStrongs: ["H1319", "H6287", "H665"],
    godCharacterRecap: {
      headline: "God Literally Rearranges Mourning Ashes Into Royal Crowns of Splendor.",
      attributes: ["Good-News-Brings", "Beauty-For-Ashes", "Heart-Binding", "Splendor-Planting"],
      summary: "Nobody else treats ruined people as raw material for beauty. Our Messiah rearranges grief letter by letter—planting healed oaks right across scarred valleys.",
    },
    quiz: [
      {
        prompt: "Which Hebrew verb in Isaiah 61:1 lies directly behind the NT Greek verb *euangelizomai* ('preach the Gospel')?",
        options: ["šîr", "bāśar", "pāsaḥ", "kāraṯ"],
        correctIndex: 1,
        explanation: "Isaiah 61:1's bāśar ('proclaim glad tidings') directly underlies Greek euangelizomai—preaching the Gospel to broken hearts."
      },
      {
        prompt: "What happens to the three Hebrew consonants `א-פ-ר` ('ashes') in Isaiah 61:3?",
        options: ["They drop completely out of the poetic line", "They rearrange into peʾēr, an ornate crown", "They double into an intensive plural refrain", "They shift into an Aramaic exile loanword"],
        correctIndex: 1,
        explanation: "Isaiah flips the three consonants of ʾēp̱er ('ashes,' א-פ-ר) into peʾēr ('beauty/crown,' פ-א-ר)—visual poetry preaching transforming grace."
      },
    ],
    reflectionPrompt: "What pile of *ʾēp̱er* (ashes) do you want to lay honestly into Jesus' hands trusting His *peʾēr* redesign?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-ezk-36-leb",
    slug: "scholar-ezekiel-36-ruach-leb",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 98,
    title: "Lēḇ hā-ʾEḇen & Rûaḥ Ḥădāšāh: Heart Transplant",
    subtitle: "Ezekiel 36:25–27—the exact OT background behind **John 3:5**.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Ezekiel 36:25–27", bookCode: "EZK", chapter: 36, startVerse: 25, endVerse: 27 }],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 585 BC",
      author: "Ezekiel",
      region: "Babylon",
      setting: "Talk about **pure monergistic grace.** Count the **five straight 'I WILL' verbs of God** in vv. 25–27: *I will **sprinkle** · I will **give** new heart · I will **put** new Spirit · I will **remove** stone (**ʾeḇen**, H68.) · I will **move/cause** you to walk.*",
      archaeologyNote: "And notice **why Nicodemus got rebuked in John 3:10** (*'You are Israel's teacher—and you don't know this?'*): **'born of *WATER* and *SPIRIT*.'** quotes **Ezekiel 36:25–27** (*clean water* + *new Spirit.*).",
      culturalInsights: ["Contrast **Sinai** (law carved *on **stone** outside*.) vs. **Ezekiel 36** (**God rips *stone* OUT of your chest** and replaces it with soft living **flesh** *+ His Spirit inside.*)."],
    },
    contextChips: [
      { label: "5× 'I WILL' Grace", kind: "word", detail: "Zero human surgery—*God alone* performs the heart transplant." },
      { label: "John 3:5 Water + Spirit", kind: "word", detail: "Clean water washes past guilt; indwelling *rûaḥ* powers future obedience." },
    ],
    verseCommentary: [
      { ref: "Ezk 36:27", note: "Note the **order**: *first* **God puts His Spirit inside**—*THEN* obedient walking follows effortlessly as fruit." },
    ],
    featuredStrongs: ["H3824", "H68", "H7307"],
    godCharacterRecap: {
      headline: "God Doesn't Sandpaper Dead Stone Hearts—He Performs a Full Transplant.",
      attributes: ["Water-Cleansing", "Stone-Removing", "Spirit-Indwelling", "Obedience-Enabling"],
      summary: "If self-improvement left you staring sadly at an unmoved heart, open **Ezekiel 36:26**: **you cannot swap your own heart out—only the Great Surgeon can, and He *loves* doing it.**",
    },
    quiz: [
      {
        prompt: "Which Gospel conversation directly draws 'water and Spirit' straight out of Ezekiel 36:25–27?",
        options: ["Jesus and Nicodemus", "Jesus and Zacchaeus", "Jesus and Matthew", "Jesus and Bartimaeus"],
        correctIndex: 0,
        explanation: "John 3:5–10 draws 'water and Spirit' straight from Ezekiel 36:25–27—explaining why Israel's top teacher should have recognized it."
      },
      {
        prompt: "Who performs every single cleansing and heart-replacing verb across vv. 25–27?",
        options: ["Penitent exiles reforming their own daily habits", "God Himself through five 'I will' grace promises", "Zadokite priests restoring altar purity first", "Heavenly messengers rewriting Sinai on stone"],
        correctIndex: 1,
        explanation: "Across Ezekiel 36:25–27, God acts as the subject of every cleansing and heart-replacing verb—regeneration is always His sovereign gift."
      },
    ],
    reflectionPrompt: "Where are you trying to polish a stiff *stone* habit instead of asking the Surgeon for soft *flesh*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-dan-2-aramaic",
    slug: "scholar-daniel-2-aramaic-ebhen",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 99,
    title: "Aramaic Exegesis: ʾEḇen & Uncut Mountain",
    subtitle: "Daniel 2:34–35 & 44–45—Imperial Aramaic *dî lāʾ ḇîḏayin* ('not by human hands.')",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [
      { label: "Daniel 2:34–35", bookCode: "DAN", chapter: 2, startVerse: 34, endVerse: 35 },
      { label: "Daniel 2:44–45", bookCode: "DAN", chapter: 2, startVerse: 44, endVerse: 45 },
    ],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 603 BC (Nebuchadnezzar Year 2)",
      author: "Daniel (Imperial Aramaic!)",
      region: "Babylon Royal Court",
      setting: "Right at **Daniel 2:4b**, the book pivots seamlessly into **Imperial Aramaic**—the global diplomatic language from Egypt to India—**announcing Babylon, Persia, Greece, and Rome all dissolve into chaff.**",
      archaeologyNote: "Watch the **electric Aramaic phrase**: **`דִּי־לָא בִידַיִן`** (*dî lāʾ ḇîḏayin* — **'cut out *not by human hands.*'**), describing a mysterious **rock (`אֶבֶן`, *ʾeḇen*, H68.)** that smashes the statue and **grows into a *mountain filling all earth.***",
      culturalInsights: ["And read **v. 44's timeless promise**: **'The God of heaven will set up a *kingdom* (*malḵû*, H4467.) that will never be destroyed—it will endure *forever.* (`lǝ-ʿālmayyāʾ`, H5769.)'**"],
    },
    contextChips: [
      { label: "Not by Human Hands", kind: "word", detail: "Echoed in *2 Cor 5:1* & *Heb 9:11*—God's Kingdom arrives supernaturally." },
      { label: "Rock → Global Mountain", kind: "word", detail: "Starts small like a mustard seed—expands until filling the entire planet." },
    ],
    verseCommentary: [
      { ref: "Dan 2:35", note: "Note the **statue hierarchy**: gold → silver → bronze → iron → clay—**each empire looks *weaker* structurally**, while the **tiny stone grows eternally.**" },
    ],
    featuredStrongs: ["H68", "H4467", "H5769"],
    godCharacterRecap: {
      headline: "Human Superpowers Blow Away Like Summer Chaff—God's Kingdom Fills the Earth.",
      attributes: ["Kingdom-Establishing", "Everlasting", "Revealing-Mysteries", "Stone-Sending"],
      summary: "When Rome marched across Judea with invincible steel, Jesus quietly picked up Daniel's uncut stone—launching a Kingdom no army, sword, or election can ever shatter.",
    },
    quiz: [
      {
        prompt: "What vital truth sits inside the Aramaic phrase *dî lāʾ ḇîḏayin* ('cut out, not by human hands')?",
        options: ["Carved secretly by enslaved quarry workers at night", "Originated by divine initiative, not human politics", "Left unfinished by impatient Babylonian architects", "Shaped from soft river clay instead of bedrock"],
        correctIndex: 1,
        explanation: "Aramaic dî lāʾ ḇîḏayin ('not by human hands') declares God's Kingdom arrives purely from divine initiative—never human force."
      },
      {
        prompt: "What happened to the towering metal statue after the small rock struck its feet (v. 35)?",
        options: ["It remained standing while its feet slowly crumbled", "It shattered into chaff while the rock filled the earth", "It melted down into a single bronze fortress gate", "It sank intact beneath the rising Euphrates river"],
        correctIndex: 1,
        explanation: "Daniel 2:35 pictures human empires collapsing like blown chaff while God's small rock grows into a mountain filling the whole earth."
      },
    ],
    reflectionPrompt: "Where do you feel overly rattled by *statues of gold and iron*—forgetting God's quiet stone already struck them?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jol-2-shaphak",
    slug: "scholar-joel-2-shaphak-ruach",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 100,
    title: "Šāpaḵ Rûḥî: Joel 2:28–32 & Pentecost",
    subtitle: "Why Peter quotes Joel 2's *radical democratization of the Spirit* in Acts 2.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Joel 2:28–32", bookCode: "JOL", chapter: 2, startVerse: 28, endVerse: 32 }],
    historicalContext: {
      era: "Divided Kingdom / Restoration Promise",
      date: "Uncertain (c. 835 or 500 BC)",
      author: "Joel son of Pethuel",
      region: "Judah / Zion",
      setting: "In the Old Testament, God's Spirit (`rûaḥ`, H7307) rested only selectively on **certain kings, priests, and prophets**. **Joel 2:28 blows the doors wide off.**",
      archaeologyNote: "Watch **Hebrew `אֶשְׁפּוֹךְ`** (**šāpaḵ**, H8210 — **'POUR OUT abundantly.'**, *never trickle.*): **'on *all flesh*'**—**sons *and* daughters, old *and* young, even male *and* female *slaves*.** (Every ancient barrier smashed flat.)",
      culturalInsights: ["And read **v. 32**—the golden bridge quoted in **both Acts 2:21 AND Romans 10:13**: **'Everyone who calls on the Name of *YHWH* will be saved.'**"],
    },
    contextChips: [
      { label: "Šāpaḵ = Flood Out", kind: "word", detail: "Zero stingy drops—lavish river-pouring onto *every* class and gender." },
      { label: "Acts 2 + Rom 10 Bridge", kind: "word", detail: "Universal calling upon Yahweh realized inside calling Jesus *Lord.*" },
    ],
    verseCommentary: [
      { ref: "Jol 2:28", note: "Note **Number 11:29 answered**: Moses sighed *'I wish all God's people were prophets.'*—**Joel promises it; Pentecost delivers it.**" },
    ],
    featuredStrongs: ["H8210", "H7307", "H5030"],
    godCharacterRecap: {
      headline: "God Refuses Elitist Spiritual Tiers—Pouring His Own Spirit Onto *All Flesh.*",
      attributes: ["Abundant-Pourer", "No-Favorites", "Calling-Saving", "Dream-Giving"],
      summary: "If you ever feel too young, too old, too ordinary, or too low-status to matter in God's mission, read Joel 2:28–29 twice—**He literally poured His Spirit straight onto *you.***",
    },
    quiz: [
      {
        prompt: "What radical shift separates Joel 2:28–29 from typical Old Testament Spirit endowment?",
        options: ["Only Davidic monarchs receive sustained empowering", "God pours His Spirit across all ages and classes", "Priestly families monopolize prophetic revelation", "Spirit endowment ends once exile finally concludes"],
        correctIndex: 1,
        explanation: "Instead of selective prophets or kings, Joel 2:28–29 promises God's Spirit poured across sons, daughters, elders, and servants—fulfilled at Pentecost."
      },
      {
        prompt: "Which two New Testament verses quote Joel 2:32 ('everyone who calls on the name of the Lord')?",
        options: ["Acts 2:21 and Romans 10:13", "Mark 1:1 and Jude 1:3", "Philemon 1:5 and Titus 1:4", "1 John 1:9 and 2 John 1:3"],
        correctIndex: 0,
        explanation: "Both Peter (Acts 2:21) and Paul (Romans 10:13) cite Joel 2:32, identifying Jesus unmistakably as the saving Lord of Israel."
      },
    ],
    reflectionPrompt: "Where do you silently tell yourself *'I'm too ordinary for God's Spirit to work through me'*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-zec-12-daqar",
    slug: "scholar-zechariah-12-daqar-me",
    track: "scholar",
    unit: "Unit 8: Psalms, Wisdom & Prophetic Hebrew/Aramaic Exegesis",
    order: 101,
    title: "Dāqar: 'Look on *ME* Whom They Pierced'",
    subtitle: "Zechariah 12:10—the remarkable pronoun quoted in **John 19:37 & Rev 1:7.**",
    xpReward: 275,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Zechariah 12:10", bookCode: "ZEC", chapter: 12, startVerse: 10, endVerse: 10 }],
    historicalContext: {
      era: "Exile & Return",
      date: "c. 480 BC",
      author: "Zechariah",
      region: "Jerusalem",
      setting: "Read **one single Hebrew sentence slowly**—it has left rabbis and theologians speechless for **2,500 years.**",
      archaeologyNote: "Watch **Speaker = YAHWEH Himself** (`12:1, 4`): **`וְהִבִּיטוּ אֵלַי אֵת אֲשֶׁר־דָּקָרוּ`** — **'They will look on *`ME`* (*ʾēlay* — first PERSON.) whom they have pierced (*dāqar*, H1856 — *literally run through with a spear.*)'**—followed seamlessly by mourning **`עָלָיו` ('for *Him*, as one mourns an *only* child.')**.",
      culturalInsights: ["Watch **both John 19:37** (standing *literally beneath Roman spear blood.*.) **AND Revelation 1:7** quote this astonishing verse **straight onto Jesus Christ.**"],
    },
    contextChips: [
      { label: "'ME' → 'HIM' Pronoun Shift", kind: "word", detail: "Yahweh speaks of *Himself* pierced—one of the highest OT deity glimmers." },
      { label: "Dāqar = Spear-Pierced", kind: "word", detail: "H1856—exact violent verb fulfilled at John 19:34–37." },
    ],
    verseCommentary: [
      { ref: "Zec 12:10", note: "What melts stubborn eyes into healing tears? **'I will *pour out* (*šāpaḵ*, H8210.) a Spirit of grace and supplication.'**—grace *precedes* repentance." },
    ],
    featuredStrongs: ["H1856", "H8210", "H7307"],
    godCharacterRecap: {
      headline: "The Pierced One Is *Yahweh Himself*—Pouring Grace Before We Even Shed a Tear.",
      attributes: ["Pierced-God", "Grace-Pourer", "Only-Child-Sorrow", "Fountain-Opening"],
      summary: "Three lines later (**13:1**), a cleansing **fountain opens** straight from that pierced side—washing sin and impurity away forever.",
    },
    quiz: [
      {
        prompt: "What remarkable pronoun shift sits right inside Zechariah 12:10 when Yahweh speaks?",
        options: ["Consistent third-person pronouns stay unchanged", "'Me' whom they pierced shifts to mourn for 'Him'", "Plural 'you' narrows abruptly to singular 'we'", "Feminine Zion language switches to neuter 'it'"],
        correctIndex: 1,
        explanation: "Zechariah 12:10 moves seamlessly from 'Me' (Yahweh) to 'Him'—quoted beneath the Roman spear at Calvary in John 19:37."
      },
      {
        prompt: "What essential gift does God pour out *first* enabling people to mourn in true repentance (v. 10)?",
        options: ["A royal edict enforcing annual fasting", "A Spirit of grace and supplication", "A fresh tablet of carved Sinai law", "A conquering army reclaiming the gate"],
        correctIndex: 1,
        explanation: "God pours out rûaḥ ḥēn ('Spirit of grace and supplication') first—grace always softens the heart before true repentance blooms."
      },
    ],
    reflectionPrompt: "Reading Zechariah 12:10 alongside John 19:34–37, what overwhelms you most about God stepping into human spears?",
    unlocksFieldGuideIds: [],
  },
];
