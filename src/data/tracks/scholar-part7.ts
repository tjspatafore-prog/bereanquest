import type { Lesson } from "./types";

/**
 * Scholar Track — Part 7 (Orders 122–141):
 * Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography
 */
export const SCHOLAR_PART_7: Lesson[] = [
  {
    id: "sch-w6-gen-6-yetser",
    slug: "sch-w6-gen-6-yetser-chen-flood",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 122,
    title: "Yēṣer & Ḥēn: Heart Grief Before the Flood",
    subtitle: "Genesis 6:5–8—*yēṣer* ('formed inclination') + **Noah reversed as *ḥēn*.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Genesis 6:5–8", bookCode: "GEN", chapter: 6, startVerse: 5, endVerse: 8 }],
    historicalContext: {
      era: "Primeval History",
      date: "Ancient Hebrew Lexicon",
      author: "Moses",
      region: "Ancient Near East",
      setting: "In **v. 5**, **`יֵצֶר` (*yēṣer*)** derives from **`yāṣar` ('potter forming clay' — Gen 2:7.)**: humanity's *every shaped impulse* leaned evil. Watch the devastating Hebrew **puns**: **v. 6** God *grieved* (**`wayyiṯʿaṣṣēḇ`**, Hithpael reflexive pain—same root as Gen 3:16 birth-pangs.), yet **v. 8** **literally reverses Noah's name (`Nōaḥ` `נח` ↔ `Ḥēn` `חן`.)** — Noah **found *GRACE* (`ḥēn`).**",
      archaeologyNote: "Mesopotamian flood epics (*Atrahasis*, *Gilgamesh*) blame **noisy humans keeping gods awake**. Genesis grounds judgment in **moral violence (`ḥāmās`) breaking God's *heart*.**",
      culturalInsights: ["Note **'favor/grace' (`ḥēn`) precedes righteousness** (Gen 6:8 comes *before* Gen 6:9's 'righteous man'.)—classic grace-first Torah syntax."],
    },
    contextChips: [
      { label: "נֹחַ (Nōaḥ) ↔ חֵן (Ḥēn)", kind: "word", detail: "Exact reversed Hebrew consonants—Noah *is* a walking anagram of **unmerited grace.**" },
      { label: "Deep Divine Grief", kind: "word", detail: "Zero stone-faced apathy: Hebrew uses birth-pain vocabulary to voice God's sorrow over violence." },
    ],
    verseCommentary: [
      { ref: "Gen 6:5", note: "'Every inclination (*yēṣer*) of the thoughts of the heart'—later Jewish theology built the entire *yetzer hara / hatov* framework from this single verse." },
    ],
    featuredStrongs: ["H3820", "H2603", "H5162"],
    godCharacterRecap: {
      headline: "God Does Not Rage Coldly Over Evil—His Heart Grieves Deeply, Yet Grace Moves First",
      attributes: ["Grief-Capable", "Grace-Initiating", "Heart-Searching", "Mercy-Anointing"],
      summary: "Even before the first plank of the ark was cut, Noah stood inside a palindrome of grace: *Nōaḥ ↔ Ḥēn.*",
    },
    quiz: [
      {
        prompt: "What famous Hebrew consonant reversal links Noah's name (*nōaḥ*) directly to Genesis 6:8?",
        options: ["Reversed, n-ḥ echoes nāḥāš meaning serpent", "Reversed, n-ḥ spells ḥēn meaning grace", "Reversed, n-ḥ echoes nāḥal meaning valley", "Reversed, n-ḥ echoes ḥōšeḵ meaning dark"],
        correctIndex: 1,
        explanation: "Noah's name (nōaḥ, n-ḥ) reversed spells ḥēn ('grace/favor')—Genesis 6:8 grounds Noah's deliverance in undeserved grace before citing his obedience."
      },
      {
        prompt: "How does Genesis 6:5–6 contrast sharply with Babylonian flood myths like *Gilgamesh*?",
        options: ["Babylonian gods sent drought while Genesis used floodwater", "Babylonian gods resented human noise; YHWH grieves moral evil", "Babylonian myths honored Noah while Genesis omitted survivors", "Babylonian epics lacked boats whereas Genesis required bronze"],
        correctIndex: 1,
        explanation: "Unlike Gilgamesh's deities irritated by clamorous sleepers, Yahweh deeply grieves human heart-corruption—biblical judgment flows from holy moral grief."
      },
    ],
    reflectionPrompt: "How does remembering *grace* (6:8) precedes *calling* (6:9) recalibrate perfectionism today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-gen-11-balal",
    slug: "sch-w6-gen-11-balal-shem-babel",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 123,
    title: "Bālal & Šēm: Babel's Alliterative Satire",
    subtitle: "Genesis 11:1–9—*lǝḇēnāh / nāḇǝlāh* sonic mirroring & ziggurat polemic.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Genesis 11:1–9", bookCode: "GEN", chapter: 11, startVerse: 1, endVerse: 9 }],
    historicalContext: {
      era: "Primeval History",
      date: "Ancient Hebrew Poetics",
      author: "Moses",
      region: "Shinar (Babylonia)",
      setting: "Hebrew narrative artistry hits peak **sound-play (paronomasia)** Watch **v. 3** boast: ***`nilbǝnāh lǝḇēnîm`*** ('let us **brick** bricks.')—and **v. 7** God's mocking echo: ***`nāḇǝlāh`*** ('let us **confuse**.')—literally **flipping their exact consonants (`l-b-n` → `n-b-l`)** And notice the **concentric chiasm** (11:1–9) pivoting strictly on **v. 5: *'YHWH came DOWN.'***",
      archaeologyNote: "In Akkadian, Babylon = ***Bāb-ilim*** ('Gate of the God'). Genesis deliberately rejects that prestige etymology, pegging the city to Hebrew **`bālal` ('mix up / babble').**",
      culturalInsights: ["The builders repeat **`hāḇāh`** ('Come on. Let's..') twice in arrogance; God answers with the **exact same verb `hāḇāh`** ('Come on. Let's confuse.') in v. 7."],
    },
    contextChips: [
      { label: "L-B-N ↔ N-B-L Mirror", kind: "word", detail: "'Let's make bricks' reversed into 'Let's *confuse/babble*.'—precision Hebrew comedy." },
      { label: "Symmetric Chiasm", kind: "word", detail: "A–B–C–D–E–D'–C'–B'–A': entire passage pivots on v. 5 (*YHWH comes down.*)" },
    ],
    verseCommentary: [
      { ref: "Gen 11:4", note: "Note the core drive: *'make a **šēm** ('name/monument')'*—Hebrew *šēm* later becomes God's own covenant trademark." },
    ],
    featuredStrongs: ["H8034", "H3381", "H8064"],
    godCharacterRecap: {
      headline: "God Uses pointed Irony to Disarm Every Human Monument Built Against His Mission",
      attributes: ["Transcendent-Judge", "Tower-Inspector", "Language-Author", "Mission-Protector"],
      summary: "When we flip God's *'fill the earth'* backward, God flips our brick-consonants backward until humility restarts the story.",
    },
    quiz: [
      {
        prompt: "What exact verse forms the structural pivot/center of Genesis 11:1–9's concentric chiasm?",
        options: ["Verse 1 introducing unified human speech", "Verse 5 where the LORD came down to see", "Verse 7 scattering builders across earth", "Verse 9 naming the unfinished city Babel"],
        correctIndex: 1,
        explanation: "Genesis 11:5 ('And the LORD came down') anchors the chiasm's pivot—human ambition rises (vv. 1–4), God stoops down (v. 5), and pride scatters (vv. 6–9)."
      },
      {
        prompt: "How does Genesis satirize Akkadian *Bāb-ilim* ('Gate of the God')?",
        options: ["Translating Bāb-ilim literally as house of stars", "Linking Bābel directly to bālal meaning confused", "Renaming the plain after an earlier flood hero", "Comparing Babylon's brick gate with Sinai's stone"],
        correctIndex: 1,
        explanation: "Genesis subverts Akkadian imperial pride ('Gate of the God') through sly Hebrew sound-play connecting Bābel to bālal ('confused/jumbled')."
      },
    ],
    reflectionPrompt: "How does spotting Babel's *sound-play* transform a short story into a sharp cultural critique of self-promotion?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-gen-28-sullam",
    slug: "sch-w6-gen-28-sullam-gate-heaven",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 124,
    title: "Sullām & Šaʿar Haš-Šāmayim: Bethel Syntax",
    subtitle: "Genesis 28:10–17—*hapax legomenon* **`sullām`** + anti-Babylon gate theology.",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Genesis 28:10–17", bookCode: "GEN", chapter: 28, startVerse: 10, endVerse: 17 }],
    historicalContext: {
      era: "Patriarchal Period",
      date: "Ancient Hebrew Lexicon",
      author: "Moses",
      region: "Luz / Bethel",
      setting: "**`סֻלָּם` (*sullām*)** is a pure **OT *hapax legomenon*** (occurs **only *here*.**)—from root *sālal* ('heap up a causeway/ramp', Isa 57:14.), matching **Akkadian *simmiltu* ('stepped temple staircase/ramp')** Right beside it gleams **`šaʿar haš-šāmayim` ('Gate of Heaven' — v. 17.)**, directly reclaiming Babylon's stolen title **`Bāb-ilim`.**",
      archaeologyNote: "Watch the **preposition ambiguity in v. 13**: Hebrew **`ʿālāyw`** can mean either *'standing **above IT** [the stairway]'* OR *'standing **beside HIM** [Jacob.]'*—either reading puts YHWH directly active in Jacob's dirt.",
      culturalInsights: ["Notice the **LXX** translates *sullām* as *klimax* ('ladder/stairway'), cited directly by **John 1:51** confirming Jesus as the *sole* sacred axis linking earth and sky."],
    },
    contextChips: [
      { label: "Hapax: Sullām (Only 1×)", kind: "word", detail: "Root *sālal* = 'heaped highway / stepped ramp'—not a rickety backyard wooden ladder." },
      { label: "ʿĀlāyw Ambiguity (v. 13)", kind: "word", detail: "Either YHWH stands *at the top* OR *right beside sleeping Jacob.*—double grace." },
    ],
    verseCommentary: [
      { ref: "Gen 28:17", note: "*'This is none other than **bêṯ ʾĕlōhîm** (House of God) and **šaʿar haš-šāmayim** (Gate of Heaven)'*—Babel's dream given free." },
    ],
    featuredStrongs: ["H1004", "H8179", "H8064"],
    godCharacterRecap: {
      headline: "What Babylon Tried Building With Tar and Pride, God Drops Free at a Runaway's Stone Pillow",
      attributes: ["Access-Opener", "Presence-Stooper", "Stairway-Maker", "Bethel-Dweller"],
      summary: "John 1:51 ends the search for sacred stairways forever: *heaven opens directly over **the Son of Man.***",
    },
    quiz: [
      {
        prompt: "What grammatical rarity defines Hebrew *sullām* ('stairway/ladder') in Genesis 28:12?",
        options: ["It appears frequently across prophetic oracle warnings", "It is a hapax legomenon linked to sālal, banked stairway", "It derives directly from a late Persian imperial loanword", "It functions exclusively as a plural architectural title"],
        correctIndex: 1,
        explanation: "Sullām occurs only once in the entire OT, tied to sālal ('banked up ramp/stairway')—evoking monumental ancient temple architecture."
      },
      {
        prompt: "What double translation is grammatically possible for Hebrew *ʿālāyw* in Genesis 28:13?",
        options: ["'Far beneath the stone' or 'beyond the valley'", "'Standing above it' or 'standing beside him'", "'Hidden inside Bethel' or 'rising from Eden'", "'Speaking from Egypt' or 'calling from Haran'"],
        correctIndex: 1,
        explanation: "Hebrew ʿālāyw permits both 'above the stairway' and 'beside Jacob'—both affirm God's personal nearness revealing Himself."
      },
    ],
    reflectionPrompt: "How does reading *sullām* as a royal heavenly ramp—fulfilled in Jesus (John 1:51)—deepen awe during prayer?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-gen-32-abaq",
    slug: "sch-w6-gen-32-abaq-israel-etymology",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 125,
    title: "ʾĀḇaq & Yiśrāʾēl: Wrestling at Jabbok",
    subtitle: "Genesis 32:24–30—*double pun on dust & embrace* + **etymology of *Israel*.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Genesis 32:24–30", bookCode: "GEN", chapter: 32, startVerse: 24, endVerse: 30 }],
    historicalContext: {
      era: "Patriarchal Period",
      date: "Ancient Hebrew Lexicon",
      author: "Moses",
      region: "Jabbok Ford",
      setting: "Hebrew verb **`אָבַק` (*ʾāḇaq*, 'wrestle')** appears **only *here* in the entire Bible (vv. 24–25.)**—carrying a thrilling double pun: **`ʾāḇāq` = *dust* (rolled in dirt.)** AND **`ḥāḇaq` = *embrace*.** Meanwhile, **`יִשְׂרָאֵל` (*Yiśrāʾēl*)** fuses *śārāh* ('strive/persevere') + *ʾĒl* ('God') — *simultaneously* celebrating **'One who strives with God'** AND **'May *God* fight/prevail.'**",
      archaeologyNote: "In **Hosea 12:3–4**, the prophet explicitly confirms **tears and pleading** won the bout (*'He wept and begged for His favor.'*)—proving clinging, *never muscle*, conquers God.",
      culturalInsights: ["Notice the **five-fold `q-b / b-q` root chime**: *Yabbōq · Yaʿăqōḇ · yēʾāḇēq*—pure Hebrew oral storytelling brilliance."],
    },
    contextChips: [
      { label: "Hosea 12:4 Commentary", kind: "word", detail: "Inner-biblical exegesis confirms *prevailing* = **weeping and begging for grace.**" },
      { label: "Dual Meaning of Israel", kind: "word", detail: "*'Strives with God'* AND *'God Himself prevails.'*—turning schemers into grace-carriers." },
    ],
    verseCommentary: [
      { ref: "Gen 32:28", note: "Note the Niphal/Qal irony: Jacob *lost* his hip socket—yet won a **royal name.**" },
    ],
    featuredStrongs: ["H1288", "H6440", "H8034"],
    godCharacterRecap: {
      headline: "God Lets Weeping Clingers Prevail—Not by Out-Muscling Him, But by Holding On for Grace",
      attributes: ["Near-Wrestler", "Name-Transformer", "Tears-Honoring", "Dawn-Blesser"],
      summary: "The Hebrew root *ʾāḇaq* reminds us: *spiritual transformation gets dusty—and always ends in an embrace.*",
    },
    quiz: [
      {
        prompt: "How does Hosea 12:4 (inner-biblical commentary.) explain how Jacob 'prevailed' at the Jabbok?",
        options: ["He overpowered his opponent through superior endurance", "He wept and begged for favor in humble desperation", "He struck first before dawn weakened his adversary", "He vowed double tithes from his returning livestock"],
        correctIndex: 1,
        explanation: "Hosea 12:4 provides inner-biblical commentary: Jacob 'prevailed' not by muscle, but by weeping and pleading for the Angel's blessing."
      },
      {
        prompt: "Which twin Hebrew echoes resonate inside the rare verb *ʾāḇaq* ('wrestle', vv. 24–25)?",
        options: ["ʾēš meaning fire and ʾēp̱er meaning ash", "ʾāḇāq meaning dust and ḥāḇaq meaning embrace", "ʾeben meaning stone and ʾāḥ meaning brother", "ʾereṣ meaning earth and ḥēn meaning favor"],
        correctIndex: 1,
        explanation: "Rare verb ʾāḇaq ('wrestle') resonates with both ʾāḇāq ('dust') and ḥāḇaq ('embrace')—wrestling in dirt ends inside God's blessing embrace."
      },
    ],
    reflectionPrompt: "How does *Hosea 12:4's* lens reshape your toughest seasons of wrestling honestly in prayer?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-gen-49-shiloh",
    slug: "sch-w6-gen-49-shiloh-scepter-syntax",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 126,
    title: "Šîlōh / Šellōh: Parsing Genesis 49:10",
    subtitle: "Genesis 49:8–12—*famous textual crux* linking **Ezekiel 21:27 & Rev 5:5.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Genesis 49:8–12", bookCode: "GEN", chapter: 49, startVerse: 8, endVerse: 12 }],
    historicalContext: {
      era: "Patriarchal Period",
      date: "Archaic Hebrew Poetry",
      author: "Jacob / Moses",
      region: "Egypt (Deathbed Blessing)",
      setting: "Dive straight into one of the **most famous Hebrew cruxes in the Pentateuch**: **`עַד כִּי־יָבֹא שִׁילֹה` (*ʿaḏ kî-yāḇōʾ šîlōh*)** Split consonants **`š-l-h`** slightly without vowel points: **1) *Šellōh*** = ***'He to whom it belongs.'*** (echoed verbatim in **Ezekiel 21:27** & supported by **LXX, Syriac, Targums.**) · **2) *Šîlōh*** = ancient sanctuary / *'bringer of peace'*; **3) *Šay lōh*** = *'tribute to Him.'*—**every single reading converges straight onto *Messiah.***",
      archaeologyNote: "Archaic poetry clues include rare **poetic words** (*mǝḥōqēq* 'ruler's staff'; *ʿîrōh* 'colt') and **abundant wine metaphors** ('washing garments in wine' = lavish Edenic kingdom prosperity.).",
      culturalInsights: ["Notice the **donkey-colt tied to a choice vine** (v. 11)—no sensible farmer ties a hungry donkey to grapes unless **abundance overflows.** (Echoed at Palm Sunday, Zech 9:9.)"],
    },
    contextChips: [
      { label: "Šellōh = 'To Whom It Belongs'", kind: "word", detail: "Reading *š-l-h* as relative + preposition matches Ezek 21:27 *and* the earliest LXX witness." },
      { label: "Unpointing Matters", kind: "word", detail: "Vowel points (*niqqud*) were added ~1,000 years later—explaining why careful scholars weigh consonant options." },
    ],
    verseCommentary: [
      { ref: "Gen 49:10", note: "Note **`yiqqǝhaṯ ʿammîm`** (*'obedience of the **nations**'*): Judah's King rules far *beyond* Israel's borders." },
    ],
    featuredStrongs: ["H7626", "H5971", "H1288"],
    godCharacterRecap: {
      headline: "Every Reading of Judah's Ancient Oracle Converges on One Rightful King Over All Nations",
      attributes: ["Rightful-Heir", "Nations-Ruler", "Abundance-King", "Lion-of-Judah"],
      summary: "Textual precision *never* blurs Messiah—it sharpens **Ezekiel 21:27 → Palm Sunday → Revelation 5:5** into razor-clear harmony.",
    },
    quiz: [
      {
        prompt: "What reading of Hebrew *šîlōh / šellōh* in Genesis 49:10 is backed by both Ezekiel 21:27 and the Septuagint (LXX)?",
        options: ["'Until the tribes assemble permanently at Shiloh'", "'Until He comes to whom it belongs,' parsing še-llōh", "'Until a desert vineyard yields royal harvest wine'", "'Until Judah surrenders authority to northern tribes'"],
        correctIndex: 1,
        explanation: "Both Ezekiel 21:27 and the Septuagint support parsing šellōh as 'to whom it belongs'—anticipating the rightful royal Messiah."
      },
      {
        prompt: "What does tying a donkey to a choice grapevine (v. 11) poetically signify?",
        options: ["Foolish neglect wasting valuable village crops", "Overflowing Messianic abundance with plenty to spare", "Emergency retreat during sudden border raids", "Covenant mourning after a season of drought"],
        correctIndex: 1,
        explanation: "Tying a donkey to a choice grapevine pictures overflowing Edenic plenty (cf. Amos 9:13)—so much harvest nobody fears losing grapes."
      },
    ],
    reflectionPrompt: "How does appreciating unpointed Hebrew consonantal tradition strengthen—rather than rattle—your confidence in Scripture?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-exo-6-four-verbs",
    slug: "sch-w6-exo-6-four-redemption-verbs",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 127,
    title: "Four Verbs of Rescue & Four Passover Cups",
    subtitle: "Exodus 6:2–8—*yāṣāʾ · nāṣal · gāʾal · lāqaḥ* + **the Last Supper's Cup #3.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Exodus 6:2–8", bookCode: "EXO", chapter: 6, startVerse: 2, endVerse: 8 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Ancient Hebrew Liturgy",
      author: "Moses",
      region: "Egypt (Goshen)",
      setting: "Right when Israel feels *crushed* (**v. 9**: short of breath.), God unveils **SEVEN 'I WILL' promises**—anchored by **four escalating redemption verbs**: **1) `yāṣāʾ` (Hiphil: *bring out*)** → **2) `nāṣal` (Hiphil: *rescue/snatch*)** → **3) `gāʾal` (*redeem as kinsman.*)** → **4) `lāqaḥ` (*take you as MY people.*)**—**still celebrated today as the *FOUR CUPS* of Passover Seder.**",
      archaeologyNote: "In Jewish liturgy (**Pesachim 10**), **Cup #3** is literally called ***'The Cup of Redemption (`gāʾal`)'***—the **exact after-dinner cup** Jesus lifted in **Luke 22:20**: *'This cup is the **New Covenant** in My blood.'*",
      culturalInsights: ["Notice the **framing bookend** repeating twice: **`ʾănî YHWH` ('I AM the LORD.')**—grounding every impossible promise purely in *His* character."],
    },
    contextChips: [
      { label: "4 Verbs → 4 Passover Cups", kind: "culture", detail: "Cup #1 Bring Out · Cup #2 Rescue · **Cup #3 Redeem (Luke 22:20.)** · Cup #4 Take as Mine." },
      { label: "Qōṣer Rûaḥ = 'Short Breath'", kind: "word", detail: "Literally crushed anxiety (*v. 9*)—God speaks promises *even before* Israel can catch its breath." },
    ],
    verseCommentary: [
      { ref: "Exo 6:7", note: "What is the *ultimate goal* of liberation? Not just leaving Pharaoh—**'I will be your God.'** (relationship.)." },
    ],
    featuredStrongs: ["H1350", "H5337", "H3318"],
    godCharacterRecap: {
      headline: "God Doesn't Just Unlock Prison Doors—He Claims Freed Slaves as His Treasured Family",
      attributes: ["Out-Bringer", "Snatcher", "Kinsman-Redeemer", "People-Claimer"],
      summary: "Every communion table still lifts **Cup #3** from Exodus 6:6—celebrating the Kinsman who bought us out and brought us home.",
    },
    quiz: [
      {
        prompt: "Which of the four redemption verbs in Exodus 6:6 corresponds to *Cup #3* of Passover—lifted by Jesus after supper (Luke 22:20)?",
        options: ["yāṣāʾ, I will bring you out", "gāʾal, I will redeem you", "nāṣal, I will deliver you", "lāqaḥ, I will take you"],
        correctIndex: 1,
        explanation: "At Passover, gāʾal ('I will redeem you with an outstretched arm') corresponds to Cup #3—the Cup of Redemption lifted by Jesus after supper (Luke 22:20)."
      },
      {
        prompt: "What does the Hebrew idiom *qōṣer rûaḥ* ('discouragement', Exod 6:9) literally translate to?",
        options: ["Hardness of heart refusing prophetic warning", "Shortness of breath from crushing exhaustion", "Quickness of temper flaring against taskmasters", "Sharpness of tongue condemning Israel's elders"],
        correctIndex: 1,
        explanation: "Hebrew qōṣer rûaḥ literally means 'shortness of spirit/breath'—God never scolds crushed sufferers when their lungs feel too tight to cheer."
      },
    ],
    reflectionPrompt: "When life leaves you *short of breath* (v. 9), which of God's four verbs brings the deepest relief today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-exo-14-yatsab",
    slug: "sch-w6-exo-14-yatsab-east-wind",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 128,
    title: "Yāṣaḇ & Rûaḥ Qāḏîm: Red Sea Hebrew",
    subtitle: "Exodus 14:13–21—*Hithpael stillness*, **`rûaḥ`** echoing Gen 1:2 & **war-horse chaos.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Exodus 14:13–21", bookCode: "EXO", chapter: 14, startVerse: 13, endVerse: 21 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Ancient Hebrew Narrative",
      author: "Moses",
      region: "Yam Suph (Sea of Reeds)",
      setting: "Watch **Creation Day 2–3 replay in real time.** In **v. 21**, God splits the sea using **`רֽוּחַ קָדִים` (*rûaḥ qāḏîm* — powerful east wind.)** leaving **`ḥārāḇāh` ('dry ground.')**—exact echo of **Genesis 1:2 (`rûaḥ`) + 1:9 (*yabbāšāh*, dry land.)**. Meanwhile **v. 13** pairs **Hithpael `hiṯyaṣṣǝḇû`** ('plant yourselves *firm.*') with **`ḥāraḇ / ḥārēš`** (**'be *silent* — zip panic.'**).",
      archaeologyNote: "In Hebrew, **`yam sûp`** literally translates **'Sea of Reeds'** (Egyptian loanword *twfy* = papyrus.)—reflecting the shallow reed-lined lagoon chain north of the Gulf of Suez.",
      culturalInsights: ["Notice the verb **`lāḥam`** ('fight', v. 14): **YHWH** takes subject position while Israel stays **verb-less in active combat**—*salvation (`yǝšûʿāh`) is 100% unilateral.*"],
    },
    contextChips: [
      { label: "Creation Echo (v. 21)", kind: "word", detail: "*Rûaḥ* over chaotic water revealing dry ground = **Genesis 1 reborn inside Israel's rescue.**" },
      { label: "Yam Sûp = 'Reed Sea'", kind: "geography", detail: "Preserves Egyptian loanword *twfy*—one of dozens of accurate Egyptian footprints in Exodus." },
    ],
    verseCommentary: [
      { ref: "Exo 14:14", note: "What is our job when trapped between sea and chariots? **Plant feet (*hiṯyaṣṣǝḇû*) + hush panic + *WATCH.***" },
    ],
    featuredStrongs: ["H7307", "H3444", "H3220"],
    godCharacterRecap: {
      headline: "The Creator Who Split Seas on Day Three Splits Impossible Obstacles While You Stand Still",
      attributes: ["New-Creator", "Sole-Fighter", "Wind-Commander", "Quiet-Strength"],
      summary: "Exodus 14 refuses to call rescue 50/50—*He fights, He breathes the wind, He dries the mud; we simply watch and sing.*",
    },
    quiz: [
      {
        prompt: "Which Genesis chapter deliberately echoes through Exodus 14:21's wind splitting water to expose dry ground?",
        options: ["Genesis 11 scattering proud builders across plains", "Genesis 1 where rûaḥ reveals dry ground", "Genesis 19 destroying cities with sulfur fire", "Genesis 24 guiding Abraham's servant near wells"],
        correctIndex: 1,
        explanation: "Exodus 14:21 echoes Genesis 1 Day 3—rûaḥ pushing back waters to expose dry ground—framing the Exodus as New Creation."
      },
      {
        prompt: "What does the Hebrew phrase *yam sûp* ('Red Sea') literally mean?",
        options: ["Sea of Deep Trenches near Sinai's southern edge", "Sea of Reeds using an Egyptian loanword", "Sea of Crimson Coral lining the gulf shore", "Sea of Boiling Springs beyond desert hills"],
        correctIndex: 1,
        explanation: "Hebrew yam sûp literally means 'Sea of Reeds,' preserving an authentic Egyptian loanword for papyrus reeds."
      },
    ],
    reflectionPrompt: "Where are you frantically spinning wheels instead of praying Exodus 14:13–14's quiet Hithpael stillness?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-exo-20-shaw",
    slug: "sch-w6-exo-20-nasa-shaw-name",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 129,
    title: "Nāśāʾ Laš-Šāwʾ: Commandment #3 Unpacked",
    subtitle: "Exodus 20:1–7—*not merely swearing.* **Literally 'DO not *BEAR/CARRY* God's Name in vain.'**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Exodus 20:1–7", bookCode: "EXO", chapter: 20, startVerse: 1, endVerse: 7 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Sinai Revelation",
      author: "Moses",
      region: "Mount Sinai",
      setting: "Prepare to read **Commandment #3** with *4K glasses.* Most people shrink it to *'don't say swear words.'* Look at the **exact Hebrew verb**: **`לֹא תִשָּׂא`** (*lōʾ ṯiśśāʾ*) = **'Do not *CARRY / WEAR / BEAR*'** — the **exact verb** used for the **High Priest *bearing* Israel's names** over his heart (Exod 28:12, 29) Paired with **`laš-šāwʾ`** ('emptiness, fraud, hypocrisy.'): **STOP wearing YHWH's name on your badge while living like a fraud.**",
      archaeologyNote: "Numbers 6:27 explicitly uses **'putting My Name on Israel'**—meaning every covenant member walked around wearing YHWH's *family jersey* in front of watching nations.",
      culturalInsights: ["That includes false oaths *and* sloppy profanity—**but hits WAY deeper**: invoking God's name to justify **cruelty, lies, or self-serving hype.**"],
    },
    contextChips: [
      { label: "Nāśāʾ = 'Carry / Wear'", kind: "word", detail: "Exact priestly verb: we *represent* God's Name like ambassadors wearing an official seal." },
      { label: "Šāwʾ = Empty / Fraudulent", kind: "word", detail: "Far bigger than bad words—covers hypocritical faith that smears God's reputation." },
    ],
    verseCommentary: [
      { ref: "Exo 20:7", note: "Note the positive flip side (**Ezek 36:23; Matt 6:9**): **'Hallowed be Your Name.'**—make His name shine." },
    ],
    featuredStrongs: ["H5375", "H8034", "H5650"],
    godCharacterRecap: {
      headline: "God Trusts Us to Wear His Family Name—And Guards Its Beauty From Hypocrisy",
      attributes: ["Name-Sharer", "Reputation-Guardian", "Truth-Standard", "Ambassador-Sender"],
      summary: "We don't merely *avoid cursing*—we **carry Jesus' name** (*Christian.*) so honestly that neighbors whisper: *'He must be good.'*",
    },
    quiz: [
      {
        prompt: "What does the primary Hebrew verb *nāśāʾ* in Exodus 20:7 ('take' the LORD's name) literally mean?",
        options: ["Pronounce softly inside sacred assemblies", "Lift up, carry, or bear as a representative", "Inscribe carefully onto priestly breastplates", "Conceal reverently from neighboring nations"],
        correctIndex: 1,
        explanation: "Hebrew nāśāʾ literally means 'lift up/carry/bear'—Commandment #3 forbids misrepresenting God's character while wearing His name."
      },
      {
        prompt: "What core meaning attaches to Hebrew *šāwʾ* ('in vain') in Exodus 20:7?",
        options: ["Whispering God's title hastily during morning prayers", "Emptiness, falsehood, deceit, or hollow hypocrisy", "Speaking Hebrew titles outside Sabbath gatherings", "Translating divine epithets into neighboring Aramaic"],
        correctIndex: 1,
        explanation: "Hebrew šāwʾ denotes emptiness, fraud, or hypocrisy—treating God's sacred reputation lightly or falsely."
      },
    ],
    reflectionPrompt: "In what corner of your week do people *read* God's reputation directly off how you *wear* His name?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-exo-24-dam-berith",
    slug: "sch-w6-exo-24-dam-berith-chazah",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 130,
    title: "Dam Hab-Bǝrîṯ & Ḥāzāh: Supper on Sinai",
    subtitle: "Exodus 24:1–11—*rare vision verb* **`ḥāzāh`**, **lapis pavement** & covenant banquet.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Exodus 24:1–11", bookCode: "EXO", chapter: 24, startVerse: 1, endVerse: 11 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Sinai Covenant",
      author: "Moses",
      region: "Mount Sinai",
      setting: "Three layers of stunning Hebrew shine in Exodus 24. **1) `דַּם־הַבְּרִית` (*dam hab-bǝrîṯ*)** ('blood of the covenant', v. 8)—**quoted *verbatim* by Jesus at the Last Supper.** (Matt 26:28.). **2) Half on the altar, half on the people**—binding *both sides* into one blood-bond. **3) `חָזָה` (*ḥāzāh*, v. 11)**—distinct poetic vision verb—followed immediately by **eating and drinking safely under sapphire skies.**",
      archaeologyNote: "Hebrew **`sappîr`** (v. 10) denoted deep blue **lapis lazuli** flecked with golden pyrite stars imported from Afghanistan—symbolizing the rich starry dome of heaven's throne room (cf. Ezek 1:26).",
      culturalInsights: ["**Amazing grace in v. 11**: *'God did not raise His hand against the leaders.'*—sinners ate **dinner** right underneath the feet of holiness and walked home smiling."],
    },
    contextChips: [
      { label: "Lapis Lazuli Pavement", kind: "archaeology", detail: "Deep blue stone dusted with gold pyrite—heaven's night-sky throne floor." },
      { label: "Quoted at Last Supper", kind: "word", detail: "*Dam hab-bǝrîṯ* connects Sinai's blood-sprinkled meal directly to the Communion cup." },
    ],
    verseCommentary: [
      { ref: "Exo 24:11", note: "What is the *goal* of every blood sacrifice? **Sitting down together at God's table eating in peace.**" },
    ],
    featuredStrongs: ["H1818", "H1285", "H7200"],
    godCharacterRecap: {
      headline: "Blood Never Ends at a Cold Altar—It Opens the Door to a Peaceful Meal Beneath Sapphire Skies",
      attributes: ["Covenant-Sealer", "Table-Host", "Safe-Holiness", "Sapphire-King"],
      summary: "Every communion loaf and cup celebrates **Exodus 24:11 upgraded**: *we see the King in Christ, and He sets dinner right before us.*",
    },
    quiz: [
      {
        prompt: "Which phrase from Exodus 24:8 did Jesus quote directly while lifting the cup at the Last Supper (Matt 26:28)?",
        options: ["'The pavement of sapphire stone'", "'The blood of the covenant'", "'The twelve memorial pillars'", "'The elders ate and drank'"],
        correctIndex: 1,
        explanation: "At the Last Supper (Matt 26:28), Jesus quotes dam hab-bǝrîṯ ('the blood of the covenant') directly from Exodus 24:8."
      },
      {
        prompt: "What precious ancient stone did Hebrew *sappîr* (Exod 24:10) actually describe?",
        options: ["Translucent white quartz polished with river sand", "Deep-blue lapis lazuli flecked with gold pyrite", "Dark volcanic obsidian cut for royal pavements", "Pale green alabaster imported from southern Egypt"],
        correctIndex: 1,
        explanation: "Hebrew sappîr referred to deep-blue lapis lazuli flecked with golden pyrite, evoking the starry sky beneath God's throne (cf. Ezek 1:26)."
      },
    ],
    reflectionPrompt: "How does thinking of *the Lord's Supper* as Exodus 24's peaceful banquet transform how you approach communion?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-lev-1-olah",
    slug: "sch-w6-lev-1-olah-samak-nichoch",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 131,
    title: "ʿŌlāh, Sāmak & Rêaḥ Nîḥōaḥ: Total Surrender",
    subtitle: "Leviticus 1:1–9—*literally 'what goes UP'* + **leaning full weight onto the head.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Leviticus 1:1–9", bookCode: "LEV", chapter: 1, startVerse: 1, endVerse: 9 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Sinai Sanctuary",
      author: "Moses",
      region: "Tent of Meeting",
      setting: "Open **Leviticus 1** in Hebrew and watch sterile stereotypes vanish. **1) `עֹלָה` (*ʿōlāh*)** doesn't mean 'burnt'—it means ***'ASCENSION offering'*** (*rising wholly upward* to God in total devotion.). **2) `סָמַךְ` (*sāmak*, v. 4)** isn't a gentle fingertip pat—it means ***'PRESS/LEAN your whole body weight.'*** identifying *you* completely with the spotless substitute. **3) `רֵיחַ נִיחֹחַ` (*rêaḥ nîḥōaḥ*)** = **'soothing/calming aroma' (`Nōaḥ` root = *REST.*)**.",
      archaeologyNote: "Notice the **three income tiers** across ch. 1: **bull** (wealthy.) → **sheep/goat** (middle class.) → **turtledove/pigeon** (poor.)—**equal acceptance** at *every* wallet size.",
      culturalInsights: ["**Paul quotes `rêaḥ nîḥōaḥ` verbatim** in **Ephesians 5:2** for Jesus giving Himself up as **'a fragrant offering and sacrifice to God.'**"],
    },
    contextChips: [
      { label: "Sāmak = Lean Hard", kind: "word", detail: "Not a light tap—pressing *both hands with weight* declaring 'this spotless life stands for *me.*'." },
      { label: "Nîḥōaḥ = 'Rest Aroma'", kind: "word", detail: "Related to *Nōaḥ* ('rest') God rests delighted over total surrender—cited in Eph 5:2." },
    ],
    verseCommentary: [
      { ref: "Lev 1:3", note: "Notice *willingness*: 'if he offers… **of his own free will**'—God never extorts forced devotion." },
    ],
    featuredStrongs: ["H5927", "H3722", "H2077"],
    godCharacterRecap: {
      headline: "God Welcomes Bulls and Two Tiny Birds Equally—Delighting Over Wholehearted Surrender",
      attributes: ["Income-Blind", "Atonement-Accepting", "Rest-Delighting", "Voluntary-Love-Seeker"],
      summary: "Leviticus 1 isn't grim slaughter—it is **grace's blueprint** leaning all our weight onto the **spotless Substitute.**",
    },
    quiz: [
      {
        prompt: "What does the Hebrew noun *ʿōlāh* ('burnt offering', Lev 1:3) literally mean?",
        options: ["That which pays penalty for civic debt", "That which ascends wholly up to God", "That which gathers smoke above the camp", "That which seals fellowship around a meal"],
        correctIndex: 1,
        explanation: "Unlike shared peace offerings, the entire ʿōlāh ('that which ascends') rose wholly to God, symbolizing complete devotion."
      },
      {
        prompt: "How does Ephesians 5:2 directly borrow the Hebrew concept *rêaḥ nîḥōaḥ* ('soothing/pleasing aroma')?",
        options: ["Commanding churches to burn literal cedar incense", "Describing Christ's cross-love as a fragrant offering", "Replacing annual fasting with shared harvest banquets", "Limiting temple offerings solely to floral perfumes"],
        correctIndex: 1,
        explanation: "Ephesians 5:2 borrows rêaḥ nîḥōaḥ ('soothing/pleasing aroma') directly for Christ's self-giving love on the cross."
      },
    ],
    reflectionPrompt: "Do you lightly *tap* Jesus with religious habits—or *sāmak* (lean your full weight.) onto His finished sacrifice?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-lev-16-azazel",
    slug: "sch-w6-lev-16-azazel-kipper-yom-kippur",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 132,
    title: "ʿĂzāʾzēl & Kippēr: Yom Kippur Lexicon",
    subtitle: "Leviticus 16:7–22—*3 scholarly theories of Azazel* + **purging pollution.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Leviticus 16:7–22", bookCode: "LEV", chapter: 16, startVerse: 7, endVerse: 22 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Sinai Sanctuary",
      author: "Moses",
      region: "Holy of Holies → Wilderness",
      setting: "Two heavyweight Hebrew terms anchor **Yom Kippur** (exact geometric center of the **entire Torah.**): **1) `כִּפֶּר` (*kippēr*, Piel)** = **'purge / wipe clean / ransom'** (not merely sweeping dirt under a rug—*scrubbing sanctuary pollution completely out.*) **2) `עֲזָאזֵל` (*ʿăzāʾzēl*)**—3 classic views: **(a)** *ʿēz + ʾāzal* ('**go-away goat / scapegoat**', LXX/Vulgate.) · **(b)** **'precipice / remote rocky place'** (desert waste.) · **(c)** **symbolic evil wilderness figure** (sending sin back where it belongs.).",
      archaeologyNote: "Watch **structural placement**: **Leviticus 16** sits right at the **literary bullseye of Genesis–Deuteronomy.** (Exodus → Tabernacle → *HOW can unholy humans survive next to Holy God?* → **YOM KIPPUR.**)",
      culturalInsights: ["Notice **both hands (`šǝṯê`)** leaned on Goat #2 (v. 21)—*explicit* total confession of *every rebellion, sin, and guilt.*"],
    },
    contextChips: [
      { label: "Center of Entire Torah", kind: "word", detail: "Lev 16 sits literally at the *dead-center heart* of the five books of Moses." },
      { label: "Kippēr = Purge & Ransom", kind: "word", detail: "Much richer than 'hide'—blood *cleanses* the sacred home AND *pays* the covenant ransom." },
    ],
    verseCommentary: [
      { ref: "Lev 16:22", note: "What a poetic destination: **`ʾereṣ gǝzērāh`** ('a **cut-off** land')—sin gets *severed permanently* from the camp." },
    ],
    featuredStrongs: ["H3722", "H5771", "H6588"],
    godCharacterRecap: {
      headline: "At the Exact Center of Torah Stands One Word: *Cleanse & Banish Guilt Forever.*",
      attributes: ["Pollution-Purger", "Guilt-Remover", "Ransom-Provider", "Holiness-Keeper"],
      summary: "Leviticus 16 proves God wasn't obsessed with nitpicky rules—He was obsessed with *keeping the doorway open* between His holiness and broken sinners.",
    },
    quiz: [
      {
        prompt: "What significant literary position does Leviticus 16 (Yom Kippur) occupy in the Pentateuch?",
        options: ["A late appendix added after Deuteronomy's farewell", "The structural and theological center of the Torah", "An introductory summary preceding Genesis creation", "A closing footnote dedicated solely to Levite guards"],
        correctIndex: 1,
        explanation: "Leviticus 16 (Yom Kippur) sits right at the heart of the five-book Pentateuch—atonement enables God's holy dwelling among people."
      },
      {
        prompt: "What vivid phrase describes where the live goat carries Israel's confessed sins in Leviticus 16:22?",
        options: ["A walled fortress along Egypt's eastern border", "A remote, cut-off land severing guilt completely", "A sheltered pasture reserved for priestly flocks", "A high ridge overlooking Bethel's ancient altar"],
        correctIndex: 1,
        explanation: "Hebrew ʾereṣ gǝzērāh ('cut-off land') pictures total severance of confessed sin from God's camp (cf. Psalm 103:12)."
      },
    ],
    reflectionPrompt: "How does knowing **Leviticus 16** sits right at the heart of Torah challenge any view of the OT as 'grace-free'?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-num-21-nachash",
    slug: "sch-w6-num-21-nachash-nechosheth",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 133,
    title: "Nāḥāš Nǝḥōšeṯ: Bronze Serpent Sound-Play",
    subtitle: "Numbers 21:4–9—*triple snake/bronze/pole pun* echoed in **John 3:14.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Numbers 21:4–9", bookCode: "NUM", chapter: 21, startVerse: 4, endVerse: 9 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Year 40 (Arabah Desert)",
      author: "Moses",
      region: "Edom Border / Arabah (Timna Copper Zone!)",
      setting: "Hebrew bursts with eerie sonic resonance in **v. 9**: **`נְחַשׁ נְחֹשֶׁת` (*nǝḥaš nǝḥōšeṯ* — 'serpent of bronze.')**. Wait—why **lift the *exact image* of the deadly curse** onto a banner pole (**`nēs` — military standard.**)? Because **sin's curse gets *nailed up publicly* so staring *in helpless faith* heals the dying.** Centuries later, **Hezekiah *smashed* it** (`Nehushtan`, 2 Ki 18:4) when superstition replaced trust—and **Jesus seized it in John 3:14.**",
      archaeologyNote: "Incredible find at **Timna** (inside the *exact Arabah valley* of Numbers 21.): archaeologists excavated a **gilded bronze snake figurine** (~5 inches long) in a Midianite copper-mine shrine.",
      culturalInsights: ["Watch **John 3:14–16**: the world's most famous verse (`For God so loved…`) grows directly *out* of **Numbers 21's bronze serpent.**"],
    },
    contextChips: [
      { label: "Timna Bronze Snake Find", kind: "archaeology", detail: "Discovered in the exact copper-mining valley south of the Dead Sea—wilderness bronze realism." },
      { label: "Nēs = 'Lifted Banner'", kind: "word", detail: "Zero magic charm—just **looking up at the curse borne visibly.** (John 3:14; 2 Cor 5:21.)." },
    ],
    verseCommentary: [
      { ref: "Num 21:9", note: "Notice *they did not pray to the metal*—they obeyed God's **Word** looking up. (When they worshipped it later, Hezekiah trashed it.)." },
    ],
    featuredStrongs: ["H7200", "H2416", "H5337"],
    godCharacterRecap: {
      headline: "God Displays the Curse Publicly on a Pole—So One Look of Faith Turns Venom Into Life.",
      attributes: ["Curse-Bearer", "Faith-Healer", "Idolatry-Breaker", "Cross-Foreshadower"],
      summary: "John 3:14 unlocks Numbers 21 completely: **Jesus became *curse* lifted high (`2 Cor 5:21`)** so every bitten sinner simply *looks and lives.*",
    },
    quiz: [
      {
        prompt: "What remarkable 2-word Hebrew alliteration sits in Numbers 21:9 ('bronze serpent')?",
        options: ["šālôm ʿôlām, everlasting peace", "nǝḥaš nǝḥōšeṯ, snake of bronze", "bārāʾ ʾereṣ, creator of earth", "lēḇ ṭāhôr, purified heart"],
        correctIndex: 1,
        explanation: "Numbers 21:9 puns nǝḥaš nǝḥōšeṯ ('serpent of bronze')—lifting the very emblem of the curse, foreshadowing Christ made sin for us."
      },
      {
        prompt: "Why did godly King Hezekiah smash Moses' historic bronze serpent 700 years later (2 Ki 18:4)?",
        options: ["Assyrian treaties demanded dismantling ancient shrines", "People turned a grace relic into an idol burning incense", "Priests needed recycled bronze for new temple trumpets", "He mistook it for a Canaanite monument from Bethel"],
        correctIndex: 1,
        explanation: "In 2 Kings 18:4, Hezekiah smashed Moses' serpent ('Nehushtan') because people worshiped the relic instead of trusting the living God."
      },
    ],
    reflectionPrompt: "Where do you try *scrubbing venom out yourself* instead of simply *looking up* at the lifted Son of John 3:14?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-deu-8-anah",
    slug: "sch-w6-deu-8-anah-motsa-pi-yhwh",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 134,
    title: "ʿĀnāh & Môṣāʾ Pî-YHWH: Wilderness Grammar",
    subtitle: "Deuteronomy 8:1–10—*Piel 'humbled'* + **'every *going-forth* of God's mouth.'**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Deuteronomy 8:1–10", bookCode: "DEU", chapter: 8, startVerse: 1, endVerse: 10 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Plains of Moab",
      author: "Moses",
      region: "Transjordan",
      setting: "In **v. 2–3**, **`עָנָה` (*ʿānāh*, Piel)** is wrongly pictured as harsh crushing—actually meaning **'bring low into humble dependence'** (mirroring *yāsar* in v. 5 = **loving parental coaching.**). Look at **v. 3's exact phrase**: **`כָּל־מוֹצָא פִי־יְהוָה`** — literally **'every *outgoing/utterance* from the mouth of YHWH.'** Notice *not merely written ink*, **but God's *ongoing living speech & decree***.",
      archaeologyNote: "Ancient Hebrew has *zero* word separating 'natural law' from 'God's mouth'—every rainfall, harvest, and heartbeat hangs on **God's continuous sustaining utterance.**",
      culturalInsights: ["In **v. 10**, Israel receives Torah's **only explicit *Grace After Meals* command.** (*'When you have eaten and are satisfied, **praise (`bēraḵ`) the LORD.**'*) — source of Jewish *Birkat Hamazon.*"],
    },
    contextChips: [
      { label: "Môṣāʾ Pî = 'Outgoing Word'", kind: "word", detail: "Living breath of God—quoted verbatim in Greek by Jesus (`ekporeuomenō`, Matt 4:4)." },
      { label: "Grace *After* Meals", kind: "culture", detail: "Full bellies breed forgetfulness faster than empty ones—so Deut 8:10 puts praise *after* dinner." },
    ],
    verseCommentary: [
      { ref: "Deu 8:5", note: "Note the **parental Hebrew heart**: *'just as a **father** disciplines his **son**'*—wilderness = classroom, never abandonment." },
    ],
    featuredStrongs: ["H3899", "H1288", "H3820"],
    godCharacterRecap: {
      headline: "Every Breath, Crumb & Living Word Flows Straight From a Coaching Father's Mouth",
      attributes: ["Coaching-Father", "Speaking-Sustainer", "Humility-Trainer", "Good-Land-Giver"],
      summary: "Hunger didn't prove God forgot Israel—hunger taught Israel *what truly keeps human souls alive.*",
    },
    quiz: [
      {
        prompt: "What unique table practice is explicitly commanded in Deuteronomy 8:10?",
        options: ["Fasting strictly before each Sabbath meal", "Praising God after eating and being satisfied", "Standing upright while breaking harvest bread", "Sharing every meal outdoors beneath olive trees"],
        correctIndex: 1,
        explanation: "Deuteronomy 8:10 uniquely commands blessing God after eating and feeling full—guarding prospering hearts against amnesia."
      },
      {
        prompt: "How does Deuteronomy 8:5 interpret the 40-year wilderness hardship?",
        options: ["Random calamity delaying entrance through poor luck", "A father lovingly disciplining and training his child", "A strategic retreat forced by stronger desert tribes", "A temporary suspension of the covenant with Abraham"],
        correctIndex: 1,
        explanation: "Deuteronomy 8:5 reframes 40 years of hardship as fatherly coaching designed to cultivate humble, lasting trust."
      },
    ],
    reflectionPrompt: "What happens if we add *ten seconds of grateful 'Deut 8:10' praise* right *after* good days as well as before?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-deu-18-nabi",
    slug: "sch-w6-deu-18-nabi-kamoni",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 135,
    title: "Nāḇîʾ Kāmōnî: A Prophet *Like Me*",
    subtitle: "Deuteronomy 18:15–19—*singular collective syntax* culminating in **Acts 3:22.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Deuteronomy 18:15–19", bookCode: "DEU", chapter: 18, startVerse: 15, endVerse: 19 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Plains of Moab",
      author: "Moses",
      region: "Transjordan",
      setting: "Hebrew **`נָבִיא` (*nāḇîʾ*, singular.)** functions **brilliantly on *two stacked tiers***: **1) *Collective series*** (succession of faithful prophets like Joshua, Samuel, Elijah, Jeremiah speaking God's Word instead of Canaanite occult.) **AND 2) *Singular Pinnacle*** (**Deut 34:10** admits *'no prophet has risen like Moses… **yet.**'*)—exploding in **John 1:21, 6:14, Acts 3:22 & 7:37** onto **Jesus.**",
      archaeologyNote: "Deut 18:10–14 bans pagan **divination, necromancy, and omen-reading** (documented across Akkadian liver-omen clay models)—Israel receives **personal moral *Words***, never occult hacks.",
      culturalInsights: ["**`'ēlaw tišmāʿûn` ('To HIM you MUST listen.' — v. 15)** echoes verbatim from the **Mount of Transfiguration** (*'LISTEN to Him.'*, Matt 17:5)."],
    },
    contextChips: [
      { label: "'From Among Your Brothers'", kind: "word", detail: "Truly *human*, genuinely Israelite—anticipating the Incarnation (Heb 2:17)." },
      { label: "Matt 17:5 Transfiguration", kind: "word", detail: "The Father's thunder literally quotes Deut 18:15's exact Hebrew command over Jesus." },
    ],
    verseCommentary: [
      { ref: "Deu 18:18", note: "What makes Jesus' teaching unmistakably divine? **'I will put My words in His mouth.'** (cf. John 12:49.)." },
    ],
    featuredStrongs: ["H5030", "H8085", "H1697"],
    godCharacterRecap: {
      headline: "God Replaces Occult Guesswork With a Personal Prophet Who Speaks the Father's Own Heart",
      attributes: ["Clear-Communicator", "Word-Giver", "Occult-Liberator", "Christ-Promising"],
      summary: "We never need horoscopes or secret omens: **God sent His own mouth-to-mouth Prophet, and commands: *'Listen to HIM.'***",
    },
    quiz: [
      {
        prompt: "Which Gospel event explicitly echoes Deuteronomy 18:15's command 'You must listen to him.'?",
        options: ["The feeding of the four thousand", "The Transfiguration beside Moses", "The calming of the Galilean storm", "The healing at the pool of Bethesda"],
        correctIndex: 1,
        explanation: "At the Transfiguration (Matt 17:5 / Mark 9:7), Moses stands aside as the Father echoes Deut 18:15: 'This is My Son—listen to Him.'"
      },
      {
        prompt: "What Canaanite practices does Israel's prophetic office cleanly replace in Deuteronomy 18?",
        options: ["Seasonal agricultural rites celebrating spring rains", "Divination, sorcery, omens, and consulting the dead", "Formal diplomatic treaties sealed by royal scribes", "Choral temple laments honoring fallen village elders"],
        correctIndex: 1,
        explanation: "Israel's prophetic office replaces occult manipulation with God's clear, living moral Word."
      },
    ],
    reflectionPrompt: "Where might modern anxieties tempt you to chase 'omens or certainty hacks' instead of simply listening to Jesus' voice?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-deu-30-rom-10",
    slug: "sch-w6-deu-30-lo-nipleth-rom-10",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 136,
    title: "Lōʾ-Niplēʾṯ: 'Too Hard' Refuted",
    subtitle: "Deuteronomy 30:11–14—*near in your mouth & heart* + **Paul's daring Romans 10 twist.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Deuteronomy 30:11–14", bookCode: "DEU", chapter: 30, startVerse: 11, endVerse: 14 }],
    historicalContext: {
      era: "Exodus & Wilderness",
      date: "Plains of Moab",
      author: "Moses",
      region: "Transjordan",
      setting: "In **v. 11**, **`לֹא־נִפְלֵאת`** (*lōʾ-niplēʾṯ*, Niphal of *pālāʾ* — **'not *too wondrous/out-of-reach*'**.) demolishes every lazy excuse: **you don't need an astronaut climb to heaven OR a deep-sea voyage.** **God's Word sits *right inside your mouth and heart.*** Watch **Paul in Romans 10:6–8** *quote it boldly*: **you don't have to climb heaven to *fetch Christ down*, or descend the abyss to *raise Christ up*—because the *Gospel of faith* already sits right on your lips.**",
      archaeologyNote: "Ancient Near Eastern hero epics (*Gilgamesh*.) sent heroes across deadly cosmic oceans hunting immortality—Genesis/Deuteronomy flips it: **God brings life *straight to your doorstep.***",
      culturalInsights: ["Notice the context **Deut 30:6** just *promised*: **'God Himself will circumcise your heart.'**—grace supplies the power *before* 30:11 calls it 'near'."],
    },
    contextChips: [
      { label: "Anti-Gilgamesh", kind: "culture", detail: "No epic quest across seas for secret truth—God puts life *straight in your mouth and heart.*" },
      { label: "Deut 30 → Rom 10:6–8", kind: "word", detail: "Paul performs classic Jewish *pesher*, hearing **Christ's Incarnation & Resurrection** right in Moses." },
    ],
    verseCommentary: [
      { ref: "Deu 30:14", note: "What makes obedience *joyful* rather than crushing? **Grace already moved the Word *inside* (Jer 31:33).**" },
    ],
    featuredStrongs: ["H1697", "H3820", "H8451"],
    godCharacterRecap: {
      headline: "God Never Hides Salvation on an Impossible Mountaintop—He Places It Right on Your Lips.",
      attributes: ["Accessible-Truth", "Heart-Circumciser", "Quest-Ender", "Near-Word"],
      summary: "Stop thinking you have to climb ladders to earn heaven: **Christ already came *down*, rose *up*, and moved *in.***",
    },
    quiz: [
      {
        prompt: "What vital grace promise precedes Deuteronomy 30:11–14's assurance that obedience isn't 'too hard'?",
        options: ["Doubled harvest yields across every tribal valley", "God promising to circumcise and renew their hearts", "Stronger bronze weapons guarding eastern borders", "Immunity from drought throughout future generations"],
        correctIndex: 1,
        explanation: "Deuteronomy 30:6 precedes v. 11–14: God Himself supplies renewed heart-power before commanding heartfelt love."
      },
      {
        prompt: "How does Paul re-apply 'who will ascend into heaven / cross the sea?' in Romans 10:6–8?",
        options: ["Arguing that pilgrims must first journey to Mount Sinai", "Christ already came down and rose, so faith simply trusts", "Claiming Moses rescinded earlier covenant obligations", "Limiting salvation strictly to written scroll memorizers"],
        correctIndex: 1,
        explanation: "In Romans 10:6–8, Paul insists faith doesn't try fetching Christ down (Incarnation) or raising Him up (Resurrection)—He accomplished both."
      },
    ],
    reflectionPrompt: "Do you quietly treat God's will like a riddle locked on Mount Olympus—instead of trusting Deut 30:14's joyful nearness?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-jos-24-abad",
    slug: "sch-w6-jos-24-abad-fifteen-times",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 137,
    title: "ʿĀḇaḏ × 15: Serve, Worship & Work",
    subtitle: "Joshua 24:14–24—*keynote verb flooding Shechem* + **double meaning of *ʿāḇaḏ.***",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Joshua 24:14–24", bookCode: "JOS", chapter: 24, startVerse: 14, endVerse: 24 }],
    historicalContext: {
      era: "Conquest & Judges",
      date: "Shechem Renewal",
      author: "Joshua",
      region: "Shechem",
      setting: "Hebrew **`עָבַד` (*ʿāḇaḏ*)** hammers **Joshua 24 *fifteen+ times*.** Why? Because in Hebrew, **one single verb fuses *work · serve · worship.*** (remember Gen 2:15 in Eden.). Notice **Joshua doesn't even ask *IF* you will worship**—humans are wired as **worshipping creatures**. The *only* question is **WHICH master gets your life: *Egypt's old gods, Amorite idols, OR YHWH?***",
      archaeologyNote: "Watch **Joshua's subtle verb irony**: Israel was just liberated *from* **`bêṯ ʿăḇāḏîm` ('house of slaves' — Pharaoh.)**—and now joyfully chooses **`ʿăḇōḏ` ('glad service' — YHWH.)**.",
      culturalInsights: ["Repeated *Leitwort* ('leading word') is **Hebrew rhetoric's #1 megaphone**—never skim past a verb repeated 15×."],
    },
    contextChips: [
      { label: "ʿĀḇaḏ = Work + Worship", kind: "word", detail: "Zero artificial wall between Monday job and Sunday praise—both are service to your King." },
      { label: "Everybody Serves *Something*", kind: "culture", detail: "Joshua 24:15 gives zero 'neutral atheist' bench—you always reflect whatever master you choose." },
    ],
    verseCommentary: [
      { ref: "Jos 24:15", note: "Note the **quiet leadership**: *'Choose **for yourselves**… **as for me**'.*—modeling integrity without coercing consciences." },
    ],
    featuredStrongs: ["H5650", "H1285", "H3374"],
    godCharacterRecap: {
      headline: "God Frees Us From Tyrant Masters So Service Becomes Glad, Voluntary Love",
      attributes: ["Liberating-Master", "Voluntary-Lover", "Holy-Jealous", "House-Anchor"],
      summary: "Nobody walks totally un-served—and discovering YHWH's yoke beats every Pharaoh or idol on earth.",
    },
    quiz: [
      {
        prompt: "What three English concepts unite inside the single Hebrew verb *ʿāḇaḏ* repeated throughout Joshua 24?",
        options: ["Run, hide, and endure silently", "Work, serve, and worship together", "Buy, sell, and trade honestly", "Read, sing, and march boldly"],
        correctIndex: 1,
        explanation: "Hebrew ʿāḇaḏ unites ordinary labor, loyal service, and sacred worship—every faithful task becomes worship offered to the true Master."
      },
      {
        prompt: "What sharp contrast defines the choice offered in Joshua 24:15?",
        options: ["Religious devotion versus neutral freedom from masters", "Which master to serve: rival idols or liberating YHWH", "Economic prosperity versus austere desert poverty", "Rapid military conquest versus patient settlement"],
        correctIndex: 1,
        explanation: "Joshua 24:15 assumes every heart serves something—the real choice is between hollow idols and the liberating LORD."
      },
    ],
    reflectionPrompt: "If someone inspected your calendar and bank statement, *which master* would appear to get your daily *ʿāḇaḏ*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-1sa-2-qeren",
    slug: "sch-w6-1sa-2-qeren-meshicho",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 138,
    title: "Qeren & Mǝšîḥô: Horn of Messiah",
    subtitle: "1 Samuel 2:1–10—*bull-horn metaphor* + **Hannah's prophetic *qeren*.**",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "1 Samuel 2:1–10", bookCode: "1SA", chapter: 2, startVerse: 1, endVerse: 10 }],
    historicalContext: {
      era: "United Monarchy",
      date: "Shiloh Sanctuary",
      author: "Hannah",
      region: "Shiloh",
      setting: "Hannah's hymn opens **AND closes** with the exact **Hebrew *inclusio*:** **`קֶרֶן` (*qeren*, 'HORN.')** — *'my **horn** is lifted high'* (**v. 1**) ↔ *'He will exalt the **horn** of His **Anointed / Messiah (`mǝšîḥô`)**.'* (**v. 10**.). Across the ancient Near East, **horns** adorned wild bulls, kings' helmets, and **altar corners**—embodying **unstoppable strength, dignity, and rescue.** (echoed in **Luke 1:69: *'a HORN of salvation.'***).",
      archaeologyNote: "Four-horned **limestone altars** unearthed at **Beersheba, Megiddo, and Arad** confirm carved corner horns (*qarnōṯ*) where fugitives grabbed mercy (1 Ki 1:50).",
      culturalInsights: ["Watch **v. 6**: **'*brings down to Sheol and raises up.*'**—astonishing early seed of **resurrection confidence.**"],
    },
    contextChips: [
      { label: "Qeren Bookend (v. 1 ↔ v. 10)", kind: "word", detail: "Personal joy (v. 1) widens out into cosmic royal victory (*Messiah's horn*, v. 10)." },
      { label: "Luke 1:69 'Horn of Salvation'", kind: "word", detail: "Zechariah borrows Hannah's exact idiom praising the coming baby Jesus." },
    ],
    verseCommentary: [
      { ref: "1Sa 2:2", note: "*'No one is holy (`qādôš`)… no **Rock** (`ṣûr`)'*—Hebrew links holiness tightly to **unshakeable faithfulness.**" },
    ],
    featuredStrongs: ["H4899", "H6697", "H3444"],
    godCharacterRecap: {
      headline: "Hannah's Private Miracle Lifted the First Song About the Strength of God's Messiah",
      attributes: ["Horn-Exalter", "Sheol-Raiser", "Unmatched-Rock", "All-Knowing-Weigher"],
      summary: "When God lifts a humbled soul's dignity, His song rarely stays small—it ripples 1,000 years straight to Bethlehem.",
    },
    quiz: [
      {
        prompt: "What Hebrew *inclusio* (opening & closing bookend) frames Hannah's entire prayer in 1 Samuel 2:1–10?",
        options: ["Sword framing battlefield judgment", "Horn, qeren, opening and closing", "Silver honoring temple generosity", "Crown marking future tribal unity"],
        correctIndex: 1,
        explanation: "Qeren ('horn') forms an inclusio around Hannah's prayer—personal vindication (v. 1) rising into Messiah's exalted horn (v. 10; cf. Luke 1:69)."
      },
      {
        prompt: "Which remarkable future hope peeks out early in 1 Samuel 2:6?",
        options: ["A promise that Israel would rebuild Memphis in Egypt", "God brings down to Sheol and raises up to life", "Assurance that seasonal rains would never cease", "Prophecy predicting Shiloh's walls would never fall"],
        correctIndex: 1,
        explanation: "1 Samuel 2:6 glimpses resurrection hope early—even death does not hold final veto under God's sovereignty."
      },
    ],
    reflectionPrompt: "Where has God lifted *your* 'horn' out of humiliation—and how could you turn that story into a Hannah-style song?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-1sa-15-shama",
    slug: "sch-w6-1sa-15-shama-qesem-obedience",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 139,
    title: "Šāmaʿ & Qesem: Hearing vs. Divination",
    subtitle: "1 Samuel 15:22–23—*the poetic syntax turning Saul's excuse inside out.*",
    xpReward: 255,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "1 Samuel 15:22–23", bookCode: "1SA", chapter: 15, startVerse: 22, endVerse: 23 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 1025 BC",
      author: "Samuel / Historian",
      region: "Gilgal",
      setting: "Hebrew **`שָׁמַע` (*šāmaʿ*)** carries **double meaning**: *physically hearing* **AND** *actively obeying* (**'to hear IS to heed.'**). Watch the **poetic couplet in v. 22**: **`ṭôḇ`** ('better.') frames both halves—elevating **listening (*šāmaʿ*) + paying attention (*qāšaḇ*)** clean over *burnt offerings and fat.* Then **v. 23** hits with lethal irony: **`קֶסֶם` (*qesem*, 'divination' — foreshadowing Saul *literally* visiting the Endor medium in 1 Sam 28.)**",
      archaeologyNote: "Mesopotamian kings used **sacrificial liver omens** (*extispicy*) to steer politics; **Saul inverted religion into leverage**, forfeiting his throne.",
      culturalInsights: ["Note **Hebrew `māʾas`** (*'rejected'*): **Saul rejected (`māʾastā`) God's Word → God rejected (`wayyimʾāsǝḵā`) Saul as king.**—*exact mirror justice. (lex talionis.)*"],
    },
    contextChips: [
      { label: "Šāmaʿ = Hear + Obey", kind: "word", detail: "In Hebrew thought, listening without action means you never truly heard at all." },
      { label: "Foreshadowing 1 Sam 28", kind: "word", detail: "Rebellion = *qesem* (divination)—eerily predicting Saul's midnight panic at Endor." },
    ],
    verseCommentary: [
      { ref: "1Sa 15:23", note: "Note exact verbal echo: *'Because you **rejected** (`māʾastā`) the Word… He has **rejected** (`yimʾāsǝḵā`) you.'*" },
    ],
    featuredStrongs: ["H8085", "H1697", "H2077"],
    godCharacterRecap: {
      headline: "True Worship Begins With Open Ears—Because Refusing God's Word Quietly Turns Religion Into Magic",
      attributes: ["Word-Honoring", "Sincerity-Valuing", "Just-Mirror", "Manipulation-Hating"],
      summary: "We never bribe God into blessing our edits; humble listening beats every polished ritual hands down.",
    },
    quiz: [
      {
        prompt: "What ironic foreshadowing lies inside Samuel calling rebellion 'divination' (*qesem*, 1 Sam 15:23)?",
        options: ["Saul later abandoned battle plans to serve as high priest", "In 1 Samuel 28 Saul literally seeks a medium at Endor", "Saul migrated across the Jordan to worship Moab's gods", "The word qesem describes routine wartime scout reports"],
        correctIndex: 1,
        explanation: "Calling rebellion 'divination' (qesem) grimly foreshadows Saul's desperate midnight visit to the medium at Endor thirteen chapters later."
      },
      {
        prompt: "How does Hebrew *māʾas* create exact poetic justice at the end of 1 Samuel 15:23?",
        options: ["It shifts praise repeatedly onto Samuel's loyal sons", "Saul rejected God's Word, so God rejected him as king", "It refers strictly to rejecting the fattened Amalekite rams", "It contrasts royal robes against simple prophetic garments"],
        correctIndex: 1,
        explanation: "Repeating māʾas ('reject') twice delivers exact poetic justice—ignoring God's voice forfeits true authority."
      },
    ],
    reflectionPrompt: "Do you catch yourself *hearing* a clear biblical conviction—yet delaying the *active half* of *šāmaʿ*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-2sa-23-berith",
    slug: "sch-w6-2sa-23-berith-olam-david",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 140,
    title: "Bǝrîṯ ʿÔlām: David's Last Words",
    subtitle: "2 Samuel 23:1–7—*morning sunrise without clouds* + **'ordered & secured.'**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "2 Samuel 23:1–7", bookCode: "2SA", chapter: 23, startVerse: 1, endVerse: 7 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 971 BC",
      author: "David (final poetic oracle)",
      region: "Jerusalem",
      setting: "In **v. 1**, **`נְאֻם`** (*nǝʾum*, prophetic oracle.) elevates David from king to **Messianic prophet.** Knowing **his own family house stands flawed (`lōʾ-ḵēn`.)**, David throws his *entire* weight onto **`בְּרִית עוֹלָם` (*bǝrîṯ ʿôlām* — 'everlasting covenant.')**: **`ʿărûḵāh ba-kōl û-šǝmurāh` — *'ordered in every detail and securely guarded.'***",
      archaeologyNote: "Watch the **Eden-rain image in v. 4**: a righteous ruler acts like **cloudless morning sun shining over rain-washed sprouting grass (`yāṣāʾ`.)**—exact opposite of scorching desert tyrants.",
      culturalInsights: ["David's final poem admits *his own house failed*—yet **God's `bǝrîṯ ʿôlām` never falters.** (pure grace for broken families.)."],
    },
    contextChips: [
      { label: "Nǝʾum = Prophet Formula", kind: "word", detail: "Usually reserved for *'declares the LORD'*—here crowning David's dying Messianic vision." },
      { label: "Secured Beyond Family Flaws", kind: "word", detail: "2 Sam 11–20 broke David's house—yet *God's eternal covenant stood rock-solid.*" },
    ],
    verseCommentary: [
      { ref: "2Sa 23:5", note: "What rests under a dying sinner's head? **Not spotless children—God's *ordered & guarded everlasting covenant.***" },
    ],
    featuredStrongs: ["H1285", "H5769", "H8104"],
    godCharacterRecap: {
      headline: "Even When Family Stories Fracture, God's Everlasting Covenant Stands Ordered and Guarded",
      attributes: ["Covenant-Guarantor", "Morning-Light-King", "Spirit-Speaker", "Salvation-Maker"],
      summary: "David died looking past his messy household straight toward the **Cloudless Morning Light**—our spotless Son of David.",
    },
    quiz: [
      {
        prompt: "What deeply honest confession anchors David's dying comfort in 2 Samuel 23:5?",
        options: ["His household maintained spotless loyalty across decades", "Though his house faltered, God's covenant stands secured", "His final ambition was expanding Zion's cedar palace", "Solomon composed these lines to defend royal taxation"],
        correctIndex: 1,
        explanation: "2 Samuel 23:5 finds dying peace not in flawless family resumes, but in God's everlasting, ordered, and secured covenant."
      },
      {
        prompt: "What refreshing natural picture describes a righteous ruler in 2 Samuel 23:4?",
        options: ["A towering volcano erupting above hostile valleys", "Morning sunlight after rain sprouting fresh grass", "A fierce winter hailstorm flattening enemy camps", "A steady desert dune shielding weary travelers"],
        correctIndex: 1,
        explanation: "2 Samuel 23:4 compares righteous rule to cloudless morning sunshine after rain—gentle, life-giving brightness fulfilled in Christ."
      },
    ],
    reflectionPrompt: "How does **2 Samuel 23:5** comfort parents, siblings, or believers carrying painful family imperfections?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-w6-1ki-8-name-theology",
    slug: "sch-w6-1ki-8-sheme-hashamayim-name",
    track: "scholar",
    unit: "Unit 10: Pentateuch & Historical Hebrew Syntax & Lexicography",
    order: 141,
    title: "Šǝmê Haš-Šāmayim & Name Theology",
    subtitle: "1 Kings 8:27–30—*superlative Hebrew grammar* proving **zero box holds God.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "1 Kings 8:27–30", bookCode: "1KI", chapter: 8, startVerse: 27, endVerse: 30 }],
    historicalContext: {
      era: "United Monarchy",
      date: "c. 960 BC",
      author: "Solomon / Historian",
      region: "Jerusalem Temple",
      setting: "In ancient Near Eastern temples, people genuinely believed their god **lived trapped inside the stone box.** Right inside **his own dedication speech**, Solomon detonates that myth with **Hebrew's ultimate superlative construct**: **`שְׁמֵי הַשָּׁמַיִם` (*šǝmê haš-šāmayim* — 'the *highest heaven* of heavens.')** *CANNOT contain You.* How then can God dwell *there* AND *hear prayers here*? Through **Deuteronomy's *Name (`Šēm`) Theology***: **'My *Name* will be there.'**—**transcendent *AND* intimately attentive.**",
      archaeologyNote: "Watch **Deut 12 → 1 Ki 8 → John 1:14 → Acts 7:48**: **Stephen quotes 1 Ki 8's theology** right before martyrdom, proving God never got locked inside Herod's masonry.",
      culturalInsights: ["Notice the verb **`sālaḥ` ('forgive', v. 30)**—used **45× in OT, *exclusively* with God as subject.** Only *He* wipes guilt off the ledger."],
    },
    contextChips: [
      { label: "Superlative Construct", kind: "word", detail: "'Heaven of heavens' = highest possible tier (*like 'King of kings' / 'Holy of holies'.*)." },
      { label: "Sālaḥ = Divine Only", kind: "word", detail: "Verb 'forgive' (v. 30) *never once* takes a human subject in the entire Hebrew Bible." },
    ],
    verseCommentary: [
      { ref: "1Ki 8:29", note: "What makes a stone room sacred? Not magical walls—**God's *eyes open day and night* hearing mercy.**" },
    ],
    featuredStrongs: ["H8064", "H8034", "H5545"],
    godCharacterRecap: {
      headline: "Too Vast for the Highest Cosmos—Yet Close Enough to Hear Every Whispered 'Forgive.'",
      attributes: ["Uncontainable", "Name-Dwelling", "Eyes-Open-24/7", "Sole-Forgiver"],
      summary: "We never shrink God inside stone walls or schedules—yet His *Name* bends straight down to *hear and forgive.*",
    },
    quiz: [
      {
        prompt: "What Hebrew grammatical construction is *šǝmê haš-šāmayim* ('highest heaven', 1 Ki 8:27)?",
        options: ["A dual plural restricted to day and night skies", "A superlative construct meaning heaven of heavens", "An Aramaic idiom borrowed from Phoenician builders", "A feminine command calling clouds to descend"],
        correctIndex: 1,
        explanation: "Šǝmê haš-šāmayim ('heaven of heavens') uses the Hebrew superlative construct—like Song of Songs or King of kings—no realm can cage God."
      },
      {
        prompt: "What striking lexical fact characterizes the Hebrew verb *sālaḥ* ('forgive', v. 30) across the entire OT?",
        options: ["Humans routinely invoke it during village reconciliations", "It takes God exclusively as subject across the OT", "It applies primarily to forgiving financial grain loans", "It appears solely inside the poetic speeches of Job"],
        correctIndex: 1,
        explanation: "Across the entire OT, only YHWH is ever the subject of sālaḥ ('forgive')—explaining why scribes gasped when Jesus forgave sins in Mark 2:7."
      },
    ],
    reflectionPrompt: "Do you feel closer right now to God's *uncontainable vastness*—or His *eyes-open-day-and-night* attentiveness?",
    unlocksFieldGuideIds: [],
  },
];
