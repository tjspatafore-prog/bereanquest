import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_8: Record<string, ScholarStudyGuide> = {
  "sch-w7-act-7-standing": {
    focalVerse: { bookCode: "ACT", chapter: 7, verse: 56 },
    discoveryHook:
      "Everywhere else in the New Testament, the risen Christ sits enthroned at the Father's right hand. Only here does Luke break that pattern with a perfect participle meaning standing. Heaven's King rises to honor, advocate for, and welcome His first martyr home.",
    grammarPoints: [
      {
        tag: "Perfect Participle (ἑστῶτα)",
        detail:
          "From histēmi, the perfect active participle hestōta describes an already-taken posture continuing right now—Jesus is not merely pacing, He has risen and stands in Stephen's sight.",
      },
      {
        tag: "Only NT 'Son of Man' Outside the Gospels",
        detail:
          "Stephen's phrase ho huios tou anthrōpou directly echoes Daniel 7:13 LXX and marks the sole appearance of the title outside the four Gospels.",
      },
      {
        tag: "Open Heavens (διηνοιγμένους)",
        detail:
          "The perfect passive participle of dianoigō echoes Christ's baptism in Luke 3:21, showing heaven flung wide open and remaining open for Stephen.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἵστημι / ἑστῶτα",
        meaning: "to stand; settled upright posture (cognate with English static, status)",
      },
      {
        language: "Aramaic",
        term: "בַּר אֱנָשׁ (bar ʾĕnāš)",
        meaning: "son of man, royal Daniel 7:13 figure behind ho huios tou anthrōpou",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Christ's Posture at the Father's Right Hand Across the NT",
      rows: [
        {
          badge: "Seated",
          ref: "Ps 110:1",
          script: "κάθου",
          dir: "ltr",
          text: "Royal enthronement command: 'Sit at My right hand.'",
          barWeight: 2,
        },
        {
          badge: "Seated",
          ref: "Mark 14:62",
          script: "καθήμενον",
          dir: "ltr",
          text: "Jesus before the Sanhedrin: 'seated at the right hand of Power.'",
          barWeight: 2,
        },
        {
          badge: "Seated",
          ref: "Eph 1:20 · Col 3:1",
          script: "καθίσας",
          dir: "ltr",
          text: "Exalted rule over all cosmic authorities and powers.",
          barWeight: 2,
        },
        {
          badge: "Seated",
          ref: "Heb 1:3 · 10:12",
          script: "ἐκάθισεν",
          dir: "ltr",
          text: "Finished atoning sacrifice: the High Priest sat down.",
          barWeight: 2,
        },
        {
          badge: "STANDING",
          ref: "Acts 7:55–56",
          script: "ἑστῶτα",
          dir: "ltr",
          text: "Sole exception: risen Advocate standing to greet and vindicate Stephen.",
          barWeight: 4,
        },
      ],
      takeaway:
        "Across the canon, sitting signals finished work and sovereign rule; standing in Acts 7:56 signals active honor and heavenly advocacy for a faithful witness.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek verb in Acts 7:56 that breaks the New Testament's usual 'seated' imagery for Christ at God's right hand.",
      targetStrongs: "G2476",
      explanation:
        "Histēmi (here standing, from Greek hestōta) breaks the seated pattern of Psalm 110:1 and Hebrews 1:3—Christ rises to defend and receive Stephen.",
    },
  },

  "sch-w7-act-9-diokeis": {
    focalVerse: { bookCode: "ACT", chapter: 9, verse: 4 },
    discoveryHook:
      "The risen Jesus does not ask Saul why he is hunting down His followers. He asks why Saul is persecuting Him personally. That single sentence birthed Paul's lifelong theology of mystical union with Christ.",
    grammarPoints: [
      {
        tag: "Doubled Vocative (Σαοὺλ Σαούλ)",
        detail:
          "Repeating the Hebrew-form name Saoul echoes classic divine call scenes like Genesis 22:11, Exodus 3:4, and 1 Samuel 3:10, summoning an adversary into prophetic service.",
      },
      {
        tag: "Personal Direct Object (τί με διώκεις)",
        detail:
          "Jesus puts the first-person pronoun me directly after diōkeis—attacking the church registers in heaven as assaulting the Head Himself.",
      },
      {
        tag: "Present Active Tense (διώκεις)",
        detail:
          "The present indicative marks Saul's ongoing, determined campaign stopped dead in its tracks at midday outside Damascus.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "שָׁאוּל (Šāʾûl)",
        meaning: "asked for, prayed for—behind Greek vocative Saoul",
      },
      {
        language: "Greek",
        term: "διώκω (diōkō)",
        meaning: "to pursue relentlessly, chase down, persecute (both hostile and zealous pursuit)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each element of the Damascus road encounter in Acts 9:4–5 with its Old Testament or theological significance.",
      pairs: [
        { left: "Saoul, Saoul (doubled vocative)", right: "Echoes covenant callings of Abraham, Moses, and Samuel" },
        { left: "Ti me diōkeis? ('Why persecute Me?')", right: "Establishes total union between Christ and His church" },
        { left: "Diōkō (present tense)", right: "Portrays an ongoing, relentless pursuit halted by glory" },
        { left: "Tis ei, kyrie? ('Who are You, Lord?')", right: "Turns hostile certainty into humble, teachable awe" },
      ],
      explanation:
        "Luke frames Saul's conversion like a prophetic call story where Christ identifies Himself completely with His suffering people.",
    },
  },

  "sch-w7-act-13-sermon": {
    focalVerse: { bookCode: "ACT", chapter: 13, verse: 39 },
    discoveryHook:
      "Paul's first recorded sermon in Acts sounds like a miniature preview of Romans. After stacking three Old Testament Scriptures beneath the resurrection, he announces forgiveness and justification from everything the law of Moses could never clear.",
    grammarPoints: [
      {
        tag: "Triple OT Proof Chain (vv. 33–35)",
        detail:
          "Paul pairs Psalm 2:7 on royal sonship, Isaiah 55:3 LXX on David's sure holy mercies, and Psalm 16:10 LXX on freedom from decay to prove Jesus' resurrection fulfilled Israel's promises.",
      },
      {
        tag: "Justification 'From Everything' (ἀπὸ πάντων)",
        detail:
          "The double use of dikaioō in v. 39 contrasts partial Mosaic atonement—which left deliberate rebellion uncovered—with complete acquittal in Christ for everyone who believes.",
      },
      {
        tag: "Contrastive Prepositions (ἐν / ἀπό)",
        detail:
          "Notice the Greek precision: justification occurs in Him, en toutō, and releases the believer from everything, apo pantōn, that the law could not acquit.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "δικαιόω (dikaioō)",
        meaning: "to acquit, declare righteous in a court of law (from dikē, justice)",
      },
      {
        language: "Hebrew",
        term: "חַסְדֵי דָוִד (ḥasḏê Ḏāwiḏ)",
        meaning: "covenant mercies of David (Isa 55:3), rendered hosiōn in the LXX and Acts 13:34",
      },
    ],
    witnessCard: {
      verseRef: "Acts 13:33",
      cruxTitle: "'Second Psalm' vs. 'First Psalm' Citation",
      columns: [
        {
          witness: "P74 · ℵ · A · B · Byz",
          reading: "ἐν τῷ ψαλμῷ τῷ δευτέρῳ",
          dir: "ltr",
          translation: "in the second Psalm",
          note: "Supported by nearly all Alexandrian and Byzantine Greek manuscripts, matching the standard numbering of Psalm 2.",
        },
        {
          witness: "Codex Bezae (D) · some Old Latin",
          reading: "ἐν τῷ πρώτῳ ψαλμῷ",
          dir: "ltr",
          translation: "in the first Psalm",
          note: "Reflects an early Jewish tradition that treated Psalm 1 as an unnumbered preface or merged Psalms 1–2 into one poem.",
        },
      ],
      verdict:
        "External manuscript evidence heavily favors 'second Psalm' as Luke's text; Codex Bezae preserves a fascinating early numbering quirk where Psalms 1 and 2 were sometimes read together.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the key legal verb in Acts 13:39 that describes God acquitting believers from everything Moses' law could not clear.",
      targetStrongs: "G1344",
      explanation:
        "Dikaioō (is justified / be justified) appears twice in Acts 13:39—Paul's very first recorded sermon introduces the same courtroom gospel that drives Galatians and Romans.",
    },
  },

  "sch-w7-act-15-laos": {
    focalVerse: { bookCode: "ACT", chapter: 15, verse: 14 },
    discoveryHook:
      "For fourteen centuries in Greek Scripture, laos meant Israel alone and ethnē meant non-Jewish outsiders. At the Jerusalem Council, James fuses those opposites into a single stunning phrase: a people for His name drawn right out of the nations.",
    grammarPoints: [
      {
        tag: "Septuagint Oxymoron (ἐξ ἐθνῶν λαόν)",
        detail:
          "Putting laos next to ex ethnōn deliberately breaks the old boundary between God's covenant nation and the Gentile world without erasing Israel's heritage.",
      },
      {
        tag: "Divine Visitation Verb (ἐπεσκέψατο)",
        detail:
          "Luke reuses the same verb of saving visitation from Zechariah's song in Luke 1:68—God visited the nations just as He visited Israel.",
      },
      {
        tag: "Hebraic Name (Συμεών)",
        detail:
          "James calls Peter by his Semitic name Symeōn, anchoring Gentile inclusion squarely inside Jewish covenant history.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "עַם (ʿam) / גּוֹיִם (gôyim)",
        meaning: "covenant people / nations—the exact pair behind LXX laos and ethnē",
      },
      {
        language: "Greek",
        term: "λαός (laos)",
        meaning: "chosen people, populace (source of English laity)",
      },
    ],
    witnessCard: {
      verseRef: "Acts 15:16–17 (Amos 9:11–12)",
      cruxTitle: "Hebrew MT 'Edom' vs. Greek LXX 'Remnant of Mankind'",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "יִירְשׁוּ אֶת־שְׁאֵרִית אֱדוֹם",
          dir: "rtl",
          translation: "that they may possess the remnant of Edom",
          note: "Reads the unpointed consonants ʾdm as ʾĔḏôm (Edom) and yyršw as 'possess,' picturing David's restored rule.",
        },
        {
          witness: "Septuagint (LXX) · Acts 15:17",
          reading: "ἐκζητήσωσιν οἱ κατάλοιποι τῶν ἀνθρώπων",
          dir: "ltr",
          translation: "that the remnant of mankind may seek",
          note: "Reads the nearly identical consonants ʾdm as ʾāḏām (mankind) and ydršw as 'seek,' widening the promise to all nations.",
        },
      ],
      verdict:
        "James cites the Greek Septuagint form of Amos 9:12, which highlights the universal mission already implied in 'all the nations called by My name.'",
    },
    diagram: {
      kind: "wordplay",
      title: "Two Ancient Opposites Joined in Acts 15:14",
      pairs: [
        {
          leftWord: "ἔθνη",
          leftTranslit: "ethnē",
          leftRoots: "G1484",
          leftGloss: "Gentile nations / outsiders",
          rightWord: "λαός",
          rightTranslit: "laos",
          rightRoots: "G2992",
          rightGloss: "God's covenant people",
          relation: "Merged in Christ",
          dir: "ltr",
        },
      ],
      takeaway:
        "In one compact phrase—labein ex ethnōn laon—James applies Israel's covenant badge to Gentile believers bearing God's name.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the covenant noun in Acts 15:14 that Septuagint Greek normally reserved exclusively for Israel before James applied it to Gentiles.",
      targetStrongs: "G2992",
      explanation:
        "Laos ('a people') had defined Israel for centuries; calling Gentiles a laos drawn from the ethnē was the Jerusalem Council's boldest covenant statement.",
    },
  },

  "sch-acts-17-bereans": {
    focalVerse: { bookCode: "ACT", chapter: 17, verse: 11 },
    discoveryHook:
      "Luke borrows a term from aristocratic pedigree and flips it upside down. True nobility in Berea had nothing to do with family bloodlines—it meant welcoming the message eagerly while checking every claim daily against Scripture.",
    grammarPoints: [
      {
        tag: "Comparative Adjective (εὐγενέστεροι)",
        detail:
          "Literally 'more well-born,' eugenesteroi redefines social nobility as open-hearted intellectual honesty rather than rank or wealth.",
      },
      {
        tag: "Forensic Participle (ἀνακρίνοντες)",
        detail:
          "Anakrinō was a courtroom verb for cross-examining evidence carefully; its present tense marks a steady daily discipline, not a quick glance.",
      },
      {
        tag: "Paired Attitude (προθυμία)",
        detail:
          "Eagerness, meta pasēs prothymias, works alongside rigorous testing—healthy Berean study combines warm receptivity with careful verification.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "εὐγενής (eugenēs)",
        meaning: "eu- (well) + genos (birth/lineage): noble-minded (root of English Eugene)",
      },
      {
        language: "Greek",
        term: "ἀνακρίνω (anakrinō)",
        meaning: "ana- (up/through) + krinō (judge): to sift, interrogate, examine thoroughly",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek keyword from Acts 17:11–12 with its precise nuance in Luke's portrait of the Bereans.",
      pairs: [
        { left: "Eugenesteroi", right: "More noble-minded—openness paired with discernment" },
        { left: "Prothymia", right: "Wholehearted eagerness to listen and learn" },
        { left: "Anakrinō", right: "Courtroom cross-examination of claims against Scripture" },
        { left: "Kath' hēmeran", right: "Daily ongoing habit rather than one-time curiosity" },
      ],
      explanation:
        "Luke explicitly links the Bereans' rigorous daily Scripture study to its fruit in v. 12: many of them believed.",
    },
  },

  "sch-w6-act-17-aratus": {
    focalVerse: { bookCode: "ACT", chapter: 17, verse: 22 },
    discoveryHook:
      "Standing before Athens' sharpest philosophers, Paul opens with a diplomatic Greek word that flatters his listeners while leaving room to challenge them. Instead of mocking idols, he quotes pagan poets to argue that the Creator cannot be trapped inside stone or gold.",
    grammarPoints: [
      {
        tag: "Tactful Comparative (δεισιδαιμονεστέρους)",
        detail:
          "Deisidaimōn can lean either positive ('very devout') or negative ('overly superstitious'), creating a respectful classical opening—captatio benevolentiae—that earns a fair hearing.",
      },
      {
        tag: "Classical Poetry Citation (v. 28)",
        detail:
          "Paul quotes 'For we too are His offspring' from the Stoic poet Aratus' Phaenomena line 5, turning Athens' own literature into a premise against lifeless idols.",
      },
      {
        tag: "Evidence Term (πίστιν παρασχών)",
        detail:
          "In v. 31, pistis means objective 'proof' or 'guarantee'—God offers public historical verification of the coming Judge by raising Jesus from the dead.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "δεισιδαίμων (deisidaimōn)",
        meaning: "deidō (fear/revere) + daimōn (deity): devout or superstitious",
      },
      {
        language: "Greek",
        term: "ἄγνωστος (agnōstos)",
        meaning: "a- (not) + gnōstos (known): unknown (root of English agnostic)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the tactful comparative adjective in Acts 17:22 that can mean either 'very religious' or 'superstitious' depending on the listener's ear.",
      targetStrongs: "G1174",
      explanation:
        "Deisidaimonesterous builds an immediate rhetorical bridge with Athens' Stoic and Epicurean council without compromising Paul's monotheistic message.",
    },
  },

  "sch-w6-act-20-haimatos": {
    focalVerse: { bookCode: "ACT", chapter: 20, verse: 28 },
    discoveryHook:
      "In a single farewell sentence to the Ephesian elders, Luke packs high Christology and a famous manuscript crux. God Himself purchased the flock as His own prized possession with His own blood—or the blood of His Own Beloved Son.",
    grammarPoints: [
      {
        tag: "Middle Acquisition Verb (περιεποιήσατο)",
        detail:
          "The aorist middle of peripoieō means 'acquired for Himself at personal cost,' emphasizing how deeply God treasures the church.",
      },
      {
        tag: "Grammar of τοῦ ἰδίου",
        detail:
          "Dia tou haimatos tou idiou can be read either as 'through His own blood' (taking idiou with haimatos) or 'through the blood of His Own One,' a known Greek idiom for a beloved son.",
      },
      {
        tag: "Three Titles, One Office",
        detail:
          "Across vv. 17 and 28, Luke uses elders (presbyteroi), overseers (episkopoi), and shepherds (poimainein) interchangeably for the same local pastoral team.",
      },
    ],
    witnessCard: {
      verseRef: "Acts 20:28",
      cruxTitle: "'Church of God' vs. 'Church of the Lord'",
      columns: [
        {
          witness: "P74 · ℵ · B · Vulgate",
          reading: "τὴν ἐκκλησίαν τοῦ θεοῦ",
          dir: "ltr",
          translation: "the church of God",
          note: "Earliest Alexandrian witnesses preserve the harder, bolder reading that links God directly to the purchase by blood.",
        },
        {
          witness: "A · C* · D · E",
          reading: "τὴν ἐκκλησίαν τοῦ κυρίου",
          dir: "ltr",
          translation: "the church of the Lord",
          note: "Likely a scribal softening to avoid the striking phrase 'God's blood' or to echo Old Testament 'assembly of the Lord.'",
        },
        {
          witness: "Byzantine · Textus Receptus",
          reading: "τοῦ κυρίου καὶ θεοῦ",
          dir: "ltr",
          translation: "of the Lord and God",
          note: "Later conflation combining both earlier readings so neither title was lost.",
        },
      ],
      verdict:
        "Both manuscript weight (P74, Sinaiticus, Vaticanus) and transcriptional logic strongly favor 'church of God'—copyists are far more likely to soften a bold reading than invent one.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each key Greek term in Acts 20:28 with its pastoral or Christological meaning.",
      pairs: [
        { left: "Ekklēsian tou theou", right: "Strongest early MS reading: 'church of God'" },
        { left: "Periepoiēsato", right: "Middle verb: 'purchased for Himself as a treasure'" },
        { left: "Episkopoi / Poimainein", right: "Interchangeable duties of overseeing and shepherding" },
        { left: "Tou idiou", right: "Either 'His own [blood]' or 'His Own [Son's] blood'" },
      ],
      explanation:
        "Whether read directly or idiomatically, Acts 20:28 places infinite divine worth on the church bought by blood.",
    },
  },

  "sch-w7-act-28-akolytos": {
    focalVerse: { bookCode: "ACT", chapter: 28, verse: 31 },
    discoveryHook:
      "Luke ends the Book of Acts without telling us the verdict of Paul's trial or his martyrdom. Instead, the curtain drops on a single triumphant adverb meaning completely unhindered. Though Paul wears chains in Caesar's capital, the kingdom message runs wide open.",
    grammarPoints: [
      {
        tag: "Alpha-Privative Adverb (ἀκωλύτως)",
        detail:
          "Built from negative prefix a- plus kōlyō ('hinder, block'), akōlytōs literally means 'without hindrance.' Placing it last gives it maximum rhetorical punch.",
      },
      {
        tag: "Legal Property Idiom",
        detail:
          "Greek papyri from the Roman era use akōlytōs for free, unencumbered rights—no debt, lien, or official block can stop the gospel inside Rome.",
      },
      {
        tag: "Unfinished Present Participles",
        detail:
          "Kēryssōn ('proclaiming') and didaskōn ('teaching') portray ongoing, unbroken ministry that outlives the final scroll of Acts.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "παρρησία (parrēsia)",
        meaning: "pan- (all) + rhēsis (speech): bold, frank, open-hearted speech",
      },
      {
        language: "Greek",
        term: "ἀκωλύτως (akōlytōs)",
        meaning: "a- (not) + kōlyō (prevent): freely, with zero obstruction",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the final alpha-privative adverb in Acts 28:31 that closes the entire book on a note of unstoppable freedom.",
      targetStrongs: "G209",
      explanation:
        "Akōlytōs ('freely, unhindered') is the very last word of Greek Acts—Paul may be under guard, yet the gospel carries no chains.",
    },
  },

  "sch-w7-jas-1-haplos": {
    focalVerse: { bookCode: "JAS", chapter: 1, verse: 5 },
    discoveryHook:
      "James sets up a vivid mirror between the divided human heart and the undivided heart of God. While doubters are literally two-souled and pulled apart, God gives wisdom single-heartedly—without hidden strings, sighing, or scolding you for asking again.",
    grammarPoints: [
      {
        tag: "First-Class Condition (εἰ δέ τις λείπεται)",
        detail:
          "The indicative verb leipetai assumes reality for the sake of argument: 'if any of you lacks wisdom—and you certainly do—let him ask.'",
      },
      {
        tag: "Single-Minded Adverb (ἁπλῶς)",
        detail:
          "Haplōs means 'simply, sincerely, with single-hearted generosity'—God's giving has no mixed motives or reluctance.",
      },
      {
        tag: "Present Participle (μὴ ὀνειδίζοντος)",
        detail:
          "Without reproaching or throwing your past failures back in your face; God delights to answer repeated requests for wisdom.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἁπλῶς (haplōs)",
        meaning: "single-fold, straightforward, generously without hidden agenda",
      },
      {
        language: "Greek",
        term: "δίψυχος (dipsychos)",
        meaning: "di- (two) + psychē (soul): double-minded, torn in two directions (Jas 1:8)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Single-Hearted God vs. Two-Souled Doubter",
      pairs: [
        {
          leftWord: "ἁπλῶς",
          leftTranslit: "haplōs",
          leftRoots: "G574 · Single-fold",
          leftGloss: "Undivided generosity (Jas 1:5)",
          rightWord: "δίψυχος",
          rightTranslit: "dipsychos",
          rightRoots: "G1374 · Two-souled",
          rightGloss: "Divided, wavering mind (Jas 1:8)",
          relation: "Direct antonym",
          dir: "ltr",
        },
      ],
      takeaway:
        "James coins or highlights dipsychos to contrast human hesitation with the unflinching, single-hearted generosity of God.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the adverb in James 1:5 meaning 'single-heartedly / generously' without hesitation or hidden strings.",
      targetStrongs: "G574",
      explanation:
        "Haplōs captures God's undivided willingness to give wisdom—standing in direct contrast to the two-souled doubter of v. 8.",
    },
  },

  "sch-w7-jas-1-apokyeo": {
    focalVerse: { bookCode: "JAS", chapter: 1, verse: 17 },
    discoveryHook:
      "James blends ancient astronomy, poetic meter, and a striking twin verb to display God's goodness. Sun and stars rotate, dim, and cast shifting shadows, yet the Father of lights has no dark side—and the same birthing verb that describes sin producing death in v. 15 describes God birthing us into new creation in v. 18.",
    grammarPoints: [
      {
        tag: "Two Gift Nouns (δόσις / δώρημα)",
        detail:
          "Dosis emphasizes the act of giving while dōrēma emphasizes the finished gift itself—both the delivery and the gift are flawless.",
      },
      {
        tag: "Astronomical Trio (v. 17)",
        detail:
          "Parallagē (variation), tropēs (turning, like solstice/equinox), and aposkiasma (cast shadow) describe changing celestial bodies—none apply to God.",
      },
      {
        tag: "Echoed Verb (ἀποκύω, vv. 15 & 18)",
        detail:
          "Sin births death (apokyei), whereas God deliberately chose to birth us (apekyēsen) by the word of truth as new-creation firstfruits.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Dactylic Hexameter Cadence in James 1:17",
      rows: [
        {
          badge: "Line 1 (Hexameter)",
          ref: "Jas 1:17a",
          script: "πᾶσα δόσις ἀγαθὴ",
          dir: "ltr",
          text: "Every act of giving that is good (first half of a poetic hexameter line).",
          barWeight: 3,
        },
        {
          badge: "Line 2 (Hexameter)",
          ref: "Jas 1:17b",
          script: "καὶ πᾶν δώρημα τέλειον",
          dir: "ltr",
          text: "And every completed gift that is perfect (completes the poetic proverb).",
          barWeight: 3,
        },
        {
          badge: "Theological Anchor",
          ref: "Jas 1:17c",
          script: "πατρὸς τῶν φώτων",
          dir: "ltr",
          text: "Descending from the Father of lights, with zero variation or shadow.",
          barWeight: 4,
        },
      ],
      takeaway:
        "Scholars have long noted that James 1:17a opens in near-perfect Greek dactylic hexameter, likely quoting a memorable early proverb or hymn.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each vivid Greek term in James 1:17–18 with the picture it paints.",
      pairs: [
        { left: "Dosis / Dōrēma", right: "Both the act of giving and the finished gift itself" },
        { left: "Parallagē / Tropēs aposkiasma", right: "Rotating stars and shifting shadows—absent in God" },
        { left: "Apekyēsen (echoing v. 15)", right: "God willingly gave us birth through the word of truth" },
        { left: "Aparchē", right: "Firstfruits—first harvest pledge of God's new creation" },
      ],
      explanation:
        "From flawless gift-giving to shadowless constancy to new birth, James 1:17–18 answers every suspicion that God sends temptation.",
    },
  },

  "sch-w6-jas-2-dikaioo": {
    focalVerse: { bookCode: "JAS", chapter: 2, verse: 24 },
    discoveryHook:
      "Both Paul and James quote Genesis 15:6 about Abraham's faith, yet they sound like opposites until you notice how Greek uses dikaioō. Paul uses it for God declaring a sinner righteous in court, while James uses it for visible obedience vindicating that faith before watching eyes.",
    grammarPoints: [
      {
        tag: "Two Senses of δικαιόω",
        detail:
          "In Romans 4:5, dikaioō is forensic acquittal before God; in James 2:21–24—as in Matthew 11:19—it means 'demonstrate, prove genuine, vindicate.'",
      },
      {
        tag: "Thirty-Year Timeline Gap",
        detail:
          "Genesis 15:6 declared Abraham righteous decades before Genesis 22's altar scene; James 2:23 says the earlier Scripture was 'fulfilled' or brought to visible proof.",
      },
      {
        tag: "Different Opponents",
        detail:
          "Paul confronts works-based merit ('trust your law-keeping'), whereas James confronts hollow verbalism ('claims without life,' like demons shuddering in v. 19).",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "One Verb, Two Contexts: δικαιόω",
      pairs: [
        {
          leftWord: "δικαιόω (Paul)",
          leftTranslit: "Rom 4:3 · Gen 15:6",
          leftRoots: "Before God",
          leftGloss: "Acquitted / declared righteous by faith",
          rightWord: "δικαιόω (James)",
          rightTranslit: "Jas 2:21 · Gen 22",
          rightRoots: "Before humans",
          rightGloss: "Vindicated / proven genuine by deeds",
          relation: "Same verb, distinct focus",
          dir: "ltr",
        },
      ],
      takeaway:
        "Saving faith stands alone as the instrument of justification, yet living faith never stays alone—it naturally produces visible love.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the key Greek verb in James 2:24 that carries a 'vindicated / shown genuine' sense here alongside Paul's courtroom 'declared righteous' sense.",
      targetStrongs: "G1344",
      explanation:
        "Dikaioō bridges the entire debate: Abraham was already counted righteous in Genesis 15, and his Genesis 22 obedience proved that faith alive.",
    },
  },

  "sch-w7-jas-3-wisdom": {
    focalVerse: { bookCode: "JAS", chapter: 3, verse: 17 },
    discoveryHook:
      "James puts two rival wisdoms under a bright lens. Earthly wisdom runs on bitter jealousy and selfish rivalry, while wisdom from above descends pure first—wearing no actor's mask and sowing peace wherever it lands.",
    grammarPoints: [
      {
        tag: "Priority Adverb (πρῶτον μὲν ἁγνή)",
        detail:
          "James places 'pure' first on purpose: biblical peace never trades away truth or moral integrity just to keep rooms quiet.",
      },
      {
        tag: "Unspiritual Adjective (ψυχική, v. 15)",
        detail:
          "Same word Paul uses in 1 Corinthians 2:14 for the natural mind disconnected from God's Spirit—smart on paper, blind to heaven.",
      },
      {
        tag: "Theater Metaphor (ἀνυπόκριτος)",
        detail:
          "Built from alpha-privative a- plus hypokritēs (stage actor behind a painted mask), sincere wisdom has nothing fake to hide.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἄνωθεν (anōthen)",
        meaning: "from above / anew (same term as John 3:3's 'born again')",
      },
      {
        language: "Greek",
        term: "ἀνυπόκριτος (anypokritos)",
        meaning: "unmasked, sincere (opposite of English hypocrite)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Earthly Rivalry vs. Eight Pearls of Wisdom From Above",
      rows: [
        {
          badge: "Below (3 traits)",
          ref: "Jas 3:15",
          script: "ἐπίγειος · ψυχική · δαιμονιώδης",
          dir: "ltr",
          text: "Earthly, unspiritual, demonic—driven by bitter jealousy and partisan ambition.",
          barWeight: 2,
        },
        {
          badge: "First Root (1)",
          ref: "Jas 3:17a",
          script: "πρῶτον μὲν ἁγνή",
          dir: "ltr",
          text: "First of all pure—truth and holiness anchor every other trait.",
          barWeight: 3,
        },
        {
          badge: "Relational Trio (3)",
          ref: "Jas 3:17b",
          script: "εἰρηνική · ἐπιεικής · εὐπειθής",
          dir: "ltr",
          text: "Peace-loving, gentle, accommodating—strong without bullying.",
          barWeight: 4,
        },
        {
          badge: "Fruitful Finish (4)",
          ref: "Jas 3:17c",
          script: "μεστὴ ἐλέους · ἀδιάκριτος · ἀνυπόκριτος",
          dir: "ltr",
          text: "Full of mercy and good fruit, impartial, and unmasked.",
          barWeight: 5,
        },
      ],
      takeaway:
        "Notice how heavenly wisdom matches Christ's own temperament—unyielding in purity, yet endlessly gentle, fair, and transparent.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek adjective from James 3:15–17 with its sharp practical portrait.",
      pairs: [
        { left: "Psychikē (v. 15)", right: "Unspiritual—running on bare human impulse" },
        { left: "Hagnē (v. 17)", right: "Pure—guarding truth before seeking comfort" },
        { left: "Epieikēs / Eupeithēs", right: "Gentle, fair-minded, and willing to listen" },
        { left: "Anypokritos", right: "Without a stage mask—honest inside and out" },
      ],
      explanation:
        "James gives us a practical diagnostic test: if our 'wisdom' breeds noise and rivalry, it didn't come from above.",
    },
  },

  "sch-w7-gal-1-heteron": {
    focalVerse: { bookCode: "GAL", chapter: 1, verse: 6 },
    discoveryHook:
      "Paul skips his usual opening thanksgiving and cuts straight to the alarm bell. With a razor-sharp Greek shift between heteron and allon, he insists that adding even one condition to grace does not improve the gospel—it creates a counterfeit of a completely different species.",
    grammarPoints: [
      {
        tag: "Military Defection (μετατίθεσθε)",
        detail:
          "The present middle verb portrays desertion already in progress—soldiers switching allegiance in the middle of the campaign.",
      },
      {
        tag: "Synonym Razor (ἕτερον vs. ἄλλο)",
        detail:
          "In vv. 6–7, Paul contrasts heteron ('another of a different kind') with ouk estin allo ('not another valid option of the same kind').",
      },
      {
        tag: "Curse Formula (ἀνάθεμα, vv. 8–9)",
        detail:
          "Anathema renders Hebrew ḥērem—something handed over to divine judgment. Twice Paul places gospel truth above apostles and even angels.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἕτερος (heteros)",
        meaning: "different in kind or species (root of heterogeneous)",
      },
      {
        language: "Hebrew",
        term: "חֵרֶם (ḥērem)",
        meaning: "devoted to destruction / ban—LXX source of Greek anathema",
      },
    ],
    witnessCard: {
      verseRef: "Galatians 1:6",
      cruxTitle: "'Grace of Christ' vs. 'Grace' Alone",
      columns: [
        {
          witness: "P51 · ℵ · A · B · Byz",
          reading: "ἐν χάριτι Χριστοῦ",
          dir: "ltr",
          translation: "by the grace of Christ",
          note: "Most manuscripts specify Christ as the source or channel of the grace through which God called the Galatians.",
        },
        {
          witness: "P46 · F · G",
          reading: "ἐν χάριτι",
          dir: "ltr",
          translation: "by grace",
          note: "A very early shorter reading omits Christou, perhaps reflecting scribal memory of Paul's other 'called by grace' lines.",
        },
      ],
      verdict:
        "Although P46 is remarkably early, the broad consensus of P51, Sinaiticus, Alexandrinus, and Vaticanus favors 'the grace of Christ'—and both readings keep grace completely front and center.",
    },
    diagram: {
      kind: "wordplay",
      title: "Paul's Gospel Precision in Galatians 1:6–7",
      pairs: [
        {
          leftWord: "ἕτερον",
          leftTranslit: "heteron",
          leftRoots: "G2087 · v. 6",
          leftGloss: "Different kind / counterfeit species",
          rightWord: "ἄλλο",
          rightTranslit: "allo",
          rightRoots: "G243 · v. 7",
          rightGloss: "Another of the same kind (denied!)",
          relation: "Ouk estin",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul refuses to call legalistic distortion an alternative flavor of Christianity—it is no gospel at all.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the adjective in Galatians 1:6 meaning 'a different kind' of gospel—which Paul immediately says is no real gospel at all.",
      targetStrongs: "G2087",
      explanation:
        "Heteron sets up the razor contrast with allo in v. 7: grace plus human merit isn't an alternate gospel, it is a different species altogether.",
    },
  },

  "sch-w7-gal-2-synestauromai": {
    focalVerse: { bookCode: "GAL", chapter: 2, verse: 20 },
    discoveryHook:
      "After hammering justification by faith three times inside a single sentence in v. 16, Paul moves from the courtroom straight to the heart. His old self stays executed on Christ's cross, yet Christ now lives inside him—loving him and giving Himself up with singular, personal tenderness.",
    grammarPoints: [
      {
        tag: "Chiasm of Justification (v. 16)",
        detail:
          "Paul wraps v. 16 in a tight A-B-C-B'-A' pattern repeating 'not by works of the law' three times so zero legalistic loophole survives.",
      },
      {
        tag: "Perfect Passive Union (συνεσταύρωμαι)",
        detail:
          "A completed execution in Christ whose legal and spiritual result remains permanently in force right now.",
      },
      {
        tag: "Singular Pronouns (με / ὑπὲρ ἐμοῦ)",
        detail:
          "Paul drops the broad 'us' and writes 'loved me and gave Himself up for me'—the cross is fiercely personal.",
      },
    ],
    witnessCard: {
      verseRef: "Galatians 2:20",
      cruxTitle: "'Son of God' vs. 'God and Christ'",
      columns: [
        {
          witness: "ℵ · A · C · D2 · Byz",
          reading: "τοῦ υἱοῦ τοῦ θεοῦ",
          dir: "ltr",
          translation: "of the Son of God",
          note: "Widespread reading matching Paul's high filial language throughout Galatians 1:16 and 4:4–6.",
        },
        {
          witness: "P46 · B · D* · F · G",
          reading: "τοῦ θεοῦ καὶ Χριστοῦ",
          dir: "ltr",
          translation: "of God and Christ",
          note: "Preserved in two premier early witnesses (P46 and Vaticanus), likely an early harmonizing variant or accidental eye-skip.",
        },
      ],
      verdict:
        "Modern editors slightly prefer 'Son of God' for its strong internal fit with Paul's argument, while noting 'God and Christ' shows early scribes comfortably pairing God and Christ as one object of faith.",
    },
    diagram: {
      kind: "chiasm",
      title: "Galatians 2:16 Justification Chiasm",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "v. 16a",
          text: "A person is not justified by works of the law",
        },
        {
          tier: "B",
          indent: 1,
          ref: "v. 16b",
          text: "except through faith in Jesus Christ",
        },
        {
          tier: "C",
          indent: 2,
          ref: "v. 16c",
          text: "So we also have believed in Christ Jesus",
          isPivot: true,
        },
        {
          tier: "B'",
          indent: 1,
          ref: "v. 16d",
          text: "to be justified by faith in Christ",
        },
        {
          tier: "A'",
          indent: 0,
          ref: "v. 16e",
          text: "and not by works of the law—no flesh justified",
        },
      ],
      takeaway:
        "Paul seals the center pivot around trusting Christ Jesus, flanked symmetrically by repeated denials of law-based justification.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each grammatical feature in Galatians 2:16–21 with its theological punch.",
      pairs: [
        { left: "Dikaioō × 3 (v. 16)", right: "Triple courtroom hammer ruling out merit" },
        { left: "Synestaurōmai (perf. pass.)", right: "Co-crucified once, still dead to law's verdict" },
        { left: "Me / hyper emou (v. 20)", right: "Christ's sacrifice aimed at you individually" },
        { left: "Dōrean (v. 21)", right: "'For nothing'—if law saves, Calvary was wasted" },
      ],
      explanation:
        "Justification is never cold paperwork—it opens straight into personal union with the Son who loved and gave Himself for you.",
    },
  },

  "sch-gal-2-synestauromai": {
    focalVerse: { bookCode: "GAL", chapter: 2, verse: 20 },
    discoveryHook:
      "One Greek compound verb compresses the whole Christian life into a single word. Synestaurōmai means I have been crucified together with Christ—and the perfect tense guarantees that death holds steady today so Christ's life can pulse through you.",
    grammarPoints: [
      {
        tag: "Compound Preposition (συν-)",
        detail:
          "Prefix syn- ('together with') fused to stauroō ('crucify') signals shared participation in Jesus' historical cross, not mere metaphor.",
      },
      {
        tag: "Perfect Tense Aspect",
        detail:
          "Greek perfect passive focuses on completed past action yielding an enduring present condition—you aren't trying to nail yourself down each morning; God already united you to Christ's cross.",
      },
      {
        tag: "Genitive Debate (πίστις υἱοῦ τοῦ θεοῦ)",
        detail:
          "Whether read as 'faith in the Son of God' (objective genitive) or 'the faithfulness of the Son of God' (subjective genitive), both rest entirely on Christ's finished love.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "σταυρόω (stauroō)",
        meaning: "to crucify, execute on a cross (source of synestaurōmai)",
      },
      {
        language: "Greek",
        term: "παραδίδωμι (paradidōmi)",
        meaning: "to hand over, deliver up—used of Christ voluntarily giving Himself",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the single Greek compound verb in Galatians 2:20 that expresses permanent co-crucifixion union with Christ.",
      targetStrongs: "G4957",
      explanation:
        "Synestaurōmai (syn- + stauroō, perfect passive) is Paul's signature summary of union with Calvary: old identity finished, Christ living inside.",
    },
  },

  "sch-w7-gal-3-exegorasen": {
    focalVerse: { bookCode: "GAL", chapter: 3, verse: 13 },
    discoveryHook:
      "Before Damascus, Deuteronomy 21:23 probably convinced Saul that a crucified Messiah stood under God's curse. Now Paul turns that exact verse into the centerpiece of redemption: Christ stepped under the curse of the law to buy us completely out of its slave market.",
    grammarPoints: [
      {
        tag: "Intensive Redemption Verb (ἐξηγόρασεν)",
        detail:
          "Adding prefix ex- ('out of') to agorazō ('buy in the market') portrays purchasing a captive completely out of the curse's marketplace for good.",
      },
      {
        tag: "Four-Verse OT Argument (vv. 10–13)",
        detail:
          "Paul weaves Deuteronomy 27:26, Habakkuk 2:4, Leviticus 18:5, and Deuteronomy 21:23 to show law requires total doing, while faith receives Christ's exchange.",
      },
      {
        tag: "Dual Purpose Chain (ἵνα... ἵνα..., v. 14)",
        detail:
          "Christ bore the curse for two interlocking goals: Abraham's blessing reaches the nations, and believers receive the promised Spirit through faith.",
      },
    ],
    witnessCard: {
      verseRef: "Galatians 3:13 (Deut 21:23)",
      cruxTitle: "Why Paul Omits 'of God' From Deuteronomy 21:23",
      columns: [
        {
          witness: "MT Hebrew · LXX Deut 21:23",
          reading: "כִּי־קִלְלַת אֱלֹהִים תָּלוּי",
          dir: "rtl",
          translation: "for a hanged man is accursed by God",
          note: "Both Hebrew MT (ʾĕlōhîm) and Greek LXX (hypo theou) include the phrase 'of/by God.'",
        },
        {
          witness: "Paul in Gal 3:13",
          reading: "ἐπικατάρατος πᾶς ὁ κρεμάμενος ἐπὶ ξύλου",
          dir: "ltr",
          translation: "cursed is everyone who is hung on a tree",
          note: "Paul cites the verse verbatim except omitting 'by God,' focusing on the covenant curse of the law Christ absorbed for us.",
        },
      ],
      verdict:
        "Paul carefully avoids suggesting the Father despised the Son personally; rather, Christ voluntarily bore the law's covenant penalty so blessing could overflow to all nations.",
    },
    diagram: {
      kind: "wordplay",
      title: "Marketplace Rescue From the Curse",
      pairs: [
        {
          leftWord: "ἐξηγόρασεν",
          leftTranslit: "exēgorasen",
          leftRoots: "G1805 · ex- + agora",
          leftGloss: "Bought completely out of market",
          rightWord: "κατάρα",
          rightTranslit: "katara",
          rightRoots: "G2671 · curse",
          rightGloss: "Became a curse on our behalf",
          relation: "Substitution",
          dir: "ltr",
        },
      ],
      takeaway:
        "Notice the exchange preposition hyper hēmōn ('for us / in our place'): Christ absorbs the curse so Abraham's blessing flows outward.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the marketplace rescue verb in Galatians 3:13 meaning 'bought completely out of' the curse of the law.",
      targetStrongs: "G1805",
      explanation:
        "Exēgorasen (from ex- + agorazō) shows total emancipation—Christ didn't merely rent us temporary relief; He bought us straight out from under the curse.",
    },
  },

  "sch-w6-gal-3-paidagogos": {
    focalVerse: { bookCode: "GAL", chapter: 3, verse: 24 },
    discoveryHook:
      "Old translations called the law our schoolmaster, picturing a professor lecturing at a chalkboard. In first-century homes, a paidagōgos was actually a strict household escort guiding a minor safely through dangerous streets until adulthood arrived.",
    grammarPoints: [
      {
        tag: "Household Escort (παιδαγωγός)",
        detail:
          "Paidagōgos combines pais ('child') and agō ('lead'). The role was protective and temporary—supervising behavior until the heir came of age.",
      },
      {
        tag: "Temporal Preposition (εἰς Χριστόν)",
        detail:
          "Eis here carries a strong temporal sense ('until Christ came'), matching v. 23's 'until faith should be revealed' and v. 25's 'no longer under a guardian.'",
      },
      {
        tag: "Clothing Metaphor (ἐνεδύσασθε, v. 27)",
        detail:
          "Putting on Christ like a garment erases old status walls—Jew and Greek, slave and free, male and female stand as full-rights heirs together.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "παιδαγωγός (paidagōgos)",
        meaning: "child-escort, guardian (source of English pedagogy)",
      },
      {
        language: "Greek",
        term: "κληρονόμος (klēronomos)",
        meaning: "allotted heir, co-owner of the family promise (v. 29)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek term in Galatians 3:24–29 with its household role in Paul's analogy.",
      pairs: [
        { left: "Paidagōgos (v. 24)", right: "Strict escort guarding a minor until maturity" },
        { left: "Eis Christon (v. 24)", right: "Temporal marker: 'until Christ arrived'" },
        { left: "Enedysasthe (v. 27)", right: "Clothed yourselves completely with Christ" },
        { left: "Klēronomoi (v. 29)", right: "Full-rights heirs sharing Abraham's promise" },
      ],
      explanation:
        "Grace does not discard Moses in anger—once the Son brings maturity day, the faithful escort's shift is simply complete.",
    },
  },

  "sch-w7-gal-4-pleroma": {
    focalVerse: { bookCode: "GAL", chapter: 4, verse: 5 },
    discoveryHook:
      "In three dense sentences, Paul unveils the entire Trinity working in tight sequence. At the exact moment history reached full ripeness, the Father sent out His pre-existent Son to redeem enslaved heirs, then sent the Son's Spirit into our hearts crying Abba.",
    grammarPoints: [
      {
        tag: "Mirror Sending Verb (ἐξαπέστειλεν, vv. 4 & 6)",
        detail:
          "Paul uses the exact same compound verb twice—first sending the Son from Himself, then sending the Spirit of the Son into our hearts.",
      },
      {
        tag: "Real Humanity (γενόμενον ἐκ γυναικός)",
        detail:
          "The participle genomenon ('born/becoming') paired with pre-existent sending affirms both Christ's eternal deity and true human birth.",
      },
      {
        tag: "Legal Adoption (υἱοθεσία, v. 5)",
        detail:
          "Huiothesia is a Roman legal term granting an adopted child equal inheritance, name, and status—never second-class membership.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "υἱοθεσία (huiothesia)",
        meaning: "huios (son) + tithēmi (place): formal placement as legal heir",
      },
      {
        language: "Aramaic",
        term: "אַבָּא (ʾabbā)",
        meaning: "intimate address 'Father!' echoing Jesus' prayer in Gethsemane (Mark 14:36)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Roman legal term in Galatians 4:5 that describes God placing former slaves inside His family with full inheritance rights.",
      targetStrongs: "G5206",
      explanation:
        "Huiothesia ('adoption as sons') gives every believer—men and women alike—full legal standing and the Spirit's cry of 'Abba, Father!'",
    },
  },

  "sch-w7-gal-5-energoumene": {
    focalVerse: { bookCode: "GAL", chapter: 5, verse: 6 },
    discoveryHook:
      "In five electric words, Paul rescues grace from both legalism and laziness. Neither circumcision nor its absence counts for anything in Christ; what counts is faith actively energizing itself through love.",
    grammarPoints: [
      {
        tag: "Double Freedom Emphasis (v. 1)",
        detail:
          "Tē eleutheria hēmas Christos ēleutherōsen pairs noun and verb of the same root—'for freedom Christ freed us'—followed by stēkete ('lock your boots').",
      },
      {
        tag: "Severed vs. Working (vv. 4 & 6)",
        detail:
          "Both katērgethēte ('rendered idle/unplugged,' from kata + ergon) and energoumenē ('actively operating,' from en + ergon) share the root ergon ('work').",
      },
      {
        tag: "Middle/Passive Participle (ἐνεργουμένη)",
        detail:
          "Faith does not merely sit on a shelf as mental agreement; love is the live current through which genuine trust acts.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Root Contrast: -ergon in Galatians 5:4 vs. 5:6",
      pairs: [
        {
          leftWord: "κατηργήθητε",
          leftTranslit: "katērgethēte",
          leftRoots: "G2673 · kata- + ergon",
          leftGloss: "Unplugged / rendered idle from Christ",
          rightWord: "ἐνεργουμένη",
          rightTranslit: "energoumenē",
          rightRoots: "G1754 · en- + ergon",
          rightGloss: "Powered / actively working through love",
          relation: "Same root ergon",
          dir: "ltr",
        },
      ],
      takeaway:
        "Relying on law unplugs you from grace's circuit; living faith runs hot with active love.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek term from Galatians 5:1–6 with its role in Paul's defense of gospel freedom.",
      pairs: [
        { left: "Stēkete (v. 1)", right: "Hold your ground; never pick up the yoke again" },
        { left: "Katērgethēte (v. 4)", right: "Severed/unplugged by trusting a law system" },
        { left: "Apekdechometha (v. 5)", right: "Eagerly awaiting righteousness' hope by faith" },
        { left: "Energoumenē (v. 6)", right: "Active energy—faith expressing itself through love" },
      ],
      explanation:
        "Galatians 5:6 shuts both doors at once: legalism loses Christ, and apathy lacks real living faith.",
    },
  },

  "sch-w7-gal-5-karpos": {
    focalVerse: { bookCode: "GAL", chapter: 5, verse: 22 },
    discoveryHook:
      "English hides a quiet grammatical jewel between the works of the flesh and the fruit of the Spirit. Flesh fragments into plural works pulling in every direction, while the Spirit grows one singular fruit—an organic cluster of nine inseparable traits.",
    grammarPoints: [
      {
        tag: "Plural vs. Singular Shift",
        detail:
          "Paul writes ta erga (plural, v. 19) for flesh's fractured chaos, then ho karpos (singular, v. 22) for the unified character Christ's Spirit produces.",
      },
      {
        tag: "Active Crucifixion (v. 24)",
        detail:
          "Unlike passive synestaurōmai in Gal 2:20, here believers actively crucified (estaurōsan) the flesh's cravings when stepping into Christ.",
      },
      {
        tag: "Marching Cadence (στοιχῶμεν, v. 25)",
        detail:
          "Stoicheō means keeping tight formation in a military column—since the Spirit gives us life, match His stride.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Fragmented Plural vs. Unified Singular",
      pairs: [
        {
          leftWord: "τὰ ἔργα",
          leftTranslit: "ta erga",
          leftRoots: "Plural · v. 19",
          leftGloss: "Scattered works of the flesh",
          rightWord: "ὁ καρπός",
          rightTranslit: "ho karpos",
          rightRoots: "Singular · v. 22",
          rightGloss: "One organic cluster of the Spirit",
          relation: "Number contrast",
          dir: "ltr",
        },
      ],
      takeaway:
        "Love, joy, peace, and the rest are not buffet options—they are nine facets of one Christlike harvest grown by the same Spirit.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the singular Greek noun in Galatians 5:22 that unites all nine Spirit-grown traits into one organic harvest.",
      targetStrongs: "G2590",
      explanation:
        "Karpos is deliberately singular—contrasting the fractured plural works of the flesh with one integrated portrait of Jesus' character.",
    },
  },

  "sch-w7-1th-1-triad": {
    focalVerse: { bookCode: "1TH", chapter: 1, verse: 3 },
    discoveryHook:
      "You are reading one of the earliest surviving paragraphs of the New Testament. Paul's famous triad of faith, love, and hope appears here already fused with three muscular action nouns—work, exhausting labor, and steadfast endurance.",
    grammarPoints: [
      {
        tag: "Earliest Triad With Action Nouns",
        detail:
          "Each virtue governs a subjective genitive: ergon ('deed produced by faith'), kopos ('sweaty toil driven by love'), and hypomonē ('holding steady under hope').",
      },
      {
        tag: "Beloved Election (v. 4)",
        detail:
          "Calling them ēgapēmenoi hypo tou theou ('loved by God') roots divine choice in warm covenant affection rather than cold abstraction.",
      },
      {
        tag: "Nautical Assurance (πληροφορία, v. 5)",
        detail:
          "Literally 'full carriage,' plērophoria pictures sails bulging full of wind—the gospel struck Thessalonica with undeniable Spirit-born conviction.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "κόπος (kopos)",
        meaning: "wearisome labor, toil to the point of sweat and fatigue",
      },
      {
        language: "Greek",
        term: "ὑπομονή (hypomonē)",
        meaning: "hypo- (under) + menō (remain): staying firm under pressure",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Three-Tiered Triad of 1 Thessalonians 1:3",
      rows: [
        {
          badge: "Past → Active",
          ref: "1 Thess 1:3a",
          script: "τὸ ἔργον τῆς πίστεως",
          dir: "ltr",
          text: "Work produced by faith—visible obedience proving real trust.",
          barWeight: 3,
        },
        {
          badge: "Present → Costly",
          ref: "1 Thess 1:3b",
          script: "ὁ κόπος τῆς ἀγάπης",
          dir: "ltr",
          text: "Labor prompted by love—rolling up sleeves until muscles ache.",
          barWeight: 4,
        },
        {
          badge: "Future → Steady",
          ref: "1 Thess 1:3c",
          script: "ἡ ὑπομονὴ τῆς ἐλπίδος",
          dir: "ltr",
          text: "Endurance anchored in hope—holding the line until Christ returns.",
          barWeight: 5,
        },
      ],
      takeaway:
        "Barely six weeks old in the faith, these believers already displayed the classic triad in visible, exhausting, courageous form.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each muscular Greek noun from 1 Thessalonians 1:3 with the virtue that powers it.",
      pairs: [
        { left: "Ergon ('active deed')", right: "Pistis — faith that steps into action" },
        { left: "Kopos ('sweaty toil')", right: "Agapē — love that serves at real cost" },
        { left: "Hypomonē ('staying under')", right: "Elpis — hope that outlasts pressure" },
      ],
      explanation:
        "In Paul's very first church letter, faith works, love sweats, and hope refuses to quit.",
    },
  },

  "sch-w6-1th-4-apantesis": {
    focalVerse: { bookCode: "1TH", chapter: 4, verse: 17 },
    discoveryHook:
      "Two loaded civic terms from the Roman world turn 1 Thessalonians 4 upside down. Parousia named a king's official royal arrival, and apantēsis named townspeople walking out the gate to welcome that king—and escort Him straight back into their city.",
    grammarPoints: [
      {
        tag: "Civic Escort Noun (ἀπάντησις)",
        detail:
          "Appearing elsewhere in the NT only at Matthew 25:6 and Acts 28:15, eis apantēsin depicts a delegation greeting an arriving dignitary outside town to accompany him home.",
      },
      {
        tag: "Imperial Arrival (παρουσία, v. 15)",
        detail:
          "Parousia described a Caesar or governor entering a province in state—Paul boldly transfers the royal welcome vocabulary to King Jesus.",
      },
      {
        tag: "Ultimate Climax (σὺν κυρίῳ)",
        detail:
          "Everything builds toward one quiet promise: houtōs pantote syn kyriō esometha—we will always be with the Lord.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "παρουσία (parousia)",
        meaning: "presence, official royal visit or arrival (from par-eimi, be present)",
      },
      {
        language: "Greek",
        term: "ἀπάντησις (apantēsis)",
        meaning: "ceremonial meeting outside the gates to escort an arriving ruler inward",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek civic noun in 1 Thessalonians 4:17 used elsewhere when Romans walked out to welcome Paul and escort him back into Rome.",
      targetStrongs: "G529",
      explanation:
        "Apantēsis transforms popular escapist pictures: believers rise to greet the descending King and escort Him in triumph, never away from His renewed creation.",
    },
  },

  "sch-w7-1th-5-pax": {
    focalVerse: { bookCode: "1TH", chapter: 5, verse: 3 },
    discoveryHook:
      "Coins and stone arches across Thessalonica loudly advertised Caesar's pledge of Pax et Securitas—peace and security. Paul quotes that exact imperial slogan in Greek and punctures it with sudden labor-pain imagery, then reminds believers they already belong to the coming Day.",
    grammarPoints: [
      {
        tag: "Imperial Slogan Echo (εἰρήνη καὶ ἀσφάλεια)",
        detail:
          "Eirēnē kai asphaleia mirrors Rome's celebrated Pax et Securitas propaganda—false peace built on swords evaporates when the real Lord arrives.",
      },
      {
        tag: "Identity Before Imperative (v. 5)",
        detail:
          "Calling believers huioi phōtos ('sons of light') is a Semitic idiom meaning people characterized by daylight—wakeful living flows from who you already are.",
      },
      {
        tag: "Earliest Armor Preview (v. 8)",
        detail:
          "Echoing Isaiah 59:17, Paul equips alert believers with a breastplate of faith and love and a helmet of salvation-hope years before Ephesians 6.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Imperial Slogan vs. Christian Identity",
      pairs: [
        {
          leftWord: "εἰρήνη καὶ ἀσφάλεια",
          leftTranslit: "eirēnē kai asphaleia",
          leftRoots: "v. 3 · Pax et Securitas",
          leftGloss: "Empire's fragile peace & safety claim",
          rightWord: "υἱοὶ φωτός",
          rightTranslit: "huioi phōtos",
          rightRoots: "v. 5 · sons of light",
          rightGloss: "Sober, awake citizens of Christ's Day",
          relation: "Subverted slogan",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul does not stir panic about the Day of the Lord; he replaces Rome's hollow lullaby with calm, clear-eyed readiness.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek phrase from 1 Thessalonians 5:3–9 with its subversive contrast against Roman imperial claims.",
      pairs: [
        { left: "Eirēnē kai asphaleia", right: "Echoes Caesar's fragile Pax et Securitas slogan" },
        { left: "Ōdin ('labor pains')", right: "Inevitable, sudden onset once the hour begins" },
        { left: "Nēphōmen ('stay sober')", right: "Clear-eyed watchfulness, not panicky bunker fear" },
        { left: "Sōtēria (v. 9)", right: "True deliverance granted through Christ, not Caesar" },
      ],
      explanation:
        "Where emperors promised security by force, Paul points to a salvation appointed by God through Jesus Christ.",
    },
  },

  "sch-w7-2th-2-katechon": {
    focalVerse: { bookCode: "2TH", chapter: 2, verse: 8 },
    discoveryHook:
      "Panic swept Thessalonica over a forged claim that the Day of the Lord had already begun. Paul answers with one of history's most debated puzzles—a mysterious restrainer in both neuter and masculine forms—yet ends the suspense effortlessly: Jesus finishes the lawless one with a single breath from His mouth.",
    grammarPoints: [
      {
        tag: "Neuter Force / Masculine Person (vv. 6–7)",
        detail:
          "Paul writes to katechon ('what restrains,' neuter) in v. 6 and ho katechōn ('the one restraining,' masculine) in v. 7—scholars debate Roman order, the Spirit, or angelic agency.",
      },
      {
        tag: "Isaiah 11:4 LXX Echo (v. 8)",
        detail:
          "Tō pneumati tou stomatos ('by the breath of His mouth') quotes Messiah's effortless victory word from Isaiah 11:4—evil never fights God on equal terms.",
      },
      {
        tag: "Cancellation Verb (καταργήσει)",
        detail:
          "Katargeō means to abolish, disarm, or render completely powerless by the mere brilliance (epiphaneia) of Christ's royal arrival.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "κατέχω (katechō)",
        meaning: "to hold back, restrain, keep down (also 'suppress' in Rom 1:18)",
      },
      {
        language: "Greek",
        term: "ἐπιφάνεια (epiphaneia)",
        meaning: "dazzling royal appearing (root of English Epiphany)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek verb in 2 Thessalonians 2:8 showing Christ effortlessly canceling and disarming the lawless one simply by appearing.",
      targetStrongs: "G2673",
      explanation:
        "Katargeō strips evil of every ounce of force—there is zero cosmic stalemate when the true King steps onto the stage.",
    },
  },

  "sch-w6-1co-1-skandalon": {
    focalVerse: { bookCode: "1CO", chapter: 1, verse: 23 },
    discoveryHook:
      "In polite Roman society, educated speakers avoided even saying the word cross. Paul puts a crucified Messiah squarely at the center—an offense like a baited trap-stick to Jews and pure moron-talk to Greeks—yet God's very power and wisdom.",
    grammarPoints: [
      {
        tag: "Trap-Stick Noun (σκάνδαλον)",
        detail:
          "Skandalon originally described the trigger stick of a snare trap; a crucified Messiah tripped every expectation of a conquering king under Deuteronomy 21:23.",
      },
      {
        tag: "Intellectual Mockery (μωρία)",
        detail:
          "Mōria means absurdity or folly (related to English moron)—Paul refuses to trim the cross down to win philosophical applause.",
      },
      {
        tag: "Perfect Passive Participle (ἐσταυρωμένον)",
        detail:
          "Christ 'having been crucified' stays eternally identified by Calvary—even after the resurrection, the cross defines His reign.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "σκάνδαλον (skandalon)",
        meaning: "trigger stick of a trap, offense (source of English scandal)",
      },
      {
        language: "Greek",
        term: "μωρία (mōria)",
        meaning: "foolishness, absurdity (root of English moron, sophomore)",
      },
    ],
    witnessCard: {
      verseRef: "1 Corinthians 1:23",
      cruxTitle: "'To Gentiles' vs. 'To Greeks'",
      columns: [
        {
          witness: "P46 · ℵ · A · B · C",
          reading: "ἔθνεσιν δὲ μωρίαν",
          dir: "ltr",
          translation: "and foolishness to Gentiles",
          note: "Overwhelmingly attested by the earliest papyrus and uncial witnesses, widening the scope beyond Greek philosophy to all nations.",
        },
        {
          witness: "Byzantine · Textus Receptus",
          reading: "Ἕλλησιν δὲ μωρίαν",
          dir: "ltr",
          translation: "and foolishness to Greeks",
          note: "Likely conformed by scribes to match 'Greeks' in vv. 22 and 24 right beside it.",
        },
      ],
      verdict:
        "Modern critical editions print ethnesin ('Gentiles') on overwhelming early evidence—showing scribes naturally harmonized the rarer word to surrounding 'Greeks.'",
    },
    diagram: {
      kind: "wordplay",
      title: "The Upside-Down Cross Paradox",
      pairs: [
        {
          leftWord: "σκάνδαλον",
          leftTranslit: "skandalon",
          leftRoots: "v. 23 · to Jews",
          leftGloss: "Stumbling-block / cursed trap",
          rightWord: "δύναμις",
          rightTranslit: "dynamis",
          rightRoots: "v. 24 · to called",
          rightGloss: "Power of God to save",
          relation: "Reversed by calling",
          dir: "ltr",
        },
        {
          leftWord: "μωρία",
          leftTranslit: "mōria",
          leftRoots: "v. 23 · to Gentiles",
          leftGloss: "Absurd foolishness",
          rightWord: "σοφία",
          rightTranslit: "sophia",
          rightRoots: "v. 24 · to called",
          rightGloss: "True wisdom of God",
          relation: "Reversed by calling",
          dir: "ltr",
        },
      ],
      takeaway:
        "God does not defeat human pride with louder spectacle—He dismantles it with a crucified King.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek keyword in 1 Corinthians 1:18–25 with its first-century cultural impact.",
      pairs: [
        { left: "Skandalon", right: "Offensive trap-stick overturning Jewish messianic expectations" },
        { left: "Mōria", right: "Seeming absurdity that humbled Greek philosophical pride" },
        { left: "Estaurōmenon (perf.)", right: "Risen Lord who remains forever the Crucified One" },
        { left: "Dynamis / Sophia", right: "What the cross truly becomes to those God calls" },
      ],
      explanation:
        "Even the Palatine Alexamenos graffito (~AD 200) confirms how deeply the crucified Jesus shocked imperial pride.",
    },
  },

  "sch-w7-1co-1-fourfold": {
    focalVerse: { bookCode: "1CO", chapter: 1, verse: 30 },
    discoveryHook:
      "In status-obsessed Corinth, Paul crowns Christ with four nouns that strip every human boast bare. God didn't merely hand us a booklet about wisdom, righteousness, holiness, and redemption—Christ Himself became all four for us.",
    grammarPoints: [
      {
        tag: "Source Formula (ἐξ αὐτοῦ)",
        detail:
          "Starting the sentence with ex autou ('out of Him / because of Him') assigns 100% of our union in Christ to God's initiative, never human résumé.",
      },
      {
        tag: "Subjunctive Purpose (ἵνα... καυχάσθω, v. 31)",
        detail:
          "Quoting Jeremiah 9:24, Paul redirects boasting away from pedigree or rhetoric straight to the Lord alone.",
      },
      {
        tag: "Non-Entities Reversal (τὰ μὴ ὄντα, v. 28)",
        detail:
          "God deliberately selects 'the things that are not' to nullify 'the things that are,' echoing Israel's humble calling.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Gifts Wrapped Inside One Person (1 Cor 1:30)",
      rows: [
        {
          badge: "Umbrella Gift",
          ref: "1 Cor 1:30a",
          script: "σοφία",
          dir: "ltr",
          text: "Wisdom from God—reversing Corinth's obsession with clever speech.",
          barWeight: 3,
        },
        {
          badge: "Past Verdict",
          ref: "1 Cor 1:30b",
          script: "δικαιοσύνη",
          dir: "ltr",
          text: "Righteousness—courtroom standing granted freely in Christ.",
          barWeight: 4,
        },
        {
          badge: "Present Renewal",
          ref: "1 Cor 1:30c",
          script: "ἁγιασμός",
          dir: "ltr",
          text: "Holiness / sanctification—set apart for God day by day.",
          barWeight: 4,
        },
        {
          badge: "Final Rescue",
          ref: "1 Cor 1:30d",
          script: "ἀπολύτρωσις",
          dir: "ltr",
          text: "Redemption—ransomed release completed at resurrection day.",
          barWeight: 5,
        },
      ],
      takeaway:
        "All three tenses of salvation—justified, being sanctified, finally redeemed—unfold inside Christ Himself.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each of Paul's four Christ-gifts in 1 Corinthians 1:30 with what it supplies.",
      pairs: [
        { left: "Sophia", right: "True wisdom eclipsing worldly status and rhetoric" },
        { left: "Dikaiosynē", right: "Righteous standing declared before God" },
        { left: "Hagiasmos", right: "Ongoing consecration and holiness of life" },
        { left: "Apolytrōsis", right: "Full ransom release from sin and death" },
      ],
      explanation:
        "Because Christ Himself is all four gifts, no Corinthian—and no believer today—has room to boast except in the Lord.",
    },
  },

  "sch-w7-1co-2-pneumatikos": {
    focalVerse: { bookCode: "1CO", chapter: 2, verse: 14 },
    discoveryHook:
      "A brilliant human mind can solve complex equations and still dismiss the cross as nonsense. Paul contrasts the psychikos person running on bare human soul-power with the pneumatikos person whose eyes the Spirit of God opens to Christ.",
    grammarPoints: [
      {
        tag: "Key Adjective Pair (ψυχικός / πνευματικός)",
        detail:
          "Psychikos never means 'unintelligent'—it means unassisted natural humanity without the Spirit. Only pneumatikos receives God's deep things.",
      },
      {
        tag: "Same Word for Discernment (ἀνακρίνεται)",
        detail:
          "Anakrinō reappears from judicial examination (cf. Acts 17:11): spiritual truth is properly appraised only by Spirit-lit perception.",
      },
      {
        tag: "Isaiah 40:13 Reclaimed (v. 16)",
        detail:
          "Isaiah asked who has known YHWH's mind; Paul answers astonishingly that ordinary believers possess nous Christou—the mind of Christ.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ψυχικός (psychikos)",
        meaning: "pertaining to natural soul-life (psychē), unaided by God's Spirit",
      },
      {
        language: "Greek",
        term: "νοῦς (nous)",
        meaning: "mind, understanding, moral perspective (v. 16: 'mind of Christ')",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Ways of Perceiving Calvary (1 Cor 2:14–15)",
      pairs: [
        {
          leftWord: "ψυχικός",
          leftTranslit: "psychikos",
          leftRoots: "G5591 · psychē",
          leftGloss: "Natural mind—calls the cross folly",
          rightWord: "πνευματικός",
          rightTranslit: "pneumatikos",
          rightRoots: "G4152 · pneuma",
          rightGloss: "Spirit-led mind—discerns God's wisdom",
          relation: "Operating source",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul uses -ikos adjectives to name what powers a life, refusing later Gnostic attempts to split Christians into elite castes.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek adjective in 1 Corinthians 2:14 describing the 'natural' person whose unaided mind finds Spirit-given truths foolish.",
      targetStrongs: "G5591",
      explanation:
        "Psychikos is not an insult to intelligence; it marks human perception operating without the illuminating Spirit of God.",
    },
  },

  "sch-w7-1co-3-naos": {
    focalVerse: { bookCode: "1CO", chapter: 3, verse: 16 },
    discoveryHook:
      "English hides two crucial clues in this famous temple verse. First, 'you' is plural—Paul calls the whole gathered congregation God's dwelling. Second, he picks naos, the innermost Holy of Holies, and seals the warning with a chilling verb mirror.",
    grammarPoints: [
      {
        tag: "Plural Verb (ἐστέ)",
        detail:
          "Unlike the individual focus later in 6:19, 3:16 addresses the community together: 'you all are God's temple,' where His Spirit dwells in your midst.",
      },
      {
        tag: "Naos vs. Hieron",
        detail:
          "Hieron denotes the sprawling temple complex and outer courts; naos is strictly the inner sanctuary where God's glory rests.",
      },
      {
        tag: "Mirror Judgment (φθείρει / φθερεῖ, v. 17)",
        detail:
          "Paul pairs present phtheirei ('destroys/corrupts through factions') with future phtherei ('God will destroy')—exact poetic measure-for-measure justice.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Tense Shift & Sanctuary Warning (1 Cor 3:17)",
      pairs: [
        {
          leftWord: "φθείρει",
          leftTranslit: "phtheirei",
          leftRoots: "Present active",
          leftGloss: "Vandalizes God's temple by division",
          rightWord: "φθερεῖ",
          rightTranslit: "phtherei",
          rightRoots: "Future active",
          rightGloss: "God will ruin that vandal",
          relation: "Lex talionis",
          dir: "ltr",
        },
      ],
      takeaway:
        "Factional gossip isn't harmless church drama—when God's Spirit inhabits the gathered body, splitting it vandalizes the Holy of Holies.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek word for 'temple' in 1 Corinthians 3:16 that specifically denotes the innermost Holy of Holies rather than outer courtyards.",
      targetStrongs: "G3485",
      explanation:
        "Naos elevates a humble Corinthian house church above every marble shrine in town—God's own sanctuary lives inside His unified people.",
    },
  },

  "sch-w7-1co-6-bought": {
    focalVerse: { bookCode: "1CO", chapter: 6, verse: 20 },
    discoveryHook:
      "Corinthian readers knew the marketplace transaction called sacral manumission: a deity's treasury bought a slave at a steep price so no former master could ever reclaim them. Now Paul applies naos to each believer's physical body, shattering Greek disdain for flesh and bone.",
    grammarPoints: [
      {
        tag: "Marketplace Purchase (ἠγοράσθητε τιμῆς)",
        detail:
          "Aorist passive ēgorasthēte ('you were bought') plus genitive of price timēs ('for a price') signifies permanent transfer of ownership off sin's slave block.",
      },
      {
        tag: "Anti-Dualism Body Theology",
        detail:
          "Greek elites dismissed the body as a disposable shell. Calling to sōma a temple of the Spirit honors physical life as sacred space awaiting resurrection.",
      },
      {
        tag: "Emphatic Command (δοξάσατε δή)",
        detail:
          "The particle dē adds urgency to the aorist imperative: therefore—make it real right now—glorify God in your body.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἀγοράζω (agorazō)",
        meaning: "to buy in the marketplace (from agora, public market square)",
      },
      {
        language: "Greek",
        term: "τιμή (timē)",
        meaning: "price paid, honor, high value (source of Timothy, 'honoring God')",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each term from 1 Corinthians 6:19–20 with its first-century marketplace or temple picture.",
      pairs: [
        { left: "Naos (v. 19)", right: "Your physical body is a sanctuary of the Spirit" },
        { left: "Ouk este heautōn", right: "Ownership changed—you no longer belong to yourself" },
        { left: "Ēgorasthēte timēs", right: "Purchased off the slave block at infinite cost" },
        { left: "Doxasate dē", right: "Urgent call to bring God honor through bodily life" },
      ],
      explanation:
        "Like Delphi's manumission walls listing slaves bought free for a god, Christ's cross serves as our permanent receipt of liberation.",
    },
  },

  "sch-w6-1co-8-shema": {
    focalVerse: { bookCode: "1CO", chapter: 8, verse: 6 },
    discoveryHook:
      "Barely twenty-two years after Easter, a former Pharisee writes one of the boldest monotheistic sentences in history. Paul takes Israel's sacred Shema—Deuteronomy 6:4—and carefully maps God onto the Father and Lord onto Jesus Christ.",
    grammarPoints: [
      {
        tag: "Re-Mapped Shema (Deut 6:4 LXX)",
        detail:
          "Israel confessed 'one Lord, one God.' Paul keeps strict monotheism intact while placing the Father as 'one God' and Jesus as 'one Lord' inside that single divine identity.",
      },
      {
        tag: "Symmetric Prepositions (ἐξ οὗ / δι' οὗ)",
        detail:
          "All things exist from (ex hou) and for (eis auton) the Father, and through (di' hou) Jesus Christ—sharing creation and redemption side by side.",
      },
      {
        tag: "Ultra-Early High Christology",
        detail:
          "Written around AD 55, 1 Corinthians 8:6 proves Jesus was already worshipped alongside the Creator within the first Jewish generation.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Splitting the Shema (Deut 6:4 → 1 Cor 8:6)",
      rows: [
        {
          badge: "Shema Source",
          ref: "Deut 6:4 LXX",
          script: "Κύριος ὁ Θεὸς ἡμῶν Κύριος εἷς",
          dir: "ltr",
          text: "Israel's creed: 'The LORD our God, the LORD is one.'",
          barWeight: 3,
        },
        {
          badge: "God → Father",
          ref: "1 Cor 8:6a",
          script: "εἷς Θεὸς ὁ πατήρ · ἐξ οὗ",
          dir: "ltr",
          text: "One God, the Father—from whom all things came and for whom we exist.",
          barWeight: 4,
        },
        {
          badge: "Lord → Jesus",
          ref: "1 Cor 8:6b",
          script: "εἷς Κύριος Ἰησοῦς Χριστός · δι' οὗ",
          dir: "ltr",
          text: "One Lord, Jesus Christ—through whom all things came and through whom we live.",
          barWeight: 4,
        },
      ],
      takeaway:
        "Paul does not add a second god—he expands Israel's own confession to show Jesus stands inside the one Creator's identity.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each clause of 1 Corinthians 8:6 with the way Paul maps Deuteronomy 6:4.",
      pairs: [
        { left: "Heis Theos ho patēr", right: "Maps 'God' from the Shema to the Father" },
        { left: "Ex hou ta panta", right: "Names the Father as ultimate source of creation" },
        { left: "Heis Kyrios Iēsous Christos", right: "Maps YHWH's LXX title 'Lord' to Jesus" },
        { left: "Di' hou ta panta", right: "Names Jesus as agent through whom all things exist" },
      ],
      explanation:
        "Long before fourth-century councils, the earliest apostolic letters placed Jesus squarely inside Israel's one-God confession.",
    },
  },

  "sch-w7-1co-10-rock": {
    focalVerse: { bookCode: "1CO", chapter: 10, verse: 4 },
    discoveryHook:
      "Repeating the word all five times, Paul reminds arrogant Corinthians that sharing cloud, sea, manna, and water never immunized Israel against failure. Then he drops a stunning claim of pre-incarnate Christology: the spiritual Rock accompanying them through the wilderness was Christ.",
    grammarPoints: [
      {
        tag: "Five-Fold 'All' (πάντες, vv. 1–4)",
        detail:
          "Paul hammers pantes repeatedly to set up v. 5's sobering contrast—yet with most of them God was not pleased.",
      },
      {
        tag: "OT 'Rock' Title (haṣ-Ṣûr)",
        detail:
          "Deuteronomy 32 uses 'The Rock' repeatedly for YHWH Himself; Paul boldly identifies that supernatural provider as ho Christos.",
      },
      {
        tag: "Imperfect Participle (ἀκολουθούσης)",
        detail:
          "Following right alongside them mile after mile—Christ's sustaining presence kept traveling with Israel throughout the desert.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "צוּר (ṣûr)",
        meaning: "bedrock, cliff—classic Deuteronomy 32 covenant title for YHWH",
      },
      {
        language: "Greek",
        term: "πνευματικός (pneumatikos)",
        meaning: "Spirit-supplied, supernatural—never 'imaginary' or 'unreal'",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Exodus motif in 1 Corinthians 10:1–4 with Paul's theological point.",
      pairs: [
        { left: "Pantes × 5 ('all')", right: "Shared privileges never guarantee faithfulness" },
        { left: "Pneumatikos ('spiritual')", right: "Supernaturally provided by God's Spirit" },
        { left: "Akolouthousa ('accompanying')", right: "Continuous wilderness presence mile by mile" },
        { left: "Hē petra ēn ho Christos", right: "Pre-incarnate Christ identified with YHWH the Rock" },
      ],
      explanation:
        "Paul knows later Jewish legends of a rolling stone, yet he anchors the truth in the living Messiah walking with His people.",
    },
  },

  "sch-w7-1co-11-diakrino": {
    focalVerse: { bookCode: "1CO", chapter: 11, verse: 29 },
    discoveryHook:
      "Archaeology in Corinth exposes why Paul wrote so fiercely about the Lord's Table. Wealthy hosts reclined inside small dining rooms eating well while poor workers waited hungry outside. Failing to discern the body meant missing both Christ's broken sacrifice and the hungry sibling across the room.",
    grammarPoints: [
      {
        tag: "Transmission Pair (παρέλαβον / παρέδωκα, v. 23)",
        detail:
          "Formal rabbinic verbs meaning 'received intact / handed on reliably' give us the earliest written account of the Last Supper in history.",
      },
      {
        tag: "Adverb, Not Status (ἀναξίως, v. 27)",
        detail:
          "Anaxiōs is an adverb describing how someone approaches the meal—with selfish indifference—not whether a repentant sinner feels morally flawless.",
      },
      {
        tag: "Dual Sense of διακρίνων τὸ σῶμα",
        detail:
          "Diakrinō ('distinguish, recognize properly') honors both the unique meaning of Christ's broken body and the unity of His gathered church body.",
      },
    ],
    witnessCard: {
      verseRef: "1 Corinthians 11:24",
      cruxTitle: "Short Clause vs. Added 'Broken'",
      columns: [
        {
          witness: "P46 · ℵ* · A · B · C*",
          reading: "τοῦτό μού ἐστιν τὸ σῶμα τὸ ὑπὲρ ὑμῶν",
          dir: "ltr",
          translation: "This is My body, which is for you",
          note: "Earliest and strongest witnesses stop cleanly at hyper hymōn without an extra participle.",
        },
        {
          witness: "ℵc · C3 · D2 · Byz · TR",
          reading: "τὸ ὑπὲρ ὑμῶν κλώμενον",
          dir: "ltr",
          translation: "which is broken for you",
          note: "Later scribes likely added klōmenon to echo the bread-breaking verb eklasen just before it, despite John 19:36.",
        },
      ],
      verdict:
        "External evidence decisively favors the concise early reading 'which is for you,' keeping the spotlight firmly on substitutionary grace.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek participle in 1 Corinthians 11:29 meaning 'recognizing / discerning' properly when sharing the Lord's Table.",
      targetStrongs: "G1252",
      explanation:
        "Diakrinōn challenges class-divided Corinthians to recognize both Calvary's bread and every brother and sister gathered around the meal.",
    },
  },

  "sch-w7-1co-13-verbs": {
    focalVerse: { bookCode: "1CO", chapter: 13, verse: 5 },
    discoveryHook:
      "Every English Bible turns 1 Corinthians 13 into warm adjectives like patient, kind, and rude. In the original Greek, Paul uses fifteen active present-tense verbs and zero adjectives—because biblical love is habitual action toward hard people, never a fleeting mood.",
    grammarPoints: [
      {
        tag: "15 Present Active Verbs",
        detail:
          "Present-tense verbs like makrothymei ('stays long-fused') and chrēsteuetai ('acts kindly') describe practiced lifestyle conduct right inside church conflict.",
      },
      {
        tag: "Accounting Term (οὐ λογίζεται)",
        detail:
          "The exact ledger verb of Romans 4: love refuses to enter somebody's offense into an enduring grudge spreadsheet.",
      },
      {
        tag: "Four-Fold Climax (πάντα, v. 7)",
        detail:
          "Love covers like a roof (stegei), trusts, hopes, and holds the battle line (hypomenei) under pressure.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Architecture of Love's 15 Verbs (1 Cor 13:4–7)",
      rows: [
        {
          badge: "Opening Pair (2)",
          ref: "1 Cor 13:4a",
          script: "μακροθυμεῖ · χρηστεύεται",
          dir: "ltr",
          text: "Two positive action verbs lead: exercises long patience and acts usefully.",
          barWeight: 2,
        },
        {
          badge: "Guardrails (8)",
          ref: "1 Cor 13:4b–6a",
          script: "οὐ ζηλοῖ ... οὐ λογίζεται",
          dir: "ltr",
          text: "Eight sharp 'does not' verbs expose Corinthian envy, ego, anger, and ledgers.",
          barWeight: 5,
        },
        {
          badge: "Truth Pivot (1)",
          ref: "1 Cor 13:6b",
          script: "συγχαίρει τῇ ἀληθείᾳ",
          dir: "ltr",
          text: "Rejoices alongside the truth—love never celebrates harm or deceit.",
          barWeight: 2,
        },
        {
          badge: "Panta Finale (4)",
          ref: "1 Cor 13:7",
          script: "στέγει · πιστεύει · ἐλπίζει · ὑπομένει",
          dir: "ltr",
          text: "Four relentless 'all things' verbs carry love straight through the storm.",
          barWeight: 4,
        },
      ],
      takeaway:
        "Sandwiched between chapters 12 and 14 on fighting over spiritual gifts, Paul's hymn is a loving surgical scalpel aimed at pride.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each vivid Greek verb in 1 Corinthians 13:4–7 with its practical image.",
      pairs: [
        { left: "Makrothymei", right: "Stays long-fused rather than snapping quickly" },
        { left: "Ou logizetai to kakon", right: "Keeps zero spreadsheet logging past wrongs" },
        { left: "Stegei (v. 7)", right: "Covers and shields like a waterproof roof" },
        { left: "Hypomenei (v. 7)", right: "Holds its ground firmly under hard trials" },
      ],
      explanation:
        "Because every term is an active Greek verb, love can be practiced faithfully even on days feelings run dry.",
    },
  },

  "sch-1cor-13-agape": {
    focalVerse: { bookCode: "1CO", chapter: 13, verse: 5 },
    discoveryHook:
      "Couples frame 1 Corinthians 13 for wedding halls, yet Paul aimed it directly at church members rivaling each other with flashy gifts. Every single trait is a present-tense verb—culminating in love refusing to keep an accounting ledger of hurts.",
    grammarPoints: [
      {
        tag: "Accounting Ledger Verb (λογίζεται)",
        detail:
          "Logizomai is the same bookkeeping verb Paul uses when God credits righteousness to Abraham in Romans 4—grace writes forgiveness, never resentment.",
      },
      {
        tag: "Unprovoked Spirit (οὐ παροξύνεται)",
        detail:
          "Paroxynomai gives English 'paroxysm'—love refuses to flare up into irritable outbursts when poked.",
      },
      {
        tag: "Lasting Triumph (οὐδέποτε πίπτει, v. 8)",
        detail:
          "Prophecies, tongues, and partial knowledge fade when perfection arrives, yet love never collapses off the stage.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "παροξύνομαι (paroxynomai)",
        meaning: "to be sharply provoked or irritated (root of English paroxysm)",
      },
      {
        language: "Greek",
        term: "λογίζομαι (logizomai)",
        meaning: "to reckon, tally, record on a financial account sheet",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the bookkeeping verb in 1 Corinthians 13:5 that reappears in Romans 4—showing love refuses to log wrongs on a grudge sheet.",
      targetStrongs: "G3049",
      explanation:
        "Logizetai ties interpersonal forgiveness straight to the gospel: God doesn't tally your debts, so love tears up the ledger.",
    },
  },

  "sch-1co-15-creed": {
    focalVerse: { bookCode: "1CO", chapter: 15, verse: 3 },
    discoveryHook:
      "Even skeptical historians date this four-line confession inside Jerusalem within two to five years of Jesus' crucifixion. Paul introduces it with strict rabbinic hand-off verbs, proving the physical resurrection was central bedrock from day one—never a legend invented centuries later.",
    grammarPoints: [
      {
        tag: "Rabbinic Transmission Pair",
        detail:
          "Paralambanō ('officially received,' cf. Hebrew qibbēl) and paradidōmi ('passed on intact,' cf. māsar) signal careful, unaltered preservation of sacred testimony.",
      },
      {
        tag: "Four Rhythmic ὅτι Clauses (vv. 3–5)",
        detail:
          "Four matching 'that' lines stack like a memorized creed: died, buried, raised, appeared—with both death and resurrection anchored 'according to the Scriptures.'",
      },
      {
        tag: "Perfect Passive Resurrection (ἐγήγερται, v. 4)",
        detail:
          "Shifting from aorist verbs (died, buried) to perfect passive egēgertai proclaims Jesus was raised once in history and remains alive right now.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "קִבֵּל / מָסַר (qibbēl / māsar)",
        meaning: "receive / transmit tradition faithfully—exact pair behind paralambanō and paradidōmi",
      },
      {
        language: "Greek",
        term: "ὤφθη (ōphthē)",
        meaning: "appeared / was seen—repeated four times to stack living eyewitnesses (vv. 5–8)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The AD 33–36 Jerusalem Creed (1 Cor 15:3–5)",
      rows: [
        {
          badge: "Line 1 · Aorist",
          ref: "v. 3b",
          script: "ὅτι Χριστὸς ἀπέθανεν",
          dir: "ltr",
          text: "That Christ died for our sins according to the Scriptures.",
          barWeight: 4,
        },
        {
          badge: "Line 2 · Aorist",
          ref: "v. 4a",
          script: "καὶ ὅτι ἐτάφη",
          dir: "ltr",
          text: "And that He was buried—confirming a real, verified death.",
          barWeight: 2,
        },
        {
          badge: "Line 3 · PERFECT",
          ref: "v. 4b",
          script: "καὶ ὅτι ἐγήγερται",
          dir: "ltr",
          text: "And that He has been raised on the third day—and stays risen!",
          barWeight: 4,
        },
        {
          badge: "Line 4 · Witnesses",
          ref: "v. 5",
          script: "καὶ ὅτι ὤφθη Κηφᾷ",
          dir: "ltr",
          text: "And that He appeared to Cephas, then to the Twelve (plus 500+).",
          barWeight: 3,
        },
      ],
      takeaway:
        "Paul likely received this crisp four-line creed from Peter and James right in Jerusalem around AD 35–36 (Galatians 1:18).",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each phrase in 1 Corinthians 15:3–5 with its historical or grammatical significance.",
      pairs: [
        { left: "Parelabon / Paredōka", right: "Technical rabbinic terms for intact transmission" },
        { left: "En prōtois", right: "Ranked 'of first importance'—non-negotiable core" },
        { left: "Egēgertai (perfect passive)", right: "Raised on the third day and still living today" },
        { left: "Ōphthē × 4 (vv. 5–8)", right: "Stacks named, checkable eyewitnesses including living ones" },
      ],
      explanation:
        "Far from late mythmaking, Christianity's resurrection proclamation stands at the very foot of Calvary's week.",
    },
  },

  "sch-1co-15-aparche": {
    focalVerse: { bookCode: "1CO", chapter: 15, verse: 20 },
    discoveryHook:
      "Greek philosophers dreamed of escaping physical bodies forever, yet Paul turns that worldview upside down with two crisp words. Jesus is the firstfruits sheaf proving the exact same embodied harvest follows—raised as a Spirit-powered physical body, never a floating ghost.",
    grammarPoints: [
      {
        tag: "Feast of Firstfruits (ἀπαρχή)",
        detail:
          "Aparchē echoes Leviticus 23's opening barley sheaf offered to God—a guaranteed sample matching the entire harvest still in the field.",
      },
      {
        tag: "Adam–Christ Parallel (vv. 21–22)",
        detail:
          "Two representative heads shape humanity: 'in Adam all die' is answered symmetrically by 'in Christ all will be made alive.'",
      },
      {
        tag: "Powered-By Suffix (-ικός, v. 44)",
        detail:
          "Sōma pneumatikon does not mean immaterial vapor; just like a natural body is animated by mortal soul-life, the risen body is animated forever by God's Spirit.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "ἀπαρχή (aparchē)",
        meaning: "firstfruits—the opening portion guaranteeing the full crop",
      },
      {
        language: "Greek",
        term: "ζῳοποιέω (zōopoieō)",
        meaning: "to make alive, impart undying life (vv. 22, 45)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Leviticus 23 harvest noun in 1 Corinthians 15:20 declaring Christ's resurrection the guaranteed opening sample of ours.",
      targetStrongs: "G536",
      explanation:
        "Aparchē ('firstfruits') links Jesus' empty tomb straight to our future resurrection bodies—same wheat, transformed forever.",
    },
  },

  "sch-w7-1co-15-aparche": {
    focalVerse: { bookCode: "1CO", chapter: 15, verse: 20 },
    discoveryHook:
      "Wave the barley sheaf on the day after the Sabbath—Leviticus 23:11 lands squarely on Resurrection Sunday. Calling Christ the aparchē guarantees our future harvest, while a Roman military parade word arranges history's final victory march until death itself falls.",
    grammarPoints: [
      {
        tag: "Calendar Fulfillment (ἀπαρχή, v. 20)",
        detail:
          "The Torah's firstfruits sheaf was waved the morning after Sabbath during Passover week—matching the exact Sunday of Jesus' resurrection.",
      },
      {
        tag: "Military Division (τάγματι, v. 23)",
        detail:
          "Tagma denotes a regiment marching in order: Christ leads the column, then His people follow at His parousia, then comes the telos.",
      },
      {
        tag: "Psalm 110 + Psalm 8 Fusion (vv. 25–27)",
        detail:
          "Paul welds two royal psalms together so death—never a friendly natural helper—is unveiled as the last enemy stripped of power (katargeitai).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Paul's Three-Stage Resurrection Order (1 Cor 15:23–28)",
      rows: [
        {
          badge: "Wave 1 · Firstfruits",
          ref: "v. 23a",
          script: "ἀπαρχὴ Χριστός",
          dir: "ltr",
          text: "Christ leads the victory column—already raised on Sunday morning.",
          barWeight: 3,
        },
        {
          badge: "Wave 2 · Parousia",
          ref: "v. 23b",
          script: "οἱ τοῦ Χριστοῦ",
          dir: "ltr",
          text: "Those who belong to Christ rise together at His royal arrival.",
          barWeight: 4,
        },
        {
          badge: "Wave 3 · The End",
          ref: "vv. 24–28",
          script: "τὸ τέλος · ὁ θάνατος καταργεῖται",
          dir: "ltr",
          text: "Every hostile power and death itself abolished—God all in all.",
          barWeight: 5,
        },
      ],
      takeaway:
        "History isn't drifting in circles—it marches in ordered divisions toward God filling all in all.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek term in 1 Corinthians 15:20–28 with its biblical or Roman image.",
      pairs: [
        { left: "Aparchē (v. 20)", right: "Barley sheaf waved day after Sabbath (Lev 23:11)" },
        { left: "Tagma (v. 23)", right: "Ordered Roman military division marching behind the King" },
        { left: "Katargeitai (v. 26)", right: "Death—the final enemy—disarmed of all power" },
      ],
      explanation:
        "Easter launches a staged victory march ending with death defeated and creation resting under God's full rule.",
    },
  },

  "sch-w7-1co-15-soma": {
    focalVerse: { bookCode: "1CO", chapter: 15, verse: 44 },
    discoveryHook:
      "Few English phrases spark more confusion than 'spiritual body.' In Greek, -ikos adjectives name what powers something—not what material it is made of. Paul promises a real physical body energized forever by God's Spirit, then taunts death in the words of Isaiah and Hosea.",
    grammarPoints: [
      {
        tag: "Four Seed-to-Harvest Contrasts (vv. 42–44)",
        detail:
          "Sown perishable, dishonored, weak, natural; raised imperishable, glorious, powerful, Spirit-animated—one continuous body transformed.",
      },
      {
        tag: "Instantaneous Blink (ἐν ἀτόμῳ, v. 52)",
        detail:
          "Atomos literally means 'indivisible'—faster than a heartbeat, mortal life gets clothed over with immortality at the final trumpet.",
      },
      {
        tag: "Prophetic Taunt (vv. 54–55)",
        detail:
          "Paul fuses Isaiah 25:8 ('swallowed up in victory') with Hosea 13:14 ('Where, O Death, is your sting?')—victory turns labor into meaning (v. 58).",
      },
    ],
    witnessCard: {
      verseRef: "1 Corinthians 15:51",
      cruxTitle: "Who Sleeps and Who Gets Changed?",
      columns: [
        {
          witness: "B · D2 · Byz",
          reading: "πάντες οὐ κοιμηθησόμεθα, πάντες δὲ ἀλλαγησόμεθα",
          dir: "ltr",
          translation: "we will not all sleep, but we will all be changed",
          note: "Best-attested reading: some believers stay alive until Christ returns, yet every believer undergoes transformation.",
        },
        {
          witness: "ℵ* · C",
          reading: "πάντες κοιμηθησόμεθα, οὐ πάντες δὲ ἀλλαγησόμεθα",
          dir: "ltr",
          translation: "we will all sleep, but not all will be changed",
          note: "Shifted negative particle ou flips the meaning—likely an accidental transposition or doctrinal smoothing.",
        },
        {
          witness: "P46",
          reading: "πάντες οὐ κοιμηθησόμεθα, οὐ πάντες δὲ ἀλλαγησόμεθα",
          dir: "ltr",
          translation: "we will not all sleep, and not all will be changed",
          note: "Very early papyrus negates both clauses, widely viewed as an early scribal conflation of the first two readings.",
        },
      ],
      verdict:
        "Vaticanus, the Byzantine tradition, and the context of 1 Thessalonians 4:15–17 strongly confirm 'we will not all sleep, but we will all be changed.'",
    },
    diagram: {
      kind: "wordplay",
      title: "Four Sown-to-Raised Contrasts (1 Cor 15:42–44)",
      pairs: [
        {
          leftWord: "φθορά",
          leftTranslit: "phthora",
          leftRoots: "v. 42 · sown",
          leftGloss: "Perishable / decaying",
          rightWord: "ἀφθαρσία",
          rightTranslit: "aphtharsia",
          rightRoots: "v. 42 · raised",
          rightGloss: "Imperishable forever",
          relation: "a- privative",
          dir: "ltr",
        },
        {
          leftWord: "ψυχικόν",
          leftTranslit: "psychikon",
          leftRoots: "v. 44 · sown",
          leftGloss: "Soul-animated mortal body",
          rightWord: "πνευματικόν",
          rightTranslit: "pneumatikon",
          rightRoots: "v. 44 · raised",
          rightGloss: "Spirit-powered risen body",
          relation: "-ikos power",
          dir: "ltr",
        },
      ],
      takeaway:
        "Just like a steamship runs on steam rather than being made of steam, a pneumatikon body is flesh-and-bone life powered permanently by the Spirit.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each Greek keyword in 1 Corinthians 15:42–58 with its clear meaning.",
      pairs: [
        { left: "Sōma pneumatikon", right: "Physical body energized permanently by the Spirit" },
        { left: "En atomō (v. 52)", right: "An indivisible instant—faster than a blink" },
        { left: "Aphtharsia / Athanasia", right: "Undecaying life and deathlessness outshining wreaths" },
        { left: "Kopos ouk estin kenos", right: "Your labor in the Lord never evaporates (v. 58)" },
      ],
      explanation:
        "Because resurrection restores physical creation, no quiet act of faithfulness done in Jesus is ever wasted.",
    },
  },

  "sch-2co-3-katoptrizo": {
    focalVerse: { bookCode: "2CO", chapter: 3, verse: 18 },
    discoveryHook:
      "Corinth was celebrated across the Mediterranean for crafting polished bronze hand-mirrors. Paul turns that hometown luxury craft into a single unforgettable participle: as unveiled believers steadily gaze at the Lord's glory, they simultaneously reflect it and are transformed into His likeness.",
    grammarPoints: [
      {
        tag: "Dual-Edge Participle (κατοπτριζόμενοι)",
        detail:
          "A New Testament hapax legomenon, katoptrizomai in the middle voice carries both senses: 'beholding as in a mirror' and 'reflecting like a mirror.'",
      },
      {
        tag: "Gradual Passive (μεταμορφούμεθα)",
        detail:
          "Present passive indicative marks steady, ongoing transformation from glory to glory—God Himself reshapes us as we look at Christ.",
      },
      {
        tag: "Unveiled Contrast (ἀνακεκαλυμμένῳ)",
        detail:
          "Where Moses veiled a fading glow on Sinai, believers stand permanently unveiled before the Spirit of the Lord (v. 17).",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "κάτοπτρον (katoptron)",
        meaning: "mirror (Corinthian bronze craft behind katoptrizomenoi)",
      },
      {
        language: "Greek",
        term: "μεταμορφόω (metamorphoō)",
        meaning: "to transform inward essence (root of English metamorphosis)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Corinthian Mirror Cycle (2 Cor 3:18)",
      pairs: [
        {
          leftWord: "κατοπτριζόμενοι",
          leftTranslit: "katoptrizomenoi",
          leftRoots: "G2734 · Hapax",
          leftGloss: "Beholding & reflecting Christ's glory",
          rightWord: "μεταμορφούμεθα",
          rightTranslit: "metamorphoumetha",
          rightRoots: "G3339 · Present pass.",
          rightGloss: "Being transformed into His image",
          relation: "Cause → Effect",
          dir: "ltr",
        },
      ],
      takeaway:
        "You become what you steadily behold—gazing at Jesus reshapes character from the inside out.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek hapax participle in 2 Corinthians 3:18 born from Corinth's famous bronze-mirror craft.",
      targetStrongs: "G2734",
      explanation:
        "Katoptrizomenoi holds both 'beholding' and 'reflecting' together: look steadily at Jesus, and His brightness slowly imprints on you.",
    },
  },

  "sch-w7-2co-4-jars": {
    focalVerse: { bookCode: "2CO", chapter: 4, verse: 7 },
    discoveryHook:
      "After calling conversion a new Genesis 1:3 burst of light in our hearts, Paul reveals the shocking container holding that infinite treasure: cheap, fragile clay pots. Even suffering flips on its head through a classic Hebrew-Greek pun turning glory into an eternal weight.",
    grammarPoints: [
      {
        tag: "Cheap Terracotta (ὀστρακίνοις σκεύεσιν)",
        detail:
          "Ostrakinos describes ordinary baked clay lamps or jars costing pocket change—cracks exist so the power clearly belongs to God, not the pot.",
      },
      {
        tag: "Four 'Pressed Yet Not...' Paradoxes (vv. 8–9)",
        detail:
          "Tight paired participles show Paul battered on every side yet never crushed, struck down yet never permanently knocked out.",
      },
      {
        tag: "Weight of Glory (βάρος δόξης, v. 17)",
        detail:
          "Baros doxēs plays brilliantly on Hebrew kāḇôḏ ('glory' literally meaning 'heaviness')—eternal heavy glory effortlessly outweighs momentary light trouble.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "כָּבוֹד (kāḇôḏ)",
        meaning: "heaviness, weight, glory—echoed directly inside Greek baros doxēs",
      },
      {
        language: "Greek",
        term: "ὑπερβολή (hyperbolē)",
        meaning: "surpassing excess, thrown far beyond (root of English hyperbole)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Light Trouble vs. Heavy Glory (2 Cor 4:17)",
      pairs: [
        {
          leftWord: "ἐλαφρόν",
          leftTranslit: "elaphron",
          leftRoots: "v. 17 · momentary",
          leftGloss: "Light, passing affliction",
          rightWord: "βάρος δόξης",
          rightTranslit: "baros doxēs",
          rightRoots: "v. 17 · Hebrew kāḇôḏ",
          rightGloss: "Eternal heavy weight of glory",
          relation: "Weight contrast",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul does not minimize pain—he puts it on a scale against eternal glory and watches glory slam the beam down.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each vivid Greek expression in 2 Corinthians 4:6–17 with what it reveals.",
      pairs: [
        { left: "Phōs ek skotous (v. 6)", right: "Genesis 1:3 new-creation light switched on inside us" },
        { left: "Ostrakinois skeuesin (v. 7)", right: "Ordinary, crack-prone clay vessels highlighting God's power" },
        { left: "Anakainoutai (v. 16)", right: "Inner person freshly renovated day by day" },
        { left: "Baros doxēs (v. 17)", right: "Eternal 'weight of glory' echoing Hebrew kāḇôḏ" },
      ],
      explanation:
        "Weakness isn't a flaw in God's design for messengers—it is the clear glass letting His light out unmistakably.",
    },
  },

  "sch-2co-5-reconcile": {
    focalVerse: { bookCode: "2CO", chapter: 5, verse: 21 },
    discoveryHook:
      "Inside one breathless closing sentence, Paul condenses the heart of the gospel into the Great Exchange. The sinless Son steps into our sin-record on the cross so that anyone united to Him becomes God's own righteousness—not patched-up old self, but a brand-new creation.",
    grammarPoints: [
      {
        tag: "New Creation (καινὴ κτίσις, v. 17)",
        detail:
          "Kainē signals fresh quality rather than merely recent manufacture (neos)—Christ launches the new-creation world right inside every believer.",
      },
      {
        tag: "Reconciliation Group (καταλλάσσω / καταλλαγή)",
        detail:
          "God takes the sole initiative—reconciling the world to Himself without counting (mē logizomenos) trespasses against them.",
      },
      {
        tag: "Great Exchange Grammar (v. 21)",
        detail:
          "Greek lacks an extra word 'offering,' yet hamartian echoes LXX sin-offering usage: God treated the sinless One as our sin-bearer so we stand as God's righteousness in Him.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Great Exchange (2 Corinthians 5:21)",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "v. 21a",
          text: "The One who knew no sin",
        },
        {
          tier: "B",
          indent: 1,
          ref: "v. 21b",
          text: "God made to be sin on our behalf",
          isPivot: true,
        },
        {
          tier: "A'",
          indent: 0,
          ref: "v. 21c",
          text: "so that in Him we might become the righteousness of God",
        },
      ],
      takeaway:
        "Two stunning transfers meet at the cross: our guilt placed on Christ, and God's own righteousness gifted to everyone in Him.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each key word in 2 Corinthians 5:17–21 with its covenant action.",
      pairs: [
        { left: "Kainē ktisis (v. 17)", right: "Qualitatively new creation begun inside Christ" },
        { left: "Mē logizomenos (v. 19)", right: "Refusing to tally trespasses against the reconciled" },
        { left: "Presbeuomen (v. 20)", right: "Serving as royal envoys begging others to be reconciled" },
      ],
      explanation:
        "Reconciliation is not humanity persuading God to calm down—it is God stepping forward in Christ begging the world to come home.",
    },
  },

  "sch-rom-1-dynamis": {
    focalVerse: { bookCode: "ROM", chapter: 1, verse: 16 },
    discoveryHook:
      "In the capital of Caesar's legions and victory arches, Paul hijacks Rome's favorite word for imperial good news. Euangelion didn't announce a new emperor—it unleashed God's own saving power from start-to-finish faith.",
    grammarPoints: [
      {
        tag: "Thesis Statement (vv. 16–17)",
        detail:
          "Four stacked gar ('for') clauses launch the entire Letter to the Romans, centering on gospel, power, salvation, righteousness of God, and faith.",
      },
      {
        tag: "Start-to-Finish Faith (ἐκ πίστεως εἰς πίστιν)",
        detail:
          "Ek pisteōs eis pistin frames salvation entirely in trust from first step to final arrival, anchored by Habakkuk 2:4.",
      },
      {
        tag: "Revelation Verb (ἀποκαλύπτεται, v. 17)",
        detail:
          "Present tense signals God's righteousness being unveiled right now in the active proclamation of the gospel.",
      },
    ],
    cognates: [
      {
        language: "Greek",
        term: "δύναμις (dynamis)",
        meaning: "active power, force able to accomplish rescue (root of dynamic, dynamo)",
      },
      {
        language: "Greek",
        term: "εὐαγγέλιον (euangelion)",
        meaning: "good news / imperial victory announcement (source of evangelism)",
      },
    ],
    witnessCard: {
      verseRef: "Romans 1:16",
      cruxTitle: "'The Gospel' vs. 'The Gospel of Christ'",
      columns: [
        {
          witness: "P46 · ℵ · A · B · C",
          reading: "τὸ εὐαγγέλιον",
          dir: "ltr",
          translation: "the gospel",
          note: "Top early papyrus and uncial witnesses read simply 'the gospel,' matching Paul's crisp focus throughout Romans 1.",
        },
        {
          witness: "Byzantine · Textus Receptus",
          reading: "τὸ εὐαγγέλιον τοῦ Χριστοῦ",
          dir: "ltr",
          translation: "the gospel of Christ",
          note: "Likely expanded by scribes copying the fuller phrase from Romans 15:19 or 1 Corinthians 9:12.",
        },
      ],
      verdict:
        "Earliest external evidence strongly supports the concise reading 'the gospel'—the entire letter itself unpacks whose good news it is.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek noun in Romans 1:16 announcing that the gospel doesn't merely describe rescue—it IS God's active saving power.",
      targetStrongs: "G1411",
      explanation:
        "Dynamis boldly faces down Rome's legions: Caesar rules by sword, yet the gospel delivers real salvation to everyone who trusts.",
    },
  },

  "sch-w7-rom-1-paredoken": {
    focalVerse: { bookCode: "ROM", chapter: 1, verse: 18 },
    discoveryHook:
      "Paul does not blame human unbelief on scarce evidence. He picks a forceful verb meaning to push truth down and pin it under—then unfolds a sobering courtroom refrain three times in the chapter: God handed them over to the very desires they traded His glory to chase.",
    grammarPoints: [
      {
        tag: "Active Suppression (κατεχόντων)",
        detail:
          "Present participle of katechō portrays ongoing resistance—not innocent confusion, but deliberately holding clear light underwater.",
      },
      {
        tag: "Double Exchange Verb (vv. 23 & 25)",
        detail:
          "Ēllaxan ('exchanged,' v. 23) and metēllaxan ('traded away,' v. 25) highlight the tragic bargain: immortal glory swapped for carved clay and lies.",
      },
      {
        tag: "Judicial Abandonment (παρέδωκεν)",
        detail:
          "Three times across Romans 1:24, 26, and 28, God delivers people over—giving humanity the exact chains it demanded over His rule.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Escalating Triple Verdict (Rom 1:24, 26, 28)",
      rows: [
        {
          badge: "Verdict 1 · v. 24",
          ref: "Rom 1:24",
          script: "παρέδωκεν αὐτοὺς ὁ θεός",
          dir: "ltr",
          text: "First exchange (immortal glory → images): handed over to impurity.",
          barWeight: 3,
        },
        {
          badge: "Verdict 2 · v. 26",
          ref: "Rom 1:26",
          script: "παρέδωκεν αὐτοὺς ὁ θεός",
          dir: "ltr",
          text: "Second exchange (truth → the lie): handed over to dishonorable passions.",
          barWeight: 4,
        },
        {
          badge: "Verdict 3 · v. 28",
          ref: "Rom 1:28",
          script: "παρέδωκεν αὐτοὺς ὁ θεός",
          dir: "ltr",
          text: "Final refusal to acknowledge God: handed over to a debased mind.",
          barWeight: 5,
        },
      ],
      takeaway:
        "Even inside this sobering portrait, v. 25 interrupts with doxology—idolatry never shrinks the Creator's eternal praise.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek verb in Romans 1:18 meaning 'suppress / actively hold down' truth—showing the real problem is resistance, not missing evidence.",
      targetStrongs: "G2722",
      explanation:
        "Katechō pictures someone pushing truth down below the surface—just as the same verb means 'restrain/hold back' in 2 Thessalonians 2.",
    },
  },

  "sch-rom-3-hilasterion": {
    focalVerse: { bookCode: "ROM", chapter: 3, verse: 24 },
    discoveryHook:
      "Inside one extraordinary paragraph, Paul layers three worlds on top of each other: the law court for acquittal, the slave market for ransom, and the Holy of Holies for the mercy seat. And every single layer arrives dōrean—completely free of charge.",
    grammarPoints: [
      {
        tag: "Free Gift Adverb (δωρεάν)",
        detail:
          "Greek papyri use dōrean for 'without cost or cause'—the exact same word John 15:25 uses for 'hated without cause.' Grace sends zero invoice.",
      },
      {
        tag: "Ransom Release (ἀπολύτρωσις)",
        detail:
          "Apolytrōsis denotes buying freedom out of captivity by payment of a ransom—here located exclusively 'in Christ Jesus.'",
      },
      {
        tag: "Faith Formula (v. 22)",
        detail:
          "Whether reading pistis Iēsou Christou as faith in Christ or Christ's own faithfulness, Paul adds 'to all who believe'—leaving zero human distinction.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Symmetry of Romans 3:21–26",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "v. 21",
          text: "Righteousness of God revealed apart from the law",
        },
        {
          tier: "B",
          indent: 1,
          ref: "v. 22",
          text: "Given through faith in Jesus Christ without distinction",
        },
        {
          tier: "C",
          indent: 2,
          ref: "v. 23",
          text: "All have sinned and fall short of God's glory",
          isPivot: true,
        },
        {
          tier: "B'",
          indent: 1,
          ref: "vv. 24–25",
          text: "Justified freely via redemption and the blood-sprinkled Mercy Seat",
        },
        {
          tier: "A'",
          indent: 0,
          ref: "v. 26",
          text: "God demonstrated both just and justifier of the one who trusts Jesus",
        },
      ],
      takeaway:
        "All stand equally empty-handed at the center (v. 23), and all stand equally invited to free grace at Calvary.",
    },
    detective: {
      kind: "match-pairs",
      prompt:
        "Match each vivid Greek word in Romans 3:24–25 with the arena it comes from.",
      pairs: [
        { left: "Dikaioumenoi ('justified')", right: "Law court — acquitted and cleared of guilt" },
        { left: "Dōrean ('freely')", right: "Gift economy — without price or hidden invoice" },
        { left: "Apolytrōsis ('redemption')", right: "Slave market — ransomed out of bondage" },
        { left: "Hilastērion ('mercy seat')", right: "Temple sanctuary — Yom Kippur blood cover" },
      ],
      explanation:
        "Paul stacks court, market, and sanctuary together because no single metaphor can exhaust what Jesus accomplished.",
    },
  },

  "sch-w7-rom-3-hilasterion": {
    focalVerse: { bookCode: "ROM", chapter: 3, verse: 25 },
    discoveryHook:
      "At the dead center of Romans sits hilastērion—the exact Septuagint word for the solid-gold Mercy Seat atop the Ark of the Covenant. Unlike pagan myths where frightened humans bribe an angry deity, God Himself stepped forward to supply the Mercy Seat in full public view.",
    grammarPoints: [
      {
        tag: "Public Display (προέθετο)",
        detail:
          "The aorist middle verb proetheto means 'publicly put forward / displayed'—what Israel's high priest once did hidden behind the veil, God did openly on Calvary.",
      },
      {
        tag: "Passing Over (πάρεσις)",
        detail:
          "A New Testament hapax legomenon, paresis means 'temporary passing over / suspension of immediate judgment'—not pretending sin didn't matter, waiting until the cross paid it fully.",
      },
      {
        tag: "Just AND Justifier (v. 26)",
        detail:
          "Eis to einai auton dikaion kai dikaiounta solves Scripture's deepest tension: zero justice compromised, zero mercy reduced.",
      },
    ],
    witnessCard: {
      verseRef: "Romans 3:25 (Lev 16:14–15)",
      cruxTitle: "Hebrew Kappōreṯ → Greek Hilastērion",
      columns: [
        {
          witness: "MT Hebrew · Lev 16:14–15",
          reading: "עַל־פְּנֵי הַכַּפֹּרֶת",
          dir: "rtl",
          translation: "on the face of the atonement cover",
          note: "From kpr ('cover, make atonement'), naming the solid-gold lid between the cherubim sprinkled on Yom Kippur.",
        },
        {
          witness: "LXX · Heb 9:5 · Rom 3:25",
          reading: "ἱλαστήριον",
          dir: "ltr",
          translation: "mercy seat / place of atonement",
          note: "Used almost exclusively for the Ark's golden cover—holding together cleansing of sin (expiation) and turning aside holy wrath (propitiation).",
        },
      ],
      verdict:
        "Paul casts Jesus Himself as the true, open-air Mercy Seat where divine holiness and forgiving love meet forever.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek noun in Romans 3:25 that translates the Ark's golden Yom Kippur Mercy Seat in the Septuagint.",
      targetStrongs: "G2435",
      explanation:
        "Hilastērion (Heb 9:5, Lev 16 LXX) crowns Paul's gospel: God Himself is both the Judge upholding righteousness and the Giver providing atonement.",
    },
  },
};
