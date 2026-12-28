import type { ScholarStudyGuide } from "./types";

/**
 * Scholar Track Exegesis Lab Guides — Part 10 (Active Orders 405–448):
 * Hebrews 6 through Revelation 22, Cross-Canonical Synthesis & Scholar Grand Capstone.
 */
export const SCHOLAR_GUIDES_PART_10: Record<string, ScholarStudyGuide> = {
  // ── 405 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-6-anchor": {
    focalVerse: { bookCode: "HEB", chapter: 6, verse: 20 },
    discoveryHook:
      "Ships drop anchors down into shifting mud, but Hebrews throws hope's anchor upward straight behind the heavenly curtain. Jesus already crossed that reef as our forerunner, turning sanctuary architecture into an unbreakable harbor image.",
    grammarPoints: [
      {
        tag: "Hapax · Prodromos",
        detail:
          "`πρόδρομος` (*prodromos*, `G4274`) occurs only here in the New Testament. In Hellenistic sailing, a *prodromos* was the scout boat that ferried a ship's heavy cable past breakers into a sheltered harbor.",
      },
      {
        tag: "Perfect · Gegonen",
        detail:
          "`γέγονεν` (*gegonen*, perfect active) declares that Jesus entered once and now permanently holds His Melchizedek priesthood behind the veil.",
      },
      {
        tag: "Paired Adj · Asphalē & Bebaian",
        detail:
          "In Heb 6:19, `ἀσφαλῆ` (cannot slip) and `βεβαίαν` (firmly gripping) lock the soul's `ἄγκυρα` (`G45`) onto bedrock rather than sand.",
      },
    ],
    cognates: [
      {
        language: "Classical Greek",
        term: "prodromos",
        meaning: "advance scout, vanguard runner, or lead harbor skiff",
      },
      {
        language: "Early Latin",
        term: "ancora spei",
        meaning: "anchor of hope, the most frequent cross-shaped emblem in Roman catacombs",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Maritime Words Behind the Veil",
      pairs: [
        {
          leftWord: "ἄγκυρα",
          leftTranslit: "ankyra",
          leftRoots: "anchor (4× NT)",
          leftGloss: "casts hope upward past the inner curtain",
          rightWord: "πρόδρομος",
          rightTranslit: "prodromos",
          rightRoots: "pro + dromos (1× NT)",
          rightGloss: "scout boat carrying the rope ahead of the ship",
          relation: "harbor pair",
          dir: "ltr",
        },
        {
          leftWord: "ἀσφαλής",
          leftTranslit: "asphalēs",
          leftRoots: "a- + sphallō",
          leftGloss: "un-trippable, secure against sliding",
          rightWord: "βεβαία",
          rightTranslit: "bebaia",
          rightRoots: "bainō (step firm)",
          rightGloss: "steadfast, legally guaranteed on rock",
          relation: "twin guarantee",
          dir: "ltr",
        },
      ],
      takeaway:
        "Because the *prodromos* already tied our line to the heavenly anchor-ring in Heb 6:19–20, storms can toss the hull without ever breaking the mooring.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the New Testament hapax adjective in Heb 6:20 naming Jesus as the vanguard who carried our line past the veil.",
      targetStrongs: "G4274",
      explanation:
        "Correct! `πρόδρομος` (*prodromos*, `G4274`) appears only in Heb 6:20, picturing Christ crossing ahead of us to secure our heavenly mooring.",
    },
  },

  // ── 406 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-7-panteles": {
    focalVerse: { bookCode: "HEB", chapter: 7, verse: 25 },
    discoveryHook:
      "Every Levitical priest eventually clocked out at a gravestone, forcing the covenant to start over with a successor. Because Jesus cannot die, He saves completely and lives full-time to intercede for everyone who draws near.",
    grammarPoints: [
      {
        tag: "Idiom · Eis to Panteles",
        detail:
          "`εἰς τὸ παντελὲς` (`G3838`) carries a double edge of completeness and permanence. Christ rescues thoroughly without remainder and forever without expiration.",
      },
      {
        tag: "Legal Adj · Aparabaton",
        detail:
          "In Heb 7:24, `ἀπαράβατον` (*aparabaton*, `G531`) describes an office that cannot pass to a successor or be violated by death.",
      },
      {
        tag: "Present Inf · Entynchanein",
        detail:
          "`ἐντυγχάνειν` (`G1793`) is a courtroom verb for petitioning a king on someone else's behalf, paired with `πάντοτε ζῶν` to signal uninterrupted heavenly advocacy.",
      },
    ],
    cognates: [
      {
        language: "Greek Papyri",
        term: "aparabatos",
        meaning: "inviolable, non-transferable in wills and legal decrees",
      },
      {
        language: "LXX / Koine",
        term: "ephapax",
        meaning: "once for all, never repeated (Heb 7:27; 9:12; 10:10)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Mortal Succession vs. Deathless Intercession",
      pairs: [
        {
          leftWord: "θανάτου κωλύεσθαι",
          leftTranslit: "thanatou kōlyesthai",
          leftRoots: "death blocks (v. 23)",
          leftGloss: "many priests halted by mortality",
          rightWord: "ἀπαράβατον",
          rightTranslit: "aparabaton",
          rightRoots: "non-transferable (v. 24)",
          rightGloss: "one Priest who never yields His seat",
          relation: "tenure shift",
          dir: "ltr",
        },
        {
          leftWord: "καθ’ ἡμέραν",
          leftTranslit: "kath' hēmeran",
          leftRoots: "day after day (v. 27)",
          leftGloss: "endless repeated animal offerings",
          rightWord: "ἐφάπαξ",
          rightTranslit: "ephapax",
          rightRoots: "epi + hapax (v. 27)",
          rightGloss: "one unrepeatable self-offering",
          relation: "altar shift",
          dir: "ltr",
        },
      ],
      takeaway:
        "Heb 7:23–28 sets plural dying priests against one permanent Son whose `ἐφάπαξ` sacrifice powers continuous intercession.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek expression from Heb 7:23–27 to its exegetical force.",
      pairs: [
        { left: "εἰς τὸ παντελές", right: "Saves completely and forever" },
        { left: "ἀπαράβατον", right: "Non-transferable priesthood" },
        { left: "ἐντυγχάνειν", right: "Petitions on our behalf" },
        { left: "ἐφάπαξ", right: "Sacrificed once for all" },
      ],
      explanation:
        "Spot on! Together those four terms explain why no successor, repeat sacrifice, or expiration date can ever interrupt Christ's priesthood.",
    },
  },

  // ── 407 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-9-ephapax": {
    focalVerse: { bookCode: "HEB", chapter: 9, verse: 12 },
    discoveryHook:
      "Old Covenant blood and heifer ashes could scrub the outside of the skin for temple attendance, yet they left guilt untouched inside. Hebrews argues from lesser to greater that Christ's blood cleans the deepest conscience permanently.",
    grammarPoints: [
      {
        tag: "Logic · Posō Mallon",
        detail:
          "`πόσῳ μᾶλλον` (Heb 9:14) translates classic rabbinic *qal wāḥōmer* reasoning: if a minor ritual achieves outward purity, a far greater sacrifice surely cleanses the inner person.",
      },
      {
        tag: "Noun · Aiōnian Lytrōsin",
        detail:
          "`αἰωνίαν λύτρωσιν` (`G3085`) combines eternal duration with marketplace ransom language—a liberation price that never needs refinancing.",
      },
      {
        tag: "Target · Syneidēsis",
        detail:
          "`συνείδησις` (`G4893`, v. 14) means shared inward knowledge. Only Christ's self-offering through the eternal Spirit frees the conscience from dead works.",
      },
    ],
    cognates: [
      {
        language: "Rabbinic Hebrew",
        term: "qal wāḥōmer",
        meaning: "light-and-heavy argument from lesser to greater",
      },
      {
        language: "Septuagint",
        term: "lytrōsis",
        meaning: "ransom payment redeeming captives or land (Lev 25; Ps 130:7)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the emphatic adverb in Heb 9:12 that ends repeated annual Yom Kippur entries forever.",
      targetStrongs: "G2178",
      explanation:
        "Yes! `ἐφάπαξ` (*ephapax*, `G2178`) means 'once for all'—no annual return trips with goat blood are ever required again.",
    },
  },

  // ── 408 ───────────────────────────────────────────────────────────────────
  "sch-w6-heb-10-prosphatos": {
    focalVerse: { bookCode: "HEB", chapter: 10, verse: 20 },
    discoveryHook:
      "The English word 'new' hides the shock inside Hebrews 10:20. Greek `prosphatos` originally meant 'freshly slaughtered,' turning the torn sanctuary curtain into a living, perpetually fresh highway through Christ's own body.",
    grammarPoints: [
      {
        tag: "Hapax · Prosphatos",
        detail:
          "`πρόσφατος` (`G4372`) appears only here in the New Testament. Built from *pros* + *sphazō* (slaughter), it conveys an unspoiled sacrifice that never grows stale.",
      },
      {
        tag: "Noun · Katapetasma",
        detail:
          "`καταπέτασμα` (`G2665`) is the LXX technical name for the inner veil sealing off the Holy of Holies—here equated with Christ's flesh.",
      },
      {
        tag: "Hortatory Trio",
        detail:
          "Verses 22–24 stack three present/aorist hortatory subjunctives—draw near (`προσερχώμεθα`), hold fast (`κατέχωμεν`), and stir up (`κατανοῶμεν`)—mirroring faith, hope, and love.",
      },
    ],
    cognates: [
      {
        language: "Homeric Greek",
        term: "prosphatos",
        meaning: "freshly slain, uncorrupted by time",
      },
      {
        language: "Septuagint",
        term: "katapetasma",
        meaning: "embroidered inner sanctuary veil (Exod 26:31)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Three 'Let Us' Exhortations (Heb 10:22–24)",
      rows: [
        {
          badge: "v. 22 · FAITH",
          ref: "Heb 10:22",
          script: "προσερχώμεθα",
          dir: "ltr",
          text: "Let us draw near in full assurance of faith",
          barWeight: 3,
        },
        {
          badge: "v. 23 · HOPE",
          ref: "Heb 10:23",
          script: "κατέχωμεν",
          dir: "ltr",
          text: "Let us hold fast the confession of our hope",
          barWeight: 3,
        },
        {
          badge: "v. 24 · LOVE",
          ref: "Heb 10:24",
          script: "κατανοῶμεν",
          dir: "ltr",
          text: "Let us spur one another on to love and good deeds",
          barWeight: 3,
        },
      ],
      takeaway:
        "Paul's classic triad—faith, hope, and love—drives the single grammatical flow from the torn veil into gathered church worship (v. 25).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek adjective in Heb 10:20 whose root literally evokes a 'freshly slain' sacrifice.",
      targetStrongs: "G4372",
      explanation:
        "Right! `πρόσφατον` (*prosphaton*, `G4372`) fuses 'fresh' with the root of *sphazō* ('slay'), showing the way through Christ's blood never expires.",
    },
  },

  // ── 409 ───────────────────────────────────────────────────────────────────
  "sch-heb-11-hypostasis": {
    focalVerse: { bookCode: "HEB", chapter: 11, verse: 1 },
    discoveryHook:
      "Biblical faith is never blind wishful thinking. Hebrews 11:1 borrows two crisp courtroom and property words from everyday Greek papyri, framing faith as a signed title-deed and admissible proof of unseen reality.",
    grammarPoints: [
      {
        tag: "Papyrus Term · Hypostasis",
        detail:
          "`ὑπόστασις` (`G5287`) literally means 'standing underneath.' In Egyptian tax and land records, it designated the legal title-deed confirming ownership of property.",
      },
      {
        tag: "Forensic · Elenchos",
        detail:
          "`ἔλεγχος` (`G1650`) denotes cross-examined evidence or legal demonstration that establishes a disputed fact.",
      },
      {
        tag: "Creation · Rhēmati Theou",
        detail:
          "Heb 11:3 links faith directly to Gen 1: the visible cosmos (`τὸ βλεπόμενον`) was crafted by God's spoken command (`ῥήματι`), not pre-existing visible matter.",
      },
    ],
    cognates: [
      {
        language: "Koine Papyri",
        term: "hypostasis",
        meaning: "title-deed bundle or legal document substantiating a claim",
      },
      {
        language: "Classical Rhetoric",
        term: "elenchos",
        meaning: "refutation, tested proof, objective conviction",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from Heb 11:1–3 to its legal or theological sense.",
      pairs: [
        { left: "ὑπόστασις", right: "Legal title-deed / substance" },
        { left: "ἔλεγχος", right: "Cross-examined proof / certainty" },
        { left: "ῥήματι θεοῦ", right: "Spoken command forming the ages" },
        { left: "κατηρτίσθαι", right: "Fitted together in order" },
      ],
      explanation:
        "Well done! Hebrews defines faith using solid legal and architectural vocabulary—never flimsy guesswork.",
    },
  },

  // ── 410 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-12-archegos": {
    focalVerse: { bookCode: "HEB", chapter: 12, verse: 2 },
    discoveryHook:
      "Inside a stadium packed with cheering witnesses, the runner cannot stare at his shoes or the crowd. Jesus holds both ends of the track—He blazed the trail from the starting line and stands ready to crown every finisher.",
    grammarPoints: [
      {
        tag: "Participle · Aphorōntes",
        detail:
          "`ἀφορῶντες` (`G872`) adds the prefix *apo-* ('away from') to 'seeing': fixing your gaze on Jesus requires actively turning away from every competing distraction.",
      },
      {
        tag: "Noun · Archēgos",
        detail:
          "`ἀρχηγός` (`G747`) means pioneer, trailblazer, or prince who breaks open a path others could not cut (compare Acts 3:15; Heb 2:10).",
      },
      {
        tag: "Hapax · Teleiōtēs",
        detail:
          "`τελειωτής` (`G5051`) occurs only here in the New Testament, naming Christ the one who brings faith all the way to full completion.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "archēgos",
        meaning: "tribal leader, military commander, founder (Num 13:2; Judg 11:6)",
      },
      {
        language: "Athletic Greek",
        term: "agōn",
        meaning: "endurance race or stadium contest (source of English 'agony')",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Start-to-Finish Christology (Heb 12:2)",
      pairs: [
        {
          leftWord: "ἀρχηγός",
          leftTranslit: "archēgos",
          leftRoots: "archē (start) + agō (lead)",
          leftGloss: "trailblazing pioneer who opens the track",
          rightWord: "τελειωτής",
          rightTranslit: "teleiōtēs",
          rightRoots: "telos (goal) + -tēs (1× NT)",
          rightGloss: "perfecter who carries faith across the line",
          relation: "alpha → omega",
          dir: "ltr",
        },
      ],
      takeaway:
        "From `archē` (beginning) to `telos` (goal), Jesus owns every meter of the believer's race—we look away from burdens (`ἀφορῶντες`) directly toward Him.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the noun in Heb 12:2 that literally pictures Jesus as the trailblazing pioneer or captain leading the race.",
      targetStrongs: "G747",
      explanation:
        "Correct! `ἀρχηγός` (*archēgos*, `G747`) portrays a vanguard hero who cuts the road first and leads His people home.",
    },
  },

  // ── 411 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-12-abel": {
    focalVerse: { bookCode: "HEB", chapter: 12, verse: 24 },
    discoveryHook:
      "Mount Sinai warned terrified tribes to stay back or die, yet Hebrews announces that believers have already arrived at festal Mount Zion. The entire vision climaxes in sprinkled blood that speaks mercy instead of vengeance.",
    grammarPoints: [
      {
        tag: "Perfect · Proselylythate",
        detail:
          "`προσεληλύθατε` (`G4334`, perfect active in v. 22) is startlingly present in effect: you are not waiting until death to arrive at Zion; you already stand there in worship.",
      },
      {
        tag: "Genitive · Haimati Rhantismou",
        detail:
          "`αἵματι ῥαντισμοῦ` (sprinkled blood, `G4473`) echoes the Sinai covenant inauguration (Exod 24:8) and Yom Kippur, yet speaks a 'better word' (`κρεῖττον`, `G2909`).",
      },
      {
        tag: "Typology · Abel vs. Jesus",
        detail:
          "In Gen 4:10, Abel's spilled blood cried from the soil for justice against a brother. Jesus' blood cries from Zion for forgiveness of His enemies.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Sinai Dread vs. Zion Welcome (Heb 12:18–24)",
      rows: [
        {
          badge: "SINAI · v. 18",
          ref: "Heb 12:18–19",
          script: "γνόφῳ καὶ θυέλλῃ",
          dir: "ltr",
          text: "Fire, darkness, gloom, tempest, trumpet blast, dread voice",
          barWeight: 3,
        },
        {
          badge: "BARRIER · v. 20",
          ref: "Heb 12:20–21",
          script: "ἔκφοβός εἰμι",
          dir: "ltr",
          text: "Touch barrier & even Moses trembling with fear",
          barWeight: 2,
        },
        {
          badge: "ZION · v. 22",
          ref: "Heb 12:22–23",
          script: "πανηγύρει",
          dir: "ltr",
          text: "Festal myriads of angels, enrolled firstborn, perfected righteous",
          barWeight: 5,
        },
        {
          badge: "CLIMAX · v. 24",
          ref: "Heb 12:24",
          script: "κρεῖττον λαλοῦντι",
          dir: "ltr",
          text: "Mediator Jesus & sprinkled blood speaking better than Abel",
          barWeight: 6,
        },
      ],
      takeaway:
        "The passage climbs from earthly distance and terror to heavenly celebration anchored in the mercy-cry of Jesus' blood.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase from Heb 12:18–24 to its covenant meaning.",
      pairs: [
        { left: "προσεληλύθατε", right: "Perfect tense: already arrived at Zion" },
        { left: "πανήγυρις", right: "Joyful festal assembly of angels" },
        { left: "ἀπογεγραμμένων", right: "Legally enrolled in heaven's registry" },
        { left: "κρεῖττον λαλοῦντι", right: "Blood crying mercy, not vengeance" },
      ],
      explanation:
        "Excellent! Hebrews replaces Sinai's warning fence with Zion's open festal city secured by Christ's blood.",
    },
  },

  // ── 412 ───────────────────────────────────────────────────────────────────
  "sch-w7-heb-13-unchanging": {
    focalVerse: { bookCode: "HEB", chapter: 13, verse: 13 },
    discoveryHook:
      "After calling Jesus the same yesterday, today, and forever, Hebrews drags readers outside the respectable city gate. On the Day of Atonement, the sin-offering carcass burned outside the camp, and that ash-heap is precisely where believers meet Christ.",
    grammarPoints: [
      {
        tag: "Temporal Formula · 13:8",
        detail:
          "`ἐχθὲς καὶ σήμερον ὁ αὐτὸς καὶ εἰς τοὺς αἰῶνας` aligns three horizons—past, present, eternity—against shifting 'strange teachings' (`ποικίλαις καὶ ξέναις`, v. 9).",
      },
      {
        tag: "Typology · Exō tēs Pylēs",
        detail:
          "`ἔξω τῆς πύλης` (outside the gate, v. 12) links Golgotha directly to Lev 16:27, where the sin-offering hide and flesh were burned outside Israel's camp.",
      },
      {
        tag: "Spiritual Liturgy · v. 15",
        detail:
          "`θυσίαν αἰνέσεως` (sacrifice of praise) translates the Hebrew *tôḏāh* thank-offering and cites Hos 14:2 LXX, turning confessing lips into our altar gift.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "tôḏāh",
        meaning: "thank-offering / sacrifice of public praise (Lev 7:12; Ps 50:14)",
      },
      {
        language: "LXX (Hos 14:2)",
        term: "karpos cheileōn",
        meaning: "fruit of lips confessing God's name",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the noun in Heb 13:13 describing the badge of reproach believers willingly carry alongside Jesus outside the camp.",
      targetStrongs: "G3680",
      explanation:
        "Yes! `ὀνειδισμός` (*oneidismos*, `G3680`) means disgrace or public reproach—the same word Moses prized over Egypt's treasures in Heb 11:26.",
    },
  },

  // ── 413 ───────────────────────────────────────────────────────────────────
  "sch-w7-1pe-1-inheritance": {
    focalVerse: { bookCode: "1PE", chapter: 1, verse: 4 },
    discoveryHook:
      "Peter writes one cascading opening doxology to bruised exiles and describes their inheritance with three rhyming Greek 'un-' words. Decay, moral stain, and the clock are all locked out of heaven's vault.",
    grammarPoints: [
      {
        tag: "Alpha-Privative Trio",
        detail:
          "All three adjectives begin with `ἀ-` (not/un-): `ἄφθαρτον` (imperishable), `ἀμίαντον` (undefiled), and `ἀμάραντον` (unfading, echoing the everlasting amaranth flower).",
      },
      {
        tag: "Perfect · Tetērēmenēn",
        detail:
          "`τετηρημένην` (`G5083`, perfect passive) certifies that the inheritance is already locked under active guard in heaven, while believers are garrisoned (`φρουρουμένους`, `G5432`) by God's power.",
      },
      {
        tag: "Verb · Agalliasthe",
        detail:
          "`ἀγαλλιᾶσθε` (`G21`, vv. 6, 8) describes exuberant festival joy that survives `λυπηθέντες` (momentary trial grief) because fire refines rather than ruins gold-like faith.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Peter's Triple Alpha-Privative Rhyme (1 Pet 1:4)",
      rows: [
        {
          badge: "NO DECAY",
          ref: "1 Pet 1:4",
          script: "ἄφθαρτον",
          dir: "ltr",
          text: "Imperishable — immune to rot, death, or entropy",
          barWeight: 3,
        },
        {
          badge: "NO STAIN",
          ref: "1 Pet 1:4",
          script: "ἀμίαντον",
          dir: "ltr",
          text: "Undefiled — immune to sin, corruption, or fraud",
          barWeight: 3,
        },
        {
          badge: "NO FADING",
          ref: "1 Pet 1:4",
          script: "ἀμάραντον",
          dir: "ltr",
          text: "Unfading — immune to age, like the amaranth bloom",
          barWeight: 3,
        },
      ],
      takeaway:
        "Even the sound pattern rings like a hammer-triad: *aphtharton, amianton, amaranton*—sealed by `τετηρημένην` in heaven.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from 1 Pet 1:4–7 to its vivid image.",
      pairs: [
        { left: "ἄφθαρτον", right: "Cannot rot or perish" },
        { left: "ἀμίαντον", right: "Cannot be stained or defiled" },
        { left: "ἀμάραντον", right: "Cannot wither or fade" },
        { left: "φρουρουμένους", right: "Guarded like a military garrison" },
      ],
      explanation:
        "Right on target! Both the treasure (`τετηρημένην`) and the heirs (`φρουρουμένους`) stand under divine security.",
    },
  },

  // ── 414 ───────────────────────────────────────────────────────────────────
  "sch-w7-1pe-1-elytrothete": {
    focalVerse: { bookCode: "1PE", chapter: 1, verse: 18 },
    discoveryHook:
      "In the Roman world, slaves could buy freedom by depositing silver inside a temple treasury. Peter sweeps coins off the counter, borrowing Exodus Passover and Isaiah 52 language to reveal the spotless Lamb's blood as the real ransom price.",
    grammarPoints: [
      {
        tag: "Aorist Pass · Elytrōthēte",
        detail:
          "`ἐλυτρώθητε` (`G3084`) comes from *lytron* (ransom price), completing redemption from futile ancestral habits (`ματαίας ἀναστροφῆς πατροπαραδότου`, a rare 16-letter compound hapax).",
      },
      {
        tag: "Cultic Pair · Amōmou & Aspilou",
        detail:
          "`ἀμώμου` (without blemish, `G299`) and `ἀσπίλου` (spotless, `G784`, v. 19) translate the Torah's strict sacrificial inspection standard (*tāmîm*, Exod 12:5).",
      },
      {
        tag: "Pre-Creation · Proegnōsmenou",
        detail:
          "`προεγνωσμένου` (`G4267`, v. 20) places the Lamb's mission before `καταβολῆς κόσμου` (the foundation of the world)—Calvary was plan A, never a scramble.",
      },
    ],
    cognates: [
      {
        language: "Hebrew (Exod 12:5)",
        term: "tāmîm",
        meaning: "whole, unblemished Passover lamb passing priestly inspection",
      },
      {
        language: "Greek Papyri",
        term: "lytron",
        meaning: "manumission payment freeing a captive or slave",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the aorist passive verb in 1 Pet 1:18 signifying liberation through a paid ransom price.",
      targetStrongs: "G3084",
      explanation:
        "Correct! `ἐλυτρώθητε` (*elytrōthēte*, `G3084`) declares you were bought free—not with corruptible silver or gold, but with Christ's precious blood.",
    },
  },

  // ── 415 ───────────────────────────────────────────────────────────────────
  "sch-w6-1pe-2-lithoi": {
    focalVerse: { bookCode: "1PE", chapter: 2, verse: 9 },
    discoveryHook:
      "Stones are normally cold and dead, yet Peter calls scattered believers 'living stones' rising around a living cornerstone. He then drapes Israel's four Exodus 19 royal-priest titles directly onto this mixed church of Jews and Gentiles.",
    grammarPoints: [
      {
        tag: "Oxymoron · Lithoi Zōntes",
        detail:
          "Pairing `λίθοι` (stones) with present active `ζῶντες` (living, vv. 4–5) turns static temple masonry into a breathing sanctuary indwelt by God.",
      },
      {
        tag: "Present Pass · Oikodomeisthe",
        detail:
          "`οἰκοδομεῖσθε` (`G3618`, v. 5) is continuous passive: God Himself is actively building you into a spiritual house (`οἶκος πνευματικός`).",
      },
      {
        tag: "LXX Fusion · Exod 19 & Hos 2",
        detail:
          "`βασίλειον ἱεράτευμα` (royal priesthood) and `λαὸς εἰς περιποίησιν` (God's treasured possession, Heb *sǝgullāh*) come straight from Exod 19:5–6 LXX, followed by Hos 2:23's mercy reversal in v. 10.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Covenant Titles Poured Onto the Church (1 Pet 2:9)",
      rows: [
        {
          badge: "ISA 43:20",
          ref: "1 Pet 2:9",
          script: "γένος ἐκλεκτόν",
          dir: "ltr",
          text: "A chosen race — elected out of grace, not lineage",
          barWeight: 4,
        },
        {
          badge: "EXOD 19:6",
          ref: "1 Pet 2:9",
          script: "βασίλειον ἱεράτευμα",
          dir: "ltr",
          text: "A royal priesthood — kings & priests offering praise",
          barWeight: 4,
        },
        {
          badge: "EXOD 19:6",
          ref: "1 Pet 2:9",
          script: "ἔθνος ἅγιον",
          dir: "ltr",
          text: "A holy nation — set apart to display God's light",
          barWeight: 4,
        },
        {
          badge: "EXOD 19:5",
          ref: "1 Pet 2:9",
          script: "λαὸς εἰς περιποίησιν",
          dir: "ltr",
          text: "A treasured possession — Heb. sǝgullāh claimed by God",
          barWeight: 4,
        },
      ],
      takeaway:
        "Every single covenant honor once spoken at Sinai now clothes believers summoned from darkness into God's marvelous light.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each covenant phrase in 1 Pet 2:9 to its Old Testament background.",
      pairs: [
        { left: "γένος ἐκλεκτόν", right: "Isaiah 43:20 — chosen people" },
        { left: "βασίλειον ἱεράτευμα", right: "Exodus 19:6 — royal priesthood" },
        { left: "λαὸς εἰς περιποίησιν", right: "Exodus 19:5 — sǝgullāh treasure" },
        { left: "οὐ λαός → λαὸς θεοῦ", right: "Hosea 2:23 — mercy reversal" },
      ],
      explanation:
        "Masterfully matched! Peter weaves Torah, Prophets, and Hosea into one seamless identity banner for the new temple community.",
    },
  },

  // ── 416 ───────────────────────────────────────────────────────────────────
  "sch-w7-1pe-3-apologia": {
    focalVerse: { bookCode: "1PE", chapter: 3, verse: 15 },
    discoveryHook:
      "When Isaiah commanded frightened Judah to sanctify Yahweh of Hosts as holy, Peter quoted the exact line—and plugged in Christ as Lord. Out of that fearless allegiance flows a calm, respectful defense of Christian hope.",
    grammarPoints: [
      {
        tag: "Christology · Isa 8:13",
        detail:
          "`κύριον δὲ τὸν Χριστὸν ἁγιάσατε` mirrors LXX Isa 8:13 (`κύριον αὐτὸν ἁγιάσατε`), identifying Jesus directly with the YHWH of Hosts whom Judah was told to fear instead of Assyria.",
      },
      {
        tag: "Courtroom · Apologia",
        detail:
          "`ἀπολογία` (`G627`) is a reasoned courtroom answer, never an angry slogan or aggressive rebuttal.",
      },
      {
        tag: "Posture · Praütētos",
        detail:
          "`πραΰτητος` (`G4240`, gentleness—strength under control) and `φόβου` (reverent respect) ensure truth is defended without bruising the questioner.",
      },
    ],
    witnessCard: {
      verseRef: "1 Pet 3:15",
      cruxTitle: "Sanctify YHWH / Christ as Lord",
      columns: [
        {
          witness: "MT Isaiah 8:13",
          reading: "אֶת־יְהוָה צְבָאוֹת אֹתוֹ תַּקְדִּישׁוּ",
          dir: "rtl",
          translation: "The LORD of Hosts, Him you shall regard as holy",
          note: "Command spoken during the Syro-Ephraimite crisis: fear YHWH, not conspiracies.",
        },
        {
          witness: "NA28 / Early Greek (𝔓72, א, A, B)",
          reading: "κύριον δὲ τὸν Χριστὸν ἁγιάσατε",
          dir: "ltr",
          translation: "Set apart Christ as Lord in your hearts",
          note: "Earliest and strongest witnesses unanimously read `Χριστὸν`, explicitly identifying Jesus with Isaiah's LORD.",
        },
        {
          witness: "Textus Receptus / Later Byz",
          reading: "κύριον δὲ τὸν θεὸν ἁγιάσατε",
          dir: "ltr",
          translation: "Sanctify the Lord God in your hearts",
          note: "Later scribes likely harmonized back to the familiar phrase 'Lord God' from LXX expectations.",
        },
      ],
      verdict:
        "The early uncials and P72 decisively support `Χριστὸν`: Peter performs a bold high-Christological reading of Isa 8:13, placing Jesus in YHWH's sole place of reverence.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the courtroom noun in 1 Pet 3:15 from which English gets the word 'apologetics.'",
      targetStrongs: "G627",
      explanation:
        "Correct! `ἀπολογία` (*apologia*, `G627`) denotes a clear, reasoned defense given in humility and reverent fear.",
    },
  },

  // ── 417 ───────────────────────────────────────────────────────────────────
  "sch-w7-2pe-1-partakers": {
    focalVerse: { bookCode: "2PE", chapter: 1, verse: 4 },
    discoveryHook:
      "Second Peter dares to call believers 'partakers of the divine nature,' yet the Greek guards against confusing creature and Creator. Partnership means sharing God's moral holiness and incorruptible life, never morphing into deity.",
    grammarPoints: [
      {
        tag: "Noun · Koinōnoi",
        detail:
          "`κοινωνός` (`G2844`) means business partner, sharer, or companion (Luke 5:10). It speaks of relational participation rather than ontological fusion.",
      },
      {
        tag: "Boundary · Physeōs",
        detail:
          "`θείας κοινωνοὶ φύσεως` stands directly opposite `τῆς ἐν τῷ κόσμῳ ἐν ἐπιθυμίᾳ φθορᾶς` (corruption caused by desire)—framing participation morally and redemptively.",
      },
      {
        tag: "Perfect · Dedōrēmenēs",
        detail:
          "`δεδωρημένης` (`G1433`, vv. 3–4, perfect middle) stresses that God's power has already freely granted every promise needed for life and godliness.",
      },
    ],
    cognates: [
      {
        language: "Koine Greek",
        term: "koinōnos",
        meaning: "fishing partner, covenant shareholder (Luke 5:10; 2 Cor 8:23)",
      },
      {
        language: "Early Patristic",
        term: "theōsis",
        meaning: "Christlike renewal into God's likeness without erasing the Creator-creature line",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term in 2 Pet 1:3–4 to its precise meaning.",
      pairs: [
        { left: "κοινωνοί", right: "Partners or sharers, not deities" },
        { left: "φθορά", right: "Moral decay and corruption escaped" },
        { left: "ἐπίγνωσις", right: "Relational, personal knowledge of God" },
        { left: "δεδώρηται", right: "Already generously gifted by grace" },
      ],
      explanation:
        "Clear and exact! God's magnificent promises empower true participation in His holiness and life while keeping God uniquely God.",
    },
  },

  // ── 418 ───────────────────────────────────────────────────────────────────
  "sch-w7-2pe-1-pheromenoi": {
    focalVerse: { bookCode: "2PE", chapter: 1, verse: 21 },
    discoveryHook:
      "Prophets did not speak like trance-bound robots nor invent private slogans. Peter borrows a sailing verb from Acts 27:15 to show the Holy Spirit filling each prophet's sails and carrying their authentic human voices straight to God's port.",
    grammarPoints: [
      {
        tag: "Nautical Participle · Pheromenoi",
        detail:
          "`φερόμενοι` (`G5342`, present passive participle) matches the gale-driven ship in Acts 27:15, highlighting continuous Spirit guidance rather than mechanical dictation.",
      },
      {
        tag: "Origin · Idias Epilyseōs",
        detail:
          "`ἰδίας ἐπιλύσεως` (`G1955`, hapax) means private origination or self-generated loosening—prophecy did not sprout from human imagination.",
      },
      {
        tag: "Image · Phōsphoros",
        detail:
          "In 2 Pet 1:19, prophetic Scripture shines like a lamp (`λύχνος`) in a dark room until `φωσφόρος` (the light-bearing morning star, `G5459`) rises at dawn.",
      },
    ],
    cognates: [
      {
        language: "Greek Nautical",
        term: "pheromai (Acts 27:15)",
        meaning: "driven steadily along by wind filling the sails",
      },
      {
        language: "Pauline Parallel",
        term: "theopneustos (2 Tim 3:16)",
        meaning: "God-breathed product paired with Spirit-borne human process",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the participle in 2 Pet 1:21 describing prophets as 'carried along' like sailing vessels propelled by the Spirit's wind.",
      targetStrongs: "G5342",
      explanation:
        "Yes! `φερόμενοι` (*pheromenoi*, `G5342`) unites real human authorship (each prophet's own vessel) with infallible divine propulsion (the Spirit's wind).",
    },
  },

  // ── 419 ───────────────────────────────────────────────────────────────────
  "sch-w7-1jn-1-hilasmos": {
    focalVerse: { bookCode: "1JN", chapter: 2, verse: 1 },
    discoveryHook:
      "First John pairs honesty in the light with breathtaking courtroom security. If a believer does sin, our defense attorney before the Father never begs for a lighter sentence—He Himself is the payment that already satisfied justice.",
    grammarPoints: [
      {
        tag: "Continuous · Katharizei",
        detail:
          "`καθαρίζει` (`G2511`, 1 Jn 1:7, present active) describes steady, ongoing cleansing by Jesus' blood as believers walk in the light.",
      },
      {
        tag: "Compound · Homologeō",
        detail:
          "`ὁμολογῶμεν` (`G3670`, v. 9) fuses *homo* ('same') + *legō* ('speak'). Confession means agreeing plainly with God's verdict rather than bargaining to earn mercy.",
      },
      {
        tag: "Legal Pair · Paraklētos & Hilasmos",
        detail:
          "`παράκλητος` (`G3875`, 2:1) is the courtroom advocate summoned to your side, and `ἱλασμός` (`G2434`, 2:2) names Christ Himself as the atoning sacrifice.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Light, Confession & Advocacy (1 Jn 1:5–2:2)",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "1 Jn 1:5",
          text: "God is light — zero darkness in Him",
        },
        {
          tier: "B",
          indent: 1,
          ref: "1 Jn 1:6–7",
          text: "Walk in light → ongoing blood cleansing (`katharizei`)",
        },
        {
          tier: "C",
          indent: 2,
          ref: "1 Jn 1:8–9",
          text: "Confess (`homologeō`) → faithful & just forgiveness",
          isPivot: true,
        },
        {
          tier: "B'",
          indent: 1,
          ref: "1 Jn 1:10–2:1",
          text: "If anyone sins → Advocate (`paraklētos`) before the Father",
        },
        {
          tier: "A'",
          indent: 0,
          ref: "1 Jn 2:2",
          text: "He Himself is the `hilasmos` for the whole world",
        },
      ],
      takeaway:
        "Honest confession sits at the hinge: because God is light and Christ is our Advocate-Sacrifice, hiding sin is unnecessary and coming clean is safe.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek key word from 1 Jn 1:7–2:2 to its courtroom or cleansing role.",
      pairs: [
        { left: "καθαρίζει", right: "Keeps on cleansing continuously" },
        { left: "ὁμολογῶμεν", right: "Speak the same verdict as God" },
        { left: "παράκλητος", right: "Defense advocate beside the Father" },
        { left: "ἱλασμός", right: "Atoning sacrifice satisfying justice" },
      ],
      explanation:
        "Perfect match! Our Advocate's plea rests not on our excuses, but on His own finished `hilasmos`.",
    },
  },

  // ── 420 ───────────────────────────────────────────────────────────────────
  "sch-w7-1jn-3-potapen": {
    focalVerse: { bookCode: "1JN", chapter: 3, verse: 1 },
    discoveryHook:
      "John cannot find an ordinary adjective big enough for the Father's adopting love. He reaches for Greek `potapos`—a breathless question that originally asked, 'From what foreign country did this arrive?'",
    grammarPoints: [
      {
        tag: "Interrogative · Potapēn",
        detail:
          "`ποταπήν` (`G4217`) evolved from *poios dapos* ('of what land?'), conveying stunned wonder at something unearthly and alien to this world's economy.",
      },
      {
        tag: "Exclamation · Kai Esmen",
        detail:
          "`καὶ ἐσμέν` ('and we ARE!') punches straight into the present tense—adoption is not merely a future honor title, it is our lived status right now.",
      },
      {
        tag: "Perfect · Dedōken",
        detail:
          "`δέδωκεν` (`G1325`, perfect active) signals love decisively bestowed once with continuing family standing today.",
      },
    ],
    cognates: [
      {
        language: "Classical Greek",
        term: "potapos",
        meaning: "from what country? of what alien origin?",
      },
      {
        language: "Gospel Echo",
        term: "Matt 8:27",
        meaning: "disciples gasping 'What kind of man (`potapos`) obeys the wind and sea?'",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the astonished Greek word in 1 Jn 3:1 that asks 'from what foreign country?' regarding the Father's love.",
      targetStrongs: "G4217",
      explanation:
        "Yes! `ποταπήν` (*potapēn*, `G4217`) turns John's sentence into an exclamation of awe—God's adopting love feels foreign to everything the world knows.",
    },
  },

  // ── 421 ───────────────────────────────────────────────────────────────────
  "sch-1john-4-hilasmos": {
    focalVerse: { bookCode: "1JN", chapter: 4, verse: 10 },
    discoveryHook:
      "Ancient pagans dragged gifts to temple steps trying to calm angry gods. John turns that entire religion upside down in one line: God did not love us because Christ died—God sent Christ as the sacrifice because God is love.",
    grammarPoints: [
      {
        tag: "Predicate · Ho Theos Agapē Estin",
        detail:
          "In 1 Jn 4:8, `ἀγάπη` lacks the article while `ὁ θεός` has it, making love a defining essence statement—not 'love is God,' which would reverse subject and predicate.",
      },
      {
        tag: "Aorist · Apesteilen",
        detail:
          "`ἀπέστειλεν` (`G649`, vv. 9–10) marks the Father's decisive historical sending of His `μονογενῆ` (unique, one-of-a-kind) Son into the world.",
      },
      {
        tag: "Noun · Hilasmos",
        detail:
          "`ἱλασμός` (`G2434`) carries both expiation (removing sin's guilt) and propitiation (turning aside righteous wrath)—initiated entirely by God's own love.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "God Initiates Both Love and Atonement (1 Jn 4:8–10)",
      pairs: [
        {
          leftWord: "οὐχ ὅτι ἡμεῖς",
          leftTranslit: "ouch hoti hēmeis",
          leftRoots: "not that we",
          leftGloss: "human guilt offering gifts to appease",
          rightWord: "ἀλλ’ ὅτι αὐτός",
          rightTranslit: "all' hoti autos",
          rightRoots: "but that He Himself",
          rightGloss: "God Himself loves first and sends His Son",
          relation: "180° reversal",
          dir: "ltr",
        },
        {
          leftWord: "ὁ θεὸς ἀγάπη",
          leftTranslit: "ho theos agapē",
          leftRoots: "nature / source (v. 8)",
          leftGloss: "love defines who God eternally is",
          rightWord: "ἱλασμός",
          rightTranslit: "hilasmos",
          rightRoots: "costly rescue (v. 10)",
          rightGloss: "love absorbs justice on our behalf",
          relation: "source → cross",
          dir: "ltr",
        },
      ],
      takeaway:
        "The cross is never a harsh God calmed by a softer Son—it is the Father's own love providing the `hilasmos`.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from 1 Jn 4:8–10 to its theological point.",
      pairs: [
        { left: "ὁ θεὸς ἀγάπη ἐστίν", right: "Love defines God's own nature" },
        { left: "μονογενής", right: "Unique, one-and-only Son" },
        { left: "ἱλασμός", right: "Atoning sacrifice sent by God" },
        { left: "ζήσωμεν δι’ αὐτοῦ", right: "Purpose: that we might live" },
      ],
      explanation:
        "Exactly right! Every clause proves grace moves downward from God's heart before our love ever responds.",
    },
  },

  // ── 422 ───────────────────────────────────────────────────────────────────
  "sch-w7-jud-1-doxology": {
    focalVerse: { bookCode: "JUD", chapter: 1, verse: 3 },
    discoveryHook:
      "Jude wanted to write a relaxed note about shared salvation, but danger forced him to blow a wrestling whistle. He urges believers to fight for the once-delivered faith—then ends with a soaring doxology guaranteeing God keeps us stumble-free.",
    grammarPoints: [
      {
        tag: "Hapax · Epagōnizomai",
        detail:
          "`ἐπαγωνίζεσθαι` (`G1864`) occurs only here in the New Testament, intensifying *agōnizomai* (wrestle/strive) to picture defending precious turf.",
      },
      {
        tag: "Aorist Pass · Hapax Paradotheisē",
        detail:
          "`τῇ ἅπαξ παραδοθείσῃ` (`G530` + `G3860`) marks the apostolic gospel as a completed deposit handed down once for all—preserved, never reinvented.",
      },
      {
        tag: "Doxology · Aptaistous",
        detail:
          "In Jude 24, `ἀπταίστους` (`G679`, NT hapax) describes a sure-footed horse that never stumbles—God's keeping power holds up what our hands defend.",
      },
    ],
    cognates: [
      {
        language: "Classical Greek",
        term: "aptaistos",
        meaning: "sure-footed, un-stumbling (used of warhorses and runners)",
      },
      {
        language: "Greek Athletics",
        term: "epagōnizomai",
        meaning: "exert full athletic effort fighting over a prize",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the New Testament hapax infinitive in Jude 1:3 commanding believers to wrestle earnestly for the apostolic faith.",
      targetStrongs: "G1864",
      explanation:
        "Correct! `ἐπαγωνίζεσθαι` (*epagōnizomai*, `G1864`) calls for energetic, steadfast defense—balanced by Jude 24's promise that God Himself keeps us from falling.",
    },
  },

  // ── 423 ───────────────────────────────────────────────────────────────────
  "sch-rev-1-pantokrator": {
    focalVerse: { bookCode: "REV", chapter: 1, verse: 8 },
    discoveryHook:
      "Every Greek student knows the preposition 'apo' must take a genitive case—yet John deliberately breaks that rule to leave God's name frozen in the nominative. The broken grammar declares that the 'I AM' never bends to fit human syntax, and He holds sovereign rule as Pantokratōr.",
    grammarPoints: [
      {
        tag: "Solecism · Apo Ho Ōn",
        detail:
          "In Rev 1:4, `ἀπὸ ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος` forces a nominative participle after `ἀπό`, echoing Exod 3:14 LXX (`ὁ ὤν`) as an uninflected divine name.",
      },
      {
        tag: "Temporal Twist · Ho Erchomenos",
        detail:
          "Instead of writing 'will be' (*esomenos*), John writes `ὁ ἐρχόμενος` ('the One who is coming'). Eternity is not abstract permanence—it is arriving in person.",
      },
      {
        tag: "Title · Pantokratōr",
        detail:
          "`παντοκράτωρ` (`G3841`) renders Hebrew *YHWH Ṣǝḇāʾôṯ* and *ʾĒl Šadday* in the LXX, occurring 9 times in Revelation versus just once in the rest of the NT (2 Cor 6:18).",
      },
    ],
    witnessCard: {
      verseRef: "Rev 1:4",
      cruxTitle: "Intentional Solecism vs. Scribal Smoothing",
      columns: [
        {
          witness: "NA28 (א, A, C)",
          reading: "ἀπὸ ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος",
          dir: "ltr",
          translation: "from the-One-Who-Is and Who-Was and Who-Is-Coming",
          note: "Deliberately violates case agreement after `ἀπό` to preserve the sacred name as indeclinable.",
        },
        {
          witness: "LXX Exodus 3:14",
          reading: "ἐγώ εἰμι ὁ ὤν",
          dir: "ltr",
          translation: "I AM THE ONE WHO IS",
          note: "John lifts the nominative `ὁ ὤν` verbatim so Greek ears immediately hear the burning bush.",
        },
        {
          witness: "Some Later Minuscules",
          reading: "ἀπὸ τοῦ ὄντος / ἀπὸ θεοῦ",
          dir: "ltr",
          translation: "from the One who is (grammatically smoothed)",
          note: "Copyists attempted to repair John's 'error,' inadvertently erasing the intentional theological shock.",
        },
      ],
      verdict:
        "By the principle of the harder reading, `ἀπὸ ὁ ὤν` is undeniably original: John freezes God's Exod 3:14 name above even Greek grammar.",
    },
    diagram: {
      kind: "meter",
      title: "Alpha to Omega: Eternal Name Frame (Rev 1:4–8)",
      rows: [
        {
          badge: "PRESENT",
          ref: "Rev 1:4, 8",
          script: "ὁ ὤν",
          dir: "ltr",
          text: "The One who IS — Exod 3:14 burning-bush reality",
          barWeight: 3,
        },
        {
          badge: "PAST",
          ref: "Rev 1:4, 8",
          script: "ὁ ἦν",
          dir: "ltr",
          text: "The One who WAS — Creator & covenant Lord",
          barWeight: 3,
        },
        {
          badge: "COMING",
          ref: "Rev 1:4, 8",
          script: "ὁ ἐρχόμενος",
          dir: "ltr",
          text: "The One who IS COMING — active return in glory",
          barWeight: 4,
        },
        {
          badge: "SOVEREIGN",
          ref: "Rev 1:8",
          script: "ὁ παντοκράτωρ",
          dir: "ltr",
          text: "The Almighty — LXX title for YHWH of Hosts",
          barWeight: 5,
        },
      ],
      takeaway:
        "John's intentional solecism turns the opening greeting into a roaring statement that Rome answers to the unchanging Almighty.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek phrase from Rev 1:4–8 to its Old Testament root or grammar role.",
      pairs: [
        { left: "ἀπὸ ὁ ὤν", right: "Intentional solecism preserving Exod 3:14" },
        { left: "ὁ ἐρχόμενος", right: "Uses 'coming' instead of 'will be'" },
        { left: "παντοκράτωρ", right: "LXX rendering of YHWH of Hosts" },
        { left: "τὸ Ἄλφα καὶ τὸ Ὦ", right: "Totality spanning first to last letter" },
      ],
      explanation:
        "Brilliant! John wrote apocalypse Greek on purpose so every listener would feel the unbendable weight of God's name.",
    },
  },

  // ── 424 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-1-vision": {
    focalVerse: { bookCode: "REV", chapter: 1, verse: 18 },
    discoveryHook:
      "John's vision of the risen Jesus is not a random fantasy collage—it fuses two Old Testament giants onto one Person. High-priest robes from Exodus, Ancient-of-Days hair from Daniel 7, and bronze glory from Daniel 10 all meet the One holding Death's keys.",
    grammarPoints: [
      {
        tag: "Priestly Garb · Podērē",
        detail:
          "`ποδήρη` (`G4158`, v. 13) denotes a floor-length tunic used in the LXX specifically for the High Priest's robe (Exod 28:4), patrolling seven golden menorah lampstands.",
      },
      {
        tag: "Dan 7 + Dan 10 Fusion",
        detail:
          "White-wool hair (v. 14) belongs to the Ancient of Days in Dan 7:9, while bronze feet, blazing eyes, and roaring voice (vv. 14–15) mirror the heavenly messenger of Dan 10:5–6.",
      },
      {
        tag: "Present · Echō tas Kleis",
        detail:
          "`ἔχω τὰς κλεῖς` (`G2807`, v. 18) puts total authority over Death and Hades permanently in Jesus' hand—after His own death (`ἐγενόμην νεκρός`) and living victory (`ζῶν εἰμι`).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Old Testament Streams Fused in Rev 1:13–18",
      rows: [
        {
          badge: "EXOD 28",
          ref: "Rev 1:13",
          script: "ποδήρη",
          dir: "ltr",
          text: "Long robe & gold chest-sash — High Priest among lampstands",
          barWeight: 3,
        },
        {
          badge: "DAN 7:9",
          ref: "Rev 1:14",
          script: "ὡς ἔριον",
          dir: "ltr",
          text: "Hair white like wool & snow — Ancient of Days glory",
          barWeight: 4,
        },
        {
          badge: "DAN 10:6",
          ref: "Rev 1:15",
          script: "χαλκολιβάνῳ",
          dir: "ltr",
          text: "Furnace bronze feet, fire eyes, many-waters voice",
          barWeight: 4,
        },
        {
          badge: "ISA 44:6",
          ref: "Rev 1:17–18",
          script: "ὁ πρῶτος καὶ ὁ ἔσχατος",
          dir: "ltr",
          text: "First & Last holding keys of Death and Hades",
          barWeight: 5,
        },
      ],
      takeaway:
        "Every feature in Rev 1:12–18 is a hyperlinked Old Testament claim: Jesus stands as eternal God, High Priest, and conqueror of the grave.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the plural Greek noun in Rev 1:18 showing Jesus' total control over unlocking and closing Death and Hades.",
      targetStrongs: "G2807",
      explanation:
        "Yes! `κλεῖς` (*kleis*, `G2807`) proves Death and Hades are no longer rival tyrants—their keys hang on Christ's belt.",
    },
  },

  // ── 425 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-2-stone": {
    focalVerse: { bookCode: "REV", chapter: 2, verse: 17 },
    discoveryHook:
      "Every promise to the overcomer flips a local city trophy upside down. To Pergamum—famed for pagan banquets and courtrooms—Jesus offers hidden manna and a white stone bearing a personal new name.",
    grammarPoints: [
      {
        tag: "Greek · Psēphon Leukēn",
        detail:
          "`ψῆφον λευκήν` (`G5586` + `G3022`) served three vivid ancient roles: a jury's acquittal ballot, a victor's banquet admission token, and a signed amulet stone.",
      },
      {
        tag: "Dative · Tō Nikōnti",
        detail:
          "`τῷ νικῶντι` (`G3528`, present active participle) describes ongoing faithful endurance across all seven letters—overcoming by loyalty, not violence.",
      },
      {
        tag: "Eden Link · Rev 2:7",
        detail:
          "`ἐκ τοῦ ξύλου τῆς ζωῆς` in `τῷ παραδείσῳ` (`G3857`) reopens Gen 3:22's guarded garden—Jesus grants back what Adam forfeited.",
      },
    ],
    cognates: [
      {
        language: "Persian → LXX",
        term: "paradeisos",
        meaning: "walled royal pleasure garden (used in LXX Gen 2:8 for Eden)",
      },
      {
        language: "Roman Law",
        term: "tessera / psēphos",
        meaning: "engraved pebble granting acquittal or entry to a royal feast",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek noun in Rev 2:17 representing the acquittal pebble and royal-banquet ticket given to the overcomer.",
      targetStrongs: "G5586",
      explanation:
        "Right! `ψῆφον` (*psēphon*, `G5586`) gives us English 'psephology' (study of voting)—here signifying Christ's personal verdict of acquittal and intimate welcome.",
    },
  },

  // ── 426 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-3-laodicea": {
    focalVerse: { bookCode: "REV", chapter: 3, verse: 16 },
    discoveryHook:
      "Archaeology flips Laodicea's famous 'lukewarm' warning into pure engineering clarity. Neighboring Hierapolis boasted healing hot springs and Colossae had crisp cold streams, yet water piped six miles into Laodicea arrived tepid, chalky, and nauseating.",
    grammarPoints: [
      {
        tag: "Hapax · Chliaros",
        detail:
          "`χλιαρός` (`G5513`) occurs only here in the New Testament. Jesus isn't praising cold hostility over warmth—both hot (healing) and cold (refreshing) are useful, whereas lukewarm water makes you gag.",
      },
      {
        tag: "Title · Hē Archē",
        detail:
          "`ἡ ἀρχὴ τῆς κτίσεως` (`G746`, v. 14) means Originator, Ruler, or Source of God's creation (echoing Col 1:15–18), never 'first created thing.'",
      },
      {
        tag: "Local Irony · v. 18",
        detail:
          "Laodicea was famous for banks (gold), glossy black wool (clothing), and Phrygian eye-salve (`κολλούριον`, `G2854`, NT hapax)—Jesus tells them to buy real wealth, white robes, and true sight from Him.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Laodicea's Three Civic Boasts vs. Christ's Remedies (Rev 3:17–18)",
      rows: [
        {
          badge: "BANKING",
          ref: "Rev 3:18",
          script: "χρυσίον πεπυρωμένον",
          dir: "ltr",
          text: "Proud of wealth → buy fire-refined gold from Christ",
          barWeight: 3,
        },
        {
          badge: "BLACK WOOL",
          ref: "Rev 3:18",
          script: "ἱμάτια λευκά",
          dir: "ltr",
          text: "Proud of dark tunics → receive white garments covering shame",
          barWeight: 3,
        },
        {
          badge: "PHRYGIAN SALVE",
          ref: "Rev 3:18",
          script: "κολλύριον",
          dir: "ltr",
          text: "Proud of eye-powder → anoint eyes so you truly see",
          barWeight: 3,
        },
      ],
      takeaway:
        "Even the harsh rebuke carries fierce affection (`οὓς ἐὰν φιλῶ`, v. 19), closing with an open-door dinner invitation (`δειπνήσω`, v. 20).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Laodicean reference in Rev 3:14–20 to its historical setting.",
      pairs: [
        { left: "χλιαρός", right: "Tepid limestone aqueduct water" },
        { left: "χρυσίον πεπυρωμένον", right: "Counters Laodicea's banking pride" },
        { left: "κολλύριον", right: "Counters famous Phrygian eye-salve" },
        { left: "ἡ ἀρχὴ τῆς κτίσεως", right: "Sovereign Originator of creation" },
      ],
      explanation:
        "Spot on! Reading Rev 3 against real first-century pipes, banks, wool, and medicine transforms the letter from vague scolding into razor-sharp love.",
    },
  },

  // ── 427 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-4-thronos": {
    focalVerse: { bookCode: "REV", chapter: 4, verse: 8 },
    discoveryHook:
      "Before a single judgment seal breaks, Revelation drags the curtain open to reveal one stubborn anchor word. 'Throne' pounds across chapter 4 fourteen times in eleven verses—proving Rome never sat at the center of the universe.",
    grammarPoints: [
      {
        tag: "Imperfect · Ekeito",
        detail:
          "`ἔκειτο` (`G2749`, v. 2) depicts the throne already standing firmly in place before John ever stepped through the open door.",
      },
      {
        tag: "Emerald · Iris",
        detail:
          "`ἶρις` (`G2463`, v. 3) encircles the throne in emerald light, recalling Gen 9's rainbow covenant pledge—mercy frames every coming judgment.",
      },
      {
        tag: "Trisagion · Isa 6:3",
        detail:
          "`ἅγιος ἅγιος ἅγιος` (`G40`, v. 8) lifts Isaiah's triple-holiness song and attaches Revelation's divine temporal title (`ὁ ἦν καὶ ὁ ὢν καὶ ὁ ἐρχόμενος`).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Thronos Density Across Revelation 4 (14× in 11 Verses)",
      rows: [
        {
          badge: "vv. 2–3",
          ref: "Rev 4:2–3",
          script: "θρόνος ἔκειτο",
          dir: "ltr",
          text: "3× — Sovereign throne standing, ringed by emerald rainbow",
          barWeight: 3,
        },
        {
          badge: "v. 4",
          ref: "Rev 4:4",
          script: "εἴκοσι τέσσαρες θρόνοι",
          dir: "ltr",
          text: "3× — Twenty-four elders on surrounding thrones",
          barWeight: 3,
        },
        {
          badge: "vv. 5–6",
          ref: "Rev 4:5–6",
          script: "ἐκ / ἐνώπιον / κύκλῳ",
          dir: "ltr",
          text: "4× — Lightning, seven torches, glassy sea, living creatures",
          barWeight: 4,
        },
        {
          badge: "vv. 9–10",
          ref: "Rev 4:9–10",
          script: "βάλουσιν τοὺς στεφάνους",
          dir: "ltr",
          text: "4× — Elders fall and cast crowns before the throne",
          barWeight: 4,
        },
      ],
      takeaway:
        "Everything in Revelation orbits one immovable chair: `θρόνος` dominates chapter 4 and appears ~47 times across the book.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek element in Rev 4:2–10 to its theological message.",
      pairs: [
        { left: "θρόνος (×14)", right: "God, not Caesar, rules history" },
        { left: "ἔκειτο", right: "Already firmly standing set" },
        { left: "ἶρις", right: "Genesis 9 mercy framing the throne" },
        { left: "ἅγιος ×3", right: "Isaiah 6:3 superlative holiness" },
      ],
      explanation:
        "Well done! Worship establishes the true axis of reality before history's hard chapters begin.",
    },
  },

  // ── 428 ───────────────────────────────────────────────────────────────────
  "sch-w6-rev-5-arnion": {
    focalVerse: { bookCode: "REV", chapter: 5, verse: 6 },
    discoveryHook:
      "John hears an announcement about the conquering Lion of Judah, then turns around and sees a slaughtered little Lamb still standing upright. Two verbs collide right inside verse 6—permanently scarred by sacrifice, yet alive at the dead center of the throne.",
    grammarPoints: [
      {
        tag: "Diminutive · Arnion",
        detail:
          "`ἀρνίον` (`G721`, 28× in Revelation) is the diminutive form ('little/tender lamb'), contrasting sharply with the terrifying horned beasts of Rome—notice it is distinct from John 1:29's *amnos*.",
      },
      {
        tag: "Perfect Pair · Hestēkos & Esphagmenon",
        detail:
          "`ἑστηκός` (perfect active, standing!) collides with `ὡς ἐσφαγμένον` (`G4969`, perfect passive, having been slain). The marks stay permanent, yet life prevails.",
      },
      {
        tag: "Fullness · Hepta",
        detail:
          "Seven horns (complete omnipotent power) and seven eyes (complete Spirit omniscience) prove the humble Lamb exercises God's own fullness.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 5:9",
      cruxTitle: "Purchased 'Us' vs. 'People From Every Tribe'",
      columns: [
        {
          witness: "NA28 (A, 046)",
          reading: "ἠγόρασας τῷ θεῷ ἐν τῷ αἵματί σου ἐκ πάσης φυλῆς",
          dir: "ltr",
          translation: "You purchased for God by Your blood [some] from every tribe",
          note: "No pronoun 'us' here; aligns with `αὐτούς` ('them') in v. 10 as the elders speak objectively for all the redeemed.",
        },
        {
          witness: "TR / א / Byzantine",
          reading: "ἠγόρασας ἡμᾶς τῷ θεῷ",
          dir: "ltr",
          translation: "You purchased us for God",
          note: "Later liturgical copying added `ἡμᾶς` ('us') so congregations could sing v. 9 directly in the first person.",
        },
      ],
      verdict:
        "External evidence in Codex A and internal consistency with v. 10 (`αὐτούς`, 'them') favor reading Rev 5:9 without `ἡμᾶς`—the Lamb buys a global family from every nation.",
    },
    diagram: {
      kind: "meter",
      title: "The Sevenfold Doxology of the Lamb (Rev 5:12)",
      rows: [
        { badge: "1 · POWER", ref: "Rev 5:12", script: "δύναμιν", dir: "ltr", text: "Sovereign capability", barWeight: 3 },
        { badge: "2 · RICHES", ref: "Rev 5:12", script: "πλοῦτον", dir: "ltr", text: "Unsearchable wealth", barWeight: 3 },
        { badge: "3 · WISDOM", ref: "Rev 5:12", script: "σοφίαν", dir: "ltr", text: "Cosmic wisdom", barWeight: 3 },
        { badge: "4 · STRENGTH", ref: "Rev 5:12", script: "ἰσχύν", dir: "ltr", text: "Inherent might", barWeight: 3 },
        { badge: "5 · HONOR", ref: "Rev 5:12", script: "τιμήν", dir: "ltr", text: "Royal veneration", barWeight: 3 },
        { badge: "6 · GLORY", ref: "Rev 5:12", script: "δόξαν", dir: "ltr", text: "Radiant majesty", barWeight: 3 },
        { badge: "7 · BLESSING", ref: "Rev 5:12", script: "εὐλογίαν", dir: "ltr", text: "Eternal praise (7 = fullness)", barWeight: 3 },
      ],
      takeaway:
        "Seven attributes—the biblical number of perfection—are poured on the slaughtered Lamb right alongside the One seated on the throne (v. 13).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the perfect passive participle in Rev 5:6 declaring that the standing Lamb still bears the permanent marks of having been slaughtered.",
      targetStrongs: "G4969",
      explanation:
        "Yes! `ἐσφαγμένον` (*esphagmenon*, `G4969`) is perfect passive—the cross is not erased in heaven; it stands forever as the badge of Christ's victory.",
    },
  },

  // ── 429 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-6-edothe": {
    focalVerse: { bookCode: "REV", chapter: 6, verse: 8 },
    discoveryHook:
      "Most readers shudder at the Four Horsemen and miss the quietest reassuring verb in the chapter. Four times, Greek `edothē`—'it was given'—keeps conquest, war, and even pale Death tightly on God's leash.",
    grammarPoints: [
      {
        tag: "Divine Passive · Edothē",
        detail:
          "`ἐδόθη` (`G1325`, aorist passive, vv. 2, 4 [2×], 8) leaves the giver unstated because Jewish reverent style points upward to God. Nothing rides without permission.",
      },
      {
        tag: "Hard Limit · To Tetarton",
        detail:
          "Death and Hades receive restricted jurisdiction—only `τὸ τέταρτον` (one fourth) of the earth, never unchecked global dominion.",
      },
      {
        tag: "Economic Echo · v. 6",
        detail:
          "A full day's wage (`δηνάριος`) buys just a quart of wheat, yet the voice spares oil and wine—famine is strictly rationed, never random chaos.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Horsemen Restrained by Edothē ('It Was Given')",
      rows: [
        {
          badge: "SEAL 1 · v. 2",
          ref: "Rev 6:2",
          script: "ἐδόθη αὐτῷ στέφανος",
          dir: "ltr",
          text: "White horse — a crown 'was given' to conquer",
          barWeight: 3,
        },
        {
          badge: "SEAL 2 · v. 4a",
          ref: "Rev 6:4",
          script: "ἐδόθη αὐτῷ λαβεῖν",
          dir: "ltr",
          text: "Red horse — permission 'was given' to take peace",
          barWeight: 3,
        },
        {
          badge: "SEAL 2 · v. 4b",
          ref: "Rev 6:4",
          script: "ἐδόθη αὐτῷ μάχαιρα",
          dir: "ltr",
          text: "Red horse — a great sword 'was given' to him",
          barWeight: 3,
        },
        {
          badge: "SEAL 4 · v. 8",
          ref: "Rev 6:8",
          script: "ἐδόθη αὐτοῖς ἐξουσία",
          dir: "ltr",
          text: "Pale horse — authority 'was given' over only 1/4",
          barWeight: 4,
        },
      ],
      takeaway:
        "History's fiercest powers never steal the reins from the Lamb; every horseman waits for a divine passive before taking a single stride.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each feature in Rev 6:1–8 to how it reveals God's sovereignty.",
      pairs: [
        { left: "ἐδόθη (×4)", right: "Divine passive: evil only acts by leave" },
        { left: "τὸ τέταρτον", right: "Strict cap placed on Death and Hades" },
        { left: "δηνάριος / χοῖνιξ", right: "Severe inflation yet measured restraint" },
        { left: "τὸ ἀρνίον ἀνοίγει", right: "The Lamb Himself breaks every seal" },
      ],
      explanation:
        "Spot on! Even dark chapters in Revelation preach pastoral peace: evil is real, fierce, and completely on a leash.",
    },
  },

  // ── 430 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-7-skenosei": {
    focalVerse: { bookCode: "REV", chapter: 7, verse: 15 },
    discoveryHook:
      "Just as John heard a Lion and saw a Lamb in chapter 5, here he hears a counted army and turns to see an uncountable global crowd. Then heaven breaks every rule of geometry by turning the Lamb into their Shepherd and pitching God's tent right over them.",
    grammarPoints: [
      {
        tag: "Future Verb · Skēnōsei",
        detail:
          "`σκηνώσει ἐπ’ αὐτούς` (`G4637`, v. 15) evokes the Hebrew *Šǝḵînāh* / tabernacle (*miškān*) and John 1:14 (`ἐσκήνωσεν`)—God literally camps over His people for shelter.",
      },
      {
        tag: "Paradox · Lamb-Shepherd",
        detail:
          "`τὸ ἀρνίον ... ποιμανεῖ αὐτούς` (`G721` + `G4165`, v. 17) calls the Lamb the Shepherd, echoing Psalm 23 and leading the flock to living springs.",
      },
      {
        tag: "Contrast · Washed White",
        detail:
          "`ἐλεύκαναν ... ἐν τῷ αἵματι` (v. 14): ordinary blood stains linen red, yet the Lamb's blood bleaches stained robes radiant white.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 7:16–17",
      cruxTitle: "Prophetic Echoes: Isa 49:10 & Isa 25:8",
      columns: [
        {
          witness: "MT Isaiah 25:8",
          reading: "וּמָחָה אֲדֹנָי יְהוִה דִּמְעָה מֵעַל כָּל־פָּנִים",
          dir: "rtl",
          translation: "And Lord YHWH will wipe away tears from all faces",
          note: "Promise at the end of Isaiah's mountain banquet after swallowing death forever.",
        },
        {
          witness: "LXX Isaiah 49:10",
          reading: "οὐ πεινάσουσιν οὐδὲ διψήσουσιν",
          dir: "ltr",
          translation: "They shall not hunger nor thirst",
          note: "Isaiah's Second-Exodus return song promising springs and zero scorching heat.",
        },
        {
          witness: "Revelation 7:16–17",
          reading: "ἐξαλείψει ὁ θεὸς πᾶν δάκρυον ἐκ τῶν ὀφθαλμῶν αὐτῶν",
          dir: "ltr",
          translation: "God will wipe away every tear from their eyes",
          note: "John fuses both Isaiah prophecies into one tender closing promise fulfilled by the Lamb.",
        },
      ],
      verdict:
        "John intentionally weaves Hebrew Isa 25:8 and LXX Isa 49:10 together, revealing the great multitude's rescue as the ultimate Exodus.",
    },
    diagram: {
      kind: "chiasm",
      title: "Shelter, Shepherd & Every Tear Wiped (Rev 7:9–17)",
      lines: [
        { tier: "A", indent: 0, ref: "Rev 7:9–10", text: "Multitude before throne shouting salvation to the Lamb" },
        { tier: "B", indent: 1, ref: "Rev 7:13–14", text: "Robes washed white in the blood of the Lamb" },
        {
          tier: "C",
          indent: 2,
          ref: "Rev 7:15",
          text: "The Throne-Sitter pitches His tent (`skēnōsei`) over them",
          isPivot: true,
        },
        { tier: "B'", indent: 1, ref: "Rev 7:16", text: "No hunger, no thirst, no scorching heat (Isa 49:10)" },
        { tier: "A'", indent: 0, ref: "Rev 7:17", text: "Lamb shepherds to springs; God wipes every tear (Isa 25:8)" },
      ],
      takeaway:
        "God's dwelling presence (`skēnōsei`) forms the protective center between washed past sorrow and tear-free eternal rest.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the future verb in Rev 7:15 echoing John 1:14 to promise that God will spread His tabernacle tent over His people.",
      targetStrongs: "G4637",
      explanation:
        "Yes! `σκηνώσει` (*skēnōsei*, `G4637`) connects the Sinai tabernacle, the incarnation ('dwelt/tented among us'), and New Creation shelter in one family of words.",
    },
  },

  // ── 431 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-11-aorist": {
    focalVerse: { bookCode: "REV", chapter: 11, verse: 15 },
    discoveryHook:
      "Handel's Messiah turned this verse into thunder, yet the Greek verb surprises nearly every listener. John uses the past-tense aorist—'has become'—treating Christ's universal kingdom as an already-filed fact in heaven's ledger.",
    grammarPoints: [
      {
        tag: "Prophetic Aorist · Egeneto",
        detail:
          "`ἐγένετο` (`G1096`, aorist indicative) mirrors Hebrew's prophetic perfect: a future triumph so guaranteed by God's oath that heaven announces it as accomplished history.",
      },
      {
        tag: "Singular · Hē Basileia",
        detail:
          "John writes singular `ἡ βασιλεία τοῦ κόσμου` ('THE kingdom of the world'), not plural kingdoms—all rival empires collapse into one undivided reign belonging to 'our Lord and His Christ.'",
      },
      {
        tag: "Psalm 2 Echo · v. 18",
        detail:
          "`τὰ ἔθνη ὠργίσθησαν` ('the nations were enraged') pulls directly from Ps 2:1, framing final judgment as the moment Psalm 2's Anointed King finally collects His inheritance.",
      },
    ],
    cognates: [
      {
        language: "Biblical Hebrew",
        term: "qātal (prophetic perfect)",
        meaning: "past-form verb declaring an unshakable future decree (e.g., Isa 9:6)",
      },
      {
        language: "Aramaic (Dan 7:14)",
        term: "šolṭān ʿālam",
        meaning: "everlasting dominion echoing 'forever and ever' (`eis tous aiōnas`)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the aorist verb in Rev 11:15 announcing that the world's kingdom has already shifted to our Lord and His Christ.",
      targetStrongs: "G1096",
      explanation:
        "Correct! `ἐγένετο` (*egeneto*, `G1096`) acts as a prophetic aorist—treating Christ's future victory as settled fact in heaven.",
    },
  },

  // ── 432 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-12-kategor": {
    focalVerse: { bookCode: "REV", chapter: 12, verse: 10 },
    discoveryHook:
      "The ancient accuser once marched day and night inside heaven's courtroom reading charges against believers, just like in Job 1 and Zechariah 3. Then the blood of the Lamb broke his case, and heaven permanently evicted him from the docket.",
    grammarPoints: [
      {
        tag: "Loanword · Katēgōr",
        detail:
          "`ὁ κατήγωρ` (Codex A spelling behind `G2725`) was borrowed through rabbinic Aramaic from Greek *katēgoros*, turning 'Satan' (Hebrew *śāṭān*, prosecutor) into a vivid courtroom title.",
      },
      {
        tag: "Aorist Pass · Eblēthē",
        detail:
          "`ἐβλήθη` (`G906`, repeated 5× in vv. 9–13) stresses decisive eviction from heaven's court—a disbarred prosecutor can no longer file charges upstairs.",
      },
      {
        tag: "Victory Formula · v. 11",
        detail:
          "`ἐνίκησαν` (`G3528`, aorist active) names three quiet weapons: the Lamb's blood, faithful testimony (`μαρτυρίας`), and willingness to die rather than compromise.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 12:10",
      cruxTitle: "Aramaicized Loanword `κατήγωρ` vs. Standard `κατήγορος`",
      columns: [
        {
          witness: "Codex A / NA28",
          reading: "ὁ κατήγωρ τῶν ἀδελφῶν ἡμῶν",
          dir: "ltr",
          translation: "the accuser (*katēgōr*) of our brothers",
          note: "Preserves the rare colloquial/rabbinic Aramaic form (*qaṭêgōr*), a stunning Semitic fingerprint in John's prose.",
        },
        {
          witness: "א, C, Byz / TR",
          reading: "ὁ κατήγορος τῶν ἀδελφῶν ἡμῶν",
          dir: "ltr",
          translation: "the accuser (*katēgoros*) of our brothers",
          note: "Replaces the unusual loanword with the standard textbook Greek noun familiar to scribes.",
        },
      ],
      verdict:
        "Scholars strongly favor `κατήγωρ` in Codex A—no scribe would invent an irregular rabbinic loanword out of standard `κατήγορος`.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each courtroom or victory term in Rev 12:9–11 to its meaning.",
      pairs: [
        { left: "κατήγωρ", right: "Prosecutor loanword echoing Hebrew śāṭān" },
        { left: "ἐβλήθη", right: "Thrown out / permanently disbarred" },
        { left: "ἐνίκησαν", right: "Conquered by blood and witness" },
        { left: "ἄχρι θανάτου", right: "Fearless even unto death" },
      ],
      explanation:
        "Nailed it! Calvary stripped the prosecutor of standing before God—his accusations are now thrown out of court.",
    },
  },

  // ── 433 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-13-gematria": {
    focalVerse: { bookCode: "REV", chapter: 13, verse: 18 },
    discoveryHook:
      "Ancient Hebrew and Greek used alphabet letters as numbers, turning names into coded sums known as gematria. A startling third-century papyrus fragment reads 616 instead of 666—and both numbers spell the exact same Roman emperor once you drop one final Hebrew letter.",
    grammarPoints: [
      {
        tag: "Gematria · Psēphisatō",
        detail:
          "`ψηφισάτω` (`G5585`, aorist imperative, rare in NT) means 'calculate with pebbles/counters,' inviting first-century readers to sum a name's letter-values.",
      },
      {
        tag: "Hebrew · Nerōn vs. Nerō",
        detail:
          "Transliterating Greek *Nerōn Kaisar* into Hebrew (`נרון קסר`) adds to **666**. Transliterating Latin *Nero Caesar* (`נרו קסר`, without the final `ן` = 50) adds to **616**.",
      },
      {
        tag: "Symbol · Triple Six",
        detail:
          "Beside `666` as Nero gematria, three sixes also embody *arithmos anthrōpou* (human imperfection falling short of seven's divine perfection every single digit).",
      },
    ],
    witnessCard: {
      verseRef: "Rev 13:18",
      cruxTitle: "The Famous 666 vs. 616 Manuscript Variant",
      columns: [
        {
          witness: "𝔓47, א, A, NA28",
          reading: "χξςʹ (ἑξακόσιοι ἑξήκοντα ἕξ)",
          dir: "ltr",
          translation: "666",
          note: "Greek *Nerōn Kaisar* in Hebrew (`נרון קסר`): 50+200+6+50+100+60+200 = **666**. Standard overwhelming reading.",
        },
        {
          witness: "𝔓115 (P.Oxy. 4499), Codex C",
          reading: "χιςʹ (ἑξακόσιοι δέκα ἕξ)",
          dir: "ltr",
          translation: "616",
          note: "One of the oldest surviving witnesses to Rev 13 (c. AD 300). Latin *Nero Caesar* in Hebrew (`נרו קסר`) = **616**.",
        },
        {
          witness: "Irenaeus (c. AD 180)",
          reading: "666 in 'all most approved ancient copies'",
          dir: "ltr",
          translation: "Notes 616 as an old variant",
          note: "Confirms both numbers circulated within a century of John—strong historical proof gematria originally pointed to Nero.",
        },
      ],
      verdict:
        "666 remains the primary reading (`𝔓47, א, A`), yet `𝔓115`'s **616** is a brilliant confirmation: only a Hebrew-spelling gematria of Nero explains why dropping one `nun` (50) shifts 666 neatly to 616.",
    },
    diagram: {
      kind: "meter",
      title: "Hebrew Gematria Sum: נרון קסר (666) vs. נרו קסר (616)",
      rows: [
        { badge: "נ (50)", script: "נ", dir: "rtl", text: "N — Nun = 50", barWeight: 50 },
        { badge: "ר (200)", script: "ר", dir: "rtl", text: "R — Resh = 200", barWeight: 200 },
        { badge: "ו (6)", script: "ו", dir: "rtl", text: "O — Vav = 6", barWeight: 18 },
        { badge: "ן (50)*", script: "ן", dir: "rtl", text: "Final N — dropped in Latin spelling → 666 − 50 = 616", barWeight: 50 },
        { badge: "ק (100)", script: "ק", dir: "rtl", text: "Q — Qof = 100", barWeight: 100 },
        { badge: "ס (60)", script: "ס", dir: "rtl", text: "S — Samekh = 60", barWeight: 60 },
        { badge: "ר (200)", script: "ר", dir: "rtl", text: "R — Resh = 200 (Total: 666 / 616)", barWeight: 200 },
      ],
      takeaway:
        "Both `666` (Greek *Nerōn Kaisar*) and `𝔓115`'s `616` (Latin *Nero Caesar*) land on the archetypal persecuting tyrant—and fall short of God's seven at every digit.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the imperative verb in Rev 13:18 meaning 'calculate with pebbles' (from the same root as the white stone in Rev 2:17).",
      targetStrongs: "G5585",
      explanation:
        "Spot on! `ψηφισάτω` (*psēphisatō*, `G5585`) shares its root with `ψῆφος` (counting pebble), calling for sober historical wisdom rather than panic.",
    },
  },

  // ── 434 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-14-euangelion": {
    focalVerse: { bookCode: "REV", chapter: 14, verse: 6 },
    discoveryHook:
      "Right between roaring beasts and bowls of wrath, Revelation flies a messenger straight overhead with the only phrase in Scripture calling the good news 'the eternal gospel.' Even at the eleventh hour, heaven broadcasts a global summons to worship the Creator.",
    grammarPoints: [
      {
        tag: "Unique Phrase · Euangelion Aiōnion",
        detail:
          "`εὐαγγέλιον αἰώνιον` (`G2098` + `G166`) appears solely in Rev 14:6 across the whole Bible, underlining that God's rescue offer never evolves into a newer gospel.",
      },
      {
        tag: "Global Scope · Quartet",
        detail:
          "`πᾶν ἔθνος καὶ φυλὴν καὶ γλῶσσαν καὶ λαόν` repeats Revelation's fourfold formula for humanity, proving judgment never precedes universal proclamation.",
      },
      {
        tag: "Beatitude · v. 13",
        detail:
          "`μακάριοι οἱ νεκροί` is the second of Revelation's seven blessings, promising weary saints rest (`ἀναπαήσονται`) from their labors (`κόπων`).",
      },
    ],
    cognates: [
      {
        language: "Roman Imperial",
        term: "euangelion",
        meaning: "public royal announcement of a new emperor's victory or birth",
      },
      {
        language: "Hebrew (Isa 40:9)",
        term: "bǝśôrāh",
        meaning: "heraldic good news announcing God's reign",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek expression from Rev 14:6–13 to its unique role.",
      pairs: [
        { left: "εὐαγγέλιον αἰώνιον", right: "Only 'eternal gospel' in the Bible" },
        { left: "ὑπομονὴ τῶν ἁγίων", right: "Patient endurance of the saints (v. 12)" },
        { left: "μακάριοι οἱ νεκροί", right: "One of seven Revelation beatitudes" },
        { left: "ἀναπαήσονται", right: "Promise of rest from hard labor" },
      ],
      explanation:
        "Well done! Mercy's herald stays aloft even in Revelation's stormiest chapters, inviting every nation to fear God and give Him glory.",
    },
  },

  // ── 435 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-15-song": {
    focalVerse: { bookCode: "REV", chapter: 15, verse: 3 },
    discoveryHook:
      "Standing beside a fiery sea of glass that mirrors the Red Sea at dawn, overcomers lift one unified anthem: the Song of Moses and of the Lamb. Not one syllable mentions the beast—the entire hymn focuses purely on God's great works and nations bowing in worship.",
    grammarPoints: [
      {
        tag: "Dual Genitive · Moses & Lamb",
        detail:
          "`τὴν ᾠδὴν Μωϋσέως ... καὶ τὴν ᾠδὴν τοῦ ἀρνίου` joins Exod 15 (first Exodus across the Red Sea) with Calvary (ultimate Exodus through Christ's blood) as one seamless salvation song.",
      },
      {
        tag: "OT Title · King of Nations",
        detail:
          "`ὁ βασιλεὺς τῶν ἐθνῶν` (`G935`, Jer 10:7) and `μεγάλα καὶ θαυμαστὰ τὰ ἔργα` (Ps 111:2; Deut 32:4) prove the song is saturated in Old Testament liturgy.",
      },
      {
        tag: "Hapax-Rare · Hosios",
        detail:
          "`μόνος ὅσιος` (`G3741`, v. 4) stresses covenantal holiness and unfailing loyalty—why every nation will come and worship.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Song of Moses & the Lamb (Rev 15:3–4)",
      lines: [
        { tier: "A", indent: 0, ref: "Rev 15:3a", text: "Great and wonderful are Your works, Lord God Almighty" },
        { tier: "B", indent: 1, ref: "Rev 15:3b", text: "Just and true are Your ways, O King of the nations" },
        {
          tier: "C",
          indent: 2,
          ref: "Rev 15:4a",
          text: "Who will not fear You and glorify Your name? For You alone are holy!",
          isPivot: true,
        },
        { tier: "B'", indent: 1, ref: "Rev 15:4b", text: "All nations will come and worship before You" },
        { tier: "A'", indent: 0, ref: "Rev 15:4c", text: "For Your righteous acts have been revealed" },
      ],
      takeaway:
        "Centered on God's unrivaled holiness (`μόνος ὅσιος`), the hymn frames both Israel's deliverance and the Lamb's victory as one story ending in global worship.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase in Rev 15:2–4 to its Old Testament echo.",
      pairs: [
        { left: "Sea of glass mixed with fire", right: "Exodus 14–15 Red Sea crossing" },
        { left: "Song of Moses and the Lamb", right: "First Exodus united with Calvary" },
        { left: "King of the nations", right: "Jeremiah 10:7 sovereign title" },
        { left: "You alone are holy (hosios)", right: "Deut 32 / Ps 86 covenant praise" },
      ],
      explanation:
        "Superb! The song proves the Old and New Testaments sing one unified harmony—without giving evil even a single line of attention.",
    },
  },

  // ── 436 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-19-hallelujah": {
    focalVerse: { bookCode: "REV", chapter: 19, verse: 6 },
    discoveryHook:
      "After disappearing from Matthew through Jude, the ancient Hebrew shout 'Hallelujah' explodes four times inside Revelation 19. The word last rang at the close of Psalm 150, returning just as Babylon falls and the wedding banquet of the Lamb begins.",
    grammarPoints: [
      {
        tag: "Hebrew Shout · Hallēlouia ×4",
        detail:
          "`ἁλληλουϊά` (`G239`) transliterates Hebrew *halǝlû-Yāh* ('Praise YHWH!'). Its only four New Testament occurrences sit in Rev 19:1, 3, 4, and 6.",
      },
      {
        tag: "Ingressive Aorist · Ebasileusen",
        detail:
          "`ἐβασίλευσεν` (`G936`, v. 6) signals decisive royal accession: 'the Lord our God the Almighty has begun to reign!'",
      },
      {
        tag: "Plural · Dikaiōmata",
        detail:
          "In v. 8, `δικαιώματα` (`G1345`) means 'righteous acts'—fine linen first *given* by grace (`ἐδόθη`, divine passive) and then lived out in faithful loyalty.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Only Four 'Hallelujahs' in the New Testament (Rev 19)",
      rows: [
        {
          badge: "1 · v. 1",
          ref: "Rev 19:1",
          script: "Ἁλληλουϊά",
          dir: "ltr",
          text: "Great multitude — Salvation, glory, and power belong to God",
          barWeight: 3,
        },
        {
          badge: "2 · v. 3",
          ref: "Rev 19:3",
          script: "Ἁλληλουϊά",
          dir: "ltr",
          text: "Second roar — Evil's judgment is final and irreversible",
          barWeight: 3,
        },
        {
          badge: "3 · v. 4",
          ref: "Rev 19:4",
          script: "Ἀμήν, ἁλληλουϊά",
          dir: "ltr",
          text: "24 elders & 4 creatures — Amen echoing Hebrew Psalm endings",
          barWeight: 4,
        },
        {
          badge: "4 · v. 6",
          ref: "Rev 19:6",
          script: "Ἁλληλουϊά",
          dir: "ltr",
          text: "Thunder & many waters — The Almighty reigns; wedding arrives",
          barWeight: 5,
        },
      ],
      takeaway:
        "Hebrew liturgy (`halǝlû-Yāh` + `ʾāmēn`) and Greek thunder (`ho pantokratōr ebasileusen`) build a crescendo straight into the Lamb's marriage supper (v. 9).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the transliterated Hebrew praise shout in Rev 19:6 appearing only four times in the entire New Testament.",
      targetStrongs: "G239",
      explanation:
        "Right! `ἁλληλουϊά` (*hallēlouia*, `G239`) returns straight from the Psalter to celebrate God's final reign and the Bride's wedding day.",
    },
  },

  // ── 437 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-19-rider": {
    focalVerse: { bookCode: "REV", chapter: 19, verse: 13 },
    discoveryHook:
      "Read verse 13 slowly: the returning King wears a blood-soaked robe before a single clash begins. His armies ride without swords, dressed in clean linen, while He conquers by the sharp Word spoken from His mouth.",
    grammarPoints: [
      {
        tag: "Perfect Pass · Bebammenon",
        detail:
          "`βεβαμμένον αἵματι` (`G911`, from *baptō*, 'dip') marks the robe as already steeped in blood prior to battle—honoring both Isa 63:3's winepress and early Christian echoes of Calvary.",
      },
      {
        tag: "Johannine Title · Ho Logos",
        detail:
          "`ὁ λόγος τοῦ θεοῦ` (`G3056`) is John's signature title (John 1:1; 1 Jn 1:1), framing the final victory as the Creator Word speaking history right.",
      },
      {
        tag: "Sovereign Title · v. 16",
        detail:
          "`βασιλεὺς βασιλέων καὶ κύριος κυρίων` overturns Persian and Roman imperial slogans, written visibly across both robe and thigh.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 19:13",
      cruxTitle: "'Dipped' (`βεβαμμένον`) vs. 'Sprinkled' (`ῥεραντισμένον`)",
      columns: [
        {
          witness: "NA28 / א¹, P, Byz, TR",
          reading: "ἱμάτιον βεβαμμένον αἵματι",
          dir: "ltr",
          translation: "a robe dipped in blood",
          note: "From `βάπτω` (immerse/dip). Emphasizes total soaking; adopted by most modern critical editions and translations.",
        },
        {
          witness: "Codex A, 046, Origen",
          reading: "ἱμάτιον περιρεραμμένον / ῥεραντισμένον αἵματι",
          dir: "ltr",
          translation: "a robe sprinkled with blood",
          note: "Harmonizes directly toward Isa 63:3's 'blood spattered on my garments' (and possibly echoes sacrificial sprinkling).",
        },
      ],
      verdict:
        "Both readings point directly back to Isa 63:3 and Calvary; `βεβαμμένον` holds the stronger early support and vivid dramatic force as the Word rides in triumph.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the perfect passive participle in Rev 19:13 meaning 'dipped' or 'soaked' (root of English 'baptize').",
      targetStrongs: "G911",
      explanation:
        "Correct! `βεβαμμένον` (*bebammenon*, `G911`) shows the King's robe already dyed in blood before the nations ever assemble.",
    },
  },

  // ── 438 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-20-book": {
    focalVerse: { bookCode: "REV", chapter: 20, verse: 12 },
    discoveryHook:
      "At the Great White Throne, earth and sky flee from God's face and two very different archives open. Multiple books expose every human deed with unsparing honesty—yet one single Book of Life holds the verdict of sheer grace.",
    grammarPoints: [
      {
        tag: "Plural vs. Singular · Biblia",
        detail:
          "`βιβλία` (plural scrolls/books of deeds, `G975`) record every life's evidence (`κατὰ τὰ ἔργα`), contrasted sharply with `ἄλλο βιβλίον`—the singular Book of Life (`τῆς ζωῆς`).",
      },
      {
        tag: "Idiom · Second Death",
        detail:
          "`ὁ θάνατος ὁ δεύτερος` (v. 14) explains the lake of fire as Death and Hades themselves being destroyed—eternal finality after physical death is abolished.",
      },
      {
        tag: "OT Echo · Dan 7:10",
        detail:
          "Daniel's Ancient-of-Days courtroom ('books were opened') merges with Exod 32:32 and Ps 69:28 (the scroll of the living), uniting absolute justice with covenant grace.",
      },
    ],
    cognates: [
      {
        language: "Aramaic (Dan 7:10)",
        term: "siprîn pǝṯîḥû",
        meaning: "court scrolls opened before the fiery throne",
      },
      {
        language: "Greek",
        term: "biblion",
        meaning: "papyrus scroll/record (source of English 'Bible')",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase from Rev 20:11–15 to its courtroom role.",
      pairs: [
        { left: "βιβλία (plural)", right: "Complete archive of human deeds" },
        { left: "τὸ βιβλίον τῆς ζωῆς", right: "Singular grace ledger of the Lamb" },
        { left: "ἔφυγεν ἡ γῆ", right: "Old creation recoils from God's glory" },
        { left: "θάνατος ὁ δεύτερος", right: "Lake of fire consuming Death and Hades" },
      ],
      explanation:
        "Clear and solemn! Deeds prove accountability, while the Lamb's singular Book of Life determines rescue.",
    },
  },

  // ── 439 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-21-kainos": {
    focalVerse: { bookCode: "REV", chapter: 21, verse: 5 },
    discoveryHook:
      "God does not toss His creation into a cosmic dumpster and buy a plastic replacement. Revelation chooses Greek `kainos`—renewed in quality—and announces, 'Behold, I make all things new,' not 'I make all new things.'",
    grammarPoints: [
      {
        tag: "Synonym · Kainos vs. Neos",
        detail:
          "`καινός` (`G2537`) emphasizes transformed, renewed quality (like restored gold), whereas *neos* simply marks chronological newness (fresh off a shelf).",
      },
      {
        tag: "Syntax · Kaina Poiō Panta",
        detail:
          "The word order `πάντα καινὰ ποιῶ` places `kaina` right beside the verb: God renews *all existing things*, redeeming creation instead of discarding it.",
      },
      {
        tag: "OT Root · Isa 65:17",
        detail:
          "`οὐρανὸν καινὸν καὶ γῆν καινήν` echoes Isa 65:17, where 'the former things' (`τὰ πρῶτα`) pass away—death, mourning, crying, and pain (`πόνος`, v. 4).",
      },
    ],
    cognates: [
      {
        language: "Greek Contrast",
        term: "neos vs. kainos",
        meaning: "neos = brand new in time; kainos = renewed/transformed in character",
      },
      {
        language: "Pauline Parallel",
        term: "kainē ktisis (2 Cor 5:17)",
        meaning: "new creation already budding inside everyone in Christ",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek adjective in Rev 21:5 expressing qualitative renewal rather than discarding creation.",
      targetStrongs: "G2537",
      explanation:
        "Yes! `καινά` (*kaina*, `G2537`) guarantees God restores and glorifies His beloved universe—sweeping away the curse while preserving His handiwork.",
    },
  },

  // ── 440 ───────────────────────────────────────────────────────────────────
  "sch-rev-21-temple": {
    focalVerse: { bookCode: "REV", chapter: 21, verse: 3 },
    discoveryHook:
      "The Bible does not end with souls floating upward into a detached cloud—it ends with heaven descending to marry earth. God pitches His permanent tabernacle right beside humanity, reversing Eden's exile forever.",
    grammarPoints: [
      {
        tag: "Sanctuary · Hē Skēnē",
        detail:
          "`ἡ σκηνὴ τοῦ θεοῦ` (`G4633`) directly fulfills Exod 25:8 and Lev 26:11–12. In Eden God walked; at Sinai He camped; in Christ He pitched a tent; now He dwells face to face forever.",
      },
      {
        tag: "Covenant Formula · v. 3",
        detail:
          "`αὐτοὶ λαοὶ αὐτοῦ ἔσονται` reprises scripture's heartbeat pledge ('I will be their God, and they will be My people')—expanded to embrace *plural* nations/peoples.",
      },
      {
        tag: "Gift · Dōrean",
        detail:
          "`δωρεάν` (`G1432`, v. 6) means 'freely, without charge'—echoing Isa 55:1's open invitation to drink from the spring of life.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 21:3",
      cruxTitle: "Plural 'Peoples' (`λαοί`) vs. Singular 'People' (`λαός`)",
      columns: [
        {
          witness: "NA28 (א, A, 046)",
          reading: "αὐτοὶ λαοὶ αὐτοῦ ἔσονται",
          dir: "ltr",
          translation: "they will be His peoples (plural)",
          note: "Astonishing plural! Widens Israel's single-nation formula to honor every tribe, tongue, and culture redeemed in Christ.",
        },
        {
          witness: "TR / Byz / P",
          reading: "αὐτὸς λαὸς αὐτοῦ ἔσται",
          dir: "ltr",
          translation: "they will be His people (singular)",
          note: "Matches familiar singular OT covenant wording (e.g., Ezek 37:27 LXX).",
        },
      ],
      verdict:
        "External support in א and A strongly favors `λαοί` (plural)—no scribe would randomly pluralize Israel's classic singular formula unless John intentionally widened the covenant tent.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term in Rev 21:2–6 to its canonical fulfillment.",
      pairs: [
        { left: "ἡ σκηνὴ τοῦ θεοῦ", right: "Permanent tabernacle (Exod 25:8)" },
        { left: "λαοὶ αὐτοῦ", right: "Plural covenant peoples of every nation" },
        { left: "δωρεάν", right: "Free living water (Isa 55:1)" },
        { left: "γέγοναν", right: "It is done! Final Alpha-Omega verdict" },
      ],
      explanation:
        "Beautifully connected! God's entire redemption arc moves downward to heal earth and bring humanity home inside His own dwelling.",
    },
  },

  // ── 441 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-21-cube": {
    focalVerse: { bookCode: "REV", chapter: 21, verse: 22 },
    discoveryHook:
      "Only one room in all of Old Testament architecture formed a perfect cube: the sealed Holy of Holies. Now John measures New Jerusalem—12,000 stadia long, wide, and high—revealing why there is no temple inside: the whole city has become the Holy of Holies.",
    grammarPoints: [
      {
        tag: "Architecture · Tetragōnos",
        detail:
          "`τετράγωνος` (`G5068`, v. 16) sets length, width, and height equal (`ἴσα`), scaling Solomon's 20×20×20 cubit inner sanctuary (1 Kgs 6:20) up to ~1,400 miles each edge.",
      },
      {
        tag: "No Temple · Naon Ouk Eidon",
        detail:
          "`ναὸν οὐκ εἶδον` (`G3485`, v. 22) removes the inner shrine because separation vanished: 'the Lord God Almighty and the Lamb *are* its temple.'",
      },
      {
        tag: "Open Gates · v. 25",
        detail:
          "`πυλῶνες ... οὐ μὴ κλεισθῶσιν` (`G2808`, emphatic double negative) means the pearl gates never lock again, as kings bring healed cultural glory inside (Isa 60:11).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Holy of Holies Scaling: Cube Across Redemption History",
      rows: [
        {
          badge: "EXOD 26",
          ref: "Exod 26:33",
          script: "10 × 10 × 10",
          dir: "ltr",
          text: "Tabernacle Most Holy Place — entered 1×/year by 1 priest",
          barWeight: 1,
        },
        {
          badge: "1 KGS 6:20",
          ref: "1 Kgs 6:20",
          script: "20 × 20 × 20",
          dir: "ltr",
          text: "Solomon's inner sanctuary — overlaid with pure gold",
          barWeight: 2,
        },
        {
          badge: "REV 21:16",
          ref: "Rev 21:16",
          script: "12,000³ stadia",
          dir: "ltr",
          text: "New Jerusalem — ~1,400 mi cube; open gates, all saints inside",
          barWeight: 6,
        },
      ],
      takeaway:
        "Architecture preaches grace: the veil tore open until the tiny golden cube swallowed the entire city and welcomed every nation inside.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each architectural detail in Rev 21:16–25 to its biblical symbol.",
      pairs: [
        { left: "12,000³ stadia cube", right: "Whole city IS the Holy of Holies" },
        { left: "144 cubit wall", right: "12 tribes × 12 apostles perfected" },
        { left: "ναὸν οὐκ εἶδον", right: "God and the Lamb replace inner walls" },
        { left: "οὐ μὴ κλεισθῶσιν", right: "Gates stand open without fear or night" },
      ],
      explanation:
        "Spot on! You cannot measure New Jerusalem as a mere blueprint—it is theology built in gold, pearl, and light.",
    },
  },

  // ── 442 ───────────────────────────────────────────────────────────────────
  "sch-w7-rev-22-face": {
    focalVerse: { bookCode: "REV", chapter: 22, verse: 3 },
    discoveryHook:
      "At the climax of 1,189 Bible chapters, three Genesis losses vanish in four quiet lines. No curse remains, the tree of life heals the nations, and redeemed servants receive what Moses himself was told no mortal could survive—they will see God's face.",
    grammarPoints: [
      {
        tag: "Hapax · Katathema",
        detail:
          "`πᾶν κατάθεμα οὐκ ἔσται ἔτι` (`G2652`, NT hapax) reverses Gen 3:17's curse and fulfills Zech 14:11—nothing remains devoted to destruction.",
      },
      {
        tag: "Healing · Therapeian",
        detail:
          "`εἰς θεραπείαν` (`G2322`, v. 2, source of English 'therapy') shows the tree of life's leaves restoring wholeness among the nations (`τῶν ἐθνῶν`).",
      },
      {
        tag: "Climax · Opsontai to Prosōpon",
        detail:
          "`ὄψονται τὸ πρόσωπον αὐτοῦ` (`G3708` + `G4383`, v. 4) flips Exod 33:20 ('no one can see My face and live') into eternal direct communion—with His name (`τὸ ὄνομα αὐτοῦ`) sealed on their foreheads.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 22:3",
      cruxTitle: "`κατάθεμα` vs. `κατανάθεμα` & Zech 14:11",
      columns: [
        {
          witness: "NA28 (א, A, C)",
          reading: "καὶ πᾶν κατάθεμα οὐκ ἔσται ἔτι",
          dir: "ltr",
          translation: "and no accursed thing will be anymore",
          note: "Rare NT hapax (`G2652`), shorter form meaning 'anything cursed / banned.'",
        },
        {
          witness: "Byzantine / TR",
          reading: "καὶ πᾶν κατανάθεμα οὐκ ἔσται ἔτι",
          dir: "ltr",
          translation: "and there shall be no more curse",
          note: "Expanded spelling influenced by the familiar LXX word `ἀνάθεμα`.",
        },
        {
          witness: "MT Zechariah 14:11",
          reading: "וְחֵרֶם לֹא יִהְיֶה־עוֹד",
          dir: "rtl",
          translation: "and there shall never again be a curse/ban (*ḥērem*)",
          note: "John directly quotes Zechariah's closing vision of healed, safe Jerusalem.",
        },
      ],
      verdict:
        "Both Greek spellings render Zechariah's Hebrew `חֵרֶם` (*ḥērem*); early uncials favor the rarer `κατάθεμα`, announcing Eden's ban is lifted forever.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the New Testament hapax noun in Rev 22:3 declaring that every trace of Eden's curse is banished forever.",
      targetStrongs: "G2652",
      explanation:
        "Yes! `κατάθεμα` (*katathema*, `G2652`) echoes Zech 14:11's end of *ḥērem*, clearing the stage for humanity to see God's face in peace.",
    },
  },

  // ── 443 ───────────────────────────────────────────────────────────────────
  "sch-w7-cap-gen-jhn": {
    focalVerse: { bookCode: "GEN", chapter: 1, verse: 1 },
    discoveryHook:
      "Lay the first three verses of Genesis directly beside the first three verses of John and watch the mirror snap shut. Both open with 'in the beginning,' both attribute creation strictly to God, and John unveils the spoken Word of Genesis 1 as a living eternal Person.",
    grammarPoints: [
      {
        tag: "Hebrew → Greek Opening",
        detail:
          "`בְּרֵאשִׁית` (`H7225`, Gen 1:1) renders verbatim as `ἐν ἀρχῇ` (`G746`, John 1:1)—yet John uses imperfect `ἦν` (was already existing!) instead of aorist 'became' (`ἐγένετο`).",
      },
      {
        tag: "Agency · Bārāʾ ↔ Di' Autou",
        detail:
          "`בָּרָא` (`H1254`) takes God alone as its subject across the Hebrew Bible; John 1:3 (`πάντα δι’ αὐτοῦ ἐγένετο`) places the Word inside that uniquely divine creative work.",
      },
      {
        tag: "Anarthrous · Theos Ēn ho Logos",
        detail:
          "In John 1:1c, qualitative `θεός` precedes the verb without the article while `ὁ λόγος` keeps it—marking the Word as fully sharing God's divine essence without blurring His personal distinction from the Father.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Canonical Mirror: Genesis 1:1–3 ↔ John 1:1–3",
      pairs: [
        {
          leftWord: "בְּרֵאשִׁית",
          leftTranslit: "bǝrēʾšîṯ",
          leftRoots: "H7225 · start of time",
          leftGloss: "opening words of creation",
          rightWord: "ἐν ἀρχῇ",
          rightTranslit: "en archē",
          rightRoots: "G746 · pre-temporal",
          rightGloss: "the Word already existed (ἦν)",
          relation: "twin opening",
          dir: "rtl",
        },
        {
          leftWord: "בָּרָא / וַיֹּאמֶר",
          leftTranslit: "bārāʾ / wayyōʾmer",
          leftRoots: "creates by speaking",
          leftGloss: "God speaks cosmos into being",
          rightWord: "ὁ λόγος",
          rightTranslit: "ho logos",
          rightRoots: "G3056 · Creator Word",
          rightGloss: "all things made through Him",
          relation: "speech → Person",
          dir: "rtl",
        },
      ],
      takeaway:
        "Genesis 1 introduces the God who speaks light; John 1 walks straight through that door to introduce the eternal Word who stepped into flesh.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew opening word in Gen 1:1–3 to its Greek partner in John 1:1–3.",
      pairs: [
        { left: "בְּרֵאשִׁית (bǝrēʾšîṯ)", right: "ἐν ἀρχῇ (en archē)" },
        { left: "בָּרָא (bārāʾ)", right: "δι’ αὐτοῦ ἐγένετο (made through Him)" },
        { left: "וַיֹּאמֶר (and He said)", right: "ὁ λόγος (the eternal Word)" },
        { left: "אוֹר (ʾôr — light)", right: "φῶς (light of humanity, Jn 1:4–5)" },
      ],
      explanation:
        "Magnificent canonical reading! Both testaments launch from one single Creator Word.",
    },
  },

  // ── 444 ───────────────────────────────────────────────────────────────────
  "sch-w7-cap-hesed-agape": {
    focalVerse: { bookCode: "EXO", chapter: 34, verse: 6 },
    discoveryHook:
      "When God introduced Himself by name to Moses at Sinai, He listed compassion, patience, loyal love, and faithfulness—the most quoted line in the Old Testament. Seven centuries after the exile, John distilled that entire self-portrait into four Greek words: God is love.",
    grammarPoints: [
      {
        tag: "Hebrew Idiom · Ereḵ ʾAppayim",
        detail:
          "`אֶרֶךְ אַפַּיִם` (`H750` + `H639`) literally means 'long of nostrils'—breathing slow before anger flares—paired with `רַחוּם` (womb-tender, related to *reḥem*, womb).",
      },
      {
        tag: "Covenant Pair · Ḥesed we-ʾEmeṯ",
        detail:
          "`חֶסֶד וֶאֱמֶת` (`H2617` + `H571`) describes steadfast covenant love bonded to rock-solid reliability—echoed verbatim in John 1:14 (`χάριτος καὶ ἀληθείας`, grace and truth).",
      },
      {
        tag: "Cross Synthesis · 1 Jn 4:10",
        detail:
          "Exod 34:7 holds mercy and justice in tension ('forgiving ... yet not leaving the guilty unpunished'). First John 4:10 resolves that tension at Calvary: God Himself becomes the `ἱλασμός`.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "God's Unchanging Self-Portrait (Exod 34:6 ↔ 1 Jn 4:8)",
      pairs: [
        {
          leftWord: "חֶסֶד",
          leftTranslit: "ḥesed",
          leftRoots: "H2617 · covenant loyalty",
          leftGloss: "abounding steadfast love to 1,000 generations",
          rightWord: "ἀγάπη",
          rightTranslit: "agapē",
          rightRoots: "G26 · self-giving love",
          rightGloss: "God is love — proven by sending His Son",
          relation: "OT → NT echo",
          dir: "rtl",
        },
        {
          leftWord: "אֱמֶת",
          leftTranslit: "ʾemeṯ",
          leftRoots: "H571 · firmness / truth",
          leftGloss: "unfailing faithfulness honoring justice",
          rightWord: "ἱλασμός",
          rightTranslit: "hilasmos",
          rightRoots: "G2434 · justice met",
          rightGloss: "mercy and justice kiss at the cross",
          relation: "tension resolved",
          dir: "rtl",
        },
      ],
      takeaway:
        "There is no harsh 'OT God' versus kind 'NT God': Exod 34:6 and 1 Jn 4:8–10 reveal the exact same loving, holy Redeemer.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Exod 34:6 to its vivid image or New Testament fulfillment.",
      pairs: [
        { left: "רַחוּם (raḥûm)", right: "Womb-deep parental tenderness" },
        { left: "אֶרֶךְ אַפַּיִם", right: "Literally 'long-nosed' — slow to anger" },
        { left: "חֶסֶד (ḥesed)", right: "Covenant love fulfilled in agapē" },
        { left: "אֱמֶת (ʾemeṯ)", right: "Truthful reliability (alētheia)" },
      ],
      explanation:
        "Exactly right! Knowing the Hebrew roots dissolves every false divide between the Old and New Testaments.",
    },
  },

  // ── 445 ───────────────────────────────────────────────────────────────────
  "sch-w7-cap-isa-1pe": {
    focalVerse: { bookCode: "1PE", chapter: 2, verse: 24 },
    discoveryHook:
      "Seven hundred years vanish in a single Greek sentence. Peter reads Isaiah 53 through the Septuagint translation and drapes its sacrificial verbs directly around Jesus on the wooden cross.",
    grammarPoints: [
      {
        tag: "Cultic Verb · Anēnenken",
        detail:
          "`ἀνήνεγκεν` (`G399`, 'carried up') echoes Isa 53:12 LXX, casting Jesus' cross as a priest carrying an offering straight onto the altar (`ἐπὶ τὸ ξύλον`, wood/tree, Deut 21:23).",
      },
      {
        tag: "Singular · Tō Mōlōpi",
        detail:
          "`τῷ μώλωπι` (`G3468`, singular!) quotes Isa 53:5 LXX verbatim—literally 'by His *welt/bruise* you were healed (`ἰάθητε`).'",
      },
      {
        tag: "Pastoral Arc · v. 25",
        detail:
          "`πλανώμενα` (wandering sheep, Isa 53:6 LXX) returns to `ποιμένα καὶ ἐπίσκοπον` (Shepherd and Overseer)—forgiveness brings rebels home to safety.",
      },
    ],
    witnessCard: {
      verseRef: "Isa 53:5 / 1 Pet 2:24",
      cruxTitle: "One Bruise Across Hebrew, Qumran, LXX & Peter",
      columns: [
        {
          witness: "MT Isaiah 53:5",
          reading: "וּבַחֲבֻרָתוֹ נִרְפָּא־לָנוּ",
          dir: "rtl",
          translation: "and by His stripe/wound (sing.) we are healed",
          note: "Uses singular `חֲבֻרָה` (*ḥăḇûrāh*), echoed in the great Dead Sea Isaiah Scroll (1QIsaᵃ).",
        },
        {
          witness: "LXX Isaiah 53:5",
          reading: "τῷ μώλωπι αὐτοῦ ἡμεῖς ἰάθημεν",
          dir: "ltr",
          translation: "by His bruise/welt (sing.) we were healed",
          note: "Translates Hebrew singular accurately with Greek `μώλωψ` (welt left by a whip).",
        },
        {
          witness: "1 Peter 2:24",
          reading: "οὗ τῷ μώλωπι ἰάθητε",
          dir: "ltr",
          translation: "by whose bruise/welt you were healed",
          note: "Peter shifts 'we' to direct pastoral 'you' (`ἰάθητε`), applying Isaiah 53 straight to suffering churches.",
        },
      ],
      verdict:
        "Hebrew MT, 1QIsaᵃ (Qumran), LXX, and 1 Peter align cleanly—singular healing wound, zero textual distortion across seven centuries.",
    },
    diagram: {
      kind: "chiasm",
      title: "Isaiah 53:5–6 ↔ 1 Peter 2:24–25 Intertextual Mirror",
      lines: [
        { tier: "A", indent: 0, ref: "Isa 53:12 / 1 Pet 2:24a", text: "He Himself carried up (`anēnenken`) our sins on the tree" },
        { tier: "B", indent: 1, ref: "1 Pet 2:24b", text: "So we die to sin and live to righteousness" },
        {
          tier: "C",
          indent: 2,
          ref: "Isa 53:5 / 1 Pet 2:24c",
          text: "By His single bruise/stripe (`tō mōlōpi`) you were healed!",
          isPivot: true,
        },
        { tier: "B'", indent: 1, ref: "Isa 53:6 / 1 Pet 2:25a", text: "You were like straying sheep (`planōmena`)" },
        { tier: "A'", indent: 0, ref: "1 Pet 2:25b", text: "Now returned to the Shepherd & Overseer of your souls" },
      ],
      takeaway:
        "The single healing wound (`tō mōlōpi`) sits at the exact center turning wandering exiles into gathered sheep.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the singular Greek noun in 1 Pet 2:24 quoted straight from LXX Isa 53:5 meaning 'bruise' or 'whip-welt.'",
      targetStrongs: "G3468",
      explanation:
        "Right! `μώλωπι` (*mōlōpi*, `G3468`) preserves the exact singular noun of Hebrew Isa 53:5 (`חֲבֻרָתוֹ`) and 1QIsaᵃ.",
    },
  },

  // ── 446 ───────────────────────────────────────────────────────────────────
  "sch-w7-cap-psa-110-heb": {
    focalVerse: { bookCode: "PSA", chapter: 110, verse: 4 },
    discoveryHook:
      "Under Moses' Torah, no Israelite could wear both Judah's crown and Levi's ephod. Yet in Psalm 110—the most quoted Old Testament text in the entire New Testament—Yahweh swears an unbreakable oath uniting King and eternal Priest in one Person.",
    grammarPoints: [
      {
        tag: "Divine Oracle · Nǝʾum YHWH",
        detail:
          "`נְאֻם יְהוָה לַאדֹנִי` (`H5002`, Ps 110:1) uses the prophetic oath formula as YHWH speaks to David's own Lord (`ʾăḏōnî`, `H113`), the puzzle Jesus raised in Matt 22:41–46.",
      },
      {
        tag: "Oath · Lōʾ Yinnāḥēm",
        detail:
          "`נִשְׁבַּע ... וְלֹא יִנָּחֵם` (`H7650` + `H5162`, v. 4): God seals the royal-priestly office with an oath He will never revoke.",
      },
      {
        tag: "Typology · Malḵî-Ṣeḏeq",
        detail:
          "`מַלְכִּי־צֶדֶק` (`H4442`, King of Righteousness, Gen 14:18) predates Levi by centuries—giving Hebrews 7:24–25 its rock-solid basis for Christ's permanent (`ἀπαράβατον`) priesthood.",
      },
    ],
    witnessCard: {
      verseRef: "Ps 110:4 / Heb 7:17",
      cruxTitle: "Hebrew `עַל־דִּבְרָתִי` Across MT, LXX & Hebrews",
      columns: [
        {
          witness: "MT Psalm 110:4",
          reading: "אַתָּה־כֹהֵן לְעוֹלָם עַל־דִּבְרָתִי מַלְכִּי־צֶדֶק",
          dir: "rtl",
          translation: "You are a priest forever in the order of Melchizedek",
          note: "Uses rare poetic form `דִּבְרָתִי` (*diḇrāṯî*, 'manner/order,' with archaic ending).",
        },
        {
          witness: "LXX Psalm 109:4",
          reading: "κατὰ τὴν τάξιν Μελχισέδεκ",
          dir: "ltr",
          translation: "according to the order of Melchizedek",
          note: "Renders the Hebrew clearly with `τάξιν` (rank/appointment), the standard Greek word echoed in Hebrews.",
        },
        {
          witness: "Hebrews 7:24–25",
          reading: "ἀπαράβατον ἔχει τὴν ἱερωσύνην",
          dir: "ltr",
          translation: "He holds a permanent (non-transferable) priesthood",
          note: "Applies `לְעוֹלָם` ('forever') straight to Jesus' resurrection life—death can never interrupt His intercession.",
        },
      ],
      verdict:
        "Hebrews argues from the exact Hebrew-LXX line of Ps 110:4: God's oath plus Christ's indestructible life permanently fuses King and Priest.",
    },
    diagram: {
      kind: "wordplay",
      title: "Royal Priest Forever: Ps 110:4 ↔ Heb 7:24–25",
      pairs: [
        {
          leftWord: "מַלְכִּי־צֶדֶק",
          leftTranslit: "Malḵî-Ṣeḏeq",
          leftRoots: "meleḵ (king) + ṣeḏeq (right)",
          leftGloss: "King of Righteousness & Peace (Salem)",
          rightWord: "Μελχισέδεκ",
          rightTranslit: "Melchisedek",
          rightRoots: "Heb 7:2 translit",
          rightGloss: "superior non-Levitical royal priesthood",
          relation: "Gen 14 → Heb 7",
          dir: "rtl",
        },
        {
          leftWord: "לְעוֹלָם",
          leftTranslit: "lǝʿôlām",
          leftRoots: "H5769 · forever",
          leftGloss: "bound by unchangeable divine oath",
          rightWord: "ἀπαράβατον",
          rightTranslit: "aparabaton",
          rightRoots: "G531 · permanent",
          rightGloss: "saves completely & intercedes always",
          relation: "oath → life",
          dir: "rtl",
        },
      ],
      takeaway:
        "Psalm 110 proves the separation of throne and altar was temporary; Jesus reunites both offices forever.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each term from Ps 110:1–4 and Heb 7:24–25 to its meaning.",
      pairs: [
        { left: "נְאֻם יְהוָה (nǝʾum YHWH)", right: "Solemn prophetic oracle formula" },
        { left: "מַלְכִּי־צֶדֶק", right: "King of Righteousness (pre-Levitical)" },
        { left: "וְלֹא יִנָּחֵם", right: "Oath God will never revoke" },
        { left: "ἀπαράβατον", right: "Permanent priesthood in Jesus" },
      ],
      explanation:
        "Brilliant canonical synthesis! Every line of Psalm 110 builds straight toward our risen Priest-King.",
    },
  },

  // ── 447 ───────────────────────────────────────────────────────────────────
  "sch-w7-cap-hermeneutics": {
    focalVerse: { bookCode: "LUK", chapter: 24, verse: 27 },
    discoveryHook:
      "The finest Bible-study seminar ever taught happened on a dusty seven-mile walk to Emmaus. Starting with Moses and all the Prophets, Jesus explained how every strand of Scripture pointed toward Himself—using the exact Greek verb that gives us 'hermeneutics.'",
    grammarPoints: [
      {
        tag: "Verb · Diermēneuō",
        detail:
          "`διερμήνευσεν` (`G1329`, root of English *hermeneutics*) intensifies *hermēneuō* ('interpret/translate'), meaning to unfold Scripture thoroughly and clearly.",
      },
      {
        tag: "Canon Formula · Luke 24:27",
        detail:
          "`ἀπὸ Μωϋσέως καὶ ἀπὸ πάντων τῶν προφητῶν` names the whole Old Testament canon, insisting Christ stands at its organic center (`τὰ περὶ ἑαυτοῦ`) without needing forced allegories.",
      },
      {
        tag: "Hapax · Theopneustos",
        detail:
          "In 2 Tim 3:16, `θεόπνευστος` (`G2315`, NT hapax) declares all Scripture 'God-breathed,' equipping the servant of God thoroughly (`ἐξηρτισμένος`, v. 17) for every good work.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Scripture's Fourfold Equipping Work (2 Tim 3:16)",
      rows: [
        { badge: "1 · TEACHING", ref: "2 Tim 3:16", script: "διδασκαλίαν", dir: "ltr", text: "Sound doctrine showing the right path", barWeight: 3 },
        { badge: "2 · REPROOF", ref: "2 Tim 3:16", script: "ἐλεγμόν", dir: "ltr", text: "Convicting truth exposing where we drifted", barWeight: 3 },
        { badge: "3 · CORRECTION", ref: "2 Tim 3:16", script: "ἐπανόρθωσιν", dir: "ltr", text: "Restoring straight upright footing", barWeight: 3 },
        { badge: "4 · TRAINING", ref: "2 Tim 3:16", script: "παιδείαν", dir: "ltr", text: "Ongoing discipline forming Christlike character", barWeight: 4 },
      ],
      takeaway:
        "Original-language precision (`διερμήνευσεν`) must always travel with warm, humble hearts burning around the risen Teacher (`LUK 24:32`).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek verb in Luke 24:27 from which the modern discipline of 'hermeneutics' takes its name.",
      targetStrongs: "G1329",
      explanation:
        "Yes! `διερμήνευσεν` (*diermēneusen*, `G1329`) models the gold standard of exegesis: careful context, canonical wholeness, and eyes fixed on Christ.",
    },
  },

  // ── 448 ───────────────────────────────────────────────────────────────────
  "sch-w7-grand-capstone-500": {
    focalVerse: { bookCode: "REV", chapter: 22, verse: 21 },
    discoveryHook:
      "You have reached the closing verse of the entire 66-book canon and the graduation capstone of the Scholar Track. After 1,189 chapters stretching from creating light in Genesis 1:1 to the Morning Star in Revelation 22:16, Scripture's final word is not a threat or demand—it is abiding grace.",
    grammarPoints: [
      {
        tag: "Dual Nature · Root & Offspring",
        detail:
          "`ἡ ῥίζα καὶ τὸ γένος Δαυίδ` (v. 16) compresses two natures into one breath: as Root (`ῥίζα`, `G4491`), Jesus precedes David as divine Source; as Offspring (`γένος`, `G1085`), He descends from David as true human Messiah.",
      },
      {
        tag: "Aramaic Bridge · Erchou",
        detail:
          "`ἔρχου, κύριε Ἰησοῦ` (v. 20) translates the earliest church's Aramaic prayer *Maranatha* (1 Cor 16:22), uniting Hebrew, Aramaic, and Greek longing on the Bible's final page.",
      },
      {
        tag: "Closing Anchor · Hē Charis",
        detail:
          "`ἡ χάρις τοῦ κυρίου Ἰησοῦ` (`G5485`, v. 21) closes the entire Bible in gift rather than law—echoing the creating goodness that opened Genesis 1.",
      },
    ],
    witnessCard: {
      verseRef: "Rev 22:21",
      cruxTitle: "Final Verse of the Canon: `μετὰ πάντων` vs. `πάντων τῶν ἁγίων`",
      columns: [
        {
          witness: "NA28 (A, 046)",
          reading: "ἡ χάρις τοῦ κυρίου Ἰησοῦ μετὰ πάντων",
          dir: "ltr",
          translation: "The grace of the Lord Jesus be with all",
          note: "Short, sweeping benediction echoing the open invitation of v. 17 ('let the one who is thirsty come').",
        },
        {
          witness: "Codex א / Early Versions",
          reading: "μετὰ πάντων τῶν ἁγίων. ἀμήν.",
          dir: "ltr",
          translation: "with all the saints. Amen.",
          note: "Adds `τῶν ἁγίων` ('the saints') and closing `ἀμήν`, aligning with liturgical reading at church gatherings.",
        },
        {
          witness: "Byzantine / TR",
          reading: "μετὰ πάντων ὑμῶν. ἀμήν.",
          dir: "ltr",
          translation: "with all of you. Amen.",
          note: "Reflects familiar Pauline letter closings (e.g., 1 Cor 16:23; Heb 13:25).",
        },
      ],
      verdict:
        "Shortest form (`μετὰ πάντων` in A) best explains both expansions—yet every single witness lands the whole Bible on the exact same anchor: *the grace of the Lord Jesus.*",
    },
    diagram: {
      kind: "chiasm",
      title: "Canonical Bookends: Genesis 1:1–3 ↔ Revelation 22:16–21",
      lines: [
        { tier: "A", indent: 0, ref: "Gen 1:1–3", text: "In the beginning God creates; speaks light into darkness" },
        { tier: "B", indent: 1, ref: "Gen 2:9", text: "Tree of life planted inside Eden's garden" },
        {
          tier: "C",
          indent: 2,
          ref: "Rev 22:16–17",
          text: "Root & Offspring of David, Bright Morning Star: 'Come — drink freely (`dōrean`)!'",
          isPivot: true,
        },
        { tier: "B'", indent: 1, ref: "Rev 22:19", text: "Tree of life & holy city safeguarded in the final scroll" },
        { tier: "A'", indent: 0, ref: "Rev 22:20–21", text: "'Amen. Come, Lord Jesus!' — Grace be with all" },
      ],
      takeaway:
        "From creating light (`ʾôr`) to the Bright Morning Star (`astēr ho prōinos`), Scripture finishes exactly where it began—in unmerited grace.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each closing word in Rev 22:16–21 to its canonical meaning.",
      pairs: [
        { left: "ἡ ῥίζα καὶ τὸ γένος", right: "Divine Source AND human heir of David" },
        { left: "δωρεάν (v. 17)", right: "Free water of life with zero price tag" },
        { left: "ἔρχου, κύριε Ἰησοῦ", right: "Greek echo of Aramaic Maranatha" },
        { left: "ἡ χάρις (v. 21)", right: "Grace — final anchor of the whole canon" },
      ],
      explanation:
        "Congratulations on completing the Scholar Track Exegesis Lab! Every root, tense, variant, and chiasm ends in worship: *Amen. Come, Lord Jesus!*",
    },
  },
};
