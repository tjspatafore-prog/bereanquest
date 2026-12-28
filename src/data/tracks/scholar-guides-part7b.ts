import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_7B: Record<string, ScholarStudyGuide> = {
  // 294. JHN 14:16–26
  "sch-w6-jhn-14-parakletos": {
    focalVerse: { bookCode: "JHN", chapter: 14, verse: 16 },
    discoveryHook:
      "English reads another Advocate and hears a mere replacement. Greek chooses allos instead of heteros—another of the exact same kind—promising that the Spirit carries the very essence and warmth of Jesus right inside every believer.",
    grammarPoints: [
      {
        tag: "Lexical Precision (ἄλλον vs. ἕτερον)",
        detail:
          "John writes ἄλλον (allon, from allos, 'another of the same kind') rather than heteros ('another of a different kind'), identifying the Spirit with Jesus Himself, who is the first Paraklētos in 1 John 2:1.",
      },
      {
        tag: "Compound Noun (παράκλητος)",
        detail:
          "Formed from para ('alongside') and kaleō ('to call'), paraklētos names a legal advocate, counselor, or defender called right to one's side—no single English word captures its full range.",
      },
      {
        tag: "Prepositional Shift (παρά → ἐν)",
        detail:
          "In v. 17 the Spirit shifts from dwelling beside you (par' hymin, present tense) to dwelling within you (en hymin, future tense), turning external companionship into permanent indwelling.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "παρακαλέω (parakaleō)",
        meaning: "cognate verb meaning to summon alongside, encourage, comfort, or urge",
      },
      {
        language: "Rabbinic Hebrew / Aramaic",
        term: "פְּרַקְלִיט (pǝraqlîṭ)",
        meaning: "loanword from paraklētos used in law-court settings for an interceding advocate",
      },
      {
        language: "Latin",
        term: "advocatus",
        meaning: "calque of paraklētos (ad + vocare, 'called to one's side'), giving English 'advocate'",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Same Essence, Closer Address: John 14:16–17",
      pairs: [
        {
          leftWord: "ἄλλον",
          leftTranslit: "allon",
          leftRoots: "ἄλλος (allos)",
          leftGloss: "another of the SAME kind",
          rightWord: "ἕτερον",
          rightTranslit: "heteron",
          rightRoots: "ἕτερος (heteros)",
          rightGloss: "another of a DIFFERENT kind",
          relation: "John rejects a substitute and promises Jesus' own presence",
          dir: "ltr",
        },
        {
          leftWord: "παρ᾽ ὑμῖν",
          leftTranslit: "par' hymin",
          leftRoots: "παρά (para)",
          leftGloss: "abiding right BESIDE you",
          rightWord: "ἐν ὑμῖν",
          rightTranslit: "en hymin",
          rightRoots: "ἐν (en)",
          rightGloss: "indwelling straight INSIDE you",
          relation: "presence shifts from next-door to the heart (v. 17)",
          dir: "ltr",
        },
      ],
      takeaway:
        "The Spirit is not a lesser backup plan for Jesus—He is Jesus' own kind of presence moving from beside the disciples to inside them forever.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the adjective signaling that the promised Advocate is another of the exact same kind as Jesus, not a different substitute.",
      targetStrongs: "G243",
      explanation:
        "G243 (ἄλλος, allos) denotes 'another of the same kind,' unlike heteros ('a different sort'). Paired with paraklētos, it ensures the Spirit brings Jesus' own divine presence and heart.",
    },
  },

  // 295. JHN 15:1–8
  "sch-w6-jhn-15-meno": {
    focalVerse: { bookCode: "JHN", chapter: 15, verse: 2 },
    discoveryHook:
      "In just eight verses, the verb menō—meaning remain or make your home—chimes eleven times like a steady heartbeat. In verse 2, Jesus pairs two rhyming Greek verbs, airei and kathairei, showing that the Vinedresser carefully lifts and cleanses rather than hacking blindly.",
    grammarPoints: [
      {
        tag: "Paronomasia (αἴρει / καθαίρει)",
        detail:
          "John links airei (from airō, 'lifts up' or 'removes') with kathairei (from kathairō, 'prunes / cleanses'), a deliberate sound-play connecting discipline to fruitfulness.",
      },
      {
        tag: "Root Echo to v. 3 (καθαροί)",
        detail:
          "Kathairei in v. 2 is an NT hapax verb sharing its root with the adjective katharoi ('already clean') in v. 3, where the spoken word of Jesus has already cleansed the disciples.",
      },
      {
        tag: "Aspect Shift in μένω",
        detail:
          "Jesus commands meinate (aorist imperative, 'make your decisive home') in v. 4, then repeats the present subjunctive menē ('keep on remaining') to describe continuous union with the vine.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "καθαρός / καθαίρω",
        meaning: "clean / to cleanse or prune (giving English 'catharsis')",
      },
      {
        language: "Greek",
        term: "μονή (monē)",
        meaning: "noun from menō meaning 'dwelling place' (John 14:2, 23)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Rhyming Verbs of the Vinedresser: John 15:2–3",
      pairs: [
        {
          leftWord: "αἴρει",
          leftTranslit: "airei (v. 2a)",
          leftRoots: "αἴρω (airō)",
          leftGloss: "lifts up / takes away",
          rightWord: "καθαίρει",
          rightTranslit: "kathairei (v. 2b)",
          rightRoots: "καθαίρω (kathairō)",
          rightGloss: "prunes / cleanses (hapax)",
          relation: "deliberate Greek pun on tending the vine",
          dir: "ltr",
        },
        {
          leftWord: "καθαίρει",
          leftTranslit: "kathairei (v. 2b)",
          leftRoots: "καθαρ- root",
          leftGloss: "the Father's pruning cut",
          rightWord: "καθαροί",
          rightTranslit: "katharoi (v. 3)",
          rightRoots: "καθαρ- root",
          rightGloss: "already clean via My word",
          relation: "same root ties pruning directly to cleansing grace",
          dir: "ltr",
        },
      ],
      takeaway:
        "Judean vinedressers lifted muddy branches into sunlight and trimmed unproductive shoots so sap flowed to fruit—never out of cruelty, always for harvest.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare verb—occurring only here in the entire New Testament—that rhymes with airō and connects pruning to being made clean.",
      targetStrongs: "G2508",
      explanation:
        "G2508 (καθαίρω, kathairō, 'he prunes / cleanses') is a biblical hapax in the NT. It plays directly off airei in the first half of v. 2 and echoes katharoi ('clean') in v. 3.",
    },
  },

  // 296. JHN 16:7–15
  "sch-w7-jhn-16-elegcho": {
    focalVerse: { bookCode: "JHN", chapter: 16, verse: 8 },
    discoveryHook:
      "Jesus drops a startling claim before His disciples: it is actually for their advantage that He leaves. The Spirit steps into the world's courtroom not to scold, but to cross-examine hidden facts into daylight until verdicts flip.",
    grammarPoints: [
      {
        tag: "Impersonal Advantage Verb (συμφέρει)",
        detail:
          "Sympherei (present active indicative, v. 7) literally means 'it brings together for good,' marking the Spirit's global presence as a net gain over Jesus staying in one body.",
      },
      {
        tag: "Forensic Verb (ἐλέγχω)",
        detail:
          "Elegchō (future active indicative elegxei, v. 8) carries courtroom force: to expose evidence, refute error, and bring conviction—aiming to persuade rather than merely badger.",
      },
      {
        tag: "Threefold Hoti Clauses (vv. 9–11)",
        detail:
          "Each courtroom charge—sin, righteousness, and judgment—is unpacked by a parallel hoti ('because') clause: unbelief in Jesus, Christ's vindicated return to the Father, and the ruler's verdict already sealed.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἔλεγχος (elenchos)",
        meaning: "cognate noun meaning 'proof, cross-examination, conviction' (Heb 11:1)",
      },
      {
        language: "Greek",
        term: "ὁδηγέω (hodēgeō)",
        meaning: "v. 13 'will guide'—literally to lead someone along a road (hodos + agō)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Spirit's Three-Count Courtroom Cross-Exam: John 16:8–11",
      rows: [
        {
          badge: "Count 1",
          ref: "v. 9",
          script: "περὶ ἁμαρτίας",
          dir: "ltr",
          text: "Sin — because they refuse to believe in Me",
          barWeight: 33,
        },
        {
          badge: "Count 2",
          ref: "v. 10",
          script: "περὶ δικαιοσύνης",
          dir: "ltr",
          text: "Righteousness — because I go vindicated to the Father",
          barWeight: 66,
        },
        {
          badge: "Count 3",
          ref: "v. 11",
          script: "περὶ κρίσεως",
          dir: "ltr",
          text: "Judgment — because the ruler of this world stands condemned",
          barWeight: 100,
        },
      ],
      takeaway:
        "Notice the verdict on count 3 uses the perfect passive kekritai: the prince of this world is already judged and the sentence stands.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek courtroom term from John 16:7–11 to its legal function.",
      pairs: [
        { left: "συμφέρει (sympherei)", right: "Net gain: better for you that I depart" },
        { left: "ἐλέγχω (elegchō)", right: "Cross-examine evidence cleanly into daylight" },
        { left: "ἁμαρτία (hamartia)", right: "Defined here as refusing to believe in Jesus" },
        { left: "δικαιοσύνη (dikaiosynē)", right: "Vindicated innocence shown by ascending to the Father" },
      ],
      explanation:
        "John 16 turns the world's trial of Jesus upside down: the Advocate puts the world on the witness stand and reveals that heaven's verdict is already entered.",
    },
  },

  // 297. JHN 17:17–23
  "sch-jhn-17-hagiazo": {
    focalVerse: { bookCode: "JHN", chapter: 17, verse: 19 },
    discoveryHook:
      "Hours before Calvary, Jesus uses a priestly verb three times—sanctify, or set apart—even applying it to Himself. He is not cleansing Himself from sin; He is consecrating Himself like a spotless High Priest offering His life so future believers can be united as one.",
    grammarPoints: [
      {
        tag: "Priestly Consecration (ἁγιάζω)",
        detail:
          "Hagiazō echoes LXX Exodus and Leviticus language for setting priests and sacrifices apart to God; in v. 19 Jesus uses the present active ('I set Myself apart') followed by a perfect passive participle ('having been sanctified') for His people.",
      },
      {
        tag: "Purpose Chain (ἵνα Clause)",
        detail:
          "Repeated hina ('so that') clauses cascade from consecration (v. 19) to unity (v. 21) to global recognition (v. 23), tying holiness directly to visible oneness.",
      },
      {
        tag: "Neuter Oneness (ἕν)",
        detail:
          "Jesus prays that believers may be hen (neuter singular, 'one unified reality'), mirroring the shared life of Father and Son rather than flattening distinct persons into uniformity.",
      },
    ],
    cognates: [
      {
        language: "Hebrew (LXX Source)",
        term: "קָדַשׁ (qādaš)",
        meaning: "consecrate, devote for sacred service (rendered by hagiazō in Exod 28–29)",
      },
      {
        language: "Greek",
        term: "ἅγιος (hagios)",
        meaning: "holy, dedicated to God's sole use",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "High-Priestly Prayer Arc: John 17:17–23",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "v. 17",
          text: "Sanctify the disciples in the truth of Your word",
        },
        {
          tier: "B",
          indent: 1,
          ref: "v. 18",
          text: "Sent into the world just as the Father sent the Son",
        },
        {
          tier: "C",
          indent: 2,
          ref: "v. 19",
          text: "For their sake I sanctify Myself in truth",
          isPivot: true,
        },
        {
          tier: "B'",
          indent: 1,
          ref: "vv. 20–21",
          text: "Future believers united so the world may believe You sent Me",
        },
        {
          tier: "A'",
          indent: 0,
          ref: "vv. 22–23",
          text: "Perfected in glory and loved even as the Father loves the Son",
        },
      ],
      takeaway:
        "Christian unity is not engineered by committees; it radiates outward from Jesus consecrating Himself at the cross on our behalf.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the priestly verb repeated twice in John 17:19 showing Jesus consecrating Himself so His disciples are set apart in truth.",
      targetStrongs: "G37",
      explanation:
        "G37 (ἁγιάζω, hagiazō) carries the Old Testament force of consecrating a priest or sacrifice for sacred duty—here Jesus devotes Himself to the cross for His people.",
    },
  },

  // 298. MAT 26:26–29
  "sch-w6-mat-26-touto": {
    focalVerse: { bookCode: "MAT", chapter: 26, verse: 28 },
    discoveryHook:
      "At the Last Supper, Greek ink carries an Aramaic heartbeat. Jesus' words this is My blood and poured out for many fuse Exodus 24's covenant blood, Jeremiah 31's forgiveness, and Isaiah 53's Servant who bears the sins of the vast multitude.",
    grammarPoints: [
      {
        tag: "Aramaic Copula (τοῦτό ἐστιν)",
        detail:
          "Spoken Aramaic lacks a present-tense linking verb 'is' (dēn gūpî, 'this—My body'), matching Passover liturgy ('this is the bread of affliction') where the element vividly signifies covenant reality.",
      },
      {
        tag: "Semitic Inclusive 'Many' (περὶ πολλῶν)",
        detail:
          "Peri pollōn echoes Hebrew lā-rabbîm in Isaiah 53:12; in Semitic idiom 'the many' contrasts with 'the one' Servant—signaling vast throngs, not a tiny exclusive club.",
      },
      {
        tag: "Qualitative Newness (καινόν)",
        detail:
          "In v. 29 Jesus vows not to drink the vine's fruit until He drinks it kainon ('new in quality,' renewed creation wine) rather than neon ('freshly pressed this season').",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "דֵּן גּוּפִי (dēn gūpî)",
        meaning: "likely spoken phrase behind touto estin to sōma mou ('this [is] My body')",
      },
      {
        language: "Hebrew",
        term: "לָרַבִּים (lā-rabbîm)",
        meaning: "'for many' in Isa 53:12—the Suffering Servant's substitutionary scope",
      },
    ],
    witnessCard: {
      verseRef: "Matthew 26:28",
      cruxTitle: "Did Matthew originally write 'new covenant' or simply 'covenant'?",
      columns: [
        {
          witness: "ℵ · B · L · Z · Θ · sa",
          reading: "τὸ αἷμά μου τῆς διαθήκης",
          dir: "ltr",
          translation: "My blood of the covenant",
          note: "Earliest Alexandrian witnesses omit 'new,' echoing Exodus 24:8 verbatim.",
        },
        {
          witness: "A · C · D · W · Majority",
          reading: "τὸ αἷμά μου τῆς καινῆς διαθήκης",
          dir: "ltr",
          translation: "My blood of the new covenant",
          note: "Later witnesses add kainēs ('new'), harmonizing Matthew with Luke 22:20 and 1 Cor 11:25.",
        },
      ],
      verdict:
        "Modern critical editions prefer the shorter reading ('of the covenant') as original to Matthew, since scribes far more often harmonized toward Luke/Paul than deleted 'new.' Either way, Jeremiah 31's new covenant stands right behind 'for the forgiveness of sins.'",
    },
    diagram: {
      kind: "meter",
      title: "Three Old Testament Streams Converging in Matthew 26:28",
      rows: [
        {
          badge: "Exod 24:8",
          script: "αἷμα τῆς διαθήκης",
          dir: "ltr",
          text: "Blood of the covenant sealing Sinai's oath",
          barWeight: 33,
        },
        {
          badge: "Jer 31:34",
          script: "ἄφεσιν ἁμαρτιῶν",
          dir: "ltr",
          text: "Forgiveness of sins anchoring the promised new covenant",
          barWeight: 66,
        },
        {
          badge: "Isa 53:12",
          script: "περὶ πολλῶν",
          dir: "ltr",
          text: "Poured out for the many—the Servant's substitute sacrifice",
          barWeight: 100,
        },
      ],
      takeaway:
        "In one sentence Jesus gathers Torah, Major Prophets, and Servant Songs into the single cup He hands His friends.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Last Supper phrase to its Aramaic or Old Testament anchor.",
      pairs: [
        { left: "τοῦτό ἐστιν (touto estin)", right: "Reflects Aramaic lacking a present-tense 'is'" },
        { left: "διαθήκη (diathēkē)", right: "Echoes Exodus 24:8 covenant-ratifying blood" },
        { left: "περὶ πολλῶν (peri pollōn)", right: "Translates Isaiah 53:12 'for the many'" },
        { left: "ἄφεσις (aphesis)", right: "Release/forgiveness promised in Jeremiah 31:34" },
      ],
      explanation:
        "Every phrase of Matthew 26:28 draws from Israel's deepest covenant texts—turning Passover remembrance into the launch of the new covenant.",
    },
  },

  // 299. MRK 14:32–36
  "sch-w7-mrk-14-abba": {
    focalVerse: { bookCode: "MRK", chapter: 14, verse: 36 },
    discoveryHook:
      "Inside an olive-press garden called Gethsemane, Mark freezes Jesus' own Aramaic cry untranslated inside Greek ink: Abba, followed immediately by ho patēr. It is neither stiff distance nor childish babble, but a grown Son's deeply intimate trust—the very password later handed to every believer.",
    grammarPoints: [
      {
        tag: "Bilingual Appellation (Ἀββᾶ ὁ πατήρ)",
        detail:
          "Mark preserves the Aramaic emphatic state Ἀββᾶ (Abba) and adds the nominative-for-vocative Greek ho patēr ('the Father') for Gentile readers, creating a double cry of filial intimacy.",
      },
      {
        tag: "Intense Agony Verbs (v. 33)",
        detail:
          "Ekthambeisthai ('to be deeply distressed / struck with dread') and adēmonein ('to be overwhelmed with anguish') strip away any stoic mask, proving Christ faced the cup in full human vulnerability.",
      },
      {
        tag: "Aorist Imperative of Urgency",
        detail:
          "Parenenke (aorist active imperative of parapherō, 'take away / carry past Me') expresses an urgent, heartfelt plea before Jesus surrenders His will to the Father's.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "אַבָּא (ʾabbāʾ)",
        meaning: "emphatic form meaning 'the Father'—warm, respectful family address used by children and adults",
      },
      {
        language: "Hebrew",
        term: "גַּת שְׁמָנִים (gaṯ šǝmānîm)",
        meaning: "'oil press'—the etymology behind Greek Gethsēmani (v. 32)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Voices, One Family Password: Abba Across the NT",
      pairs: [
        {
          leftWord: "Ἀββᾶ",
          leftTranslit: "Abba (Aramaic)",
          leftRoots: "אַבָּא",
          leftGloss: "intimate household 'Father'",
          rightWord: "ὁ πατήρ",
          rightTranslit: "ho patēr (Greek)",
          rightRoots: "πατήρ",
          rightGloss: "translated side-by-side for nations",
          relation: "bilingual cry preserved verbatim (Mark 14:36)",
          dir: "ltr",
        },
        {
          leftWord: "Mark 14:36",
          leftTranslit: "Son in agony",
          leftRoots: "Gethsemane",
          leftGloss: "Jesus prays Abba ho patēr",
          rightWord: "Rom 8:15 · Gal 4:6",
          rightTranslit: "Adopted heirs",
          rightRoots: "Spirit of adoption",
          rightGloss: "We cry Abba ho patēr",
          relation: "Christ shares His exclusive address with adopted sons and daughters",
          dir: "ltr",
        },
      ],
      takeaway:
        "Three times in the NT, Greek halts to preserve one Aramaic word—proving the early church never forgot the exact sound of Jesus calling His Father.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the untranslated Aramaic address that Mark preserves alongside its Greek equivalent, later echoed in Romans 8:15 and Galatians 4:6.",
      targetStrongs: "G5",
      explanation:
        "G5 (Ἀββᾶ, Abba) appears only three times in the entire New Testament—here in Gethsemane, then in Romans 8:15 and Galatians 4:6 as the Spirit's cry inside adopted believers.",
    },
  },

  // 300. MRK 15:33–39
  "sch-w6-mrk-15-centurion": {
    focalVerse: { bookCode: "MRK", chapter: 15, verse: 39 },
    discoveryHook:
      "Only twice in Mark's entire Gospel does the verb schizō tear something violently open: the sky at Jesus' baptism and the Temple veil at His death. Right after that second rip, a Roman executioner watches how Jesus breathes out His life and delivers the Gospel's sharpest creed.",
    grammarPoints: [
      {
        tag: "Colwell's Rule (υἱὸς θεοῦ ἦν)",
        detail:
          "Because the predicate noun huios theou ('Son of God') precedes the linking verb ēn ('was') without definite articles, Greek grammar naturally allows the definite force 'the Son of God'—mirroring Mark 1:1.",
      },
      {
        tag: "Active Breath Verb (ἐξέπνευσεν)",
        detail:
          "From ekpneō ('to breathe out / expire'), Mark's rare verb appears only 3 times in the NT (twice here in vv. 37, 39; once in Luke 23:46), drawing the centurion's eye to the extraordinary manner of Jesus' death.",
      },
      {
        tag: "Divine Passive (ἐσχίσθη)",
        detail:
          "The aorist passive eschisthē ('was torn') paired with 'from top to bottom' (ap' anōthen heōs katō) implies divine agency ripping open Herod's massive inner sanctuary curtain.",
      },
    ],
    cognates: [
      {
        language: "Latin Loanword",
        term: "κεντυρίων (kentyriōn)",
        meaning: "borrowed from Latin centurio (commander of ~80–100 soldiers); Mark uses it 3× instead of Greek hekatontarchēs",
      },
      {
        language: "Aramaic (v. 34)",
        term: "אֱלָהִי לְמָה שְׁבַקְתַּנִי",
        meaning: "underlying cry of Ps 22:1 ('Eloi, Eloi, lema sabachthani')",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Mark's Tearing Bookend: schizō at 1:10 and 15:38",
      pairs: [
        {
          leftWord: "σχιζομένους",
          leftTranslit: "schizomenous (1:10)",
          leftRoots: "σχίζω (schizō)",
          leftGloss: "HEAVENS torn open at baptism",
          rightWord: "ἐσχίσθη",
          rightTranslit: "eschisthē (15:38)",
          rightRoots: "σχίζω (schizō)",
          rightGloss: "TEMPLE VEIL torn at the cross",
          relation: "only two uses of schizō in all of Mark",
          dir: "ltr",
        },
        {
          leftWord: "σὺ εἶ ὁ υἱός",
          leftTranslit: "Mark 1:11",
          leftRoots: "Father's voice",
          leftGloss: "'You are My beloved Son'",
          rightWord: "υἱὸς θεοῦ ἦν",
          rightTranslit: "Mark 15:39",
          rightRoots: "Pagan soldier",
          rightGloss: "'Truly this man was God's Son'",
          relation: "heaven's voice at the Jordan becomes a Gentile's confession at Golgotha",
          dir: "ltr",
        },
      ],
      takeaway:
        "Mark brackets Jesus' entire public ministry with a ripping verb and a Son-of-God declaration—opening heaven first, then tearing down the barrier inside the Temple.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare verb describing how Jesus 'breathed His last'—the very sight that moved the centurion to confess Him as God's Son.",
      targetStrongs: "G1606",
      explanation:
        "G1606 (ἐκπνέω, ekpneō) appears only three times in the NT. It was not an earthquake that won the centurion in Mark's account—it was witnessing how Jesus surrendered His final breath.",
    },
  },

  // 301. LUK 22:19–20
  "sch-w6-luk-22-anamnesis": {
    focalVerse: { bookCode: "LUK", chapter: 22, verse: 20 },
    discoveryHook:
      "Modern readers hear remembrance and think of faint nostalgia. In the Greek Old Testament, anamnēsis translates Hebrew zikkārôn—active covenant memory that pulls a past rescue straight into the present room, sealed by Jeremiah's new covenant in Jesus' blood.",
    grammarPoints: [
      {
        tag: "Covenant Memory (ἀνάμνησις)",
        detail:
          "Used in LXX Exodus 12:14 and Numbers 10:10 for zikkārôn, anamnēsis describes liturgical commemoration that makes a saving covenant act live and operative for the current generation.",
      },
      {
        tag: "Present Passive Participle (ἐκχυννόμενον)",
        detail:
          "Literally 'being poured out right now,' the present participle treats Jesus' sacrifice on the coming afternoon as already underway at the Passover table.",
      },
      {
        tag: "Double Substitution (ὑπὲρ ὑμῶν)",
        detail:
          "Luke stamps hyper hymōn ('on your behalf') on both bread (v. 19) and cup (v. 20), underlining personal substitutionary care for His disciples.",
      },
    ],
    cognates: [
      {
        language: "Hebrew (LXX Source)",
        term: "זִכָּרוֹן (zikkārôn)",
        meaning: "active memorial bringing covenant deeds into present focus (Exod 12:14)",
      },
      {
        language: "Hebrew (Jer 31:31)",
        term: "בְּרִית חֲדָשָׁה (bǝrîṯ ḥădāšāh)",
        meaning: "new covenant—rendered verbatim in Greek as kainē diathēkē",
      },
    ],
    witnessCard: {
      verseRef: "Luke 22:19b–20",
      cruxTitle: "Why do Codex Bezae and some Old Latin copies omit vv. 19b–20?",
      columns: [
        {
          witness: "P75 · ℵ · A · B · C · W",
          reading: "τὸ ὑπὲρ ὑμῶν διδόμενον… τοῦτο τὸ ποτήριον ἡ καινὴ διαθήκη",
          dir: "ltr",
          translation: "given for you… this cup is the new covenant…",
          note: "Longer text supported by virtually all Greek MSS, early papyrus P75, and 1 Cor 11:23–25.",
        },
        {
          witness: "D (Bezae) · Old Latin (a, d, ff2)",
          reading: "τοῦτό ἐστιν τὸ σῶμά μου",
          dir: "ltr",
          translation: "This is My body [stops before v. 19b–20]",
          note: "Shorter 'Western non-interpolation' leaves only the first cup (v. 17) and omits the second.",
        },
      ],
      verdict:
        "Virtually all modern translations retain vv. 19b–20 because P75 (early 3rd c.), ℵ, and B overwhelmingly support it—and omitting it likely arose from scribes troubled by Luke mentioning two cups or echoing the ancient disciplina arcani.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek or Hebrew term from Luke 22:19–20 to its covenant meaning.",
      pairs: [
        { left: "ἀνάμνησις (anamnēsis)", right: "Active covenant memory making rescue present" },
        { left: "זִכָּרוֹן (zikkārôn)", right: "Hebrew Passover root behind 'remembrance'" },
        { left: "καινὴ διαθήκη", right: "Jeremiah 31:31 'new covenant' phrase" },
        { left: "ὑπὲρ ὑμῶν (hyper hymōn)", right: "Emphatic 'for you' stamped on bread and cup" },
      ],
      explanation:
        "Luke weaves Exodus Passover memory with Jeremiah's new-covenant promise—turning the supper into both an anchor to the cross and a personal pledge of grace.",
    },
  },

  // 302. LUK 23:34
  "sch-w7-luk-23-forgive": {
    focalVerse: { bookCode: "LUK", chapter: 23, verse: 34 },
    discoveryHook:
      "Some of the earliest surviving manuscripts omit Jesus' prayer for His executioners—making Luke 23:34 one of the New Testament's most honest textual puzzles. Yet the prayer's imperfect tense, Lukan fingerprint, and direct echo in Stephen's dying cry show why the church never stopped treasuring it.",
    grammarPoints: [
      {
        tag: "Imperfect Active Tense (ἔλεγεν)",
        detail:
          "Greek manuscripts with the saying use the imperfect elegen ('He kept on saying'), portraying repeated mercy spoken through the agony rather than a single clipped sentence.",
      },
      {
        tag: "Aorist Imperative (ἄφες)",
        detail:
          "Aphes (from aphiēmi, 'release / cancel a debt') is an urgent plea asking the Father to release the guilty from judgment.",
      },
      {
        tag: "Canonical Twin (Acts 7:60)",
        detail:
          "Luke records Stephen echoing this exact prayer in Acts 7:60 ('do not hold this sin against them'), matching the Lukan theme of ignorant wrongdoing (cf. Acts 3:17; 17:30).",
      },
    ],
    witnessCard: {
      verseRef: "Luke 23:34a",
      cruxTitle: "Was 'Father, forgive them…' original to Luke's Gospel?",
      columns: [
        {
          witness: "P75 · B · D* · W · Θ · sy^s",
          reading: "[Sentence omitted]",
          dir: "ltr",
          translation: "Goes directly to dividing His garments",
          note: "Weighty early Alexandrian and Western witnesses lack the prayer; possibly dropped post-AD 70 or by anti-Jewish reaction.",
        },
        {
          witness: "ℵ* · ℵ² · A · C · L · Irenaeus",
          reading: "Πάτερ, ἄφες αὐτοῖς, οὐ γὰρ οἴδασιν τί ποιοῦσιν",
          dir: "ltr",
          translation: "Father, forgive them, for they do not know what they are doing",
          note: "Included by Sinaiticus's original hand (marked out by a corrector, then restored), A, C, and Irenaeus (~AD 180) as well as Tatian.",
        },
      ],
      verdict:
        "External evidence is sharply split, so editors often place v. 34a in double brackets. Yet its unmistakable Lukan vocabulary (ignorance motive), Isaiah 53:12 echo, and direct parallel with Stephen's death in Acts 7:60 powerfully explain why it belongs in the authentic Jesus tradition—and why early scribes may have hesitantly skipped it after Jerusalem fell in AD 70.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the aorist imperative verb meaning 'release, cancel the debt, or forgive' at the heart of Jesus' prayer from the cross.",
      targetStrongs: "G863",
      explanation:
        "G863 (ἀφίημι, aphiēmi; imperative ἄφες, aphes) literally means to let go or cancel a debt. Jesus speaks it over the very people carrying out His execution.",
    },
  },

  // 303. JHN 18:4–6
  "sch-w7-jhn-18-cohort": {
    focalVerse: { bookCode: "JHN", chapter: 18, verse: 6 },
    discoveryHook:
      "Hundreds of armed troops march into a dark garden with torches and swords to arrest one unarmed carpenter. Yet Jesus steps forward first, utters two quiet Greek syllables—egō eimi, I AM—and an entire squad staggers backward onto the dirt.",
    grammarPoints: [
      {
        tag: "Absolute Divine Echo (ἐγώ εἰμι)",
        detail:
          "Egō eimi (literally 'I—I am') carries the unmistakable ring of Exodus 3:14 and Isaiah's divine self-disclosures in the LXX, explaining why mere words send soldiers reeling.",
      },
      {
        tag: "Military Loanword (σπεῖρα)",
        detail:
          "Speira (v. 3) renders Latin cohors—a Roman unit of up to 600 soldiers (or an auxiliary detachment of around 200 stationed in the Antonia Fortress).",
      },
      {
        tag: "Stagger & Fall (v. 6)",
        detail:
          "Apēlthon eis ta opisō ('they went backward') and epesan chamai ('fell to the ground,' rare adverb chamai occurring only twice in the NT) mirror Psalm 27:2 where enemies stumble and fall.",
      },
    ],
    cognates: [
      {
        language: "Latin",
        term: "cohors",
        meaning: "Roman military cohort equivalent to Greek speira (v. 3)",
      },
      {
        language: "LXX Greek (Exod 3:14; Isa 43:10)",
        term: "ἐγώ εἰμι (egō eimi)",
        meaning: "Yahweh's self-identifying covenant declaration",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Who Actually Runs the Arrest? John 18:4–8",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "v. 4",
          text: "Jesus steps forward knowing all: 'Whom are you seeking?'",
        },
        {
          tier: "B",
          indent: 1,
          ref: "v. 5",
          text: "Soldiers answer: 'Jesus of Nazareth' — Jesus replies: 'I AM'",
        },
        {
          tier: "C",
          indent: 2,
          ref: "v. 6",
          text: "At 'I AM' the armed squad retreats and falls to the ground",
          isPivot: true,
        },
        {
          tier: "B'",
          indent: 1,
          ref: "v. 7–8a",
          text: "Jesus asks a second time: 'I told you that I AM'",
        },
        {
          tier: "A'",
          indent: 0,
          ref: "v. 8b",
          text: "Jesus secures His disciples' freedom: 'Let these men go'",
        },
      ],
      takeaway:
        "Nobody captures Jesus against His will; the flash of divine glory proves He walks toward the cross voluntarily to protect His own.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from John 18:3–6 to its historical or theological weight.",
      pairs: [
        { left: "σπεῖρα (speira)", right: "Roman cohort stationed at Antonia Fortress" },
        { left: "ἐγώ εἰμι (egō eimi)", right: "Divine self-disclosure echoing Exodus 3:14" },
        { left: "χαμαί (chamai)", right: "Rare adverb meaning flat on the ground" },
        { left: "εἰς τὰ ὀπίσω", right: "Driven backward in retreat (cf. Ps 27:2)" },
      ],
      explanation:
        "John 18 paints Jesus as the sovereign Commander of His own arrest, disarming a Roman cohort with two syllables before protecting His disciples.",
    },
  },

  // 304. JHN 19:28–30
  "sch-john-19-tetelestai": {
    focalVerse: { bookCode: "JHN", chapter: 19, verse: 30 },
    discoveryHook:
      "On Calvary, Jesus does not gasp a weak sigh of defeat; He announces a single triumphant Greek verb: tetelestai. First-century Egyptian papyrus receipts stamped the very same word across cleared invoices—paid in full, with nothing remaining owed.",
    grammarPoints: [
      {
        tag: "Perfect Passive Indicative (τετέλεσται)",
        detail:
          "From teleō ('to bring to its goal / finish / pay'), the perfect tense fuses a completed past act with permanent present results: accomplished once, standing finished forever.",
      },
      {
        tag: "Completion Cluster (vv. 28–30)",
        detail:
          "John hits the same tel- root three times in three verses: tetelestai ('all was now completed,' v. 28), teleiōthē ('might be fulfilled,' v. 28), and the shouted tetelestai ('it is finished,' v. 30).",
      },
      {
        tag: "Hyssop Passover Link (v. 29)",
        detail:
          "Lifting the sour-wine sponge on hyssōpō ('a hyssop stalk') intentionally echoes Exodus 12:22, where hyssop brushed Passover lamb blood onto Israel's doorposts.",
      },
    ],
    cognates: [
      {
        language: "Koine Documentary Papyri",
        term: "τετέλεσται (tetelestai)",
        meaning: "business and tax-receipt stamp meaning 'paid in full / debt settled'",
      },
      {
        language: "Greek",
        term: "τέλος (telos)",
        meaning: "goal, completion, purpose (root of teleō and English 'teleology')",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Three Beats of Completion: the tel- Root in John 19:28–30",
      rows: [
        {
          badge: "Beat 1",
          ref: "v. 28a",
          script: "πάντα τετέλεσται",
          dir: "ltr",
          text: "Jesus knows all things are already brought to completion",
          barWeight: 33,
        },
        {
          badge: "Beat 2",
          ref: "v. 28b",
          script: "τελειωθῇ ἡ γραφή",
          dir: "ltr",
          text: "He speaks 'I thirst' so Scripture reaches its appointed goal",
          barWeight: 66,
        },
        {
          badge: "Beat 3",
          ref: "v. 30",
          script: "Τετέλεσται!",
          dir: "ltr",
          text: "Single-word triumph: the debt of redemption stands paid in full",
          barWeight: 100,
        },
      ],
      takeaway:
        "Tetelestai is not a death rattle—it is the triumphant stamp of a finished mission echoed across the centuries.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the verb representing the triumph shout that first-century merchants stamped across paid-off tax receipts.",
      targetStrongs: "G5055",
      explanation:
        "G5055 (τελέω, teleō; shouted in John 19:30 as the perfect passive τετέλεσται, tetelestai) declares a mission accomplished and a debt permanently cleared.",
    },
  },

  // 305. JHN 19:28–37
  "sch-w6-jhn-19-paredoken": {
    focalVerse: { bookCode: "JHN", chapter: 19, verse: 34 },
    discoveryHook:
      "Every detail at John's cross moves under Jesus' sovereign command. He actively hands over His spirit—echoing both voluntary death and the coming gift of the Spirit—then a soldier's spear pierces His side, releasing blood and water like Ezekiel's living temple stream.",
    grammarPoints: [
      {
        tag: "Double-Meaning Verb (παρέδωκεν)",
        detail:
          "Unlike normal idioms for dying, v. 30 says paredōken to pneuma ('He handed over the spirit')—echoing John 10:18 where Jesus lays down His life voluntarily, while hinting at the Spirit soon to be given.",
      },
      {
        tag: "Dual Hapax in v. 34",
        detail:
          "Both enyxen ('pierced,' from nyssō) and lonchē ('spear') are NT hapax legomena, underscoring eyewitness precision at the exact moment the soldier verified Jesus' death.",
      },
      {
        tag: "Scriptural Fulfillment Bookend",
        detail:
          "Unbroken bones (v. 36) cite Exodus 12:46 / Psalm 34:20 for the true Passover Lamb, while the pierced side (v. 37) cites Zechariah 12:10, substituting opsontai ('they will look') via Hebrew.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Sovereign Cross & Living Temple: John 19:30, 34",
      pairs: [
        {
          leftWord: "παρέδωκεν",
          leftTranslit: "paredōken (v. 30)",
          leftRoots: "παραδίδωμι",
          leftGloss: "deliberately handed over",
          rightWord: "τὸ πνεῦμα",
          rightTranslit: "to pneuma (v. 30)",
          rightRoots: "πνεῦμα",
          rightGloss: "His human spirit / the Spirit",
          relation: "deliberate double layer: willing death + preview of Pentecost",
          dir: "ltr",
        },
        {
          leftWord: "αἷμα",
          leftTranslit: "haima (v. 34)",
          leftRoots: "Passover Lamb",
          leftGloss: "blood of covenant atonement",
          rightWord: "ὕδωρ",
          rightTranslit: "hydōr (v. 34)",
          rightRoots: "Ezek 47 / Zech 13",
          rightGloss: "cleansing water from the true Temple",
          relation: "paired emblems echoed again in 1 John 5:6",
          dir: "ltr",
        },
      ],
      takeaway:
        "Even after death, no bone breaks and the pierced side pours out both atonement and cleansing—declaring Jesus the true Passover Lamb and Temple.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax verb in John 19:34 describing the soldier piercing Jesus' side so blood and water flowed out.",
      targetStrongs: "G3572",
      explanation:
        "G3572 (νύσσω, nyssō; aorist ἔνυξεν, enyxen) appears only here in the entire New Testament, paired with the hapax noun lonchē ('spear')—a stark eyewitness detail fulfilling Zechariah 12:10.",
    },
  },

  // 306. MAT 28:18–20
  "sch-mat-28-matheteuo": {
    focalVerse: { bookCode: "MAT", chapter: 28, verse: 19 },
    discoveryHook:
      "English reads go, make disciples, baptize, and teach as four equal commands. Original Greek syntax reveals a single blazing imperative—mathēteusate, make disciples—cradled by three supporting participles and framed by the word all four times over.",
    grammarPoints: [
      {
        tag: "One Main Imperative (μαθητεύσατε)",
        detail:
          "Mathēteusate (aorist active imperative of mathēteuō) is the lone finite command in vv. 19–20; poreuthentes ('having gone / as you go'), baptizontes ('baptizing'), and didaskontes ('teaching') are adverbial participles unfolding how disciples are made.",
      },
      {
        tag: "Singular Trinitarian Name (τὸ ὄνομα)",
        detail:
          "Jesus commands baptism into the singular onoma ('the Name') followed by three distinct persons—Father, Son, and Holy Spirit—each introduced by its own definite article (tou… tou… tou…).",
      },
      {
        tag: "Fourfold 'All' Sandwich (πᾶς)",
        detail:
          "Matthew brackets the commission with pas four times: all authority (v. 18), all nations (v. 19), all I commanded (v. 20a), and all the days (v. 20b, 'literally every single day').",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "μαθητής (mathētēs)",
        meaning: "cognate noun meaning 'learner, apprentice' (giving English 'mathematics' via learning)",
      },
      {
        language: "Aramaic (Dan 7:14)",
        term: "שָׁלְטָן (šālṭān)",
        meaning: "universal dominion given to the Son of Man—echoed in v. 18's 'all authority'",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Architecture of the Great Commission: Matthew 28:19–20",
      rows: [
        {
          badge: "MAIN CMD",
          ref: "v. 19",
          script: "μαθητεύσατε",
          dir: "ltr",
          text: "Sole Imperative: make disciples of ALL nations",
          barWeight: 100,
        },
        {
          badge: "Participle 1",
          ref: "v. 19",
          script: "πορευθέντες",
          dir: "ltr",
          text: "Going (aorist participle launching outward mission)",
          barWeight: 55,
        },
        {
          badge: "Participle 2",
          ref: "v. 19",
          script: "βαπτίζοντες",
          dir: "ltr",
          text: "Baptizing into the singular Name of Father, Son, and Spirit",
          barWeight: 55,
        },
        {
          badge: "Participle 3",
          ref: "v. 20",
          script: "διδάσκοντες",
          dir: "ltr",
          text: "Teaching them to keep ALL that I commanded you",
          barWeight: 55,
        },
      ],
      takeaway:
        "Travel is the launchpad, baptism is the doorway, and teaching is the lifelong rhythm—all serving one centerpiece command: make disciples.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the lone main imperative verb in Matthew 28:19 around which all three supporting participles orbit.",
      targetStrongs: "G3100",
      explanation:
        "G3100 (μαθητεύω, mathēteuō; command μαθητεύσατε, mathēteusate) is the single finite imperative of the Great Commission—framing Christianity as lifelong apprenticeship to Jesus.",
    },
  },

  // 307. LUK 24:25–32
  "sch-luk-24-diermeneuo": {
    focalVerse: { bookCode: "LUK", chapter: 24, verse: 27 },
    discoveryHook:
      "On a seven-mile walk to Emmaus, the risen Jesus holds back His identity until He finishes the greatest Bible study ever taught. Luke borrows the verb diermēneuō—the ancestor of English hermeneutics—and links the opening of Scripture directly to the opening of the disciples' eyes.",
    grammarPoints: [
      {
        tag: "Hermeneutics Root (διερμηνεύω)",
        detail:
          "Diermēneuō (from dia 'thoroughly' + hermēneuō 'interpret/translate') means to lay out clearly across the whole canon, from Moses through all the Prophets.",
      },
      {
        tag: "Matching Opening Verb (διανοίγω)",
        detail:
          "Luke uses dianoigō ('to open wide') for both their eyes (v. 31) and the Scriptures (v. 32, imperfect diēnoigen 'kept on opening'), showing Christ unlocks text and heart together.",
      },
      {
        tag: "Burning Hearts Participle (καιομένη)",
        detail:
          "In v. 32 kaiomenē (present passive participle of kaiō, 'being set ablaze') pictures steady spiritual fire sparked not by spectacle but by Christ-centered exegesis.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἑρμηνεύω (hermēneuō)",
        meaning: "to interpret or translate—giving English 'hermeneutics'",
      },
      {
        language: "Greek",
        term: "στάδιον (stadion)",
        meaning: "60 stadia (v. 13) ≈ 7 miles, roughly a two-hour walking seminar",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Opened Eyes & Opened Scrolls: Luke 24:27–32",
      pairs: [
        {
          leftWord: "διηρμήνευσεν",
          leftTranslit: "diērmēneusen (v. 27)",
          leftRoots: "διά + ἑρμηνεύω",
          leftGloss: "explained thoroughly across OT",
          rightWord: "διήνοιγεν",
          rightTranslit: "diēnoigen (v. 32)",
          rightRoots: "διά + ἀνοίγω",
          rightGloss: "kept opening the Scriptures",
          relation: "twin dia- ('through and through') verbs driving the walk",
          dir: "ltr",
        },
        {
          leftWord: "διηνοίχθησαν",
          leftTranslit: "diēnoichthēsan (v. 31)",
          leftRoots: "eyes opened",
          leftGloss: "disciples' eyes unlocked at table",
          rightWord: "καιομένη",
          rightTranslit: "kaiomenē (v. 32)",
          rightRoots: "heart burning",
          rightGloss: "hearts ablaze on the road",
          relation: "clear Scripture study ignites personal recognition and warmth",
          dir: "ltr",
        },
      ],
      takeaway:
        "Jesus refuses to shortcut Scripture with bare miracles—He shows how Moses and the Prophets already pointed straight to His suffering and glory.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the compound Greek verb—ancestor of our word 'hermeneutics'—describing how Jesus explained all the Scriptures concerning Himself.",
      targetStrongs: "G1329",
      explanation:
        "G1329 (διερμηνεύω, diermēneuō) means to interpret or translate thoroughly. Appearing only 6 times in the NT, it captures Jesus teaching the disciples how to read the entire Old Testament.",
    },
  },

  // 308. LUK 24:44–49
  "sch-w7-luk-24-canon": {
    focalVerse: { bookCode: "LUK", chapter: 24, verse: 44 },
    discoveryHook:
      "In one sentence, the risen Jesus gives us one of history's earliest explicit witnesses to the three-part Hebrew Bible. Law, Prophets, and Psalms—standing at the head of the Writings—all converge on His cross before He commands the disciples to wait until clothed with power.",
    grammarPoints: [
      {
        tag: "Tripartite Canon Formula (v. 44)",
        detail:
          "Nomos Mōuseōs ('Law'), prophētai ('Prophets'), and psalmoi ('Psalms,' representing the Kǝṯûḇîm / Writings) mirror the three-fold Jewish TaNaKh arrangement attested in Ben Sira's prologue (~130 BC) and Josephus.",
      },
      {
        tag: "Divine Necessity (δεῖ πληρωθῆναι)",
        detail:
          "The impersonal verb dei ('it is divinely necessary') with the aorist passive infinitive plērōthēnai ('to be fulfilled') stamps God's sovereign plan onto every scriptural promise.",
      },
      {
        tag: "Clothing Metaphor (ἐνδύσησθε)",
        detail:
          "In v. 49 endysēsthe (aorist middle subjunctive of endyō, 'to put on like a garment') pictures Pentecost power as heavenly armor slipped onto ordinary fishermen.",
      },
    ],
    cognates: [
      {
        language: "Hebrew Acronym",
        term: "תַּנַ״ךְ (TaNaKh)",
        meaning: "Torah (Law) + Nǝḇîʾîm (Prophets) + Kǝṯûḇîm (Writings, headed by Psalms)",
      },
      {
        language: "Greek",
        term: "ἐνδύω (endyō)",
        meaning: "to dress or clothe oneself (used of armor in Eph 6:11 and Spirit power here)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Jesus' Three-Part Old Testament Canon: Luke 24:44",
      rows: [
        {
          badge: "Torah",
          script: "νόμος Μωϋσέως",
          dir: "ltr",
          text: "Law of Moses — Genesis through Deuteronomy",
          barWeight: 60,
        },
        {
          badge: "Nǝḇîʾîm",
          script: "προφῆται",
          dir: "ltr",
          text: "Prophets — Former & Latter prophetic scrolls",
          barWeight: 80,
        },
        {
          badge: "Kǝṯûḇîm",
          script: "ψαλμοί",
          dir: "ltr",
          text: "Psalms — largest book representing the Writings",
          barWeight: 100,
        },
      ],
      takeaway:
        "Christ Himself endorses all three divisions of the Hebrew canon and places Himself at the fulfilling center before sending witnesses out from Jerusalem.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek phrase from Luke 24:44–49 to its canonical or Pentecost role.",
      pairs: [
        { left: "νόμος Μωϋσέως", right: "Torah — first division of the Hebrew canon" },
        { left: "προφῆται (prophētai)", right: "Nǝḇîʾîm — second canonical division" },
        { left: "ψαλμοί (psalmoi)", right: "Head scroll representing the Writings" },
        { left: "ἐνδύσησθε (endysēsthe)", right: "Be clothed in power like armor (v. 49)" },
      ],
      explanation:
        "Luke closes his Gospel where Acts begins: every section of Israel's Scripture points to the risen Christ, and the Spirit outfits His witnesses to carry that news to the nations.",
    },
  },

  // 309. JHN 20:24–31
  "sch-w6-jhn-20-thomas": {
    focalVerse: { bookCode: "JHN", chapter: 20, verse: 28 },
    discoveryHook:
      "Thomas does not gasp a careless exclamation—a devout Jew would never misuse God's title that way. Using two definite articles and personal possessives, he addresses the scarred Jesus with the exact royal title of Psalm 35:23 and reclaims Caesar Domitian's arrogant slogan for Christ alone.",
    grammarPoints: [
      {
        tag: "Double Definite Articles (ὁ … ὁ)",
        detail:
          "Ho kyrios mou kai ho theos mou literally reads 'the Lord of me and the God of me,' using nominatives with definite articles as emphatic vocatives directed squarely at Jesus (autō, 'to Him').",
      },
      {
        tag: "Anti-Imperial Polemic",
        detail:
          "Emperor Domitian (AD 81–96) insisted on being addressed Dominus et Deus noster ('our Lord and God'); John puts the Greek twin exclusively on the lips of a disciple facing Christ's scars.",
      },
      {
        tag: "Purpose Verb Variant (v. 31)",
        detail:
          "Pisteu[s]ēte balances two textual readings—present subjunctive ('keep on believing') and aorist subjunctive ('come to believe')—calling both seekers and saints into life in His name.",
      },
    ],
    witnessCard: {
      verseRef: "John 20:28 vs. Psalm 35:23 (34:23 LXX)",
      cruxTitle: "How does Thomas's confession echo Israel's own Scripture?",
      columns: [
        {
          witness: "John 20:28 (Greek)",
          reading: "ὁ κύριός μου καὶ ὁ θεός μου",
          dir: "ltr",
          translation: "My Lord and my God!",
          note: "Double articles + possessives spoken directly to the risen Jesus, who accepts the worship.",
        },
        {
          witness: "Ps 34:23 LXX (Greek)",
          reading: "ὁ θεός μου καὶ ὁ κύριός μου",
          dir: "ltr",
          translation: "my God and my Lord",
          note: "Exact same pair of definite articular nouns, with 'Lord' and 'God' in reversed order.",
        },
        {
          witness: "Ps 35:23 MT (Hebrew)",
          reading: "אֱלֹהַי וַאדֹנָי",
          dir: "rtl",
          translation: "my God and my Lord",
          note: "Addressed solely to Yahweh—proof that Thomas invokes Israel's one true God.",
        },
      ],
      verdict:
        "Unlike angels (Rev 22:9) or apostles (Acts 14:14–15), Jesus never corrects Thomas—instead He pronounces a blessing on everyone who believes the same confession without seeing.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase from John 20:28's confession to its background.",
      pairs: [
        { left: "ὁ κύριός μου", right: "Definite vocative 'the Lord of me' (cf. YHWH in LXX)" },
        { left: "ὁ θεός μου", right: "Direct attribution of deity accepted by Jesus" },
        { left: "Dominus et Deus", right: "Emperor Domitian's arrogant Roman court title" },
      ],
      explanation:
        "Thomas's confession unites high Jewish monotheism (Psalm 35:23) with bold resistance to Roman emperor worship— crowning Jesus as the risen Lord and God.",
    },
  },

  // 310. JHN 21:15–17
  "sch-jhn-21-agapao": {
    focalVerse: { bookCode: "JHN", chapter: 21, verse: 17 },
    discoveryHook:
      "Sermons often draw a rigid wall between agapaō as noble divine love and phileō as weak friendship. Careful reading of John's own Gospel stops that over-press: John uses phileō for the Father's love for the Son and rotates four pairs of synonyms in this single breakfast conversation.",
    grammarPoints: [
      {
        tag: "Author's Own Usage Check",
        detail:
          "Before splitting synonyms, check the same author: John 5:20 says the Father loves (philei) the Son, and John 11:3 uses phileō for Jesus' love for Lazarus, proving phileō is never a cheap or inferior verb.",
      },
      {
        tag: "Four Parallel Synonym Pairs",
        detail:
          "Verses 15–17 alternate agapaō/phileō ('love'), boskō/poimainō ('feed/tend'), arnia/probata ('lambs/sheep'), and oida/ginōskō ('know')—signature Johannine stylistic variation.",
      },
      {
        tag: "Triple Restoration",
        detail:
          "Three questions beside a charcoal fire (anthrakia, only here and John 18:18) deliberately undo Peter's three denials, grieving him on the third time to heal his boast fully.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Four Rotating Synonym Pairs in John 21:15–17",
      pairs: [
        {
          leftWord: "ἀγαπᾷς",
          leftTranslit: "agapas (vv. 15–16)",
          leftRoots: "ἀγαπάω",
          leftGloss: "love",
          rightWord: "φιλεῖς",
          rightTranslit: "phileis (vv. 15–17)",
          rightRoots: "φιλέω",
          rightGloss: "love warmly (cf. John 5:20)",
          relation: "stylistic pair — avoid rigid theological split",
          dir: "ltr",
        },
        {
          leftWord: "οἶδας",
          leftTranslit: "oidas (vv. 15–17)",
          leftRoots: "οἶδα",
          leftGloss: "know",
          rightWord: "γινώσκεις",
          rightTranslit: "ginōskeis (v. 17)",
          rightRoots: "γινώσκω",
          rightGloss: "know personally",
          relation: "both paired in Peter's final appeal",
          dir: "ltr",
        },
        {
          leftWord: "βόσκε",
          leftTranslit: "boske (vv. 15, 17)",
          leftRoots: "βόσκω",
          leftGloss: "feed / graze",
          rightWord: "ποίμαινε",
          rightTranslit: "poimaine (v. 16)",
          rightRoots: "ποιμαίνω",
          rightGloss: "shepherd / tend",
          relation: "pastoral duties alternating across the three charges",
          dir: "ltr",
        },
        {
          leftWord: "ἀρνία",
          leftTranslit: "arnia (v. 15)",
          leftRoots: "ἀρνίον",
          leftGloss: "lambs",
          rightWord: "πρόβατα",
          rightTranslit: "probata (vv. 16–17)",
          rightRoots: "πρόβατον",
          rightGloss: "sheep",
          relation: "interlocking terms for Christ's whole flock",
          dir: "ltr",
        },
      ],
      takeaway:
        "Honest exegesis checks an author's own usage first—the drama of John 21 is not two tiers of love, it is Jesus restoring Peter three times for three denials.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each rotating Greek synonym pair in John 21:15–17 to its shared domain.",
      pairs: [
        { left: "ἀγαπάω / φιλέω", right: "Love — both used of the Father's love in John" },
        { left: "οἶδα / γινώσκω", right: "Knowing — Peter appeals to Christ's insight" },
        { left: "βόσκω / ποιμαίνω", right: "Feeding and shepherding Christ's flock" },
        { left: "ἀρνία / πρόβατα", right: "Lambs and sheep entrusted to Peter" },
      ],
      explanation:
        "Spotting all four synonym pairs protects readers from exaggerating agapaō vs. phileō and keeps the spotlight on grace healing Peter beside a charcoal fire.",
    },
  },

  // 311. ACT 1:7–8
  "sch-act-1-martyres": {
    focalVerse: { bookCode: "ACT", chapter: 1, verse: 8 },
    discoveryHook:
      "English hears martyr and immediately pictures someone dying at a stake. In first-century Greek, martys simply meant a courtroom eyewitness testifying honestly to what they saw—long before persecution fused truth-telling with bloodshed.",
    grammarPoints: [
      {
        tag: "Forensic Meaning (μάρτυς)",
        detail:
          "Martyres (predicate nominative plural, 'witnesses') belongs to the courtroom, echoing Isaiah 43:10 LXX where Israel stands as God's appointed witnesses before the nations.",
      },
      {
        tag: "Promise, Not Imperative (ἔσεσθε)",
        detail:
          "Jesus does not snap 'Try hard to witness!'—He uses the future indicative esesthe ('you will be My witnesses'), flowing directly from Spirit power (dynamis) arriving upon them.",
      },
      {
        tag: "Chronos vs. Kairos (v. 7)",
        detail:
          "In v. 7 chronous ('clock/calendar durations') pairs with kairous ('appointed decisive seasons') under the Father's own authority (exousia)—freeing disciples from date-setting.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "μάρτυς → Eng. 'martyr'",
        meaning: "shifted meaning over centuries from 'eyewitness' to 'one who dies for testifying'",
      },
      {
        language: "Greek",
        term: "δύναμις → Eng. 'dynamic'",
        meaning: "enabling power given specifically for witness, not status or spectacle",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Before 'Martyr' Meant Death: Acts 1:8",
      pairs: [
        {
          leftWord: "μάρτυς (1st c.)",
          leftTranslit: "martys",
          leftRoots: "courtroom noun",
          leftGloss: "honest eyewitness testifying to facts",
          rightWord: "martyr (later)",
          rightTranslit: "semantic shift",
          rightRoots: "persecution era",
          rightGloss: "witness sealed with one's life",
          relation: "meaning shifted only as eyewitnesses refused to stay silent",
          dir: "ltr",
        },
        {
          leftWord: "δύναμις",
          leftTranslit: "dynamis",
          leftRoots: "Spirit's gift",
          leftGloss: "power received from on high",
          rightWord: "ἔσεσθε μάρτυρες",
          rightTranslit: "esesthe martyres",
          rightRoots: "future indicative",
          rightGloss: "you WILL be My witnesses",
          relation: "power is supplied before testimony is expected",
          dir: "ltr",
        },
      ],
      takeaway:
        "Spirit power in Acts is not fuel for self-promotion—it equips ordinary eyewitnesses to tell truthfully what they have seen and heard.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the courtroom noun that later gave English the word 'martyr,' originally meaning an honest eyewitness.",
      targetStrongs: "G3144",
      explanation:
        "G3144 (μάρτυς, martys) originally named a witness testifying in court. Echoing Isaiah 43:10, Jesus promises the Spirit will turn ordinary disciples into bold eyewitnesses.",
    },
  },

  // 312. ACT 1:8
  "sch-w7-act-1-martyres": {
    focalVerse: { bookCode: "ACT", chapter: 1, verse: 8 },
    discoveryHook:
      "One single verse doubles as the table of contents for the entire Book of Acts. As Luke traces the gospel outward in three widening rings—Jerusalem, Judea and Samaria, and the ends of the earth—he places Isaiah's global Servant commission directly onto Galilean fishermen.",
    grammarPoints: [
      {
        tag: "Single-Article Pairing (Ἰουδαίᾳ καὶ Σαμαρείᾳ)",
        detail:
          "One preposition and quantifier govern both Judea and Samaria, tying the two historic rivals together as the pivotal second ring of gospel expansion (Acts 8–12).",
      },
      {
        tag: "Isaiah 49:6 Echo (ἕως ἐσχάτου τῆς γῆς)",
        detail:
          "Heōs eschatou tēs gēs ('to the very end of the earth') quotes the Septuagint of Isaiah 49:6 verbatim, transferring Israel's light-to-the-nations vocation to the apostolic witness.",
      },
      {
        tag: "Temporal Participle (ἐπελθόντος)",
        detail:
          "The genitive absolute epelthontos tou hagiou pneumatos ('when the Holy Spirit has come upon you') establishes Pentecost as the necessary launch trigger before any witness begins.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Three-Ring Table of Contents for All 28 Chapters of Acts",
      rows: [
        {
          badge: "Acts 1–7",
          ref: "Ring 1",
          script: "ἐν Ἰερουσαλήμ",
          dir: "ltr",
          text: "Jerusalem — Pentecost birth, temple witness, Stephen's trial",
          barWeight: 33,
        },
        {
          badge: "Acts 8–12",
          ref: "Ring 2",
          script: "Ἰουδαίᾳ καὶ Σαμαρείᾳ",
          dir: "ltr",
          text: "Judea & Samaria — Philip, Saul, Cornelius, crossing every boundary",
          barWeight: 66,
        },
        {
          badge: "Acts 13–28",
          ref: "Ring 3",
          script: "ἕως ἐσχάτου τῆς γῆς",
          dir: "ltr",
          text: "Ends of the earth — Paul's journeys carrying the gospel to Rome",
          barWeight: 100,
        },
      ],
      takeaway:
        "Luke builds all twenty-eight chapters along Acts 1:8's exact geographic blueprint—expanding outward from the city of the cross to the capital of the empire.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase in Acts 1:8 to its role in Luke's literary roadmap.",
      pairs: [
        { left: "δύναμις (dynamis)", right: "Spirit-given strength fueling faithful testimony" },
        { left: "Jerusalem", right: "Ring 1: covers Acts chapters 1–7" },
        { left: "Judea & Samaria", right: "Ring 2: covers Acts chapters 8–12" },
        { left: "Ends of the earth", right: "Ring 3: Isaiah 49:6 echo covering Acts 13–28" },
      ],
      explanation:
        "Acts 1:8 is both a promise and an outline: the Spirit empowers eyewitnesses to carry Isaiah's promised light from Jerusalem all the way to Rome.",
    },
  },

  // 313. ACT 2:1–13
  "sch-w7-act-2-glossais": {
    focalVerse: { bookCode: "ACT", chapter: 2, verse: 11 },
    discoveryHook:
      "At Pentecost, Luke leaves zero doubt what tongues means by defining glōssais with the everyday word dialektō—each pilgrim's own native mother tongue. Instead of erasing human cultures back into one uniform language, the Spirit speaks God's wonders in every hometown accent at once.",
    grammarPoints: [
      {
        tag: "Lexical Clarification (γλώσσαις / διαλέκτῳ)",
        detail:
          "Luke pairs heterais glōssais ('other languages,' v. 4) directly with tē idia dialektō ('in his own native dialect,' vv. 6, 8), identifying intelligible human languages across fifteen regions.",
      },
      {
        tag: "Distributive Participle (διαμεριζόμεναι)",
        detail:
          "In v. 3 the present middle participle diamerizomenai ('distributing / parting among them') pictures one shared flame dividing cleanly to rest upon each believer.",
      },
      {
        tag: "NT Hapax Adjective (μεγαλεῖα)",
        detail:
          "Ta megaleia tou theou ('the magnificent wonders of God,' v. 11) is a biblical hapax in the NT echoing LXX praises for the Exodus (Deut 11:2; Ps 71:19).",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "διάλεκτος → Eng. 'dialect'",
        meaning: "specific spoken native tongue of a region or people group",
      },
      {
        language: "Second Temple Judaism",
        term: "Shavuot (Pentecost)",
        meaning: "Feast of Weeks celebrating harvest firstfruits and later linked with Sinai's covenant giving",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Babel Reversed Without Erasing Nations: Gen 11 ↔ Acts 2",
      pairs: [
        {
          leftWord: "שָׂפָה אַחַת",
          leftTranslit: "Babel (Gen 11)",
          leftRoots: "one proud tongue",
          leftGloss: "confused speech scattering nations",
          rightWord: "τῇ ἰδίᾳ διαλέκτῳ",
          rightTranslit: "Pentecost (Acts 2)",
          rightRoots: "every native dialect",
          rightGloss: "understood praise gathering nations",
          relation: "God reverses Babel's curse while honoring diverse cultures",
          dir: "ltr",
        },
        {
          leftWord: "γλώσσαις",
          leftTranslit: "glōssais (vv. 4, 11)",
          leftRoots: "γλῶσσα",
          leftGloss: "languages / tongues",
          rightWord: "μεγαλεῖα",
          rightTranslit: "megaleia (v. 11)",
          rightRoots: "NT hapax",
          rightGloss: "the mighty wonders of God",
          relation: "content of every tongue: magnifying God's saving deeds",
          dir: "ltr",
        },
      ],
      takeaway:
        "Pentecost does not flatten every nation into one tongue; it validates every language as a vessel fit to declare the mighty works of God.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from Acts 2:3–11 to its precise Pentecost image.",
      pairs: [
        { left: "διαμεριζόμεναι", right: "One shared fire dividing to rest on each head" },
        { left: "γλώσσαις (glōssais)", right: "Other languages spoken as the Spirit enabled" },
        { left: "διαλέκτῳ (dialektō)", right: "Each pilgrim's own native mother tongue" },
        { left: "μεγαλεῖα (megaleia)", right: "Hapax term for God's mighty saving wonders" },
      ],
      explanation:
        "By defining glōssais through dialektō and spotlighting megaleia, Luke portrays Pentecost as the reversal of Babel—uniting the scattered nations around God's praise.",
    },
  },

  // 314. ACT 2:42–47
  "sch-act-2-koinonia": {
    focalVerse: { bookCode: "ACT", chapter: 2, verse: 42 },
    discoveryHook:
      "After three thousand people are baptized in a single afternoon, Luke explains why the young movement did not vanish as crowd hype. A periphrastic imperfect verb—literally they kept on devoting themselves—locks the community around four definite pillars repeated day after day.",
    grammarPoints: [
      {
        tag: "Periphrastic Imperfect (ἦσαν προσκαρτεροῦντες)",
        detail:
          "Pairing the imperfect ēsan ('they were') with the present participle proskarterountes ('continuing steadfastly') emphasizes stubborn, habitual, day-in-day-out devotion.",
      },
      {
        tag: "Four Articled Pillars",
        detail:
          "Luke marks each element with the definite article—the teaching, the fellowship, the breaking of the bread, and the prayers—pointing to recognizable, shared rhythms of worship.",
      },
      {
        tag: "Two-Space Rhythm (v. 46)",
        detail:
          "Homothymadon ('with one accord,' a favorite Lukan adverb used 10× in Acts) pairs daily public gathering in the Temple courts with intimate meals kat' oikon ('from house to house').",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "κοινωνία (koinōnia)",
        meaning: "shared partnership, costly solidarity—far richer than casual socializing",
      },
      {
        language: "Greek",
        term: "κλάσις τοῦ ἄρτου",
        meaning: "'breaking of bread'—encompassing shared meals and the Lord's Supper",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four DNA Pillars of the First Church: Acts 2:42",
      rows: [
        {
          badge: "Pillar 1",
          script: "τῇ διδαχῇ τῶν ἀποστόλων",
          dir: "ltr",
          text: "The apostles' teaching — rooted in eyewitness Scripture",
          barWeight: 100,
        },
        {
          badge: "Pillar 2",
          script: "τῇ κοινωνίᾳ",
          dir: "ltr",
          text: "The fellowship — shared homes, burdens, and purses",
          barWeight: 100,
        },
        {
          badge: "Pillar 3",
          script: "τῇ κλάσει τοῦ ἄρτου",
          dir: "ltr",
          text: "The breaking of bread — table joy and remembrance",
          barWeight: 100,
        },
        {
          badge: "Pillar 4",
          script: "ταῖς προσευχαῖς",
          dir: "ltr",
          text: "The prayers — plural rhythms of corporate devotion",
          barWeight: 100,
        },
      ],
      takeaway:
        "Four balanced pillars—truth, costly sharing, table, and prayer—turned an explosive revival into a durable family.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each pillar from Acts 2:42 to its practical meaning in the early church.",
      pairs: [
        { left: "διδαχή (didachē)", right: "Apostolic teaching anchored in Christ's story" },
        { left: "κοινωνία (koinōnia)", right: "Costly partnership sharing resources and lives" },
        { left: "κλάσις τοῦ ἄρτου", right: "Shared meals and Eucharist table remembrance" },
        { left: "προσευχαί (proseuchai)", right: "Dedicated corporate rhythms of prayer" },
      ],
      explanation:
        "Notice Luke's plural proseuchai ('the prayers')—the believers kept faithful, regular hours of prayer alongside teaching, table fellowship, and sacrificial generosity.",
    },
  },

  // 315. ACT 4:11–12
  "sch-w7-act-4-name": {
    focalVerse: { bookCode: "ACT", chapter: 4, verse: 12 },
    discoveryHook:
      "Hauling Peter out of jail, the Sanhedrin demands to know by what name he healed a lame man. The once-fearful fisherman stares straight at the men who condemned Jesus, inserts by you builders into Psalm 118:22, and declares that salvation exists in no other name under heaven.",
    grammarPoints: [
      {
        tag: "Sharp Double Negative (οὐκ … οὐδενί)",
        detail:
          "In Greek, stacking negatives reinforces rather than cancels them: 'salvation does not exist in no one else' seals absolute exclusivity—never a mere preference among peers.",
      },
      {
        tag: "Personalized Quotation (ὑφ᾽ ὑμῶν)",
        detail:
          "In v. 11 Peter swaps the LXX's neutral 'the builders' for 'you builders' and intensifies 'rejected' to exouthenētheis ('despised / treated as nothing'), aiming Psalm 118:22 directly at the council.",
      },
      {
        tag: "Divine Necessity (δεῖ σωθῆναι)",
        detail:
          "Dei sōthēnai ('we must be saved,' aorist passive infinitive) treats salvation as both a rescue done to us by God and a necessity grounded in one single given Name.",
      },
    ],
    witnessCard: {
      verseRef: "Acts 4:11 vs. Psalm 118:22 (117:22 LXX)",
      cruxTitle: "How does Peter sharpen Psalm 118:22 before the Sanhedrin?",
      columns: [
        {
          witness: "Ps 118:22 MT / 117:22 LXX",
          reading: "λίθον ὃν ἀπεδοκίμασαν οἱ οἰκοδομοῦντες",
          dir: "ltr",
          translation: "The stone which the builders rejected",
          note: "General third-person reference using apodokimazō ('disapprove / reject after testing').",
        },
        {
          witness: "Acts 4:11 (Peter)",
          reading: "ὁ λίθος ὁ ἐξουθενηθεὶς ὑφ᾽ ὑμῶν τῶν οἰκοδομούντων",
          dir: "ltr",
          translation: "the stone despised by YOU builders",
          note: "Peter inserts hyph' hymōn ('by you') and swaps in exoutheneō ('treat as nothing / scorn').",
        },
      ],
      verdict:
        "Peter cites the same royal cornerstone psalm Jesus used in Luke 20:17, turning it from a general warning into a direct, Spirit-filled courtroom indictment—yet still ending with an offer of salvation.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek expression from Acts 4:12–13 to its meaning before the council.",
      pairs: [
        { left: "σωτηρία (sōtēria)", right: "Salvation — both physical rescue and eternal deliverance" },
        { left: "ὄνομα (onoma)", right: "The sole Name under heaven given for rescue" },
        { left: "δεῖ σωθῆναι", right: "Must be saved — divine necessity in passive voice" },
        { left: "ἀγράμματοι καὶ ἰδιῶται", right: "Unschooled, uncredentialed men who knew Jesus" },
      ],
      explanation:
        "The same Greek root behind healing (sesōstai, v. 9) and eternal salvation (sōtēria, v. 12) ties the miracle straight to the exclusivity of Jesus' Name.",
    },
  },
};
