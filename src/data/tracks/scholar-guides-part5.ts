import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_5: Record<string, ScholarStudyGuide> = {
  // 181
  "sch-w7-oba-1-day": {
    focalVerse: { bookCode: "OBA", chapter: 1, verse: 15 },
    discoveryHook:
      "Obadiah is the shortest book in the Old Testament, yet it packs sharp covenant courtroom logic into a single breath. Edom cheered as Babylon looted Jerusalem, so the prophet invokes exact measure-for-measure justice that turns cruelty back on the bully's own head. Five verses later, this tiny oracle lands on the same closing anthem as Revelation 11:15: the kingdom belongs to the LORD.",
    grammarPoints: [
      {
        tag: "Measure-for-Measure (v. 15)",
        detail:
          "The pairing kaʾăšer ʿāśîṯā yēʿāśeh lāḵ mirrors an active Qal perfect ('you have done') with a passive Niphal imperfect ('it will be done to you'), enforcing lex talionis symmetrically.",
      },
      {
        tag: "Cognate Noun: gəmûl (H1576)",
        detail:
          "Denotes due repayment or recompense returned upon the agent's head (rāʾšîm / rōʾš); the verb šûḇ ('to return') underscores moral boomerang justice rather than random vengeance.",
      },
      {
        tag: "Eschatological Shift (v. 21)",
        detail:
          "Notice the sudden move from local Edom (v. 15a 'all the nations') to universal kingship (ham-məlûḵāh), turning a regional lament into a cosmic Day-of-the-LORD promise.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "gəmal", meaning: "to repay, deal out recompense" },
      { language: "Akkadian", term: "gamālu", meaning: "to requite, show favor or settle an account" },
    ],
    diagram: {
      kind: "chiasm",
      title: "Mirror Justice in Obadiah 1:15",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "Oba 1:15a",
          text: "For the Day of the LORD is near for **all the nations**.",
        },
        {
          tier: "B",
          indent: 1,
          ref: "Oba 1:15b",
          text: "As **you have done** (ʿāśîṯā — active Qal)...",
        },
        {
          tier: "B′",
          indent: 1,
          ref: "Oba 1:15b",
          text: "...so **it will be done to you** (yēʿāśeh lāḵ — passive Niphal).",
          isPivot: true,
        },
        {
          tier: "A′",
          indent: 0,
          ref: "Oba 1:15c",
          text: "Your **recompense** (gəmûl) will return upon your own head.",
        },
      ],
      takeaway:
        "Switching from active Qal to passive Niphal builds lex talionis right into Hebrew voice morphology—history bends back toward the exact measure Edom dealt out.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew word in Obadiah 1:15 that names Edom's 'recompense' or deserved payback coming back upon its own head.",
      targetStrongs: "H1576",
      explanation:
        "Gəmûl (H1576) means 'recompense' or 'what one's deeds deserve.' Combined with šûḇ ('return'), it frames divine judgment as moral mirroring rather than arbitrary anger.",
    },
  },

  // 182
  "sch-jol-2-shaphak": {
    focalVerse: { bookCode: "JOL", chapter: 2, verse: 28 },
    discoveryHook:
      "Earlier in Israel's story, the Spirit rested selectively on leaders like Moses, judges, and prophets. Joel shatters that bottleneck by announcing a river-wide outpouring across age, gender, and social class. When Peter preaches on Pentecost in Acts 2, he cites this exact promise as the dawn of the new era.",
    grammarPoints: [
      {
        tag: "Lavish Verb: šāpaḵ (H8210)",
        detail:
          "The verb ʾešpōḵ ('I will pour out') normally describes emptying floodwater, wine, or blood from a vessel—never stingy drops—capturing abundant, unrestricted outpouring.",
      },
      {
        tag: "Hitpael Verb: prophesy (H5012)",
        detail:
          "Wə-nibboʾû / way-yiṯnabbəʾû includes both sons (bānîm) and daughters (bānōṯ), directly answering Moses' longing in Numbers 11:29 that all the LORD's people would prophesy.",
      },
      {
        tag: "All Flesh: kol-bāśār (H1320)",
        detail:
          "In Joel 2:28–29, 'all flesh' explicitly bridges elders, youths, and even enslaved menservants and maidservants—erasing every ancient status barrier before God's Spirit.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "šəpaḵ", meaning: "to pour out, shed liquid abundantly" },
      { language: "Akkadian", term: "šapāku", meaning: "to heap up, pour out grain or water" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the verb in Joel 2:28 that means 'to pour out' abundantly rather than trickle a few drops.",
      targetStrongs: "H8210",
      explanation:
        "Šāpaḵ (H8210) depicts emptying a full jar or floodgate—the exact vivid word behind Peter's Pentecost sermon announcing God's Spirit poured onto all flesh.",
    },
  },

  // 183
  "sch-w7-jon-4-question": {
    focalVerse: { bookCode: "JON", chapter: 4, verse: 11 },
    discoveryHook:
      "Most prophets end with a verdict, but Jonah closes on an unanswered question aimed straight at the reader. Furious that Nineveh repented, Jonah even quotes Exodus 34:6 as a complaint against God's mercy. In the final verse, God contrasts Jonah's tears over a one-day weed with His own pity for 120,000 confused people and their cattle.",
    grammarPoints: [
      {
        tag: "Pity Verb: ḥûs (H2347)",
        detail:
          "God echoes Jonah's own verb ('care/pity') from v. 10 to construct a qal wā-ḥōmer (lesser-to-greater) argument: if you pity a fleeting plant, how much more should I pity a living city?",
      },
      {
        tag: "Hapax Plant: qîqāyôn (v. 6)",
        detail:
          "Likely the broad-leaved castor-oil plant (Egyptian kiki), the leafy weed grows swiftly for shade and withers overnight once gnawed by a tiny worm.",
      },
      {
        tag: "Moral Innocence Idiom",
        detail:
          "'Cannot tell right hand from left' highlights vast human ignorance—not mere geography—inviting compassion over vengeance, capped by the wry mention of 'many cattle.'",
      },
    ],
    cognates: [
      { language: "Egyptian", term: "kiki", meaning: "castor-bean plant (probable loan behind qîqāyôn)" },
      { language: "Aramaic", term: "ḥûs", meaning: "to spare, feel pity, have compassion on" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Jonah 4 with its exact narrative role in God's closing rebuke.",
      pairs: [
        { left: "ḥûs (H2347)", right: "Pity/concern used in God's lesser-to-greater question" },
        { left: "qîqāyôn (v. 6)", right: "Fast-growing leafy plant that withered in a day" },
        { left: "ʾāḏām (H120)", right: "Humanity—120,000 Ninevites unaware of right from left" },
        { left: "Exod 34:6 quote", right: "Graciousness Jonah cited as a frustrated complaint" },
      ],
      explanation:
        "By leaving Jonah's reply unwritten, the narrator forces every listener to answer whether their heart aligns with Jonah's weed or God's vast compassion.",
    },
  },

  // 184
  "sch-w7-amo-5-ethan": {
    focalVerse: { bookCode: "AMO", chapter: 5, verse: 24 },
    discoveryHook:
      "Israel's feasts sounded impressive, but Amos announces that God cannot stomach religious music divorced from fair courts. In verse 24, the prophet trades seasonal charity for a surging desert spring that refuses to dry up in August heat. Real covenant righteousness flows steadily like a perennial river, not like a dry creek bed waiting for one flash flood.",
    grammarPoints: [
      {
        tag: "Rare Adjective: ʾêṯān (H386)",
        detail:
          "Usually paired with naḥal ('wadi/stream'), ʾêṯān marks a spring-fed, ever-flowing stream that keeps running even through scorching Judean summers when seasonal wadis crack dry.",
      },
      {
        tag: "Rolling Verb: gālal (H1556)",
        detail:
          "Yiggal ('let it roll on') pictures unstoppable, surging water—like a wave breaking or a heavy stone rolling cleanly past obstructions.",
      },
      {
        tag: "Anti-Sacrifice Aroma (v. 21)",
        detail:
          "Saying 'I will not smell' (lōʾ ʾārîaḥ) intentionally inverts Leviticus 1's 'pleasing aroma' (rêaḥ nîḥōaḥ): oppression turns liturgical incense into stench.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "yt̲n / ʾêṯān", meaning: "ancient, enduring, perennial (of streams and powers)" },
      { language: "Arabic", term: "watīn", meaning: "steady, unceasing artery or flow" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the rare Hebrew word in Amos 5:24 that distinguishes an 'ever-flowing' perennial stream from a dry seasonal wadi.",
      targetStrongs: "H386",
      explanation:
        "ʾÊṯān (H386) means 'enduring, steady, unfailing.' Amos refuses token holiday justice and calls for righteousness that never dries up in hard seasons.",
    },
  },

  // 185
  "sch-w7-amo-9-edom": {
    focalVerse: { bookCode: "AMO", chapter: 9, verse: 12 },
    discoveryHook:
      "Have you ever noticed that Acts 15:17 quotes Amos 9:12 as saying 'the rest of mankind' instead of 'the remnant of Edom'? That shift is not a typo—it shows how unpointed Hebrew consonants can be read in two closely related ways. Even better, both readings already end with 'all the nations that bear My name.'",
    grammarPoints: [
      {
        tag: "Consonantal Twin: אדם",
        detail:
          "Before Masoretic vowels (~AD 900), 'Edom' (ʾĕḏôm) and 'mankind/Adam' (ʾāḏām) shared the exact three letters ʾ-d-m, enabling the Septuagint's universal rendering.",
      },
      {
        tag: "Verb Shift: ירש vs. דרש",
        detail:
          "MT reads yîršû ('they may possess'), while LXX reflects yidrəšû ('they may seek')—a tiny single-letter difference between yōḏ/rēš and dāleṯ/rēš in early scripts.",
      },
      {
        tag: "Shared Gentile Horizon",
        detail:
          "The second clause explicitly names kol-hag-gôyim ('all the nations') called by Yahweh's name (šēm), confirming global inclusion under either vocalization.",
      },
    ],
    witnessCard: {
      verseRef: "Amos 9:12 / Acts 15:17",
      cruxTitle: "MT 'Possess Edom' vs. LXX 'Mankind Will Seek'",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "יִירְשׁוּ אֶת־שְׁאֵרִית אֱדוֹם",
          dir: "rtl",
          translation: "that they may possess the remnant of Edom",
          note: "Vocalizes unpointed אדם as ʾĕḏôm (Edom) and reads root y-r-š ('possess'), echoing Obadiah's regional promise.",
        },
        {
          witness: "Septuagint (LXX, ~200 BC)",
          reading: "ἐκζητήσωσιν οἱ κατάλοιποι τῶν ἀνθρώπων",
          dir: "ltr",
          translation: "so that the remnant of mankind may seek",
          note: "Vocalizes אדם as ʾāḏām ('mankind') and reflects d-r-š ('seek'), likely echoing a Hebrew Vorlage or interpretive reading.",
        },
        {
          witness: "Acts 15:17 (James)",
          reading: "ὅπως ἂν ἐκζητήσωσιν οἱ κατάλοιποι τῶν ἀνθρώπων",
          dir: "ltr",
          translation: "so that the rest of mankind may seek the Lord",
          note: "Follows the Greek LXX tradition at the Jerusalem Council to confirm Gentiles enter God's family as Gentiles.",
        },
      ],
      verdict:
        "Whether reading Edom specifically or mankind broadly, verse 12b already declares 'all the nations that bear My name.' The unpointed Hebrew consonants clarify why pre-Christian Greek Jews and James naturally heard universal Gentile inclusion.",
    },
    diagram: {
      kind: "wordplay",
      title: "Unpointed Hebrew Consonants in Amos 9:12",
      pairs: [
        {
          leftWord: "אֱדוֹם",
          leftTranslit: "ʾĕḏôm",
          leftRoots: "א־ד־ם",
          leftGloss: "Edom (MT reading)",
          rightWord: "אָדָם",
          rightTranslit: "ʾāḏām",
          rightRoots: "א־ד־ם",
          rightGloss: "Mankind / Adam (LXX)",
          relation: "Identical consonants",
          dir: "rtl",
        },
        {
          leftWord: "יִירְשׁוּ",
          leftTranslit: "yîršû",
          leftRoots: "י־ר־ש",
          leftGloss: "they may possess (MT)",
          rightWord: "יִדְרְשׁוּ",
          rightTranslit: "yidrəšû",
          rightRoots: "ד־ר־ש",
          rightGloss: "they may seek (LXX)",
          relation: "1-letter shift (ד / י)",
          dir: "rtl",
        },
      ],
      takeaway:
        "Inspecting unpointed Hebrew solves the famous Acts 15 citation honestly—no distortion needed, just ancient Semitic orthography bridging David's fallen hut to all nations.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each textual witness or Hebrew form in Amos 9:12 to its exact meaning.",
      pairs: [
        { left: "אֱדוֹם (MT vocalization)", right: "Edom, historic neighbor south of Judah" },
        { left: "אָדָם (LXX reading)", right: "Mankind / humanity broadly" },
        { left: "kol-hag-gôyim (H1471)", right: "All the nations bearing God's name" },
        { left: "sukkāh (v. 11)", right: "David's humble fallen tent/booth" },
      ],
      explanation:
        "Understanding both vocalizations and the shared phrase 'all the nations' shows how cleanly James's Jerusalem Council argument stands on Amos's own promise.",
    },
  },

  // 186
  "sch-hos-2-aras": {
    focalVerse: { bookCode: "HOS", chapter: 2, verse: 19 },
    discoveryHook:
      "After devastating betrayal, God does not file divorce papers—He speaks tenderly to His wounded bride in the wilderness. Hosea repeats the betrothal verb ʾāraś three straight times in verses 19–20, sealing a permanent wedding vow. Instead of silver coins, God pays the bride-price out of His own covenant character.",
    grammarPoints: [
      {
        tag: "Triple Betrothal: ʾāraś (H781)",
        detail:
          "Repeating ʾēraśtîḵ ('I will betroth you') three times builds legal and liturgical finality, ending with ləʿôlām ('forever')—no exit clause hidden in the fine print.",
      },
      {
        tag: "Name Swap (v. 16)",
        detail:
          "Israel will stop calling God baʿălî ('my Master / Baal') and call Him ʾîšî ('my Husband'), replacing pagan fear and ownership with personal covenant intimacy.",
      },
      {
        tag: "Character Bride-Price",
        detail:
          "The preposition bə- introduces five dowry gifts: ṣeḏeq (righteousness), mišpāṭ (justice), ḥeseḏ (loyal love), raḥămîm (compassion), and ʾĕmûnāh (faithfulness).",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "erēšu", meaning: "to ask for in marriage, request formally" },
      { language: "Aramaic", term: "ʾāras", meaning: "to betroth, pledge in marriage" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Title Swap in Hosea 2:16",
      pairs: [
        {
          leftWord: "בַּעְלִי",
          leftTranslit: "baʿălî",
          leftRoots: "ב־ע־ל",
          leftGloss: "My Master / My Baal (H1180)",
          rightWord: "אִישִׁי",
          rightTranslit: "ʾîšî",
          rightRoots: "א־י־ש",
          rightGloss: "My Husband / My Man (H376)",
          relation: "Replaces fear with love",
          dir: "rtl",
        },
      ],
      takeaway:
        "Both Hebrew terms could mean 'husband,' but baʿal collided with Canaanite storm-god worship; swapping to ʾîšî purifies Israel's devotion into tender marriage.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew betrothal verb in Hosea 2:19 that God repeats three times across verses 19–20 to seal His permanent vow.",
      targetStrongs: "H781",
      explanation:
        "ʾĀraś (H781) is the formal legal verb 'to betroth.' God re-proposes to an unfaithful people with zero silver—paying the dowry in His own steadfast attributes.",
    },
  },

  // 187
  "sch-w7-hos-2-aras": {
    focalVerse: { bookCode: "HOS", chapter: 2, verse: 19 },
    discoveryHook:
      "In ancient Israel, a groom paid a mōhar—a formal bride-price—at betrothal. Here God pledges a breathtaking five-fold dowry funded entirely by His own faithfulness. Observant Jews still recite Hosea 2:19–20 each weekday morning while wrapping leather straps around the ring finger.",
    grammarPoints: [
      {
        tag: "Betrothal Preposition bə-",
        detail:
          "The bə- in bə-ṣeḏeq, û-bə-mišpāṭ, bə-ḥeseḏ, and û-bə-raḥămîm functions as beth pretii ('at the price of'), naming what God invests to secure His bride.",
      },
      {
        tag: "Womb-Mercy: raḥămîm (H7356)",
        detail:
          "Plural form tied to reḥem ('womb'), depicting fierce, protective tenderness that refuses to abandon a fragile child or spouse.",
      },
      {
        tag: "Goal of Betrothal (v. 20)",
        detail:
          "The triple vow culminates in wə-yāḏaʿat ʾeṯ-YHWH ('and you will know the LORD')—intimate covenant loyalty rather than cold trivia.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "rḥm", meaning: "compassion, maiden tenderness (root of raḥămîm)" },
      { language: "Akkadian", term: "rēmu", meaning: "womb, mercy, sympathetic pity" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each bridal dowry gift from Hosea 2:19–20 with its core Hebrew nuance.",
      pairs: [
        { left: "ṣeḏeq (H6664)", right: "Righteousness—right covenant standing" },
        { left: "mišpāṭ (H4941)", right: "Justice—fair restorative order" },
        { left: "ḥeseḏ (H2617)", right: "Steadfast loyal covenant love" },
        { left: "raḥămîm (H7356)", right: "Deep womb-like compassion (plural)" },
      ],
      explanation:
        "Together with ʾĕmûnāh ('faithfulness') in v. 20, these five gifts form an unbreakable wedding ring of divine character.",
    },
  },

  // 188
  "sch-w7-hos-6-chesed": {
    focalVerse: { bookCode: "HOS", chapter: 6, verse: 6 },
    discoveryHook:
      "Jesus quoted this single Hebrew sentence twice in Matthew's Gospel to defend eating with sinners and showing mercy on the Sabbath. Rather than banning temple sacrifices overnight, Hosea uses classic Semitic priority contrast: mercy far outranks bare ritual. You cannot truly know God while treating neighbors coldly.",
    grammarPoints: [
      {
        tag: "Dialectical Negation",
        detail:
          "Hebrew 'X and not Y' (ḥeseḏ… wə-lōʾ-zāḇaḥ) often states sharp priority ('X far rather than Y'), echoed by the parallel comparative min- in 'rather than burnt offerings.'",
      },
      {
        tag: "Delight Verb: ḥāp̄ēṣ (H2654)",
        detail:
          "Stronger than neutral tolerance, ḥāpaṣtî signals genuine pleasure and delight—compassion makes God smile wider than rising altar smoke.",
      },
      {
        tag: "Poetic Parallelism",
        detail:
          "Ḥeseḏ (covenant love) stands in exact parallel with daʿaṯ ʾĕlōhîm ('knowledge of God'), proving theology and neighbor-love cannot be separated.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ḥəpaṣ", meaning: "to desire, take pleasure in" },
      { language: "Arabic", term: "ḥafaẓa", meaning: "to guard, hold dear, care for" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the verb in Hosea 6:6 that means God truly 'desires' or 'delights in' mercy more than mere ritual.",
      targetStrongs: "H2654",
      explanation:
        "Ḥāp̄ēṣ (H2654) captures heartfelt delight. Jesus invokes this exact verse in Matthew 9:13 and 12:7 as His hermeneutical compass for Torah.",
    },
  },

  // 189
  "sch-w6-hos-11-racham": {
    focalVerse: { bookCode: "HOS", chapter: 11, verse: 8 },
    discoveryHook:
      "Hosea 11 contains one of the rawest portraits of divine emotion in all of Scripture. Though Ephraim deserves judgment like Sodom's twin cities Admah and Zeboiim, God's own heart flips upside down inside Him. Paradoxically, God refuses to destroy Israel precisely because He is the Holy One—not a petty human seeking revenge.",
    grammarPoints: [
      {
        tag: "Overturned Heart: hāp̄aḵ (H2015)",
        detail:
          "Nehpaḵ ('is turned/overturned') is the exact verb Genesis uses for overthrowing Sodom; here God's own heart overturns to save rather than erase.",
      },
      {
        tag: "Fever-Hot Mercy: kāmar (H3648)",
        detail:
          "The rare Niphal verb niḵmərû (4× in OT) means 'grew hot, stirred deeply,' the same bodily pang Joseph felt weeping over Benjamin in Genesis 43:30.",
      },
      {
        tag: "Holiness Redefined (v. 9)",
        detail:
          "Being qāḏôš ('holy') among them is what restrains divine fury—transcendence means God refuses to mirror human grudges.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "kəmar", meaning: "to grow warm, be deeply moved with compassion" },
      { language: "Syriac", term: "kmīr", meaning: "somber, stirred inwardly with longing" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each vivid Hebrew expression in Hosea 11 with its emotional image.",
      pairs: [
        { left: "lēḇ (H3820) + hāp̄aḵ", right: "God's heart overturned within Him like Sodom reversed" },
        { left: "niḥumîm (H5150)", right: "Compassions / tender consolations rising together" },
        { left: "niḵmərû (H3648)", right: "Stirred fever-hot (rare verb shared with Gen 43:30)" },
        { left: "tirgaltî (v. 3)", right: "Foot-taught toddler Ephraim to take baby steps" },
      ],
      explanation:
        "From toddler-steps in v. 3 to an overturned heart in v. 8, Hosea reveals a God whose holiness protects mercy instead of canceling it.",
    },
  },

  // 190
  "sch-w7-isa-1-yakach": {
    focalVerse: { bookCode: "ISA", chapter: 1, verse: 18 },
    discoveryHook:
      "Isaiah 1:18 is not casual fireside advice—it is a formal courtroom summons. Yet just when the defendant stands speechless before the Judge, God reverses the verdict with an impossible piece of ancient chemistry. Double-dyed scarlet stains that never wash out of wool are bleached as white as fresh snow.",
    grammarPoints: [
      {
        tag: "Courtroom Verb: yāḵaḥ (H3198)",
        detail:
          "Wə-niwwāḵəḥāh (Niphal cohortative) belongs to legal dispute and litigation ('step into court and settle this argument'), not mild debate.",
      },
      {
        tag: "Crimson Dye: tôlaʿaṯ (H8438)",
        detail:
          "Derived from crushed kermes scale insects that dyed wool permanently crimson; strikingly, Psalm 22:6 applies the same noun tôlaʿaṯ to the suffering Messiah.",
      },
      {
        tag: "Whitening Contrast",
        detail:
          "Double-dipped šānî ('scarlet') and tôlāʿ ('crimson') are contrasted with šeleḡ ('snow') and ṣemer ('clean undyed wool'), signaling total forensic cleansing.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "tultu", meaning: "worm, crimson-dye insect" },
      { language: "Aramaic", term: "ʾōḵaḥ", meaning: "to reprove, argue a legal case (Haphel)" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew courtroom or textile term in Isaiah 1:18 to its exact meaning.",
      pairs: [
        { left: "yāḵaḥ (H3198)", right: "Legal verb: settle a case in court" },
        { left: "šānî (H8144)", right: "Bright scarlet double-dipped dye" },
        { left: "tôlaʿaṯ (H8438)", right: "Crimson insect dye (echoed in Ps 22:6)" },
        { left: "kaš-šāleḡ (H7950)", right: "As white as snow—impossible laundering" },
      ],
      explanation:
        "The Judge who holds every piece of evidence against Israel freely supplies the cleansing no earthly detergent could achieve.",
    },
  },

  // 191
  "sch-isa-6-holy": {
    focalVerse: { bookCode: "ISA", chapter: 6, verse: 3 },
    discoveryHook:
      "Biblical Hebrew has no '-est' ending to form superlatives like 'holiest.' Poets repeat an adjective twice for emphasis, and only once in the entire Old Testament do they repeat a divine attribute three times in a row. In the temple throne room, the seraphim sing 'Holy, holy, holy,' and John 12:41 says Isaiah beheld the glory of Jesus.",
    grammarPoints: [
      {
        tag: "Triple Superlative: qāḏôš × 3",
        detail:
          "Scripture never cries 'love, love, love' or 'just, just, just'—uniquely holiness receives triple repetition (the Trisagion), signaling absolute transcendence and moral purity.",
      },
      {
        tag: "Kāḇôḏ = Weighty Glory (H3519)",
        detail:
          "Derived from 'heavy/weighty,' God's kāḇôḏ is not confined to the temple building; the whole earth (kol-hāʾāreṣ) is declared its fullness.",
      },
      {
        tag: "Altar Atonement (v. 7)",
        detail:
          "The burning coal touches Isaiah's unclean lips using the passive of kāp̄ar (H3722, 'be atoned for'), turning terrifying vision into forgiven mission.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "qadāšu", meaning: "to be pure, consecrated, set apart" },
      { language: "Ugaritic", term: "qdš", meaning: "holy, sanctuary, sacredness" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew adjective in Isaiah 6:3 that receives the Bible's only triple-superlative repetition.",
      targetStrongs: "H6918",
      explanation:
        "Qāḏôš (H6918) means 'holy, set apart.' Repeating it three times builds Hebrew's highest possible degree—later echoed day and night in Revelation 4:8.",
    },
  },

  // 192
  "sch-isa-7-almah": {
    focalVerse: { bookCode: "ISA", chapter: 7, verse: 14 },
    discoveryHook:
      "Few Hebrew words spark more debate than ʿalmāh in Isaiah 7:14. Critics often claim Isaiah would have written bəṯûlāh if he meant a virgin, yet Old Testament usage tells a far richer story. Every clear OT case of ʿalmāh depicts an unmarried young woman, and Jewish translators in Egypt rendered it 'virgin' two centuries before Christ.",
    grammarPoints: [
      {
        tag: "Lexical Precision: ʿalmāh (H5959)",
        detail:
          "Occurs 7× in the OT (e.g., Gen 24:43 Rebekah; Exod 2:8 Miriam) and never once clearly describes a married woman—always a young maiden of marriageable age.",
      },
      {
        tag: "Why Not bəṯûlāh (H1330)?",
        detail:
          "Surprisingly, Joel 1:8 applies bəṯûlāh to a woman mourning the husband of her youth, showing it alone does not guarantee 'never married' without context.",
      },
      {
        tag: "Definite Article: hā-ʿalmāh",
        detail:
          "The article points to 'the' specific maiden bearing the covenant sign (ʾôṯ) addressed to the whole plural House of David (v. 13), culminating in Immanuel ('God with us').",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "ġlmt", meaning: "young maiden, unmarried girl (cognate of ʿalmāh)" },
      { language: "Aramaic", term: "ʿūlēmtāʾ", meaning: "young woman, maiden" },
    ],
    witnessCard: {
      verseRef: "Isaiah 7:14",
      cruxTitle: "Hebrew ʿalmāh vs. Greek parthenos & Later Revisions",
      columns: [
        {
          witness: "MT & 1QIsaᵃ",
          reading: "הִנֵּה הָעַלְמָה הָרָה",
          dir: "rtl",
          translation: "Behold, the young woman/maiden (ʿalmāh) will conceive",
          note: "Dead Sea Scroll 1QIsaᵃ matches MT's definite hā-ʿalmāh word-for-word over a century before Jesus.",
        },
        {
          witness: "Septuagint (LXX, ~200 BC)",
          reading: "ἰδοὺ ἡ παρθένος ἐν γαστρὶ ἕξει",
          dir: "ltr",
          translation: "Behold, the virgin (parthenos) will conceive",
          note: "Pre-Christian Alexandrian Jewish translators chose parthenos ('virgin')—proving Matthew did not invent the reading.",
        },
        {
          witness: "Aquila / Theodotion (2nd c. AD)",
          reading: "ἡ νεᾶνις",
          dir: "ltr",
          translation: "the young woman (neanis)",
          note: "Later 2nd-century Jewish Greek revisions shifted to the broader neanis after Christians appealed to Isa 7:14.",
        },
      ],
      verdict:
        "Both Hebrew lexical distribution (ʿalmāh never attested of a married woman) and the pre-Christian LXX choice of parthenos show Matthew 1:23 stood squarely inside an established Jewish interpretive stream.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Isaiah 7:14 that pre-Christian LXX translators rendered as Greek parthenos ('virgin').",
      targetStrongs: "H5959",
      explanation:
        "Hā-ʿalmāh (H5959) marks an unmarried young woman of marriageable age—rendered parthenos by Jewish LXX translators ~200 years before Matthew wrote.",
    },
  },

  // 193
  "sch-w7-isa-7-almah": {
    focalVerse: { bookCode: "ISA", chapter: 7, verse: 14 },
    discoveryHook:
      "Honest scholarship tests claims directly against primary texts rather than internet slogans. The Great Isaiah Scroll from Qumran preserves the exact consonantal text hā-ʿalmāh, and the Septuagint translated it parthenos centuries before Jesus was born in Bethlehem. Paired with the title Immanuel, Isaiah's sign bridges King Ahaz's crisis straight to the incarnation.",
    grammarPoints: [
      {
        tag: "Dual Horizon Prophecy",
        detail:
          "Verses 15–16 give Ahaz a near-term clock (before a child knows right from wrong, Aram and Israel fall), while the towering sign to 'the house of David' points onward to Christ.",
      },
      {
        tag: "Plural Addressee (lāḵem)",
        detail:
          "Though Ahaz speaks alone in v. 12, God shifts to plural 'you all' in vv. 13–14, stretching the sign across David's entire dynasty.",
      },
      {
        tag: "Immanuel Theology",
        detail:
          "ʿImmānû ʾĒl ('God with us') turns the ordinary Hebrew hope of divine accompaniment into an extraordinary name applied to a newborn royal son.",
      },
    ],
    witnessCard: {
      verseRef: "Isaiah 7:14",
      cruxTitle: "Comparing 1QIsaᵃ, MT, LXX & Matthew 1:23",
      columns: [
        {
          witness: "1QIsaᵃ (~125 BC)",
          reading: "העלמה",
          dir: "rtl",
          translation: "the maiden (ʿalmāh)",
          note: "Preserves exact consonants matching MT; slightly varies only the later verb spelling for 'she will call.'",
        },
        {
          witness: "LXX Isaiah (~200 BC)",
          reading: "ἡ παρθένος",
          dir: "ltr",
          translation: "the virgin (parthenos)",
          note: "Uses specific Greek 'virgin' long before the New Testament existed, reflecting early Jewish messianic expectation.",
        },
        {
          witness: "Matthew 1:23",
          reading: "ἡ παρθένος ἐν γαστρὶ ἕξει",
          dir: "ltr",
          translation: "The virgin will conceive... Immanuel",
          note: "Quotes LXX virtually verbatim and explicitly glosses Immanuel as 'God with us.'",
        },
      ],
      verdict:
        "Far from inventing a mistranslation, Matthew followed the standard Greek Jewish Bible of his own century—grounded in a Hebrew noun that consistently signified an unmarried maiden.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or lexical term in the Isaiah 7:14 debate with its accurate description.",
      pairs: [
        { left: "ʿalmāh (H5959)", right: "Unmarried maiden of marriageable age (7× OT)" },
        { left: "bəṯûlāh (H1330)", right: "Used even of a young widow in Joel 1:8" },
        { left: "parthenos (LXX)", right: "Greek 'virgin' chosen ~200 years before Jesus" },
        { left: "Immanuel (H6005)", right: "'God with us'—sign promised to David's house" },
      ],
      explanation:
        "Weighing MT, 1QIsaᵃ, LXX, and OT lexical usage together keeps apologetics truthful and deeply anchored in the original languages.",
    },
  },

  // 194
  "sch-isa-9-gibbor": {
    focalVerse: { bookCode: "ISA", chapter: 9, verse: 6 },
    discoveryHook:
      "Could 'Mighty God' in Isaiah 9:6 just be an exaggerated title for a brave human king? Flip one chapter forward to Isaiah 10:21 and the question answers itself instantly. Isaiah uses the exact identical two-word Hebrew phrase ʾĒl Gibbôr unambiguously for Almighty Yahweh Himself.",
    grammarPoints: [
      {
        tag: "Intrabook Proof: ʾĒl Gibbôr",
        detail:
          "Compare Isaiah 9:6 with Isaiah 10:21 ('a remnant will return to the Mighty God'): Isaiah reserves this exact pair exclusively for true deity.",
      },
      {
        tag: "Born vs. Given Verbs",
        detail:
          "Yullaḏ-lānû ('a child is born to us') points to human entry, while nittan-lānû ('a son is given to us') hints at pre-existent gift—both bestowed 'to us.'",
      },
      {
        tag: "Endless Reign (v. 7)",
        detail:
          "The pairing of mišpāṭ (justice) and ṣəḏāqāh (righteousness) supports a peace (šālôm) whose expansion literally has 'no end' (ʾên qēṣ).",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "ilu", meaning: "god, deity (cognate of ʾĒl)" },
      { language: "Aramaic", term: "gabbār", meaning: "mighty warrior, hero (cognate of gibbôr)" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew adjective in Isaiah 9:6 meaning 'Mighty'—the exact word paired with ʾĒl again for Yahweh Himself in Isaiah 10:21.",
      targetStrongs: "H1368",
      explanation:
        "Gibbôr (H1368) with ʾĒl forms 'Mighty God'—a title Isaiah applies unambiguously to Yahweh in the very next chapter (10:21).",
    },
  },

  // 195
  "sch-w6-isa-11-netser": {
    focalVerse: { bookCode: "ISA", chapter: 11, verse: 2 },
    discoveryHook:
      "Matthew 2:23 puzzles readers because the name 'Nazareth' never appears anywhere in the Old Testament. The key lies in three Hebrew consonants: Isaiah 11:1 calls David's humble descendant a nēṣer ('shoot/branch'), sharing the exact root letters n-ṣ-r with Nazareth. Verse 2 then crowns this lowly sprout with a symmetrical seven-fold fullness of the Spirit.",
    grammarPoints: [
      {
        tag: "Seven-Fold Spirit Structure",
        detail:
          "Notice the 1 + 3-pair symmetry: Spirit of the LORD, plus wisdom/understanding, counsel/strength, and knowledge/fear of the LORD—total perfection echoed in Revelation 1:4.",
      },
      {
        tag: "Root Link: n-ṣ-r",
        detail:
          "Nēṣer (H5342, 'sprout') shares its triconsonantal root with Nāṣəraṯ (Nazareth), explaining Matthew's plural reference to 'the prophets' speaking of a humble shoot.",
      },
      {
        tag: "Unbribable Judgment (vv. 3–4)",
        detail:
          "Unlike earthly courts swayed by optics and rumors, the Branch refuses to judge merely by eyes or ears, defending the lowly (ʿānāw) with equity.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Root Connection Behind Matthew 2:23",
      pairs: [
        {
          leftWord: "נֵצֶר",
          leftTranslit: "nēṣer",
          leftRoots: "נ־צ־ר",
          leftGloss: "Sprout / Branch (Isa 11:1)",
          rightWord: "נָצְרַת",
          rightTranslit: "Nāṣəraṯ",
          rightRoots: "נ־צ־ר",
          rightGloss: "Nazareth — tiny hamlet",
          relation: "Shared n-ṣ-r root",
          dir: "rtl",
        },
      ],
      takeaway:
        "Growing up in obscure Nazareth literally embodied Isaiah's image of an unassuming sprout rising from Jesse's felled stump.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Spirit endowment pair in Isaiah 11:2 with its Hebrew keyword.",
      pairs: [
        { left: "rûaḥ YHWH (H7307)", right: "Centerpiece Spirit resting upon the Branch" },
        { left: "ḥoḵmāh & bînāh", right: "Wisdom and discerning understanding" },
        { left: "ʿēṣāh & gəḇûrāh", right: "Strategic counsel and heroic strength" },
        { left: "daʿaṯ & yirʾāh", right: "Personal knowledge and reverent awe of YHWH" },
      ],
      explanation:
        "This 1 + 6 pattern yields seven descriptors of the Spirit—the biblical number of completeness—resting permanently on the coming King.",
    },
  },

  // 196
  "sch-w7-isa-25-bala": {
    focalVerse: { bookCode: "ISA", chapter: 25, verse: 8 },
    discoveryHook:
      "In Canaanite myths discovered at Ugarit, the god Death (Mot) bragged that his jaws stretched from earth to sky to swallow humanity whole. Isaiah 25:8 turns that ancient nightmare completely upside down: on Zion's banquet mountain, Yahweh Himself swallows Death forever. Both Paul in 1 Corinthians 15 and John in Revelation 21 crown their Easter hope with this exact promise.",
    grammarPoints: [
      {
        tag: "Reversal Verb: bālaʿ (H1104)",
        detail:
          "Billaʿ (Piel perfect, 'he has swallowed up') directly reverses Death's appetite; Death once devoured nations, and now God devours Death lāneṣaḥ ('forever').",
      },
      {
        tag: "Tender Verb: māḥāh (H4229)",
        detail:
          "Literally 'to wipe clean / blot off,' God personally bends down to dry tears (dimʿāh) off every face—not leaving comfort to a distant committee.",
      },
      {
        tag: "Banquet for All Peoples (v. 6)",
        detail:
          "Aged, crystal-clear wine (šəmārîm məzuqqāqîm) is served not to one elite clan, but to kol-hāʿammîm ('all peoples') and all nations.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "mt / blʿ", meaning: "Mot (Death) whose gullet swallows the living" },
      { language: "Arabic", term: "balaʿa", meaning: "to swallow down completely" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Isaiah 25:8 that turns Canaanite Death's boast inside out—God will 'swallow up' death forever.",
      targetStrongs: "H1104",
      explanation:
        "Bālaʿ (H1104) means 'to swallow.' Reversing Ugaritic Mot's gaping jaws, Isaiah paints death itself devoured at God's global feast.",
    },
  },

  // 197
  "sch-isa-40-nacham": {
    focalVerse: { bookCode: "ISA", chapter: 40, verse: 1 },
    discoveryHook:
      "Isaiah 40 throws open the Book of Comfort with a sudden, electric shift from judgment to tender restoration. God issues a doubled plural imperative—'Comfort, comfort!'—addressing wounded exiles directly as 'My people.' Empires fade like wildflowers, yet this comforting word of God stands firm forever.",
    grammarPoints: [
      {
        tag: "Doubled Piel Imperative",
        detail:
          "Naḥămû, naḥămû (Piel of nāḥam, H5162) intensifies urgent, compassionate ministry—not passive sighing, but active consolation poured over hurting hearts.",
      },
      {
        tag: "Possessive Covenant Claim",
        detail:
          "After years of estrangement, God restores both halves of the covenant formula in one breath: ʿammî ('My people') and ʾĕlōhêḵem ('your God').",
      },
      {
        tag: "Eternal Word (v. 8)",
        detail:
          "Hebrew contrasts fading desert bloom (ḥāṣîr / ṣîṣ) with dāḇār ('word') standing ləʿôlām ('forever')—quoted verbatim in 1 Peter 1:24–25.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "nəḥēm", meaning: "to comfort, console (Pael stem)" },
      { language: "Arabic", term: "naḥama", meaning: "to sigh deeply, show intense feeling" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew term from Isaiah 40:1–8 to its theological role.",
      pairs: [
        { left: "naḥămû (H5162)", right: "Doubled Piel command to bring active comfort" },
        { left: "ʿam (H5971)", right: "'My people'—restored covenant bond after exile" },
        { left: "dāḇār (H1697)", right: "God's spoken promise that never wilts" },
        { left: "ʿôlām (H5769)", right: "'Forever'—endurance outlasting empires (1 Pet 1:25)" },
      ],
      explanation:
        "Isaiah 40 launches the second half of the book by grounding consolation not in fragile politics, but in God's indestructible word.",
    },
  },

  // 198
  "sch-w7-isa-40-comfort": {
    focalVerse: { bookCode: "ISA", chapter: 40, verse: 11 },
    discoveryHook:
      "Isaiah 40:10 pictures God arriving as a conquering Warrior with a mighty arm—and then verse 11 flips seamlessly to a gentle Shepherd cradling tiny lambs. Rather than driving the flock forward at a brutal pace, the Sovereign slows down for exhausted mothers nursing their young. Power and tenderness meet perfectly in one pair of arms.",
    grammarPoints: [
      {
        tag: "Gentle Leading: nāhal (H5095)",
        detail:
          "The Piel imperfect yənahēl ('gently leads') echoes Jacob slowing his caravan for young children and flocks in Genesis 33:14—compassionate pacing, never rushing.",
      },
      {
        tag: "Rare Noun: ṭəlāʾîm (H2922)",
        detail:
          "This BSB hapax for 'lambs' pictures newborn, fragile animals gathered right against the shepherd's chest (ḥêq, 'bosom/heart').",
      },
      {
        tag: "Tender Idiom (v. 2)",
        detail:
          "Earlier in the unit, dabbərû ʿal-lēḇ ('speak to the heart') uses the exact intimate idiom of courtship from Hosea 2:14.",
      },
    ],
    cognates: [
      { language: "Arabic", term: "nahila", meaning: "to drink gently at a watering place, lead to rest" },
      { language: "Aramaic", term: "ṭalyāʾ", meaning: "lamb, young child" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Isaiah 40:11 that shows the Shepherd 'gently leads' nursing mothers at their own pace.",
      targetStrongs: "H5095",
      explanation:
        "Nāhal (H5095) evokes patient, unhurried care—the Warrior of v. 10 deliberately slows His stride for the most vulnerable members of His flock.",
    },
  },

  // 199
  "sch-w7-isa-40-qawah": {
    focalVerse: { bookCode: "ISA", chapter: 40, verse: 28 },
    discoveryHook:
      "Tired exiles suspected God had grown exhausted or stopped noticing their pain. Isaiah replies with a cosmic reminder: the Creator never runs out of stamina, and His understanding cannot be plumbed. Those who braid their weakness into Him exchange empty batteries for steady, Tuesday-afternoon endurance.",
    grammarPoints: [
      {
        tag: "Creation Verb: bārāʾ (H1254)",
        detail:
          "Used exclusively with God as subject in the OT, bārāʾ ties exile comfort directly back to Genesis 1's sovereign cosmic creation.",
      },
      {
        tag: "Unfathomable Mind: ʾên ḥēqer",
        detail:
          "Literally 'no searching out'—no human measuring line reaches the bottom of God's wisdom (təḇûnāh) even when events look tangled.",
      },
      {
        tag: "Root Metaphor: qāwāh (v. 31)",
        detail:
          "Waiting/hoping (qāwāh) links with qāw ('cord/line')—twining fragile threads into rope—followed by yăḥălîp̄û ('exchange') strength, moving from soaring to running to steady walking.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "bərāʾ", meaning: "to create (divine creative act)" },
      { language: "Akkadian", term: "qû", meaning: "cord, flax thread, braided line" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each anchor word in Isaiah 40:28–31 with its key Hebrew insight.",
      pairs: [
        { left: "bārāʾ (H1254)", right: "Creator verb reserved exclusively for God" },
        { left: "ʿôlām (H5769)", right: "Everlasting—immune to fatigue or decline" },
        { left: "ʾên ḥēqer (H2714)", right: "Beyond searching out or measuring" },
        { left: "qāwāh (v. 31)", right: "Twining weak threads into strong hope" },
      ],
      explanation:
        "Isaiah anchors exhausted people not in self-motivation, but in the tireless Creator whose strength they exchange for their own.",
    },
  },

  // 200
  "sch-w6-isa-42-mishpat": {
    focalVerse: { bookCode: "ISA", chapter: 42, verse: 6 },
    discoveryHook:
      "The First Servant Song rings with the word mišpāṭ ('justice') three times in four short verses—yet its jaw-dropper arrives in verse 6. God does not merely hand the Servant a written scroll about a treaty. He appoints the Servant Himself to be a living 'covenant for the people' and a 'light to the nations.'",
    grammarPoints: [
      {
        tag: "Embodied Covenant: bərîṯ ʿām",
        detail:
          "Literally 'a covenant of people' (H1285 + H5971), placing the Servant Himself as the living embodiment and mediator of God's promise alongside ʾôr gôyim ('light to nations').",
      },
      {
        tag: "Verb Echo (vv. 3 ↔ 4)",
        detail:
          "The Servant neither breaks bruised reeds nor snuffs dim wicks (v. 3), and he himself will not grow dim (yikheh) or be crushed (yārûṣ) until justice prevails (v. 4).",
      },
      {
        tag: "Monotheistic Guardrail (v. 8)",
        detail:
          "God refuses to share His kāḇôḏ ('glory') with idols, sharpening how astonishing it is when the NT applies Yahweh-glory language directly to Jesus.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Gentle Strength Echo in Isaiah 42:3–4",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "Isa 42:3a",
          text: "A **bruised reed** (rāṣûṣ) He will not break;",
        },
        {
          tier: "B",
          indent: 1,
          ref: "Isa 42:3b",
          text: "a **smoldering wick** (kēhāh) He will not extinguish.",
        },
        {
          tier: "B′",
          indent: 1,
          ref: "Isa 42:4a",
          text: "He will not **grow dim** (yikheh)...",
          isPivot: true,
        },
        {
          tier: "A′",
          indent: 0,
          ref: "Isa 42:4a",
          text: "...or be **crushed** (yārûṣ) till He sets justice on earth.",
        },
      ],
      takeaway:
        "Reusing the exact same two Hebrew roots (r-ṣ-ṣ and k-h-h) binds the Servant's own endurance to the fragile, hurting people He rescues.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Isaiah 42:6 showing that the Servant Himself IS appointed as a living 'covenant' for the people.",
      targetStrongs: "H1285",
      explanation:
        "Bərîṯ (H1285) means 'covenant.' Rather than merely writing terms on tablets, God gives a Person to embody treaty peace and dawn for the nations.",
    },
  },

  // 201
  "sch-w7-isa-43-gaal": {
    focalVerse: { bookCode: "ISA", chapter: 43, verse: 1 },
    discoveryHook:
      "Immediately after chapter 42's hard rebuke, Isaiah 43 swings open with 'But now!'—piling three rock-solid identity claims into a single verse. God created Israel, formed Israel like a potter, and redeemed Israel as Kinsman-Redeemer. Then verse 2 speaks honestly: 'When'—not 'if'—you walk through water and fire, I am right there with you.",
    grammarPoints: [
      {
        tag: "Triple Identity Verbs",
        detail:
          "Bārāʾ ('created'), yāṣar ('formed like clay'), and gāʾal ('redeemed as kinsman') eliminate any doubt about whose hands shaped and bought back Jacob.",
      },
      {
        tag: "Kinsman Root: gāʾal (H1350)",
        detail:
          "In Torah law, the gōʾēl was the family member obliged to buy back enslaved kin or endangered property—turning redemption into loyal family rescue.",
      },
      {
        tag: "Honest Particle: kî (v. 2)",
        detail:
          "Hebrew kî means 'when' here, not 'if': Scripture never sells storm-free detours, only unbreakable divine accompaniment ('I am with you').",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "gəʾal", meaning: "to redeem, reclaim as next of kin" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew kinsman-redeemer verb in Isaiah 43:1 that guarantees Jacob belongs completely to God.",
      targetStrongs: "H1350",
      explanation:
        "Gāʾal (H1350) invokes family obligation and costly rescue. God does not buy back strangers—He claims Israel by name as His own.",
    },
  },

  // 202
  "sch-w7-isa-45-panah": {
    focalVerse: { bookCode: "ISA", chapter: 45, verse: 22 },
    discoveryHook:
      "This single invitation sparked teenage Charles Spurgeon's conversion in a snowy chapel: 'Turn to Me and be saved!' No ritual hoop or exhausting pilgrimage appears—only the simplest verb in Hebrew, turning your face toward the one true God. The very next verse swears an oath that Paul boldly applies to Jesus Christ in Philippians 2:10–11.",
    grammarPoints: [
      {
        tag: "Simple Turn: pānāh (H6437)",
        detail:
          "Pənû-ʾēlay ('turn/look to Me') echoes Moses' bronze serpent in Numbers 21: looking upward in trust brings rescue without human merit.",
      },
      {
        tag: "Global Scope: ʾapsê-ʾāreṣ",
        detail:
          "Literally 'ends of the earth'—combined with 'there is no other' (ʾên ʿôḏ), absolute monotheism opens salvation universally to every nation.",
      },
      {
        tag: "Irrevocable Oath (v. 23)",
        detail:
          "Yahweh swears 'every knee will bow... every tongue will swear,' lifted directly onto the exalted Lord Jesus in Philippians 2:10–11 and Romans 14:11.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "pənāʾ", meaning: "to turn toward, face, direct attention" },
      { language: "Akkadian", term: "panû / pānu", meaning: "face, front, to turn one's face" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase from Isaiah 45:22–24 with its canonical or lexical link.",
      pairs: [
        { left: "pānāh (H6437)", right: "Turn/look—echoing Num 21's bronze serpent" },
        { left: "yāšaʿ (H3467)", right: "Be saved/rescued—same root as Jesus' name" },
        { left: "ʾên ʿôḏ (v. 22)", right: "Strict monotheism: 'there is no other God'" },
        { left: "Every knee / tongue (v. 23)", right: "Oath quoted directly of Christ in Phil 2:10–11" },
      ],
      explanation:
        "Isaiah 45 unites the widest possible invitation ('ends of the earth') with the highest possible claim to deity—fulfilled in Jesus.",
    },
  },

  // 203
  "sch-w7-isa-49-palms": {
    focalVerse: { bookCode: "ISA", chapter: 49, verse: 16 },
    discoveryHook:
      "Feeling abandoned in Babylon, Zion laments that God has forgotten her completely. First God appeals to the fiercest human bond—a nursing mother—promising His loyalty outlasts even that. Then He points straight to His palms: Zion is not scribbled in washable ink, she is permanently chiseled onto His hands.",
    grammarPoints: [
      {
        tag: "Chisel Verb: ḥāqaq (H2710)",
        detail:
          "Ḥaqqōṯîḵ denotes carving or engraving into stone or metal, not temporary henna—leaving a permanent reminder impossible to wash away.",
      },
      {
        tag: "Palms: kappayim (H3709)",
        detail:
          "Dual noun naming the hollowed palms of both hands, visually unforgettable when read alongside Jesus showing His scarred hands to Thomas in John 20:27.",
      },
      {
        tag: "Ever Before Me: tāmîḏ",
        detail:
          "Even Zion's broken 'walls' (ḥōmāh) stay continually (tāmîḏ) in God's sight, echoing the sanctuary's perpetual bread and lamp.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ḥăqaq", meaning: "to engrave, decree permanently, incise" },
      { language: "Arabic", term: "ḥaqqa", meaning: "to cut in, confirm as fixed right" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Isaiah 49:16 that means 'engraved/inscribed' permanently—like letters chiseled in stone.",
      targetStrongs: "H2710",
      explanation:
        "Ḥāqaq (H2710) promises permanent engraving, not a fleeting reminder. God holds Zion's memory etched directly onto His own palms.",
    },
  },

  // 204
  "sch-isa-52-yazzeh": {
    focalVerse: { bookCode: "ISA", chapter: 52, verse: 13 },
    discoveryHook:
      "A medieval chapter break split the Fourth Servant Song right down the middle, hiding how tightly 52:13–15 introduces chapter 53. Before any suffering is described, Yahweh crowns the Servant with the exact triple exaltation verbs reserved for His own throne in Isaiah 6:1. Then verse 15 uses a rare verb debated between 'sprinkle' (like a priest) and 'startle' (as kings gasp in shock).",
    grammarPoints: [
      {
        tag: "Triple Throne Verbs",
        detail:
          "Yārûm ('raised'), niśśāʾ ('lifted up', H5375), and gāḇah ('exalted') match Isaiah 6:1 and 57:15—placing the Servant directly in Yahweh's royal altitude.",
      },
      {
        tag: "Ambiguous Verb: yazzeh (v. 15)",
        detail:
          "Hebrew n-z-h normally means 'sprinkle' (Lev 4:6; 16:14 priestly purification blood/water), though Arabic cognate nazā suggests 'leap/startle,' fitting the stunned kings.",
      },
      {
        tag: "Opening Hinge to Ch. 53",
        detail:
          "Kings shutting their mouths in stunned silence (v. 15) sets up the choir's baffled opening question in 53:1: 'Who has believed our report?'",
      },
    ],
    cognates: [
      { language: "Arabic", term: "nazā", meaning: "to leap up, startle (basis for 'startle' rendering)" },
      { language: "Aramaic", term: "nəzāʾ", meaning: "to spatter, sprinkle ritually" },
    ],
    witnessCard: {
      verseRef: "Isaiah 52:15",
      cruxTitle: "Yazzeh: 'Sprinkle' Many Nations vs. 'Be Amazed'",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "כֵּן יַזֶּה גּוֹיִם רַבִּים",
          dir: "rtl",
          translation: "so He will sprinkle (yazzeh) many nations",
          note: "Standard Levitical Hiphil verb (nāzāh) for sprinkling blood or water to purify; fits the Servant's priestly role.",
        },
        {
          witness: "1QIsaᵃ (~125 BC)",
          reading: "כן יזה גוים רבים",
          dir: "rtl",
          translation: "so He will sprinkle / startle many nations",
          note: "Identical consonants to MT; also preserves an extra yōḏ/ʾālep context debate in nearby 52:14 ('I anointed').",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "οὕτως θαυμάσονται ἔθνη πολλά",
          dir: "ltr",
          translation: "so many nations will be amazed (thaumasontai)",
          note: "Captures the stunned reaction of Gentile kings who 'shut their mouths' at what they had never been told.",
        },
      ],
      verdict:
        "Modern translations split evenly between priestly 'sprinkle' (NASB/CSB, matching OT usage) and 'startle' (ESV/NIV, matching LXX sense and parallelism). Both illuminate the global shock of atonement.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew element in Isaiah 52:13–53:1 with its exegetical function.",
      pairs: [
        { left: "yārûm / niśśāʾ / gāḇah", right: "Triple throne verbs echoing Isaiah 6:1" },
        { left: "yazzeh (v. 15)", right: "Debated verb: priestly 'sprinkle' or 'startle'" },
        { left: "yōnēq (53:2)", right: "Tender shoot out of dry ground (BSB hapax)" },
        { left: "zərôaʿ YHWH (53:1)", right: "Revealed saving arm of the LORD" },
      ],
      explanation:
        "Reading 52:13 directly into 53:1 recovers the stunning paradox: the most exalted Servant enters through the lowest humility.",
    },
  },

  // 205
  "sch-w7-isa-53-chalal": {
    focalVerse: { bookCode: "ISA", chapter: 53, verse: 5 },
    discoveryHook:
      "Isaiah 53:4–6 stands at the exact geometric center of the five-stanza Servant poem. Its Hebrew verbs leave zero room for vague moral influence: the Servant is literally pierced through and crushed under the strike of our guilt. Every line weaves our broken pronouns around one solitary 'He' who carries peace home.",
    grammarPoints: [
      {
        tag: "Piercing Verb: ḥālal (H2490)",
        detail:
          "Məḥōlāl (Poel passive participle) means 'pierced through, fatally wounded'—far stronger than mild bruising—matching the violence of Psalm 22:16.",
      },
      {
        tag: "Striking Verb: pāgaʿ (v. 6)",
        detail:
          "Hiphil hipgîaʿ ('caused to strike/fall upon') depicts the full weight of humanity's iniquity (ʿāwōn) slamming directly down upon the Servant.",
      },
      {
        tag: "Chastisement for Peace",
        detail:
          "Mûsar šəlōmēnû ('the discipline yielding our šālôm') frames his wounds as the exact price restoring wholeness between God and sinners.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Pronoun Symmetry at the Heart of Isaiah 53:4–6",
      lines: [
        {
          tier: "A",
          indent: 0,
          ref: "Isa 53:4",
          text: "**He** took up **our** infirmities; **we** misjudged Him stricken.",
        },
        {
          tier: "B",
          indent: 1,
          ref: "Isa 53:5a",
          text: "**He** was pierced for **our** rebellions, crushed for **our** guilt.",
        },
        {
          tier: "C",
          indent: 2,
          ref: "Isa 53:5b",
          text: "The discipline for **our peace** (šālôm) was upon **Him**.",
          isPivot: true,
        },
        {
          tier: "B′",
          indent: 1,
          ref: "Isa 53:5c",
          text: "By **His** stripes **we** are healed (rāphāʾ).",
        },
        {
          tier: "A′",
          indent: 0,
          ref: "Isa 53:6",
          text: "**We all** strayed; the LORD laid **our** guilt upon **Him**.",
        },
      ],
      takeaway:
        "Centered right on 'our peace' (šālôm), Isaiah's pronoun swap places every reader's straying inside the Servant's wounds.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew word in Isaiah 53:5 that shows the Servant was 'pierced' for our transgressions (note: BSB links this root form to H2490).",
      targetStrongs: "H2490",
      explanation:
        "Məḥōlāl (root ḥālal, H2490) means 'pierced through'—a striking physical foreshadowing fulfilled directly at the cross.",
    },
  },

  // 206
  "sch-isaiah-53-asham": {
    focalVerse: { bookCode: "ISA", chapter: 53, verse: 4 },
    discoveryHook:
      "The 24-foot Great Isaiah Scroll found at Qumran in 1947 proves Isaiah 53 circulated in full more than a century before Jesus was born. Beyond confirming the poem's integrity, Dead Sea manuscripts clarify a tiny gem in verse 11: after anguish, the Servant sees 'light' (ʾôr)—matching the Septuagint word-for-word. Paired with Levitical terms like ʾāšām and nāśāʾ, the poem portrays exact substitutionary rescue.",
    grammarPoints: [
      {
        tag: "Guilt Offering: ʾāšām (v. 10)",
        detail:
          "From Leviticus 5–6, ʾāšām (H817) is the reparation offering that pays both penalty and full restitution—never merely an apology.",
      },
      {
        tag: "Sin-Bearing: nāśāʾ (H5375)",
        detail:
          "The classic Yom Kippur verb for lifting and carrying away guilt (cf. Lev 16:22 scapegoat), framing verses 4 and 12 as priestly bearing away.",
      },
      {
        tag: "Reckoned / Credited: ḥāšaḇ (v. 4)",
        detail:
          "Humans tragically 'reckoned' (ḥāšaḇ) Him stricken by God—echoing irony since the same verb describes God crediting Abraham's faith (Gen 15:6).",
      },
    ],
    witnessCard: {
      verseRef: "Isaiah 53:11",
      cruxTitle: "Dead Sea Scrolls & LXX Preserve 'Light' (ʾôr)",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "מֵעֲמַל נַפְשׁוֹ יִרְאֶה יִשְׂבָּע",
          dir: "rtl",
          translation: "Out of the anguish of His soul He will see [and] be satisfied",
          note: "Lacks an explicit direct object after 'He will see,' leaving readers to supply what He sees.",
        },
        {
          witness: "1QIsaᵃ, 1QIsaᵇ & 4QIsaᵈ",
          reading: "יראה אור וישבע",
          dir: "rtl",
          translation: "He will see light (ʾôr) and be satisfied",
          note: "Three separate Qumran Hebrew scrolls agree on the object ʾôr ('light')—a classic post-suffering emblem of vindication and life.",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "δεῖξαι αὐτῷ φῶς",
          dir: "ltr",
          translation: "to show Him light (phōs)",
          note: "Pre-Christian Greek translators likewise read Hebrew ʾôr ('light'), confirming the word predated medieval MT copying.",
        },
      ],
      verdict:
        "Agreement across three Qumran scrolls plus the Septuagint strongly supports ʾôr ('light') as the original reading, adopted by most modern translations ('see the light of life').",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Levitical or manuscript term in Isaiah 53 with its precise scholarly role.",
      pairs: [
        { left: "ʾāšām (H817)", right: "Reparation offering paying full debt (Lev 5–6)" },
        { left: "nāśāʾ (H5375)", right: "Carrying away sin like Yom Kippur scapegoat" },
        { left: "ʾôr (1QIsaᵃ / LXX)", right: "'Light' seen after soul-anguish in 53:11" },
        { left: "ḥāšaḇ (H2803)", right: "Reckon/consider—misjudged by observers in v. 4" },
      ],
      explanation:
        "Dead Sea Scrolls witness and Levitical precision combine in Isaiah 53 to show atonement was promised in crystal-clear Hebrew long before Calvary.",
    },
  },

  // 207
  "sch-w7-isa-53-asham": {
    focalVerse: { bookCode: "ISA", chapter: 53, verse: 11 },
    discoveryHook:
      "By verse 9 the Servant is dead and laid in a grave, yet in verses 10–11 He suddenly sees His offspring, prolongs His days, and looks upon light. That plot twist only makes sense through resurrection. Right inside that triumph shines Paul's entire gospel in three Hebrew words: the Righteous Servant justifies many.",
    grammarPoints: [
      {
        tag: "Causative Justification: yaṣdîq",
        detail:
          "The Hiphil of ṣāḏaq (H6663) means 'declare/render righteous' before God's court—echoed word-for-word in Paul's forensic doctrine of justification (Rom 5:18–19).",
      },
      {
        tag: "Echo of pāgaʿ (v. 6 ↔ v. 12)",
        detail:
          "The same verb root describes guilt striking Him in v. 6 (hipgîaʿ) and His ongoing intercession for rebels in v. 12 (yap̄gîaʿ).",
      },
      {
        tag: "Resurrection Satisfaction",
        detail:
          "Seeing both zeraʿ ('offspring', v. 10) and ʾôr ('light', v. 11 Qumran/LXX), the Servant looks on His rescued family and declares Himself satisfied (yiśbaʿ).",
      },
    ],
    witnessCard: {
      verseRef: "Isaiah 53:11",
      cruxTitle: "Qumran Witnesses to 'He Will See Light'",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "יִרְאֶה יִשְׂבָּע",
          dir: "rtl",
          translation: "He will see [and] be satisfied",
          note: "Likely lost אור ('light') early via accidental omission—still preserves the resurrection trajectory.",
        },
        {
          witness: "1QIsaᵃ & 1QIsaᵇ (~125 BC)",
          reading: "יראה אור",
          dir: "rtl",
          translation: "He will see light",
          note: "Both Isaiah scrolls from Cave 1 (plus 4QIsaᵈ from Cave 4) unanimously restore ʾôr ('light').",
        },
        {
          witness: "LXX (Old Greek)",
          reading: "δεῖξαι αὐτῷ φῶς",
          dir: "ltr",
          translation: "to show Him light",
          note: "Matches Qumran's Hebrew tradition independently, affirming post-death vindication.",
        },
      ],
      verdict:
        "Independent consensus across 1QIsaᵃ, 1QIsaᵇ, 4QIsaᵈ, and LXX makes 'see the light [of life]' one of the best-attested textual restorations in the Hebrew Bible.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Isaiah 53:11 meaning 'will justify'—the forensic root powering Paul's doctrine of justification.",
      targetStrongs: "H6663",
      explanation:
        "Ṣāḏaq (H6663) in the Hiphil ('will justify/declare righteous') anchors substitution: the Righteous One bears iniquity so the many stand acquitted.",
    },
  },

  // 208
  "sch-w7-isa-55-chesed": {
    focalVerse: { bookCode: "ISA", chapter: 55, verse: 3 },
    discoveryHook:
      "Immediately after Isaiah 53 pays the reparation price and chapter 54 widens the tent, Isaiah 55 steps into the street shouting for thirsty people to buy wine and milk without money. Verse 3 ties that free banquet straight to 'the faithful mercies promised to David.' Centuries later, Paul cites this exact phrase in Acts 13:34 to prove the risen Messiah can never return to decay.",
    grammarPoints: [
      {
        tag: "Plural Covenant Love",
        detail:
          "Ḥasdê Ḏāwiḏ han-neʾĕmānîm pairs plural ḥeseḏ (H2617) with a Niphal participle of ʾāman (H539, 'firm/reliable/sure')—treaty promises incapable of expiring.",
      },
      {
        tag: "Covenant-Cutting Verb",
        detail:
          "Kāraṯ bərîṯ ('cut a covenant', H3772 + H1285) recalls Genesis 15's blood-ratified oath, here labeled ʿôlām ('everlasting').",
      },
      {
        tag: "Forgiveness Logic (vv. 7–9)",
        detail:
          "God's thoughts soaring higher than human thoughts is not abstract mystery—in context, it explains how generously He 'freely pardons' (sālaḥ, v. 7).",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "səlaḥ", meaning: "to forgive, grant pardon" },
      { language: "Aramaic", term: "hêman", meaning: "to be firm, reliable, faithful (root ʾ-m-n)" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Isaiah 55 with its gospel resonance.",
      pairs: [
        { left: "bərîṯ ʿôlām (H1285)", right: "Everlasting covenant opened to thirsty Gentiles" },
        { left: "ḥasdê Ḏāwiḏ (H2617)", right: "Sure mercies of David (Acts 13:34 resurrection proof)" },
        { left: "sālaḥ (H5545, v. 7)", right: "Abundant pardon driving vv. 8–9 'higher thoughts'" },
        { left: "rêqām (v. 11)", right: "'Empty'—what God's spoken Word never returns" },
      ],
      explanation:
        "Everything in Isaiah 55 flows freely without cost because the Servant already paid the guilt offering two chapters earlier.",
    },
  },

  // 209
  "sch-isa-61-bashar": {
    focalVerse: { bookCode: "ISA", chapter: 61, verse: 3 },
    discoveryHook:
      "When Jesus unrolled Isaiah 61 in Nazareth's synagogue, He read a word that forged the New Testament term 'gospel': bāśar ('proclaim good news'). Two verses later, Isaiah performs one of the cleverest anagrams in the Prophets. Using the exact same three Hebrew consonants, God trades mourning ashes (ʾēp̄er) for a royal crown of beauty (peʾēr).",
    grammarPoints: [
      {
        tag: "Gospel Root: bāśar (H1319)",
        detail:
          "Ləḇaśśēr (Piel infinitive, 'to announce glad tidings') translates into Septuagint Greek as euangelizomai—the direct parent of English 'evangelize' and 'gospel.'",
      },
      {
        tag: "Consonant Anagram (v. 3)",
        detail:
          "Hebrew ʾēp̄er ('ashes', H665) flips its opening letter behind the others to become peʾēr ('headdress/turban of beauty', H6287)—literal reversal of grief.",
      },
      {
        tag: "Trinitarian Hint (v. 1)",
        detail:
          "Verse 1 quietly weaves three figures together: the Spirit of the Lord, the LORD who anoints (māšaḥ), and the Anointed Messenger speaking in the first person.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Consonant Anagram in Isaiah 61:3",
      pairs: [
        {
          leftWord: "אֵפֶר",
          leftTranslit: "ʾēp̄er",
          leftRoots: "א־פ־ר",
          leftGloss: "Mourning ashes (H665)",
          rightWord: "פְּאֵר",
          rightTranslit: "peʾēr",
          rightRoots: "פ־א־ר",
          rightGloss: "Crown / turban of beauty (H6287)",
          relation: "Exact anagram flip",
          dir: "rtl",
        },
      ],
      takeaway:
        "By rearranging the very same three letters, Isaiah visually dramatizes redemption: God does not ignore grief's ashes—He reshapes them into festal beauty.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Isaiah 61:3 meaning 'crown of beauty'—the exact three-letter anagram of 'ashes.'",
      targetStrongs: "H6287",
      explanation:
        "Peʾēr (H6287) reorders the exact consonants of ʾēp̄er (H665, 'ashes'), showcasing how God swaps mourning garb for festal honor.",
    },
  },

  // 210
  "sch-w7-mic-5-bethlehem": {
    focalVerse: { bookCode: "MIC", chapter: 5, verse: 2 },
    discoveryHook:
      "Because Israel actually had two towns named Bethlehem, Micah pins the GPS precisely with the ancient clan label 'Ephrathah,' five miles south of Jerusalem. In one compact line, he pairs radical smallness with staggering eternity. A ruler born in a tiny hamlet somehow already has 'goings-forth' reaching back into days of eternity.",
    grammarPoints: [
      {
        tag: "Disambiguating Ephrathah",
        detail:
          "Joshua 19:15 lists a northern Bethlehem in Zebulun; pairing Bêṯ-Leḥem with ʾEp̄rāṯāh (H672) locks the birthplace onto David's southern Judean clan.",
      },
      {
        tag: "Rare Noun: môṣāʾōṯ (H4163)",
        detail:
          "This BSB hapax ('origins / goings-forth') derives from yāṣāʾ ('go out')—matching the same verse's 'will come forth'—paired with miqqeḏem ('of old') and mîmê ʿôlām ('days of eternity').",
      },
      {
        tag: "Commissioned 'For Me' (lî)",
        detail:
          "The preposition lî ('for Me') shows God personally appoints this shepherd-ruler rather than letting imperial politics pick him.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "qdm", meaning: "ancient times, primeval east (parallel to qedem)" },
      { language: "Akkadian", term: "mūṣû", meaning: "exit, source, place of going forth" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Micah 5:2 to its precise geographic or theological clue.",
      pairs: [
        { left: "ʾEp̄rāṯāh (H672)", right: "Clan name distinguishing Judean Bethlehem" },
        { left: "ṣāʿîr (H6810)", right: "Small/insignificant among Judah's clans" },
        { left: "môṣāʾōṯ (H4163)", right: "Hapax: origins / goings-forth of the Ruler" },
        { left: "miqqeḏem (H6924)", right: "From of old—paired with days of eternity" },
      ],
      explanation:
        "No wonder Herod's scholars found Bethlehem within seconds (Matt 2:5–6)—Micah literally supplied both the exact village and the Child's eternal identity.",
    },
  },

  // 211
  "sch-micah-6-chesed": {
    focalVerse: { bookCode: "MIC", chapter: 6, verse: 8 },
    discoveryHook:
      "Summoned to a cosmic covenant lawsuit where mountains sit as jurors, a panicked worshiper tries to bribe God with thousands of rams, ten thousand rivers of oil, and even his firstborn. Micah cuts through the absurd bidding war in one unforgettable sentence. God has already shown humanity what is good: justice, loyal love, and quiet humility beside Him.",
    grammarPoints: [
      {
        tag: "Three Active Ethics",
        detail:
          "Notice the distinct verbs: 'act' (ʿāśāh) justly (mišpāṭ), 'love' (ʾāhaḇ) mercy (ḥeseḏ), and 'walk' (hālaḵ) humbly—joining deeds, affection, and daily pace.",
      },
      {
        tag: "Diligent Verb: dāraš (H1875)",
        detail:
          "'What does the LORD require?' translates dōrēš—seeking earnestly like a legal claim, here simplified to accessible covenant goodness.",
      },
      {
        tag: "Public Clarity: higgîḏ (H5046)",
        detail:
          "'He has shown you' (Hiphil perfect) rules out secret mystery cults: God made His standard plain in Torah long before Micah preached.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "dəraš", meaning: "to inquire, seek out, require" },
      { language: "Akkadian", term: "šipṭu", meaning: "judgment, verdict (cognate of mišpāṭ)" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Micah 6:8 naming restorative 'justice'—the first of the three things the LORD requires.",
      targetStrongs: "H4941",
      explanation:
        "Mišpāṭ (H4941) pairs outward social justice with inner love for ḥeseḏ and humble walking beside God—worth far more than inflated ritual bribes.",
    },
  },

  // 212
  "sch-w7-mic-6-tsana": {
    focalVerse: { bookCode: "MIC", chapter: 6, verse: 8 },
    discoveryHook:
      "Hidden at the very end of Micah 6:8 sits a Hebrew verb that appears nowhere else in the entire Old Testament. Translated 'walk humbly,' the root ṣānaʿ captures careful, modest, un-showy attentiveness rather than flashy public religion. Walking closely beside your God requires no spotlight—just steady, faithful steps.",
    grammarPoints: [
      {
        tag: "OT Verb Hapax: ṣānaʿ (H6800)",
        detail:
          "Haṣnēaʿ (Hiphil infinitive absolute) occurs only here as a verb; its sole sibling is the adjective ṣənûʿîm ('humble/modest') in Proverbs 11:2.",
      },
      {
        tag: "Adverbial Pairing",
        detail:
          "Haṣnēaʿ leḵeṯ literally reads 'making humble the walking'—an idiom blending careful self-restraint with continuous companionship (ʿim-ʾĕlōheḵā).",
      },
      {
        tag: "Goodness Over Burden",
        detail:
          "Mah-ṭôḇ ('what is good', H2896) echoes Creation's own verdict: obedience is not joyless hoop-jumping, it is the flourishing shape of human life.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ṣənaʿ", meaning: "to be reserved, careful, discreet, modest" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word in Micah 6:8 with its exact lexical spotlight.",
      pairs: [
        { left: "haṣnēaʿ (H6800)", right: "OT verb hapax: quiet, attentive, un-showy humility" },
        { left: "ʾāḏām (H120)", right: "'O man'—universal call beyond Israel's priests" },
        { left: "ṭôḇ (H2896)", right: "'Good'—echoing Genesis's thriving order" },
        { left: "ḥeseḏ (H2617)", right: "Covenant mercy we are told to genuinely love" },
      ],
      explanation:
        "Spotting the hapax ṣānaʿ turns a familiar memory verse into a vivid picture of unpretentious daily friendship with God.",
    },
  },

  // 213
  "sch-w7-mic-7-name": {
    focalVerse: { bookCode: "MIC", chapter: 7, verse: 18 },
    discoveryHook:
      "Closing his prophecy, Micah signs his own name right across the opening line of verse 18. 'Who is a God like You?' (mî-ʾēl kāmôḵā) echoes both Exodus 15:11 and Micah's own name, Mî-ḵāh ('Who is like Yah?'). Four muscular verbs then show what makes God unmatched: He lifts, passes over, tramples, and drowns guilt in the deepest sea.",
    grammarPoints: [
      {
        tag: "Name-Echo Pun",
        detail:
          "Micah's name compresses Mî-ḵā-yāhû ('Who is like Yahweh?'); v. 18 answers its own question by pointing to radical pardoning mercy.",
      },
      {
        tag: "Four Sin-Removing Verbs",
        detail:
          "Across vv. 18–19: nāśāʾ ('lifts/pardons'), ʿāḇar ('passes over'), kāḇaš ('tramples underfoot like a defeated foe'), and šālaḵ ('hurls into sea depths').",
      },
      {
        tag: "Covenant Pair (v. 20)",
        detail:
          "ʾĔmeṯ ('faithfulness') and ḥeseḏ ('loyal love') tie Micah's finale straight back to God's ancient oaths to Abraham and Jacob.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Prophetic Name Signature in Micah 7:18",
      pairs: [
        {
          leftWord: "מִיכָה",
          leftTranslit: "Mî-ḵāh",
          leftRoots: "מִ־י + כָּ־הּ",
          leftGloss: "Prophet's name: 'Who is like Yah?'",
          rightWord: "מִי־אֵל כָּמוֹךָ",
          rightTranslit: "mî-ʾēl kāmôḵā",
          rightRoots: "מִי + אֵל + כָּמוֹךָ",
          rightGloss: "'Who is a God like You?' (v. 18)",
          relation: "Direct name pun",
          dir: "rtl",
        },
      ],
      takeaway:
        "Micah locates God's utter uniqueness not in cold distance, but in delighting (ḥāp̄ēṣ) to forgive sins and sink them beyond recovery.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Micah 7:18 that pictures God 'lifting' and 'pardoning' iniquity right off guilty shoulders.",
      targetStrongs: "H5375",
      explanation:
        "Nāśāʾ (H5375) literally means 'to lift up and carry away.' It launches four vivid verbs ending with sins hurled into the depths of the sea (v. 19).",
    },
  },

  // 214
  "sch-w7-zep-3-quiet": {
    focalVerse: { bookCode: "ZEP", chapter: 3, verse: 17 },
    discoveryHook:
      "Often called the John 3:16 of the Old Testament, Zephaniah 3:17 packs four breathless verbs into a single portrait of a warrior who sings over His rescued people. One verb—yaḥărîš—has sparked both Hebrew awe and an ancient Septuagint twist. Whether read as 'quieting you in love' or 'renewing you in love,' God stays hushed over past sins and bursts into joyful song.",
    grammarPoints: [
      {
        tag: "Debated Hiphil: yaḥărîš (H2790)",
        detail:
          "From ḥāraš ('be silent / hush'), Hiphil yaḥărîš yields either 'He will quiet [you] in His love' or 'He is speechless in His love'—refusing to rehearse past failures.",
      },
      {
        tag: "Warrior Title: gibbôr (H1368)",
        detail:
          "The champion who saves (yāšaʿ) immediately rejoices (śûś), dances/spins (gîl), and raises a ringing shout of joy (rinnāh, H7440).",
      },
      {
        tag: "Presence Preposition",
        detail:
          "Bə-qirbēḵ ('in your very midst') places the Almighty inside everyday community life, never locked far away.",
      },
    ],
    witnessCard: {
      verseRef: "Zephaniah 3:17",
      cruxTitle: "MT 'Quiet in Love' (ḥ-r-š) vs. LXX 'Renew' (ḥ-d-š)",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "יַחֲרִישׁ בְּאַהֲבָתוֹ",
          dir: "rtl",
          translation: "He will quiet [you] / be silent in His love",
          note: "Reads root ḥ-r-š ('silent/hushed')—God holds peaceful silence over forgiven guilt rather than scolding.",
        },
        {
          witness: "Septuagint (LXX) & Syriac",
          reading: "καινιεῖ σε ἐν τῇ ἀγαπήσει αὐτοῦ",
          dir: "ltr",
          translation: "He will renew you in His love",
          note: "Reflects root ḥ-d-š ('renew')—a single-stroke swap between nearly identical Hebrew letters ר (rēš) and ד (dāleṯ).",
        },
      ],
      verdict:
        "Both witnesses trace back to the visual similarity of rēš and dāleṯ in square Hebrew script, and both capture pure grace: hushed peace over past shame and joyful renewal in love.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Zephaniah 3:17 translated 'He will quiet you' (root ḥ-r-š, mirrored as 'renew' in LXX).",
      targetStrongs: "H2790",
      explanation:
        "Maḥărîš / yaḥărîš (H2790) means 'to be silent / hush.' Right between exulting and singing, God stops bringing up past charges and rests in love.",
    },
  },

  // 215
  "sch-hab-2-emunah": {
    focalVerse: { bookCode: "HAB", chapter: 2, verse: 4 },
    discoveryHook:
      "Standing on a stone watchtower baffled by Babylon's rise, Habakkuk receives one short sentence that later ignited Romans, Galatians, Hebrews, and the Reformation. The Hebrew word ʾĕmûnāh spans both steadfast faithfulness and trusting reliance. Even ancient manuscript witnesses disagree on a single suffix—'his' faith versus 'My' faithfulness—making this verse a classic text-critical jewel.",
    grammarPoints: [
      {
        tag: "Rich Noun: ʾĕmûnāh (H530)",
        detail:
          "Sharing its root with 'Amen,' ʾĕmûnāh denotes reliability, steady trust, and enduring loyalty—embracing both saving faith and persevering faithfulness.",
      },
      {
        tag: "Three NT Facets",
        detail:
          "Rom 1:17 stresses 'the righteous [by faith]'; Gal 3:11 highlights 'by faith' (not law-works); Heb 10:38 focuses on 'shall live' through patient endurance.",
      },
      {
        tag: "Pride Foil (v. 4a)",
        detail:
          "The swollen, puffed-up soul (ʿuppəlāh) collapses under imperial ego, setting up the stark contrast with humble covenant trust.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "hêman", meaning: "to trust, be firm and faithful" },
      { language: "Arabic", term: "ʾamāna", meaning: "trustworthiness, reliability, keeping faith" },
    ],
    witnessCard: {
      verseRef: "Habakkuk 2:4",
      cruxTitle: "Whose Faithfulness? 'His' (MT) vs. 'My' (LXX)",
      columns: [
        {
          witness: "MT & 1QpHab (Qumran)",
          reading: "וְצַדִּיק בֶּאֱמוּנָתוֹ יִחְיֶה",
          dir: "rtl",
          translation: "but the righteous will live by his faithfulness/faith",
          note: "Masoretic text and the Qumran Habakkuk Pesher read the 3ms suffix -ô ('his'), describing the believer's steadfast trust.",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "ὁ δὲ δίκαιος ἐκ πίστεώς μου ζήσεται",
          dir: "ltr",
          translation: "but the righteous will live by My faithfulness",
          note: "Reflects Hebrew wāw (ו) misread as yōḏ (י)—highlighting God's own rock-solid reliability as life's anchor.",
        },
        {
          witness: "NT Citations (Rom 1:17; Gal 3:11)",
          reading: "ὁ δὲ δίκαιος ἐκ πίστεως ζήσεται",
          dir: "ltr",
          translation: "The righteous will live by faith",
          note: "Paul omits the possessive pronoun entirely, capturing the living union between God's faithfulness and human faith.",
        },
      ],
      verdict:
        "Hebrew manuscripts strongly favor -ô ('his'), while the LXX's yōḏ/wāw shift reminds readers that human trust always leans back on God's own faithfulness.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each canonical citation or textual reading of Habakkuk 2:4 with its primary emphasis.",
      pairs: [
        { left: "MT / 1QpHab (-ô)", right: "Righteous lives by his steadfast faith" },
        { left: "LXX (ek pisteōs mou)", right: "Emphasizes God's own faithfulness ('My')" },
        { left: "Rom 1:17 & Gal 3:11", right: "Gospel justification by faith apart from works" },
        { left: "Heb 10:38", right: "Persevering endurance while promises linger" },
      ],
      explanation:
        "Every facet of Habakkuk 2:4—from Qumran to Paul to Hebrews—draws light from the single diamond of ʾĕmûnāh.",
    },
  },

  // 216
  "sch-w7-hab-2-emunah": {
    focalVerse: { bookCode: "HAB", chapter: 2, verse: 4 },
    discoveryHook:
      "Four tiny Hebrew words answer Habakkuk's cry from the watchtower: 'the righteous by his faith will live.' Unlike arrogant Babylon swelling with self-importance, covenant believers stay grounded in steady trust even while answers linger. Notice the promise is not bare survival—it is genuine life (yiḥyeh).",
    grammarPoints: [
      {
        tag: "Contrast Structure (4a ↔ 4b)",
        detail:
          "V. 4a condemns the puffed-up soul that is 'not upright' (lōʾ-yāšərāh), while v. 4b anchors the righteous (ṣaddîq, H6662) in steady ʾĕmûnāh.",
      },
      {
        tag: "Life Verb: yiḥyeh (H2421)",
        detail:
          "Imperfect of ḥāyāh ('will live / thrive'): covenant faithfulness carries people straight through imperial collapse into enduring life.",
      },
      {
        tag: "Watchtower Posture (v. 1)",
        detail:
          "Honest wrestling does not flee God—Habakkuk climbs his post and waits patiently for the vision whose appointed time (môʿēḏ, v. 3) will not lie.",
      },
    ],
    cognates: [
      { language: "Syriac", term: "haymānūṯāʾ", meaning: "steadfast faith, loyal belief" },
      { language: "Arabic", term: "ʾamāna", meaning: "trustworthiness, reliability, keeping faith" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Habakkuk 2:4 that spans both trusting 'faith' and steady 'faithfulness.'",
      targetStrongs: "H530",
      explanation:
        "ʾĔmûnāh (H530) ties saving trust and patient endurance into one sturdy word—the exact anchor Babylon's pride lacked.",
    },
  },

  // 217
  "sch-w7-jer-1-shaqed": {
    focalVerse: { bookCode: "JER", chapter: 1, verse: 12 },
    discoveryHook:
      "Prophetic visions often functioned as Hebrew visual puns. God shows young Jeremiah a winter branch from an almond tree (šāqēḏ)—the very first tree to bloom across Judean hillsides each January. Immediately God pairs the blossom with the matching verb participle šōqēḏ: 'I am wide awake, watching over My word to accomplish it.'",
    grammarPoints: [
      {
        tag: "Identical Root Pun: š-q-d",
        detail:
          "Almond (šāqēḏ, H8247) and watching (šōqēḏ, H8245) share the exact same three consonants—turning springtime biology into a permanent sermon.",
      },
      {
        tag: "Active Fulfillment: ʿāśāh (H6213)",
        detail:
          "Paired with laʿăśōṯô ('to accomplish/perform it'), God does not merely drop predictions from afar—He actively shepherds every spoken word into history.",
      },
      {
        tag: "Approval Formula",
        detail:
          "Hêṭaḇtā lirʾōṯ ('you have observed rightly') launches Jeremiah's prophetic ministry with confidence that God never nods off in dark winters.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Visual Prophetic Pun in Jeremiah 1:11–12",
      pairs: [
        {
          leftWord: "שָׁקֵד",
          leftTranslit: "šāqēḏ",
          leftRoots: "ש־ק־ד",
          leftGloss: "Almond branch — wakes first (v. 11)",
          rightWord: "שֹׁקֵד",
          rightTranslit: "šōqēḏ",
          rightRoots: "ש־ק־ד",
          rightGloss: "'I am watching / awake' (v. 12)",
          relation: "Sound-alike paronomasia",
          dir: "rtl",
        },
      ],
      takeaway:
        "Every time Jeremiah spotted pink almond blossoms outside Anathoth in late winter, nature itself shouted that God stays awake over His promises.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Jeremiah 1:12 that forms the pun with 'almond'—showing God is 'watching' over His word.",
      targetStrongs: "H8245",
      explanation:
        "Šōqēḏ (root šāqaḏ, H8245) means 'keep watch / stay awake,' echoing šāqēḏ ('almond') in v. 11 so nature itself confirms God's alertness.",
    },
  },

  // 218
  "sch-w7-jer-17-aqob": {
    focalVerse: { bookCode: "JER", chapter: 17, verse: 5 },
    discoveryHook:
      "Jeremiah 17 exposes the split between trusting fragile human strength and rooting life beside God's river. After painting the cursed salt-bush versus the lush green tree echoing Psalm 1, verse 9 slips in a blistering pun on Israel's own ancestor Jacob. The heart is literally more 'crooked / Jacob-like' (ʿāqōḇ) than anything else.",
    grammarPoints: [
      {
        tag: "Jacob Wordplay (v. 9)",
        detail:
          "ʿĀqōḇ (deceitful/crooked) shares its exact root with Yaʿăqōḇ (Jacob, 'heel-grabber/schemer', Gen 27:36), diagnosing self-deception as universal human instinct.",
      },
      {
        tag: "Trust Verb: bāṭaḥ (H982)",
        detail:
          "Both v. 5 ('cursed who trusts in mankind') and v. 7 ('blessed who trusts in the LORD') hinge on the identical participle bōṭēaḥ—the issue is always the object of trust.",
      },
      {
        tag: "Psalm 1 Echo (v. 8)",
        detail:
          "Šāṯûl ('transplanted') by a yûḇal ('stream', BSB hapax H3105) guarantees green leaves even when heat waves hit—drought stays real, yet roots drink deeper.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Hidden Ancestor Pun in Jeremiah 17:9",
      pairs: [
        {
          leftWord: "יַעֲקֹב",
          leftTranslit: "Yaʿăqōḇ",
          leftRoots: "ע־ק־ב",
          leftGloss: "Jacob — 'heel-grabber / schemer'",
          rightWord: "עָקֹב",
          rightTranslit: "ʿāqōḇ",
          rightRoots: "ע־ק־ב",
          rightGloss: "'Crooked / deceitful' heart (v. 9)",
          relation: "Same 3-letter root",
          dir: "rtl",
        },
      ],
      takeaway:
        "Jeremiah warns that even covenant insiders carry a scheming 'Jacob-like' heart—only YHWH searches the heart (v. 10) and anchors it beside living water.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew image or verb in Jeremiah 17:5–9 with its contrast.",
      pairs: [
        { left: "bōṭēaḥ in ʾāḏām (v. 5)", right: "Cursed—leaned on fragile human flesh" },
        { left: "bōṭēaḥ in YHWH (v. 7)", right: "Blessed—unshaken confidence in God" },
        { left: "yûḇal (H3105, v. 8)", right: "Stream feeding roots through drought years" },
        { left: "ʿāqōḇ (v. 9)", right: "Crooked heart echoing Jacob's scheming name" },
      ],
      explanation:
        "The same trust verb (bāṭaḥ) yields wasteland or lush orchard depending solely on whether it rests on humans or the LORD.",
    },
  },

  // 219
  "sch-w6-jer-23-tsidqenu": {
    focalVerse: { bookCode: "JER", chapter: 23, verse: 6 },
    discoveryHook:
      "Judah's last reigning king bore a dazzling name—Zedekiah ('My righteousness is Yah')—yet his rule collapsed in tragic failure. Jeremiah announces a coming Branch whose name flips both the syllables and the pronoun of Zedekiah's name. He will be called YHWH Ṣiḏqēnû: 'The LORD is OUR righteousness,' pointing straight to 1 Corinthians 1:30.",
    grammarPoints: [
      {
        tag: "Pronoun Shift: -î → -ēnû",
        detail:
          "Zedekiah claimed personal virtue ('my righteousness'), while the Branch shares covenant righteousness corporately ('our righteousness').",
      },
      {
        tag: "Messianic Title: ṣemaḥ (v. 5)",
        detail:
          "Five prophetic oracles apply ṣemaḥ ('Branch/Sprout', H6780) to the ideal Davidic King who reunites wisdom, justice, and peace.",
      },
      {
        tag: "Security Idiom: beṭaḥ (H983)",
        detail:
          "Judah saved (yāšaʿ) and Israel dwelling securely (lāḇeṭaḥ) heals the North-South split and prepares Paul's declaration that Christ became our righteousness.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Royal Name Inversion in Jeremiah 23:6",
      pairs: [
        {
          leftWord: "צִדְקִיָּהוּ",
          leftTranslit: "Ṣiḏqî-yāhû",
          leftRoots: "צֶדֶק + יָה",
          leftGloss: "Zedekiah: 'MY righteousness is Yah'",
          rightWord: "יְהוָה צִדְקֵנוּ",
          rightTranslit: "YHWH Ṣiḏqēnû",
          rightRoots: "יְהוָה + צֶדֶק",
          rightGloss: "Messiah: 'YHWH is OUR righteousness'",
          relation: "Flipped order + pronoun",
          dir: "rtl",
        },
      ],
      takeaway:
        "Jeremiah publicly reverses the failed king's name to preach pure grace: lasting righteousness is gifted collectively by the LORD Himself.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew element in Jeremiah 23:5–6 to its meaning.",
      pairs: [
        { left: "Ṣiḏqî-yāhû", right: "Failed King Zedekiah ('My righteousness is Yah')" },
        { left: "YHWH Ṣiḏqēnû", right: "Promised King ('YHWH is OUR righteousness')" },
        { left: "ṣemaḥ ṣaddîq (v. 5)", right: "Righteous Branch rising for David" },
        { left: "šāḵan beṭaḥ (v. 6)", right: "Israel dwelling securely under true rule" },
      ],
      explanation:
        "Ancient royal bullae confirm '-yāhû' names in siege-era Judah—making Jeremiah's sharp inversion unmistakable to his first audience.",
    },
  },

  // 220
  "sch-w7-jer-29-shalom": {
    focalVerse: { bookCode: "JER", chapter: 29, verse: 11 },
    discoveryHook:
      "Jeremiah 29:11 often appears on graduation cards, yet it was originally mailed to stunned captives facing seventy hard years in Babylon. False prophets promised a painless two-year escape, so God bluntly told exiles to build houses, plant gardens, and pray for Babylon's peace. Only inside that gritty reality does He anchor them with plans of wholeness, a future, and a hope.",
    grammarPoints: [
      {
        tag: "Wholeness Plans: šālôm (H7965)",
        detail:
          "Maḥšəḇōṯ šālôm ('plans of peace/wholeness') contrasts directly with rāʿāh ('disaster/harm')—promising long-horizon restoration rather than quick comfort.",
      },
      {
        tag: "Hendiadys: ʾaḥărîṯ wə-ṯiqwāh",
        detail:
          "Literally 'a future/end-outcome and a hope/cord' (H319 + H8615): two paired nouns forming one rich guarantee of a hopeful tomorrow.",
      },
      {
        tag: "Cord Root: tiqwāh (H8615)",
        detail:
          "Like Rahab's scarlet cord in Joshua 2:18, tiqwāh ties 'hope' to a braided rope stretching forward across seventy exiled years.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "šulmu", meaning: "well-being, peace, greeting of wholeness" },
      { language: "Aramaic", term: "šəlām", meaning: "peace, prosperity, welfare" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Jeremiah 29:11 meaning 'hope'—sharing the exact same word used for Rahab's crimson cord in Joshua 2.",
      targetStrongs: "H8615",
      explanation:
        "Tiqwāh (H8615) means 'expectant hope' (literally a taut cord). Al-Yahudu clay tablets confirm exiled Judean families really built homes and thrived in Babylon just as Jeremiah urged.",
    },
  },

  // 221
  "sch-jeremiah-31-karath": {
    focalVerse: { bookCode: "JER", chapter: 31, verse: 31 },
    discoveryHook:
      "Jeremiah 31:31–34 forms the longest continuous Old Testament quotation inside the entire New Testament (Hebrews 8:8–12). Notice Hebrew never merely says 'make' a covenant—it literally says 'cut' a covenant, recalling blood-ratified vows from Genesis 15. This time God transfers Torah from cold external stone directly onto the human heart.",
    grammarPoints: [
      {
        tag: "Blood Idiom: kāraṯ bərîṯ",
        detail:
          "Kāraṯ (H3772, 'to cut') paired with bərîṯ (H1285, 'covenant') evokes halved sacrificial animals (Gen 15:10; Jer 34:18), underscoring life-and-death treaty seriousness.",
      },
      {
        tag: "Internalized Torah (v. 33)",
        detail:
          "The instruction (tôrāh, H8451) itself is not discarded—it moves from stone tablets to inner mind (qereḇ) and heart (lēḇ) through divine inscription.",
      },
      {
        tag: "Legal Non-Prosecution (v. 34)",
        detail:
          "'Remember their sin no more' (lōʾ ʾezkor-ʿôḏ) does not claim divine amnesia; it is a sovereign legal vow never to re-open a forgiven charge.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "birītu", meaning: "bond, fetter (proposed cognate of bərîṯ)" },
      { language: "Aramaic", term: "gəzar", meaning: "to cut, decree a binding agreement" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Jeremiah 31:31–34 with its covenant significance.",
      pairs: [
        { left: "kāraṯ (H3772)", right: "Literally 'cut'—echoing halved sacrifices (Gen 15)" },
        { left: "bərîṯ ḥăḏāšāh (H1285)", right: "New covenant quoted in full by Hebrews 8" },
        { left: "tôrāh (H8451)", right: "Instruction written directly inside the heart" },
        { left: "lōʾ ʾezkor-ʿôḏ (v. 34)", right: "Legal vow never to prosecute pardoned sin" },
      ],
      explanation:
        "Christ seals this exact New Covenant in His blood at the Last Supper (Luke 22:20), turning stone command into heart transformation.",
    },
  },

  // 222
  "sch-w6-lam-3-chasde": {
    focalVerse: { bookCode: "LAM", chapter: 3, verse: 22 },
    discoveryHook:
      "Right inside the smoke and rubble of destroyed Jerusalem, Lamentations 3 structures its grief using strict alphabetical acrostics—three consecutive lines per Hebrew letter. On the letter ḥēṯ (ח), the poet bursts into plural covenant mercies: never a single drop, always overflowing oceans. Fresh sunrise rations echo wilderness manna, assuring survivors each morning brings new grace.",
    grammarPoints: [
      {
        tag: "Intensive Plural: ḥasdê YHWH",
        detail:
          "Pairing plural ḥasdê ('steadfast loves', H2617) with plural raḥămîm ('womb-compassions', H7356) multiplies grace beyond singular measure.",
      },
      {
        tag: "Triple Acrostic: ḥēṯ → ṭêṯ",
        detail:
          "Verses 22–24 all begin with ח (ḥēṯ), shifting in vv. 25–27 to a triple ט (ṭêṯ) opening with ṭôḇ ('good!') three times in a row.",
      },
      {
        tag: "Dawn Manna Echo (v. 23)",
        detail:
          "Lab-bəqārîm ('every morning') mirrors Exodus 16: yesterday's mercy need not stretch over today because fresh compassion lands at daybreak.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Acrostic Triple Beat in Lamentations 3:22–26",
      rows: [
        {
          badge: "ח (v. 22)",
          ref: "Lam 3:22",
          script: "חַסְדֵי יְהוָה",
          dir: "rtl",
          text: "Mercies (plural) keep us from being consumed.",
          barWeight: 5,
        },
        {
          badge: "ח (v. 23)",
          ref: "Lam 3:23",
          script: "חֲדָשִׁים לַבְּקָרִים",
          dir: "rtl",
          text: "New every morning—great is Your faithfulness (ʾĕmûnāh).",
          barWeight: 5,
        },
        {
          badge: "ח (v. 24)",
          ref: "Lam 3:24",
          script: "חֶלְקִי יְהוָה",
          dir: "rtl",
          text: "The LORD is my portion (ḥelqî); therefore I hope.",
          barWeight: 4,
        },
        {
          badge: "ט (v. 25)",
          ref: "Lam 3:25",
          script: "טוֹב יְהוָה",
          dir: "rtl",
          text: "Good is the LORD to those who wait for Him.",
          barWeight: 4,
        },
        {
          badge: "ט (v. 26)",
          ref: "Lam 3:26",
          script: "טוֹב וְיָחִיל",
          dir: "rtl",
          text: "Good to wait quietly (dûmām) for God's salvation.",
          barWeight: 3,
        },
      ],
      takeaway:
        "Even amid national trauma, Hebrew acrostic symmetry gives grief a disciplined architecture that rises directly from ashes into sunrise hope.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each poetic feature or Hebrew word in Lamentations 3:21–26 with its meaning.",
      pairs: [
        { left: "ח (ḥēṯ) × 3", right: "Triple acrostic opening vv. 22–24 with mercies & portion" },
        { left: "ḥasdê & raḥămîm", right: "Double plural mercies—oceans, not drops" },
        { left: "lab-bəqārîm (v. 23)", right: "'Every morning'—echoing fresh Exodus 16 manna" },
        { left: "dûmām (H1748, v. 26)", right: "Waiting quietly in silent trust for rescue" },
      ],
      explanation:
        "The pivot at the exact center of Lamentations proves faith does not silence sorrow—it anchors hope inside it.",
    },
  },

  // 223
  "sch-w7-ezk-1-demut": {
    focalVerse: { bookCode: "EZK", chapter: 1, verse: 26 },
    discoveryHook:
      "First shock of Ezekiel: God's throne appears outside Israel right beside a muddy Babylonian canal. Second shock: Ezekiel stacks three layers of linguistic caution—'the appearance of the likeness of the glory'—so no sculptor dares sketch God literally. And hovering above that blazing chariot sits a covenant rainbow cradling a human-like figure.",
    grammarPoints: [
      {
        tag: "Stacked Caution: dəmûṯ (H1823)",
        detail:
          "Combining marʾēh ('appearance'), dəmûṯ ('likeness'), and kāḇôḏ ('glory') protects divine transcendence against idolatry while still expressing real vision.",
      },
      {
        tag: "Throne Motif: kissēʾ (H3678)",
        detail:
          "Sitting over a sapphire rāqîaʿ ('expanse', H7549—Genesis 1's vault), God outranks Babylon's winged guardian statues (lamassu), demoting them to chariot wheels.",
      },
      {
        tag: "Rainbow Mercy (v. 28)",
        detail:
          "The term qešeṯ ('bow/rainbow', H7198) recalls Noah's peace pledge in Genesis 9:13—grace wraps even Ezekiel's awe-inspiring fire.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "dəmû / kə-ḏəmûṯ", meaning: "likeness, resemblance, form" },
      { language: "Akkadian", term: "kussû", meaning: "royal throne, chair of sovereignty (loan behind kissēʾ)" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew awe word in Ezekiel 1:26–28 with its reverent function.",
      pairs: [
        { left: "rāqîaʿ (H7549)", right: "Crystal expanse echoing Genesis 1's sky-vault" },
        { left: "dəmûṯ (H1823)", right: "'Likeness'—guardrail protecting God from idols" },
        { left: "kissēʾ (H3678)", right: "Mobile sapphire throne following captives to Babylon" },
        { left: "qešeṯ (H7198, v. 28)", right: "Rainbow recalling Noah's peace covenant (Gen 9)" },
      ],
      explanation:
        "Exile could not lock Yahweh inside Jerusalem's rubble; His wheeled chariot ruled even over Babylon's imperial canals.",
    },
  },

  // 224
  "sch-w7-ezk-34-shepherd": {
    focalVerse: { bookCode: "EZK", chapter: 34, verse: 12 },
    discoveryHook:
      "Incensed at corrupt leaders who fed on the flock instead of caring for it, God steps straight onto the pasture Himself. Verse 11 opens with an emphatic double pronoun—hinənî-ʾānî ('Behold Me—I Myself!')—followed by a torrent of 'I will' rescue verbs. Centuries later, every listener hearing Jesus say 'I am the Good Shepherd' caught the unmistakable echo of Ezekiel 34.",
    grammarPoints: [
      {
        tag: "Double Pronoun (v. 11)",
        detail:
          "Hinənî-ʾānî layers two first-person markers ('Here I am—I Myself!'), rejecting negligent middlemen in favor of direct divine shepherding.",
      },
      {
        tag: "Rare Noun: baqqārāh (H1243)",
        detail:
          "This BSB hapax ('looking out / care') paired with Piel yəḇaqqēr (v. 12) depicts diligent, eyes-open searching through a storm ('day of clouds and darkness').",
      },
      {
        tag: "Rescue Cascade (vv. 12–16)",
        detail:
          "Nāṣal ('rescue'), rāḇaṣ ('make lie down', echoing Ps 23), and ḥāḇaš ('bind up wounds', v. 16) trace straight into Luke 15 and John 10.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "rəʿēh / rāʿyāʾ", meaning: "to pasture, shepherd, tend a flock" },
      { language: "Akkadian", term: "rēʾû", meaning: "shepherd (standard royal title for caring kings)" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew shepherd term in Ezekiel 34:11–16 with its Gospel fulfillment.",
      pairs: [
        { left: "rōʿêh (H7462)", right: "Shepherd—fulfilled by Jesus in John 10:11" },
        { left: "baqqārāh (H1243)", right: "Hapax: careful searching through storm-darkness" },
        { left: "nāṣal (H5337)", right: "Rescue scattered sheep from distant places" },
        { left: "rāḇaṣ (H7257)", right: "Lie down in rich pasture (echoing Psalm 23)" },
      ],
      explanation:
        "Ezekiel 34 shows Jesus was not merely borrowing a pleasant rural metaphor—He was stepping into Yahweh's own promised 'I Myself' role.",
    },
  },

  // 225
  "sch-ezk-36-leb": {
    focalVerse: { bookCode: "EZK", chapter: 36, verse: 26 },
    discoveryHook:
      "When Nicodemus arrived puzzled about being 'born of water and Spirit,' Jesus expressed surprise that Israel's teacher missed the clear source: Ezekiel 36:25–27. Notice the relentless wave of five straight 'I will' verbs—sprinkle, give, put, remove, cause. No human surgeon can swap a stone heart for living flesh; God alone performs the transplant from the inside out.",
    grammarPoints: [
      {
        tag: "Five Monergistic Verbs",
        detail:
          "Across vv. 25–27, God acts alone: zāraq ('sprinkle' clean water), nāṯan ('give' new heart), sūr ('remove' heart of stone), nāṯan ('put' My Spirit), and ʿāśāh ('cause' you to walk).",
      },
      {
        tag: "Heart Transplant: ʾeḇen → bāśār",
        detail:
          "Cold, unresponsive stone (ʾeḇen, H68) gives way to living, responsive flesh (bāśār, H1320)—renewing human will before commanding renewed behavior.",
      },
      {
        tag: "Source of John 3:5",
        detail:
          "Clean water (mayim ṭəhôrîm, v. 25) plus God's indwelling rûaḥ (H7307, vv. 26–27) directly explain 'born of water and the Spirit.'",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "abnu", meaning: "stone, pebble, mineral block (cognate of ʾeḇen)" },
      { language: "Aramaic", term: "rûaḥ / lēḇ", meaning: "spirit, wind / inner heart and will" },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Ezekiel 36:26 meaning 'stone'—the unresponsive heart God promises to remove completely.",
      targetStrongs: "H68",
      explanation:
        "ʾEḇen (H68) names hard stone. Rather than polishing external habits, God replaces the stony core with a tender heart of flesh powered by His own Spirit.",
    },
  },
};
