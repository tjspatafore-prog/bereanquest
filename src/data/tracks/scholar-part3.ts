import type { Lesson } from "./types";

/**
 * Scholar Track — Part 3 (Orders 32–56):
 * Unit 5: Hebrew Lexicography, Poetics & ANE Context (32–44)
 * Unit 6: Advanced Greek Syntax, Christology & Exegesis (45–56)
 */
export const SCHOLAR_PART_3: Lesson[] = [
  // ─── Unit 5: Hebrew Lexicography, Poetics & ANE Context ───
  {
    id: "sch-gen-1-tselem",
    slug: "scholar-genesis-1-tselem-demut",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 32,
    title: "Ṣelem & Dǝmûṯ: Royal Image-Bearers",
    subtitle: "Genesis 1:26–28—democratizing ANE kingship onto *every* human soul",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 1:26–28", bookCode: "GEN", chapter: 1, startVerse: 26, endVerse: 28 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "ANE Literary Dialogue",
      author: "Moses (trad.)",
      region: "Ancient Levant / Egypt & Mesopotamia",
      setting: "In ancient Egypt and Assyria, **only the Pharaoh or Emperor** was honored as the 'living image of the god'. Genesis 1:26–27 drops a cultural bombshell: **every man and woman carries God's royal *ṣelem*.**",
      archaeologyNote: "Toggle Interlinear: **ṣelem** (H6754, *statue / sculpted representation*.) paired with **dǝmûṯ** (H1823, *likeness / similarity*)—guarding against idolatry while exalting living human representatives.",
      culturalInsights: ["Ancient kings erected stone *ṣelem* statues in distant provinces to declare *'I reign here.'* God placed **breathing humans**—not dead stone idols—across His cosmic temple."],
    },
    contextChips: [
      { label: "Ṣelem = Royal Statue", kind: "archaeology", detail: "Tell Fekheriye bilingual inscription confirms Aramaic/Hebrew *ṣelem* = royal image." },
      { label: "Male AND Female Equal", kind: "word", detail: "Genesis 1:27 democratizes royal dignity equally across *both* genders." },
    ],
    verseCommentary: [
      { ref: "Gen 1:26", note: "Note the functional mission paired directly with *ṣelem*: *'so that they may rule'*—stewarding earth as generous vice-regents, never tyrants." },
    ],
    featuredStrongs: ["H6754", "H1823", "H1254"],
    godCharacterRecap: {
      headline: "God Shares His Own Royal Dignity Equally Across Every Human Life",
      attributes: ["Dignity-Granting", "Sharing-Rule", "Artisan", "Equalizing"],
      summary: "No caste, king, or empire owns the image of God exclusively. Every neighbor you meet today walks down the street as a living, breathing royal portrait of the Creator.",
    },
    quiz: [
      {
        prompt: "What made Genesis 1:27 radically counter-cultural against Egyptian & Babylonian royal ideology?",
        options: ["It restricted temple service strictly to royal descendants", "It granted royal image-bearer dignity to every human", "It merged local city deities into one imperial pantheon", "It replaced spoken creation decrees with carved monuments"],
        correctIndex: 1,
        explanation: "Whereas Egypt and Mesopotamia applied 'image of god' solely to kings and emperors, Genesis 1:27 democratizes it equally across every man and woman."
      },
      {
        prompt: "What physical object does Hebrew *ṣelem* (H6754) commonly denote in ancient inscriptions?",
        options: ["An inscribed boundary stone dividing tribal farmland", "A sculpted royal statue marking a king's rule", "A stamped clay jar seal used in grain trade", "A bronze census tablet hung at a city gate"],
        correctIndex: 1,
        explanation: "In ancient inscriptions (including the Tell Fekheriye bilingual), ṣelem denotes a royal statue placed in a province to signal the king's presence and authority."
      },
    ],
    reflectionPrompt: "How does seeing a frustrating stranger as a living royal *ṣelem* shift how you speak today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-gen-2-ezer",
    slug: "scholar-genesis-2-ezer-kenegdo",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 33,
    title: "ʿĒzer Kǝnegdô: Strong Ally, Not Assistant",
    subtitle: "Genesis 2:18–25—Hebrew lexicon proof overturning weak English glosses.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 2:18–25", bookCode: "GEN", chapter: 2, startVerse: 18, endVerse: 25 }],
    historicalContext: {
      era: "Creation & Patriarchs",
      date: "Primeval Prologue",
      author: "Moses (trad.)",
      region: "Garden of Eden",
      setting: "For the first time across Creation's rhythmic *'It was good.'*, God breaks the cadence: **'It is not good for the man to be alone.'**",
      archaeologyNote: "English **'helper'** misleads modern ears into picturing a junior intern. Check **all 21 Old Testament uses of Hebrew *ʿēzer* (H5828)**: **16 times it describes Almighty GOD Himself** as a **mighty warrior-rescuer** (Ps 33:20; 121:1–2; Deut 33:7).",
      culturalInsights: ["Paired preposition **kǝnegdô** literally means **'opposite to him / facing him as an equal counterpart'**—eye-to-eye alliance, never doormat subordination."],
    },
    contextChips: [
      { label: "ʿĒzer = God's Title (16×)", kind: "word", detail: "Military rescue term—'strong ally / champion,' never junior assistant." },
      { label: "Kǝnegdô = Eye-to-Eye", kind: "word", detail: "Literally 'corresponding to him'—complementary strength facing across." },
    ],
    verseCommentary: [
      { ref: "Gen 2:23", note: "Hebrew erupts into the **very first human poetry in Scripture**: *'Bone of my bones (**ʾîš** / **ʾiššāh**)'*—matching wordplay celebrating kinship." },
    ],
    featuredStrongs: ["H5828", "H2896", "H3068"],
    godCharacterRecap: {
      headline: "The Relational Creator Designs Humanity for Eye-to-Eye Alliance—Never Isolation",
      attributes: ["Relational", "Community-Designing", "Empowering", "Celebratory"],
      summary: "Even inside flawless paradise with zero sin, *aloneness* was declared 'not good.' Because the Triune God lives in eternal fellowship, He crafts strong complementary allies for shared flourishing.",
    },
    quiz: [
      {
        prompt: "Whom does the Hebrew noun *ʿēzer* (H5828, 'helper') describe 16 out of 21 times in the Old Testament?",
        options: ["Household attendants managing daily meals", "Almighty God Himself as strong rescuer", "Junior apprentices serving senior prophets", "Levite assistants tending courtyard gates"],
        correctIndex: 1,
        explanation: "In 16 of its 21 OT uses, Hebrew ʿēzer describes God Himself as a mighty ally and warrior-rescuer—never a junior intern or subordinate helper."
      },
      {
        prompt: "What does the spatial preposition *kǝnegdô* literally convey?",
        options: ["Positioned slightly beneath in rank", "Facing opposite as an equal counterpart", "Following closely behind in silence", "Sheltered quietly inside the dwelling"],
        correctIndex: 1,
        explanation: "Kǝnegdô literally means 'opposite to him' or 'corresponding to him,' depicting complementary eye-to-eye partnership side by side."
      },
    ],
    reflectionPrompt: "Where does modern culture—or church habit—shrink *ʿēzer* below its true dignified Hebrew weight?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-exo-19-segullah",
    slug: "scholar-exodus-19-segullah-kingdom",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 34,
    title: "Sǝgullāh & Mamlekeṯ Kōhănîm",
    subtitle: "Exodus 19:3–6—royal crown jewel & Israel's priestly mission to all nations.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Exodus 19:3–6", bookCode: "EXO", chapter: 19, startVerse: 3, endVerse: 6 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC",
      author: "Moses",
      region: "Mount Sinai",
      setting: "Before a **single commandment** is carved onto stone tablets (Exodus 20), God tells freed slaves **WHO they already are**—grace-identity *before* obligation.",
      archaeologyNote: "Check Ugaritic & Akkadian royal letters. **Sǝgullāh** (H5459, **'treasured possession'**) referred strictly to a **king's private personal heirloom treasury**—kept separate from ordinary state tax revenue.",
      culturalInsights: ["Paired phrase **mamlekeṯ kōhănîm** ('kingdom of priests') defines Israel's entire vocation: **a mediator nation standing *between* God and the watching nations**—transferred intact to the church in **1 Peter 2:9.**"],
    },
    contextChips: [
      { label: "Sǝgullāh = Private Jewel", kind: "archaeology", detail: "Akkadian *sikiltu*—a monarch's personal cherished hoard, not common goods." },
      { label: "1 Pet 2:9 & Rev 1:6", kind: "word", detail: "Every redeemed believer inherits this exact priestly-royal vocation." },
    ],
    verseCommentary: [
      { ref: "Exo 19:4–5", note: "Note the indicative→imperative hinge: **'You saw what I did… carried on eagles' wings'** comes *before* **'Now keep My covenant.'**" },
    ],
    featuredStrongs: ["H5459", "H3548", "H6918"],
    godCharacterRecap: {
      headline: "God Names Freed Slaves His Personal Heirloom *Before* Handing Them One Command",
      attributes: ["Cherishing", "Eagle-Carrying", "Mission-Calling", "Holy"],
      summary: "Even though **'the whole earth is Mine'** (v. 5), God sets His covenant affection tightly upon a rescued people—never to hoard Him, but to mediate His bright blessing outward as priests.",
    },
    quiz: [
      {
        prompt: "What royal ANE concept illuminates Hebrew *sǝgullāh* (H5459, 'treasured possession')?",
        options: ["Common pastureland shared across a province", "A king's private, cherished personal treasury", "Public grain taxes collected after harvest", "Captured bronze armor divided among troops"],
        correctIndex: 1,
        explanation: "Akkadian cognate sikiltu shows sǝgullāh refers strictly to a monarch's private heirloom treasure kept distinct from ordinary state revenue."
      },
      {
        prompt: "Why does God call Israel a 'kingdom of *priests*' right after affirming 'the whole earth is Mine'?",
        options: ["To restrict worship strictly to Mount Sinai after the exodus", "Priests mediate God's blessing outward to nations", "To dissolve distinctions between Levites and foreign rulers", "Because ancient monarchs served exclusively in temple choirs"],
        correctIndex: 1,
        explanation: "Calling Israel a 'kingdom of priests' (mamlekeṯ kōhănîm) right after 'the whole earth is Mine' frames election as global mediation—later applied to the church in 1 Peter 2:9."
      },
    ],
    reflectionPrompt: "How does receiving your *sǝgullāh* identity first change how you approach obedience and witnessing?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-lev-17-kaphar",
    slug: "scholar-leviticus-17-nephesh-kaphar",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 35,
    title: "Nepeš in Blood & Kāpar Atonement",
    subtitle: "Leviticus 17:10–14—the theological engine powering Hebrews 9:22.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Leviticus 17:10–14", bookCode: "LEV", chapter: 17, startVerse: 10, endVerse: 14 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1445 BC",
      author: "Moses",
      region: "Wilderness Sanctuary",
      setting: "This single verse (**17:11**) is the **most explicit explanation of sacrificial atonement in the entire Torah.**",
      archaeologyNote: "Watch Hebrew **nepeš** (H5315, **'life / breathing self'**) appear **3× in one breath**: *'For the **nepeš** of the flesh is in the blood, and **I Myself have given it** to you on the altar to make atonement (**kāpar**, H3722) for your **nepeš**.'*",
      culturalInsights: ["Crucial theological gem: **'I Myself have given it.'**—Even in Leviticus, sacrifice is **God's gracious *gift*** providing cleansing life-for-life, never a pagan bribe wrestled out of a reluctant deity."],
    },
    contextChips: [
      { label: "Nepeš × 3 in 1 Verse", kind: "word", detail: "Life given in place of life—substitutional core explaining *why* blood matters." },
      { label: "God Gives the Altar", kind: "word", detail: "Atonement originates in *mercy* ('I have given it'), never human manipulation." },
    ],
    verseCommentary: [
      { ref: "Lev 17:11", note: "Note **kāpar** carries the dual nuance of **ransom-cover** (related to Arabic *kfr*, Akkadian *kuppuru* = **ritually wipe clean / purge**.)—completed forever in Heb 9:12–22." },
    ],
    featuredStrongs: ["H5315", "H3722", "H4196"],
    godCharacterRecap: {
      headline: "Even at the Levitical Altar, God Supplies the Ransom Out of Pure Mercy",
      attributes: ["Life-Revering", "Grace-Initiating", "Purifying", "Ransom-Giving"],
      summary: "Why was blood never eaten? Because blood belongs sacredly to **life itself**—so precious that God gave it to cover fragile human lives until the ultimate life-blood of Jesus cleansed us forever.",
    },
    quiz: [
      {
        prompt: "What crucial truth about God's initiative sits inside Leviticus 17:11 ('I have given it to you')?",
        options: ["Humans devised sacrifice to appease a reluctant deity", "God Himself supplies atonement as a merciful gift", "Blood carries inherent physical power apart from God", "Only wealthy households could afford altar cleansing"],
        correctIndex: 1,
        explanation: "Saying 'I Myself have given it to you on the altar' proves even Levitical atonement originates in God's gracious mercy, matching Calvary."
      },
      {
        prompt: "What does Akkadian cognate *kuppuru* highlight inside Hebrew *kāpar* ('make atonement')?",
        options: ["Sealing stone joints inside a palace wall", "Wiping clean and purifying sacred space", "Measuring barley grain for annual tithes", "Recording legal oaths on damp clay tablets"],
        correctIndex: 1,
        explanation: "Alongside ransom-covering, Akkadian cognate kuppuru highlights ritually wiping away defilement—cleansing guilt and restoring sanctuary purity."
      },
    ],
    reflectionPrompt: "How does viewing Old Testament sacrifice as *God's own life-gift* reshape passages you once skipped?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-num-23-nicham",
    slug: "scholar-numbers-23-lo-ish-el",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 36,
    title: "Lōʾ ʾÎš ʾĒl: Immutability vs. Nāḥam",
    subtitle: "Numbers 23:19–20—holding God's unshakeable fidelity beside relational grief.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Numbers 23:19–20", bookCode: "NUM", chapter: 23, startVerse: 19, endVerse: 20 }],
    historicalContext: {
      era: "Exodus & Sinai Covenant",
      date: "c. 1406 BC",
      author: "Moses (trad.)",
      region: "Highlands of Moab",
      setting: "Pagan King Balak assumes gods act like fickle humans—change the mountain sacrifice venue, bribe harder, and God will flip His mind. Balaam shatters that illusion with **one immortal couplet.**",
      archaeologyNote: "Watch Hebrew **nāḥam** (H5162, *'change His mind / relent / grieve'*): Numbers 23:19 denies **fickle human deceit**, whereas Exodus 32:14 / Jonah 3:10 use *nāḥam* positively for **God responding mercifully when humans repent.**",
      culturalInsights: ["God's **immutability** isn't cold marble stiffness—it is **rock-solid consistency of character**, always faithful to His word and always compassionate toward repentant hearts."],
    },
    contextChips: [
      { label: "Nāḥam Nuance", kind: "word", detail: "Never capricious mood swings (Num 23:19)—yet mercifully responsive to prayer (Jonah 3:10)." },
      { label: "Anti-Bribing Theology", kind: "culture", detail: "Balak built 7 altars hoping to manipulate God—Yahweh refuses coercion." },
    ],
    verseCommentary: [
      { ref: "Num 23:19–20", note: "Note the paired parallel verbs: **'Does He speak and not act? Promise and not fulfill?'**—God's word carries 100% reliability." },
    ],
    featuredStrongs: ["H5162", "H430", "H1697"],
    godCharacterRecap: {
      headline: "God Never Lies or Flips on His Character—Making His Promises Ironclad",
      attributes: ["Immutable-Character", "Truthful", "Promise-Keeper", "Unmanipulable"],
      summary: "Because God is *not a mortal*, we never have to worry that He'll wake up grumpy and revoke His covenant tomorrow. Yet His unchanging mercy responds immediately to every humbled heart.",
    },
    quiz: [
      {
        prompt: "How do scholars harmonize Num 23:19 ('God does not *nāḥam*') with Jonah 3:10 ('God *nāḥam*ed')?",
        options: ["The two passages contradict and reflect rival authors", "God stays true in character yet relents toward repentance", "Jonah misapplied a verb reserved solely for human grief", "Numbers describes Israel's God while Jonah addresses Nineveh's"],
        correctIndex: 1,
        explanation: "Numbers 23:19 rejects fickle human lying, whereas Jonah 3:10 uses nāḥam positively for God's unchanging mercy responding to genuine repentance."
      },
      {
        prompt: "What faulty religious assumption drove Balak to move Balaam from mountain to mountain?",
        options: ["He sought clearer sightlines to assess camp size", "He assumed extra bribes could coerce God to curse", "He feared mountain storms would spoil the omens", "He wanted separate altars dedicated to each tribe"],
        correctIndex: 1,
        explanation: "Balak treated Yahweh like fickle pagan deities swayed by repeated sacrifice venues, yet Balaam affirms God cannot be manipulated."
      },
    ],
    reflectionPrompt: "Why is *relational faithfulness* so much more comforting than either cold stone rigidity or fickle moodiness?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rut-2-kanaph",
    slug: "scholar-ruth-2-kanaph-goel",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 37,
    title: "Kānāp ('Wings / Hem') & Gōʾēl Wordplay",
    subtitle: "Ruth 2:11–12 & 3:9—how Boaz becomes the answer to his own prayer.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [
      { label: "Ruth 2:11–12", bookCode: "RUT", chapter: 2, startVerse: 11, endVerse: 12 },
      { label: "Ruth 3:9", bookCode: "RUT", chapter: 3, startVerse: 9, endVerse: 9 },
    ],
    historicalContext: {
      era: "Conquest & Judges",
      date: "c. 1100 BC (During the dark Judges era!)",
      author: "Unknown Hebrew Storyteller",
      region: "Bethlehem Barley Fields",
      setting: "One of the **subtlest, loveliest Hebrew wordplays in all Scripture** hides silently behind English translations of Ruth 2:12 and 3:9.",
      archaeologyNote: "Check **kānāp** (H3671): in **Ruth 2:12**, Boaz prays Yahweh bless Moabite Ruth under whose **kānāp ('WINGS')** she took refuge. One chapter later (**3:9**), Ruth boldly echoes the **exact same noun**: **'Spread the *kānāp* (corner/wing of your cloak.) over me, for you are a *gōʾēl* (redeemer).'**",
      culturalInsights: ["She essentially whispers: **'Boaz—YOU be the answer to your own prayer.'**—sparking the lineage straight to **King David and Jesus Christ.**"],
    },
    contextChips: [
      { label: "Kānāp = Wings ↔ Robe Hem", kind: "word", detail: "Exact Hebrew noun echoes prayer (2:12) directly into covenant marriage proposal (3:9)." },
      { label: "Gōʾēl = Family Champion", kind: "word", detail: "Levitical redeemer rescuing widowed foreigners out of destitution." },
    ],
    verseCommentary: [
      { ref: "Rut 2:12, 3:9", note: "Spreading a cloak corner over a woman was the classic **ancient covenant gesture of protection and marriage** (cf. Ezekiel 16:8.)." },
    ],
    featuredStrongs: ["H3671", "H1350", "H2617"],
    godCharacterRecap: {
      headline: "God Shelters Outsiders Under His Wings—Often Through Generous Human Hands",
      attributes: ["Refuge", "Redeemer", "Welcoming-Moabites", "Ḥesed-Filled"],
      summary: "God rarely drops solutions out of clouds alone; He delights to spread His protective *kānāp* over vulnerable people straight through the courage and generosity of *Boaz-like believers.*",
    },
    quiz: [
      {
        prompt: "Which Hebrew word binds Boaz's prayer (Ruth 2:12) directly to Ruth's midnight plea (Ruth 3:9)?",
        options: ["šālôm", "kānāp", "bārāʾ", "ḥesed"],
        correctIndex: 1,
        explanation: "In Ruth 2:12 Boaz prays she find refuge under God's kānāp ('wings'); in 3:9 Ruth repeats kānāp ('corner of your cloak'), inviting Boaz to answer his own prayer."
      },
      {
        prompt: "What biblical parallel echoes spreading a garment corner over someone as a covenant pledge of love?",
        options: ["Ezekiel 16:8", "Judges 16:15", "Jonah 2:7", "Amos 7:14"],
        correctIndex: 0,
        explanation: "In Ezekiel 16:8, Yahweh spreads the corner of His cloak over Israel as a covenant vow of protection and marriage—the exact gesture Ruth invokes."
      },
    ],
    reflectionPrompt: "Is there a prayer you've prayed *for* someone lately that God might actually be inviting *you* to help answer?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-1-hagah",
    slug: "scholar-psalm-1-ashre-hagah",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 38,
    title: "ʾAšrê, Hāgāh & Tôrāh in Psalm 1",
    subtitle: "Psalm 1:1–6—why 'meditating' sounds like a lion growling over prey.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Psalm 1:1–6", bookCode: "PSA", chapter: 1, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "Psalms Prologue / Wisdom Canon",
      date: "Gatekeeper to all 150 Psalms",
      author: "Anonymous Wisdom Poet",
      region: "Ancient Israel",
      setting: "Psalm 1 deliberately teaches **HOW to read the next 149 psalms**—not passively skimmed, but slowly savored aloud day and night.",
      archaeologyNote: "Watch **two pointed Hebrew gems**: **(1)** **ʾašrê** (H835, plural construct: **'Oh, the *multiplied happinesses* of..'**); **(2)** **hāgāh** (H1897, 'meditate') literally means **'murmur / mutter / hum aloud'**—even used of a **lion growling contentedly over prey** (Isa 31:4).",
      culturalInsights: ["Watch the **subtle downward slide in v. 1**: **walks** (counsel) → **stands** (path) → **sits** (seat of mockers)—sin always accelerates when left unchecked."],
    },
    contextChips: [
      { label: "Hāgāh = Murmur Aloud", kind: "word", detail: "Not empty-mind silence—chewing Scripture aloud like a lion savoring prey." },
      { label: "Walk → Stand → Sit", kind: "word", detail: "Progressive downward posture contrasting *planted* flourishing tree." },
    ],
    verseCommentary: [
      { ref: "Psa 1:3", note: "*Šāṯûl* ('planted') actually means **'deliberately transplanted beside irrigated canals'**—unshakable green leaves even during drought." },
    ],
    featuredStrongs: ["H835", "H1897", "H8451"],
    godCharacterRecap: {
      headline: "God's Wisdom Roots Fragile Lives Beside Ever-Flowing Streams",
      attributes: ["Blessing", "Life-Rooting", "Known-Way", "Just"],
      summary: "God doesn't force dry rules on reluctant slaves—He *transplants* hungry souls right beside running water so delight in His *tôrāh* bursts naturally into lasting seasonal fruit.",
    },
    quiz: [
      {
        prompt: "What vivid auditory meaning lies behind Hebrew *hāgāh* (H1897, 'meditate') in Psalm 1:2?",
        options: ["Emptying the mind in complete interior silence", "Murmuring Scripture aloud to savor its meaning", "Copying Torah scrolls briskly during morning hours", "Debating legal rulings beside the city elders"],
        correctIndex: 1,
        explanation: "Hebrew hāgāh (echoed in Joshua 1:8) literally means murmur or hum aloud—even used of a lion growling contentedly over prey in Isaiah 31:4."
      },
      {
        prompt: "What downward postural progression warns against drifting compromise in Psalm 1:1?",
        options: ["Runs, then stumbles, then falls beneath judgment", "Walks, then stands, then sits among mockers", "Speaks, then argues, then rules beside princes", "Hears, then forgets, then wanders into exile"],
        correctIndex: 1,
        explanation: "Psalm 1:1 traces a subtle downward posture—walking in counsel, standing in the way, and settling into the seat of scoffers."
      },
    ],
    reflectionPrompt: "Try *hāgāh*-ing one single verse aloud softly three times today—what detail wakes up when spoken?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-psa-19-raqia",
    slug: "scholar-psalm-19-tamin-torah",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 39,
    title: "Tāmîm & the Sixfold Torah Symphony",
    subtitle: "Psalm 19:7–11—mathematical rhythm, *yirʾaṯ YHWH* & soul-reviving craft",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Psalm 19:7–11", bookCode: "PSA", chapter: 19, startVerse: 7, endVerse: 11 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1000 BC",
      author: "David",
      region: "Jerusalem",
      setting: "In Hebrew, vv. 7–9 click with **clockwork poetic symmetry**: **6 identical lines**, each containing **(1) Noun of Scripture + (2) Adjective + (3) Life-giving verb**—with a **3 + 2 rhythmic beat** mirroring a heartbeat.",
      archaeologyNote: "Watch **tāmîm** (H8549, 'perfect/blameless'): the exact Torah word used for **unblemished Passover lambs**. Scripture isn't merely 'error-free'—it is **whole, complete, unmaimed**.",
      culturalInsights: ["Note **'reviving the soul'** (*mǝšîḇaṯ nāp̱eš*) literally translates **'turning the whole life back home / restoring exhausted breath.'**"],
    },
    contextChips: [
      { label: "6 Symmetric Lines", kind: "word", detail: "Deliberate poetic perfection mirroring God's flawless instruction." },
      { label: "Tāmîm = Whole / Unblemished", kind: "word", detail: "Same integrity term describing sacrificial wholeness—zero cracks." },
    ],
    verseCommentary: [
      { ref: "Psa 19:9", note: "Astonishingly, **'the fear (*yirʾāh*) of the LORD'** sits *right inside the Scripture synonyms*—teaching reverent awe comes straight from knowing the Word." },
    ],
    featuredStrongs: ["H8549", "H8451", "H3374"],
    godCharacterRecap: {
      headline: "God's Word Restores Exhausted Breath and Shines Brighter Than Refined Gold",
      attributes: ["Whole", "Trustworthy", "Radiant", "Soul-Restoring"],
      summary: "Nobody compares dry tax law to dripping honeycomb. Because Scripture radiates God's own flawless character, meeting Him on these pages brings joyful clarity and fresh breath.",
    },
    quiz: [
      {
        prompt: "What does Hebrew *tāmîm* (H8549, 'perfect') emphasize beyond mere accuracy in Psalm 19:7?",
        options: ["Concise brevity suited for quick memorization", "Unblemished wholeness and sound integrity", "Elevated diction reserved for temple priests", "Hidden numerical codes woven into Hebrew letters"],
        correctIndex: 1,
        explanation: "Hebrew tāmîm is the Torah term for unblemished sacrificial lambs—portraying Scripture as whole, complete, and unmaimed."
      },
      {
        prompt: "How many parallel Torah statements form the tightly symmetric heartbeat of vv. 7–9?",
        options: ["Four parallel lines", "Six symmetric lines", "Eight acrostic lines", "Twelve tribal lines"],
        correctIndex: 1,
        explanation: "Six tightly balanced lines form Psalm 19:7–9, each pairing a Scripture noun, an attribute, and a life-giving result."
      },
    ],
    reflectionPrompt: "Which of the six promised fruits (revived soul, wisdom, glad heart, bright eyes, endurance, rightness) do you crave today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-pro-1-yirah",
    slug: "scholar-proverbs-1-yirat-yhwh",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 40,
    title: "Yirʾaṯ YHWH & Rēʾšîṯ Daʿaṯ",
    subtitle: "Proverbs 1:1–7—why 'beginning' (*rēʾšîṯ*) echoes Genesis 1:1.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Proverbs 1:1–7", bookCode: "PRO", chapter: 1, startVerse: 1, endVerse: 7 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 950 BC",
      author: "Solomon",
      region: "Israelite Royal Court",
      setting: "Ancient Israel didn't split 'secular science' from 'sacred faith'. Proverbs opens by declaring **all genuine reality begins at one single keystone: *yirʾaṯ YHWH*.**",
      archaeologyNote: "Check **rēʾšîṯ** (H7225, 'beginning')—it is the **exact opening word of the entire Bible (`bǝrēʾšîṯ`, Genesis 1:1)** It means not merely *step #1 you outgrow*, but **the supreme governing principle / firstfruits.**",
      culturalInsights: ["Note **five stacked synonyms** in vv. 2–4: *ḥokmāh* (skill), *mûsār* (training/discipline), *bînāh* (discernment), *ʿormāh* (shrewdness), *mǝzimmāh* (wise foresight)—none runs well without reverent awe."],
    },
    contextChips: [
      { label: "Rēʾšîṯ = Gen 1:1 Echo", kind: "word", detail: "The keystone—never a kindergarten rung you leave behind." },
      { label: "Yirʾāh = Reverent Awe", kind: "word", detail: "Loving awe honoring reality's Maker—never cringing terror." },
    ],
    verseCommentary: [
      { ref: "Pro 1:7", note: "What distinguishes a **fool** (*ʾĕwîl*) in Proverbs? Never low IQ—it is **moral arrogance** despising correction and refusing to listen." },
    ],
    featuredStrongs: ["H3374", "H7225", "H2451"],
    godCharacterRecap: {
      headline: "God Anchors True Intelligence in Humble, Teachable Awe Before Him",
      attributes: ["All-Wise", "Reality-Maker", "Patient-Trainer", "Accessible"],
      summary: "Even brilliant minds drift sideways when divorced from awe of God. True wisdom starts—and stays—in teachable wonder before the Maker who designed every atom.",
    },
    quiz: [
      {
        prompt: "Which monumental first verse of the Bible shares the exact Hebrew word *rēʾšîṯ* (H7225)?",
        options: ["Genesis 1:1", "Exodus 20:1", "Psalm 23:1", "Deuteronomy 6:4"],
        correctIndex: 0,
        explanation: "Proverbs 1:7 echoes Genesis 1:1's opening word bǝrēʾšîṯ ('in the beginning'), treating reverent awe of YHWH as reality's governing keystone."
      },
      {
        prompt: "How does Proverbs 1:7 diagnose 'foolishness' (*ʾĕwîl*)?",
        options: ["Struggling with complex trade calculations", "Despising wisdom and refusing correction", "Hesitating before offering quick public advice", "Asking honest questions in the city gate"],
        correctIndex: 1,
        explanation: "In Proverbs, the fool (ʾĕwîl) is diagnosed morally rather than intellectually—untaught arrogance that resists wise discipline (mûsār)."
      },
    ],
    reflectionPrompt: "Where do you sense a tiny flash of pride resisting healthy *mûsār* (correction/mentoring)?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-ecc-1-hevel",
    slug: "scholar-ecclesiastes-1-hevel-vapor",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 41,
    title: "Heḇel ('Vapor / Breath') — Not 'Meaningless'",
    subtitle: "Ecclesiastes 1:1–11—how one mistranslated word hijacked an entire book.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Ecclesiastes 1:1–11", bookCode: "ECC", chapter: 1, startVerse: 1, endVerse: 11 }],
    historicalContext: {
      era: "Monarchy / Wisdom Literature",
      date: "c. 935 BC (or Second Temple compilation)",
      author: "Qoheleth ('The Teacher / Assembler')",
      region: "Jerusalem",
      setting: "Modern English Bibles flatten Hebrew **heḇel** (H1892, appearing **38 times.**) into bleak *'meaningless.'* or *'vanity.'*—making Solomon sound like a depressed nihilist.",
      archaeologyNote: "Check the **literal root**: **heḇel** simply means **'vapor / morning mist / winter breath in cold air.'** (Remarkably, it is also **Abel's name** in Genesis 4—a brief life gone in a puff.)",
      culturalInsights: ["Life *isn't* pointless—it is **misty, fleeting, and impossible to trap in your fist.** Trying to grab vapor (*'chasing the wind'*) frustrates idolaters; **enjoying each brief breath as God's gift sets you free.**"],
    },
    contextChips: [
      { label: "Heḇel = Cold-Air Breath", kind: "word", detail: "Real for a second, un-graspable forever—not 'zero value.'" },
      { label: "Abel's Name = Heḇel", kind: "word", detail: "Subtle Genesis 4 echo reminding us mortality makes every moment precious." },
    ],
    verseCommentary: [
      { ref: "Ecc 1:3", note: "Watch **yitrôn** ('gain / net profit left over after death')—every earthly trophy evaporates unless anchored beyond the sun." },
    ],
    featuredStrongs: ["H1892", "H2451", "H5769"],
    godCharacterRecap: {
      headline: "God Frees Us From Clutching Smoke—Inviting Joy Inside Every Fleeting Gift",
      attributes: ["Eternal", "Gift-Giver", "Honest", "Grounding"],
      summary: "Ecclesiastes isn't despair—it's surgical honesty clearing away fake permanence so we finally savor bread, laughter, work, and love as passing gifts straight from the eternal God.",
    },
    quiz: [
      {
        prompt: "What concrete physical reality does Hebrew *heḇel* (H1892) literally denote?",
        options: ["A dry cistern emptied by summer heat", "A puff of vapor or fleeting morning mist", "A heavy anchor dragged through shallow mud", "A shattered clay lamp beyond repair"],
        correctIndex: 1,
        explanation: "Hebrew heḇel literally means vapor or winter breath—real and briefly visible, yet impossible to trap permanently inside your fist."
      },
      {
        prompt: "Which Genesis 4 character literally shares the exact Hebrew name *Heḇel*?",
        options: ["Cain", "Abel", "Seth", "Enoch"],
        correctIndex: 1,
        explanation: "Abel's Hebrew name is literally Heḇel, poignantly foreshadowing the brevity and fragility of mortal life."
      },
    ],
    reflectionPrompt: "What 'morning mist' (status, youth, plans) have you been exhausting yourself trying to lock in a jar?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-isa-40-nacham",
    slug: "scholar-isaiah-40-nachamu-dabar",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 42,
    title: "Naḥămû Naḥămû & Dǝḇar ʾĔlōhênû",
    subtitle: "Isaiah 40:1–8—doubled Piel imperative & the eternal Word (1 Pet 1:24–25).",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Isaiah 40:1–8", bookCode: "ISA", chapter: 40, startVerse: 1, endVerse: 8 }],
    historicalContext: {
      era: "Exile Preview / Comfort Oracles",
      date: "c. 700 BC",
      author: "Isaiah",
      region: "Jerusalem → Judean Desert Highway",
      setting: "Opening Part II of Isaiah ('the Book of Comfort', chs 40–66), heaven's courtroom shifts dramatically from forceful exile warnings to **tender, doubled Piel comfort.**",
      archaeologyNote: "Watch **Hebrew syntax**: **`נַחֲמוּ נַחֲמוּ עַמִּי`** (*naḥămû, naḥămû ʿammî* — **doubled plural Piel imperative of *nāḥam*, H5162.**). Notice God doesn't whisper passively—He **passionately commands messengers to pour comfort over *MY* people.**",
      culturalInsights: ["Check **1 Peter 1:24–25**: Peter quotes Isaiah 40:6–8 directly and adds one electrifying gloss—**'And *THIS* word (*dāḇār*, H1697) is the Gospel preached to you.'**"],
    },
    contextChips: [
      { label: "Doubled Piel Imperative", kind: "word", detail: "'Comfort, comfort.'—urgent, tender intensity ending exile's hard labor." },
      { label: "1 Pet 1:25 Gospel Link", kind: "word", detail: "Empires wilt like desert grass; the *dāḇār* of God stands forever (*ʿōlām*)." },
    ],
    verseCommentary: [
      { ref: "Isa 40:2", note: "Hebrew *'speak **to the heart**'* (*dabbǝrû ʿal-lēḇ*) is the exact tender phrase of **courtship & reconciliation** (cf. Hosea 2:14.)—God woos battered exiles home." },
    ],
    featuredStrongs: ["H5162", "H1697", "H5769"],
    godCharacterRecap: {
      headline: "God Speaks Tenderness Straight to Wounded Hearts With an Unwithering Word",
      attributes: ["Comforting", "Possessing-Us", "Everlasting-Word", "Pardoning"],
      summary: "When we feel dried out like scorched spring wildflowers, God orders heaven itself to shout **'Comfort, comfort.'**—anchoring trembling hearts in a Word that never turns brittle.",
    },
    quiz: [
      {
        prompt: "What tender relational idiom sits behind Hebrew *dabbǝrû ʿal-lēḇ* ('speak tenderly') in Isaiah 40:2?",
        options: ["Addressing an exiled nation with formal court decrees", "Speaking to the heart in tender courtship language", "Delivering military orders to watchmen on the wall", "Reciting covenant curses aloud before the assembly"],
        correctIndex: 1,
        explanation: "Hebrew dabbǝrû ʿal-lēḇ literally means 'speak to the heart,' the warm idiom of reconciliation and courtship seen also in Hosea 2:14."
      },
      {
        prompt: "How does 1 Peter 1:25 explicitly identify Isaiah 40:8's 'word of our God that endures forever'?",
        options: ["The Gospel preached to believers", "The Mosaic stone tablets of Sinai", "The royal decrees issued from Babylon", "The temple songs composed by David"],
        correctIndex: 0,
        explanation: "1 Peter 1:24–25 cites Isaiah 40:6–8 directly and adds: 'And this word is the good news that was preached to you.'"
      },
    ],
    reflectionPrompt: "Where do you need God to 'speak straight to your heart' instead of merely reminding you of obligations?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-hos-2-aras",
    slug: "scholar-hosea-2-aras-betrothal",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 43,
    title: "ʾĀraś × 3: Betrothed in Ṣedeq & Ḥesed",
    subtitle: "Hosea 2:14–20—turning Achor ('Trouble') into a glowing Door of Hope.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Hosea 2:14–20", bookCode: "HOS", chapter: 2, startVerse: 14, endVerse: 20 }],
    historicalContext: {
      era: "Divided Kingdom",
      date: "c. 750 BC",
      author: "Hosea",
      region: "Northern Israel / Valley of Achor",
      setting: "After devastating betrayal symbolized by Gomer's unfaithfulness, God doesn't draw up bitter divorce papers—He **lures His broken bride back into the honeymoon wilderness.**",
      archaeologyNote: "Watch the **striking triple Hebrew hammer** in vv. 19–20: **`אֵרַשְׂתִּיךְ`** (**ʾāraś**, H781, **'I will betroth you.'**)—repeated **THREE TIMES**, paying the bride-price **not in silver**, but in **righteousness, justice (*mišpāṭ*), steadfast love (*ḥesed*), compassion, and faithfulness.**",
      culturalInsights: ["**Valley of Achor** (literally *'Valley of Trouble'*, Joshua 7's site of Achan's tragic disgrace.) is famously renamed **'a Door of Hope.'**"],
    },
    contextChips: [
      { label: "ʾĀraś × 3 = Permanent Vow", kind: "word", detail: "God pays the bridal dowry with His *own* covenant character." },
      { label: "Achor → Door of Hope", kind: "geography", detail: "Turns Israel's worst valley of shame straight into a honeymoon doorway." },
    ],
    verseCommentary: [
      { ref: "Hos 2:16", note: "Sharp pun. Israel will stop calling God **Baʿălî** (*'My Master / Baal.'*) and whisper **ʾÎšî** (*'My Husband.'*)—warm love replacing slave dread." },
    ],
    featuredStrongs: ["H781", "H2617", "H4941"],
    godCharacterRecap: {
      headline: "God Re-Betroths Unfaithful People Using His Own Righteousness as the Ring",
      attributes: ["Pursuing", "Covenant-Husband", "Shame-Transforming", "Faithful"],
      summary: "Nobody else brings a wedding ring to the exact valley where they were betrayed. Yet God turns *Trouble* into *Hope*—pledging His own justice and *ḥesed* so we truly know Him.",
    },
    quiz: [
      {
        prompt: "What remarkable dowry / bride-price does God pledge three times in Hosea 2:19–20?",
        options: ["Choice flocks and terraced vineyards across Samaria", "Righteousness, justice, ḥesed, mercy, and faithfulness", "Walled cities rebuilt along the fertile Jezreel plain", "Gold vessels restored from surrounding imperial treasuries"],
        correctIndex: 1,
        explanation: "Repeating ʾāraś ('I will betroth you') three times, God pays the bride-price not in silver but with His own enduring covenant character."
      },
      {
        prompt: "What historic valley of disgrace (Joshua 7) does God transform into a 'door of hope' (v. 15)?",
        options: ["Valley of Achor", "Kidron Valley", "Valley of Elah", "Valley of Hinnom"],
        correctIndex: 0,
        explanation: "Achor ('Trouble,' the site of Achan's disgrace in Joshua 7) is reversed into a glowing 'door of hope' in Hosea 2:15."
      },
    ],
    reflectionPrompt: "What 'Valley of Achor' failure needs God's surprising promise to turn it into a Door of Hope?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-hab-2-emunah",
    slug: "scholar-habakkuk-2-tsaddiq-emunah",
    track: "scholar",
    unit: "Unit 5: Hebrew Lexicography, Poetics & ANE Context",
    order: 44,
    title: "Ṣaddîq Be-ʾĕmûnāṯô: Habakkuk 2:4 in the NT",
    subtitle: "Habakkuk 2:2–4—how 1 short watchtower line sparked Romans, Galatians & Hebrews.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Habakkuk 2:2–4", bookCode: "HAB", chapter: 2, startVerse: 2, endVerse: 4 }],
    historicalContext: {
      era: "Divided Kingdom / Neo-Babylonian Rise",
      date: "c. 609–605 BC",
      author: "Habakkuk",
      region: "Jerusalem Watchtower",
      setting: "Shocked that God would use brutal Babylon to discipline Judah, Habakkuk climbs a stone watchtower refusing to budge until God replies—and receives **three tiny Hebrew words that ignited the Reformation.**",
      archaeologyNote: "Inspect **ṣaddîq** (H6662, *righteous one*) + **ʾĕmûnāh** (H530, *steadfast trust / loyalty / faithfulness*): **Rom 1:17** emphasizes *the righteous* by faith; **Gal 3:11** stresses *by faith* (not law); **Heb 10:38** stresses *shall live* (patient endurance) All three mine this one diamond.",
      culturalInsights: ["Write it **large on clay tablets** so even a **running herald** can read it at full sprint without tripping."],
    },
    contextChips: [
      { label: "3 NT Pillars From 1 Verse", kind: "word", detail: "Rom 1:17 · Gal 3:11 · Heb 10:38 each spotlight a distinct facet of Hab 2:4." },
      { label: "ʾĔmûnāh = Steady Trust", kind: "word", detail: "Related to 'Amen!'—unwavering trust held firm even while timelines delay." },
    ],
    verseCommentary: [
      { ref: "Hab 2:3–4", note: "Babylon's **puffed-up soul** (*ʿuppǝlāh*) collapses under ego; the righteous one survives solely by *rock-solid trust* in God's exact appointed hour." },
    ],
    featuredStrongs: ["H6662", "H530", "H3068"],
    godCharacterRecap: {
      headline: "Even When Evil Looks Huge, God's Appointed Rescue Never Arrives Late",
      attributes: ["Faithful", "Timely", "Just", "Faith-Sustaining"],
      summary: "Habakkuk teaches faith isn't ignoring cruel headlines—it is carving God's promise deep on tablets and breathing steady trust until the righteous King steps right on schedule.",
    },
    quiz: [
      {
        prompt: "Which three New Testament epistles quote Habakkuk 2:4 as a central theological anchor?",
        options: ["1 John, 2 John, and Jude", "Romans, Galatians, and Hebrews", "James, 1 Peter, and 2 Peter", "Ephesians, Colossians, and Titus"],
        correctIndex: 1,
        explanation: "Romans 1:17, Galatians 3:11, and Hebrews 10:38 each mine a distinct facet of Habakkuk 2:4—righteousness, faith, and enduring life."
      },
      {
        prompt: "Why does God command Habakkuk to write the vision plainly on tablets (v. 2)?",
        options: ["So temple singers could chant it in rotation", "So a herald can read it plainly while running", "So scribes could store it inside sealed clay jars", "So foreign merchants could translate it into Aramaic"],
        correctIndex: 1,
        explanation: "Engraving the oracle plainly on tablets ensures urgent hope can be grasped effortlessly and carried swiftly to weary people."
      },
    ],
    reflectionPrompt: "In seasons when justice seems 'to linger' (v. 3), what helps you wait faithfully instead of puffing up in cynicism?",
    unlocksFieldGuideIds: [],
  },

  // ─── Unit 6: Advanced Greek Syntax, Christology & Exegesis ───
  {
    id: "sch-mat-6-epiousios",
    slug: "scholar-matthew-6-epiousios-bread",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 45,
    title: "Epiousios: The Lord's Prayer Mystery Word",
    subtitle: "Matthew 6:9–13—Greek's most famous *hapax legomenon* & Aramaic *ḥôḇāʾ*.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Matthew 6:9–13", bookCode: "MAT", chapter: 6, startVerse: 9, endVerse: 13 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 28",
      author: "Matthew",
      region: "Galilean Hillside",
      setting: "Church father Origen famously marveled that **epiousios** (G1967, translated *'daily'*) **never existed anywhere in prior Greek literature**—Matthew & Luke preserve the *sole surviving uses.*",
      archaeologyNote: "Two leading scholarly derivations enrich prayer: **(1)** *epi + ousia* = **'necessary for existence / sustenance'**; **(2)** *epi + ienai* = **'for the coming day'** (echoing **today's manna + future Kingdom feast.**).",
      culturalInsights: ["Check **opheilēmata** (G3783, *'debts'* in Matthew vs. *sins* in Luke): underlying Aramaic **ḥôḇāʾ** holds **both moral sin AND financial debt.**—linking forgiving wrongs straight to Leviticus Jubilee mercy."],
    },
    contextChips: [
      { label: "Epiousios = Ultimate Hapax", kind: "word", detail: "Found nowhere earlier in Homer, Plato, or Aristotle—possibly coined for Jesus' prayer." },
      { label: "Aramaic Ḥôḇāʾ = Debt/Sin", kind: "word", detail: "Why Matthew writes 'debts' while Luke writes 'sins'—both reflect Jesus' exact phrase." },
    ],
    verseCommentary: [
      { ref: "Mat 6:9–10", note: "Note the **inverted pyramid**: three **'Your'** petitions (*Name, Kingdom, Will*) center God's glory *before* three **'us'** petitions (*bread, pardon, rescue*)." },
    ],
    featuredStrongs: ["G1967", "G3783", "G932"],
    godCharacterRecap: {
      headline: "The Cosmic King Teaches Us to Pray 'Our Father'—Trusting Him for Tomorrow's Loaf",
      attributes: ["Heavenly-Father", "Hallowed", "Daily-Provider", "Debt-Forgiver"],
      summary: "Even the grammar of Jesus' prayer guards our sanity: *give us just enough **epiousios** bread for the day ahead*, freeing anxious hearts from hoarding ten years of imaginary crises.",
    },
    quiz: [
      {
        prompt: "What makes the Greek adjective *epiousios* (G1967) extraordinarily rare among NT words?",
        options: ["It shifts unpredictably between Hebrew and Latin roots", "It appears nowhere in surviving Greek before this prayer", "It is the sole compound adjective carrying a dual ending", "It functions exclusively in future-tense royal decrees"],
        correctIndex: 1,
        explanation: "Origen remarked that epiousios ('daily') never appears in prior surviving Greek literature, leaving Matthew and Luke as our earliest witnesses."
      },
      {
        prompt: "What Aramaic word explains why Matthew says 'debts' (*opheilēmata*) while Luke says 'sins'?",
        options: ["ḥôḇāʾ", "malkûṯāʾ", "šəlāmāʾ", "ʾabbāʾ"],
        correctIndex: 0,
        explanation: "Aramaic ḥôḇāʾ naturally encompasses both financial debt and moral sin, explaining why Matthew writes 'debts' (opheilēmata) while Luke writes 'sins.'"
      },
    ],
    reflectionPrompt: "Pray Matthew 6:9–13 slowly pausing at *'Your Name… Your Kingdom… Your Will'* before mentioning your own list.",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-mat-11-zygos",
    slug: "scholar-matthew-11-zygos-anapausis",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 46,
    title: "Zygos, Chrēstos & Anapausis",
    subtitle: "Matthew 11:28–30—well-fitted carpentry yokes & Jeremiah 6:16 soul-rest.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Matthew 11:28–30", bookCode: "MAT", chapter: 11, startVerse: 28, endVerse: 30 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 28",
      author: "Matthew",
      region: "Galilee (Chorazin / Capernaum)",
      setting: "In first-century Judaism, rabbis called their system of Torah interpretation their **'yoke'** (*ʿōl*, Greek **zygos**, G2218)—and proud experts piled heavy legal burdens onto exhausted villagers (Matt 23:4).",
      archaeologyNote: "Watch **chrēstos** (G5543, translated *'easy'*): it rarely means 'effortless'. Rather it means **'kind, well-fitting, non-chafing'**—remember Jesus worked years as a **tektōn** (Nazareth craftsman) carving custom wooden ox yokes that *fit comfortably*.",
      culturalInsights: ["And **'rest for your souls'** (**anapausis**, G373) quotes **Jeremiah 6:16 verbatim**—promising the true Sabbath calm humans searched for centuries."],
    },
    contextChips: [
      { label: "Chrēstos = Custom-Fitted", kind: "word", detail: "Not zero effort—a *kind, tailored* yoke paired beside the stronger Ox (Jesus)." },
      { label: "Heart Reveal (v. 29)", kind: "word", detail: "The only place in all four Gospels Jesus explicitly describes His own *heart*." },
    ],
    verseCommentary: [
      { ref: "Mat 11:29", note: "Jesus invites *exhausted* people—**not** impressive winners—straight into His own core personality: **'gentle (*praÿs*) and humble (*tapeinos*) in heart.'**" },
    ],
    featuredStrongs: ["G2218", "G5543", "G373"],
    godCharacterRecap: {
      headline: "Jesus Himself Is Gentle & Lowly—Turning Crushing Burdens Into Soul-Rest",
      attributes: ["Gentle-Hearted", "Humble", "Rest-Giving", "Custom-Fitting"],
      summary: "If every voice around you shouts 'perform harder.', listen closely to the only self-portrait Jesus ever painted of His own heart: **gentle, humble, and eager to carry the heavy end of your yoke.**",
    },
    quiz: [
      {
        prompt: "What nuance distinguishes Greek *chrēstos* (G5543, 'easy') in Jesus' yoke metaphor?",
        options: ["Effortless living free from moral obligation", "Well-fitting, custom-shaped, and genuinely kind", "Symbolic rest replacing all daily labor", "Lightweight wood carried only during youth"],
        correctIndex: 1,
        explanation: "Greek chrēstos means well-fitting, useful, and kind—not chafing the neck, evoking a shared double-yoke where Jesus carries the real load."
      },
      {
        prompt: "Which Old Testament prophet does Jesus echo in promising 'rest for your souls'?",
        options: ["Jeremiah 6:16", "Isaiah 30:15", "Daniel 8:17", "Zechariah 9:9"],
        correctIndex: 0,
        explanation: "Promising 'rest for your souls,' Jesus directly echoes Jeremiah 6:16, presenting Himself as the good ancient path."
      },
    ],
    reflectionPrompt: "What chafing 'yoke' of perfectionism or approval needs trading for Jesus' gentle, shared harness?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-mat-28-matheteuo",
    slug: "scholar-matthew-28-matheteuo-imperative",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 47,
    title: "One Main Imperative: Mathēteusate",
    subtitle: "Matthew 28:18–20—syntax of the Great Commission & singular Trinity *onoma*",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Matthew 28:18–20", bookCode: "MAT", chapter: 28, startVerse: 18, endVerse: 20 }],
    historicalContext: {
      era: "Life of Christ / Ascension",
      date: "c. AD 30",
      author: "Matthew",
      region: "Galilean Mountain",
      setting: "In English, 'Go, make, baptize, teach' sounds like four equal commands. **Original Greek syntax reveals one blazing centerpiece.**",
      archaeologyNote: "Check the grammar. Only **one verb is an Imperative**: **`μαθητεύσατε`** (**mathēteusate**, G3100, **'make disciples.'**). The other three (*poreuthentes* 'as you go', *baptizontes* 'baptizing', *didaskontes* 'teaching') are **supporting participles** unpacking *HOW* we disciple.",
      culturalInsights: ["And watch the striking **Trinitarian grammar** in v. 19: **`εἰς τὸ ὄνομα`** (**'into the *NAME*'**—**SINGULAR *onoma*, G3686.**)—one single divine Name shared equally by **Father, Son, and Holy Spirit.**"],
    },
    contextChips: [
      { label: "1 Imperative + 3 Participles", kind: "word", detail: "The heartbeat isn't merely 'go travel'—it is **making lifelong learners of Jesus.**" },
      { label: "Singular 'Onoma' (Trinity)", kind: "word", detail: "One divine Name—not three separate gods or names." },
    ],
    verseCommentary: [
      { ref: "Mat 28:18, 20", note: "Note the **all × 4 sandwich**: *all* authority → *all* nations → *all* I commanded → *all* the days ('always', literally *'every single day.'*)." },
    ],
    featuredStrongs: ["G3100", "G3686", "G1411"],
    godCharacterRecap: {
      headline: "The All-Authoritative King Promises His Presence Every Single Day of the Mission",
      attributes: ["All-Authoritative", "Triune", "Global-Sending", "Always-With-Us"],
      summary: "The mission never rests on anxious human charisma. Framed between Jesus' absolute authority and His daily *Immanuel* promise, ordinary learners joyfully invite all nations home.",
    },
    quiz: [
      {
        prompt: "Which verb stands as the **single main imperative** in Greek throughout Matthew 28:19–20?",
        options: ["Go", "Make disciples", "Baptize", "Teach"],
        correctIndex: 1,
        explanation: "Mathēteusate ('make disciples,' G3100) is the sole finite imperative in Matthew 28:19–20; 'going,' 'baptizing,' and 'teaching' are supporting participles."
      },
      {
        prompt: "What vital Trinitarian clue sits in the Greek noun *onoma* ('Name') in v. 19?",
        options: ["It uses a plural noun naming three separate titles", "Singular onoma marks one shared divine Name", "It omits the noun entirely, leaving an implied verb", "It borrows a neuter participle from the Septuagint"],
        correctIndex: 1,
        explanation: "Singular onoma ('the Name') unites Father, Son, and Holy Spirit inside one shared divine identity right at the climax of Matthew."
      },
    ],
    reflectionPrompt: "How does 'as you go' widen mission straight into your ordinary job, neighborhood, and friendships?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-luk-1-charitoo",
    slug: "scholar-luke-1-kecharitomene-grace",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 48,
    title: "Kecharitōmenē: Highly Favored by Grace",
    subtitle: "Luke 1:26–38—perfect passive participle linking Nazareth straight to Ephesians 1:6.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Luke 1:26–38", bookCode: "LUK", chapter: 1, startVerse: 26, endVerse: 38 }],
    historicalContext: {
      era: "Life of Christ (Birth Narrative)",
      date: "c. 6–5 BC",
      author: "Luke",
      region: "Nazareth (tiny ~400-person village!)",
      setting: "Gabriel bypasses marble Jerusalem and Rome's senate entirely—greeting a humble teenage village girl with an **extraordinarily rare Greek verb form.**",
      archaeologyNote: "**Kecharitōmenē** (G5487, Perfect Passive Participle of *charitoō*, root *charis* = **grace**.) occurs **only TWICE in the entire New Testament**: right here over Mary (**Luke 1:28**), and over **all believers in Christ (Ephesians 1:6: 'grace He *freely bestowed* on us.')**.",
      culturalInsights: ["The **passive voice** is pure Gospel gold: grace is **RECEIVED from God's generous hand**, never earned by human merit—making Mary the **shining model of every humble disciple.**"],
    },
    contextChips: [
      { label: "Charitoō × 2 in Whole NT", kind: "word", detail: "Luke 1:28 (Mary) + Eph 1:6 (every believer in the Beloved.)—pure received grace." },
      { label: "Doulē = Willing Servant", kind: "culture", detail: "Mary's brave 'May it be to me' echoes the humble trust of every faithful heart." },
    ],
    verseCommentary: [
      { ref: "Luk 1:35", note: "**'Overshadow'** (*episkiasei*) uses the **exact LXX verb for God's Shekinah glory cloud filling the Tabernacle** (Exod 40:35.)—Mary carries the living Tabernacle." },
    ],
    featuredStrongs: ["G5487", "G5485", "G4151"],
    godCharacterRecap: {
      headline: "God Turns Ordinary Villages Into Sanctuaries of Freely Given Grace",
      attributes: ["Grace-Bestowing", "Humble-Choosing", "Promise-Fulfilling", "Impossible-Doing"],
      summary: "From *kecharitōmenē* in Nazareth to *epiousios* in Galilee, heaven keeps rewriting human pride: *'Nothing is impossible with God.'*",
    },
    quiz: [
      {
        prompt: "What is the *only other* New Testament verse using the rare verb *charitoō* (G5487)?",
        options: ["Ephesians 1:6", "Romans 16:20", "Acts 2:17", "Revelation 22:1"],
        correctIndex: 0,
        explanation: "Ephesians 1:6 uses the exact verb charitoō ('grace He freely bestowed on us in the Beloved'), showing Mary and believers share the same favoring grace."
      },
      {
        prompt: "Which Old Testament Tabernacle image hides inside 'will overshadow you' (Luke 1:35)?",
        options: ["The golden lampstand burning through the night", "The glory cloud settling over the Tabernacle", "The bronze laver positioned beside the entrance curtain", "The carved almond blossoms adorning the priestly staff"],
        correctIndex: 1,
        explanation: "Greek episkiazō ('overshadow') mirrors the LXX of Exodus 40:35 where God's Shekinah glory cloud settled upon the Tabernacle."
      },
    ],
    reflectionPrompt: "How does knowing grace is *passive* (received, never manufactured) invite Mary-like courage when God interrupts your plans?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-10-ego-eimi",
    slug: "scholar-john-10-kalos-poimen",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 49,
    title: "Ho Poimēn ho Kalos & Voluntary Tithēmi",
    subtitle: "John 10:11–18—doubled article syntax & 5× active surrender of life.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 10:11–18", bookCode: "JHN", chapter: 10, startVerse: 11, endVerse: 18 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 29",
      author: "John the Apostle",
      region: "Jerusalem Temple",
      setting: "In Greek, **ὁ ποιμὴν ὁ καλός** repeats the definite article (**'THE Shepherd, THE *noble/beautiful* One.'**)—setting Jesus worlds above Ezekiel 34's greedy hired hands.",
      archaeologyNote: "Watch **kalos** (G2570) vs. *agathos*: *kalos* gleams with **moral nobility, splendor, and beauty**—there is something breathtakingly attractive about a King who dies *for* His sheep.",
      culturalInsights: ["Check the verb **tithēmi** (G5087, **'I lay down'** My life)—it repeats **FIVE TIMES**, culminating in v. 18: **'no one takes it from Me—I lay it down *of My own accord.*'** Calvary wasn't a tragedy; it was a sovereign rescue."],
    },
    contextChips: [
      { label: "Kalos = Noble / Beautiful", kind: "word", detail: "Not merely competent—radiantly heroic self-giving love." },
      { label: "Tithēmi × 5 (Voluntary)", kind: "word", detail: "Jesus actively lays His life down—and holds power (*exousia*) to take it up again." },
    ],
    verseCommentary: [
      { ref: "Jhn 10:16", note: "**'Other sheep'** widens Israel's fold straight to *Gentiles*—one united global flock listening to **one Shepherd's voice.**" },
    ],
    featuredStrongs: ["G4166", "G2570", "G5087"],
    godCharacterRecap: {
      headline: "Nobody Stole Jesus' Life—The Noble Shepherd Gave It Freely Out of Love",
      attributes: ["Noble-Shepherd", "Voluntary-Savior", "Intimate-Knower", "Unifying"],
      summary: "Hired hands bolt the moment wolves howl; our Good Shepherd stood squarely in the doorway and laid His own life down deliberately—knowing every sheep by name.",
    },
    quiz: [
      {
        prompt: "What crucial truth about the cross does repeating the active verb *tithēmi* 5× in John 10:11–18 stress?",
        options: ["He was overtaken reluctantly by unexpected arrest", "He laid down His life voluntarily by His own authority", "Roman officials dictated the timing of His death", "His flock abandoned Him before Passover week began"],
        correctIndex: 1,
        explanation: "Repeating the active verb tithēmi ('lay down') five times stresses Jesus' complete sovereignty—no one takes His life from Him."
      },
      {
        prompt: "Who are the 'other sheep that are not of this sheep pen' (v. 16)?",
        options: ["Angelic hosts serving outside earthly synagogues", "Gentile believers gathered into one united flock", "Secret disciples hidden in distant Judean caves", "Roman centurions guarding the temple courtyard"],
        correctIndex: 1,
        explanation: "The 'other sheep' point to Gentile believers from all nations united alongside Israel around one Good Shepherd's voice."
      },
    ],
    reflectionPrompt: "How does knowing *nobody forced Jesus* onto the cross deepen quiet trust inside your heart today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-act-2-koinonia",
    slug: "scholar-acts-2-koinonia-proskartereo",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 50,
    title: "Proskartereō & Koinōnia in Acts 2:42",
    subtitle: "Habitual imperfect verbs & the four definite articles shaping real church.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Acts 2:42–47", bookCode: "ACT", chapter: 2, startVerse: 42, endVerse: 47 }],
    historicalContext: {
      era: "Early Church",
      date: "c. AD 30 (Post-Pentecost)",
      author: "Luke",
      region: "Jerusalem Temple & House Churches",
      setting: "After 3,000 baptized converts poured in on Pentecost, how did they avoid collapsing into shallow crowd hype? **One pointed verse maps their DNA.**",
      archaeologyNote: "Greek **proskartereō** (G4342, **'kept devoting themselves'**) stands in the **Periphrastic Imperfect Tense** (`ἦσαν δὲ προσκαρτεροῦντες`)—persistent, stubbornly loyal daily rhythm, *never* a one-week conference high.",
      culturalInsights: ["Watch **four pillars**: **(1)** apostles' teaching, **(2)** *tē koinōnia* (G2842, **'THE fellowship / shared partnership'**), **(3)** **THE** breaking of bread (Communion.), **(4)** **THE** prayers."],
    },
    contextChips: [
      { label: "Periphrastic Imperfect", kind: "word", detail: "Sustained, habitual stick-to-it devotion week after week." },
      { label: "Koinōnia = Costly Sharing", kind: "word", detail: "Far deeper than coffee & donuts—shared purses, homes, burdens & joy." },
    ],
    verseCommentary: [
      { ref: "Act 2:46–47", note: "Note the **two-space rhythm**: *publicly* inside the Temple courts + *intimately* house to house around joyful meals." },
    ],
    featuredStrongs: ["G4342", "G2842", "G2588"],
    godCharacterRecap: {
      headline: "God Turns Strangers Into Devoted, Generous, Glad-Hearted Family",
      attributes: ["Community-Forging", "Generous", "Joy-Filling", "Adding-Daily"],
      summary: "Notice nobody manipulated crowds with clever marketing—the Lord Himself simply kept adding new believers daily as watching neighbors tasted sincere, glad-hearted *koinōnia.*",
    },
    quiz: [
      {
        prompt: "What does the Greek **Imperfect verb construction** *ēsan proskarterountes* (G4342) convey?",
        options: ["A brief, intensive week following Pentecost", "Steadfast, continuous devotion day after day", "A reluctant obligation imposed by the apostles", "An isolated custom later discontinued in Antioch"],
        correctIndex: 1,
        explanation: "The periphrastic imperfect ēsan proskarterountes depicts steady, ongoing, habitual devotion to teaching, fellowship, meals, and prayer."
      },
      {
        prompt: "How does biblical *koinōnia* (G2842) run deeper than casual socializing?",
        options: ["Warm casual conversation shared after formal liturgy", "Deep partnership sharing life, resources, and burdens", "Silent meditative gathering observed strictly at dawn", "Structured administrative councils overseeing charity funds"],
        correctIndex: 1,
        explanation: "Biblical koinōnia denotes real, costly partnership and common ownership—making invisible grace tangibly visible."
      },
    ],
    reflectionPrompt: "Which of Acts 2:42's four anchors (Scripture teaching, costly *koinōnia*, Lord's Table, shared prayers) needs fresh investment in your life?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-5-eirene",
    slug: "scholar-romans-5-dikaioo-prosagoge",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 51,
    title: "Dikaiōthentes & Prosagōgē Royal Access",
    subtitle: "Romans 5:1–5—settled aorist acquittal & personal introduction to the King.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Romans 5:1–5", bookCode: "ROM", chapter: 5, startVerse: 1, endVerse: 5 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Paul opens the grand blessings of justification with **three notable Greek tense shifts** showing peace isn't fragile truce—it's permanent royal standing.",
      archaeologyNote: "**Dikaiōthentes** (**Aorist Passive Participle**: *'having once-for-all been justified.'*) unlocks **prosagōgē** (G4318, **'access'**) — a Persian/Roman **royal court term** for the **official escort leading an honored guest straight into the King's throne room.**",
      culturalInsights: ["And notice **ekkechytai** (G1632, **'has been poured out'**, **Perfect Passive.**): God doesn't drip love out with an eyedropper—His love **stands permanently flooded** inside our hearts through the Spirit."],
    },
    contextChips: [
      { label: "Prosagōgē = Throne Escort", kind: "culture", detail: "Jesus personally introduces former rebels straight into the Father's royal hall." },
      { label: "Ekkechytai = Flooded", kind: "word", detail: "Perfect tense—no eyedropper love, an overflowing spring inside us." },
    ],
    verseCommentary: [
      { ref: "Rom 5:1", note: "Textual scholars note `echomen` ('we *have* peace'—indicative fact.) anchors everything; we stand (**hestēkamen**, *perfect.*) inside grace." },
    ],
    featuredStrongs: ["G4318", "G1632", "G1515"],
    godCharacterRecap: {
      headline: "Peace With God Means Jesus Escorts Us Straight Into Floods of Fatherly Love",
      attributes: ["Peace-Making", "Access-Opening", "Lavish-Pouring", "Hope-Securing"],
      summary: "Forgiveness doesn't leave you standing nervously in the palace hallway. Jesus grabs your hand, escorts you past the royal guards, and floods your chest with love that never disappoints.",
    },
    quiz: [
      {
        prompt: "What ancient royal palace scene illuminates Greek *prosagōgē* (G4318, 'access') in Romans 5:2?",
        options: ["Standing outside palace gates awaiting a herald", "A royal sponsor ushering a guest into the King's throne room", "Paying civic tribute to secure safe road passage", "Observing imperial parades from a courtyard terrace"],
        correctIndex: 1,
        explanation: "In royal palace usage, prosagōgē ('access' or 'introduction') pictured an official sponsor presenting someone directly before the monarch."
      },
      {
        prompt: "What does the Greek **Perfect Tense** of *ekkechytai* ('poured out', v. 5) emphasize?",
        options: ["A brief initial blessing felt only at baptism", "Lavish love poured out and still abiding now", "A future inheritance reserved strictly for heaven", "An occasional reward earned through endurance"],
        correctIndex: 1,
        explanation: "The Greek perfect tense ekkechytai ('has been poured out') emphasizes a past lavish outpouring whose assurance remains active right now."
      },
    ],
    reflectionPrompt: "Do you pray like a stranger knocking timidly—or someone escorted straight into *prosagōgē* grace?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-12-metamorphoo",
    slug: "scholar-romans-12-logike-latreia",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 52,
    title: "Logikē Latreia & Metamorphoō",
    subtitle: "Romans 12:1–2—whole-life priestly liturgy & continual renewal of *nous*.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Romans 12:1–2", bookCode: "ROM", chapter: 12, startVerse: 1, endVerse: 2 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Two tiny verses turn **every kitchen, office, hospital, and classroom** into a blazing sanctuary altar.",
      archaeologyNote: "**Logikē latreia** (G3050 + G2999) translates far richer than 'reasonable service': **latreia** is **temple priestly worship**, and **logikē** denotes **'thoughtful, authentic, truly spiritual worship.'** (Opposite mindless pagan animal rituals.)",
      culturalInsights: ["Watch **verb tenses in v. 2**: **metamorphousthe** (G3339, **Present Passive Imperative.**): **'Keep on letting yourselves be transformed.'**—God does the caterpillar-to-butterfly change *in* us as we open our minds (*nous*) to truth."],
    },
    contextChips: [
      { label: "Latreia = Temple Liturgy", kind: "word", detail: "Your everyday physical body becomes God's living Monday-to-Sunday liturgy." },
      { label: "Passive Metamorphosis", kind: "word", detail: "Same verb used for Jesus' **Transfiguration** (Matt 17:2)." },
    ],
    verseCommentary: [
      { ref: "Rom 12:2", note: "Amazing hidden gem: **metamorphoō** is the **exact Greek word for Jesus' Transfiguration**—meaning God shapes us from the *inside out* into His own likeness." },
    ],
    featuredStrongs: ["G3050", "G2999", "G3339"],
    godCharacterRecap: {
      headline: "God's Will Is Good, Pleasing & Whole—Reshaping Us From the Inside Out",
      attributes: ["Merciful", "Good", "Transforming", "Mind-Renewing"],
      summary: "We often brace against 'God's will' expecting dreary misery. Paul calls it **good, pleasing, and *teleios* (whole.)**—a lifelong gentle metamorphosis energized by mercies already given.",
    },
    quiz: [
      {
        prompt: "Which striking Gospel event uses the exact Greek verb *metamorphoō* (G3339)?",
        options: ["The Transfiguration", "The calming of the sea", "The feeding of the multitude", "The triumphal entry"],
        correctIndex: 0,
        explanation: "Matthew 17:2 and Mark 9:2 use metamorphoō for the Transfiguration—highlighting genuine inside-out transformation rather than surface disguise."
      },
      {
        prompt: "What sacred temple nuance hides inside Greek *latreia* (G2999, 'worship/service')?",
        options: ["Casual personal gratitude practiced during leisure", "Priestly sanctuary service now lived out in everyday life", "Silent philosophical contemplation of divine order", "Formal financial tithing brought to the synagogue"],
        correctIndex: 1,
        explanation: "Greek latreia technically describes priestly temple service; Paul broadens that sacred liturgy across believers' whole embodied Monday-to-Sunday lives."
      },
    ],
    reflectionPrompt: "Where do you sense the world's mold pressing tightest on your thoughts—and how does 'mercies of God' loosen it?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-1co-15-aparche",
    slug: "scholar-1-corinthians-15-aparche-soma",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 53,
    title: "Aparchē & Sōma Pneumatikon",
    subtitle: "1 Corinthians 15:20–23, 42–45—why resurrection bodies are *never* ghosts.",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [
      { label: "1 Corinthians 15:20–23", bookCode: "1CO", chapter: 15, startVerse: 20, endVerse: 23 },
      { label: "1 Corinthians 15:42–45", bookCode: "1CO", chapter: 15, startVerse: 42, endVerse: 45 },
    ],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 55",
      author: "Paul",
      region: "Ephesus → Corinth",
      setting: "Greek philosophers despised physical dirt and longed to escape bodies forever. Paul explodes that myth using **two surgical nouns**.",
      archaeologyNote: "**(1) Aparchē** (G536, **'firstfruits'**): the very first barley sheaf cut at **Leviticus 23's Feast of Firstfruits**—guaranteeing the **exact same wheat** follows. **(2) Sōma pneumatikon** (G4983 + G4152): **not** 'non-physical spirit blob'.",
      culturalInsights: ["In Greek, adjectives ending in `-ikos` describe **what *powers* something**—just like a 'wind-powered' boat is *still solid wood*, a **'spiritual body'** is **a real, tangible physical body animated directly by God's Spirit.**"],
    },
    contextChips: [
      { label: "Aparchē = Exact Guarantee", kind: "word", detail: "Jesus' risen body (touchable scars + broiled fish.) previews *ours.*" },
      { label: "-ikos = Powered By", kind: "word", detail: "*Pneumatikon* = Spirit-energized physical body—zero ghost escapism." },
    ],
    verseCommentary: [
      { ref: "1Co 15:44", note: "Contrast: *psychikon* (animated by fragile mortal breath) → *pneumatikon* (animated forever by **undying Spirit power.**)." },
    ],
    featuredStrongs: ["G536", "G4983", "G4152"],
    godCharacterRecap: {
      headline: "God Loves Physical Creation Too Much to Abandon Bodies to the Grave",
      attributes: ["Creator-of-Matter", "Life-Giving-Spirit", "Firstfruits-Raiser", "Death-Conqueror"],
      summary: "Salvation never ends with floating disembodied souls in fog. Jesus' touchable, fish-eating risen body guarantees our physical world and real bodies will burst alive—imperishable forever.",
    },
    quiz: [
      {
        prompt: "What crucial distinction clarifies Paul's phrase *sōma pneumatikon* ('spiritual body', 1 Cor 15:44)?",
        options: ["An immaterial ghost lacking physical mass or shape", "A real physical body animated permanently by the Spirit", "A purely symbolic hope existing within memory alone", "A temporary vessel discarded before eternal glory"],
        correctIndex: 1,
        explanation: "Greek adjectives in -ikos specify source or animation rather than substance: a sōma pneumatikon is a physical body energized by God's Spirit."
      },
      {
        prompt: "Which Leviticus 23 festival supplies the metaphor *aparchē* (G536, 'firstfruits')?",
        options: ["Feast of Firstfruits", "Day of Atonement", "Feast of Trumpets", "Year of Jubilee"],
        correctIndex: 0,
        explanation: "Leviticus 23's Feast of Firstfruits offered the opening sheaf guaranteeing the exact same harvest—Christ's resurrection pledges ours."
      },
    ],
    reflectionPrompt: "How does knowing *physical resurrection* awaits you dignify how you care for your body and creation right now?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-col-1-prototokos",
    slug: "scholar-colossians-1-prototokos-eikon",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 54,
    title: "Eikōn & Prōtotokos: Rank, Not Createdness",
    subtitle: "Colossians 1:15–20—Psalm 89:27 syntax proving Christ is *Creator*, not creature.",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Colossians 1:15–20", bookCode: "COL", chapter: 1, startVerse: 15, endVerse: 20 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 60–62",
      author: "Paul",
      region: "Rome → Colossae",
      setting: "This majestic **early Christian Christ-hymn** guards full Trinitarian orthodoxy against every heresy that tries to shrink Jesus into a mere angel or creature.",
      archaeologyNote: "Check **prōtotokos** (G4416, **'firstborn'**): in **Psalm 89:27**, God appoints King David (the **youngest** of 8 brothers.) **'My *firstborn*, highest of the kings of the earth.'**—proving it denotes **supreme royal rank & heirship, not first-created.**",
      culturalInsights: ["Verse 16 slams the door shut completely: **'*BY HIM* all things were created—things in heaven AND earth.'** (If He created *all* things, He cannot sit inside the category of *created* things.)"],
    },
    contextChips: [
      { label: "Prōtotokos = Royal Rank", kind: "word", detail: "Echoes Ps 89:27 (David, youngest son, named 'firstborn'.)—never *prōtoktistos* ('first-created')." },
      { label: "Eikōn = Exact Image", kind: "word", detail: "Visible manifestation of the invisible God—echoing Genesis 1:27." },
    ],
    verseCommentary: [
      { ref: "Col 1:17, 20", note: "Note the **two prepositions**: *all things* cohere (**synestēken**) IN Him—and He reconciles all things by **the blood of His cross.**" },
    ],
    featuredStrongs: ["G1504", "G4416", "G1515"],
    godCharacterRecap: {
      headline: "The Cosmic Glue Holding Galaxies Together Also Bled to Make Peace With You",
      attributes: ["Supreme-Creator", "Exact-Image", "Sustainer", "Reconciling-King"],
      summary: "If Jesus didn't hold your atoms together right now, you'd dissolve into dust—yet that exact supreme Heir stepped onto a splintered cross to reconcile rebellious hearts home in peace.",
    },
    quiz: [
      {
        prompt: "Which Greek distinction prevents misreading *prōtotokos* (G4416, 'firstborn') as 'first-created'?",
        options: ["Paul used prōtotokos for royal rank, not prōtoktistos for first-created", "Colossians borrows prōtotokos strictly to describe Adam's lineage", "Prōtotokos only appears in the plural when referencing creation", "Early papyri read prōtoktistos throughout Colossians 1:15–18"],
        correctIndex: 0,
        explanation: "Paul avoids prōtoktistos ('first-created') and chooses prōtotokos, which Psalm 89:27 uses for supreme royal status—and v. 16 names Christ Creator of all things."
      },
      {
        prompt: "By what means does Colossians 1:20 say God reconciles all things back to Himself?",
        options: ["Decisive military defeat of rival earthly empires", "Making peace through Christ's blood on the cross", "Universal instruction in Greek moral philosophy", "Restoring the physical temple walls in Jerusalem"],
        correctIndex: 1,
        explanation: "Colossians 1:20 fuses supreme cosmic lordship seamlessly with sacrificial humility—peace won through the blood of His cross."
      },
    ],
    reflectionPrompt: "Where do you need to pause in awe realizing *every* galaxy—and *your* pulse—coheres inside Jesus right now?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-heb-11-hypostasis",
    slug: "scholar-hebrews-11-hypostasis-elenchos",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 55,
    title: "Hypostasis & Elenchos: Title Deed Faith",
    subtitle: "Hebrews 11:1–6—first-century papyrus property deeds replacing blind wishes.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Hebrews 11:1–6", bookCode: "HEB", chapter: 11, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "Early Church / General Epistles",
      date: "c. AD 65–69",
      author: "Anonymous",
      region: "Jewish-Christian Audience",
      setting: "Skeptics caricatured faith as *'believing what you know ain't so.'* **Hebrews 11:1 defines faith using hard-nosed legal papyrus terminology.**",
      archaeologyNote: "In **first-century Egyptian legal papyri**, **hypostasis** (G5287, 'confidence / assurance') denoted the **official bundled archive of *title-deed documents* proving legal ownership of property.**",
      culturalInsights: ["Paired noun **elenchos** (G1650, 'conviction / proof') was a **courtroom cross-examination term** for **decisive objective evidence.** Faith isn't blind guessing—it rests on God's sworn legal guarantee."],
    },
    contextChips: [
      { label: "Hypostasis = Title Deed", kind: "archaeology", detail: "Egyptian papyri literally bundle property deeds under *hypostasis*." },
      { label: "Elenchos = Legal Proof", kind: "word", detail: "Grounded confidence in realities realer than visible headlines." },
    ],
    verseCommentary: [
      { ref: "Heb 11:6", note: "What *twin convictions* ignite pleasing faith? **(1)** God genuinely **EXISTS**, and **(2)** He **gladly REWARDS** those who earnestly seek Him." },
    ],
    featuredStrongs: ["G5287", "G1650", "G4102"],
    godCharacterRecap: {
      headline: "Faith Doesn't Gamble on Fog—It Holds God's Signed Title Deed in Hand",
      attributes: ["Promise-Guarantor", "Existing", "Rewarding", "Pleased-by-Trust"],
      summary: "God never rewards gullible blind leaps into nowhere. He hands us His written covenant *hypostasis*—and smiles with deep delight whenever His children trust He is a generous Rewarder.",
    },
    quiz: [
      {
        prompt: "What concrete legal meaning did *hypostasis* (G5287) frequently hold in 1st-century papyri?",
        options: ["An unverified rumor preserved in oral legend", "Legal title-deed documents guaranteeing ownership", "A poetic metaphor lacking enforceable weight", "A merchant's informal estimate of future cargo"],
        correctIndex: 1,
        explanation: "First-century Egyptian papyri use hypostasis for a bundle of title-deed documents establishing valid claim—faith rests on God's reliable guarantee."
      },
      {
        prompt: "What two essentials must anyone approaching God believe according to Hebrews 11:6?",
        options: ["That He is distant and demands spotless performance", "That He exists and rewards those who earnestly seek Him", "That history unfolds blindly without personal care", "That angels alone mediate petitions from earthly seekers"],
        correctIndex: 1,
        explanation: "Hebrews 11:6 teaches that trusting God's generous goodness—that He rewards seekers—matters just as deeply as affirming His existence."
      },
    ],
    reflectionPrompt: "Do you honestly believe God *eagerly rewards* those who seek Him—or secretly expect Him to withhold good?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rev-1-pantokrator",
    slug: "scholar-revelation-1-alpha-pantokrator",
    track: "scholar",
    unit: "Unit 6: Advanced Greek Syntax, Christology & Exegesis",
    order: 56,
    title: "Ho Ōn & Pantokratōr (Intentional Solecism)",
    subtitle: "Revelation 1:4–8—John *breaks Greek grammar on purpose* to preserve YHWH.",
    xpReward: 275,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Revelation 1:4–8", bookCode: "REV", chapter: 1, startVerse: 4, endVerse: 8 }],
    historicalContext: {
      era: "Johannine Letters & New Creation",
      date: "c. AD 95",
      author: "John the Apostle",
      region: "Patmos Island",
      setting: "This is arguably the **boldest intentional grammatical 'rule-break' in the entire New Testament.**",
      archaeologyNote: "Check Greek case agreement in v. 4. The preposition **`ἀπό`** ('from') *strictly requires* the **Genitive case**—yet John refuses to bend God's Name. He slams **Nominative** **`ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος`** straight after *apo*: **'from *THE I AM*, and who WAS, and who IS COMING.'**",
      culturalInsights: ["Paired title **Pantokratōr** (G3841, **'Almighty'**, 9× in Revelation.) translates **LXX *YHWH ṣəbāʾôṯ***—and **Jesus Himself** claims the exact **Alpha & Omega** throne title in **Rev 22:13.**"],
    },
    contextChips: [
      { label: "Broken Case = Reverence", kind: "word", detail: "John deliberately refuses to decline Exodus 3:14's unchangeable *'I AM'*." },
      { label: "Pantokratōr (9× in Rev)", kind: "word", detail: "Ruler of all—reassuring tiny persecuted churches facing Emperor Domitian." },
    ],
    verseCommentary: [
      { ref: "Rev 1:5–6", note: "Note the **order**: *'To Him who **loves** us (present active—right now.) and **freed** us (aorist—once for all.) by His blood.'*—first-class grace." },
    ],
    featuredStrongs: ["G3841", "G5485", "G1515"],
    godCharacterRecap: {
      headline: "The Unchangeable 'I AM' Holds History—Yet Loves Us Right This Present Second.",
      attributes: ["Unchangeable-I-AM", "Almighty", "Presently-Loving", "Ever-Coming"],
      summary: "John broke grammar rules rather than imply God bends under emperors. Better still, the unbending *Pantokratōr* isn't a distant statue—He *presently loves* us and already freed us by His blood.",
    },
    quiz: [
      {
        prompt: "Why did John deliberately violate Greek case grammar right after *apo* ('from') in Revelation 1:4?",
        options: ["He adapted a colloquial dialect common across rural Galilee", "He left the divine Name Ho Ōn frozen and unbent", "A later scribe accidentally dropped the genitive ending", "He translated an Aramaic idiom word for word in error"],
        correctIndex: 1,
        explanation: "After preposition apo (which requires genitive), John keeps Ho Ōn ('the I AM') in the nominative—an intentional solecism honoring God's unchangeable Name from Exodus 3:14."
      },
      {
        prompt: "Which present-tense verb reminds persecuted believers of Christ's unbroken affection in Rev 1:5?",
        options: ["He once loved us in the distant past", "He continuously loves us and has freed us", "He may love us after final perseverance", "He will love us once persecution concludes"],
        correctIndex: 1,
        explanation: "Revelation 1:5 pairs the continuous present participle ('loves us') with the completed aorist ('freed us' by His blood)—present affection resting on finished rescue."
      },
    ],
    reflectionPrompt: "How does pairing *Pantokratōr* ('All-Ruler') with *'loves us right now'* anchor courage through uncertainty?",
    unlocksFieldGuideIds: [],
  },
];
