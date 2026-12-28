import type { ScholarStudyGuide } from "./types";

/**
 * Scholar Study Guides — Part 7A (Chronological Orders 271–293)
 * Mark 4:35–41 through John 14:1–6.
 */
export const SCHOLAR_GUIDES_PART_7A: Record<string, ScholarStudyGuide> = {
  // 271. MRK 4:35–41
  "sch-w6-mrk-4-epitimao": {
    focalVerse: { bookCode: "MRK", chapter: 4, verse: 38 },
    discoveryHook:
      "Mark cranks the drama up in four verses by stacking three matching phrases built on the adjective for great: a great squall, a great calm, and a great fear. Even sharper, Jesus silences the gale with the exact exorcism verb Mark just used on an unclean spirit in chapter 1. The disciples' panic shifts instantly from drowning in chaos to standing in awe of the One commanding it.",
    grammarPoints: [
      {
        tag: "Triple megas crescendo (vv. 37, 39, 41)",
        detail:
          "Mark pairs μεγάλη (megalē) with λαῖλαψ ('furious squall', v. 37) and γαλήνη ('dead-flat calm', v. 39), then crowns v. 41 with the Semitic cognate accusative ἐφοβήθησαν φόβον μέγαν ('they feared a great fear').",
      },
      {
        tag: "Perfect imperative pephimōso (v. 39)",
        detail:
          "Following the aorist ἐπετίμησεν ('rebuked', cf. Mark 1:25), πεφίμωσο (perfect passive imperative) commands an instantaneous, lasting state: 'Be muzzled—and stay silent.'",
      },
      {
        tag: "Eyewitness hapax proskephalaion (v. 38)",
        detail:
          "προσκεφάλαιον ('cushion', G4344) is a New Testament hapax legomenon, naming the leather or woven pillow tucked beneath the helmsman's bench at the stern (πρύμνα, prymna).",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "ἐπιτιμάω (epitimaō)",
        meaning: "Translates Hebrew gāʿar ('rebuke') when Yahweh restrains the cosmic sea in Ps 106:9 and Nah 1:4.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Mark's Triple megas Escalation (Mark 4:37–41)",
      rows: [
        { badge: "v. 37", ref: "Mrk 4:37", script: "λαῖλαψ μεγάλη", dir: "ltr", text: "A GREAT hurricane-squall swamps the 27-ft boat", barWeight: 65 },
        { badge: "v. 39", ref: "Mrk 4:39", script: "γαλήνη μεγάλη", dir: "ltr", text: "A GREAT glass-flat calm after Jesus rebukes the wind", barWeight: 82 },
        { badge: "v. 41", ref: "Mrk 4:41", script: "φόβον μέγαν", dir: "ltr", text: "A GREAT awe — cognate accusative of overwhelming fear", barWeight: 100 },
      ],
      takeaway:
        "Mark steps up the exact same adjective three times so the reader feels terror pivot from the storm outside to the sovereign Creator sitting in the stern.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the New Testament hapax noun naming the stern pillow where Jesus slept through the squall.",
      targetStrongs: "G4344",
      explanation:
        "G4344 (προσκεφάλαιον, proskephalaion, 'head-cushion') appears nowhere else in the New Testament—a vivid eyewitness detail matching the cramped 1st-century Galilean boat recovered in 1986.",
    },
  },

  // 272. MRK 8:22–26
  "sch-w7-mrk-8-blind": {
    focalVerse: { bookCode: "MRK", chapter: 8, verse: 25 },
    discoveryHook:
      "Bethsaida hosts the only two-stage healing in all four Gospels, and it is no accident of power. In the very next paragraph, Peter sees truly enough to confess Jesus as the Messiah, yet still blurs at the mention of the cross like a man mistaking people for walking trees. Mark frames this second touch as an enacted parable showing that cross-shaped clarity requires Jesus to touch our eyes again.",
    grammarPoints: [
      {
        tag: "Three stacked sight verbs (v. 25)",
        detail:
          "Mark piles up διέβλεπεν (imperfect, 'looked intently'), ἀπεκατεστάθη (aorist passive, 'was fully restored'), and ἐνέβλεπεν (imperfect, 'kept seeing clearly') to trace instant, lasting visual recovery.",
      },
      {
        tag: "Adverbial hapax tēlaugōs (v. 25)",
        detail:
          "τηλαυγῶς (G5081, 'clearly' or 'at a distance') compounds τῆλε ('far') and αὐγή ('radiance/beam'), occurring once in the entire New Testament to underline zero remaining haze.",
      },
      {
        tag: "Iterative participle anablepsas (v. 24)",
        detail:
          "In v. 24 the man moves from dim perception (βλέπω, 'I see') to mistaking shapes in motion (ὡς δένδρα περιπατοῦντας), mirroring Peter's half-lit confession in 8:29–33.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Two-Stage Sight: Bethsaida Paired With Caesarea Philippi",
      rows: [
        { badge: "Touch 1", ref: "Mrk 8:24", script: "βλέπω ... ὡς δένδρα", dir: "ltr", text: "Blurry outlines: people look like walking trees", barWeight: 48 },
        { badge: "Touch 2", ref: "Mrk 8:25", script: "τηλαυγῶς ἅπαντα", dir: "ltr", text: "Restored crystal clarity — seeing everything sharply", barWeight: 100 },
        { badge: "Parallel", ref: "Mrk 8:29–33", script: "ὁ Χριστός → σταυρός", dir: "ltr", text: "Peter confesses Messiah (clear), then resists the cross (blurry)", barWeight: 62 },
      ],
      takeaway:
        "Mark brackets Peter's confession with blind healings (8:22–26 and 10:46–52) to turn the entire road to Jerusalem into a lesson in learning to see the cross clearly.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the rare adverb in Mark 8:25 meaning 'clearly' or 'far-shining,' used nowhere else in the New Testament.",
      targetStrongs: "G5081",
      explanation:
        "G5081 (τηλαυγῶς, tēlaugōs) is a New Testament hapax legomenon joining roots for 'far' and 'bright beam'—confirming the second touch leaves zero fog.",
    },
  },

  // 273. MRK 9:23–24
  "sch-w7-mrk-9-help": {
    focalVerse: { bookCode: "MRK", chapter: 9, verse: 24 },
    discoveryHook:
      "When a desperate father asks Jesus to help if he can, Jesus echoes those very words back with gentle astonishment and turns the focus from his own power to trusting surrender. The father's shouted reply pairs belief and unbelief in the same breath, begging Jesus to sprint to his rescue. Jesus does not wait for spotless confidence; he heals the boy immediately.",
    grammarPoints: [
      {
        tag: "Echoed articular clause (v. 23)",
        detail:
          "Τὸ Εἰ δύνῃ uses the neuter article τό to quote the father's own tentative phrase ('As for that \"if you can\"'), putting the question gently back in the father's lap before stating πάντα δυνατά ('all things are possible').",
      },
      {
        tag: "Present imperative boēthei (v. 24)",
        detail:
          "βοήθει (G997, present active imperative) asks for ongoing, urgent rescue. The compound verb fuses βοή ('shout/cry') and θέω ('run'): hear the cry and sprint to help.",
      },
      {
        tag: "Dative with apistia (v. 24)",
        detail:
          "βοηθέω takes the dative τῇ ἀπιστίᾳ μου ('my unbelief'). The father sets Πιστεύω ('I believe', active) right beside ἀπιστία ('unbelief', alpha-privative), naming honest mixed faith without hiding it.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Honest Cry and Word-Roots (Mark 9:23–24)",
      pairs: [
        {
          leftWord: "πιστεύω",
          leftTranslit: "pisteuō",
          leftRoots: "πιστ-",
          leftGloss: "I believe / trust",
          rightWord: "ἀπιστίᾳ",
          rightTranslit: "apistia",
          rightRoots: "ἀ- + πιστ-",
          rightGloss: "my unbelief",
          relation: "alpha-privative sets doubt right beside trust",
          dir: "ltr",
        },
        {
          leftWord: "βοή",
          leftTranslit: "boē",
          leftRoots: "βο-",
          leftGloss: "shout / cry for help",
          rightWord: "θέω",
          rightTranslit: "theō",
          rightRoots: "θε-",
          rightGloss: "run / sprint",
          relation: "fused into βοήθει: run at the sound of my cry",
          dir: "ltr",
        },
      ],
      takeaway:
        "Mark preserves the raw collision of trust and faltering in one sentence, showing that weak faith aimed at Jesus outweighs polished self-confidence.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the present imperative verb in Mark 9:24 that literally pictures someone hearing a cry and sprinting to rescue.",
      targetStrongs: "G997",
      explanation:
        "G997 (βοήθει, boēthei, from boē 'cry' + theō 'run') asks Jesus for immediate, active rescue in the middle of honesty rather than perfection.",
    },
  },

  // 274. LUK 6:35–38
  "sch-w7-luk-6-give": {
    focalVerse: { bookCode: "LUK", chapter: 6, verse: 38 },
    discoveryHook:
      "Jesus pictures a lively village grain market where a generous seller pours wheat straight into the deep front fold of a buyer's belted cloak. To make sure no corner stays empty, Luke stacks four vivid descriptors ending in an overflowing torrent that spills right past the rim. The same unguarded generosity God shows to the ungrateful now shapes how his people give.",
    grammarPoints: [
      {
        tag: "Stacked participles (v. 38)",
        detail:
          "Alongside καλόν ('good'), Luke piles three middle/passive participles in neuter singular: πεπιεσμένον (perfect, 'pressed down', hapax G4085), σεσαλευμένον (perfect, 'shaken to settle'), and ὑπερεκχυννόμενον (present, 'running over', hapax G5240).",
      },
      {
        tag: "Impersonal plural dōsousin (v. 38)",
        detail:
          "Literally 'they will give into your lap (κόλπον, G2859)'—a Semitic-style divine passive idiom implying God returns generous measure through living community.",
      },
      {
        tag: "Lex talionis reversed (v. 38)",
        detail:
          "ἀντιμετρηθήσεται (future passive, hapax G488) flips strict courtroom retaliation into an economy of overflowing grace matching the giver's own scoop.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Grain-Market Steps Into the Cloak-Fold (Luke 6:38)",
      rows: [
        { badge: "1", ref: "Luk 6:38", script: "μέτρον καλόν", dir: "ltr", text: "Good measure — honest, generous scoop", barWeight: 45 },
        { badge: "2", ref: "Luk 6:38", script: "πεπιεσμένον", dir: "ltr", text: "Pressed down (perfect) — compacted firmly", barWeight: 65 },
        { badge: "3", ref: "Luk 6:38", script: "σεσαλευμένον", dir: "ltr", text: "Shaken together — air pockets eliminated", barWeight: 82 },
        { badge: "4", ref: "Luk 6:38", script: "ὑπερεκχυννόμενον", dir: "ltr", text: "Running over (present) — pouring past the rim", barWeight: 100 },
      ],
      takeaway:
        "Notice the tense shift on step 4: completed pressing and shaking climax in a continuous, present-tense overflow.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the compound present participle in Luke 6:38 meaning 'running over' or 'gushing past the rim.'",
      targetStrongs: "G5240",
      explanation:
        "G5240 (ὑπερεκχυννόμενον, hyperekchynnomenon) stacks two prefixes (hyper- 'above' + ek- 'out') onto cheō ('pour')—a New Testament hapax picturing nonstop overflow.",
    },
  },

  // 275. LUK 7:11–17
  "sch-w7-luk-7-widow": {
    focalVerse: { bookCode: "LUK", chapter: 7, verse: 13 },
    discoveryHook:
      "At Nain's town gate nobody asks Jesus for a miracle, yet he stops a funeral procession cold simply because a widow is losing her only son. Luke says Jesus feels a visceral knot of pity deep in his stomach, touches the ritually impure bier, and returns the living young man straight to his mother. In Greek, that final line echoes the prophet Elijah raising a widow's son almost word for word.",
    grammarPoints: [
      {
        tag: "Visceral verb esplagchnisthē (v. 13)",
        detail:
          "ἐσπλαγχνίσθη (aorist passive deponent of σπλαγχνίζομαι, G4697) derives from σπλάγχνα ('inward parts/gut'). In the Gospels this emotional intensity almost exclusively characterizes Jesus and God's heart.",
      },
      {
        tag: "Only-begotten monogenēs (v. 12)",
        detail:
          "μονογενής (G3439) marks the widow's sole surviving son and economic lifeline, creating an unspoken parallel with John's language for the Father's unique Son.",
      },
      {
        tag: "Prohibition μὴ κλαῖε (v. 13)",
        detail:
          "Present imperative with μή ('Stop weeping!'), spoken before the miracle occurs, treating death as already interrupted by the Lord's (ὁ κύριος) arrival.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "רַחֲמִים (raḥămîm)",
        meaning: "Womb-linked compassion; provides the Semitic emotional backdrop for Greek splagchna.",
      },
    ],
    witnessCard: {
      verseRef: "Luke 7:15 / 1 Kings 17:23",
      cruxTitle: "Verbatim Septuagint Echo of Elijah at Zarephath",
      columns: [
        {
          witness: "Luke 7:15 (NA28)",
          reading: "καὶ ἔδωκεν αὐτὸν τῇ μητρὶ αὐτοῦ",
          dir: "ltr",
          translation: "and He gave him to his mother",
          note: "Luke mirrors the exact Greek clause of the Elijah resurrection account.",
        },
        {
          witness: "LXX 1 Kgs 17:23 (3 Kdms)",
          reading: "καὶ ἔδωκεν αὐτὸν τῇ μητρὶ αὐτοῦ",
          dir: "ltr",
          translation: "and he gave him to his mother",
          note: "Word-for-word identical Septuagint phrasing for Elijah returning the boy.",
        },
        {
          witness: "MT 1 Kgs 17:23",
          reading: "וַיִּתְּנֵהוּ לְאִמּוֹ",
          dir: "rtl",
          translation: "and he gave him to his mother",
          note: "Behind both Greek texts stands the terse Hebrew wayyiqtol clause; Nain lies just miles from Shunem (2 Kgs 4).",
        },
      ],
      verdict:
        "Luke's verbatim Greek citation deliberately triggers the crowds' shout in v. 16: 'A great prophet has risen among us!'—even as Jesus acts as Lord with a single word rather than prayer.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the verb in Luke 7:13 expressing Jesus' visceral, gut-deep compassion for the grieving widow.",
      targetStrongs: "G4697",
      explanation:
        "G4697 (ἐσπλαγχνίσθη, esplagchnisthē) appears just 12 times in the New Testament, picturing compassion felt physically in the core of one's being before a single request is spoken.",
    },
  },

  // 276. LUK 9:51–56
  "sch-w6-luk-9-analempsis": {
    focalVerse: { bookCode: "LUK", chapter: 9, verse: 51 },
    discoveryHook:
      "Luke 9:51 pivots the entire Gospel into a ten-chapter march toward Jerusalem, framing the journey not as a tragic detour but as the countdown to Jesus being taken up. The word translated ascension treats the cross, empty tomb, and heavenly enthronement as one triumphant departure. To reach that destination, Jesus resolutely locks his face toward the city with the flint-like grit of Isaiah's Servant.",
    grammarPoints: [
      {
        tag: "Hapax noun analēmpsis (v. 51)",
        detail:
          "ἀναλήμψεως (genitive of ἀνάλημψις, G354) occurs only here in the NT, pairing with Luke's cognate verb ἀνελήμφθη in Acts 1:2, 11, 22 to describe Jesus' ascension.",
      },
      {
        tag: "Semitic idiom estērisen to prosōpon (v. 51)",
        detail:
          "Literally 'He fixed His face' (τὸ πρόσωπον ἐστήρισεν, aorist active of στηρίζω, G4741), translating the Hebrew idiom śîm pānîm and echoing LXX Isa 50:7 ('I set my face like a solid rock').",
      },
      {
        tag: "Hebraic temporal frame (v. 51)",
        detail:
          "ἐγένετο δὲ ἐν τῷ συμπληροῦσθαι ('it happened as the days were being fulfilled') opens the Travel Narrative in classic Septuagint style, signaling divine timetable.",
      },
    ],
    witnessCard: {
      verseRef: "Luke 9:55–56",
      cruxTitle: "Early Alexandrian Short Text vs. Byzantine Expansion",
      columns: [
        {
          witness: "P45, P75, Sinaiticus (ℵ), Vaticanus (B)",
          reading: "στραφεὶς δὲ ἐπετίμησεν αὐτοῖς. καὶ ἐπορεύθησαν εἰς ἑτέραν κώμην",
          dir: "ltr",
          translation: "But He turned and rebuked them. And they went on to another village.",
          note: "United testimony of the earliest papyri (c. AD 175–250) and primary 4th-century uncials (also A, C).",
        },
        {
          witness: "Byzantine Majority / Old Latin / Syriac",
          reading: "...καὶ εἶπεν, Οὐκ οἴδατε οἵου πνεύματός ἐστε ὑμεῖς· ὁ γὰρ υἱὸς τοῦ ἀνθρώπου οὐκ ἦλθεν ψυχὰς ἀνθρώπων ἀπολέσαι ἀλλὰ σῶσαι",
          dir: "ltr",
          translation: "...and said, 'You do not know what manner of spirit you are of; for the Son of Man did not come to destroy men's lives, but to save them.'",
          note: "Supported by later minuscules, Old Latin, Peshitta, and echoes in early Fathers.",
        },
      ],
      verdict:
        "Modern critical editions prefer the shorter reading anchored by P45, P75, ℵ, and B, judging the longer clause a harmonizing gloss drawn from Luke 19:10 and John 3:17 to soften James and John's Elijah-style call for fire.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the rare Greek noun in Luke 9:51 that frames the entire journey to Jerusalem under the banner of 'ascension.'",
      targetStrongs: "G354",
      explanation:
        "G354 (ἀνάλημψις, analēmpsis, 'taking up') appears nowhere else in the New Testament, linking the cross directly forward to Acts 1's cloud-enthronement.",
    },
  },

  // 277. JHN 5:17–24
  "sch-w6-jhn-5-metabebeken": {
    focalVerse: { bookCode: "JHN", chapter: 5, verse: 24 },
    discoveryHook:
      "In a single sentence, Jesus moves eternal life from the distant finish line of history straight into the present moment. Whoever hears his word and trusts the Father does not merely hope to avoid judgment someday; that person already possesses life now. The closing verb snaps shut in Greek's perfect tense, announcing a permanent relocation from the realm of death into the realm of life.",
    grammarPoints: [
      {
        tag: "Perfect active metabebēken (v. 24)",
        detail:
          "μεταβέβηκεν (from μεταβαίνω, G3327, 'cross over/depart') marks a completed past transition whose standing result continues unbroken: 'has crossed over—and still stands—in life.'",
      },
      {
        tag: "Present tense echei (v. 24)",
        detail:
          "Paired with the double-amen formula, ἔχει ζωὴν αἰώνιον ('has eternal life') promises present possession rather than a future probationary payout.",
      },
      {
        tag: "Equal honor clause (v. 23)",
        detail:
          "καθὼς τιμῶσι ('just as they honor') answers v. 18's charge of making Himself equal (ἴσον) with God by insisting the Son receives identical worship.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "John 5:24's Tense Progression From Hearing to Standing Alive",
      rows: [
        { badge: "Present", ref: "Jhn 5:24a", script: "ἀκούων ... πιστεύων", dir: "ltr", text: "Ongoing hearing of My word and trusting the Sender", barWeight: 55 },
        { badge: "Present", ref: "Jhn 5:24b", script: "ἔχει ζωὴν αἰώνιον", dir: "ltr", text: "Already possesses eternal life right now", barWeight: 78 },
        { badge: "Perfect", ref: "Jhn 5:24c", script: "μεταβέβηκεν ἐκ τοῦ θανάτου", dir: "ltr", text: "Permanent move completed: out of death into life", barWeight: 100 },
      ],
      takeaway:
        "John stacks present possession on top of a perfect-tense relocation so assurance rests on a crossing already accomplished.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the verb in John 5:24 that puts believers in the perfect tense—having already crossed over from death to life.",
      targetStrongs: "G3327",
      explanation:
        "G3327 (μεταβέβηκεν, metabebēken) describes a decisive border-crossing from death's territory into life's territory with enduring effect—and John uses the exact same verb for Jesus crossing to the Father in 13:1.",
    },
  },

  // 278. JHN 6:51–58
  "sch-jhn-6-trogo": {
    focalVerse: { bookCode: "JHN", chapter: 6, verse: 54 },
    discoveryHook:
      "Inside Capernaum's black-basalt synagogue, Jesus could easily have smoothed down his bread metaphor once listeners began arguing. Instead, he abruptly swaps the polite Greek verb for eating with a blunt, earthy word that means chewing or crunching aloud. Verse 63 immediately clarifies that he means digesting his life-giving words and sacrifice thoroughly, never merely admiring him from a distance.",
    grammarPoints: [
      {
        tag: "Lexical shift esthiō → trōgō (vv. 53–54)",
        detail:
          "Through vv. 49–53 John uses ἐσθίω / ἔφαγον ('eat', G5315). At v. 54 he jumps to τρώγω (G5176, 'chew/munch'), intensifying the visceral image across vv. 54, 56, 57, and 58.",
      },
      {
        tag: "Continuous present participle (v. 54)",
        detail:
          "ὁ τρώγων ('the one continually feeding on') switches away from the aorist subjunctive of v. 53 ('unless you eat'), stressing ongoing, habitual dependence.",
      },
      {
        tag: "Internal safeguard (v. 63)",
        detail:
          "Later in the same discourse, Jesus distinguishes σάρξ ('flesh', G4561) that profits nothing from His Spirit-filled words, ruling out literal cannibalism while preserving total self-incorporation.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "John 6's Deliberate Verb Escalation",
      pairs: [
        {
          leftWord: "φάγητε",
          leftTranslit: "phagēte (vv. 51, 53)",
          leftRoots: "ἐσθίω / φαγ-",
          leftGloss: "polite 'eat' (aorist subj.)",
          rightWord: "τρώγων",
          rightTranslit: "trōgōn (vv. 54–58)",
          rightRoots: "τρώγω",
          rightGloss: "earthy 'chew / crunch' (pres. part.)",
          relation: "doubles down on visceral, ongoing intake",
          dir: "ltr",
        },
        {
          leftWord: "σάρξ",
          leftTranslit: "sarx (v. 54)",
          leftRoots: "σάρξ",
          leftGloss: "real, given flesh",
          rightWord: "πνεῦμα",
          rightTranslit: "pneuma (v. 63)",
          rightRoots: "πνεῦμα",
          rightGloss: "Spirit-life behind the words",
          relation: "prevents wooden misreading of the metaphor",
          dir: "ltr",
        },
      ],
      takeaway:
        "When the crowd recoiled at the metaphor, Jesus sharpened the verb rather than watering down the call to feed continually on Him.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from John 6's Capernaum discourse to its narrative or grammatical role.",
      pairs: [
        { left: "phagēte (vv. 51, 53)", right: "Standard verb for 'eat' before the crowd protests" },
        { left: "trōgōn (vv. 54–58)", right: "Earthy present participle meaning 'chewing / feeding continually'" },
        { left: "sarx (v. 54)", right: "Flesh given for the life of the world" },
        { left: "zōē aiōnios (v. 54)", right: "Eternal life possessed right now by the one who feeds" },
      ],
      explanation:
        "John's shift from phagēte to trōgōn transforms a controversial sermon into an unmistakable summons to deep, habitual reliance on Christ.",
    },
  },

  // 279. JHN 7:37–39
  "sch-w7-jhn-7-punct": {
    focalVerse: { bookCode: "JHN", chapter: 7, verse: 38 },
    discoveryHook:
      "Because earliest Greek manuscripts contained zero commas or periods, moving one single break in John 7:37–38 changes who becomes the fountain of living water. One reading points to rivers flowing from the believer; the older, widely favored break pairs 'come and drink' with 'the one who believes in me,' pointing directly to Christ as the rock-like source. On the final day of Sukkot, right beside the temple's golden pitcher ceremony, Jesus makes that claim impossible to miss.",
    grammarPoints: [
      {
        tag: "Suspended nominative crux (vv. 37–38)",
        detail:
          "Read with a break after πινέτω ('let him drink'), ὁ πιστεύων εἰς ἐμέ becomes a hanging nominative parallel to 'the thirsty,' so αὐτοῦ ('his') refers back to Christ—matching Exod 17:6, Ezek 47:1, and John 19:34.",
      },
      {
        tag: "Future hapax rheusousin (v. 38)",
        detail:
          "ῥεύσουσιν (future active of ῥέω, G4482, 'will flow/gush') is a New Testament hapax legomenon, forecasting the Spirit's abundant outflow after Jesus' glorification.",
      },
      {
        tag: "Omission idiom oupō gar ēn pneuma (v. 39)",
        detail:
          "Literally 'for Spirit was not yet'—not denying the Spirit's existence in Israel's Scriptures, but announcing that the Pentecost age of the Spirit awaited the cross and exaltation.",
      },
    ],
    witnessCard: {
      verseRef: "John 7:39",
      cruxTitle: "Scribal Expansions of John's Stark 'Spirit Was Not Yet'",
      columns: [
        {
          witness: "P75, Sinaiticus (ℵ), P66c",
          reading: "οὔπω γὰρ ἦν πνεῦμα",
          dir: "ltr",
          translation: "for [the] Spirit was not yet",
          note: "P66 originally wrote ἅγιον ('Holy'), which an early corrector (P66c) struck out; all three lack δεδομένον ('given').",
        },
        {
          witness: "Codex Vaticanus (B)",
          reading: "οὔπω γὰρ ἦν πνεῦμα ἅγιον δεδομένον",
          dir: "ltr",
          translation: "for the Holy Spirit had not yet been given",
          note: "Uniquely among early Alexandrian heavyweights, Vaticanus supplies both 'Holy' and 'given' (aligning with Old Latin/Syriac senses).",
        },
        {
          witness: "Byzantine Majority",
          reading: "οὔπω γὰρ ἦν πνεῦμα ἅγιον",
          dir: "ltr",
          translation: "for the Holy Spirit was not yet",
          note: "Adds the clarifying adjective ἅγιον ('Holy') without δεδομένον ('given').",
        },
      ],
      verdict:
        "Critical texts adopt the starkest reading (οὔπω γὰρ ἦν πνεῦμα) attested by P75, ℵ, and corrected P66, judging both 'Holy' and 'given' to be natural scribal clarifications preventing theological misunderstanding.",
    },
    diagram: {
      kind: "wordplay",
      title: "Two Comma Placements in Unpunctuated John 7:37–38",
      pairs: [
        {
          leftWord: "Reading A (traditional)",
          leftTranslit: "break after πινέτω",
          leftRoots: "πιστεύων → αὐτοῦ",
          leftGloss: "'Whoever believes in Me... from the BELIEVER's heart'",
          rightWord: "Reading B (christological)",
          rightTranslit: "break after εἰς ἐμέ",
          rightRoots: "Χριστός → αὐτοῦ",
          rightGloss: "'Let the one who believes drink... from CHRIST's heart'",
          relation: "early manuscripts carried zero punctuation marks",
          dir: "ltr",
        },
      ],
      takeaway:
        "Reading B pairs 'thirst/drink' in crisp Semitic parallelism and aligns with John 19:34, where water pours from the pierced side of Christ.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the New Testament hapax verb in John 7:38 promising that streams of living water 'will flow' out.",
      targetStrongs: "G4482",
      explanation:
        "G4482 (ῥεύσουσιν, rheusousin, 'will flow') appears just once in the entire New Testament, echoing the rushing temple river of Ezekiel 47.",
    },
  },

  // 280. JHN 8:56–59
  "sch-jhn-8-ego-eimi": {
    focalVerse: { bookCode: "JHN", chapter: 8, verse: 58 },
    discoveryHook:
      "In a single clash of tenses, Jesus breaks ordinary timeline grammar to declare his eternal pre-existence. Abraham belongs to the world of things that came into being, while Jesus speaks of himself in the timeless present tense that says I AM. No wonder his listeners immediately reached for stones—they heard the unmistakable voice of Israel's covenant God.",
    grammarPoints: [
      {
        tag: "Aorist infinitive genesthai (v. 58)",
        detail:
          "πρὶν Ἀβραὰμ γενέσθαι ('before Abraham came into being', G1096) places the patriarch squarely inside creaturely origin—the same verb John 1:3 uses for everything that was made.",
      },
      {
        tag: "Timeless present egō eimi (v. 58)",
        detail:
          "Rather than the imperfect ἤμην ('I was'), Jesus declares ἐγώ εἰμι ('I AM'), shattering temporal syntax to mirror the absolute divine self-designation of LXX Exod 3:14 and Isa 43:10.",
      },
      {
        tag: "Climax of absolute Egō Eimi",
        detail:
          "This stands as the sharpest of John's absolute, predicate-less 'I AM' statements (4:26; 6:20; 8:24, 28, 58; 13:19; 18:5), answered instantly by stones for blasphemy in v. 59.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "ἐγώ εἰμι (egō eimi)",
        meaning: "Translates Hebrew ʾănî hûʾ ('I am He') across Deut 32:39 and Isa 41:4; 43:10, 25; 46:4.",
      },
      {
        language: "Hebrew",
        term: "אֶהְיֶה (ʾehyeh)",
        meaning: "'I AM' at the burning bush (Exod 3:14), closely linked with the covenant name YHWH.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Verbs, Two Worlds (John 8:58)",
      pairs: [
        {
          leftWord: "γενέσθαι",
          leftTranslit: "genesthai (aorist inf.)",
          leftRoots: "γίνομαι",
          leftGloss: "Abraham came into existence",
          rightWord: "ἐγώ εἰμι",
          rightTranslit: "egō eimi (present ind.)",
          rightRoots: "εἰμί",
          rightGloss: "Jesus eternally IS",
          relation: "mirrors John 1:1 (ἦν) vs. John 1:3 (ἐγένετο)",
          dir: "ltr",
        },
      ],
      takeaway:
        "If Jesus merely meant 'I existed before Abraham,' normal Greek grammar called for the imperfect ἤμην; choosing εἰμι pulls the burning bush directly into the temple court.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek form from John 8:58 with its precise theological contrast.",
      pairs: [
        { left: "πρὶν Ἀβραάμ (prin Abraam)", right: "Temporal marker pushing the claim beyond 2,000 years" },
        { left: "γενέσθαι (genesthai)", right: "Aorist infinitive — Abraham came into being" },
        { left: "ἤμην (ēmēn, unused)", right: "Imperfect 'I was' — what Jesus deliberately avoided" },
        { left: "ἐγώ εἰμι (egō eimi)", right: "Timeless present echoing Yahweh's 'I AM'" },
      ],
      explanation:
        "The clash between Abraham's creaturely becoming and Jesus' timeless being explains why the crowd immediately picked up stones under Leviticus 24:16.",
    },
  },

  // 281. JHN 10:11–18
  "sch-jhn-10-ego-eimi": {
    focalVerse: { bookCode: "JHN", chapter: 10, verse: 11 },
    discoveryHook:
      "When Jesus names himself the Good Shepherd, Greek repeats the definite article twice for spotlight emphasis: the Shepherd, the noble one. Instead of merely calling himself capable, he chooses an adjective glowing with moral beauty and courage. He then seals that portrait by stressing that he lays his life down voluntarily, holding royal authority both to surrender it and to reclaim it.",
    grammarPoints: [
      {
        tag: "Attributive doubled article (v. 11)",
        detail:
          "ὁ ποιμὴν ὁ καλός ('the Shepherd, the noble one') follows Greek's emphatic second attributive position, setting Jesus sharply apart from Ezekiel 34's selfish hired hands.",
      },
      {
        tag: "Nuance of kalos (G2570)",
        detail:
          "Unlike ἀγαθός ('morally upright'), καλός celebrates outward nobility, splendor, and admirable excellence—capturing the beauty of sacrificial courage.",
      },
      {
        tag: "Voluntary tithēmi (vv. 11, 15, 17, 18)",
        detail:
          "τίθημι (G5087, 'lay down') fires five times across vv. 11–18 in active voice, culminating in v. 18's paired ἐξουσία ('authority', G1849) to lay down and take back His life (ψυχή).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Voluntary Self-Surrender Across John 10:11–18",
      rows: [
        { badge: "v. 11", ref: "Jhn 10:11", script: "τὴν ψυχὴν ... τίθησιν", dir: "ltr", text: "The noble Shepherd lays down His life for the sheep", barWeight: 60 },
        { badge: "v. 15", ref: "Jhn 10:15", script: "τὴν ψυχήν μου τίθημι", dir: "ltr", text: "First-person claim matching mutual Father-Son knowledge", barWeight: 78 },
        { badge: "v. 17–18", ref: "Jhn 10:18", script: "ἐξουσίαν ἔχω θεῖναι ... λαβεῖν", dir: "ltr", text: "Active authority (3× tithēmi): nobody steals it from Me", barWeight: 100 },
      ],
      takeaway:
        "Repeating tithēmi five times turns the cross from an ambush into a sovereign act of royal obedience.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from John 10:11–18 with its exact shading in the Shepherd discourse.",
      pairs: [
        { left: "ὁ ποιμὴν ὁ καλός", right: "Doubled-article title: 'the Shepherd, the noble One'" },
        { left: "καλός (kalos)", right: "Moral beauty and heroic excellence, not bare competence" },
        { left: "τίθημι (tithēmi)", right: "Active verb repeated 5× for voluntary surrender" },
        { left: "ψυχή (psychē)", right: "Life/soul laid down in place of the flock" },
      ],
      explanation:
        "Together these four terms echo Ezekiel 34's promise of Yahweh Himself shepherding the flock while foreshadowing the willing triumph of the cross.",
    },
  },

  // 282. JHN 10:27–30
  "sch-w7-jhn-10-hen": {
    focalVerse: { bookCode: "JHN", chapter: 10, verse: 30 },
    discoveryHook:
      "In just six Greek words, Jesus threads a razor-thin line that protects both unity and distinction within God. The word one appears in the neuter gender, naming one shared divine essence and power rather than collapsing Father and Son into a single person. Right beside it, the verb are stands in the first-person plural, preserving two distinct persons holding every sheep inside an unbreakable double grip.",
    grammarPoints: [
      {
        tag: "Neuter hen + plural esmen (v. 30)",
        detail:
          "ἕν (neuter of εἷς, G1520) signifies unity of essence, will, and authority rather than masculine εἷς ('one single person'). ἐσμεν ('we are', 1st person plural) keeps Father and Son personally distinct.",
      },
      {
        tag: "Subjunctive double negative (v. 28)",
        detail:
          "οὐ μὴ ἀπόλωνται εἰς τὸν αἰῶνα combines οὐ μή with the aorist subjunctive for Greek's strongest negation: 'they will by no means ever perish.'",
      },
      {
        tag: "Forensic grip harpasei (vv. 28–29)",
        detail:
          "ἁρπάζω (G726, 'snatch violently/plunder') appears in both verses, placing believers simultaneously inside the Son's hand and the Father's hand.",
      },
    ],
    witnessCard: {
      verseRef: "John 10:29",
      cruxTitle: "Classic Neuter vs. Masculine Variant on the Father's Gift",
      columns: [
        {
          witness: "P66, Vaticanus (B*)",
          reading: "ὁ πατήρ μου ὃ δέδωκέν μοι πάντων μεῖζόν ἐστιν",
          dir: "ltr",
          translation: "My Father—what He has given Me is greater than all",
          note: "Neuter relative (ὅ) and neuter comparative (μεῖζον) stress the supremacy of the entrusted flock/gift; ℵ carries a closely related early Alexandrian reading.",
        },
        {
          witness: "Byzantine Majority / Fathers",
          reading: "ὁ πατήρ μου ὃς δέδωκέν μοι μείζων πάντων ἐστίν",
          dir: "ltr",
          translation: "My Father, who has given them to Me, is greater than all",
          note: "Masculine forms (ὅς / μείζων) smooth the syntax to make the Father explicitly the grammatical subject of 'greater.'",
        },
      ],
      verdict:
        "Many critical editors favor the harder neuter reading (lectio difficilior) of P66 and B*, since scribes would naturally smooth neuter forms into masculine to make the Father clearly 'greater than all.' Either reading anchors the flock's unbreakable security.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek form in John 10:28–30 with the precision it brings to Trinitarian theology and security.",
      pairs: [
        { left: "ἕν (hen, neuter)", right: "One shared essence/power, avoiding modalism" },
        { left: "εἷς (heis, masc., unused)", right: "'One person' — the form John deliberately avoided" },
        { left: "ἐσμεν (esmen, 1st pl.)", right: "'We are' — keeps Father and Son distinct" },
        { left: "ἁρπάζω (harpazō)", right: "To snatch violently — impossible from two divine hands" },
      ],
      explanation:
        "Six words in v. 30 simultaneously guard Christ's full deity (one essence) and personal distinction from the Father (we are).",
    },
  },

  // 283. MAT 20:25–28
  "sch-w7-mat-20-lytron": {
    focalVerse: { bookCode: "MAT", chapter: 20, verse: 28 },
    discoveryHook:
      "After James and John's mother lobbies for royal cabinet seats, Matthew exposes how differently empire power and Kingdom greatness work. Gentile rulers press down on their subjects from above, trading favors for public honor. Jesus flips the social pyramid upside down by crowning the table-attendant and bondservant, then anchoring that reversal in his own mission to give his life as a ransom.",
    grammarPoints: [
      {
        tag: "Compounded dominance verbs (v. 25)",
        detail:
          "κατακυριεύουσιν (G2634, 'lord it down over') and κατεξουσιάζουσιν (G2715, 'wield authority down over') prefix intensive κατά- onto rule verbs, portraying top-down civic coercion.",
      },
      {
        tag: "Status reversal diakonos → doulos (vv. 26–27)",
        detail:
          "Jesus steps downward from διάκονος ('table attendant', G1247 verbal cognate) to δοῦλος ('bondservant', G1401), directly subverting Greco-Roman benefaction ladders (euergesia).",
      },
      {
        tag: "Substitutional clause (v. 28)",
        detail:
          "The passive vs. active pairing οὐκ ἦλθεν διακονηθῆναι ἀλλὰ διακονῆσαι ('not to be served, but to serve') climaxes in λύτρον ἀντὶ πολλῶν ('ransom in place of many', G3083 + G473).",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Inverted Honor Ladder (Matthew 20:25–28)",
      pairs: [
        {
          leftWord: "κατακυριεύω",
          leftTranslit: "katakyrieuō (v. 25)",
          leftRoots: "κατά + κύριος",
          leftGloss: "lord it down from the top",
          rightWord: "διακονέω",
          rightTranslit: "diakoneō (v. 26, 28)",
          rightRoots: "διάκονος",
          rightGloss: "serve low like an attendant",
          relation: "intensive power-down vs. humble service-out",
          dir: "ltr",
        },
        {
          leftWord: "διακονηθῆναι",
          leftTranslit: "diakonēthēnai (aor. pass. inf.)",
          leftRoots: "διακονέω",
          leftGloss: "to be served (rejected)",
          rightWord: "διακονῆσαι",
          rightTranslit: "diakonēsai (aor. act. inf.)",
          rightRoots: "διακονέω",
          rightGloss: "to serve (embraced)",
          relation: "voice flip defines the Son of Man's royal mission",
          dir: "ltr",
        },
      ],
      takeaway:
        "Changing a single Greek verb from passive to active summarizes the entire inversion of worldly greatness.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek status word in Matthew 20:25–28 with its place on the civic or Kingdom ladder.",
      pairs: [
        { left: "katakyrieuousin (v. 25)", right: "Empire rulers who lord authority down over subjects" },
        { left: "katexousiazousin (v. 25)", right: "High officials flexing top-down dominance" },
        { left: "diakonēsai (v. 28)", right: "Active humble service modeled by the Son of Man" },
        { left: "doulos (v. 27)", right: "Bondservant holding the lowest seat yet crowned 'first'" },
      ],
      explanation:
        "Matthew puts Rome's patronage pyramid head-to-head with the Son of Man's voluntary ransom, turning greatness into downward service.",
    },
  },

  // 284. MRK 10:13–16
  "sch-w7-mrk-10-hug": {
    focalVerse: { bookCode: "MRK", chapter: 10, verse: 14 },
    discoveryHook:
      "Mark preserves one of the rare moments when Jesus gets visibly indignant, flaring up at disciples who treat small children like interruptions. Rather than offering a polite pat on the head, Jesus scoops the children tightly into the crook of his arms and pours out deep blessing over them. In an ancient world where young children held almost no legal standing, this embrace turns the doorway of God's kingdom inside out.",
    grammarPoints: [
      {
        tag: "Rare emotion verb ēganaktēsen (v. 14)",
        detail:
          "ἠγανάκτησεν (aorist active of ἀγανακτέω, G23) marks intense indignation—reserved by Mark for moments when gatekeepers obstruct mercy or distort God's heart.",
      },
      {
        tag: "Markan verb enankalisamenos (v. 16)",
        detail:
          "ἐναγκαλισάμενος (aorist middle participle, only in Mark 9:36 and 10:16) derives from ἀγκάλη ('bent arm/crook of the elbow'), depicting a full, protective embrace.",
      },
      {
        tag: "Intensive compound kateulogeō (v. 16)",
        detail:
          "κατευλόγει (imperfect active, NT hapax compound with intensive κατά-) adds warm repetition: He kept fervently, deeply blessing each child.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Three Emotional Beats in Mark 10:13–16",
      rows: [
        { badge: "v. 13", ref: "Mrk 10:13", script: "ἐπετίμησαν", dir: "ltr", text: "Disciples rebuke parents bringing little ones", barWeight: 40 },
        { badge: "v. 14", ref: "Mrk 10:14", script: "ἠγανάκτησεν", dir: "ltr", text: "Jesus flares with righteous indignation for the weak", barWeight: 72 },
        { badge: "v. 16", ref: "Mrk 10:16", script: "ἐναγκαλισάμενος κατευλόγει", dir: "ltr", text: "Scoops them into His arms & pours out blessing", barWeight: 100 },
      ],
      takeaway:
        "Mark juxtaposes stern anger at gatekeepers with tender, unhurried physical affection toward the overlooked.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the aorist verb in Mark 10:14 capturing Jesus' rare flare of righteous indignation toward the disciples.",
      targetStrongs: "G23",
      explanation:
        "G23 (ἠγανάκτησεν, ēganaktēsen, 'was indignant') appears only 7 times in the New Testament—here showing how sharply Jesus reacts when anyone blocks the vulnerable from Him.",
    },
  },

  // 285. MRK 10:42–45
  "sch-mrk-10-lytron": {
    focalVerse: { bookCode: "MRK", chapter: 10, verse: 45 },
    discoveryHook:
      "Mark 10:45 distills the meaning of Jesus' cross into a single sharp phrase drawn straight from the slave market and Isaiah's Suffering Servant song. The noun for ransom named the legal price paid to set a captive free, while the tiny preposition beside it means squarely in place of. Together they cast the Son of Man's death as an intentional substitutionary rescue for a vast multitude.",
    grammarPoints: [
      {
        tag: "Legal term lytron (v. 45)",
        detail:
          "λύτρον (G3083, only Matt 20:28 and Mark 10:45) appears frequently in Delphi manumission inscriptions for the payment securing a slave's full legal liberty.",
      },
      {
        tag: "Substitutionary preposition anti (v. 45)",
        detail:
          "ἀντί (G473) denotes exchange or substitution ('in place of,' cf. Matt 2:22, Archelaus ruling ἀντί Herod), sharpening the atonement logic beyond general benefit.",
      },
      {
        tag: "Infinitive of purpose (v. 45)",
        detail:
          "δοῦναι τὴν ψυχὴν αὐτοῦ ('to give His life') uses the aorist active infinitive, portraying the cross as a decisive, singular release payment.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "רַבִּים (rabbîm)",
        meaning: "'The many' in Isaiah 53:11–12; behind Greek πολλῶν (pollōn), denoting a vast multitude rather than a tiny minority.",
      },
    ],
    witnessCard: {
      verseRef: "Mark 10:45 / Isaiah 53:11–12",
      cruxTitle: "How Mark Echoes Isaiah 53's 'Many' (MT & LXX)",
      columns: [
        {
          witness: "Mark 10:45 (NA28)",
          reading: "δοῦναι τὴν ψυχὴν αὐτοῦ λύτρον ἀντὶ πολλῶν",
          dir: "ltr",
          translation: "to give His life as a ransom in place of many",
          note: "Combines Daniel 7's royal 'Son of Man' with Isaiah 53's Servant who pays for 'many.'",
        },
        {
          witness: "LXX Isa 53:11–12",
          reading: "δικαιῶσαι ... πολλοῖς ... ἁμαρτίας πολλῶν ἀνήνεγκεν",
          dir: "ltr",
          translation: "to justify ... many ... He bore the sins of many",
          note: "Greek πολλοί ('many') repeats prominently across the closing verses of Isaiah's fourth Servant Song.",
        },
        {
          witness: "MT Isa 53:11–12",
          reading: "יַצְדִּיק ... לָרַבִּים ... חֵטְא־רַבִּים נָשָׂא",
          dir: "rtl",
          translation: "will justify the many ... He bore the sin of many",
          note: "Hebrew הָרַבִּים / רַבִּים links guilt-offering (ʾāšām, v. 10) directly to substitutionary bearing of sin.",
        },
      ],
      verdict:
        "Mark fuses Daniel 7's heavenly ruler with Isaiah 53's sin-bearing Servant, ensuring 'ransom for many' carries full Old Testament sacrificial weight.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Greek noun in Mark 10:45 that names the manumission price paid to purchase a captive's freedom.",
      targetStrongs: "G3083",
      explanation:
        "G3083 (λύτρον, lytron, 'ransom price') occurs only twice in the New Testament—here and Matt 20:28—casting the cross as a substitutionary release payment.",
    },
  },

  // 286. LUK 15:11–24
  "sch-w7-luk-15-ran": {
    focalVerse: { bookCode: "LUK", chapter: 15, verse: 21 },
    discoveryHook:
      "In honor-conscious village culture, a dignified patriarch never hitched up his robes to sprint down a dusty road, exposing his legs to public ridicule. Yet this father races to absorb the neighborhood's shame before his broken son can finish even half of a rehearsed apology. Before a word about being a hired hand leaves the boy's lips, the father piles on four unmistakable gifts of full restored sonship.",
    grammarPoints: [
      {
        tag: "Truncated confession speech (vv. 18–19 vs. 21)",
        detail:
          "Compare the son's rehearsed script in v. 19 ('make me like one of your hired servants') with v. 21: the father cuts him off mid-speech before that line can ever be spoken, answering shame with status.",
      },
      {
        tag: "Superlative robe stōlēn prōtēn (v. 22)",
        detail:
          "στολὴν τὴν πρώτην ('the first/best robe') employs πρῶτος for rank rather than sequence—likely the patriarch's own festive garment signaling honored household standing.",
      },
      {
        tag: "Semitic confession idiom (v. 21)",
        detail:
          "ἥμαρτον εἰς τὸν οὐρανὸν καὶ ἐνώπιόν σου ('I have sinned against heaven and before you') uses 'heaven' as a reverent circumlocution for God, echoing Jewish repentance prayers.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Gifts Restoring Full Sonship (Luke 15:22–23)",
      rows: [
        { badge: "1", ref: "Luk 15:22", script: "στολὴν τὴν πρώτην", dir: "ltr", text: "Best robe — household honor replacing rags", barWeight: 55 },
        { badge: "2", ref: "Luk 15:22", script: "δακτύλιον", dir: "ltr", text: "Signet ring — legal authority and family credit", barWeight: 70 },
        { badge: "3", ref: "Luk 15:22", script: "ὑποδήματα", dir: "ltr", text: "Sandals — servants walked barefoot; sons wore shoes", barWeight: 85 },
        { badge: "4", ref: "Luk 15:23", script: "μόσχον τὸν σιτευτόν", dir: "ltr", text: "Fattened calf — feast large enough for the whole village", barWeight: 100 },
      ],
      takeaway:
        "Every single gift publicly blocks the boy's wish to be downgraded into a hired servant.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each of the father's four restoration gifts in Luke 15:22–23 with its social meaning.",
      pairs: [
        { left: "στολὴν τὴν πρώτην (best robe)", right: "Top household honor covering the stench of the pigsty" },
        { left: "δακτύλιον (ring)", right: "Signet authority granting legal standing in the estate" },
        { left: "ὑποδήματα (sandals)", right: "Marks a free son rather than a barefoot servant" },
        { left: "μόσχον σιτευτόν (fattened calf)", right: "Costly feast announcing reconciliation to the village" },
      ],
      explanation:
        "The father doesn't hand back grudging probation; all four gifts proclaim complete restoration before the village watches.",
    },
  },

  // 287. LUK 15:20–24
  "sch-luk-15-splagchna": {
    focalVerse: { bookCode: "LUK", chapter: 15, verse: 20 },
    discoveryHook:
      "Luke slows down for five rapid-fire verbs of unguarded love as the father spots his son from afar, feels his gut twist in pity, sprints, wraps his arms around the boy's neck, and covers him with repeated kisses. Outside moments of Jesus' own ministry, that visceral compassion verb almost never appears for ordinary humans. The celebration ends with a sharp contrast between dead and alive, echoing resurrection joy.",
    grammarPoints: [
      {
        tag: "Five-verb cascade (v. 20)",
        detail:
          "εἶδεν ('saw') → ἐσπλαγχνίσθη ('felt gut-deep compassion', G4697) → δραμών ('having run', aorist part.) → ἐπέπεσεν ('fell on his neck') → κατεφίλησεν ('kept kissing fervently', compound intensive).",
      },
      {
        tag: "Intensive prefix kata- (v. 20)",
        detail:
          "κατεφίλησεν (from καταφιλέω, G2705) adds intensive κατά- to φιλέω ('kiss'), mirroring LXX Gen 33:4 where Esau runs, falls on Jacob's neck, and kisses him repeatedly.",
      },
      {
        tag: "Ingressive aorist ezēsen (v. 24)",
        detail:
          "νεκρὸς ἦν καὶ ἀνέζησεν ('was dead and came to life again') sets imperfect death against ingressive aorist resurrection life, launching the party's joy.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Five Rapid-Fire Verbs of Fatherly Love (Luke 15:20)",
      rows: [
        { badge: "1", ref: "Luk 15:20", script: "εἶδεν", dir: "ltr", text: "Spotted him while still far down the road", barWeight: 42 },
        { badge: "2", ref: "Luk 15:20", script: "ἐσπλαγχνίσθη", dir: "ltr", text: "Felt visceral, stomach-twisting compassion", barWeight: 60 },
        { badge: "3", ref: "Luk 15:20", script: "δραμών", dir: "ltr", text: "Broke honor-culture taboo and sprinted", barWeight: 75 },
        { badge: "4", ref: "Luk 15:20", script: "ἐπέπεσεν", dir: "ltr", text: "Threw arms around his dusty neck", barWeight: 88 },
        { badge: "5", ref: "Luk 15:20", script: "κατεφίλησεν", dir: "ltr", text: "Covered him with repeated, unashamed kisses", barWeight: 100 },
      ],
      takeaway:
        "Notice the father acts five times before the son utters a single word of repentance.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek verb from Luke 15:20–24 with its precise narrative echo or nuance.",
      pairs: [
        { left: "esplagchnisthē (v. 20)", right: "Gut-deep mercy reflecting Hebrew raḥămîm" },
        { left: "dramōn (v. 20)", right: "Sprinting patriarch absorbing public village shame" },
        { left: "katephilēsen (v. 20)", right: "Repeated intensive kissing echoing Esau & Jacob (Gen 33:4)" },
        { left: "ezēsen / anezēsen (v. 24)", right: "Came alive again — resurrection reversal of death" },
      ],
      explanation:
        "Luke packs five accelerating actions into one verse so the reader feels God's heart racing toward homecomers before a single apology finishes.",
    },
  },

  // 288. LUK 18:13–14
  "sch-w7-luk-18-hilastheti": {
    focalVerse: { bookCode: "LUK", chapter: 18, verse: 14 },
    discoveryHook:
      "In just six Greek words, a despised tax collector delivers the core grammar of the entire gospel. He does not ask God merely to look the other way; he pleads with the atonement verb linked to the temple's mercy seat, calling himself the sinner with a spotlight article. As a result, Jesus announces that this man walked back down the temple steps already standing justified.",
    grammarPoints: [
      {
        tag: "Mercy-seat verb hilasthēti (v. 13)",
        detail:
          "ἱλάσθητι (aorist passive imperative of ἱλάσκομαι, G2433) shares the root of ἱλαστήριον ('mercy seat / propitiation', Rom 3:25; Heb 9:5), requesting atoning rescue rather than lenient neglect.",
      },
      {
        tag: "Definite article tō hamartōlō (v. 13)",
        detail:
          "τῷ ἁμαρτωλῷ marks 'THE sinner' with the article—refusing the Pharisee's comparative scorecard and placing himself utterly in need of mercy.",
      },
      {
        tag: "Resultative passive justified (v. 14)",
        detail:
          "Critical Greek texts (NA28) read the perfect passive participle δεδικαιωμένος ('standing justified'; mapped at G1344 in BSB interlinear), followed by παρ' ἐκεῖνον ('rather than the other')—total acquittal, no split credit.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Reversal Chiasm of Luke 18:14b",
      lines: [
        { tier: "A", indent: 0, ref: "Luk 18:14", text: "πᾶς ὁ ὑψῶν ἑαυτόν — everyone who EXALTS himself" },
        { tier: "B", indent: 2, ref: "Luk 18:14", text: "ταπεινωθήσεται — will be HUMBLED", isPivot: true },
        { tier: "B'", indent: 2, ref: "Luk 18:14", text: "ὁ δὲ ταπεινῶν ἑαυτόν — the one who HUMBLES himself", isPivot: true },
        { tier: "A'", indent: 0, ref: "Luk 18:14", text: "ὑψωθήσεται — will be EXALTED" },
      ],
      takeaway:
        "Luke crosses the verbs in an X-shaped chiasm, letting passive endings point quietly to God Himself as the judge who humbles pride and lifts the broken.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the passive verdict verb in Luke 18:14 declaring that the tax collector went home cleared and righteous.",
      targetStrongs: "G1344",
      explanation:
        "G1344 (δικαιόω, dikaioō) anticipates Paul's core courtroom verb in Romans: a legal declaration of right standing received through humble plea rather than merit.",
    },
  },

  // 289. JHN 11:25–35
  "sch-w6-jhn-11-enebrimesato": {
    focalVerse: { bookCode: "JHN", chapter: 11, verse: 35 },
    discoveryHook:
      "English translations often soften John 11:33 until Jesus sounds gently pensive at Lazarus's grave, yet the Greek verb pictures a warhorse snorting in furious outrage. Jesus marches toward the tomb boiling with anger against the intruder death, right alongside two words announcing quiet, silent tears. Compassion and wrath collide here because the One who weeps over grief is also the resurrection ready to break death's door.",
    grammarPoints: [
      {
        tag: "Outrage verb enebrimēsato (vv. 33, 38)",
        detail:
          "ἐνεβριμήσατο (aorist middle of ἐμβριμάομαι) describes snorting rage or stern indignant force in extrabiblical Greek—aimed squarely at death's wreckage.",
      },
      {
        tag: "Two contrasting weeping verbs (vv. 33, 35)",
        detail:
          "Mary and the crowd κλαίουσαν (loud ritual wailing, klaiō). In v. 35 Jesus ἐδάκρυσεν (aorist active hapax, G1145), shedding quiet, silent tears of personal sorrow.",
      },
      {
        tag: "Day-four decay marker (v. 39)",
        detail:
          "τεταρταῖος ('four days dead') answers the common Jewish assumption that a soul hovered near the body for three days, sealing the miracle as unmistakable new creation.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Tears Verbs & Righteous Fury (John 11:33–35)",
      pairs: [
        {
          leftWord: "κλαίουσαν",
          leftTranslit: "klaiousan (v. 33)",
          leftRoots: "κλαίω",
          leftGloss: "loud, wailing lament",
          rightWord: "ἐδάκρυσεν",
          rightTranslit: "edakrysen (v. 35, hapax)",
          rightRoots: "δακρύω",
          rightGloss: "quiet, silent tears",
          relation: "shifts from public dirge to intimate shared grief",
          dir: "ltr",
        },
        {
          leftWord: "ἐνεβριμήσατο",
          leftTranslit: "enebrimēsato (v. 33, 38)",
          leftRoots: "ἐν + βριμάομαι",
          leftGloss: "snorted in furious outrage",
          rightWord: "ἐτάραξεν",
          rightTranslit: "etaraxen (v. 33)",
          rightRoots: "ταράσσω",
          rightGloss: "troubled / shook Himself",
          relation: "love weeps; holy wrath confronts the last enemy",
          dir: "ltr",
        },
      ],
      takeaway:
        "Shortest verse in the English Bible, heaviest contrast in the Greek: silent grief paired with royal outrage against death.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from John 11:33–39 with its true emotional or historical weight.",
      pairs: [
        { left: "enebrimēsato (vv. 33, 38)", right: "Furious outrage, like a warhorse snorting before battle" },
        { left: "edakrysen (v. 35)", right: "NT hapax for quiet, flowing tears of deep affection" },
        { left: "klaiō (v. 33)", right: "Loud audible wailing of mourning crowds" },
        { left: "tetartaios (v. 39)", right: "Fourth day — beyond the three-day window, decay begun" },
      ],
      explanation:
        "John refuses to choose between tenderness and strength: Jesus weeps softly with his friends while marching furiously to tear death apart.",
    },
  },

  // 290. JHN 12:20–26
  "sch-w7-jhn-12-grain": {
    focalVerse: { bookCode: "JHN", chapter: 12, verse: 24 },
    discoveryHook:
      "Throughout John's Gospel the refrain keeps repeating that Jesus' hour has not yet come—until Greek seekers arrive asking to meet him. Their arrival flips the cosmic clock instantly, announcing that the hour to die and gather all nations has struck. Jesus explains that turning point with a single wheat kernel: hoarded safely in a hand it stays barren forever, yet buried in dirt it bursts into a harvest.",
    grammarPoints: [
      {
        tag: "Perfect shift elēlythen hē hōra (v. 23)",
        detail:
          "ἐλήλυθεν ἡ ὥρα (perfect active, 'the hour has arrived') reverses 2:4 and 7:30's repeated οὔπω ('not yet'), linking Gentile inquiry directly with glorification through the cross.",
      },
      {
        tag: "Third-class condition on the seed (v. 24)",
        detail:
          "ἐὰν μὴ ... ἀποθάνῃ ... ἐὰν δὲ ἀποθάνῃ uses aorist subjunctives to state a universal Kingdom law: isolation vs. multiplicative fruit (πολὺν καρπόν, G2590).",
      },
      {
        tag: "Semitic priority idiom phileō / miseō (v. 25)",
        detail:
          "φιλῶν ('loving/clinging') and μισῶν ('hating') form a Hebrew-style comparative idiom for absolute loyalty priority, playing on ψυχή ('life/soul', G5590) versus eternal ζωή.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Paradox Law of Seed and Life (John 12:24–25)",
      pairs: [
        {
          leftWord: "μόνος μένει",
          leftTranslit: "monos menei (v. 24a)",
          leftRoots: "μόνος + μένω",
          leftGloss: "stays alone (unburied)",
          rightWord: "πολὺν καρπόν",
          rightTranslit: "polyn karpon (v. 24b)",
          rightRoots: "πολύς + καρπός",
          rightGloss: "bears much fruit (buried)",
          relation: "death triggers global multiplication",
          dir: "ltr",
        },
        {
          leftWord: "φιλῶν ... ἀπολλύει",
          leftTranslit: "philōn → apollyei (v. 25a)",
          leftRoots: "φιλέω / ἀπόλλυμι",
          leftGloss: "clinging to life loses it",
          rightWord: "μισῶν ... φυλάξει",
          rightTranslit: "misōn → phylaxei (v. 25b)",
          rightRoots: "μισέω / φυλάσσω",
          rightGloss: "releasing life guards it forever",
          relation: "ironic reversal on ψυχή (self-life) vs. ζωή (eternal life)",
          dir: "ltr",
        },
      ],
      takeaway:
        "Both Jesus' cross and every follower's surrender obey the same agricultural grammar: let go to multiply.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term in John 12:23–26 with its role in the arrival of the Greeks.",
      pairs: [
        { left: "kokkos tou sitou (v. 24)", right: "Single wheat kernel that stays lonely until buried" },
        { left: "hōra (v. 23)", right: "Jesus' cross-glorification clock finally striking NOW" },
        { left: "phileō vs. miseō (v. 25)", right: "Semitic priority contrast: clinging vs. releasing self-life" },
        { left: "timēsei (v. 26)", right: "Promise that the Father personally honors servants" },
      ],
      explanation:
        "The moment Gentiles knock, Jesus reveals that his death is not a defeat—it is the planting that brings the whole harvest home.",
    },
  },

  // 291. MAT 25:31–46
  "sch-w7-mat-25-least": {
    focalVerse: { bookCode: "MAT", chapter: 25, verse: 40 },
    discoveryHook:
      "In the courtroom parable of the sheep and goats, both crowds share the exact same stunned question: when did we ever see you hungry, naked, or locked in prison? Genuine mercy never keeps a running invoice calculating future rewards; it simply meets the person right in front of it. Jesus crowns the passage with a Greek superlative naming the very smallest, most overlooked brothers as his own living stand-ins.",
    grammarPoints: [
      {
        tag: "True superlative elachistōn (v. 40)",
        detail:
          "ἐλαχίστων (superlative adjective of μικρός, G1646) goes beyond comparative 'lesser' to mean 'the very smallest / most insignificant.'",
      },
      {
        tag: "Active prison ministry verb (v. 36)",
        detail:
          "ἐπεσκέψασθε ('you visited/looked after') carried real cost in Roman jails, which supplied almost zero food or care unless friends stepped inside.",
      },
      {
        tag: "Asymmetric preparation (vv. 34 vs. 41)",
        detail:
          "The kingdom stands prepared (ἡτοιμασμένην, perfect passive) for the blessed 'from the foundation of the world,' whereas fire was prepared strictly for the devil and his angels.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Mirrored Surprise Structure (Matthew 25:34–45)",
      lines: [
        { tier: "A", indent: 0, ref: "Mat 25:34–36", text: "Sheep blessed: 6 tangible mercies shown" },
        { tier: "B", indent: 1, ref: "Mat 25:37–39", text: "Surprise #1: 'Lord, WHEN did we see You?'" },
        { tier: "C", indent: 2, ref: "Mat 25:40", text: "'Whatever you did for one of the LEAST (elachistōn), you did for Me'", isPivot: true },
        { tier: "B'", indent: 1, ref: "Mat 25:44", text: "Surprise #2: 'Lord, WHEN did we not help You?'" },
        { tier: "A'", indent: 0, ref: "Mat 25:41–43", text: "Goats condemned: same 6 mercies withheld" },
      ],
      takeaway:
        "Both groups are stunned because authentic love—and blind neglect—reveal character without watching a scoreboard.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the superlative Greek adjective in Matthew 25:40 naming 'the least'—the very smallest and most overlooked.",
      targetStrongs: "G1646",
      explanation:
        "G1646 (ἐλάχιστος, elachistos) is Greek's superlative grade ('smallest of all'), locating the King Himself squarely beside the forgotten.",
    },
  },

  // 292. JHN 13:1–15
  "sch-w6-jhn-13-telos": {
    focalVerse: { bookCode: "JHN", chapter: 13, verse: 1 },
    discoveryHook:
      "John opens the Last Supper with a soaring phrase that carries two simultaneous meanings: Jesus loved his own to the very end of his life, and to the absolute fullest extent. Even more striking is what unlocks the towel and basin in verse 3. Jesus does not wash dusty feet out of insecurity; knowing the Father has placed everything into his hands frees him to take the lowest servant's job in the room.",
    grammarPoints: [
      {
        tag: "Double-entendre eis telos (v. 1)",
        detail:
          "εἰς τέλος (G5056) works temporally ('all the way to the finish/cross') and qualitatively ('to the uttermost limit'), framing the entire farewell discourse.",
      },
      {
        tag: "Causal participle eidōs (v. 3)",
        detail:
          "εἰδώς (perfect active participle of οἶδα, G1492, 'knowing') introduces Jesus' full awareness of cosmic authority—the direct engine powering humble foot-washing.",
      },
      {
        tag: "Two washing verbs (v. 10)",
        detail:
          "λελουμένος (perfect passive participle of λούω, 'having been completely bathed') contrasts with νίψασθαι (aorist middle infinitive of νίπτω, 'wash feet/extremities'), distinguishing once-for-all cleansing from daily renewal.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Double Meanings in the Upper Room (John 13:1, 10)",
      pairs: [
        {
          leftWord: "εἰς τέλος (time)",
          leftTranslit: "eis telos (v. 1)",
          leftRoots: "εἰς + τέλος",
          leftGloss: "right up to the final breath",
          rightWord: "εἰς τέλος (degree)",
          rightTranslit: "eis telos (v. 1)",
          rightRoots: "εἰς + τέλος",
          rightGloss: "to the utmost extent of love",
          relation: "one prepositional phrase carries both axes",
          dir: "ltr",
        },
        {
          leftWord: "λελουμένος",
          leftTranslit: "leloumenos (v. 10, perf.)",
          leftRoots: "λούω",
          leftGloss: "full body bath (completed)",
          rightWord: "νίψασθαι",
          rightTranslit: "nipsasthai (v. 10, aor.)",
          rightRoots: "νίπτω",
          rightGloss: "rinsing dusty feet (ongoing)",
          relation: "once-saved standing vs. daily fellowship cleansing",
          dir: "ltr",
        },
      ],
      takeaway:
        "John weaves Greek precision into every move of the towel so humility reads like royalty in action.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from John 13:1–10 with its Upper Room theological significance.",
      pairs: [
        { left: "eis telos (v. 1)", right: "Loved both to the finish line and to maximum depth" },
        { left: "eidōs (v. 3)", right: "'Knowing' full authority freed Jesus to serve" },
        { left: "leloumenos (v. 10)", right: "Perfect participle: already completely bathed" },
        { left: "nipsasthai (v. 10)", right: "Washing dusty feet — daily relational cleansing" },
      ],
      explanation:
        "Security in the Father's authority unlocks the basin, turning the lowest slave task into the living definition of divine glory.",
    },
  },

  // 293. JHN 14:1–6
  "sch-jhn-14-monai": {
    focalVerse: { bookCode: "JHN", chapter: 14, verse: 2 },
    discoveryHook:
      "Older English versions translated John 14:2 as many mansions, accidentally picturing isolated estates set miles apart behind separate gates. The Greek noun literally means dwelling rooms and derives from Jesus' favorite verb for abiding. Just as a betrothed Galilean son added a fresh room straight onto his father's courtyard house, Jesus promises a permanent home right beside the Father.",
    grammarPoints: [
      {
        tag: "Noun monai from menō (v. 2)",
        detail:
          "μοναί (plural of μονή, G3438, only John 14:2 and 14:23) stems from μένω ('abide/remain', G3306), naming permanent adjoining living quarters rather than solitary palaces.",
      },
      {
        tag: "Articular triad in v. 6",
        detail:
          "ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή repeats the definite article before every noun—spotlight emphasis marking Jesus as THE way (G3598), THE truth, and THE life.",
      },
      {
        tag: "Betrothal household idiom (v. 2–3)",
        detail:
          "πορεύομαι ἑτοιμάσαι τόπον ὑμῖν ('I go to prepare a place for you') mirrors 1st-century Jewish wedding preparations, ending with reunion: 'that where I am, you may be also.'",
      },
    ],
    cognates: [
      {
        language: "Latin Vulgate",
        term: "mansiones",
        meaning: "Literally 'staying places' (from manere, 'to remain'), which KJV imported as 'mansions' before modern English shifted the word toward luxury estates.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Root Connection: Abiding Rooms in One House (John 14:2, 23)",
      pairs: [
        {
          leftWord: "μοναί",
          leftTranslit: "monai (Jhn 14:2)",
          leftRoots: "μεν-/μον-",
          leftGloss: "adjoining rooms in the Father's house",
          rightWord: "μένω",
          rightTranslit: "menō (Jhn 15:4–5)",
          rightRoots: "μεν-",
          rightGloss: "abide / remain permanently",
          relation: "same root links heaven's home to present union",
          dir: "ltr",
        },
        {
          leftWord: "mansiones (Latin)",
          leftTranslit: "1611 'mansions'",
          leftRoots: "manere ('stay')",
          leftGloss: "staying-places (archaic sense)",
          rightWord: "rooms (Greek)",
          rightTranslit: "Capernaum insula",
          rightRoots: "μονή",
          rightGloss: "shared courtyard family compound",
          relation: "archaeology rescues closeness from isolation",
          dir: "ltr",
        },
      ],
      takeaway:
        "Following the root from Greek to Latin to 1611 English explains how 'many rooms together' turned into 'separate mansions.'",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each term from John 14:1–6 with its historical or linguistic meaning.",
      pairs: [
        { left: "monai (G3438)", right: "Adjoining dwelling rooms in a shared courtyard house" },
        { left: "menō (root)", right: "Verb meaning 'abide / stay permanently' (echoed in v. 23)" },
        { left: "hē hodos (G3598)", right: "'THE way' — spotlighted by the definite article" },
        { left: "mansiones (Latin)", right: "Vulgate word for 'staying places,' later shifted to 'mansions'" },
      ],
      explanation:
        "Understanding monai recovers the warm Galilean family-compound picture: heaven is closeness inside the Father's own house, right where Jesus is.",
    },
  },
};
