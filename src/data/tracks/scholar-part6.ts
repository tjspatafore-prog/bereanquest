import type { Lesson } from "./types";

/**
 * Scholar Track — Part 6 (Orders 102–121):
 * Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis
 */
export const SCHOLAR_PART_6: Lesson[] = [
  {
    id: "sch-mat-5-makarioi",
    slug: "scholar-matthew-5-makarioi-ptochoi",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 102,
    title: "Makarioi & Ptōchoi: Beatitude Grammar",
    subtitle: "Matthew 5:3–10—*present-tense* ownership & Isaiah 61 echoes of the destitute.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Matthew 5:3–10", bookCode: "MAT", chapter: 5, startVerse: 3, endVerse: 10 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 28",
      author: "Matthew",
      region: "Galilean Hillside",
      setting: "In Greek, **all eight Beatitudes** drop the verb *'are'*—shouting **`μακάριοι` (*makarioi*, G3107 — Hebrew `ʾašrê`. 'Oh, the deep God-favored flourishing of…')**.",
      archaeologyNote: "Watch **two distinct Greek words for 'poor'**: *penēs* = **working poor**; **`πτωχοί` (*ptōchoi*, G4434)** = **destitute beggar crouching empty-handed.**—meaning **every kingdom blessing starts *only* with zero self-merit.**",
      culturalInsights: ["And watch the **two *PRESENT-TENSE* bookends** (**vv. 3 & 10**): *'theirs **IS** (`estin`, RIGHT NOW.) the Kingdom of heaven.'*—while vv. 4–9 use *future* verbs promising completed consolation."],
    },
    contextChips: [
      { label: "Ptōchoi = Empty-Handed", kind: "word", detail: "Not 'fake modest'—total honest recognition of needing grace." },
      { label: "Present-Tense Bookends", kind: "word", detail: "Vv. 3 & 10: Kingdom belongs *NOW*, framing future comfort in vv. 4–9." },
    ],
    verseCommentary: [
      { ref: "Mat 5:3", note: "Wait: Beatitudes aren't **entrance requirements** to *earn* heaven—they are **congratulatory announcements** crowning unexpected outsiders." },
    ],
    featuredStrongs: ["G3107", "G4434", "G4151"],
    godCharacterRecap: {
      headline: "Jesus Opens His Greatest Sermon Welcoming Bankrupt Hands Into His Kingdom *Now.*",
      attributes: ["Blessing-Announcer", "Poor-Elevating", "Comforting", "Merciful"],
      summary: "If you feel spiritually broke today, congratulations—**you meet the single qualification of Matthew 5:3.** Empty hands hold the entire Kingdom of heaven.",
    },
    quiz: [
      {
        prompt: "What vital distinction separates Greek *ptōchos* (G4434) from *penēs* in Matt 5:3?",
        options: ["Ptōchos denotes prosperous merchants practicing thrift", "Ptōchos means destitute beggar relying wholly on grace", "Both terms are strictly interchangeable rural idioms", "Ptōchos refers exclusively to retired Roman soldiers"],
        correctIndex: 1,
        explanation: "Unlike penēs (the working poor), ptōchos describes utter destitution—every Kingdom gift starts admitting we bring zero leverage."
      },
      {
        prompt: "What tense shift sets Beatitudes #1 (v. 3) and #8 (v. 10) apart as literary bookends?",
        options: ["Both switch into past tense recalling Sinai victory", "Present tense marks theirs is the Kingdom right now", "Subjunctive mood signals a conditional future reward", "Imperative verbs command disciples to earn endurance"],
        correctIndex: 1,
        explanation: "Beatitudes #1 (v. 3) and #8 (v. 10) use present tense ('is'), bracketing future-tense promises inside already-given Kingdom joy."
      },
    ],
    reflectionPrompt: "Where do you silently try to act *self-sufficient* instead of receiving v. 3's joyful *ptōchos* freedom?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-mat-16-petra",
    slug: "scholar-matthew-16-petros-petra",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 103,
    title: "Petros, Petra & Aramaic Kēpāʾ",
    subtitle: "Matthew 16:16–19—Greek gender grammar & Caesarea Philippi bedrock.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Matthew 16:16–19", bookCode: "MAT", chapter: 16, startVerse: 16, endVerse: 19 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 29",
      author: "Matthew",
      region: "Caesarea Philippi (100-ft Limestone Cliff)",
      setting: "Dive straight into **both Greek AND underlying Aramaic.** **Greek**: masculine **`Πέτρος` (*Petros*, G4074 — Simon's male name.)** vs. feminine **`πέτρα` (*petra*, G4073 — massive bedrock cliff.)**.",
      archaeologyNote: "And in **spoken Aramaic**, Jesus likely repeated **`כֵּיפָא` (*Kēpāʾ* = Cephas — *'You are Kēpāʾ, and on this Kēpāʾ!'*)**—using **Greek's natural masculine/feminine shift** so no reader gave Peter a *female* first name.",
      culturalInsights: ["And read **v. 17** right before it: **what unlocked the confession?** *'Flesh and blood did **not** reveal this to you, **but My Father in heaven.***'"],
    },
    contextChips: [
      { label: "Petros ↔ Petra / Kēpāʾ", kind: "word", detail: "Honest exegesis honoring *both* Aramaic pun AND Christ as ultimate cornerstone." },
      { label: "Keys = Isaiah 22:22", kind: "word", detail: "Echoes Eliakim's royal steward keys—preaching Gospel doors wide open (Acts 2, 10)." },
    ],
    verseCommentary: [
      { ref: "Mat 16:18", note: "Note the **builder**: **`οἰκοδομήσω μου τὴν ἐκκλησίαν`** — **'*I* will build *MY* church.'**—zero fragile human ownership." },
    ],
    featuredStrongs: ["G4074", "G4073", "G932"],
    godCharacterRecap: {
      headline: "Jesus Himself Builds His Church on Revealed Confession—And Death Cannot Hold Out.",
      attributes: ["Church-Builder", "Father-Revealed", "Death-Storming", "Key-Giver"],
      summary: "Peter stood *shaky* ten seconds later (v. 23)—yet **Jesus never wobbles as Architect.** Every time someone confesses *'You are the Messiah.'*, another living stone snaps onto *His* rock.",
    },
    quiz: [
      {
        prompt: "What grammatical reason explains why Matthew wrote *Petros* (masculine) alongside *petra* (feminine) in Matt 16:18?",
        options: ["Two completely unrelated roots borrowed from distant dialects", "Masculine Petros fits a man's name while feminine petra marks bedrock", "A Latin scribal correction inserted during late antique copying", "Deliberate geographic contrast separating Caesarea from Jerusalem"],
        correctIndex: 1,
        explanation: "In Greek, a man's name takes masculine Petros while bedrock takes feminine petra—both echoing the single Aramaic title Kēpāʾ."
      },
      {
        prompt: "Whose authority stands behind the guarantee 'the gates of Hades will not prevail'?",
        options: ["Peter's unshakeable personal consistency under pressure", "Jesus' promise that He Himself builds His church", "Imperial legal protection granted across Judea and Rome", "Generous patrons funding early house assemblies"],
        correctIndex: 1,
        explanation: "The church survives every era solely because Christ sovereignly commits: 'I will build My church.'"
      },
    ],
    reflectionPrompt: "How does remembering *'*I* will build *MY* church'* lift anxious burden off imperfect Christians today?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-mrk-1-schizo",
    slug: "scholar-mark-1-schizo-euthys",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 104,
    title: "Schizō & Euthys: Mark's Sprint-Speed Grammar",
    subtitle: "Mark 1:9–15—**41× *euthys*** + Isaiah 64:1 *sky-tearing* prayer answered.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Mark 1:9–15", bookCode: "MRK", chapter: 1, startVerse: 9, endVerse: 15 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 60–65",
      author: "Mark",
      region: "Jordan River",
      setting: "Reading Mark aloud feels like **riding a sprint horse.** Watch **`εὐθύς` (*euthys*, G2112 — 'IMMEDIATELY.')** fire **~41 times across 16 short chapters**—capturing unstoppable royal momentum.",
      archaeologyNote: "And look at **`σχιζομένους` (*schizō*, G4977 — 'ripped/torn apart.')**: **unlike Matthew & Luke's softer *'opened'*** (`anoigō`), Mark uses **violent tearing**—directly answering **Isaiah 64:1's desperate 700-year prayer**: **'Oh, that You would *REND* the heavens and come down.'**",
      culturalInsights: ["Paired **Spirit (*pneuma*, G4151) *drove* (`ekballō` — 'cast/hurled.')** Him straight into the desert—same vigorous verb used for casting out demons."],
    },
    contextChips: [
      { label: "Isa 64:1 Answered", kind: "word", detail: "Israel begged God to *rip open* the sky—at Jordan, He finally did." },
      { label: "41× 'Euthys' Pace", kind: "word", detail: "Fast, urgent eyewitness style matching Peter's vivid preaching." },
    ],
    verseCommentary: [
      { ref: "Mrk 1:11", note: "Note **Trinity standing visible simultaneously**: **Son** emerging wet · **Spirit** descending like dove · **Father** speaking delight." },
    ],
    featuredStrongs: ["G4977", "G2112", "G4151"],
    godCharacterRecap: {
      headline: "God Finally Ripped Open the Silent Sky—Sending His Beloved Son *Immediately.*",
      attributes: ["Sky-Rending", "Triune", "Beloved-Speaking", "Urgent-Rescue"],
      summary: "Seven centuries after Isaiah cried *'Tear open the heavens.'*, the Father **tore them straight open—and never zipped them shut again.**",
    },
    quiz: [
      {
        prompt: "Which ancient prophet's desperate prayer does Mark's fierce verb *schizō* ('torn open', 1:10) answer?",
        options: ["Isaiah 64:1", "Jonah 1:17", "Amos 3:7", "Esther 2:17"],
        correctIndex: 0,
        explanation: "Mark's fierce verb schizō ('torn open') answers Isaiah 64:1 ('rend the heavens and come down')—matching the torn Temple veil at Golgotha."
      },
      {
        prompt: "What stylistic Greek signature repeats ~41 times giving Mark its urgent, action-packed pace?",
        options: ["selāh", "euthys", "logos", "amēn"],
        correctIndex: 1,
        explanation: "Repeating euthys ('immediately/at once,' G2112) roughly 41 times drives Mark's urgent, action-packed eyewitness tempo."
      },
    ],
    reflectionPrompt: "Do you picture God's sky as *tightly sealed*—or *ripped wide open* welcoming His children since Mark 1:10?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-mrk-10-lytron",
    slug: "scholar-mark-10-lytron-anti",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 105,
    title: "Isaiah 53 & Anti: Mark's Suffering-Servant Ransom",
    subtitle: "Mark 10:42–45 — the substitutionary preposition `ἀντί` (*anti*) and Isaiah 53's 'many' (*rabbîm*)",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Mark 10:42–45", bookCode: "MRK", chapter: 10, startVerse: 42, endVerse: 45 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 30",
      author: "Mark",
      region: "Jericho–Jerusalem Ascent",
      setting: "Mark 10:45 anchors his Gospel's Suffering Servant Christology in a concise clause: **`δοῦναι τὴν ψυχὴν αὐτοῦ λύτρον ἀντὶ πολλῶν`** — echoing Isaiah 53:10–12, where the Servant pours out His life as a guilt offering for 'many' (*rabbîm*).",
      archaeologyNote: "Delphi slave-manumission inscriptions confirm **`λύτρον` (*lytron*, G3083)** as a standard legal payment securing freedom. The preposition **`ἀντί` (*anti*)** denotes substitutionary exchange—'in place of' (compare Matt 2:22, Archelaus reigning *anti* Herod).",
      culturalInsights: ["Paired with Isaiah 53:11–12, *pollōn* ('many') echoes Hebrew *rabbîm*—a wide, inclusive rescue rather than a narrow elite."],
    },
    contextChips: [
      { label: "Anti = 'In Place Of'", kind: "word", detail: "Substitutionary preposition describing exchange rather than mere moral example." },
      { label: "Isaiah 53 Background", kind: "word", detail: "Links Mark's 'ransom for many' directly to the Suffering Servant's *rabbîm*." },
    ],
    verseCommentary: [
      { ref: "Mrk 10:45", note: "Note *pollōn* ('many') mirroring Isaiah 53:11–12's *rabbîm*—the Servant bears the iniquities of a vast multitude." },
    ],
    featuredStrongs: ["G3083", "G1401", "G2962"],
    godCharacterRecap: {
      headline: "The True King Came Not to Demand Tribute—But to Pay *In Our Place*",
      attributes: ["Ransom-Payer", "Substituting", "Servant-King", "Freedom-Buyer"],
      summary: "If Jesus were only a cheerleader saying *'Be humble like Me.'*, nobody could ever climb free of sin. Instead He paid **the exact *lytron* freedom price *in our place.***",
    },
    quiz: [
      {
        prompt: "What crucial nuance distinguishes Greek *anti* in *lytron anti pollōn* (Mark 10:45)?",
        options: ["Beside or alongside in shared struggle", "In place of, marking direct substitution", "Over against in rhetorical disagreement", "Far above in transcendent detachment"],
        correctIndex: 1,
        explanation: "Greek anti in lytron anti pollōn carries substitutionary force ('in exchange for'), depicting Christ giving His life in place of captives."
      },
      {
        prompt: "Which massive Old Testament prophecy informs 'for many' (*pollōn*) in Mark 10:45?",
        options: ["Isaiah 53:11–12", "Job 1:6–12", "Esther 9:20–22", "Ruth 1:16–17"],
        correctIndex: 0,
        explanation: "Mark's 'for many' (pollōn) echoes Hebrew rabbîm in Isaiah 53:11–12—Jesus consistently framed His mission through the Suffering Servant."
      },
    ],
    reflectionPrompt: "Where do you feel the difference between trying to *impress* a ruler vs. serving out of joy for a King who *paid your ransom*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-luk-2-eudokia",
    slug: "scholar-luke-2-charis-eudokia",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 106,
    title: "Eudokia vs. Eudokias: Textual Gem in Luke 2:14",
    subtitle: "Why **one single Greek sigma (`-ς`)** transforms Christmas carols forever.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Luke 2:10–14", bookCode: "LUK", chapter: 2, startVerse: 10, endVerse: 14 }],
    historicalContext: {
      era: "Life of Christ (Nativity)",
      date: "c. 6–5 BC",
      author: "Luke",
      region: "Bethlehem Shepherd Fields",
      setting: "Christmas cards sing *'Peace on earth, goodwill toward men.'*—**check the oldest Greek manuscripts (`א`, `A`, `B`, `D`, `W`.) of Luke 2:14.**",
      archaeologyNote: "Watch **one single final Greek letter `ς` (sigma.)**: **`εὐδοκίας` (*eudokias*, G2107 — *genitive.*)**. Not *'good vibes toward nice people'*, rather **'Peace on earth to people *ON WHOM HIS FAVOR RESTS.*'** (Literally matching **Dead Sea Scroll Hebrew `בְּנֵי רָצוֹן` — 'people of God's gracious favor.'**)",
      culturalInsights: ["And note **who heard it first**: **rough night-shift shepherds**—testifying Christmas joy lands straight on overlooked outsiders."],
    },
    contextChips: [
      { label: "1 Letter: -α vs. -ας", kind: "archaeology", detail: "Oldest uncial codices (Sinaiticus & Vaticanus) unite on *eudokias*." },
      { label: "Qumran Parallel", kind: "archaeology", detail: "DSS *bǝnê rāṣôn* confirms 'people of God's sovereign *good pleasure*.'" },
    ],
    verseCommentary: [
      { ref: "Luk 2:11", note: "Note **three royal titles stamped onto one feeding-trough baby**: **`Savior` (`Sōtēr`, G4990.) · `Messiah` · `Lord` (`Kyrios`)**—mocking **Caesar Augustus' exact propaganda titles.**" },
    ],
    featuredStrongs: ["G2107", "G1515", "G4990"],
    godCharacterRecap: {
      headline: "God's *Eudokia* (Gracious Favor) Makes True Peace Possible on Earth.",
      attributes: ["Savior-Lord", "Good-Pleasure-Giving", "Peace-Bringing", "Shepherd-First"],
      summary: "Peace on earth isn't a pep talk asking nicer humans to smile harder—it rests solidly on **God's own *eudokia* (gracious delight)** descending inside a wooden manger.",
    },
    quiz: [
      {
        prompt: "What richer theological meaning emerges from the oldest Greek manuscript reading *eudokias* (genitive, G2107)?",
        options: ["Goodwill achieved strictly through disciplined civic virtue", "Peace toward those on whom God's gracious favor rests", "Temporary imperial harmony sustained by Roman legions", "Quiet seasonal calm observed during winter festivals"],
        correctIndex: 1,
        explanation: "The earliest Greek witness reads genitive eudokias ('of His good pleasure'), echoing Qumran's bǝnê rāṣôn—peace flows from God's free favor."
      },
      {
        prompt: "Which Roman imperial propaganda titles does Luke 2:11 boldly assign to baby Jesus?",
        options: ["Consul and Senator of the eastern provinces", "Savior and Lord, outshining Caesar Augustus", "Supreme Tribune and Prefect of Judea", "Chief Magistrate and Imperial Legate"],
        correctIndex: 1,
        explanation: "Calling the Bethlehem newborn Sōtēr ('Savior') and Kyrios ('Lord') quietly challenged Roman imperial propaganda honoring Caesar."
      },
    ],
    reflectionPrompt: "How does shifting from *'peace if humans behave'* to *'peace from God's favor'* deepen Christmas wonder?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-luk-15-splagchna",
    slug: "scholar-luke-15-splagchnizomai",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 107,
    title: "Splagchnizomai & Nekros: Prodigal Exegesis",
    subtitle: "Luke 15:20–24—*gut-deep compassion* & the Father's triple-joy crescendo.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Luke 15:20–24", bookCode: "LUK", chapter: 15, startVerse: 20, endVerse: 24 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 30",
      author: "Luke",
      region: "Judea / Perea",
      setting: "In ancient Greek, **no human ever felt *splagchnizomai* inside casual politeness.** Check **all 12 NT uses**—it describes **visceral, stomach-flipping mercy** reserved almost exclusively for **Jesus and God's Father-heart.**",
      archaeologyNote: "Watch **five rapid-fire verbs of unguarded love** in v. 20: **saw** (`long way off!`) → **felt *splagchnizomai*** (G4697.) → **sprinted (*edramen*)** → **fell on his neck** → **kept kissing (*katephilēsen*, compound intensive.)**.",
      culturalInsights: ["And notice **the boy *never gets to deliver line 3* ('treat me like a hired servant.')**—grace interrupts excuses straight into **best robe, ring, sandals, and feast.**"],
    },
    contextChips: [
      { label: "Splagchna = Gut-Deep Pity", kind: "word", detail: "Echoes Hebrew *raḥămîm* ('womb-compassion')—God's heart aches for runaways." },
      { label: "Katephilēsen = Kissed Much", kind: "word", detail: "Intensive prefix *kata-*—lavish, repeated, unashamed embrace." },
    ],
    verseCommentary: [
      { ref: "Luk 15:24", note: "Note **three joyous contrasts**: *dead → **alive** (`ezēsen`, G2222.) · lost → **found** · mourning → **celebrating.**" },
    ],
    featuredStrongs: ["G4697", "G2222", "G5485"],
    godCharacterRecap: {
      headline: "God's Heart Turns Inside Out Watching Down the Road for Homesick Runaways.",
      attributes: ["Gut-Deep-Mercy", "Sprinting-Father", "Excuse-Interrupting", "Feast-Throwing"],
      summary: "If you practiced a trembling speech hoping God might let you sleep in the toolshed, **tear it up right now.** Before you finish sentence two, *the Father is already shouting for the best robe.*",
    },
    quiz: [
      {
        prompt: "What visceral meaning pulses inside Greek *splagchnizomai* (G4697) in Luke 15:20?",
        options: ["Polite sympathy offered cautiously from a distance", "Deep gut-level, stomach-wrenching compassion", "Detached surprise upon recognizing a lost son", "Brief hesitation before setting fair terms"],
        correctIndex: 1,
        explanation: "Greek splagchnizomai (mirroring Hebrew raḥămîm) is the Gospel's signature word for Jesus' visceral, gut-deep compassion."
      },
      {
        prompt: "Which line of his rehearsed apology did the father refuse to let his returning son even finish?",
        options: ["'I have sinned against heaven and before you'", "'Make me like one of your hired servants'", "'Father, I am no longer worthy of your name'", "'Give me back the portion I wasted abroad'"],
        correctIndex: 1,
        explanation: "The father interrupts before his son can ask for hired-servant status—grace refuses to demote beloved children into nervous employees."
      },
    ],
    reflectionPrompt: "What 'hired-servant speech' have you been rehearsing in your heart toward God—when He simply calls you *home*?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-luk-24-diermeneuo",
    slug: "scholar-luke-24-diermeneuo",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 108,
    title: "Diermēneuō: Jesus' Master Hermeneutics Class",
    subtitle: "Luke 24:25–32—*burning hearts* when Christ unlocks **all Moses & the Prophets.**",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Luke 24:25–32", bookCode: "LUK", chapter: 24, startVerse: 25, endVerse: 32 }],
    historicalContext: {
      era: "Life of Christ (Resurrection)",
      date: "c. AD 30 (Easter Sunday Afternoon)",
      author: "Luke",
      region: "Road to Emmaus (~7 miles NW of Jerusalem)",
      setting: "Talk about the **greatest two-hour Bible study in human history.** Disguised Jesus steps beside two brokenhearted travelers walking **60 stadia (~7 miles)**—and **refuses to reveal His face *until* He opens the Scriptures.**",
      archaeologyNote: "Watch **Greek `διερμηνεύω` (*diermēneuō*, G1329 — root of English `'hermeneutics'!`)**: literally **'explain thoroughly across / translate cleanly.'**—*plus* **`διήνοιγεν`** (**'kept on *opening*.'**, imperfect.) used **both for *opening the Scriptures* (v. 32) AND *opening their eyes* (v. 31).**",
      culturalInsights: ["Watch **v. 27**: *Moses* + *all the Prophets* → **'the things *concerning HIMSELF*.'**—giving every **Berean** the #1 Christ-centered key to the entire Bible."],
    },
    contextChips: [
      { label: "Diermēneuō = Hermeneutics", kind: "word", detail: "Jesus Himself teaches how to read *all* of Scripture through His cross & glory." },
      { label: "60 Stadia ≈ 7 Miles", kind: "measure", detail: "Two glorious unhurried hours discovering Jesus on every OT scroll." },
    ],
    verseCommentary: [
      { ref: "Luk 24:32", note: "Note **burning hearts (`kaiomenē`, *present passive.*)**: intellectual clarity *paired with* roaring spiritual warmth." },
    ],
    featuredStrongs: ["G1329", "G2588", "G3598"],
    godCharacterRecap: {
      headline: "The Risen Jesus Loves Walking Slowly With Discouraged Hearts—Setting Scripture on Fire.",
      attributes: ["Master-Interpreter", "Road-Companion", "Eye-Opener", "Heart-Igniter"],
      summary: "If reading the Old Testament ever felt dusty, borrow Emmaus shoes. Walk beside Jesus asking *'Where are You on this page?'*—and watch cold disappointment catch bright fire.",
    },
    quiz: [
      {
        prompt: "Which modern Bible-study discipline descends straight from Greek *diermēneuō* (G1329, Luke 24:27)?",
        options: ["Biblical archaeology", "Hermeneutics", "Sacred geography", "Textual paleography"],
        correctIndex: 1,
        explanation: "English 'hermeneutics' (faithfully interpreting Scripture) derives directly from Greek diermēneuō in Luke 24:27."
      },
      {
        prompt: "What twin verb (*dianoigō*, 'open') links Scripture study and recognition in Luke 24:31–32?",
        options: ["He closed the synagogue scrolls and departed quietly", "He opened both their eyes and the Scriptures", "He recited prophetic verses aloud along the mountain", "He wrote summary notes for the returning disciples"],
        correctIndex: 1,
        explanation: "Repeating dianoigō ('open') unites Scripture exposition on the road and table recognition at Emmaus—Word and Table reveal Christ together."
      },
    ],
    reflectionPrompt: "When was the last time a passage of Scripture made your heart *'burn within you'*—and what sparked it?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-1-monogenes",
    slug: "scholar-john-1-monogenes-theos",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 109,
    title: "Monogenēs Theos & Exēgēsomai: John 1:18",
    subtitle: "John 1:14 & 18—*'only God'* manuscript witness + root of **'EXEGESIS.'**",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [
      { label: "John 1:14", bookCode: "JHN", chapter: 1, startVerse: 14, endVerse: 14 },
      { label: "John 1:18", bookCode: "JHN", chapter: 1, startVerse: 18, endVerse: 18 },
    ],
    historicalContext: {
      era: "Life of Christ / Johannine Prologue",
      date: "c. AD 85–95",
      author: "John the Apostle",
      region: "Ephesus",
      setting: "Talk about **two monumental scholar gems** closing John's prologue inside one breath (**1:18**) **(1)** Oldest papyri (**`P66`, `P75`, `א`, `B`**) read **`μονογενὴς θεός` (*monogenēs theos*, G3439.) — 'the *One and Only God* who is Himself God.'**",
      archaeologyNote: "**(2)** Check the final verb **`ἐξηγήσατο` (*exēgēsato*, G1834 — root of our English word `'EXEGESIS'`.)**: literally **'He has *EXEGATED* / unfolded / narrated the Father completely.'**",
      culturalInsights: ["Read **both together**: *Want to know what the invisible Father is truly like?* **Stop guessing—Jesus is the *living exegesis* of God.**"],
    },
    contextChips: [
      { label: "P66 / P75: Monogenēs Theos", kind: "archaeology", detail: "2nd-century papyri verify the striking deity climax closing John 1:18." },
      { label: "Exēgēsato → 'EXEGESIS'", kind: "word", detail: "Jesus *literally unfolds/explains* the invisible God right before our eyes." },
    ],
    verseCommentary: [
      { ref: "Jhn 1:18", note: "Note **`εἰς τὸν κόλπον` ('at the Father's *bosom/side*')**: echoes the **intimate banquet position** John himself held leaning near Jesus (13:23)." },
    ],
    featuredStrongs: ["G3439", "G1834", "G5485"],
    godCharacterRecap: {
      headline: "Jesus Is the Living, Breathing *Exegesis* of the Invisible Father's Heart.",
      attributes: ["One-and-Only-God", "Father-Unfolder", "Full-of-Grace-&-Truth", "Intimate"],
      summary: "If anybody ever asks *'What is God really like behind the clouds?'*, point straight at **Jesus**—there is zero secret un-Christlike God hiding behind His back.",
    },
    quiz: [
      {
        prompt: "What vital scholarly term derives straight from Greek *exēgēsato* (G1834, 'made Him known', John 1:18)?",
        options: ["Eisegesis", "Exegesis", "Apocalypse", "Canonization"],
        correctIndex: 1,
        explanation: "English 'exegesis' (drawing out true meaning) stems directly from exēgēsato in John 1:18—Jesus faithfully unfolds the Father's heart."
      },
      {
        prompt: "Which remarkable reading appears in the earliest Greek papyri (P66, P75, Sinaiticus, Vaticanus) of John 1:18?",
        options: ["Monogenēs theos, the one and only who is God", "Monogenēs angelos, the first heavenly messenger", "Monogenēs prophētēs, the supreme final teacher", "Monogenēs pais, the humble covenant servant"],
        correctIndex: 0,
        explanation: "Early papyri (P66, P75, Sinaiticus, Vaticanus) read monogenēs theos, bookending John 1:1 and 1:18 with twin confessions of full deity."
      },
    ],
    reflectionPrompt: "Whenever a distorted rumor paints God as cold or cruel, how does holding up Jesus' *exegesis* clarify the truth?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-6-trogo",
    slug: "scholar-john-6-trogo-zoe",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 110,
    title: "Trōgō & Zōē Aiōnios: Shocking Verb Shift in John 6",
    subtitle: "John 6:51–58—why Jesus *doubled down* switching from *esthiō* to *'chew.'*",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 6:51–58", bookCode: "JHN", chapter: 6, startVerse: 51, endVerse: 58 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 29 (Passover Season)",
      author: "John the Apostle",
      region: "Capernaum Synagogue",
      setting: "Excavated **white limestone synagogue ruins at Capernaum** sit directly atop the **black basalt 1st-century synagogue floor** where Jesus dropped His **most shocking, crowd-clearing metaphor.**",
      archaeologyNote: "Watch **John's remarkable verb switch**: in vv. 49–53, Jesus uses polite **`ἐσθίω` (*esthiō* = 'eat')**. When offended listeners balk, **Jesus switches abruptly to `τρώγω` (*trōgō*, G5176 — literally *'chew / crunch / gnaw aloud.'*)**—**refusing to dilute *real, visceral dependence* into vague admiration.**",
      culturalInsights: ["Paired phrase **`ζωὴ αἰώνιος` (*zōē aiōnios*, G2222 — 'eternal life')**: qualitative **life of the coming Age**, possessed *right now* (`echei`, present tense.)."],
    },
    contextChips: [
      { label: "Esthiō → Trōgō ('Chew')", kind: "word", detail: "Deliberate shock-verb demanding *digesting* Jesus deeply, never window-shopping." },
      { label: "Black Basalt Foundation", kind: "archaeology", detail: "Capernaum's excavated 1st-century synagogue floor confirms John 6:59." },
    ],
    verseCommentary: [
      { ref: "Jhn 6:56, 63", note: "Jesus immediately rules out wooden cannibalism in v. 63 (*'The Spirit gives life; flesh counts for nothing; **My words are Spirit and life.**'*)—it means **wholly internalizing His sacrifice & truth.**" },
    ],
    featuredStrongs: ["G5176", "G2222", "G4561"],
    godCharacterRecap: {
      headline: "Jesus Refuses Shallow Admirers—Inviting Us to Feast Deeply on His Very Life.",
      attributes: ["Living-Bread", "Unwatered-Down-Truth", "Life-Giving", "Abiding-Inside"],
      summary: "Crowd-pleasers soften hard metaphors so nobody walks away. Jesus loved truth too deeply—holding out *real sustaining life* straight to hungry hearts who stay.",
    },
    quiz: [
      {
        prompt: "What jarring verb switch does Jesus make in John 6:54–58 once listeners start grumbling?",
        options: ["From esthiō 'eat' to vivid trōgō 'chew deeply'", "From trōgō 'chew' to polite esthiō 'dine'", "From Greek narrative straight into Latin verbs", "From present imperatives to future predictions"],
        correctIndex: 0,
        explanation: "When listeners grumble, Jesus intensifies polite esthiō into vivid trōgō (G5176, 'munch/chew'), calling for deep internalization of His life."
      },
      {
        prompt: "Which verse nine lines later clarifies Jesus was speaking *spiritually* rather than woodenly (literalism)?",
        options: ["John 6:63", "John 6:14", "John 6:22", "John 6:41"],
        correctIndex: 0,
        explanation: "John 6:63 clarifies 'The Spirit gives life; the flesh counts for nothing. My words are Spirit and life,' guarding against wooden literalism."
      },
    ],
    reflectionPrompt: "Are you merely *admiring* Jesus on a platter—or truly *feeding daily* on His life and words?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-8-ego-eimi",
    slug: "scholar-john-8-ego-eimi-abraham",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 111,
    title: "Prin Abraam Genesthai, Egō Eimi",
    subtitle: "John 8:56–59—aorist *genesthai* colliding straight against timeless *Egō Eimi.*",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 8:56–59", bookCode: "JHN", chapter: 8, startVerse: 56, endVerse: 59 }],
    historicalContext: {
      era: "Life of Christ",
      date: "c. AD 29",
      author: "John the Apostle",
      region: "Jerusalem Temple Treasury",
      setting: "In **one pointed Greek sentence**, Jesus breaks normal timeline grammar **precisely to unveil His eternal pre-existence.**",
      archaeologyNote: "Check **`πρὶν Ἀβραὰμ γενέσθαι ἐγώ εἰμι`**: **(1)** **`γενέσθαι` (*genesthai*)** = **aorist infinitive *'came into existence / was born.'*** **(2)** **`ἐγώ εἰμι` (*egō eimi*)** = **timeless *present* — not *'I was'* (`ēmēn`), *'I AM.'***—quoting **LXX Exodus 3:14 & Isaiah 43:10 *verbatim.***",
      culturalInsights: ["Proof nobody misunderstood Him? **Look at v. 59: *'At this, they picked up stones to stone Him.'*** (Lev 24:16 — **penalty for blasphemy.**)"],
    },
    contextChips: [
      { label: "Genesthai vs. Eimi", kind: "word", detail: "Abraham *came into being*; Jesus eternally *IS*—exact John 1:1 contrast." },
      { label: "Immediate Stones (v. 59)", kind: "culture", detail: "First-century monotheists recognized an unmistakable claim to be Yahweh." },
    ],
    verseCommentary: [
      { ref: "Jhn 8:58", note: "Note **7 absolute *Egō eimi* peaks** across John's Gospel (*4:26, 6:20, 8:24, 8:28, **8:58**, 13:19, 18:5*)—reaching forceful climax." },
    ],
    featuredStrongs: ["G2316", "G2962", "G4100"],
    godCharacterRecap: {
      headline: "The Voice Inside the Burning Bush Walked Barefoot Across Jerusalem's Stone Floor.",
      attributes: ["Eternal-I-AM", "Uncreated", "Pre-Existent", "Truth-Speaking"],
      summary: "If someone insists Jesus was merely a nice moral teacher, walk them past **John 8:58–59**: nice teachers never get stoned for quoting **Exodus 3:14** as *'I AM.'*",
    },
    quiz: [
      {
        prompt: "What remarkable verb tense contrast defines 'Before Abraham *was born*, *I AM*' (John 8:58)?",
        options: ["Both verbs share the identical future indicative mood", "Aorist genesthai contrasts timeless present egō eimi", "Abraham's name takes a passive participle of action", "Both clauses use imperfect tense for ongoing memory"],
        correctIndex: 1,
        explanation: "John contrasts Abraham 'coming into being' (aorist genesthai) with Jesus' timeless 'I AM' (present egō eimi), echoing John 1:1–3."
      },
      {
        prompt: "What immediate reaction in v. 59 proves listeners heard a direct claim to deity?",
        options: ["They applauded His clever rabbinical riddle", "They picked up stones to execute Him for blasphemy", "They filed quietly toward the outer courtyard", "They summoned Roman officers to collect tribute"],
        correctIndex: 1,
        explanation: "Grabbing stones in v. 59 leaves zero doubt that first-century Jewish ears heard an unmistakable claim to divine deity."
      },
    ],
    reflectionPrompt: "How does worshiping the **eternal *I AM*** right inside humble Jesus steady your prayers across fleeting years?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-14-monai",
    slug: "scholar-john-14-monai-hodos",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 112,
    title: "Monai & Hē Hodos: 'Many Rooms', Not Mansions",
    subtitle: "John 14:1–6—Galilean family-compound *insulae* + *the* definite article.",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 14:1–6", bookCode: "JHN", chapter: 14, startVerse: 1, endVerse: 6 }],
    historicalContext: {
      era: "Life of Christ (Upper Room)",
      date: "c. AD 30",
      author: "John the Apostle",
      region: "Jerusalem Upper Room",
      setting: "Old King James **'mansions'** misled generations into picturing **isolated luxury estates miles apart.** **First-century Galilean archaeology paints something infinitely warmer.**",
      archaeologyNote: "Check **Greek `μοναί` (*monai*, G3438 — from `menō`, 'abide/stay.')**: **'dwelling rooms.'** Just like excavated **Capernaum family *insula* courtyards**, when a Jewish son got betrothed, he **built a new adjoining room *straight onto his Father's house*** around one shared courtyard.",
      culturalInsights: ["And read **v. 6's triple definite articles**: **`ἡ ὁδός`** (**'THE Way'**, G3598.), **`ἡ ἀλήθεια`** ('THE Truth'), **`ἡ ζωή`** ('THE Life', G2222.)—not a stern detour, **a wide-open bridal welcome straight into the Father's courtyard.**"],
    },
    contextChips: [
      { label: "Monai = Adjoining Rooms", kind: "archaeology", detail: "Echoes Capernaum family compounds—living close together *in one house.*" },
      { label: "Root of 'Abide' (Menō)", kind: "word", detail: "Not hotel rooms—permanent home right beside the Father forever." },
    ],
    verseCommentary: [
      { ref: "Jhn 14:3", note: "What makes heaven *heaven*? Never marble streets—**'so that you also may be *where I am.*'**" },
    ],
    featuredStrongs: ["G3438", "G3598", "G2222"],
    godCharacterRecap: {
      headline: "Jesus Isn't Building Lonely Solo Mansions—He's Adding Your Room to Dad's House.",
      attributes: ["Home-Preparing", "Coming-Back", "Way-Truth-Life", "Family-Gathering"],
      summary: "When we lose loved ones or feel unhomed on earth, Jesus whispers **14:2–3**: *'I'm hammering together your permanent room inside My Father's house right now—and I'm coming back to carry you inside.'*",
    },
    quiz: [
      {
        prompt: "What warm village architecture clarifies Greek *monai* (G3438, 'rooms') better than isolated 'mansions'?",
        options: ["Detached marble villas scattered across distant estates", "Family insula courtyards adding adjoining rooms to home", "Secluded desert monasteries carved along steep cliffs", "Walled imperial treasuries guarding separate inheritances"],
        correctIndex: 1,
        explanation: "Greek monai ('rooms') recalls Galilean family compounds built around a shared courtyard—heaven stresses closeness, not isolated luxury."
      },
      {
        prompt: "Which familiar Johannine verb shares the exact root of *monai* ('dwelling places')?",
        options: ["menō", "ballō", "graphō", "blepō"],
        correctIndex: 0,
        explanation: "Monai shares the exact root of menō ('abide/remain,' John 15)—abiding in Jesus today blossoms into abiding in the Father's house forever."
      },
    ],
    reflectionPrompt: "Does imagining heaven as *one warm shared courtyard with Jesus* comfort your heart deeper than distant 'gold mansions'?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-17-hagiazo",
    slug: "scholar-john-17-hagiazo-hen",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 113,
    title: "Hagiazō & Hen: Sanctified for Unity",
    subtitle: "John 17:17–23—Jesus praying for believers today and priestly consecration",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 17:17–23", bookCode: "JHN", chapter: 17, startVerse: 17, endVerse: 23 }],
    historicalContext: {
      era: "Life of Christ (Upper Room)",
      date: "c. AD 30 (Hours before Gethsemane)",
      author: "John the Apostle",
      region: "Jerusalem",
      setting: "Read **v. 20** slowly and catch your breath: **'I pray also for those who will believe *through their message.*'**—**Jesus literally prayed for *YOUR* name right before Calvary.**",
      archaeologyNote: "Watch **Greek `ἁγιάζω` (*hagiazō*, G37 — 'sanctify / consecrate', 3× in vv. 17–19.)**: it doesn't mean 'Jesus had sins to clean.'—it means **the High Priest *consecrating Himself* as the spotless sacrifice *for our sakes.***",
      culturalInsights: ["And watch **`ἵνα ὦσιν ἕν` ('that they may be *one*')**: *visible* loving unity among imperfect believers is **Jesus' #1 apologetic proof to a cynical watching world.**"],
    },
    contextChips: [
      { label: "He Prayed for US (v. 20)", kind: "word", detail: "Two thousand years early, Jesus held *future believers* squarely in His heart." },
      { label: "Hagiazō = Consecrate", kind: "word", detail: "Priestly self-offering preparing Calvary—freeing us into joyful truth." },
    ],
    verseCommentary: [
      { ref: "Jhn 17:23", note: "What remarkable love measure closes v. 23? **'that the world will know You *loved them even as You have loved ME.*'**" },
    ],
    featuredStrongs: ["G37", "G26", "G4100"],
    godCharacterRecap: {
      headline: "The Father Loves *You* With the *exact Same Measure* He Loves His Eternal Son.",
      attributes: ["Interceding-High-Priest", "Equal-Father-Love", "Unity-Praying", "Truth-Sanctifying"],
      summary: "If you ever doubt the depth of God's affection on bad days, pause at **John 17:23** until tears rise: **even as** the Father loved eternal Jesus, **He loves *you.***",
    },
    quiz: [
      {
        prompt: "What does Jesus' prayer 'For them I sanctify (*hagiazō*, G37) Myself' mean in John 17:19?",
        options: ["He sought cleansing from minor ceremonial contact", "He consecrated Himself as High Priest and offering", "He withdrew from public teaching before Passover", "He transferred priestly garments to His apostles"],
        correctIndex: 1,
        explanation: "In John 17:19, hagiazō means 'set apart for sacred mission'—Jesus dedicates Himself as the spotless sacrifice for His people."
      },
      {
        prompt: "What astonishing witness convinces the skeptical world in v. 21 & v. 23?",
        options: ["Grand stone sanctuaries overshadowing local forums", "Visible, Christ-like loving unity among believers", "Decisive political leverage inside imperial courts", "Skilled rhetorical victory in public debates"],
        correctIndex: 1,
        explanation: "John 17:21 and 23 point to believers' loving unity—mirroring Father and Son—as the unmistakable witness to a skeptical world."
      },
    ],
    reflectionPrompt: "Sit quietly for 30 seconds letting **John 17:23** sink in: *the Father loves me EVEN AS He loves Jesus.*",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-jhn-21-agapao",
    slug: "scholar-john-21-agapao-phileo",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 114,
    title: "Agapaō vs. Phileō: Balanced Exegesis of John 21",
    subtitle: "John 21:15–17—honoring John's **synonym artistry** without over-pressing.",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "John 21:15–17", bookCode: "JHN", chapter: 21, startVerse: 15, endVerse: 17 }],
    historicalContext: {
      era: "Life of Christ (Post-Resurrection)",
      date: "c. AD 30",
      author: "John the Apostle",
      region: "Shore of Galilee",
      setting: "Here is **elite mature exegesis.** Popular sermons preach *'agapaō is sky-high divine love while phileō is weak buddy-love.'*—**check how John himself uses both verbs.**",
      archaeologyNote: "Across John's Gospel, **`φιλέω` (*phileō*, G5368) describes *THE FATHER'S OWN LOVE FOR THE SON* (John 5:20.) AND *Jesus' love for Lazarus* (11:3)** John rotates **pairs of synonyms** throughout ch. 21 (*feed/tend · lambs/sheep · know `oida`/`ginōskō` · love `agapaō`/`phileō`*).",
      culturalInsights: ["**True pastoral beauty** stays 100% intact (and grows *richer.*): Jesus still **drops down gently** on question #3 using *Peter's own verb*—meeting broken honesty warmly while restoring **three denials with three commissions.**"],
    },
    contextChips: [
      { label: "Check Same Author First", kind: "word", detail: "John 5:20 proves *phileō* is deeply warm—never a cheap 'inferior' love." },
      { label: "4 Paired Synonyms", kind: "word", detail: "Feed/tend · lambs/sheep · know × 2 · love × 2—classic Johannine style." },
    ],
    verseCommentary: [
      { ref: "Jhn 21:15", note: "Note **`πλέον τούτων` ('more than *these*?')**: probably echoing Peter's proud boast in **Mark 14:29** (*'Even if all fall away, I never will.'*)—now healed into humble love." },
    ],
    featuredStrongs: ["G26", "G5368", "G2962"],
    godCharacterRecap: {
      headline: "Jesus Gently Restores Bruised Ego—Turning Boastful Peter Into a Tender Shepherd",
      attributes: ["Restoring", "Humble-Teaching", "Tender-Meet-Us", "Commissioning"],
      summary: "Good word studies *never* force artificial meanings onto texts—they let **real context** shine: Jesus healed every single denial around charcoal smoke and entrusted **His own sheep** to a forgiven fisherman.",
    },
    quiz: [
      {
        prompt: "Which verse in John's own Gospel warns against claiming *phileō* is merely a 'weak/inferior' love?",
        options: ["John 5:20 and John 11:3", "John 1:1 and John 1:14", "Mark 1:1 and Mark 1:11", "Luke 2:14 and Luke 2:52"],
        correctIndex: 0,
        explanation: "In John 5:20 the Father phileō-loves the Son, and in 11:3 Jesus phileō-loves Lazarus—warning against treating phileō as weak or inferior."
      },
      {
        prompt: "What subtle pride-check sits inside Jesus asking Peter 'more than *these*?' (v. 15)?",
        options: ["Comparing the size of Peter's catch against John's boat", "Echoing Peter's boast 'even if all fall away'", "Testing whether Peter could calculate temple tax shares", "Contrasting Galilean fishermen with Jerusalem scribes"],
        correctIndex: 1,
        explanation: "Asking 'more than these?' delicately recalls Peter's earlier overconfident boast, welcoming humble restoration without shame."
      },
    ],
    reflectionPrompt: "Why does *checking an author's own usage* keep our Bible study honest, humble, and accurate?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-act-1-martyres",
    slug: "scholar-acts-1-martyres-dynamis",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 115,
    title: "Dynamis & Martyres: Before 'Martyr' Meant Death",
    subtitle: "Acts 1:7–8—courtroom *witness*, Isaiah 43:10 echoes & **power *for* witness.**",
    xpReward: 260,
    pillar: "languages",
    estimatedMinutes: 16,
    passages: [{ label: "Acts 1:7–8", bookCode: "ACT", chapter: 1, startVerse: 7, endVerse: 8 }],
    historicalContext: {
      era: "Early Church / Ascension",
      date: "c. AD 30",
      author: "Luke",
      region: "Mount of Olives",
      setting: "In English, **'martyr'** conjures only dying at a stake. **In first-century Greek, `μάρτυς` (*martys*, G3144) simply meant *eyewitness testifying honestly in court.*** (Only later persecution welded *witness* and *blood* together.)",
      archaeologyNote: "And watch **Isaiah 43:10–12 + 49:6** pulse right inside Acts 1:8: *'You are My **witnesses**… to the **ends of the earth.***'—transferring Israel's ancient calling straight onto Spirit-filled disciples.",
      culturalInsights: ["Note **Greek order**: **`δύναμιν` (*dynamis*, G1411 — 'power')** arrives **STRICTLY linked to `ἔσεσθέ μου μάρτυρες` ('you *WILL BE* My witnesses.')**—never power for ego trophies, **power for fearless love and truth.**"],
    },
    contextChips: [
      { label: "Martys = Eyewitness", kind: "word", detail: "Simply telling truthfully what *you yourself* saw Jesus do." },
      { label: "Power → Witness Link", kind: "word", detail: "Spirit *dynamis* fuels *courageous testimony*, never flashy self-promotion." },
    ],
    verseCommentary: [
      { ref: "Act 1:8", note: "Note **'you *will be*'** (indicative promise, not grim command.)—Spirit presence naturally turns ordinary people into witnesses." },
    ],
    featuredStrongs: ["G3144", "G1411", "G4151"],
    godCharacterRecap: {
      headline: "God Equips Ordinary Eyewitnesses With Spirit *Dynamis* to Reach the Ends of Earth",
      attributes: ["Promise-Keeping", "Spirit-Empowering", "Global-Sending", "Truth-Witnessing"],
      summary: "Nobody is asked to fake eloquent sales pitches. Jesus simply pours out His Spirit so **ordinary healed lives** tell honest stories from Jerusalem straight to every horizon.",
    },
    quiz: [
      {
        prompt: "What primary everyday meaning did Greek *martys* (G3144) carry when Jesus spoke Acts 1:8?",
        options: ["A veteran soldier guarding an imperial frontier", "An eyewitness giving truthful court testimony", "A sanctuary priest offering daily grain incense", "A wandering philosopher debating civic virtue"],
        correctIndex: 1,
        explanation: "In Acts 1:8, martys simply meant a truthful eyewitness; later persecution fused faithful testimony with dying for Christ."
      },
      {
        prompt: "Which Old Testament prophet shapes both 'My witnesses' and 'to the ends of the earth'?",
        options: ["Isaiah 43:10 and 49:6", "Jonah 1:2 and 3:2", "Haggai 1:4 and 2:9", "Obadiah 1:1 and 1:17"],
        correctIndex: 0,
        explanation: "Both 'My witnesses' and 'ends of the earth' echo Isaiah (43:10; 49:6), placing the early church inside Isaiah's global servant mission."
      },
    ],
    reflectionPrompt: "What *one honest eyewitness line* about what Jesus changed in you feels easiest to share naturally?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-4-logizomai",
    slug: "scholar-romans-4-logizomai-eleven",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 116,
    title: "Logizomai × 11: Imputation Accounting in Romans 4",
    subtitle: "Romans 4:3–8 & 22–25—*credited as gift* vs. *owed as paycheck.*",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [
      { label: "Romans 4:3–8", bookCode: "ROM", chapter: 4, startVerse: 3, endVerse: 8 },
      { label: "Romans 4:22–25", bookCode: "ROM", chapter: 4, startVerse: 22, endVerse: 25 },
    ],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Talk about **unmistakable drumbeat repetition**: Paul hammers the **Greek accounting verb `λογίζομαι` (*logizomai*, G3049 — 'credit / reckon / enter into a ledger') *ELEVEN TIMES* inside Romans 4.**",
      archaeologyNote: "Watch **Paul's pointed contrast in vv. 4–5**: **`μισθός` ('wages owed.' — paycheck.)** vs. **`χάρις` ('pure unearned gift.')**—**AND** notice who God justifies: **not spotless saints**, **`τὸν ἀσεβῆ` — '*THE UNGODLY.*'**",
      culturalInsights: ["And read **v. 23–24**: *'Written **not for him alone**, **but ALSO for US**'*—connecting Genesis 15:6 straight across 2,000 years directly onto **your empty ledger.**"],
    },
    contextChips: [
      { label: "Logizomai × 11 Times", kind: "word", detail: "Exact LXX word translating *ḥāšaḇ* (Gen 15:6) AND *ḥāšaḇ* (Psalm 32:2)." },
      { label: "Justifies the UNGODLY", kind: "word", detail: "Shocking scandal: grace enters *empty-handed*, never after self-cleanup." },
    ],
    verseCommentary: [
      { ref: "Rom 4:25", note: "Crispest summary of Easter in Paul: *'Delivered over to death **for our sins** and raised to life **for our justification.**'* (Receipt cleared.)" },
    ],
    featuredStrongs: ["G3049", "G1343", "G4102"],
    godCharacterRecap: {
      headline: "God Refuses to Pay Grace Like Hourly Wages—He Credits It Straight to Empty Hands.",
      attributes: ["Grace-Crediting", "Justifier-of-Ungodly", "Resurrection-Receipt", "Promise-Keeper"],
      summary: "If you keep trying to clock overtime shifts before God will smile at you, pause at **Romans 4:4–5**. **Trust the God who justifies the ungodly—and watch the ledger flip clean.**",
    },
    quiz: [
      {
        prompt: "What financial contrast makes Paul's *logizomai* argument crystal clear in Romans 4:4–5?",
        options: ["Inherited gold compared with traded bronze coins", "Wages owed for labor vs. a gift credited to faith", "Annual temple tithes compared with civic rents", "Short-term loans compared with shared harvest grain"],
        correctIndex: 1,
        explanation: "Romans 4:4–5 sharpens logizomai: earned wages create obligation, whereas credited righteousness comes strictly as an unmerited gift."
      },
      {
        prompt: "Who remarkably stands described as the recipient of God's justifying faith in v. 5?",
        options: ["Moral elites perfected through disciplined study", "The ungodly who trust empty-handed in Jesus", "Priestly families faithfully guarding ritual vows", "Angelic stewards serving around heaven's throne"],
        correctIndex: 1,
        explanation: "Calling God the One who 'justifies the ungodly' (v. 5) announces astonishingly good news for real sinners everywhere."
      },
    ],
    reflectionPrompt: "Where are you still treating God like an *hourly payroll manager* instead of resting in v. 5's free credit?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-rom-8-hypernikao",
    slug: "scholar-romans-8-hypernikao",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 117,
    title: "Hypernikaō & Ouden Chōrisai: Romans 8 Climax",
    subtitle: "Romans 8:31–39—*super-conquerors* right inside hardship & **zero separation.**",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Romans 8:31–39", bookCode: "ROM", chapter: 8, startVerse: 31, endVerse: 39 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 57",
      author: "Paul",
      region: "Corinth → Rome",
      setting: "Paul ends Romans 8 **like Beethoven's Ninth Symphony erupting.** Check the **wild compound Greek verb in v. 37**: **`ὑπερνικῶμεν` (*hypernikōmen*, G5245 — `hyper` 'super-over' + `nikaō` 'conquer'.)**—literally **'WE *HYPER-CONQUER*.'**",
      archaeologyNote: "Watch **when** we hyper-conquer. **Not *skipping* trouble**—**`'ἐν τούτοις πᾶσιν'` ('IN all these things': famine, nakedness, danger, sword.)**—echoing **Psalm 44:22** honestly.",
      culturalInsights: ["And notice **v. 34's quadruple shield**: **Christ *died* → more than that, *raised* → *right hand of God* → *is interceding* (present tense.) for us.**"],
    },
    contextChips: [
      { label: "Hyper-Nikaō = Super-Win", kind: "word", detail: "Occurs only once in the entire NT—triumphing *beyond mere survival.*" },
      { label: "8:1 ↔ 8:39 Bookends", kind: "word", detail: "'no condemnation' → 'no separation'—bulletproof Gospel fortress." },
    ],
    verseCommentary: [
      { ref: "Rom 8:38–39", note: "Watch **ten cosmic forces** defeated cleanly: death · life · angels · demons · present · future · powers · height · depth · *anything else in all creation.*" },
    ],
    featuredStrongs: ["G5245", "G26", "G4151"],
    godCharacterRecap: {
      headline: "Not Even Death, Height, Depth or Tomorrow Can Pry You From God's Love.",
      attributes: ["For-Us", "Interceding-Now", "Hyper-Victory", "Unseparable-Love"],
      summary: "If God already gave **His own Son** (v. 32), He will never balk at smaller mercies along the road. **Rest safely between *No Condemnation* and *No Separation.***",
    },
    quiz: [
      {
        prompt: "What unique compound verb appears *only once in the entire NT* in Romans 8:37?",
        options: ["agapaō", "hypernikaō", "graphō", "blepō"],
        correctIndex: 1,
        explanation: "Hypernikaō (G5245, 'more than conquerors' or 'super-victors') appears solely in Romans 8:37 across the entire New Testament."
      },
      {
        prompt: "What two unforgettable 'no' bookends hold all of Romans 8 tightly locked?",
        options: ["No rain and no wind", "No condemnation and no separation", "No songs and no tears", "No laws and no temple"],
        correctIndex: 1,
        explanation: "Romans 8 locks believer security inside twin bookends: 'no condemnation' (8:1) and 'no separation' (8:39)."
      },
    ],
    reflectionPrompt: "Which of the ten forces in vv. 38–39 whispers loudest right now—and hear Christ interceding for *you* in v. 34.",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-1co-15-creed",
    slug: "scholar-1-corinthians-15-creed",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 118,
    title: "Paralambanō & Paradidōmi: The AD 33–36 Creed",
    subtitle: "1 Corinthians 15:3–8—the **earliest surviving Christian creed** *within 5 years of Calvary.*",
    xpReward: 275,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "1 Corinthians 15:3–8", bookCode: "1CO", chapter: 15, startVerse: 3, endVerse: 8 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "Written c. AD 55 (Creed dated **AD 33–36!**)",
      author: "Paul (passing intact apostolic tradition!)",
      region: "Jerusalem → Damascus → Corinth",
      setting: "Even **skeptical non-Christian historians** (Gerd Lüdemann, Bart Ehrman.) date **1 Corinthians 15:3–5** as **circulating inside Jerusalem within *2–5 years* of Jesus' crucifixion.**",
      archaeologyNote: "Watch **two formal rabbinic tradition-preservation verbs** (**`παρέλαβον` *paralambanō*, G3880** = Hebrew *qibbēl* **'officially received'** + **`παρέδωκα` *paradidōmi*, G3860** = Hebrew *māsar* **'passed intact.'**), **PLUS four *hoti* ('that..') lines.**",
      culturalInsights: ["And read **v. 6**: **'More than *500* brothers and sisters at once—*most of whom are still living.*'**—literally daring skeptical Corinthian readers to **catch a boat and interview the witnesses themselves.**"],
    },
    contextChips: [
      { label: "Dated AD 33–36", kind: "archaeology", detail: "Shatters 'legend grew centuries later'—rooted straight at the foot of Calvary." },
      { label: "Rabbinic Transmission", kind: "word", detail: "Exact *received / handed on* verbs confirming careful unaltered memory." },
    ],
    verseCommentary: [
      { ref: "1Co 15:4", note: "Note **'was raised'** (*egēgertai* — **Greek *PERFECT* Passive.**): **raised once in history *AND STILL STANDING ALIVE RIGHT NOW.***" },
    ],
    featuredStrongs: ["G3880", "G3860", "G2962"],
    godCharacterRecap: {
      headline: "Christianity Rests on a Living, Interview-Verified Empty Tomb—Never Myths.",
      attributes: ["Historical-Truth", "Still-Standing-Risen", "Witness-Confirmed", "Grace-Appearing"],
      summary: "From *Peter* to *500 eyewitnesses* to former enemy *James* to persecutor *Paul*, every witness saw the risen Jesus *standing alive*—putting unbreakable granite beneath our hope.",
    },
    quiz: [
      {
        prompt: "What crucial historical consensus surrounds 1 Corinthians 15:3–5 across even skeptical scholars?",
        options: ["Composed in AD 400 to counter imperial councils", "A creed circulating 2–5 years after the cross", "Adapted from Hellenistic mystery myths in Ephesus", "Derived from a single anonymous visionary report"],
        correctIndex: 1,
        explanation: "Even skeptical historians agree 1 Corinthians 15:3–5 preserves an early pre-Pauline creed too early for legendary drift."
      },
      {
        prompt: "What does the **Greek Perfect Passive** tense *egēgertai* ('has been raised', v. 4) emphasize?",
        options: ["He rose temporarily before returning to the grave", "He was raised and remains alive and reigning now", "He will rise physically only at the final harvest", "His message symbolically endured beyond Calvary"],
        correctIndex: 1,
        explanation: "Perfect passive egēgertai ('has been raised') celebrates a past Easter victory with continuous present reality."
      },
    ],
    reflectionPrompt: "How does knowing **1 Cor 15:3–5** goes back to **within 5 years of Calvary** bolster bold confidence sharing the resurrection?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-2co-3-katoptrizo",
    slug: "scholar-2-corinthians-3-katoptrizo",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 119,
    title: "Katoptrizomai & Metamorphoō: Glory to Glory",
    subtitle: "2 Corinthians 3:17–18—*unveiled faces*, Corinthian mirrors & **real change.**",
    xpReward: 265,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "2 Corinthians 3:17–18", bookCode: "2CO", chapter: 3, startVerse: 17, endVerse: 18 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 55–56",
      author: "Paul",
      region: "Macedonia → Corinth (Famous Bronze Mirrors!)",
      setting: "Ancient **Corinth** was world-famous for crafting **luxury polished bronze hand-mirrors.** Paul turns that hometown craft straight into **the Bible's #1 recipe for spiritual growth.**",
      archaeologyNote: "Watch **Greek `κατοπτριζόμενοι` (*katoptrizomai*, G2734 — *hapax legomenon.*)**: carries **both** meanings simultaneously—**'BEHOLDING *in a mirror*' AND '*REFLECTING* like a mirror.'** As we **gaze steadily at Jesus**, His brightness slowly imprints across **our faces.**",
      culturalInsights: ["Paired verb **`μεταμορφούμεθα` (*metamorphoō*, G3339)** stands in **Present Passive**: *not* 'force yourself shinier.'—**keep beholding, and *the Spirit transforms you* from one degree of glory to another.**"],
    },
    contextChips: [
      { label: "Behold + Reflect Dual", kind: "word", detail: "Corinthian bronze mirrors mirror *both* gazing at Jesus AND shining Him outward." },
      { label: "Freedom Where Spirit Is", kind: "word", detail: "Moses veiled fading glory; *we* step straight in unveiled forever." },
    ],
    verseCommentary: [
      { ref: "2Co 3:18", note: "What makes real character growth *sustainable*? **You become what you *behold*.**—gaze at Jesus, never obsess endlessly over your flaws." },
    ],
    featuredStrongs: ["G2734", "G3339", "G4151"],
    godCharacterRecap: {
      headline: "The Spirit Turns Unveiled Gazers Into Bright Mirrors of Jesus' Own Glory.",
      attributes: ["Liberating-Spirit", "Unveiled-Glory", "Gradual-Transformer", "Ever-Brightening"],
      summary: "We exhaust ourselves squinting in bathroom mirrors hunting wrinkles. Paul whispers the freer secret: **pull the veil off, gaze steadily at *Jesus*, and let *the Spirit* handle the metamorphosis.**",
    },
    quiz: [
      {
        prompt: "What dual meaning enriches Paul's *hapax* verb *katoptrizomai* (G2734) written to mirror-famous Corinth?",
        options: ["Hiding quietly and withdrawing from public view", "Both beholding in a mirror and reflecting glory", "Shattering old idols and melting bronze frames", "Polishing metal coins for market inspection"],
        correctIndex: 1,
        explanation: "Written to mirror-famous Corinth, katoptrizomai (G2734) enriches v. 18 with both beholding Christ's glory and reflecting it outward."
      },
      {
        prompt: "Why does *metamorphoō* (G3339) appear in the **Present Passive** ('are being transformed')?",
        options: ["An instant, completed leap accomplished at conversion", "Ongoing gradual change wrought by the Spirit as we behold", "Self-directed discipline perfected through human willpower", "A future event postponed until the final resurrection"],
        correctIndex: 1,
        explanation: "Present passive metamorphoō ('are being transformed') highlights steady, Spirit-powered inner renewal—never anxious hustling."
      },
    ],
    reflectionPrompt: "What are you *beholding* longest each day—and how is that gently shaping what you reflect?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-tit-2-sharp",
    slug: "scholar-titus-2-granville-sharp",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 120,
    title: "Granville Sharp's Rule in Titus 2:13",
    subtitle: "Titus 2:11–14—how **one definite article** locks *'God & Savior'* onto Jesus.",
    xpReward: 270,
    pillar: "languages",
    estimatedMinutes: 17,
    passages: [{ label: "Titus 2:11–14", bookCode: "TIT", chapter: 2, startVerse: 11, endVerse: 14 }],
    historicalContext: {
      era: "Missionary Journeys & Epistles",
      date: "c. AD 63–65",
      author: "Paul",
      region: "Crete",
      setting: "Learn the **single most famous Greek grammar discovery in NT studies** (**Granville Sharp's Rule, 1798** — verified exhaustively by Daniel Wallace across *hundreds* of NT constructions.).",
      archaeologyNote: "Check **Titus 2:13**: **`τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ`**. **Rule**: `[Article] + [singular personal noun #1] + καὶ + [singular personal noun #2]` (with **no second article.**) = **both nouns identify *THE exact SAME PERSON.***—literally **'our great *God-and-Savior*, Jesus Christ.'** (Matched identically in **2 Peter 1:1.**)",
      culturalInsights: ["And read **v. 14**: **`λαὸν περιούσιον`** (**'a people of His very own'**) = **LXX translation of Exodus 19:5's *sǝgullāh*.**—bringing our entire Scholar track full circle."],
    },
    contextChips: [
      { label: "Granville Sharp TSKS", kind: "word", detail: "1 Article + `God` + `kai` + `Savior` = *one Person: Jesus Christ.*" },
      { label: "Parallel: 2 Peter 1:1", kind: "word", detail: "Exact same TSKS syntax uniting Paul AND Peter on Jesus' full deity." },
    ],
    verseCommentary: [
      { ref: "Tit 2:11", note: "What *precedes* all training? **`ἐπεφάνη γὰρ ἡ χάρις τοῦ θεοῦ`** — **'For the *grace* of God has *appeared*.'** (Christmas epiphany.)" },
    ],
    featuredStrongs: ["G4990", "G2316", "G5485"],
    godCharacterRecap: {
      headline: "One Single Greek Article Shines Straight Through: Jesus *IS* Our Great God & Savior.",
      attributes: ["Great-God", "Savior", "Appearing-Grace", "Owner-of-His-People"],
      summary: "Even tiny Greek grammar pieces—like *one single `tou`*—guard monumental truth: **we are waiting for the appearing of *our great God and Savior, Jesus Christ.***",
    },
    quiz: [
      {
        prompt: "What does Granville Sharp's Rule (`Article + Noun + kai + Noun`, no 2nd article) prove in Titus 2:13?",
        options: ["Two separate divine beings acting in sequence", "God and Savior name one Person, Jesus Christ", "Future tense shifts the subject away from Jesus", "Ambiguous syntax leaves identity undetermined"],
        correctIndex: 1,
        explanation: "Granville Sharp's Rule (Article + Noun + kai + Noun, no second article) binds both titles squarely to one Person: Jesus Christ."
      },
      {
        prompt: "Which other NT verse shares this exact identical 'God and Savior Jesus Christ' TSKS construction?",
        options: ["2 Peter 1:1", "Mark 1:1", "Philemon 1:1", "Jude 1:1"],
        correctIndex: 0,
        explanation: "2 Peter 1:1 repeats the exact TSKS Greek construction ('our God and Savior Jesus Christ'), echoing Paul in complete harmony."
      },
    ],
    reflectionPrompt: "How does mastering *even tiny grammar details* like one definite article protect the deepest beauty of Scripture?",
    unlocksFieldGuideIds: [],
  },
  {
    id: "sch-heb-4-sabbatismos",
    slug: "scholar-hebrews-4-sabbatismos",
    track: "scholar",
    unit: "Unit 9: Intensive NT Greek Grammar, Textual & Canonical Exegesis",
    order: 121,
    title: "Sabbatismos & Parrhēsia: Our Resting Throne",
    subtitle: "Hebrews 4:9–16—*hapax* Sabbath-celebration + walking **boldly** into grace.",
    xpReward: 275,
    pillar: "languages",
    estimatedMinutes: 18,
    passages: [{ label: "Hebrews 4:9–16", bookCode: "HEB", chapter: 4, startVerse: 9, endVerse: 16 }],
    historicalContext: {
      era: "Early Church / General Epistles",
      date: "c. AD 65–69",
      author: "Anonymous",
      region: "Heavenly Throne of Grace",
      setting: "Hebrews 4:9–16 brings weary pilgrims into God's unhurried Sabbath rest through the sympathy of our Great High Priest.",
      archaeologyNote: "Watch **Greek `σαββατισμός` (*sabbatismos*, G4520 — *hapax legomenon.*)**: **not** ordinary *katapausis* ('stop moving'), rather **active, joyful *Sabbath-FESTIVAL celebration.***—resting from exhausted self-justification just as **God rested on Day 7.**",
      culturalInsights: ["And read **v. 16**—the tenderest closing door in the whole New Testament: **`μετὰ παρρησίας`** (**'with *parrhēsia* boldness.'**, G3954) straight up to **the *Throne of GRACE***—finding **timely (*eukairos* = 'right-in-the-nick-of-time.') help.**"],
    },
    contextChips: [
      { label: "Throne of Grace (v. 16)", kind: "culture", detail: "Access to God rests on our sympathetic High Priest Jesus, not exhausted self-effort." },
      { label: "Sabbatismos = Festival Rest", kind: "word", detail: "Only NT use—ceasing frantic self-saving inside God's own Day-7 joy." },
    ],
    verseCommentary: [
      { ref: "Heb 4:15–16", note: "What turns a terrifying throne of judgment into a **Throne of *GRACE***? **Our High Priest Jesus sympathizing with every single weakness.**" },
    ],
    featuredStrongs: ["G4520", "G3954", "G5485"],
    godCharacterRecap: {
      headline: "Stop Striving to Impress Heaven—Step Boldly Into Rest at the Throne of Grace.",
      attributes: ["Sabbath-Rest", "Sympathetic-Priest", "Throne-of-Grace", "Timely-Mercy"],
      summary: "Across every era from Creation's first breath to Revelation's renewed city, Hebrews 4:16 offers a steady invitation: draw near with confidence, receive mercy, and enter His *sabbatismos* rest.",
    },
    quiz: [
      {
        prompt: "What distinct joyful celebration nuance separates *sabbatismos* (G4520) from mere tired sleep in Heb 4:9?",
        options: ["Passive fatigue drifting into dreamless slumber", "Joyful Sabbath rest ceasing frantic works", "Strict weekly fasting observed in silent solitude", "Permanent withdrawal from active church service"],
        correctIndex: 1,
        explanation: "Sabbatismos (G4520) captures celebratory Sabbath rest—ceasing anxious self-saving effort just as God rested on Day 7."
      },
      {
        prompt: "What does Greek *eukairos* ('to help us in our time of need', v. 16) literally emphasize?",
        options: ["Delayed assistance arriving after hardship concludes", "Well-timed mercy arriving precisely when needed", "Rare relief granted exclusively to tested leaders", "Earned reward proportional to sustained fasting"],
        correctIndex: 1,
        explanation: "Greek eukairos literally means 'well-timed' or 'right in the nick of time'—God's grace never misses its cue."
      },
    ],
    reflectionPrompt: "What frantic 'work of self-saving' are you ready to lay down right here entering Jesus' *sabbatismos* rest?",
    unlocksFieldGuideIds: [],
  },
];
