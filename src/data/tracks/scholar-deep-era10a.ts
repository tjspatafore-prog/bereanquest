import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 10a: Early Church & First Epistles
 * (Acts, James, Galatians, 1 Thessalonians, 1 Corinthians 1–8)
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Greek & Hebrew unpacking,
 * inline companion BSB Scriptures, ancient-world & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_10A: Record<string, ScholarDeepUpgrade> = {
  "sch-act-1-martyres": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over Jesus' final two sentences before the Ascension—Acts 1:7–8—because their courtroom vocabulary, prophetic echo, and future-tense promise script the entire twenty-eight chapters of Acts.",
    discoveryHook:
      "Say the word 'martyr' in English and the mind rushes straight to stakes, lions, and spilled blood. In first-century Greek, however, martys (μάρτυς) carried zero presumption of death—it simply named an honest eyewitness testifying inside a courtroom. Before persecution ever fused faithful speech with sacrifice, Jesus stood on the Mount of Olives and re-directed His disciples' clock-watching curiosity into an astonishing future-tense promise: the Spirit's power would turn ordinary witnesses into heaven's living evidence from Jerusalem to the far edge of the earth.",
    wordUnpacking: [
      {
        heading: "Chronos & Kairos (v. 7): Two Dimensions of Time Under One Authority",
        originalScript: "χρόνους ἢ καιρούς",
        dir: "ltr",
        translit: "chronous ē kairous",
        strongs: "G5550",
        lens: "grammar",
        body: "When the apostles ask if Jesus is restoring the kingdom 'at this time' (en tō chronō toutō, v. 6), He gently pairs two distinct Greek time-nouns: chronous (G5550, measurable calendar duration and ticking clock-time) and kairous (G2540, strategic, God-appointed seasons of decisive action). Grammatically, putting both nouns under the Father's own authority (exousia, G1849—lawful jurisdiction, not mere raw force) closes the door on speculative date-setting while keeping history firmly personal. Notice how Jesus never rebukes their longing for the kingdom; He simply transfers its timetable from anxious human speculation into the Father's sovereign hands.",
      },
      {
        heading: "Dynamis (v. 8): Enabling Power Harnessed Strictly to Witness",
        originalScript: "δύναμιν",
        dir: "ltr",
        translit: "dynamin",
        strongs: "G1411",
        lens: "grammar",
        body: "Greek carefully distinguishes exousia (authority/jurisdiction, v. 7) from dynamis (G1411, effective strength and dynamic capacity, v. 8). In the ancient world, raw power typically built imperial monuments, silenced rivals, or amplified personal prestige. Here, Luke couples dynamis directly with the temporal participle phrase 'when the Holy Spirit has come upon you'—showing the Spirit Himself is the source, never a force to manipulate. Crucially, the very next clause defines what that power is for: not winning political thrones overnight, not dazzling crowds for applause, but producing fearless, truthful testimony about the risen Jesus.",
      },
      {
        heading: "Martyres (v. 8): From Courtroom Testimony to Isaiah's Global Mission",
        originalScript: "μάρτυρες",
        dir: "ltr",
        translit: "martyres",
        strongs: "G3144",
        lens: "canonical-echo",
        body: "Lexically, martys (G3144, appearing 35× in the NT) belongs squarely to forensic life: a witness called to speak firsthand truth regarding what they have seen and heard (cf. Acts 4:20). Notice too the verb governing it—esesthe ('you will be,' future indicative), not a stern imperative ('try harder to witness'). Spirit presence naturally makes disciples into witnesses. Canonically, the pairing of 'My witnesses' with 'to the end of the earth' (heōs eschatou tēs gēs, G2078) intentionally fuses Isaiah 43:10 ('You are My witnesses') and Isaiah 49:6 LXX ('to the end of the earth'), transferring Israel's servant vocation straight onto Christ's Spirit-filled community. Only later, beginning with Stephen's trial (Acts 22:20) and Antipas (Rev 2:13), did lethal persecution weld 'witness' to our English meaning of 'martyr.'",
      },
      {
        heading: "Jerusalem → Judea & Samaria → Ends of the Earth: Luke's Literary Blueprint",
        originalScript: "ἕως ἐσχάτου τῆς γῆς",
        dir: "ltr",
        translit: "heōs eschatou tēs gēs",
        strongs: "G2078",
        lens: "structure",
        body: "Acts 1:8 functions simultaneously as Jesus' commission and Luke's structural table of contents. Chapters 1–7 unfold entirely inside Jerusalem; chapters 8–12 cross into Judea and Samaria—note how Luke links the two historic rivals under one combined phrase, signaling reconciliation; and chapters 13–28 sweep outward across the Mediterranean world until Paul teaches unhindered inside Rome itself. The gospel never jumps straight to distant shores while ignoring home, nor stays locked inside familiar walls while forgetting the nations.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 43:10–12",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 10,
        endVerse: 12,
        role: "Courtroom Source",
        insight:
          "YHWH summons Israel as His courtroom witnesses ('You are My witnesses') before rival nations—the exact Septuagint vocabulary Jesus applies to His apostles in Acts 1:8.",
      },
      {
        ref: "Isaiah 49:6",
        bookCode: "ISA",
        chapter: 49,
        startVerse: 6,
        endVerse: 6,
        role: "Global Horizon",
        insight:
          "Declares the Servant's mission too grand to remain provincial: God makes Him a light for the nations so salvation reaches 'to the ends of the earth'—quoted word-for-word in Acts 1:8.",
      },
      {
        ref: "Luke 24:46–49",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 46,
        endVerse: 49,
        role: "Volume-One Bridge",
        insight:
          "Luke closes his Gospel with the same triad—'witnesses' (martyres), 'nations,' and 'power from on high'—showing Acts 1:8 deliberately stitches Luke and Acts into one single narrative.",
      },
      {
        ref: "Acts 22:20",
        bookCode: "ACT",
        chapter: 22,
        startVerse: 20,
        endVerse: 20,
        role: "Semantic Shift",
        insight:
          "Speaking of Stephen's execution, Paul uses martys right at the historical turning point where faithful courtroom testimony and laying down one's life began to merge.",
      },
    ],
    ancientWorldDepth: {
      headline: "Roman Courts, Jewish Scrolls & The Geography of Empire",
      body: "In first-century jurisprudence—both Jewish (Deut 19:15) and Roman—a verdict demanded reliable eyewitnesses (martyres), never secondhand rumor or clever rhetoric. At the same time, imperial geography treated Rome as the dazzling center of the civilized world and Judea as an unstable eastern frontier. Luke quietly inverts that map: salvation radiates outward from a provincial hilltop beside Jerusalem, carried by Galilean fishermen with zero military backing, yet eventually reaches Rome's own heart. Even 'the end of the earth' carried dual resonance for Roman listeners—evoking distant Spain (Rom 15:24) as well as Isaiah's universal promise.",
    },
    faithSignificance: {
      headline: "Ordinary Eyewitnesses, Extraordinary Power",
      gospelConnection:
        "Notice how Acts 1:8 removes the crushing burden of self-powered heroism. Disciples are not commanded to manufacture courage or invent persuasive philosophies; they are promised the risen Christ's own Spirit so they can testify honestly to what Jesus actually did—living, dying, and rising—to reconcile enemies and nations.",
      whyItMatters:
        "When churches chase political calendars (chronoi and kairoi) or equate Christian 'power' with cultural dominance, they trade Jesus' blueprint for an older dream. Acts 1:8 restores humility and boldness together: leave timing to the Father, receive strength from the Spirit, and tell the truth about Jesus.",
      livingApplication:
        "Take stock of your own three widening rings today: someone in your closest circle ('Jerusalem'), someone across a difficult cultural or relational divide ('Samaria'), and one global mission you can support in prayer. Ask the Spirit for simple honesty to share one real thing Jesus has done for you.",
    },
    godCharacterRecap: {
      headline: "The Sovereign Father Guards Time While His Spirit Turns Ordinary People Into Witnesses",
      attributes: ["Time-Sovereign", "Spirit-Empowering", "Global-Sending", "Truth-Witnessing"],
      summary:
        "Rather than answering anxious timelines, Jesus entrusts the calendar to the Father's authority and promises His Spirit's power so ordinary eyewitnesses carry Isaiah's light to every nation.",
    },
    quiz: [
      {
        prompt:
          "How does Luke's distinction between exousia (v. 7) and dynamis (v. 8) clarify the disciples' mission?",
        options: [
          "Exousia forbids preaching to Gentiles while dynamis applies only to Jerusalem",
          "Exousia marks the Father's lawful jurisdiction over appointed times, while dynamis supplies Spirit-given capacity for witness",
          "Dynamis refers strictly to human political strategy while exousia describes angelic miracles",
          "Both terms are used identically to guarantee the apostles would overthrow Rome within weeks",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "ACT 1:7–8",
        explanation:
          "Greek separates jurisdiction (exousia, kept by the Father over chronoi and kairoi) from enabling power (dynamis, poured out by the Spirit strictly to fuel truthful witness).",
      },
      {
        prompt:
          "Why is it historically imprecise to read 'martyr' strictly as 'someone executed' when Jesus speaks Acts 1:8?",
        options: [
          "Because Greek martys originally meant a Roman governor supervising temple taxes",
          "Because none of the apostles ever experienced persecution after Pentecost",
          "Because Acts 1:8 refers only to Old Testament prophets who had already died",
          "Because in first-century Greek martys meant a courtroom eyewitness giving truthful testimony, only later shifting through persecution",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "ACT 22:20",
        explanation:
          "Reading later English semantic shifts back into Acts 1:8 obscures the primary courtroom sense of firsthand testimony—later persecution sealed that witness with blood, producing modern 'martyr.'",
      },
      {
        prompt:
          "Which two passages from Isaiah converge in Jesus' commissioning line in Acts 1:8?",
        options: [
          "Isaiah 43:10 ('My witnesses') and Isaiah 49:6 ('to the end of the earth')",
          "Isaiah 6:1 (temple vision) and Isaiah 53:7 (silent lamb)",
          "Isaiah 11:1 (shoot from Jesse) and Isaiah 61:1 (year of favor)",
          "Isaiah 2:4 (swords into plowshares) and Isaiah 35:5 (healed eyes)",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "ISA 43:10; 49:6",
        explanation:
          "Jesus unites Israel's courtroom identity (Isa 43:10) with the Servant's global light-bearing reach (Isa 49:6), launching the church into Isaiah's promised mission.",
      },
    ],
    reflectionPrompt:
      "Where do you feel most tempted to obsess over God's hidden timetable (chronos/kairos) instead of resting in the Spirit's power to be an honest, gentle eyewitness right where you stand?",
  },

  "sch-w7-act-2-glossais": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the entire opening scene of Pentecost—Acts 2:1–13—to watch Luke define glōssais with everyday dialektō and carefully reverse Babel's scattering without erasing a single nation's tongue.",
    discoveryHook:
      "Few chapters in Scripture have sparked more confusion about 'tongues' than Acts 2—yet Luke himself removes all guesswork inside three verses. Twice he translates the disciples' miraculous speech using one crisp, ordinary Greek noun: dialektō, meaning each pilgrim's native hometown language. Imagine Parthians, Egyptians, Romans, and Cretans standing in Jerusalem's sunlit courts suddenly overhearing Galilean fishermen praise God's mighty deeds in flawless childhood accents. At Babel, God fractured one proud language to scatter empires; at Pentecost, the Spirit multiplies praise across every tongue to gather the nations home.",
    wordUnpacking: [
      {
        heading: "Glōssais & Dialektō (vv. 4, 6, 8): Miraculous Speech Defined by Its Hearers",
        originalScript: "γλώσσαις · διαλέκτῳ",
        dir: "ltr",
        translit: "glōssais / dialektō",
        strongs: "G1258",
        lens: "grammar",
        body: "When the Spirit fills the gathered believers, v. 4 states they began speaking in heterais glōssais ('other tongues/languages,' G2087 + G1100). Notice Luke does not leave the phrase ambiguous: in vv. 6 and 8 he explains the exact phenomenon through the dative noun dialektō (G1258, occurring 6× in the NT, exclusively in Acts), paired with idia ('one's own'). Every occurrence in Acts—including Paul addressing the Jerusalem crowd in Aramaic/Hebrew (21:40; 22:2; 26:14)—confirms dialektos denotes an intelligible human language or regional dialect. Scholars rightly note the miracle happened transparently in speech and hearing, communicating coherent praise across roughly fifteen listed regions spanning Mesopotamia to Rome.",
      },
      {
        heading: "Diamerizomenai (v. 3): One Fire Shared Across Every Head",
        originalScript: "διαμεριζόμεναι",
        dir: "ltr",
        translit: "diamerizomenai",
        strongs: "G1266",
        lens: "grammar",
        body: "The present middle participle diamerizomenai (from diamerizō, G1266, 'divide up, distribute among') describes tongues 'as of fire' appearing and dividing themselves to rest individually on each person present. Carefully note Luke's simile hōsei pyros ('like fire'): he resists claiming physical combustion, instead borrowing classic theophany imagery from Exodus 19:18 and 3:2. Crucially, the verb distributes one single heavenly flame across the whole assembly—not restricted to apostles, elites, or males, fulfilling Joel's vision (quoted right after in v. 17) that God pours His Spirit upon all flesh.",
      },
      {
        heading: "Ta Megaleia tou Theou (v. 11): A New Testament Hapax Echoing the Exodus",
        originalScript: "τὰ μεγαλεῖα τοῦ θεοῦ",
        dir: "ltr",
        translit: "ta megaleia tou theou",
        strongs: "G3167",
        lens: "canonical-echo",
        body: "What were these Galileans actually saying in fifteen dialects? Luke uses a vivid New Testament hapax legomenon (an expression appearing nowhere else in the NT): megaleia (G3167, 'mighty wonders, magnificent deeds'). In the Greek Septuagint, megaleia repeatedly celebrates God's great redemptive acts at the Exodus and throughout Israel's history (Deut 11:2; Ps 71:19). Thus the Spirit's very first public utterance after the Ascension is not abstract ecstasy or self-congratulation—it is doxological proclamation, declaring what God has done to rescue humanity through Christ.",
      },
      {
        heading: "Babel Inverted (Gen 11:1–9 ↔ Acts 2:5–11): Diversity Redeemed, Not Erased",
        originalScript: "πᾶν ἔθνος",
        dir: "ltr",
        translit: "pan ethnos",
        strongs: "G1484",
        lens: "structure",
        body: "Genesis 11 opens with 'one language and a few words' harnessed to build an empire name for human pride; God disrupts communication (confounding speech) to restrain arrogant uniformity. Acts 2:5 deliberately mirrors that cosmic table of nations—enumerating Jews and proselytes from 'every nation under heaven' (east, center, south, west, islands, desert). Notice the stunning theological contrast: Babel pursued false unity by flattening humanity into one culture, whereas Pentecost achieves true unity by blessing every native tongue as a worthy instrument for declaring God's praise.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 11:4–9",
        bookCode: "GEN",
        chapter: 11,
        startVerse: 4,
        endVerse: 9,
        role: "Babel Foil",
        insight:
          "Human pride demanded one uniform speech to make a name for itself; God scattered nations by confusing language—the exact rupture Pentecost heals without flattening diversity.",
      },
      {
        ref: "Exodus 19:16–19",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 16,
        endVerse: 19,
        role: "Sinai Theophany",
        insight:
          "Wind, thunder, and fire marked God's covenant arrival at Sinai; Shavuot (Pentecost) echoes that exact fire—now resting not on one forbidding mountain, but over living people.",
      },
      {
        ref: "Numbers 11:24–29",
        bookCode: "NUM",
        chapter: 11,
        startVerse: 24,
        endVerse: 29,
        role: "Moses' Prayer",
        insight:
          "When elders prophesied in the camp, Moses wished aloud that all the LORD's people were prophets—a centuries-old prayer answered directly inside Acts 2's upper room.",
      },
      {
        ref: "Revelation 7:9–10",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
        role: "Eschatological Harvest",
        insight:
          "John sees the ultimate culmination of Pentecost's reversal: a countless multitude from every nation, tribe, people, and tongue singing salvation together before the throne.",
      },
    ],
    ancientWorldDepth: {
      headline: "Shavuot Pilgrims, Sinai Traditions & The Miracle of Translation",
      body: "Pentecost (Greek pentēkostē, 'fiftieth day') was the Greek name for Israel's pilgrimage feast of Shavuot—the Feast of Weeks celebrated fifty days after Passover (Lev 23:15–21), bringing Diaspora Jews from across the Parthian and Roman worlds into Jerusalem's crowded courts. While the Torah links Shavuot to harvest firstfruits, Second Temple writings (such as Jubilees and later Philo of Alexandria, ~AD 40) connected the festival to God giving the Law at Sinai. Philo famously imagined God's Sinai voice radiating as flame dividing into clear speech across all known nations. Whether or not Luke had Philo in mind, his Jewish readers would instantly feel the covenant weight: the fire that once etched stone at Sinai now inscribed praise across diverse human hearts.",
    },
    faithSignificance: {
      headline: "God Speaks Every Heart's Mother Tongue",
      gospelConnection:
        "Pentecost announces that the gospel is never owned by a single empire, ethnicity, or sacred dialect. Unlike traditions requiring converts to learn one ancient tongue before truly hearing God, the risen Christ immediately translates His mighty works into every pilgrim's home accent—preparing the church for the multilingual choir of Revelation 7:9.",
      whyItMatters:
        "Every Bible translation, cross-cultural hymn, and patient effort to listen across linguistic barriers participates directly in Pentecost's miracle. Unity in Christ does not erase cultural heritage; it cleanses pride so every language contributes its own distinct resonance to God's praise.",
      livingApplication:
        "Notice the bewildered question of v. 12 ('What does this mean?') alongside the sneer of v. 13 ('Too much new wine!'). God's fresh work often draws mockery from cynics and awe from seekers. Pray for one nation, language community, or Bible-translation effort today—and welcome the unfamiliar accents around God's table.",
    },
    godCharacterRecap: {
      headline: "Rather Than Forcing Every Tribe Into One Accent, the Spirit Learns Every Hometown Language",
      attributes: ["Babel-Reverser", "Diversity-Honorer", "Fire-Divider", "Praise-Giver"],
      summary:
        "At Pentecost, God divides one covenant fire across ordinary believers and proclaims His mighty wonders in every native dialect—healing Babel's rupture while honoring every culture He made.",
    },
    quiz: [
      {
        prompt:
          "Why does Luke's pairing of heterais glōssais (v. 4) with tē idia dialektō (vv. 6, 8) clarify the nature of the Acts 2 miracle?",
        options: [
          "It indicates the crowd only imagined they heard words while the disciples stayed completely silent",
          "It proves the apostles recited written Aramaic scrolls distributed by the temple priests",
          "It defines the speech clearly as intelligible native human languages and dialects understood by pilgrims from across fifteen regions",
          "It restricts the gift of tongues exclusively to visitors born in Rome and Crete",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "ACT 2:6–8",
        explanation:
          "Across all six NT occurrences of dialektos (all in Acts), the word designates an actual spoken human language—confirming Pentecost communicated clear praise in pilgrims' native tongues.",
      },
      {
        prompt:
          "How does Pentecost's solution to human division contrast with the ambition displayed at Babel (Genesis 11)?",
        options: [
          "Babel pursued prideful uniformity through one tongue, whereas Pentecost builds humble unity while honoring every language",
          "Babel succeeded in unifying nations peacefully while Pentecost scattered them permanently",
          "Pentecost abolished all non-Hebrew languages so the church could speak strictly Greek",
          "Both events punished human pride by making communication impossible among believers",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "GEN 11:4–9; REV 7:9",
        explanation:
          "God reverses Babel's scattering without flattening cultural identity—foreshadowing Revelation 7:9's multilingual multitude singing together.",
      },
      {
        prompt:
          "What theological weight sits inside the NT hapax noun megaleia ('mighty wonders,' Acts 2:11)?",
        options: [
          "It names the specific architectural measurements of Solomon's reconstructed porch",
          "It describes the physical loudness of the wind echoing through Jerusalem's valleys",
          "It warns travelers against celebrating Shavuot outside the city walls",
          "It echoes Septuagint praise for God's great Exodus acts, showing the Spirit's speech centers on proclaiming God's saving deeds",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "DEU 11:2; PSA 71:19",
        explanation:
          "Borrowing classic Exodus praise vocabulary, Luke clarifies that the content of every Spirit-enabled tongue was pure proclamation of God's redemptive works.",
      },
    ],
    reflectionPrompt:
      "How does remembering that God honored every hometown dialect at Pentecost reshape the way you view unfamiliar cultures, accents, or worship styles inside Christ's church?",
  },

  "sch-w7-act-15-laos": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside James' climactic speech at the Jerusalem Council—Acts 15:14–18—where one shocking Greek oxymoron and an Amos 9 citation welcome the nations permanently into Israel's covenant story.",
    discoveryHook:
      "Read Acts 15:14 too quickly and you walk right past one of the boldest verbal collisions in the New Testament. For over fourteen centuries of biblical Greek, two nouns stood as polar opposites: laos named God's chosen covenant people Israel, while ethnē named outsider Gentiles. At the Jerusalem Council—surrounded by anxious debates over circumcision—James calmly places both words side by side inside one breathtaking phrase: God has visited the Gentiles to take from the ethnē a laos for His own Name. Nobody in that room missed the theological earthquake.",
    wordUnpacking: [
      {
        heading: "Laos ex Ethnōn (v. 14): Merging Fourteen Centuries of Opposites",
        originalScript: "λαὸν ἐξ ἐθνῶν",
        dir: "ltr",
        translit: "laon ex ethnōn",
        strongs: "G2992",
        lens: "grammar",
        body: "Throughout the Greek Septuagint, laos (G2992, 142× in NT) translates Hebrew ʿam (H5971)—Israel as God's treasured possession (Exod 19:5; Deut 7:6). Ethnē (G1484, 163×) translates gôyim—the surrounding nations outside Sinai. Putting them in tension through the preposition ex ('out of,' G1537)—labein ex ethnōn laon—deliberately ruptures exclusivity while honoring Israel's continuing story. James does not say Gentiles replace Israel or form a second-tier fan club; he declares God is taking a covenant people bearing His own Name directly from among the nations.",
      },
      {
        heading: "Epeskepsato (v. 14): Same 'Visiting' Mercy as Zechariah's Song",
        originalScript: "ἐπεσκέψατο",
        dir: "ltr",
        translit: "epeskepsato",
        strongs: "G1980",
        lens: "canonical-echo",
        body: "Luke reserves episkeptomai (G1980, 'visit, look upon graciously, intervene to rescue') for decisive moments of covenant mercy. In Luke 1:68, Zechariah blesses God because 'He has visited and redeemed His people' (laos!). In Luke 7:16, awestruck crowds cry, 'God has visited His people!' Now, in Acts 15:14, James uses the exact same aorist middle verb to describe God's outreach to Cornelius' household: God has visited the Gentiles. The identical rescue verb binds Luke 1 and Acts 15 into one unbroken arc of divine compassion.",
      },
      {
        heading: "Symeōn (v. 14): Grounding Radical Inclusion in Jewish Roots",
        originalScript: "Συμεών",
        dir: "ltr",
        translit: "Symeōn",
        strongs: "G4826",
        lens: "structure",
        body: "Notice how James addresses the apostle Simon Peter not by his Greek name Petros or common Simōn, but by his formal Hebrew-derived name Symeōn (G4826, used elsewhere in the NT for Peter only at 2 Pet 1:1). That subtle touch is masterly leadership. Even while endorsing the most radical expansion of covenant boundaries in Israel's history, James reassures cautious Jewish elders that Gentile inclusion is never a rejection of Abraham, Moses, or David—it fulfills Israel's own ancestral promises.",
      },
      {
        heading: "Amos 9:11–12 & Gnōsta ap' Aiōnos (vv. 16–18): Hebrew, Greek & Eternal Plan",
        originalScript: "γνωστὰ ἀπ' αἰῶνος",
        dir: "ltr",
        translit: "gnōsta ap' aiōnos",
        strongs: "G1110",
        lens: "canonical-echo",
        body: "Honest exegesis shines brightest at the textual crux in vv. 16–17. The Hebrew Masoretic text of Amos 9:12 reads 'that they may possess (yyršw) the remnant of Edom (ʾĕḏôm),' whereas the Greek Septuagint—whose unpointed consonantal ancestor looked almost identical—reads 'that the remnant of mankind (ʾāḏām) may seek (ydršw).' Notice James cites the LXX form while preserving the decisive climax shared by both texts: 'and all the nations who are called by My name!' And v. 18 seals the case with gnōsta ap' aiōnos ('known from ages past,' G1110)—welcoming the nations was never a hasty Plan B scribbled after Israel stumbled.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 19:5–6",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 5,
        endVerse: 6,
        role: "Original Title",
        insight:
          "Sinai defines Israel as God's treasured 'people' (LXX laos) and kingdom of priests—the exact covenant dignity James echoes while welcoming Gentiles inside the same story.",
      },
      {
        ref: "Amos 9:11–12",
        bookCode: "AMO",
        chapter: 9,
        startVerse: 11,
        endVerse: 12,
        role: "Prophetic Proof-Text",
        insight:
          "God promises to rebuild David's fallen tent so all the nations called by His name share in its restoration—confirming the church's Gentile mission springs from the Prophets.",
      },
      {
        ref: "Luke 1:68–69",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 68,
        endVerse: 69,
        role: "Shared Verb",
        insight:
          "Zechariah celebrates God 'visiting' (epeskepsato) His people Israel to raise a horn of salvation in David's house; Acts 15:14 applies that exact verb to the Gentile mission.",
      },
      {
        ref: "1 Peter 2:9–10",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 9,
        endVerse: 10,
        role: "Apostolic Echo",
        insight:
          "Peter—whom James just called Symeōn—later writes to scattered Gentile believers echoing Hosea: 'Once you were not a people (ou laos), but now you are God's people (laos theou).'",
      },
    ],
    ancientWorldDepth: {
      headline: "Table Boundaries, Second Temple Debates & The First Ecumenical Council",
      body: "Acts 15 unfolds around AD 49, nearly two decades after the Resurrection, over an explosive practical question: must Gentile converts undergo circumcision and keep the full Mosaic law to belong completely to Jesus? In first-century Judaism, boundary markers—circumcision, Sabbath observance, and kosher table laws—guarded fragile identity inside a pagan empire. Welcoming uncircumcised Gentiles as full laos members without erasing Jewish heritage required rare pastoral wisdom. Notice the council's final letter asks Gentiles merely to abstain from idol-food associations and immorality (v. 20)—practical love concessions protecting shared table fellowship rather than conditions for salvation (v. 11).",
    },
    faithSignificance: {
      headline: "Nobody Stands as a Second-Class Tenant in God's House",
      gospelConnection:
        "James locates Gentile salvation not in human compromise but in David's rebuilt tent—Christ Himself, the risen King of David's line—through whom God's own Name is placed upon every nation equally by grace (v. 11). Neither heritage nor background wins higher status; both Jew and Gentile stand saved solely through the grace of the Lord Jesus.",
      whyItMatters:
        "Human tribes relentlessly rebuild subtle caste walls—insider credentials, cultural polish, unspoken pedigrees. Acts 15:14 dismantles every spiritual hierarchy: if God took His own laos straight out of outsider nations, no believer carries a lesser passport inside the family of God.",
      livingApplication:
        "Ask yourself whose background, tradition, or journey still tempts you to view them subtly as an outsider rather than full co-heir in Christ's laos. Practice the council's twin wisdom today: guard salvation by grace alone without adding rules, yet gladly adjust minor preferences out of love so everyone can eat comfortably at one table.",
    },
    godCharacterRecap: {
      headline: "From Eternity Past, God Planned to Stamp His Covenant Name Across Every Nation",
      attributes: ["Laos-Maker", "Gentile-Visitor", "Plan-A-Architect", "Name-Sharer"],
      summary:
        "At the Jerusalem Council, James unveils God's ancient intent through Amos 9: the God who visited Israel visits the nations, fashioning one dignified laos for His Name by grace alone.",
    },
    quiz: [
      {
        prompt:
          "Why did James' phrase laon ex ethnōn ('a people from the Gentiles,' Acts 15:14) shock first-century Jewish listeners?",
        options: [
          "Because in Septuagint Greek laos named Israel exclusively while ethnē named outsiders, making the pairing a deliberate covenant oxymoron",
          "Because it urged Jewish believers to abandon reading Moses and the Prophets forever",
          "Because Greek laos referred strictly to Roman military legions occupying Judea",
          "Because it declared that Gentiles had to purchase Jerusalem citizenship before baptism",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "EXO 19:5; 1PE 2:10",
        explanation:
          "Fusing laos (Israel's covenant badge) with ex ethnōn (from the nations) boldly declared that Gentile believers share full covenant dignity without becoming second-class outsiders.",
      },
      {
        prompt:
          "What textual honesty helps explain the difference between MT Hebrew Amos 9:12 ('possess Edom') and LXX Acts 15:17 ('mankind may seek')?",
        options: [
          "Luke secretly altered the scroll to win favor with Roman emperors",
          "The two traditions diverged around completely unrelated chapters in Amos",
          "Unpointed Hebrew consonants for 'Edom' and 'mankind' (ʾdm) look identical, and both versions climax with 'all nations called by My name'",
          "James quoted exclusively from Babylonian myth rather than Hebrew Scripture",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "AMO 9:11–12",
        explanation:
          "Recognizing the consonantal resemblance (ʾdm = Edom/Adam; yyršw/ydršw) keeps textual scholarship honest while honoring the universal mission shared by both witnesses.",
      },
      {
        prompt:
          "Why is Luke's repetition of the verb epeskepsato ('visited,' Acts 15:14) significant across Luke–Acts?",
        options: [
          "It implies God visited the Gentiles only briefly before withdrawing His presence",
          "It reuses the exact rescue verb from Zechariah's song (Luke 1:68), showing God brings the same covenant mercy to nations as to Israel",
          "It refers specifically to Paul's administrative audit of church finances in Antioch",
          "It introduces a brand-new verb never previously attested in Greek literature",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "LUK 1:68; 7:16",
        explanation:
          "By echoing Luke 1:68 verbatim, Luke confirms that welcoming the nations flows seamlessly from the exact same divine visitation celebrated at Christ's birth.",
      },
    ],
    reflectionPrompt:
      "Where does pride whisper that your spiritual heritage, knowledge, or denomination sits closer to the front of God's table—and how does Acts 15:14 invite you back into grateful equality?",
  },

  "sch-acts-17-bereans": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We focus tightly on Acts 17:10–15—the passage behind BereanQuest's own name—unpacking how Luke redefines true nobility as warm eagerness disciplined by daily courtroom-grade Scripture study.",
    discoveryHook:
      "In the Greco-Roman world, 'noble-born' (eugenēs) meant winning the lottery of ancestry—blue blood, family statues, and inherited civic prestige. Standing inside a modest Macedonian synagogue in Berea, Luke kidnaps that aristocratic badge and hands it to ordinary Jews and Greeks who opened their scrolls every afternoon to fact-check an apostle. True intellectual nobility, Luke insists, walks on two sturdy legs: an open, eager heart and a sharp, verifying mind. Neither blind gullibility nor sneering skepticism earns the name Berean.",
    wordUnpacking: [
      {
        heading: "Eugenesteroi (v. 11): Redefining Aristocratic Pedigree",
        originalScript: "εὐγενέστεροι",
        dir: "ltr",
        translit: "eugenesteroi",
        strongs: "G2104",
        lens: "grammar",
        body: "Eugenesteroi is the comparative form of eugenēs (G2104, eu- 'well' + genos 'birth/stock'), appearing only three times in the entire New Testament (Luke 19:12; Acts 17:11; 1 Cor 1:26). Elsewhere in Greek society it denotes elite social lineage; here Luke flips it inward to describe moral and intellectual generosity—literally 'more fair-minded' or 'of finer disposition' than the hostile crowd back in Thessalonica. Remarkably, Luke honors Bereans not for already agreeing with Paul, nor for rejecting him out of hand, but for extending him an honest, unbiased hearing grounded in Scripture.",
      },
      {
        heading: "Meta Pasēs Prothymias (v. 11): Wholehearted Openness Before Critique",
        originalScript: "μετὰ πάσης προθυμίας",
        dir: "ltr",
        translit: "meta pasēs prothymias",
        strongs: "G4288",
        lens: "grammar",
        body: "Notice the order of the sentence: before the Bereans inspect a single scroll, they receive the word meta pasēs prothymias ('with complete eagerness/readiness,' G4288, literally 'forward-mindedness'). Prothymia appears only five times in the NT—always characterizing glad, ungrudging willingness (such as generous giving in 2 Cor 8:11–12). That order protects our study from cynicism. Verification without eagerness decays into smug interrogation; eagerness without verification decays into fragile gullibility. Berean faith holds both attitudes simultaneously.",
      },
      {
        heading: "Anakrinontes Kath' Hēmeran (v. 11): Ongoing Courtroom Examination",
        originalScript: "ἀνακρίνοντες καθ' ἡμέραν",
        dir: "ltr",
        translit: "anakrinontes kath' hēmeran",
        strongs: "G350",
        lens: "canonical-echo",
        body: "Anakrinō (G350, 16× in NT) is classic legal vocabulary—used when Pilate cross-examines Jesus (Luke 23:14), when the Sanhedrin interrogates Peter (Acts 4:9), and when Festus investigates Paul's case (Acts 24:8). Crucially, Luke chooses the present active participle anakrinontes paired with kath' hēmeran ('day by day'): this was never a frantic five-minute proof-text scan, but a patient, daily cross-examination of the Old Testament Scriptures (tas graphas, G1124) to see whether Paul's claims about a suffering, risen Messiah actually held water.",
      },
      {
        heading: "Men Oun... Episteusan (v. 12): Inquiry That Leads Straight to Faith",
        originalScript: "πολλοὶ μὲν οὖν ἐπίστευσαν",
        dir: "ltr",
        translit: "polloi men oun episteusan",
        strongs: "G4100",
        lens: "structure",
        body: "Many fear that examining Scripture critically will dissolve belief. Luke writes the exact opposite logical connector: men oun ('consequently / therefore')! Careful testing led directly to episteusan ('they believed,' G4100)—including prominent Greek women and men alike (note how both genders step forward as thoughtful students in Macedonia). Honest truth never trembles under bright light; it blooms when tested against the written Word.",
      },
    ],
    companionScriptures: [
      {
        ref: "Luke 23:13–14",
        bookCode: "LUK",
        chapter: 23,
        startVerse: 13,
        endVerse: 14,
        role: "Forensic Parallel",
        insight:
          "Uses Luke's identical courtroom verb anakrinō for Pilate examining Jesus under trial—proving the Bereans approached Paul's teaching with serious, objective scrutiny.",
      },
      {
        ref: "1 Thessalonians 5:20–21",
        bookCode: "1TH",
        chapter: 5,
        startVerse: 20,
        endVerse: 21,
        role: "Paul's Own Rule",
        insight:
          "Written right after leaving Macedonia, Paul echoes the Berean ethos: do not despise truth, yet 'test everything; hold fast what is good.'",
      },
      {
        ref: "Acts 17:2–3",
        bookCode: "ACT",
        chapter: 17,
        startVerse: 2,
        endVerse: 3,
        role: "Method Revealed",
        insight:
          "Shows exactly what claims the Bereans were checking against Isaiah and the Psalms: that the promised Messiah had to suffer and rise from the dead.",
      },
      {
        ref: "Psalm 119:97–100",
        bookCode: "PSA",
        chapter: 119,
        startVerse: 97,
        endVerse: 100,
        role: "Daily Delight",
        insight:
          "Captures the heartbeat of daily Scripture examination—not cold suspicion, but deep meditation that yields discernment wiser than loud crowds.",
      },
    ],
    ancientWorldDepth: {
      headline: "Off the Via Egnatia: Berea's Quiet Synagogue & Ancient Scroll Culture",
      body: "While Thessalonica buzzed as Macedonia's bustling provincial capital astride the great Roman highway (Via Egnatia), Cicero mocked Berea as an out-of-the-way town tucked off the main road—which gave Paul and Silas precious breathing room after fleeing rioters (v. 10). Inside a diaspora synagogue, manuscripts were rare, costly parchment or papyrus scrolls stored carefully in wooden chests—meaning 'examining daily' required the whole community gathering around shared texts, reading aloud together, and comparing prophets line by line. Notably, Luke also records 'prominent Greek women' (v. 12), reflecting the unusual civic prominence and educational access women enjoyed inside Macedonian cities.",
    },
    faithSignificance: {
      headline: "Real Truth Welcomes Your Hardest Questions",
      gospelConnection:
        "Paul did not ask Bereans to shut their brains off, nor treat Scripture scrutiny as treason against his apostleship. He gladly handed over Isaiah, Psalm 22, and Psalm 16 because the risen Jesus truly fulfills them. Christian faith is never a blind leap into the dark—it rests on verifiable reality attested in God's Word and vindicated in history.",
      whyItMatters:
        "Modern culture often polarizes learners into two unhealthy extremes: uncritical echo chambers that punish honest questions, and hardened skepticism that refuses to open the text with genuine curiosity. Acts 17:11 models noble courage—humble enough to listen eagerly, disciplined enough to check every claim directly against the Bible.",
      livingApplication:
        "The next time you hear a sermon, podcast, or viral clip about Scripture, practice the two-step Berean rhythm: listen first with charitable prothymia (no sneering), then take five quiet minutes to open the passage in context (anakrinō) before deciding what to keep.",
    },
    godCharacterRecap: {
      headline: "God Calls Eager, Careful Bible Students His True Aristocracy",
      attributes: ["Truth-Loving", "Scrutiny-Welcoming", "Scripture-Consistent", "Faith-Inviting"],
      summary:
        "Far from demanding gullible silence, God commends those who pair eager hearts with daily cross-examination of Scripture—and turns honest investigation into deep, resilient belief.",
    },
    quiz: [
      {
        prompt:
          "How does Acts 17:11 invert the ordinary first-century social meaning of eugenesteroi (G2104)?",
        options: [
          "It proves every member of the Berean synagogue belonged to Caesar's royal senate",
          "It teaches that wealthy landowners understand Scripture faster than laborers",
          "It applies only to elders who memorized the Pentateuch before age twelve",
          "It shifts 'nobility' from inherited aristocratic bloodline to open-hearted intellectual honesty grounded in Scripture",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "ACT 17:11; 1CO 1:26",
        explanation:
          "Rather than celebrating pedigree, Luke elevates fair-minded learners who welcome new truth and verify it faithfully against the written Word.",
      },
      {
        prompt:
          "What two elements work in tandem inside Acts 17:11 to prevent both gullibility and cynicism?",
        options: [
          "Secret mystical interpretation paired with political protest",
          "Wholehearted eagerness (prothymia) paired with ongoing courtroom-style Scripture examination (anakrinontes)",
          "Strict silence during synagogue reading paired with rapid debates in the marketplace",
          "Ignoring the Old Testament prophets paired with accepting every traveling speaker",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "1TH 5:20–21",
        explanation:
          "Prothymia keeps the heart warm and teachable, while daily anakrinō keeps discernment razor-sharp—producing balanced Christian maturity.",
      },
      {
        prompt:
          "What logical outcome does Luke connect to the Bereans' rigorous daily scrutiny through men oun ('therefore') in v. 12?",
        options: [
          "They grew exhausted and abandoned the synagogue permanently",
          "They rejected Paul's message because Isaiah never mentions a suffering Messiah",
          "Many of them—including prominent Greek women and men—came to genuine faith in Christ",
          "They expelled Silas and Timothy immediately to avoid riots from Thessalonica",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "ACT 17:2–3, 12",
        explanation:
          "Checking Paul's gospel honestly against the Scriptures strengthened rather than undermined belief, yielding widespread conversion.",
      },
    ],
    reflectionPrompt:
      "Which side of the Berean balance comes harder for you right now—warm openness to listen (prothymia) or patient discipline to check every claim directly in Scripture (anakrinō)?",
  },

  "sch-w6-jas-2-dikaioo": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the entire argument of James 2:14–26 to resolve the famous perceived clash with Romans 4 by watching one Greek verb—dikaioō—shift cleanly across two contexts, opponents, and decades.",
    discoveryHook:
      "Few verses in the Bible have rattled conscientious Christians like James 2:24: 'You see that a person is justified by works and not by faith alone.' Put that right beside Romans 3:28—'justified by faith apart from works of the law'—and alarm bells immediately ring. Yet step closer with Greek eyes and the tension dissolves in bright daylight. Both Paul and James quote Genesis 15:6, yet they aim the same verb, dikaioō, at two totally different questions—separated by thirty years in Abraham's own life.",
    wordUnpacking: [
      {
        heading: "Dikaioō (vv. 21, 24, 25): One Verb With Two Honest Contexts",
        originalScript: "δικαιοῦται",
        dir: "ltr",
        translit: "dikaioutai",
        strongs: "G1344",
        lens: "grammar",
        body: "Words derive meaning from context, not robotic one-size-fits-all glosses. Dikaioō (G1344, 39× in NT) spans two closely related senses: in a courtroom before God, it means 'declare righteous / acquit' (Rom 4:5); in public demonstration, it means 'vindicate / prove genuine'—exactly how Jesus uses it in Matthew 11:19 ('wisdom is justified [edikaiōthē] by her deeds,' obviously meaning proven right, never forgiven of sin!). Reading James 2:24 inside its own context—answering someone who merely 'says' he has faith (v. 14)—shows James insists deeds prove a profession genuine, never buy God's pardon.",
      },
      {
        heading: "Eteleiōthē (v. 22): Faith Brought to Its Visible Goal",
        originalScript: "ἐτελειώθη",
        dir: "ltr",
        translit: "eteleiōthē",
        strongs: "G5048",
        lens: "grammar",
        body: "Notice James' exact verb describing how works interact with Abraham's faith: teleioō (G5048, aorist passive eteleiōthē)—'was completed, matured, brought to its intended fruition.' Never once does James write that works created Abraham's faith or repaired a defective faith. Like a healthy apple tree producing autumn fruit, Abraham's Gen 22 obedience brought his longstanding trust to full, visible maturity—precisely why v. 23 calls Genesis 15:6 'fulfilled' (eplērōthē) decades later!",
      },
      {
        heading: "Nekra (vv. 17, 26): Not Weak Faith, But Counterfeit Corpses",
        originalScript: "νεκρά",
        dir: "ltr",
        translit: "nekra",
        strongs: "G3498",
        lens: "structure",
        body: "James frames the whole unit around an unmistakable diagnostic metaphor: body and breath (v. 26). Calling loveless talk nekra ('dead, lifeless corpse,' G3498) twice—and illustrating it with demons who boast orthodox monotheism ('God is one!' v. 19) yet only shudder—proves James is not attacking weak, struggling believers. He is exposing hollow verbal orthodoxy that offers shivering neighbors warm clichés ('Go in peace; stay warm and well-fed,' v. 16) while keeping its coat buttoned tight.",
      },
      {
        heading: "Abraham & Rahab (vv. 21, 25): Two Unlikely Polar Opposites",
        originalScript: "πίστις · ἔργα",
        dir: "ltr",
        translit: "pistis / erga",
        strongs: "G4102",
        lens: "canonical-echo",
        body: "Watch James' brilliant rhetorical pairing. To prove authentic faith always acts, he chooses two figures who share almost nothing socially: Abraham, wealthy male patriarch of Israel, and Rahab, marginalized foreign prostitute in Jericho. Notice too their chronological link: Abraham was counted righteous in Genesis 15:6 roughly twenty-five to thirty years before climbing Mount Moriah in Genesis 22; Rahab trusted Israel's God in Joshua 2:9–11 and proved it by sheltering spies at personal risk. Across every rank, gender, and history, living faith (pistis, G4102) steps out in visible mercy.",
      },
    ],
    companionScriptures: [
      {
        ref: "Romans 4:1–5",
        bookCode: "ROM",
        chapter: 4,
        startVerse: 1,
        endVerse: 5,
        role: "Paul's Parallel",
        insight:
          "Paul confronts works-as-wages legalism, quoting Gen 15:6 to prove God declares the ungodly righteous purely by faith—zero contradiction with James' later Gen 22 proof.",
      },
      {
        ref: "Matthew 11:19",
        bookCode: "MAT",
        chapter: 11,
        startVerse: 19,
        endVerse: 19,
        role: "Semantic Proof",
        insight:
          "Jesus uses the identical verb edikaiōthē ('is proved right / vindicated') for wisdom demonstrated by results—locking in James' exact lexical nuance.",
      },
      {
        ref: "Genesis 15:6",
        bookCode: "GEN",
        chapter: 15,
        startVerse: 6,
        endVerse: 6,
        role: "Root Moment",
        insight:
          "Long before Isaac was even born, Abraham believed God's promise and it was credited as righteousness—establishing the forensic root behind both Paul and James.",
      },
      {
        ref: "Ephesians 2:8–10",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 8,
        endVerse: 10,
        role: "Unified Synthesis",
        insight:
          "Paul himself summarizes both halves inside three lines: saved strictly by grace through faith (not works), yet created in Christ Jesus specifically for good works.",
      },
    ],
    ancientWorldDepth: {
      headline: "Earliest New Testament Letter & Practical Jewish Wisdom",
      body: "Written likely around AD 45–48—among the very earliest documents in the New Testament—James speaks as the respected leader of Jerusalem's Jewish-Christian community addressing scattered Diaspora assemblies (1:1). Rather than writing a systematic dogmatic treatise like Romans, James breathes the crisp, fiery cadence of Proverbs and Jesus' Sermon on the Mount. In everyday Diaspora life, poor believers suffered unpaid wages (5:4) and cold hunger beside wealthier patrons (2:1–7). Saying 'shalom—stay warm!' without opening a pantry mirrored the worst hypocrisy Jesus Himself condemned, making James' warning urgently pastoral rather than abstractly academic.",
    },
    faithSignificance: {
      headline: "Root and Fruit Belong to One Living Tree",
      gospelConnection:
        "History's clearest summary harmonizes both apostles in one sentence: we are justified by faith alone—yet the faith that justifies is never alone. Paul guards the root (you cannot earn God's verdict through moral scorecards); James inspects the fruit (real union with the risen Christ inevitably warms hands and opens doors).",
      whyItMatters:
        "Dropping Paul breeds exhausting anxiety—always wondering whether you performed enough to stay accepted. Dropping James breeds smug complacency—reducing Christ to a checkbox creed that leaves neighbors unloved. Holding both together protects grace from becoming cheap and protects obedience from becoming slavery.",
      livingApplication:
        "Read James 2:15–16 slowly and scan your own week. Where have you offered polite religious words ('I'll pray for you!') when a simple practical meal, ride, apology, or generous transfer would vindicate the living faith inside you?",
    },
    godCharacterRecap: {
      headline: "God Declares Us Righteous Freely—And Grows Real Faith Alive Enough to Serve",
      attributes: ["Justifier", "Authenticity-Lover", "Outsider-Vindicator", "Faith-Completer"],
      summary:
        "Paul and James stand back-to-back defending one gospel: God acquits freely by grace (Gen 15), and that living trust naturally flowers into courageous mercy from Abraham to Rahab.",
    },
    quiz: [
      {
        prompt:
          "How does comparing Genesis 15:6 and Genesis 22 resolve the apparent conflict between Romans 4 and James 2?",
        options: [
          "Paul uses Genesis 22 to deny salvation by faith while James uses Genesis 15 to insist on circumcision",
          "Paul points to Gen 15:6 (Abraham declared righteous before God), while James points to Gen 22 decades later (his faith vindicated as genuine)",
          "Both passages refer to two completely different patriarchs who both happened to be named Abraham",
          "James explicitly rejects Genesis 15:6 as an uninspired addition to the Torah",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "GEN 15:6; 22:9–12",
        explanation:
          "Timing clarifies semantics: Abraham's legal acquittal came decades before Moriah; the later obedience proved publicly that his earlier trust was real and breathing.",
      },
      {
        prompt:
          "Which Gospel verse demonstrates dikaioō (G1344) carrying James' exact nuance of 'proven genuine / vindicated'?",
        options: [
          "Matthew 11:19 ('wisdom is justified/proved right by her deeds')",
          "John 11:35 ('Jesus wept')",
          "Mark 1:1 ('the beginning of the gospel')",
          "Luke 2:14 ('peace on earth')",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "MAT 11:19",
        explanation:
          "Wisdom obviously never commits sin requiring forgiveness; edikaiōthē in Matthew 11:19 proves the Greek verb naturally means 'demonstrated true by evidence.'",
      },
      {
        prompt:
          "Why does James deliberately pair Abraham and Rahab together in vv. 21–25?",
        options: [
          "Because both were wealthy Pharisees living inside Jerusalem during Herod's reign",
          "Because neither one believed in the God of Israel until after the exile",
          "Because Rahab refused to act on her faith whereas Abraham succeeded",
          "Because pairing an insider patriarch with a marginalized foreign woman proves living faith transforms every social category",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "JOS 2:9–11",
        explanation:
          "Opposite poles of society—respected male founder and pagan prostitute—demonstrate that genuine faith always bears courageous, visible fruit.",
      },
    ],
    reflectionPrompt:
      "If someone watched your ordinary calendar and spending silently for a week without hearing your beliefs, what small act of mercy would vindicate that your faith is genuinely alive?",
  },

  "sch-w7-gal-2-synestauromai": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Galatians 2:15–21 as one soaring crescendo—moving from Paul's triple courtroom hammer against legalism in v. 16 straight into the tender, personal union of being co-crucified with Christ in v. 20.",
    discoveryHook:
      "Argument and affection rarely collide this fiercely in ancient literature. In v. 16, Paul slams the gavel three times inside a single breathless sentence—'not by works of the law!'—to defend table fellowship between Jews and Gentiles at Antioch. Yet four lines later, the courtroom lawyer drops the plural 'we' and melts into the singular 'me': 'I have been crucified with Christ... who loved me and gave Himself up for me.' Justification is never cold legal paperwork; it clears away every false verdict so Christ Himself can live right inside your skin.",
    wordUnpacking: [
      {
        heading: "Dikaioō × 3 (v. 16): Closing Every Legalistic Loophole",
        originalScript: "δικαιοῦται",
        dir: "ltr",
        translit: "dikaioutai",
        strongs: "G1344",
        lens: "structure",
        body: "Verse 16 frames its core message as a razor-sharp chiasm (A–B–C–B′–A′): 'not by works of the law' rings three times (echoing Psalm 143:2 at the finish: 'no flesh will be justified'), surrounding the central pivot 'so we also have believed in Christ Jesus.' Note too the debated genitive phrase pisteōs Iēsou Christou: scholars weigh whether it means 'faith in Jesus Christ' (objective genitive) or 'the faithfulness of Jesus Christ' (subjective genitive). Both readings exalt Christ's finished work completely over human achievement—leaving zero doorway open for 'Jesus plus circumcision' or 'Jesus plus pedigree.'",
      },
      {
        heading: "Synestaurōmai (v. 20): Perfect Passive Union With Calvary",
        originalScript: "συνεσταύρωμαι",
        dir: "ltr",
        translit: "synestaurōmai",
        strongs: "G4957",
        lens: "grammar",
        body: "One compound Greek verb carries the entire gospel inside itself: synestaurōmai (G4957, from syn- 'together with' + stauroō 'crucify'). Its tense—perfect passive indicative—is pure gold. Unlike a daily self-improvement mantra ('I must try to crucify myself harder today!'), the perfect passive announces a completed past event whose legal and relational outcome stands permanently intact right now. When Christ died under the law's condemnation, your old courtroom identity ('I,' egō, G1473) died with Him—once, decisively, irreversibly.",
      },
      {
        heading: "Zē de en Emoi Christos (v. 20): Exchange, Not Self-Repair",
        originalScript: "ζῇ δὲ ἐν ἐμοὶ Χριστός",
        dir: "ltr",
        translit: "zē de en emoi Christos",
        strongs: "G2198",
        lens: "canonical-echo",
        body: "Christianity is not a dead ego trying to resurrect its own willpower; it is a risen Savior taking residence inside a surrendered heart. Paul pivots straight from perfect passive death to present active life: zē ('lives,' G2198) in me! And notice the textual jewel at the close of v. 20: most witnesses (א, A, C, D²) read 'Son of God,' harmonizing cleanly with Gal 1:16 and 4:4–6, while early witnesses P⁴⁶ and B read 'God and Christ.' Either way, Paul stands completely awe-struck before a divine Lover who acts personally—note agapēsantos me ('who loved me,' G25) and paredōken heauton hyper emou ('gave Himself for me,' G3860). Grace stretches wide as the world and narrows down to your exact name.",
      },
      {
        heading: "Dōrean (v. 21): The Cold Logic Against Grace-Plus-Law",
        originalScript: "δωρεάν",
        dir: "ltr",
        translit: "dōrean",
        strongs: "G1432",
        lens: "grammar",
        body: "Paul ends with a piercing verdict using one adverb: dōrean (G1432, 'in vain, for nothing, without cause'—echoing Ps 35:7 and John 15:25). If right standing before God could be earned even partly through Torah badges or moral checklists, then setting aside grace (charis, G5485) would turn Calvary into a tragic, pointless waste. Either Christ's cross pays the debt completely, or it achieved nothing at all.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 143:1–2",
        bookCode: "PSA",
        chapter: 143,
        startVerse: 1,
        endVerse: 2,
        role: "OT Verdict",
        insight:
          "David confesses that before God's court 'no living being is righteous'—the exact line Paul widens at the climax of Gal 2:16 to rule out all law-based boasting.",
      },
      {
        ref: "Romans 6:4–6",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 4,
        endVerse: 6,
        role: "Shared Compound",
        insight:
          "Paul uses the exact same compound verb synestaurōthē ('our old self was crucified with Him') to ground freedom from sin's tyranny inside Calvary's finished victory.",
      },
      {
        ref: "Galatians 2:11–14",
        bookCode: "GAL",
        chapter: 2,
        startVerse: 11,
        endVerse: 14,
        role: "Antioch Trigger",
        insight:
          "Shows why justification was never abstract classroom theory: it exploded in public when Peter withdrew from eating lunch with uncircumcised Gentile believers.",
      },
      {
        ref: "2 Corinthians 5:14–17",
        bookCode: "2CO",
        chapter: 5,
        startVerse: 14,
        endVerse: 17,
        role: "New Creation Union",
        insight:
          "Mirrors Galatians 2:20's exchange: one died for all, therefore all died—so those who live no longer live for themselves, but for Him who died and rose.",
      },
    ],
    ancientWorldDepth: {
      headline: "Antioch Lunch Tables & The Scandal of Shared Identity",
      body: "Modern readers often treat Galatians 2 as a debate purely about personal feelings of guilt, forgetting the social powder keg sitting right in v. 12: Syrian Antioch, a diverse metropolis where Jewish and Gentile believers shared ordinary meals together. When pressure arrived from hardline visitors stressing strict purity separation, even Peter stepped away from Gentile tables—effectively signaling that Christ alone was insufficient to form one equal family. In the ancient Mediterranean, shared meals enacted shared kinship and honor. That is why Paul declared the gospel itself on trial: adding cultural boundary markers onto grace fractured both God's courtroom verdict and the visible unity of the church.",
    },
    faithSignificance: {
      headline: "He Loved You—Singular—And Gave Himself Up for You",
      gospelConnection:
        "Too often believers shrink Calvary into either a cold legal transaction or a vague love aimed at an anonymous crowd. Galatians 2:20 holds both majesty and intimacy together: the Son of God satisfied the law's whole demand so fully that you can read 'loved me and gave Himself for me' with your own name written straight onto the page.",
      whyItMatters:
        "Adding any subtle requirement onto Christ's finished cross—religious pedigree, emotional perfection, moral performance—quietly implies Christ died dōrean ('for nothing'). Resting in synestaurōmai breaks both performance exhaustion and shameful self-loathing, replacing them with the quiet strength of Christ living through you.",
      livingApplication:
        "Read Galatians 2:20 aloud twice today, pausing gently at 'loved me' and 'for me.' Identify one subtle 'Jesus plus ___' expectation you quietly impose on yourself or another believer—and lay it down so grace stands unnullified.",
    },
    godCharacterRecap: {
      headline: "The Son Who Justifies the Ungodly Also Moves Inside to Love You Personally",
      attributes: ["Justifying-Lord", "Indwelling-Life", "Personal-Lover", "Unnullified-Grace"],
      summary:
        "Across one fiery arc from Antioch's lunch table to Calvary's personal pronoun, Paul unveils a Savior who cancels merit-religion forever and takes up living residence inside those He loves.",
    },
    quiz: [
      {
        prompt:
          "Why does Paul shift to the Greek perfect passive verb synestaurōmai ('I have been crucified with,' Gal 2:20)?",
        options: [
          "To command believers to invent stricter ascetic rituals every single morning",
          "To describe a symbolic metaphor unrelated to Jesus' actual historical cross",
          "To declare a completed past co-crucifixion whose decisive legal and spiritual effect stands permanently today",
          "To imply only apostles who suffered physical execution qualify for union with Christ",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "ROM 6:6",
        explanation:
          "The perfect passive unites completed action with ongoing result—your old condemned status already crossed the finish line in Christ's cross.",
      },
      {
        prompt:
          "What historical crisis in Antioch prompted Paul's fierce justification chiasm in Galatians 2:16?",
        options: [
          "A dispute over which Greek translation of Psalms should be sung on Sundays",
          "Financial mismanagement involving the temple tax sent from Galatia",
          "A disagreement between Barnabas and Luke over travel routes toward Rome",
          "Peter withdrawing from shared meals with Gentile believers, subtly treating grace as insufficient without Torah boundary markers",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "GAL 2:11–14",
        explanation:
          "Justification by faith had immediate social teeth: if Gentiles needed law badges to share lunch, the gospel's single family collapsed.",
      },
      {
        prompt:
          "What force does the adverb dōrean (G1432) carry at the razor-sharp conclusion of Galatians 2:21?",
        options: [
          "If righteousness could be earned via law-keeping, Christ died pointlessly—for nothing",
          "Christ's death was offered only to wealthy patrons who could afford synagogue dues",
          "Grace operates temporarily until believers master Mosaic commandments",
          "Forgiveness requires matching Calvary with equal personal suffering",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "GAL 2:21",
        explanation:
          "Paul exposes the stark choice: either grace saves completely, or turning back to law-merit declares the cross a wasted tragedy.",
      },
    ],
    reflectionPrompt:
      "When you read 'who loved me and gave Himself up for me' slowly with your own name inside it, what quiet accusation or 'Jesus plus ___' pressure finally begins to lose its grip?",
  },

  "sch-w7-gal-3-exegorasen": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Paul's breathtaking four-verse OT chain—Galatians 3:10–14—to watch Christ redeem captives out of Deuteronomy 21:23's curse so Abraham's promised Spirit floods the nations.",
    discoveryHook:
      "Before his Damascus encounter, no single sentence in the Torah likely outraged Saul the Pharisee more than Deuteronomy 21:23: 'cursed is everyone who hangs on a tree.' To a trained rabbi, a crucified Messiah sounded like a contradiction in terms—executed under God's own public sign of rejection! Now watch Paul seize that very text, turn it blazingly inside out, and make it the beating heart of redemption: Christ stepped willingly under the curse we earned to buy us clear out of the slave market forever.",
    wordUnpacking: [
      {
        heading: "Exēgorasen (v. 13): Bought Clean Out of the Marketplace",
        originalScript: "ἐξηγόρασεν",
        dir: "ltr",
        translit: "exēgorasen",
        strongs: "G1805",
        lens: "grammar",
        body: "Greek possesses a vivid compound verb here: exēgorasen (G1805, only 4× in the NT—Gal 3:13; 4:5; Eph 5:16; Col 4:5), fusing prefix ex- ('out of') onto agorazō ('buy in the agora/marketplace'). Where ordinary purchase merely changes an item's owner inside the market, exagorazō pictures paying the ransom price to walk a captive completely out of the slave auction into permanent freedom. Notice the aorist indicative tense: not a down payment awaiting future installments, but a finished rescue accomplished in history.",
      },
      {
        heading: "Katara & Xylon (v. 13): Textual Honesty Around Deuteronomy 21:23",
        originalScript: "κατάρα · ξύλον",
        dir: "ltr",
        translit: "katara / xylon",
        strongs: "G2671",
        lens: "canonical-echo",
        body: "In Deuteronomy 21:23, both Hebrew MT ('curse of God') and Greek LXX ('cursed by God') include the phrase 'of/by God.' Look closely at Paul's quotation: 'Cursed (epikataratos) is everyone who hangs on a tree (xylon, G3586, timber/wood).' Paul deliberately omits 'by God'—a careful, reverent choice showing the Father never despised or hated His obedient Son. Rather, Christ voluntarily stepped under the law's covenant curse (katara, G2671) hyper hēmōn ('in our place, on our behalf') so the wooden cross became redemption's altar instead of defeat's monument.",
      },
      {
        heading: "Four-Verse Scripture Vise (vv. 10–13): Deut 27 · Hab 2 · Lev 18 · Deut 21",
        originalScript: "ὁ δίκαιος ἐκ πίστεως",
        dir: "ltr",
        translit: "ho dikaios ek pisteōs",
        strongs: "G4102",
        lens: "structure",
        body: "Watch Paul weave four precise Old Testament citations into an airtight logical sequence. First, Deut 27:26 (v. 10): relying on law demands uninterrupted doing of 'all things written.' Second, Hab 2:4 (v. 11): Scripture itself declares the righteous live by faith (pistis, G4102). Third, Lev 18:5 (v. 12): the law's operating principle is doing, not believing. Fourth, Deut 21:23 (v. 13): into that inescapable gap walks Christ, absorbing the curse that stood over law-breakers so faith triumphs without pretending the law never mattered.",
      },
      {
        heading: "Hina... Hina... (v. 14): Abraham's Blessing Equals the Promised Spirit",
        originalScript: "τὴν ἐπαγγελίαν τοῦ πνεύματος",
        dir: "ltr",
        translit: "tēn epangelian tou pneumatos",
        strongs: "G4151",
        lens: "canonical-echo",
        body: "Paul closes with a glorious double purpose clause (hina... hina..., 'in order that... so that...'). First purpose: 'that the blessing of Abraham (Gen 12:3; eulogia, G2129) might come to the Gentiles in Christ Jesus.' Second purpose—unpacking what that blessing actually is—'that we might receive the promise (epangelia, G1860) of the Spirit (pneuma, G4151) through faith!' Centuries before Sinai ever carved stone tablets, God promised Abraham global blessing; Calvary unlocks the doorway, and Pentecost pours that living Spirit across every nation.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 21:22–23",
        bookCode: "DEU",
        chapter: 21,
        startVerse: 22,
        endVerse: 23,
        role: "Curse Law",
        insight:
          "Commanded burial before sundown for a hanged corpse because displaying it exposed the land to covenant curse—the exact verse Paul reclaims for Christ's substitutionary rescue.",
      },
      {
        ref: "Habakkuk 2:4",
        bookCode: "HAB",
        chapter: 2,
        startVerse: 4,
        endVerse: 4,
        role: "Faith Principle",
        insight:
          "Declares 'the righteous will live by his faith'—Paul's anchor line proving life with God has always flowed from trusting faith rather than flawless performance.",
      },
      {
        ref: "Genesis 12:1–3",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 1,
        endVerse: 3,
        role: "Original Blessing",
        insight:
          "God promised Abraham that all families of the earth would be blessed through him—a covenant river Gal 3:14 reveals pouring out in the gift of the Spirit.",
      },
      {
        ref: "2 Corinthians 5:21",
        bookCode: "2CO",
        chapter: 5,
        startVerse: 21,
        endVerse: 21,
        role: "Great Exchange",
        insight:
          "Parallels Gal 3:13 verbatim in theological rhythm: God made the sinless One to be sin for us (hyper hēmōn) so we might become God's righteousness inside Him.",
      },
    ],
    ancientWorldDepth: {
      headline: "Impaling on Wood, Qumran Scrolls & The Stumbling Block of Crucifixion",
      body: "Crucifixion arrived long after Deuteronomy, yet Second Temple Jewish interpreters directly linked Roman crosses to Deuteronomy 21:23's timber. Remarkable confirmation surfaced in the Dead Sea Scrolls: the Temple Scroll (11Q19 64.6–13) explicitly applied Deut 21:22–23 to hanging a convicted traitor alive upon a tree, labeling him 'accursed by God and men.' That archaeological insight vividly restores how unthinkable Paul's message sounded in first-century synagogues—and explains why Paul proudly spoke of 'the cross' (xylon, 'tree') rather than hiding it behind polished euphemisms.",
    },
    faithSignificance: {
      headline: "The Curse Took Our Place; The Spirit Floods Our Hearts",
      gospelConnection:
        "Galatians 3:13–14 showcases the purest exchange in history: Jesus steps willingly beneath the curse of a broken law so outsiders can receive the highest covenant treasure of Abraham—the indwelling Holy Spirit. Notice He did not merely wipe the ledger back to zero; He flooded empty captives with God's own life and presence.",
      whyItMatters:
        "Many believers secretly treat God like a stern auditor tracking unpaid curses from past mistakes. Understanding exēgorasen settles the conscience permanently: if Christ bought you clean out of the curse's marketplace, no old condemnation still holds a receipt over your life.",
      livingApplication:
        "Notice how v. 14 ends not with bare forgiveness, but with 'receiving the promise of the Spirit through faith.' Today, pause to thank the Father not only for what Christ took away (the curse), but for whom He gave you (His Spirit)—and welcome the Spirit's fruit instead of striving anxiously under performance guilt.",
    },
    godCharacterRecap: {
      headline: "Christ Stepped Beneath Our Curse So Abraham's Promised Spirit Could Fill Every Nation",
      attributes: ["Curse-Bearer", "Market-Redeemer", "Blessing-Opener", "Spirit-Sender"],
      summary:
        "Transforming Deuteronomy 21:23's symbol of shame into the altar of exchange, Jesus bought captives out of the law's curse and unlocked the Spirit promised since Abraham.",
    },
    quiz: [
      {
        prompt:
          "How does Paul's citation of Deuteronomy 21:23 in Galatians 3:13 differ subtly from both the Hebrew MT and Greek LXX?",
        options: [
          "Paul omits 'by God' (hypo theou), emphasizing Christ bore the law's covenant curse voluntarily without implying the Father hated the Son",
          "Paul replaces 'tree' with 'stone altar' to connect the verse directly to Sinai's tablets",
          "Paul attributes the quotation to Isaiah rather than Moses",
          "Paul inserts a new clause restricting redemption exclusively to native citizens of Judea",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "DEU 21:23",
        explanation:
          "Comparing MT/LXX with Gal 3:13 highlights Paul's theological precision: Christ willingly absorbed the covenant curse of the law hyper hēmōn ('in our place').",
      },
      {
        prompt:
          "What vivid picture sits inside the compound verb exēgorasen (G1805) in Galatians 3:13?",
        options: [
          "Leasing a house temporarily while waiting to pay back a lifelong mortgage",
          "Paying the full price to buy a captive completely out of the slave marketplace into permanent freedom",
          "Carving a fresh set of legal rules to replace Moses' commandments",
          "Burying a broken contract quietly outside the city gates",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "GAL 4:5",
        explanation:
          "Prefix ex- ('out of') intensifies agorazō ('buy in the market'), highlighting total liberation from the curse's domain.",
      },
      {
        prompt:
          "What climactic gift does Galatians 3:14 identify as the blessing of Abraham reaching the nations?",
        options: [
          "Physical real estate extending from Egypt to Babylon",
          "Exemption from all earthly suffering and political opposition",
          "The promised Holy Spirit received through faith in Christ Jesus",
          "Permission to rebuild Solomon's temple beside the Mediterranean Sea",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "GEN 12:3; ACT 2:38–39",
        explanation:
          "Paul ties Genesis 12:3 straight to Pentecost: through the cross, the promised Spirit becomes the global inheritance of Abraham's multi-ethnic family.",
      },
    ],
    reflectionPrompt:
      "Where does a lingering sense of 'maybe I am still under God's curse for that past mistake' need to be answered plainly by the finished verb exēgorasen today?",
  },

  "sch-w6-1th-4-apantesis": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read all six verses of 1 Thessalonians 4:13–18 together so Roman imperial welcome vocabulary—parousia and apantēsis—restores Paul's real goal: steadying grieving hearts with royal homecoming hope.",
    discoveryHook:
      "Pop-culture charts often picture 1 Thessalonians 4:17 as an emergency evacuation—believers abandoning planet earth while chaos erupts behind them. Yet any Greek-speaking citizen walking past Thessalonica's stone arches would have heard the exact opposite story inside two familiar political words. Parousia meant an Emperor's official royal arrival in state, and apantēsis meant joyous townspeople marching out the gate to greet that arriving monarch—and escort Him straight back into their city! Paul isn't handing Christians a panic bunker; he is staging a homecoming parade.",
    wordUnpacking: [
      {
        heading: "Parousia (v. 15): The King's Official Royal Visit",
        originalScript: "παρουσία",
        dir: "ltr",
        translit: "parousia",
        strongs: "G3952",
        lens: "grammar",
        body: "Today English treats 'second coming' as a purely religious phrase, yet parousia (G3952, 24× in NT; literally 'presence' or 'arrival') rang with high political drama across the Roman east. Inscriptions and papyri celebrate the parousia of visiting governors, kings, and Caesars—an occasion requiring newly paved roads, golden crowns, and public feasts. By claiming parousia tou kyriou ('the arrival of the Lord,' v. 15), Paul boldly transfers Caesar's most prestigious civic word onto the risen Jesus.",
      },
      {
        heading: "Apantēsis (v. 17): Walking Out to Escort the King Back In",
        originalScript: "ἀπάντησιν",
        dir: "ltr",
        translit: "apantēsin",
        strongs: "G529",
        lens: "canonical-echo",
        body: "Look carefully at where eis apantēsin ('to meet,' G529) appears elsewhere in the New Testament—just twice! In Matthew 25:6, bridesmaids rush out to meet the bridegroom and escort him inside the banquet hall. In Acts 28:15, Roman Christians walk miles down the Appian Way to greet Paul outside town—and accompany him right back into Rome. In classical and Hellenistic Greek alike, apantēsis served as a technical welcome-delegation term: you go out to meet the arriving dignitary specifically to bring Him home in honor, never to reverse course and flee away.",
      },
      {
        heading: "Kekoimēmenōn & Harpazō (vv. 13, 17): Tender Sleep & Sudden Rescue",
        originalScript: "κεκοιμημένων · ἁρπαγησόμεθα",
        dir: "ltr",
        translit: "kekoimēmenōn / harpagēsometha",
        strongs: "G2837",
        lens: "grammar",
        body: "Notice Paul's pastoral gentleness toward grieving families whose loved ones had died before Jesus returned. Calling dead believers 'those who have fallen asleep' (kekoimēmenōn, G2837, perfect passive participle—cf. Dan 12:2; John 11:11) reframes burial as temporary rest awaiting morning resurrection, explaining why they do not grieve 'like the rest who have no hope' (v. 13). Then, when the descending Lord arrives with trumpet call (echoing Sinai in Exod 19:16), living believers are 'caught up' (harpagēsometha, from harpazō, G726—snatched or carried away swiftly) in clouds (Daniel 7:13 imagery) to join both risen saints and the Lord simultaneously.",
      },
      {
        heading: "Parakaleite Allēlous (v. 18): Prophecy Written for Comfort, Not Speculation",
        originalScript: "παρακαλεῖτε ἀλλήλους",
        dir: "ltr",
        translit: "parakaleite allēlous",
        strongs: "G3870",
        lens: "structure",
        body: "Everything in this paragraph drives toward a single quiet sentence—'and so we will always be with the Lord' (v. 17)—followed immediately by an imperative: parakaleite allēlous ('encourage/comfort one another,' G3870). That framing guards honest hermeneutics: whenever end-times teaching produces dread, division, or frantic date-setting instead of deep consolation for grieving hearts, it has missed the very purpose Paul stamped on v. 18.",
      },
    ],
    companionScriptures: [
      {
        ref: "Acts 28:15",
        bookCode: "ACT",
        chapter: 28,
        startVerse: 15,
        endVerse: 15,
        role: "Apantēsis Proof",
        insight:
          "The clearest narrative parallel: Roman believers traveled out to the Forum of Appius 'to meet' (eis apantēsin) Paul and immediately escorted him back into Rome.",
      },
      {
        ref: "Matthew 25:5–6",
        bookCode: "MAT",
        chapter: 25,
        startVerse: 5,
        endVerse: 6,
        role: "Bridal Welcome",
        insight:
          "The only other NT use of apantēsis: hearing 'the bridegroom is coming!' attendants rush out to meet him so they can escort him straight inside the wedding feast.",
      },
      {
        ref: "Daniel 7:13–14",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        role: "Cloud Imagery",
        insight:
          "Clouds in Scripture symbolize divine presence and royal vindication—supplying the canonical backdrop for meeting the returning Son of Man in the air.",
      },
      {
        ref: "1 Corinthians 15:51–54",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 51,
        endVerse: 54,
        role: "Resurrection Twin",
        insight:
          "Pairs the same trumpet-sound and victory-over-death promise, reminding readers that Christian hope culminates in bodily resurrection, never disembodied escape.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Via Egnatia, Imperial Processions & Tombstones Without Hope",
      body: "Thessalonica thrived as a proud free city hugging Macedonia's great highway, the Via Egnatia. Surviving inscriptions across the region record lavish civic expenses whenever Roman emperors passed through—heralds, trumpets, and official greeting parties marching outside city walls to escort the monarch inward (a standard Hellenistic apantēsis ceremony). Equally poignant are surviving Greco-Roman epitaphs from the exact same era: 'I was not; I was; I am not; I do not care,' or 'Farewell, forever farewell.' Reading Paul's words beside those stark stones lets you feel how electrifying 'not grieving like those with no hope' sounded to newly converted families standing beside fresh graves.",
    },
    faithSignificance: {
      headline: "Not Escaping the Wreckage—Welcoming the King Home",
      gospelConnection:
        "1 Thessalonians 4 grounds future hope squarely in past history: 'since we believe that Jesus died and rose again...' (v. 14). Because the empty tomb already defeated death's finality, grieving Christians never say a permanent goodbye—they wait for a royal homecoming parade where Christ descends, the dead rise first, and death itself is escorted out forever.",
      whyItMatters:
        "Reframing prophecy around apantēsis frees believers from both cynical detachment and anxious apocalyptic charts. If the true King is returning to heal and rule His creation rather than toss it aside, every act of faithful love, justice, and grief-tending today carries lasting significance.",
      livingApplication:
        "Think of someone around you carrying the quiet weight of bereavement or dread about the future. Refuse loud, speculative chatter today; instead speak the quiet, durable anchor of v. 17—that through the risen Christ, we will never lose those who belong to Him, and we will always be with the Lord.",
    },
    godCharacterRecap: {
      headline: "Our Returning King Refuses to Leave a Single Grieving Saint Behind",
      attributes: ["Returning-King", "Dead-Raiser", "Grief-Healer", "Forever-With-Us"],
      summary:
        "Reclaiming Caesar's royal-visit vocabulary for Jesus, Paul turns future fear into homecoming joy—promising both living and sleeping believers an unbroken reunion with the Lord.",
    },
    quiz: [
      {
        prompt:
          "What civic action occurs in both other New Testament occurrences of apantēsis (Matthew 25:6 and Acts 28:15)?",
        options: [
          "Townspeople abandon their homes forever to relocate across the sea",
          "Soldiers shut the city gates to keep a dangerous intruder outside",
          "Messengers exchange letters quietly at the border without ever entering the city",
          "A welcoming group goes out to meet an arriving dignitary and escorts them back into the destination",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "MAT 25:6; ACT 28:15",
        explanation:
          "Apantēsis consistently depicts a royal welcome committee accompanying the arriving figure home—reshaping popular escapist readings of 1 Thess 4:17.",
      },
      {
        prompt:
          "How did Paul's use of the word parousia (v. 15) interact with first-century Roman culture along the Via Egnatia?",
        options: [
          "It copied private synagogue vocabulary unknown outside Jerusalem",
          "It mocked Thessalonica's merchants for charging excessive taxes",
          "It boldly reclaimed the official imperial term for a Caesar's royal visit and applied it solely to King Jesus",
          "It described an invisible, purely metaphorical shift in human philosophy",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "1TH 4:15",
        explanation:
          "Inscriptions show parousia announced an emperor's arrival in state—making Paul's letter a quietly subversive proclamation of Jesus as the true returning Sovereign.",
      },
      {
        prompt:
          "What pastoral purpose does Paul explicitly attach to the entire resurrection-and-return passage in v. 18?",
        options: [
          "Calculating the exact calendar month of the Lord's return",
          "Encouraging and comforting one another—especially families grieving deceased believers",
          "Separating elite living saints from believers who had already died",
          "Urging Christians to sell all belongings and retreat into mountain caves",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "1TH 4:13, 18",
        explanation:
          "Paul opened with grief over those who died (v. 13) and closes with mutual comfort (v. 18)—making consolation, never panic, the true test of eschatology.",
      },
    ],
    reflectionPrompt:
      "How does picturing Christ's return as a royal homecoming parade—welcoming the King back to heal His world—shift your heart from anxious guesswork toward quiet comfort?",
  },

  "sch-w6-1co-1-skandalon": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over 1 Corinthians 1:18–25 to feel the raw first-century culture shock of a crucified Messiah—trap-stick offense and seeming 'moron-talk'—before Paul flips both verdicts upside down.",
    discoveryHook:
      "Centuries of golden jewelry and stained-glass windows have sterilized the cross into polite decor. In AD 55, civilized Romans refused even to pronounce the word crux inside decent conversation; Cicero called it the most cruel and disgusting penalty ever devised. Yet Paul marches straight into status-obsessed Corinth and refuses to polish a single splinter. To sign-seeking Jews, a tree-hung Messiah looked like a cursed trap-stick (skandalon); to rhetoric-loving Greeks, pure folly (mōria)—the exact root behind English 'moron.' Yet inside that scandal erupts God's unmatched wisdom and power.",
    wordUnpacking: [
      {
        heading: "Ho Logos tou Staurou (v. 18): Present Participles of Ongoing Rescue",
        originalScript: "ὁ λόγος τοῦ σταυροῦ",
        dir: "ltr",
        translit: "ho logos tou staurou",
        strongs: "G3056",
        lens: "grammar",
        body: "Paul opens with a deliberately unadorned label: ho logos tou staurou ('the message/word of the cross,' G3056 + G4716). Watch the twin present passive participles dividing humanity right beneath it: 'to those who are perishing' (tois apollymenois) versus 'to us who are being saved' (tois sōzomenois, G4982). Salvation here is never a stagnant museum artifact tucked safely in the past; the continuous present aspect shows Christ's cross steadily exerting dynamic power (dynamis, G1411) across every day of Christian life.",
      },
      {
        heading: "Skandalon (v. 23): The Trigger-Stick of a Baited Trap",
        originalScript: "σκάνδαλον",
        dir: "ltr",
        translit: "skandalon",
        strongs: "G4625",
        lens: "canonical-echo",
        body: "Skandalon (G4625, 15× in NT, source of English 'scandal') originally named the crooked trigger-stick inside a hunter's snare that snapped shut when touched—later widening to any outrageous stumbling block (cf. Isa 8:14; Rom 9:33). Why did a crucified Messiah trip Jewish expectations so violently? Because Deuteronomy 21:23 linked hanging on timber with covenant curse, while royal messianic hopes pictured David's victorious King shattering foreign oppressors. Calling an executed Galilean 'Christ' felt like an unthinkable theological contradiction.",
      },
      {
        heading: "Mōria (vv. 18, 21, 23): Raw Absurdity & Early Manuscript Honesty",
        originalScript: "μωρία",
        dir: "ltr",
        translit: "mōria",
        strongs: "G3472",
        lens: "grammar",
        body: "Mōria (G3472, 5× in NT—four times in 1 Cor 1–3!) denotes sheer intellectual absurdity, giving English the blunt word 'moron.' Note too the crisp textual witness detail in v. 23: earliest uncials and papyrus (P⁴⁶, א, A, B, C) preserve 'foolishness to Gentiles (ethnesin, G1484),' widening Paul's target beyond trained Greek philosophers to all non-Jewish nations, while later Byzantine copies naturally smoothed it toward 'Greeks' (Hellēsin) to match vv. 22 and 24. Crucially, Christ Himself stands in the perfect passive participle estaurōmenon ('having been crucified,' G4717)—even after Easter, the scars remain permanently part of His identity.",
      },
      {
        heading: "Sophia Theou (v. 24): Isaiah 29 Reaches Its Climax",
        originalScript: "σοφία θεοῦ",
        dir: "ltr",
        translit: "sophia theou",
        strongs: "G4678",
        lens: "canonical-echo",
        body: "In v. 19 Paul cites Isaiah 29:14 ('I will destroy the wisdom of the wise'), demonstrating that God has always delighted in humbling arrogant self-sufficiency. To 'those who are called' (tois klētois, G2822)—both Jews and Greeks—the exact same scandalous cross transforms into God's dynamis and sophia (G4678, wisdom). Why? Because philosophy can analyze brokenness from an armchair, and brute empire force can only crush dissent; only Calvary actually absorbs guilt, reconciles enemies, and raises the dead.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 29:14",
        bookCode: "ISA",
        chapter: 29,
        startVerse: 14,
        endVerse: 14,
        role: "Wisdom Overturned",
        insight:
          "Paul anchors 1 Cor 1:19 directly in Isaiah's warning: God overturns proud human cleverness so boasting rests exclusively in Him rather than elite rhetoric.",
      },
      {
        ref: "Isaiah 53:1–5",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 1,
        endVerse: 5,
        role: "Hidden Pattern",
        insight:
          "Long before Calvary, Isaiah predicted God's saving arm would arrive without royal glamour—'despised and rejected,' healing wounds through piercing rather than pride.",
      },
      {
        ref: "1 Corinthians 2:1–5",
        bookCode: "1CO",
        chapter: 2,
        startVerse: 1,
        endVerse: 5,
        role: "Paul's Delivery",
        insight:
          "Paul refuses sleek Sophist rhetoric when entering Corinth, choosing to know 'nothing except Jesus Christ and Him crucified' so faith rests on God's power, not applause.",
      },
      {
        ref: "Philippians 2:6–11",
        bookCode: "PHP",
        chapter: 2,
        startVerse: 6,
        endVerse: 11,
        role: "Exalted Cross",
        insight:
          "Unfolds the upside-down logic of 1 Cor 1:25: precisely because the Son descended to 'even death on a cross,' God exalted Him to receive every knee's homage.",
      },
    ],
    ancientWorldDepth: {
      headline: "Corinthian Sophists, Cicero's Disgust & The Alexamenos Graffito",
      body: "First-century Corinth adored public speaking stars—traveling Sophists who treated rhetoric like competitive theater, trading prestige, wealthy patrons, and witty applause. Meanwhile, crucifixion stood exclusively for runaway slaves, rebels, and the utterly disgraced. Visual proof survives on Rome's Palatine Hill: the famous Alexamenos graffito (~AD 200) scratches a crude cartoon of a Christian raising his hand toward a crucified man with a donkey's head, captioned 'Alexamenos worships his god.' That cruel teenage doodle confirms Paul wasn't exaggerating—to ancient elites, worshipping a crucified Lord looked laughably absurd until the gospel outlasted Rome itself.",
    },
    faithSignificance: {
      headline: "Even God's 'Weakness' Outsmarts Every Empire",
      gospelConnection:
        "Paul's astonishing irony in v. 25—'the foolishness of God is wiser than human wisdom, and the weakness of God is stronger than human strength'—reveals why the cross never needs cosmetic editing. God intentionally chose the world's most humiliated instrument to break human ego, expose empty status games, and prove that self-giving love is the deepest force in the universe.",
      whyItMatters:
        "Whenever Christians feel embarrassed by the cross's humility—tempted to repackage Jesus strictly as a life coach, cultural mascot, or political powerhouse—we repeat Corinth's mistake. True wisdom shines brightest right where our status anxiety dies.",
      livingApplication:
        "Notice one subtle place this week where you feel tempted to smooth away the humble, costly edge of following a crucified Savior just to sound impressive or stay comfortable. Choose quiet, gracious courage instead—trusting that God's apparent weakness carries resurrection strength.",
    },
    godCharacterRecap: {
      headline: "God Unmasks Proud Status Games by Unleashing His Highest Wisdom Through a Cross",
      attributes: ["Ego-Shatterer", "True-Wisdom", "Power-in-Weakness", "Called-Rescuer"],
      summary:
        "Refusing Sophist polish and imperial glamour, God turns humanity's ultimate instrument of shame—the cross—into the living power that rescues both Jews and Gentiles.",
    },
    quiz: [
      {
        prompt:
          "What grammatical nuance sits inside the perfect passive participle estaurōmenon ('Christ crucified,' 1 Cor 1:23)?",
        options: [
          "It presents the crucifixion purely as a temporary myth invented in Athens",
          "It shows Christ remains permanently defined by His once-accomplished crucifixion even after rising from the dead",
          "It claims Paul stopped preaching the resurrection once he arrived in Corinth",
          "It restricts salvation strictly to disciples who witnessed Calvary personally",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "1CO 1:23; REV 5:6",
        explanation:
          "Like the slaughtered yet standing Lamb in Revelation 5:6, the perfect passive participle honors Calvary as an enduring identity, not an embarrassing stage left behind.",
      },
      {
        prompt:
          "Which early textual observation explains why modern critical editions print 'Gentiles' (ethnesin) instead of 'Greeks' in 1 Corinthians 1:23?",
        options: [
          "Earliest witnesses (P⁴⁶, א, A, B, C) preserve ethnesin, whereas later scribes naturally harmonized toward 'Greeks' from vv. 22 and 24",
          "Paul never wrote the word 'Greeks' anywhere in 1 Corinthians",
          "Byzantine scribes accidentally invented the word ethnesin during the Renaissance",
          "Early Roman copies removed 'Greeks' to satisfy Emperor Claudius' decree",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "1CO 1:22–24",
        explanation:
          "Recognizing scribal harmonization explains why the rarer, wider reading ethnesin ('all nations') holds overwhelming early manuscript support.",
      },
      {
        prompt:
          "How does the Alexamenos graffito (~AD 200) illuminate the ancient cultural weight of mōria ('foolishness') in 1 Corinthians 1:23?",
        options: [
          "It shows Roman senators already honored crosses as symbols of philosophical elegance",
          "It preserves an official tax receipt funding Corinthian church buildings",
          "It crudely mocks worship of a crucified figure with a donkey's head, visually proving how absurd the cross looked to empire culture",
          "It records Paul's exact speech before the Areopagus in Athens",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "1CO 1:18, 23",
        explanation:
          "What polite Roman society sketched as a vicious joke became the humble center of redeeming wisdom and power.",
      },
    ],
    reflectionPrompt:
      "Where in your heart are you quietly tempted to trade the humble scandal of a crucified Savior for applause, polish, or cultural approval?",
  },

  "sch-w6-1co-8-shema": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside three staggering verses—1 Corinthians 8:4–6—where barely twenty-two years after Easter, a former Pharisee opens Israel's sacred Shema (Deut 6:4) and names Jesus squarely inside the One God.",
    discoveryHook:
      "Popular skeptics routinely claim early Christians viewed Jesus merely as a wise Galilean rabbi until fourth-century bishops voted Him divine at Nicaea. Drop 1 Corinthians 8:6 gently onto the table and watch that claim vanish. Written around AD 55—within living memory of eyewitnesses—a fiercely monotheistic former Pharisee takes Judaism's holiest daily creed, the Shema of Deuteronomy 6:4, and calmly maps 'God' onto the Father and 'Lord' (the Greek Septuagint name for YHWH) directly onto Jesus Christ.",
    wordUnpacking: [
      {
        heading: "Heis Theos... Heis Kyrios (v. 6): Unpacking Deuteronomy 6:4",
        originalScript: "εἷς θεός · εἷς κύριος",
        dir: "ltr",
        translit: "heis theos / heis kyrios",
        strongs: "G1520",
        lens: "canonical-echo",
        body: "Compare the Septuagint Shema word by word: 'The LORD (Kyrios, G2962) our God (Theos, G2316), the LORD is one (heis, G1520; Hebrew ʾeḥāḏ, H259).' Now listen to Paul in 1 Cor 8:6: 'for us there is one God (heis theos), the Father... and one Lord (heis kyrios), Jesus Christ.' Notice Paul never adds a second god alongside Yahweh—he preserves strict Jewish monotheism while boldly reformulating the Shema itself around Father and Son inside one indivisible divine identity. Scholars call this 'Christological monotheism.'",
      },
      {
        heading: "Ex Hou & Di' Hou (v. 6): Symmetric Prepositions of Cosmic Creation",
        originalScript: "ἐξ οὗ · δι' οὗ",
        dir: "ltr",
        translit: "ex hou / di' hou",
        strongs: "G1537",
        lens: "grammar",
        body: "Two razor-sharp prepositional pairs turn Paul's creed into poetry. Concerning the Father: ta panta ('all things') exist ex hou ('from whom,' G1537—ultimate source) and we exist eis auton ('for/toward Him,' G1519—ultimate goal). Concerning Jesus Christ: ta panta exist di' hou ('through whom,' G1223—creative agency) and we live di' autou ('through Him'). By sharing ta panta ('the entire universe') between Father and Son—echoing Genesis 1:1 and Proverbs 8—Paul sets Jesus decisively on the Creator side of the Creator-creature divide, never among created things.",
      },
      {
        heading: "Eidōlon Ouden (v. 4): Why Rival Gods Collapse Before One Creator",
        originalScript: "οὐδὲν εἴδωλον",
        dir: "ltr",
        translit: "ouden eidōlon",
        strongs: "G1497",
        lens: "grammar",
        body: "Paul's grand Christological leap does not float inside an ivory tower; it solves a gritty pastoral headache about meat bought at Corinthian idol markets (eidōlon, G1497, 11× in NT). Repeating the Shema's fierce clarity from v. 4 ('there is no God but one,' echoing Deut 4:35; 6:4), Paul grants knowledgeable believers their premise: carved stone idols are nothing in ultimate reality. Yet note the rest of chapter 8 immediately adds love's guardrail—knowledge puffs up, while love builds up! High Christology must always issue in gentle care for a weaker neighbor's conscience.",
      },
      {
        heading: "AD 55: Pre-Pauline Confession Inside the First Generation",
        originalScript: "Ἰησοῦς Χριστός",
        dir: "ltr",
        translit: "Iēsous Christos",
        strongs: "G2962",
        lens: "structure",
        body: "Notice the balanced, rhythmic two-line cadence of v. 6—so crisp and symmetrical that many historians believe Paul is actually quoting an already established worship confession familiar across early house churches. Either way, writing ~22 years after the Resurrection to Gentile converts in Greece, Paul never pauses to argue or apologize for placing Jesus inside the Shema; he assumes every Christian already confesses it casually while debating dinner groceries!",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 6:4–5",
        bookCode: "DEU",
        chapter: 6,
        startVerse: 4,
        endVerse: 5,
        role: "Shema Source",
        insight:
          "Israel's foundational confession recited morning and evening: YHWH (LXX Kyrios) our God (Theos), YHWH is one—the exact verbal spine Paul maps onto Father and Son.",
      },
      {
        ref: "John 1:1–3",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Creation Echo",
        insight:
          "Shares Paul's exact preposition dia ('through Him all things were made'), uniting Johannine and Pauline theology around Jesus as divine agent of creation.",
      },
      {
        ref: "Colossians 1:15–17",
        bookCode: "COL",
        chapter: 1,
        startVerse: 15,
        endVerse: 17,
        role: "Expanded Hymn",
        insight:
          "Unfolds 1 Cor 8:6's seed into full cosmic music: all things created by, through (di' autou), and for Christ—before all things and holding everything together.",
      },
      {
        ref: "Philippians 2:9–11",
        bookCode: "PHP",
        chapter: 2,
        startVerse: 9,
        endVerse: 11,
        role: "Isaiah 45 Applied",
        insight:
          "Demonstrates the same monotheistic inclusion: Paul applies YHWH's exclusive oath from Isaiah 45:23 ('every knee shall bow') straight to the name of Jesus the Lord (Kyrios).",
      },
    ],
    ancientWorldDepth: {
      headline: "Corinth's Crowded Pantheon & First-Century Shema Devotion",
      body: "Walking through Corinth meant brushing past temples to Aphrodite, Apollo, Poseidon, and Asclepius—plus lively guild banquets honoring patron 'gods many and lords many' (v. 5). Jews distinguished themselves across the Roman empire precisely by reciting the Shema twice daily (often placed inside tiny leather phylacteries, tefillin, recovered from Qumran caves), refusing to blend Yahweh into Caesar's pantheon. For a former student of Gamaliel like Paul—who knew deathless loyalty to the Shema from childhood—placing Jesus inside that confession would have been unthinkable blasphemy unless the risen Lord had truly revealed His divine identity.",
    },
    faithSignificance: {
      headline: "High Christology Was Born in Prayer, Not Political Councils",
      gospelConnection:
        "1 Corinthians 8:6 silences the myth that Jesus' divinity was a late Greek invention. Before a single creed was forged at Nicaea (AD 325), Jewish-background apostles confessed Jesus right inside Deuteronomy 6:4—Creator alongside the Father, through whom the universe came into being and through whom redeemed people live today.",
      whyItMatters:
        "Notice how Paul fuses staggering theology to everyday tenderness: v. 6 does not exist so believers can win internet debates loudly, but to liberate anxious consciences from lifeless idols and anchor humble self-giving love for weaker brothers and sisters (vv. 9–13). Truth without love bloats pride; love grounded in the Shema builds a resilient family.",
      livingApplication:
        "Pause tonight and pray slowly through 1 Corinthians 8:6 as an act of worship—acknowledging the Father from whom and for whom you exist, and Jesus the Lord through whom you live. Then ask Him to show one quiet place where sacrificing a minor personal freedom helps protect someone else's fragile conscience.",
    },
    godCharacterRecap: {
      headline: "Within Israel's One Indivisible Shema Stands One God the Father and One Lord Jesus Christ",
      attributes: ["One-God-Father", "One-Lord-Jesus", "Creator-Through-Whom", "Eternal-Unity"],
      summary:
        "Written barely two decades after Easter, 1 Corinthians 8:6 expands Deuteronomy 6:4 without breaking monotheism—placing Father and Son together on the Creator side of reality.",
    },
    quiz: [
      {
        prompt:
          "How does Paul preserve strict Jewish monotheism while referencing both the Father and Jesus Christ in 1 Corinthians 8:6?",
        options: [
          "He expands Israel's own Shema (Deut 6:4)—mapping 'one God' to the Father and 'one Lord' (YHWH's LXX title) to Jesus inside one shared divine identity",
          "He claims the God of Israel retired after the resurrection and transferred power to a second lesser deity",
          "He borrows the phrase 'gods many and lords many' directly from Corinth's temple inscriptions",
          "He argues that Jesus was merely a righteous human teacher elevated symbolically by Greek converts",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "DEU 6:4; PHP 2:9–11",
        explanation:
          "Rather than introducing polytheism, Paul incorporates Jesus directly inside Deuteronomy 6:4's classic confession—the hallmark of early Christological monotheism.",
      },
      {
        prompt:
          "What historical significance attaches to 1 Corinthians being written around AD 55?",
        options: [
          "It proves the church forgot Deuteronomy 6:4 within twenty years of Pentecost",
          "It shows Roman emperors ordered early churches to worship Jesus alongside Apollo",
          "It confirms that high Christology arose strictly after the fall of Jerusalem in AD 70",
          "It demonstrates that high worship of Jesus as divine Lord and Creator existed within the very first Jewish generation, centuries before Nicaea",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "1CO 8:6",
        explanation:
          "Barely twenty-two years post-resurrection, Paul casually cites a confession placing Jesus squarely inside creation and Israel's sacred creed.",
      },
      {
        prompt:
          "What do the parallel prepositions ex hou ('from whom') and di' hou ('through whom') accomplish inside 1 Corinthians 8:6?",
        options: [
          "They imply Jesus created only spiritual souls while the Father created physical matter",
          "They unite Father and Son across creation and redemption ('all things' / 'we'), setting Jesus firmly on the Creator side of reality",
          "They separate Gentiles under the Father from Jewish believers under the Son",
          "They limit Paul's statement strictly to ceremonial rules for eating market meat",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "JHN 1:3; COL 1:16",
        explanation:
          "Sharing ta panta ('all things') between Father as source (ex hou) and Christ as agent (di' hou) affirms full divine unity echoing John 1:3 and Colossians 1:16.",
      },
    ],
    reflectionPrompt:
      "How does knowing that Jewish believers worshipped Jesus inside the Shema barely twenty years after Easter deepen both your awe in prayer and your humility when serving others with sensitive consciences?",
  },
};
