import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_2: Record<string, ScholarStudyGuide> = {
  // 46. EXO 15:1-6
  "sch-exo-15-ozzi": {
    focalVerse: { bookCode: "EXO", chapter: 15, verse: 2 },
    discoveryHook:
      "Hebrew linguists place the Song of the Sea among the oldest surviving poetry in the Bible. Its archaic suffixes, terse bicola, and sudden shift to first-person praise preserve Israel's earliest memory of deliverance at the Red Sea. Verse 2 becomes a golden thread later echoed verbatim in Isaiah 12:2 and Psalm 118:14.",
    grammarPoints: [
      {
        tag: "Archaic Morphology · -mô",
        detail:
          "Throughout Exodus 15, rare poetic pronominal endings such as *-mô* for 'them' and old short verb forms reflect Archaic Biblical Hebrew comparable to Late Bronze Age Northwest Semitic poetry.",
      },
      {
        tag: "Yāh · H3050",
        detail:
          "The shortened covenant name `יָהּ` (*Yāh*) pairs with `עָזִּי` (*ʿozzî*, my strength) and `זִמְרָת` (*zimrāṯ*, song/might). Some scholars also link *zimrāṯ* to an old Semitic root meaning 'protection' or 'power,' creating a rich double nuance.",
      },
      {
        tag: "Generational Ladder",
        detail:
          "Notice the intimate sequence: 'my God' followed by 'my father's God.' Personal rescue immediately anchors the speaker inside the covenant story of past generations.",
      },
    ],
    cognates: [
      {
        language: "Ugaritic",
        term: "ḏmr",
        meaning: "strength, protection, warrior-might (paralleling 'my strength and my song/might')",
      },
      {
        language: "Arabic",
        term: "ʿizz",
        meaning: "might, power, glory (cognate of Hebrew ʿōz, H5797)",
      },
    ],
    witnessCard: {
      verseRef: "Exo 15:2",
      cruxTitle: "Song or Strength? The Ambiguity of Zimrāṯ",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "עָזִּי וְזִמְרָת יָהּ",
          dir: "rtl",
          translation: "My strength and song is Yah",
          note: "Preserves the archaic shortened ending *-āṯ* without the expected first-person suffix *-î*.",
        },
        {
          witness: "Samaritan Pentateuch",
          reading: "עזי וזמרתי יה",
          dir: "rtl",
          translation: "My strength and my song is Yah",
          note: "Supplies the standard *-î* suffix explicitly for reader clarity, matching how later echoes smooth the line.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "βοηθὸς καὶ σκεπαστής",
          dir: "ltr",
          translation: "Helper and protector",
          note: "Renders *zimrāṯ* through the Semitic warrior-protection nuance rather than strictly musical song.",
        },
      ],
      verdict:
        "The slightly awkward MT form without *-î* is the older poetic reading, preserved precisely because scribes revered the hymn's antiquity. Both 'song' and 'protecting might' fit YHWH as victorious Deliverer.",
    },
    diagram: {
      kind: "meter",
      title: "Three Canonical Echoes of Exodus 15:2",
      rows: [
        {
          badge: "Exod 15:2",
          script: "עָזִּי וְזִמְרָת יָהּ",
          dir: "rtl",
          text: "First sung at the Red Sea after Egypt's chariots sank",
          barWeight: 3,
        },
        {
          badge: "Isa 12:2",
          script: "עָזִּי וְזִמְרָת יָהּ יְהוָה",
          dir: "rtl",
          text: "Re-sung in Isaiah's vision of the New Exodus salvation wells",
          barWeight: 4,
        },
        {
          badge: "Ps 118:14",
          script: "עָזִּי וְזִמְרָת יָהּ",
          dir: "rtl",
          text: "Chanted by Passover pilgrims entering Jerusalem in Jesus' week",
          barWeight: 3,
        },
      ],
      takeaway:
        "Every time Israel celebrated a fresh rescue, it reached back to the exact words of Moses' sea-shore hymn—keeping *yǝšûʿāh* (salvation) ringing forward across a millennium.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 15:2, tap the Hebrew word for 'salvation'—the exact root noun that shares its consonants with the Hebrew name Yeshua (Jesus).",
      targetStrongs: "H3444",
      explanation:
        "Spot on! `יְשׁוּעָה` (*yǝšûʿāh*, H3444) means 'salvation, deliverance.' It appears right at the turning point of the hymn: 'He has become my salvation.'",
    },
  },

  // 47. EXO 15:11-18
  "sch-w7-exo-15-mi-kamoka": {
    focalVerse: { bookCode: "EXO", chapter: 15, verse: 13 },
    discoveryHook:
      "The second half of the Song of the Sea erupts with a defiant question that echoed through Israelite worship for over three thousand years: 'Who is like You among the gods, O LORD?' Immediately afterward, the poem joins two cornerstone covenant words—*ḥeseḏ* and *gāʾal*—to describe rescue not as a cold jailbreak, but as kinsman love leading the family home.",
    grammarPoints: [
      {
        tag: "Rhetorical Interrogative · Mî-ḵāmōḵāh",
        detail:
          "`מִי־כָמֹכָה` (*mî-ḵāmōḵāh*) repeats the preposition with a rare archaic long suffix, challenging every rival deity of Egypt and Canaan without pausing for an answer.",
      },
      {
        tag: "Kinsman-Redeemer · Gāʾal (H1350)",
        detail:
          "The verb `גָּאַל` (*gāʾal*) belongs to family law: a close relative who buys back enslaved kin and defends their honor. Pairing it with `חֶסֶד` (*ḥeseḏ*, H2617) casts the Exodus as family loyalty in action.",
      },
      {
        tag: "Eternal Reign Formula · v. 18",
        detail:
          "`יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד` (*YHWH yimlōḵ lǝʿōlām wāʿeḏ*) crowns the poem with kingship over every age, later echoed in Revelation 15:3 around the crystal sea.",
      },
    ],
    cognates: [
      {
        language: "Ugaritic",
        term: "bʿl mlk",
        meaning: "Baal enthroned as king (Exodus 15 subverts Canaanite storm-god kingship hymns)",
      },
    ],
    witnessCard: {
      verseRef: "Exo 15:11",
      cruxTitle: "Among the 'Gods' or 'Mighty Ones'?",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "בָּאֵלִם יְהוָה",
          dir: "rtl",
          translation: "Among the gods, O LORD",
          note: "Uses the plural *ʾēlîm* ('gods/divine beings'), directly mocking Egypt's defeated pantheon.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "ἐν θεοῖς κύριε",
          dir: "ltr",
          translation: "Among the gods, Lord",
          note: "Follows the plain sense of *ʾēlîm* as rival deities in the ancient heavenly-council idiom.",
        },
        {
          witness: "Targum Onkelos",
          reading: "מַן כְּוָתָךְ יְיָ",
          dir: "rtl",
          translation: "Who is like You, LORD?",
          note: "Paraphrases away the plural *ʾēlîm* ('besides You there is no God') to guard against any polytheistic misunderstanding.",
        },
      ],
      verdict:
        "Exodus 15:11 does not affirm polytheism; it uses standard ANE royal polemic to declare YHWH utterly incomparable. The Targum's softening highlights how fiercely monotheistic later Aramaic readers remained.",
    },
    diagram: {
      kind: "chiasm",
      title: "From Egypt's Defeat to YHWH's Eternal Throne (Exod 15:11–18)",
      lines: [
        { tier: "A", indent: 0, ref: "Exo 15:11", text: "Incomparable YHWH: 'Who is like You among the gods?'" },
        { tier: "B", indent: 1, ref: "Exo 15:12", text: "Earth swallows pursuing enemies under Your right hand" },
        { tier: "C", indent: 2, ref: "Exo 15:13", text: "Loving devotion leads the redeemed people toward Your holy dwelling", isPivot: true },
        { tier: "B′", indent: 1, ref: "Exo 15:14-16", text: "Nations melt in dread as Your people pass safely by" },
        { tier: "A′", indent: 0, ref: "Exo 15:17-18", text: "Planted on Your sanctuary mountain—YHWH reigns forever" },
      ],
      takeaway:
        "The victory hymn does not peak at drowned enemies; its tender center is God leading His redeemed family gently by *ḥeseḏ* toward home.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew expression from Exodus 15:11–18 to its core meaning in the hymn.",
      pairs: [
        { left: "mî-ḵāmōḵāh (מִי־כָמֹכָה)", right: "Who is like You? (incomparability shout)" },
        { left: "gāʾal (גָּאַל, H1350)", right: "Redeemed as a kinsman-protector" },
        { left: "ḥeseḏ (חֶסֶד, H2617)", right: "Steadfast covenant love guiding Israel" },
        { left: "lǝʿōlām wāʿeḏ (לְעֹלָם וָעֶד)", right: "Forever and ever (eternal reign)" },
      ],
      explanation:
        "Well done! The hymn moves from unmatched glory (*mî-ḵāmōḵāh*) through kinsman rescue (*gāʾal* + *ḥeseḏ*) to unending kingship (*lǝʿōlām wāʿeḏ*).",
    },
  },

  // 48. EXO 17:8-16
  "sch-w7-exo-17-nissi": {
    focalVerse: { bookCode: "EXO", chapter: 17, verse: 15 },
    discoveryHook:
      "When Amalek ambushes Israel at Rephidim, Moses leaves his sword at camp and climbs the ridge lifting God's staff. Below, Joshua fights in the dust; above, Aaron and Hur brace Moses' weary arms on a stone. Afterward, Moses builds the first named altar in Exodus and gives God a battlefield title: YHWH-Nissî, the LORD is my banner.",
    grammarPoints: [
      {
        tag: "Military Standard · Nēs (H5251)",
        detail:
          "`נֵס` (*nēs*) denotes a tall rally pole or signal banner hoisted on high ground so scattered troops could spot their commander's position through dust and panic.",
      },
      {
        tag: "Steady Hands · ʾĔmûnāh (H530)",
        detail:
          "Moses' hands (`יָדָיו`, H3027) are propped steady with `אֱמוּנָה` (*ʾĕmûnāh*, v. 12)—literally 'firmness/faithfulness,' the same word describing God's own dependability elsewhere in Torah.",
      },
      {
        tag: "First Written Scroll · Sēper (v. 14)",
        detail:
          "This battle contains the Bible's first explicit command to 'write this in a scroll' (`כְּתֹב זֹאת זִכָּרוֹן בַּסֵּפֶר`), turning fleeting victory into lasting covenant memory.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "šurinnu",
        meaning: "tall cultic battle standard raised above ancient Near Eastern army camps",
      },
      {
        language: "Egyptian",
        term: "nome standards",
        meaning: "high wooden poles topped with emblems carried ahead of marching Egyptian divisions",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Rallying Pole Thread Across Scripture",
      pairs: [
        {
          leftWord: "נִסִּי",
          leftTranslit: "nissî",
          leftRoots: "נ-ס-ס",
          leftGloss: "My Banner (Exo 17:15)",
          rightWord: "נֵס",
          rightTranslit: "nēs",
          rightRoots: "נ-ס-ס",
          rightGloss: "Bronze serpent pole (Num 21:8) & Signal (Isa 11:10)",
          relation: "Same root lifted high",
          dir: "rtl",
        },
      ],
      takeaway:
        "From Rephidim's hilltop staff to the bronze serpent pole to Isaiah's Root of Jesse, *nēs* marks the lifted sign that gathers panicked people into victory.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 17:15, tap the Hebrew word meaning 'my banner / rallying standard' that forms the title of Moses' new altar.",
      targetStrongs: "H5251",
      explanation:
        "Yes! `נִסִּי` (from `נֵס`, *nēs*, H5251) means 'banner, signal pole, standard.' Moses named the altar *YHWH-Nissî*—declaring God Himself was the rallying point above the valley.",
    },
  },

  // 49. EXO 19:3-6
  "sch-exo-19-segullah": {
    focalVerse: { bookCode: "EXO", chapter: 19, verse: 5 },
    discoveryHook:
      "Before God speaks a single word of the Ten Commandments in Exodus 20, He defines who freed slaves already are in His sight. Borrowing rare royal palace vocabulary, He calls Israel His *sǝgullāh*—not state property collected as taxes, but the King's personal heirloom chest. Grace identity always comes before covenant duty.",
    grammarPoints: [
      {
        tag: "Royal Heirloom · Sǝgullāh (H5459)",
        detail:
          "`סְגֻלָּה` (*sǝgullāh*) marks a monarch's private, hand-selected treasure distinct from the public treasury. Israel's value rests on royal affection, never sheer size.",
      },
      {
        tag: "Priestly Vocation · Mamlekeṯ Kōhănîm",
        detail:
          "In verse 6, `מַמְלֶכֶת כֹּהֲנִים` ('kingdom of priests') makes the entire nation mediators between YHWH and the watching world—later applied to the church in 1 Peter 2:9.",
      },
      {
        tag: "Infinitive Absolute · Šāmōaʿ Tišmǝʿû",
        detail:
          "Verse 5 intensifies the condition with doubled verb Hebrew (`שָׁמוֹעַ תִּשְׁמְעוּ`, 'hearing you shall hear')—calling for wholehearted, attentive obedience rather than hollow compliance.",
      },
    ],
    cognates: [
      {
        language: "Akkadian (Alalakh / Ugarit)",
        term: "sikiltu / sglt",
        meaning: "a king's private personal treasure or specially prized vassal ally",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Grace Before Law at Sinai (Exod 19:3–6)",
      lines: [
        { tier: "A", indent: 0, ref: "Exo 19:3", text: "Speak to the house of Jacob and sons of Israel" },
        { tier: "B", indent: 1, ref: "Exo 19:4", text: "You saw My rescue: carried on eagles' wings to Myself" },
        { tier: "C", indent: 2, ref: "Exo 19:5", text: "My personal treasured possession (sǝgullāh)—for the whole earth is Mine", isPivot: true },
        { tier: "B′", indent: 1, ref: "Exo 19:6a", text: "A kingdom of priests and a holy nation for Me" },
        { tier: "A′", indent: 0, ref: "Exo 19:6b", text: "These are the words you are to speak to the Israelites" },
      ],
      takeaway:
        "Notice the frame: the whole earth already belongs to God, yet He singles out rescued slaves as His private treasure so they can serve as priests to the world.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Sinai covenant term to its royal ancient Near Eastern or biblical nuance.",
      pairs: [
        { left: "sǝgullāh (H5459)", right: "A king's private, hand-picked heirloom treasure" },
        { left: "mamlekeṯ kōhănîm", right: "A nation mediating God's light to the world" },
        { left: "šāmōaʿ tišmǝʿû", right: "Emphatic 'truly listen and obey'" },
        { left: "gôy qāḏôš (H6918)", right: "A nation set apart for God's distinct character" },
      ],
      explanation:
        "Exact match! Together these terms prove Sinai's vocation was never dreary isolation, but royal belonging meant to bless every nation on earth.",
    },
  },

  // 50. EXO 20:1-7
  "sch-w6-exo-20-shaw": {
    focalVerse: { bookCode: "EXO", chapter: 20, verse: 7 },
    discoveryHook:
      "Most readers shrink the Third Commandment to avoiding profanity, yet the original Hebrew hits far closer to the bone. The verb is *nāśāʾ*—to lift, carry, or wear—the exact verb used when Aaron carries Israel's names over his heart on his golden breastpiece. Wearing God's family name while living falsely empties it of honor before watching nations.",
    grammarPoints: [
      {
        tag: "Carry / Bear · Nāśāʾ (H5375)",
        detail:
          "`לֹא תִשָּׂא` (*lōʾ ṯiśśāʾ*) means 'do not carry/bear/lift up.' Compare Numbers 6:27, where the priests literally 'put' YHWH's name on Israel like a royal family badge.",
      },
      {
        tag: "Emptiness / Fraud · Laš-Šāwʾ (H7723)",
        detail:
          "`שָׁוְא` (*šāwʾ*) covers falsehood, deceit, vanity, and hollow oaths. Bearing YHWH's name *laš-šāwʾ* means misrepresenting His character through hypocrisy, broken vows, or empty magic.",
      },
      {
        tag: "Piel Warning · Lōʾ Yǝnaqqeh (H5352)",
        detail:
          "The doubled warning repeats `שָׁוְא` at both ends of verse 7, declaring God will never treat misrepresented holiness as harmless.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "šumu našû",
        meaning: "to invoke or bear a deity's name in solemn legal oaths and treaty loyalty",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 20:7, tap the Hebrew verb traditionally rendered 'take' that literally means 'carry, lift, or bear'—like a priest wearing a royal badge.",
      targetStrongs: "H5375",
      explanation:
        "Exactly right! `נָשָׂא` (*nāśāʾ*, H5375) reframes the Third Commandment around reputation and integrity: every member of God's people carries His name into the world.",
    },
  },

  // 51. EXO 20:8-11
  "sch-w7-exo-20-sabbath": {
    focalVerse: { bookCode: "EXO", chapter: 20, verse: 8 },
    discoveryHook:
      "Put the two versions of the Sabbath commandment side by side and a breathtaking theological stereo effect snaps into focus. Exodus 20 commands Israel to *remember* the Sabbath because God rested after Creation. Forty years later, Deuteronomy 5 commands them to *guard* it because God liberated them from Egyptian slavery. Every seventh day celebrates both worlds made and people freed.",
    grammarPoints: [
      {
        tag: "Infinitive Absolute · Zāḵôr (H2142)",
        detail:
          "`זָכוֹר` (*zāḵôr*) serves as an emphatic command: 'Make a point of remembering!' In Hebrew thought, remembering drives concrete faithful action, not passive nostalgia.",
      },
      {
        tag: "Social Breadth · Gēr (H1616)",
        detail:
          "Verse 10 extends rest far past free male landowners to sons, daughters, servants, livestock, and the resident immigrant (`גֵּר`). No ancient empire legislated weekly rest for the vulnerable.",
      },
      {
        tag: "Cosmic Rest · Wayyānaḥ (H5117)",
        detail:
          "Exodus 20:11 uses *nûaḥ* ('settled/rested in peace') rather than Genesis 2:2's *šāḇaṯ* ('ceased'), portraying God enthroned over a complete, harmonious cosmos.",
      },
    ],
    witnessCard: {
      verseRef: "Exo 20:8 // Deu 5:12",
      cruxTitle: "Twin Commands: Remember Creation vs. Guard Liberation",
      columns: [
        {
          witness: "Exodus 20:8 (MT)",
          reading: "זָכוֹר אֶת־יוֹם הַשַּׁבָּת",
          dir: "rtl",
          translation: "Remember the Sabbath day",
          note: "Grounds weekly rest in God's six-day creation and seventh-day rest (Exo 20:11).",
        },
        {
          witness: "Deuteronomy 5:12 (MT)",
          reading: "שָׁמוֹר אֶת־יוֹם הַשַּׁבָּת",
          dir: "rtl",
          translation: "Observe/guard the Sabbath day",
          note: "Grounds weekly rest in freeing Israel from forced labor in Egypt (Deu 5:15).",
        },
        {
          witness: "4QDeut-n (Qumran)",
          reading: "שמור ... כי ששת ימים",
          dir: "rtl",
          translation: "Guard ... for in six days",
          note: "A Dead Sea Scrolls liturgical copy merges *both* Creation and Exodus reasons inside one devotional text.",
        },
      ],
      verdict:
        "Tradition summed up the stereo harmony in a classic saying: 'Remember' and 'Guard' were spoken in a single breath—uniting Creation theology and Exodus justice into one weekly rhythm.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew Sabbath term to its distinct role in Exodus 20 and Deuteronomy 5.",
      pairs: [
        { left: "zāḵôr (זָכוֹר, H2142)", right: "Remember the Sabbath (Exodus 20 — Creation)" },
        { left: "šāmôr (שָׁמוֹר, H8104)", right: "Guard/keep the Sabbath (Deut 5 — Liberation)" },
        { left: "gēr (גֵּר, H1616)", right: "Resident foreigner protected under Sabbath rest" },
        { left: "nûaḥ (נוּחַ, H5117)", right: "Settled, peaceful rest (Exo 20:11)" },
      ],
      explanation:
        "Clean sweep! The Sabbath bridges Creation order, Exodus mercy, and radical protection for immigrants and laborers.",
    },
  },

  // 52. EXO 24:1-11
  "sch-w6-exo-24-dam-berith": {
    focalVerse: { bookCode: "EXO", chapter: 24, verse: 8 },
    discoveryHook:
      "Exodus 24 seals the Sinai covenant with one of the most startling meals in all of Scripture. Moses splashes half the sacrifice blood on the altar and half on the people, crying out a phrase Jesus will echo at the Last Supper: 'the blood of the covenant.' Immediately afterward, Israel's elders climb the mountain, behold heaven's sapphire pavement, and eat dinner safely in God's presence.",
    grammarPoints: [
      {
        tag: "Covenant Blood · Dam Hab-Bǝrîṯ",
        detail:
          "`דַּם־הַבְּרִית` joins `דָּם` (H1818) and `בְּרִית` (H1285) in a tight construct chain. Splitting the blood between altar and crowd binds both God and Israel in one unbreakable pledge.",
      },
      {
        tag: "Vision Verb Shift · Ḥāzāh (H2372)",
        detail:
          "Verse 10 uses the everyday verb `רָאָה` (*rāʾāh*, 'saw'), while verse 11 shifts to poetic `חָזָה` (*ḥāzāh*, 'beheld in vision'), highlighting the awe-filled, reverent nature of the encounter.",
      },
      {
        tag: "Sapphire Pavement · Libnaṯ Has-Sappîr",
        detail:
          "Hebrew `סַפִּיר` (*sappîr*) designates deep indigo lapis lazuli—resembling a clear, star-flecked sky throne floor beneath God's feet, echoed later in Ezekiel 1:26 and Revelation 4:3.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "uqnû",
        meaning: "precious lapis lazuli stone imported from Afghanistan, associated with royal sky-palaces",
      },
      {
        language: "Ugaritic / Aramaic",
        term: "ḥzy",
        meaning: "to behold prophetically or witness a divine vision (cognate of Hebrew ḥāzāh)",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Ascent, Blood Seal, and Peace Meal (Exod 24:1–11)",
      lines: [
        { tier: "A", indent: 0, ref: "Exo 24:1-2", text: "Summons up Sinai: Moses, Aaron, Nadab, Abihu, and 70 elders" },
        { tier: "B", indent: 1, ref: "Exo 24:3", text: "People pledge: 'All the LORD has spoken we will do'" },
        { tier: "C", indent: 2, ref: "Exo 24:6-8", text: "Altar & people united by dam hab-bǝrîṯ ('blood of the covenant')", isPivot: true },
        { tier: "B′", indent: 1, ref: "Exo 24:9-10", text: "Elders ascend and see lapis lazuli clear as heaven itself" },
        { tier: "A′", indent: 0, ref: "Exo 24:11", text: "Safe in God's presence: they beheld Him, ate, and drank" },
      ],
      takeaway:
        "The goal of Sinai's blood sacrifice is never endless fear at the base of the mountain—it is sitting safely at the King's table in covenant peace.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 24:8, tap the Hebrew noun for 'covenant' that joins with 'blood' to form the exact phrase Jesus echoes in Matthew 26:28.",
      targetStrongs: "H1285",
      explanation:
        "Yes! `בְּרִית` (*bǝrîṯ*, H1285) completes `דַּם־הַבְּרִית`—the 'blood of the covenant' that Jesus fulfills in the New Covenant cup.",
    },
  },

  // 53. EXO 25:8-9
  "sch-exo-25-mishkan": {
    focalVerse: { bookCode: "EXO", chapter: 25, verse: 8 },
    discoveryHook:
      "Before fifteen chapters of gold clasps, acacia planks, and crimson curtains begin, God reveals the entire purpose of the Tabernacle in one sweeping sentence. Make a sanctuary for Me, so that I may *dwell* among them. The noun for Tabernacle and the verb for dwelling share the very same Hebrew root—portraying a God who moves His own tent straight into the center of Israel's camp.",
    grammarPoints: [
      {
        tag: "Shared Root · Š-K-N",
        detail:
          "`מִשְׁכָּן` (*miškān*, H4908, 'Tabernacle') and `שָׁכַן` (*šākan*, H7931, 'dwell/settle') come from the same three-consonant root, later birthing the Jewish word *Shekinah* for God's glorious presence.",
      },
      {
        tag: "Preposition of Nearness · Bǝṯôḵām",
        detail:
          "God does not say 'above them' or 'beyond the valley.' `בְּתוֹכָם` (*bǝṯôḵām*) means literally 'right in their midst'—amid dusty tents, crying babies, and human frailty.",
      },
      {
        tag: "Heavenly Blueprint · Taḇnîṯ (H8403)",
        detail:
          "Verse 9 commands Israel to build according to the `תַּבְנִית` (*taḇnîṯ*, pattern/model) shown on the mountain—making the earthly tent a miniature echo of heaven's throne room (cf. Hebrews 8:5).",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "maškanu",
        meaning: "a dwelling tent, encampment, or temporary shelter—matching Israel's wilderness Tabernacle",
      },
      {
        language: "Ugaritic",
        term: "škn",
        meaning: "to reside, pitch camp, or settle permanently in a sanctuary",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Root Harmony: Camping Right Among Us",
      pairs: [
        {
          leftWord: "מִשְׁכָּן",
          leftTranslit: "miškān",
          leftRoots: "ש-כ-ן",
          leftGloss: "Tabernacle (dwelling tent)",
          rightWord: "שָׁכַנְתִּי",
          rightTranslit: "šāḵantî",
          rightRoots: "ש-כ-ן",
          rightGloss: "I will dwell right in their midst",
          relation: "Noun ↔ Verb echo",
          dir: "rtl",
        },
        {
          leftWord: "שָׁכַן",
          leftTranslit: "šākan (Heb)",
          leftRoots: "S-K-N",
          leftGloss: "Settle / pitch tent (Exo 25:8)",
          rightWord: "ἐσκήνωσεν",
          rightTranslit: "eskēnōsen (Grk)",
          rightRoots: "S-K-N",
          rightGloss: "Pitched His tent among us (John 1:14)",
          relation: "Sonic Greek mirror",
          dir: "ltr",
        },
      ],
      takeaway:
        "John deliberately picks the Greek verb *eskēnōsen*—even sharing the exact *S-K-N* consonants with Hebrew *šākan*—to announce that Jesus is the living Tabernacle in human flesh.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Tabernacle term from Exodus 25:8–9 to its precise meaning.",
      pairs: [
        { left: "miqdāš (H4720)", right: "Sanctuary / sacred set-apart space" },
        { left: "šākan (H7931)", right: "To dwell, settle, or pitch a tent" },
        { left: "miškān (H4908)", right: "Tabernacle (place of God's dwelling)" },
        { left: "taḇnîṯ (H8403)", right: "Heavenly pattern or architectural blueprint" },
      ],
      explanation:
        "Nicely matched! Every golden ring and woven curtain served one warm goal: holy God living *bǝṯôḵām*—right in the middle of His people.",
    },
  },

  // 54. EXO 25:17-22
  "sch-w7-exo-25-kapporeth": {
    focalVerse: { bookCode: "EXO", chapter: 25, verse: 22 },
    discoveryHook:
      "Resting directly on top of the Ark containing the Ten Commandments sat a solid-gold lid called the *kappōreṯ*. When Jewish scholars in Alexandria translated it into Greek, they chose the rare word *hilastērion*—the exact word Paul later stamps straight onto Jesus in Romans 3:25. Atonement literally stood between God's radiant holiness and the law humanity broke.",
    grammarPoints: [
      {
        tag: "Atonement Cover · Kappōreṯ (H3727)",
        detail:
          "Derived from `כָּפַר` (*kāpar*, purge/cover/ransom), `כַּפֹּרֶת` (*kappōreṯ*) names both the Ark's physical lid and its saving purpose—making 'place of atonement' sharper than 'mercy seat.'",
      },
      {
        tag: "Exact Footprint",
        detail:
          "At 2.5 by 1.5 cubits, the gold cover matched the Ark box exactly. Above it, two cherubim spread their wings and looked down toward the blood-sprinkled spot where God promised to meet Moses.",
      },
      {
        tag: "Meeting Verb · Nōʿaḏtî (H3259)",
        detail:
          "In verse 22, God promises `וְנוֹעַדְתִּי` (*wǝ-nōʿaḏtî*, 'I will meet by appointment with you')—the exact root behind *ʾŌhel Môʿēḏ*, the Tent of Meeting.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "kuppuru",
        meaning: "to ritually wipe clean, scrub off, or purify a sacred temple space",
      },
      {
        language: "Arabic",
        term: "kafara",
        meaning: "to cover over or conceal (preserving one nuance alongside Akkadian 'wipe clean')",
      },
    ],
    witnessCard: {
      verseRef: "Exo 25:17, 22 // Rom 3:25",
      cruxTitle: "From Golden Lid to Living Christ",
      columns: [
        {
          witness: "MT (Exodus 25:17)",
          reading: "כַּפֹּרֶת זָהָב טָהוֹר",
          dir: "rtl",
          translation: "An atonement-cover of pure gold",
          note: "Solid hammered gold placed directly over the stone tablets of the Testimony inside the Holy of Holies.",
        },
        {
          witness: "LXX (Exodus 25:17)",
          reading: "ἱλαστήριον ἐπίθεμα",
          dir: "ltr",
          translation: "A propitiatory cover",
          note: "Translators coin *hilastērion*—linking mercy, cleansing, and the place where God turns away wrath.",
        },
        {
          witness: "Paul (Romans 3:25)",
          reading: "προέθετο ὁ θεὸς ἱλαστήριον",
          dir: "ltr",
          translation: "God presented Him as a hilastērion",
          note: "Uses the identical Greek noun to proclaim Jesus Himself as the true meeting place of justice and mercy.",
        },
      ],
      verdict:
        "Tracing *kappōreṯ* to *hilastērion* turns a furniture diagram into one of the Bible's clearest portraits of the Cross.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 25:22, tap the Hebrew noun for 'mercy seat / atonement cover'—the exact gold lid that the LXX renders *hilastērion*.",
      targetStrongs: "H3727",
      explanation:
        "Got it! `כַּפֹּרֶת` (*kappōreṯ*, H3727) is where YHWH promised, 'I will meet with you and speak with you above the atonement cover.'",
    },
  },

  // 55. EXO 28:29-38
  "sch-w7-exo-28-holiness": {
    focalVerse: { bookCode: "EXO", chapter: 28, verse: 38 },
    discoveryHook:
      "Israel's High Priest walked into the sanctuary carrying his whole nation twice over—their names engraved over his heart in love and resting on his shoulders in strength. Even more remarkable was the pure-gold plate gleaming across his forehead: 'Holy to the LORD.' Because he wore that engraving, he bore the flaws inside Israel's very worship so their imperfect gifts stood accepted.",
    grammarPoints: [
      {
        tag: "Bearing Guilt · Nāśāʾ ʿĀwōn",
        detail:
          "Verse 38 uses `נָשָׂא אֶת־עֲוֹן` ('bear the iniquity')—meaning the High Priest absorbs and removes the blemishes tainting Israel's own consecrated offerings (`הַקֳּדָשִׁים`).",
      },
      {
        tag: "Unbroken Intercession · Tāmîḏ (H8548)",
        detail:
          "`תָּמִיד` ('continually/always') appears in verses 29, 30, and 38. Acceptance before God never depended on a brief lucky mood; it stayed continuously represented.",
      },
      {
        tag: "Engraved Like a Signet · Pittûḥê Ḥōṯām",
        detail:
          "Both the tribal gemstones and the forehead plate `קֹדֶשׁ לַיהוָה` were carved with signet-seal craftsmanship, marking Israel permanently as God's own royal property.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "kunukku",
        meaning: "engraved royal cylinder seal bearing a king's official mark of ownership",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each piece of High Priestly vestment theology in Exodus 28 to what it signified.",
      pairs: [
        { left: "12 stones over the heart (v. 29)", right: "Israel continually carried in affection" },
        { left: "Urim and Thummim (v. 30)", right: "Discernment and covenant judgment carried before God" },
        { left: "Qōḏeš la-YHWH gold plate (v. 36)", right: "Dedicated holiness bearing flawed gifts into favor" },
        { left: "tāmîḏ (H8548)", right: "Continual, uninterrupted standing before YHWH" },
      ],
      explanation:
        "Sharp eye! Aaron's garments preached the gospel visually centuries before Jesus stepped in as our unbroken High Priest.",
    },
  },

  // 56. EXO 31:1-11
  "sch-w7-exo-31-bezalel": {
    focalVerse: { bookCode: "EXO", chapter: 31, verse: 3 },
    discoveryHook:
      "Ask most readers who becomes the very first person in the Bible explicitly 'filled with the Spirit of God,' and they guess Moses, Abraham, or a prophet. Surprise: it is Bezalel, a goldsmith, stone-cutter, and woodcarver. Notice the three gifts the Spirit pours into his hands—wisdom, understanding, and knowledge—the exact trio Proverbs 3:19 says God used to build the cosmos.",
    grammarPoints: [
      {
        tag: "Creation Trio · Ḥoḵmāh / Tǝḇûnāh / Daʿaṯ",
        detail:
          "Verse 3 pairs `חָכְמָה` (H2451, wisdom/skill), `תְּבוּנָה` (H8394, understanding/insight), and `דַּעַת` (H1847, knowledge). Building the miniature cosmos of the Tabernacle requires Creator-like craft.",
      },
      {
        tag: "Theomorphic Name · Beṣalʾēl",
        detail:
          "`בְּצַלְאֵל` literally means 'In the shadow/protection of God'—and his partner `אָהֳלִיאָב` (*ʾOhŏlîʾāḇ*) means 'My Father's tent.' Even the craftsmen's names echo sanctuary shelter.",
      },
      {
        tag: "Wise-Hearted · Ḥăḵam-Lēḇ (v. 6)",
        detail:
          "In Hebrew thought, craftsmanship is never mindless labor—God puts wisdom straight into the *lēḇ* (mind/heart) of every artisan working together.",
      },
    ],
    cognates: [
      {
        language: "Egyptian",
        term: "ḥmww",
        meaning: "skilled master artisan working in gold, inlay, and sacred temple carpentry",
      },
      {
        language: "Ugaritic",
        term: "kṯr w-ḫss",
        meaning: "the wise-handed divine craftsman (showing ANE reverence for high artistry)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 31:3, tap the Hebrew noun for 'Spirit' in the Bible's very first account of a person being filled with the Spirit of God.",
      targetStrongs: "H7307",
      explanation:
        "Yes! `רוּחַ` (*rûaḥ*, H7307) hovers over Creation in Genesis 1:2—and here fills an artist's hands to build God's sanctuary home.",
    },
  },

  // 57. EXO 33:14-20
  "sch-exo-33-panim": {
    focalVerse: { bookCode: "EXO", chapter: 33, verse: 19 },
    discoveryHook:
      "Classical Hebrew has no abstract word for 'presence.' Whenever Scripture speaks of God's Presence, it literally says His *faces*—using the always-plural noun *pānîm*. That sets up an electrifying paradox in Exodus 33: God promises His Face will travel right beside Moses to give him rest, yet warns no mortal can survive seeing His unveiled Face. In answer to Moses' bold request to see His glory, God unveils His goodness and proclaims His Name.",
    grammarPoints: [
      {
        tag: "Plural Presence · Pānîm (H6440)",
        detail:
          "`פָּנִים` (*pānîm*) is morphologically always plural, yet refers to a single face or personal presence. God's 'Presence going with you' means His attentive, turned Face.",
      },
      {
        tag: "Glory = Goodness · Ṭûḇ (H2898)",
        detail:
          "Moses begs to see God's `כָּבוֹד` (*kāḇôḏ*, glory, v. 18); God replies by passing `כָּל־טוּבִי` (*kol-ṭûḇî*, 'all My goodness') before him—defining supreme glory through moral beauty.",
      },
      {
        tag: "Sovereign Mercy Echo",
        detail:
          "`וְחַנֹּתִי אֶת־אֲשֶׁר אָחֹן` uses an emphatic cognate repetition ('I will be gracious to whom I am gracious'), later cited by Paul in Romans 9:15 to underscore free, uncoerced grace.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "pānu",
        meaning: "face, front, presence (e.g., *ina pān šarri* = 'in the presence/face of the king')",
      },
      {
        language: "Ugaritic",
        term: "pnm",
        meaning: "face, countenance (always plural in form, paralleling Hebrew pānîm)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew term in Exodus 33:14–20 to its theological revelation.",
      pairs: [
        { left: "pānîm (פָּנִים, H6440)", right: "Literally 'face(s)' — God's personal Presence" },
        { left: "wahanīḥōṯî (H5117)", right: "Promise of rest traveling with God's Presence" },
        { left: "ṭûḇ (טוּב, H2898)", right: "All My goodness — how God answers Moses' request" },
        { left: "ḥānan (חָנַן, H2603)", right: "Free, sovereign graciousness and favor" },
      ],
      explanation:
        "Spot on! God refuses to overwhelm Moses with raw unshielded majesty, choosing instead to reveal His radiant goodness and free mercy.",
    },
  },

  // 58. EXO 34:1-10
  "sch-exo-34-chesed": {
    focalVerse: { bookCode: "EXO", chapter: 34, verse: 6 },
    discoveryHook:
      "Immediately after Israel's golden-calf betrayal, God delivers the most quoted speech in the entire Old Testament. Rather than flashing raw lightning, He preaches His own character credo: compassionate, gracious, slow to anger, abounding in steadfast love and faithfulness. Psalms, prophets, and post-exilic prayers reach back to these exact words again and again whenever they plead for mercy.",
    grammarPoints: [
      {
        tag: "Womb-Love · Raḥûm (H7349)",
        detail:
          "`רַחוּם` (*raḥûm*) derives from `רֶחֶם` (*reḥem*, 'womb')—portraying visceral, protective compassion like a mother fiercely cradling a helpless newborn.",
      },
      {
        tag: "Covenant Anchor · Ḥeseḏ Wǝʾĕmeṯ",
        detail:
          "`חֶסֶד וֶאֱמֶת` (*ḥeseḏ wǝ-ʾĕmeṯ*) functions almost as a hendiadys: 'unbreakable, faithful covenant love.' John 1:14 translates this exact pair as 'grace and truth' dwelling in Christ.",
      },
      {
        tag: "Asymmetric Mercy vs. Justice · v. 7",
        detail:
          "Notice the stunning ratio: loyal love multiplies to a *thousand* generations, while accountability for unrepentant sin extends only to the third and fourth.",
      },
    ],
    cognates: [
      {
        language: "Akkadian / Ugaritic",
        term: "rēmu / rḥm",
        meaning: "womb; tenderness and merciful compassion extended by a loving parent or sovereign",
      },
      {
        language: "Aramaic",
        term: "raḥmān",
        meaning: "the Merciful One (direct cognate of raḥûm)",
      },
    ],
    witnessCard: {
      verseRef: "Exo 34:6 // John 1:14",
      cruxTitle: "Hebrew Ḥeseḏ Wǝʾĕmeṯ Becomes Greek Grace and Truth",
      columns: [
        {
          witness: "MT (Exodus 34:6)",
          reading: "וְרַב־חֶסֶד וֶאֱמֶת",
          dir: "rtl",
          translation: "Abounding in loving devotion and faithfulness",
          note: "Israel's foundational self-disclosure of YHWH's name, echoed in Ps 86:15, 103:8, 145:8, Joel 2:13, and Jonah 4:2.",
        },
        {
          witness: "LXX (Exodus 34:6)",
          reading: "πολυέλεος καὶ ἀληθινός",
          dir: "ltr",
          translation: "Full of mercy and truthful",
          note: "Renders *ḥeseḏ* with *eleos* (mercy) and *ʾĕmeṯ* with *alēthinos* (true/reliable).",
        },
        {
          witness: "John 1:14 (Gospel)",
          reading: "πλήρης χάριτος καὶ ἀληθείας",
          dir: "ltr",
          translation: "Full of grace and truth",
          note: "Upgrades the classic Greek rendering of *ḥeseḏ* to *charis* (grace), identifying Jesus as Exodus 34 walking in flesh.",
        },
      ],
      verdict:
        "When John says the Word pitched His tent 'full of grace and truth,' every Sinai-literate reader recognizes God's Exodus 34 self-portrait standing face to face with humanity.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 34:6, tap the Hebrew adjective for 'compassionate' that shares its root with the Hebrew word for 'womb.'",
      targetStrongs: "H7349",
      explanation:
        "Yes! `רַחוּם` (*raḥûm*, H7349) leads God's self-description, anchoring His covenant mercy in tender, womb-deep compassion.",
    },
  },

  // 59. EXO 34:29-35
  "sch-w7-exo-34-qaran": {
    focalVerse: { bookCode: "EXO", chapter: 34, verse: 29 },
    discoveryHook:
      "If you have ever wondered why Michelangelo's famous marble statue of Moses sports two horns on his forehead, the culprit is one rare Hebrew verb in Exodus 34. The word *qāran* shares its consonants with *qeren*, meaning 'horn'—yet in poetry a horn also pictures radiating beams of dawn light. Ancient Greek and Jewish interpreters saw a glowing face; Jerome's Latin Vulgate read horns.",
    grammarPoints: [
      {
        tag: "Rare Denominative Verb · Qāran (H7160)",
        detail:
          "`קָרַן` (*qāran*) occurs only four times in the Hebrew Bible—three right here in vv. 29, 30, 35, and once in Ps 69:31. Here it describes Moses' skin sending out radiant shafts of glory.",
      },
      {
        tag: "Unaware Humility · Lōʾ Yāḏaʿ",
        detail:
          "True communion with God leaves zero vanity: Moses 'did not know' (`לֹא יָדַע`) his own face was blazing after forty days on the mountain.",
      },
      {
        tag: "Veil Rhythm · Masweh (H4533)",
        detail:
          "Verse 34 reveals the pattern: veil off when entering YHWH's presence, veil on after speaking to Israel. In 2 Corinthians 3:13–18, Paul interprets this veil as concealing a fading covenant glory—now replaced by unfading glory in Christ.",
      },
    ],
    witnessCard: {
      verseRef: "Exo 34:29",
      cruxTitle: "Radiant Beams vs. Horns: History of a Famous Translation Crux",
      columns: [
        {
          witness: "MT (Hebrew)",
          reading: "כִּי קָרַן עוֹר פָּנָיו",
          dir: "rtl",
          translation: "That the skin of his face shone/sent rays",
          note: "Compare Hab 3:4, where dual *qarnayim* ('horns') denotes blazing rays of light shooting from God's hand.",
        },
        {
          witness: "LXX (Greek)",
          reading: "δεδόξασται ἡ ὄψις",
          dir: "ltr",
          translation: "The appearance of his face was glorified",
          note: "Translates unmistakably as radiant glory—the reading Paul cites in 2 Corinthians 3:7.",
        },
        {
          witness: "Latin Vulgate (Jerome)",
          reading: "cornuta esset facies sua",
          dir: "ltr",
          translation: "His face was horned",
          note: "Jerome knew the Hebrew link to 'rays' in his commentary, yet chose the literal cognate *cornuta* in the Vulgate—inspiring medieval art and Michelangelo's Moses.",
        },
      ],
      verdict:
        "Hebrew poetry, the Septuagint, and the New Testament agree decisively: Moses' face radiated dazzling shafts of light, not physical horns.",
    },
    diagram: {
      kind: "wordplay",
      title: "One Root, Two Visual Images: Q-R-N",
      pairs: [
        {
          leftWord: "קֶרֶן",
          leftTranslit: "qeren",
          leftRoots: "ק-ר-ן",
          leftGloss: "Horn (power / Latin cornuta)",
          rightWord: "קָרַן",
          rightTranslit: "qāran",
          rightRoots: "ק-ר-ן",
          rightGloss: "Sent forth beams / shone (cf. Hab 3:4)",
          relation: "Noun → Radiant verb",
          dir: "rtl",
        },
      ],
      takeaway:
        "Think of rays shooting out like horns of dawn light: both *qeren* and *qāran* share the same consonants, explaining Jerome's famous Latin slip.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or term from the Exodus 34:29 crux to its exact rendering.",
      pairs: [
        { left: "MT: qāran (H7160)", right: "Sent out rays / shone brightly" },
        { left: "LXX: dedoxastai", right: "Was glorified (followed by Paul in 2 Cor 3)" },
        { left: "Vulgate: cornuta", right: "Horned (source of Michelangelo's sculpture)" },
        { left: "masweh (H4533)", right: "Veil worn after leaving God's presence" },
      ],
      explanation:
        "Brilliant detective work! One three-consonant Hebrew verb shaped a thousand years of European art history.",
    },
  },

  // 60. EXO 40:34-38
  "sch-w7-exo-40-kabod": {
    focalVerse: { bookCode: "EXO", chapter: 40, verse: 35 },
    discoveryHook:
      "Exodus opens under the crushing weight of Pharaoh's mud-bricks and closes under the radiant weight of God's glory. The word *kāḇôḏ* literally means 'heaviness'—and it fills the newly built Tabernacle so overwhelmingly that even Moses cannot step inside. That unresolved cliffhanger is the exact bridge into Leviticus 1:1, where God lovingly calls Moses back in.",
    grammarPoints: [
      {
        tag: "Heavyweight Glory · Kāḇôḏ (H3519)",
        detail:
          "`כְּבוֹד יְהוָה` (*kǝḇôḏ YHWH*) ties glory to tangible weight and authority—the blazing opposite of Pharaoh's hardened, 'heavy' (*kāḇēḏ*) heart earlier in Exodus.",
      },
      {
        tag: "Double Filling · Mālēʾ (H4390)",
        detail:
          "The verb `מָלֵא` ('filled') sounds twice in verses 34 and 35, echoing Genesis 1:28's mandate to fill the earth and foreshadowing Solomon's Temple (1 Ki 8:11) and Pentecost (Acts 2:4).",
      },
      {
        tag: "Public Sight · Lǝʿênê Kol-Bêṯ-Yiśrāʾēl",
        detail:
          "Verse 38 closes the book with daylight clarity: the cloud and fire shone 'before the eyes of the entire house of Israel' throughout every stage of their march.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "kabtu",
        meaning: "heavy, weighty, honored (paralleling the awesome presence of a sovereign deity)",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Cloud and Glory Enclosing the Tabernacle (Exod 40:34–35)",
      lines: [
        { tier: "A", indent: 0, ref: "Exo 40:34a", text: "The cloud covered the Tent of Meeting" },
        { tier: "B", indent: 1, ref: "Exo 40:34b", text: "The glory of the LORD filled the tabernacle" },
        { tier: "C", indent: 2, ref: "Exo 40:35a", text: "Moses was unable to enter the Tent of Meeting", isPivot: true },
        { tier: "B′", indent: 1, ref: "Exo 40:35b", text: "Because the cloud had settled on it" },
        { tier: "A′", indent: 0, ref: "Exo 40:35c", text: "And the glory of the LORD filled the tabernacle" },
      ],
      takeaway:
        "Exodus closes with a deliberate tension at the doorway: God has moved in, yet even Moses stands outside until Leviticus teaches how sinful people draw near.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Exodus 40:35, tap the Hebrew verb meaning 'settled/dwelt' that shares its exact three-consonant root with *miškān* (Tabernacle) and *Shekinah*.",
      targetStrongs: "H7931",
      explanation:
        "Right on target! `שָׁכַן` (*šākan*, H7931) describes the glory cloud taking up residence right over the Tent of Meeting.",
    },
  },

  // 61. LEV 1:1-9
  "sch-w6-lev-1-olah": {
    focalVerse: { bookCode: "LEV", chapter: 1, verse: 4 },
    discoveryHook:
      "Hebrew peels away every gloomy stereotype from Leviticus 1. The offering called 'burnt' is literally *ʿōlāh*—an 'ascension offering' that rises wholly upward to God as total surrender. Pressing a hand on its head means leaning your full body weight onto the substitute, and the resulting aroma is *rêaḥ nîḥōaḥ*—a calming, restful fragrance sharing its root with Noah.",
    grammarPoints: [
      {
        tag: "Ascension Offering · ʿŌlāh (H5930)",
        detail:
          "Built from `עָלָה` (*ʿālāh*, 'to go up'), the *ʿōlāh* pictures a gift ascending completely in smoke toward heaven—nothing held back for the worshiper.",
      },
      {
        tag: "Lean Full Weight · Sāmak (H5564)",
        detail:
          "In verse 4, `סָמַךְ` (*sāmak*) means 'to press/lean firmly,' not a light pat. It identifies the worshiper personally with the unblemished animal representing them.",
      },
      {
        tag: "Soothing Aroma · Rêaḥ Nîḥōaḥ",
        detail:
          "`רֵיחַ נִיחֹחַ` (v. 9) literally means 'aroma of calming rest.' The same phrase greets Noah's altar in Genesis 8:21 and reappears in Ephesians 5:2 for Christ's sacrifice.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Restful Smoke: Connecting Noah to Leviticus 1",
      pairs: [
        {
          leftWord: "נִיחֹחַ",
          leftTranslit: "nîḥōaḥ",
          leftRoots: "נ-ו-ח",
          leftGloss: "Soothing / pleasing aroma (Lev 1:9)",
          rightWord: "נֹחַ",
          rightTranslit: "Nōaḥ",
          rightRoots: "נ-ו-ח",
          rightGloss: "Rest / relief (Gen 5:29; 8:21)",
          relation: "Same root of peace",
          dir: "rtl",
        },
      ],
      takeaway:
        "Sacrifice in Leviticus is not about bribing an angry deity with smoke; it portrays restored rest and peaceful welcome before a holy God.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 1 sacrificial term to its vivid Hebrew root meaning.",
      pairs: [
        { left: "ʿōlāh (H5930)", right: "Ascension offering — rising wholly upward" },
        { left: "sāmak (H5564)", right: "Press/lean full weight onto the substitute" },
        { left: "tāmîm (H8549)", right: "Unblemished, whole, without defect" },
        { left: "rêaḥ nîḥōaḥ (H5207 + H7381)", right: "Soothing aroma of rest and acceptance" },
      ],
      explanation:
        "Every Hebrew root in Leviticus 1 breathes devotion, identification, and peace rather than cold ritual.",
    },
  },

  // 62. LEV 2:1-13
  "sch-w7-lev-2-salt": {
    focalVerse: { bookCode: "LEV", chapter: 2, verse: 13 },
    discoveryHook:
      "Every single grain offering in Leviticus had to carry a surprising mandatory ingredient: salt. While yeast and honey were banned from the altar fire because they ferment and spoil, salt stayed pure and preserved food from decay. In the ancient Near East, sharing bread and salt sealed an unbreakable pledge of lifelong loyalty.",
    grammarPoints: [
      {
        tag: "Salt of the Covenant · Melaḥ Bǝrîṯ",
        detail:
          "`מֶלַח בְּרִית אֱלֹהֶיךָ` (v. 13) marks permanent reliability. Later Scripture applies the phrase 'covenant of salt' (`בְּרִית מֶלַח`) to both the priesthood (Num 18:19) and David's dynasty (2 Chr 13:5).",
      },
      {
        tag: "Prohibition of Yeast · Tašbîṯ (H7673)",
        detail:
          "`לֹא תַשְׁבִּית` uses the Hiphil of *šāḇaṯ*—literally 'do not cause the salt of the covenant to cease.' Covenant devotion never takes a holiday.",
      },
      {
        tag: "Memorial Portion · ʾAzkārāh (H234)",
        detail:
          "From `זָכַר` ('remember'), the priest burned a token handful of flour, oil, and frankincense (v. 2) so daily grain itself stood remembered before YHWH.",
      },
    ],
    cognates: [
      {
        language: "Akkadian / Aramaic",
        term: "milḥu / mǝlaḥ",
        meaning: "salt (cognate of Hebrew melaḥ, H4417; tied to loyalty oaths in Ezra 4:14)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 2 grain-offering element to its covenant symbolism.",
      pairs: [
        { left: "melaḥ bǝrîṯ (H4417 + H1285)", right: "Unspoiled permanence of God's covenant" },
        { left: "Yeast & honey banned (v. 11)", right: "Fermentation, decay, and impurity excluded" },
        { left: "ʾazkārāh (H234)", right: "Memorial portion burned to honor God" },
        { left: "lǝḇōnāh (H3828)", right: "Frankincense giving fragrant devotion" },
      ],
      explanation:
        "Well matched! Salt transformed simple flour and oil into an edible pledge of incorruptible covenant friendship.",
    },
  },

  // 63. LEV 3:1-5
  "sch-w7-lev-3-shelamim": {
    focalVerse: { bookCode: "LEV", chapter: 3, verse: 1 },
    discoveryHook:
      "Forget the stereotype of Leviticus as grim smoke and endless gloom. The peace offering—*zeḇaḥ šǝlāmîm*—was essentially a joyful family barbecue hosted in God's own courtyard. God received the richest fat on the altar, the priest took a generous share, and the worshiper's entire household sat down together eating the rest in celebration of restored wholeness.",
    grammarPoints: [
      {
        tag: "Plural Wholeness · Šǝlāmîm (H8002)",
        detail:
          "Notice the plural form `שְׁלָמִים` (*šǝlāmîm*), rooted in `שָׁלוֹם` (*šālôm*, peace/completeness). It celebrates abundant harmony between God, priest, and household.",
      },
      {
        tag: "Male or Female Accepted · Nǝqēḇāh (H5347)",
        detail:
          "Unlike the *ʿōlāh* (which required a male), the peace offering welcomed either male or female unblemished animals—widening joyful access for ordinary households.",
      },
      {
        tag: "God's Share · Ḥēleḇ & Dām",
        detail:
          "The richest fat (`חֵלֶב`, H2459) and life-bearing blood (`דָּם`, H1818) belonged strictly to YHWH, honoring the Creator as the sole source of life and abundance.",
      },
    ],
    cognates: [
      {
        language: "Ugaritic / Akkadian",
        term: "šlm / šulmu",
        meaning: "well-being, peace, covenant friendship sealed by shared temple meals",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 3:1, tap the Hebrew word for 'peace offering' whose plural form echoes *šālôm* (wholeness and fellowship).",
      targetStrongs: "H8002",
      explanation:
        "Right! `שְׁלָמִים` (*šǝlāmîm*, H8002) turns the altar into a table of restored peace where God and His redeemed family dine together.",
    },
  },

  // 64. LEV 4:1-12
  "sch-w7-lev-4-chattat": {
    focalVerse: { bookCode: "LEV", chapter: 4, verse: 3 },
    discoveryHook:
      "Scholars like Jacob Milgrom revealed that the Hebrew *ḥaṭṭāʾṯ* works less like paying a parking ticket and more like a decontamination rinse. Sin behaves like invisible soot staining the holy home where God lives next door. That is why its blood is daubed straight onto the altar horns and sanctuary veil—scrubbing God's house clean so He can safely stay in the camp.",
    grammarPoints: [
      {
        tag: "Purification Offering · Ḥaṭṭāʾṯ (H2403)",
        detail:
          "Built on the Piel stem of `חָטָא` (which means 'to de-sin / purify'), `חַטָּאת` removes ritual and moral contamination that threatens God's dwelling.",
      },
      {
        tag: "Unintentional Sin · Bišgāgāh (H7684)",
        detail:
          "Verse 2 targets inadvertent failures (`בִּשְׁגָגָה`, 'in error/unintentionally'), contrasting sharply with defiant 'high-handed' rebellion that required far deeper atonement.",
      },
      {
        tag: "Outside the Camp · vv. 11–12",
        detail:
          "When the bull was burned outside the camp (`מִחוּץ לַמַּחֲנֶה`), it laid the exact blueprint Hebrews 13:11–12 applies to Jesus suffering outside Jerusalem's gate.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "ḫaṭû",
        meaning: "to miss, stray, commit an offense (compare the Piel privative nuance 'undo sin')",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 4 feature to its sanctuary purification function.",
      pairs: [
        { left: "ḥaṭṭāʾṯ (H2403)", right: "Purification / decontamination offering" },
        { left: "bišgāgāh (H7684)", right: "Unintentional failure or straying" },
        { left: "Blood on altar horns (v. 7)", right: "Cleanses stained sacred furniture, not the sinner" },
        { left: "Burned outside camp (v. 12)", right: "Foreshadows Jesus outside the city gate (Heb 13:12)" },
      ],
      explanation:
        "Sharp insight! Leviticus 4 teaches that sin stains God's house—so purifying mercy protects His presence among flawed people.",
    },
  },

  // 65. LEV 5:14-19
  "sch-w7-lev-5-asham": {
    focalVerse: { bookCode: "LEV", chapter: 5, verse: 16 },
    discoveryHook:
      "Leviticus 5 refuses cheap apologies. Whenever someone defrauded God's holy things or a neighbor's property, the *ʾāšām* reparation offering demanded full restitution plus a twenty-percent bonus on top of an unblemished ram. Now carry that image straight to Isaiah 53:10—where God makes His Servant's very life an *ʾāšām*, paying back one hundred twenty percent of every debt we owe.",
    grammarPoints: [
      {
        tag: "Reparation Offering · ʾĀšām (H817)",
        detail:
          "`אָשָׁם` (*ʾāšām*) covers both the guilt incurred and the costly restitution sacrifice that repairs tangible harm done to God or neighbor.",
      },
      {
        tag: "One-Fifth Bonus · Ḥămîšîṯ (H2549)",
        detail:
          "Verse 16 adds `חֲמִישִׁת` (20%) to the full principal (`שִׁלֵּם`, H7999, from *šālôm*—making whole again). True repentance restores more than it broke.",
      },
      {
        tag: "Confession Discount · cf. Lev 6:5",
        detail:
          "Voluntary confession reduced ancient multi-fold theft penalties (4× to 5×) down to 120%, actively rewarding humble honesty.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "asmu / uššuru",
        meaning: "legal concepts of fitting compensation and paying back damaged temple property",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 5:16, tap the Hebrew noun for 'guilt / reparation offering' that Isaiah 53:10 applies to the Suffering Servant.",
      targetStrongs: "H817",
      explanation:
        "Exact hit! `אָשָׁם` (*ʾāšām*, H817) pictures real debt fully repaid—plus a generous extra fifth restoring complete *šālôm*.",
    },
  },

  // 66. LEV 11:44-47
  "sch-w7-lev-11-qadosh": {
    focalVerse: { bookCode: "LEV", chapter: 11, verse: 44 },
    discoveryHook:
      "Many readers nod off halfway through kosher animal lists and completely miss the thunderbolt conclusion. God says He regulates Israel's plates so they will practice *distinguishing* between clean and unclean—the very same Hebrew verb He used on Day One of Creation separating light from darkness. Even dinner became a daily rehearsal of God's ordered holiness.",
    grammarPoints: [
      {
        tag: "Distinguish / Separate · Habdîl (H914)",
        detail:
          "In verse 47, `לְהַבְדִּיל` (*lǝhaḇdîl*, Hiphil of *bāḏal*) repeats Genesis 1's signature verb for bringing cosmos out of chaos by setting clear, healthy boundaries.",
      },
      {
        tag: "Holiness Formula · Qǝḏōšîm Tihyû",
        detail:
          "`וִהְיִיתֶם קְדֹשִׁים כִּי קָדוֹשׁ אָנִי` grounds ethics in God's own character rather than arbitrary taboo. First Peter 1:16 quotes this line verbatim, extending it to moral love and purity.",
      },
      {
        tag: "Archaeological Footprint",
        detail:
          "Excavated Iron Age hill-country village refuse pits (Shiloh, Mount Ebal) contain virtually no pig bones (<0.5%), starkly contrasting nearby Philistine cities (~20%).",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "qadāšu",
        meaning: "to be bright, pure, consecrated, or set apart exclusively for temple service",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 11 concept to its Creation or holiness connection.",
      pairs: [
        { left: "lǝhaḇdîl (H914)", right: "To distinguish/separate (echoing Gen 1:4)" },
        { left: "qāḏôš (H6918)", right: "Set apart in radiant distinction, matching God" },
        { left: "ṭāhôr (H2889)", right: "Ritually clean / fitting for sanctuary approach" },
        { left: "ṭāmēʾ (H2931)", right: "Unclean / symbolizing disorder or mortality" },
      ],
      explanation:
        "Spot on! Israel's kitchen rules trained daily awareness that ordinary life belongs under God's clean, life-giving order.",
    },
  },

  // 67. LEV 16:7-22
  "sch-w6-lev-16-azazel": {
    focalVerse: { bookCode: "LEV", chapter: 16, verse: 8 },
    discoveryHook:
      "Sitting at the exact literary center of the Torah, Yom Kippur turns two identical goats into one unforgettable sermon. One goat is slaughtered to purge the sanctuary inside; the other—marked *la-ʿăzāʾzēl*—receives the confessed sins of the whole nation and carries them alive into a barren wasteland. Together they picture sin both paid for and banished beyond return.",
    grammarPoints: [
      {
        tag: "Wipe Clean / Ransom · Kippēr (H3722)",
        detail:
          "In the Piel stem, `כִּפֶּר` (*kippēr*) means 'purge, wipe clean, make atonement.' On Yom Kippur it scrubs the very Holy of Holies clean of Israel's accumulated impurities and rebellions (v. 16).",
      },
      {
        tag: "Three Views of ʿĂzāʾzēl (H5799)",
        detail:
          "Scholars debate `עֲזָאזֵל`: (1) *ʿēz + ʾāzal*, the 'go-away goat / scapegoat'; (2) a rocky precipice or desert waste (cf. Arabic *ʿazāz*); or (3) a symbolic wilderness demon receiving sin back outside the camp.",
      },
      {
        tag: "Cut-Off Land · ʾEreṣ Gǝzērāh (v. 22)",
        detail:
          "`אֶרֶץ גְּזֵרָה` literally means 'a solitary, severed land.' Sin is permanently severed from God's dwelling people.",
      },
    ],
    cognates: [
      {
        language: "Arabic",
        term: "ʿazāz",
        meaning: "rough, rugged desert ground (supporting the 'wilderness cliff' nuance)",
      },
      {
        language: "Akkadian",
        term: "kuppuru",
        meaning: "ritual purging/wiping clean of a sacred temple cella",
      },
    ],
    witnessCard: {
      verseRef: "Lev 16:8, 10",
      cruxTitle: "What Is ʿĂzāʾzēl? Three Ancient Witness Traditions",
      columns: [
        {
          witness: "MT (Hebrew)",
          reading: "לַעֲזָאזֵל",
          dir: "rtl",
          translation: "For Azazel",
          note: "Parallel syntax with `לַיהוָה` ('for the LORD') led some scholars to read a personal wilderness figure, others a compound noun for removal.",
        },
        {
          witness: "LXX (Greek)",
          reading: "τῷ ἀποποмпаίῳ",
          dir: "ltr",
          translation: "For the sending-away (averting) one",
          note: "Emphasizes dispatching sin far away from the camp to avert evil.",
        },
        {
          witness: "Latin Vulgate / Qumran",
          reading: "capro emissario",
          dir: "ltr",
          translation: "The sent-out goat (scapegoat)",
          note: "Jerome read *ʿēz + ʾāzal* ('departing goat'), giving English 'scapegoat'; Qumran texts (4Q180–181) later personalized Azazel in apocalyptic lore.",
        },
      ],
      verdict:
        "Whether read as 'goat of departure' or 'remote wasteland,' the ritual's core gospel message is unmistakable: confessed sin is carried entirely away from God's people, never to return.",
    },
    diagram: {
      kind: "chiasm",
      title: "Two Goats, One Complete Atonement (Lev 16:7–22)",
      lines: [
        { tier: "A", indent: 0, ref: "Lev 16:7-10", text: "Two goats stand by lot: one for YHWH, one for ʿĂzāʾzēl" },
        { tier: "B", indent: 1, ref: "Lev 16:11-15", text: "Blood carried behind the veil to the mercy seat" },
        { tier: "C", indent: 2, ref: "Lev 16:16", text: "Most Holy Place purged of impurities, rebellions, and sins", isPivot: true },
        { tier: "B′", indent: 1, ref: "Lev 16:17-19", text: "Altar cleansed and re-consecrated for ongoing worship" },
        { tier: "A′", indent: 0, ref: "Lev 16:20-22", text: "Live goat bears all sins into a solitary, cut-off land" },
      ],
      takeaway:
        "Two goats complete one portrait: the slain goat purifies God's house inside, while the living goat carries guilt out of sight forever.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 16:8, tap the rare Hebrew word rendered 'scapegoat' (*ʿăzāʾzēl*) that stands opposite 'for the LORD.'",
      targetStrongs: "H5799",
      explanation:
        "Got it! `עֲזָאזֵל` (*ʿăzāʾzēl*, H5799) appears only four times in the entire Hebrew Bible—all inside Leviticus 16.",
    },
  },

  // 68. LEV 17:10-14
  "sch-lev-17-kaphar": {
    focalVerse: { bookCode: "LEV", chapter: 17, verse: 11 },
    discoveryHook:
      "Leviticus 17:11 delivers the single clearest explanation of blood atonement in the entire Torah. Three times in one sentence, Moses repeats the word *nepeš*—meaning 'life' or 'breathing self.' Blood is never magic liquid or spooky taboo; it represents a living creature's very life, graciously given by God Himself on the altar to ransom human lives.",
    grammarPoints: [
      {
        tag: "Triple Nepeš · H5315",
        detail:
          "`נֶפֶשׁ` (*nepeš*) strikes three times in verse 11: the *life* of the flesh is in the blood, given to ransom *your lives*, because blood makes atonement by the *life* inside it.",
      },
      {
        tag: "Beth Pretii · Bannāpeš",
        detail:
          "Many grammarians read the final phrase `בַּנָּפֶשׁ` as a *beth* of price/exchange: 'it is the blood that makes atonement *by means of* the life.'",
      },
      {
        tag: "Divine Initiative · ʾĂnî Nǝṯattîw",
        detail:
          "God emphasizes 'and *I Myself* have given it to you.' Atonement is never invented by humans trying to appease a reluctant deity; God supplies the ransom.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "napištu",
        meaning: "throat, breath, living soul, life itself (direct cognate of Hebrew nepeš)",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "God's Gift of Life for Life (Lev 17:11)",
      lines: [
        { tier: "A", indent: 0, ref: "Lev 17:11a", text: "The life (nepeš) of the flesh is in the blood" },
        { tier: "B", indent: 1, ref: "Lev 17:11b", text: "I Myself have given it to you upon the altar", isPivot: true },
        { tier: "A′", indent: 0, ref: "Lev 17:11c", text: "It is the blood that makes atonement for the life (nepeš)" },
      ],
      takeaway:
        "Right at the pivot stands grace: God Himself provides the substitute life so guilty people may live.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Leviticus 17:11 to its precise role in Torah atonement.",
      pairs: [
        { left: "nepeš (נֶפֶשׁ, H5315)", right: "Living breath, self, or vital life (3× in v. 11)" },
        { left: "dām (דָּם, H1818)", right: "Visible carrier of life given over on the altar" },
        { left: "kāpar (כָּפַר, H3722)", right: "Ransom, wipe clean, and restore standing" },
        { left: "ʾănî nǝṯattîw", right: "I Myself have given it (grace initiates rescue)" },
      ],
      explanation:
        "Perfect! Understanding *nepeš* in the blood unlocks why Hebrews 9:22 concludes that forgiveness rests on costly, life-giving sacrifice.",
    },
  },

  // 69. LEV 19:1-2, 18
  "sch-lev-19-qadosh": {
    focalVerse: { bookCode: "LEV", chapter: 19, verse: 18 },
    discoveryHook:
      "Count the rhythmic refrain pounding through Leviticus 19: 'I am the LORD your God' echoes sixteen times across thirty-seven verses. God stamps His personal signature not just onto altars and incense, but onto fair scales, honest wages, farm corners for the poor, and loving your neighbor. Holiness is never cold separation—it looks like fierce, practical covenant love.",
    grammarPoints: [
      {
        tag: "Signature Refrain · ʾĂnî YHWH",
        detail:
          "`אֲנִי יְהוָה` closes nearly every ethical paragraph in chapter 19, grounding everyday kindness directly in God's own identity rather than social etiquette.",
      },
      {
        tag: "Covenant Love · ʾĀhaḇ (H157)",
        detail:
          "Commanding Israel to love (`וְאָהַבְתָּ`) forbids nursing grudges or plotting vengeance—turning love into concrete action toward neighbors (and immigrants in v. 34).",
      },
      {
        tag: "Equal Worth · Kāmōḵā",
        detail:
          "`כָּמוֹךָ` ('as yourself') literally reads 'he or she is *like you*'—recognizing shared human dignity created in the very image of God.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 19:18, tap the Hebrew verb for 'love' in the commandment Jesus named the second greatest in all the Law.",
      targetStrongs: "H157",
      explanation:
        "Yes! `אָהַב` (*ʾāhaḇ*, H157) defines true holiness as active, grudge-free devotion toward every neighbor.",
    },
  },

  // 70. LEV 19:9-18
  "sch-w7-lev-19-neighbor": {
    focalVerse: { bookCode: "LEV", chapter: 19, verse: 18 },
    discoveryHook:
      "One tiny Hebrew preposition transforms the world's most famous moral command. Normally the verb 'love' takes the direct-object marker *ʾēṯ*—loving something or someone as an object of feeling. Here in Leviticus 19:18, Moses swaps in *lǝ-* ('to' or 'for'): show active loyalty *for the good of* your neighbor. No wonder the chapter surrounds it with leaving field corners for the poor and paying workers before sundown.",
    grammarPoints: [
      {
        tag: "Rare Dative · Lǝ-rēʿăḵā",
        detail:
          "`וְאָהַבְתָּ לְרֵעֲךָ` uses the preposition `לְ־` (to/toward/for), emphasizing tangible covenant action on behalf of a neighbor's flourishing rather than passive affection.",
      },
      {
        tag: "Dignified Gleaning · Pēʾāh (vv. 9–10)",
        detail:
          "Leaving unharvested field corners and fallen grapes created a built-in safety net preserving work and dignity for widows and immigrants (`גֵּר`, H1616), beautifully lived out in Ruth 2.",
      },
      {
        tag: "Integrity in Private · v. 14",
        detail:
          "Forbidding cursing the deaf or tripping the blind appeals solely to 'fear your God'—where no human eye catches the cruelty, God still sees.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 19 community law to the practical love it protects.",
      pairs: [
        { left: "lǝ-rēʿăḵā (v. 18)", right: "Love directed actively *for* your neighbor's good" },
        { left: "Unstripped field edges (v. 10)", right: "Dignified harvest provision for poor & immigrant" },
        { left: "Wages paid before morning (v. 13)", right: "Fair, prompt justice for vulnerable day-laborers" },
        { left: "No slander / bloodguilt (v. 16)", right: "Protecting a neighbor's reputation and life" },
      ],
      explanation:
        "Exactly! In Torah, 'love your neighbor' is spelled out in field borders, paychecks, and truthful speech.",
    },
  },

  // 71. LEV 23:4-22
  "sch-w7-lev-23-spring": {
    focalVerse: { bookCode: "LEV", chapter: 23, verse: 11 },
    discoveryHook:
      "The Hebrew word for Israel's festivals—*mōʿăḏîm*—means 'appointed appointments,' paired with *miqrāʾê qōḏeš*, 'holy rehearsals.' Look at the spring calendar of Leviticus 23 with fresh eyes: Passover, Unleavened Bread, Firstfruits, and Shavuot. Every single one maps onto the exact calendar rhythm of Jesus' cross, burial, Sunday resurrection, and Pentecost.",
    grammarPoints: [
      {
        tag: "Appointed Times · Mōʿăḏîm (H4150)",
        detail:
          "`מוֹעֵד` (*mōʿēḏ*) is the exact word used in Genesis 1:14 for sun and moon marking sacred seasons—turning Israel's calendar into God's rehearsed appointment book.",
      },
      {
        tag: "Day After Sabbath · Mimmoḥŏraṯ Haš-Šabbāṯ",
        detail:
          "Verse 11 specifies waving the Firstfruits barley sheaf strictly 'on the day after the Sabbath'—Sunday! Paul picks up this exact imagery in 1 Corinthians 15:20 calling Christ 'the firstfruits.'",
      },
      {
        tag: "Two Leavened Loaves · v. 17",
        detail:
          "Unlike Passover's unleavened bread, Pentecost surprisingly presents *two* loaves baked *with leaven*—a rich prophetic hint of imperfect peoples gathered together by the Spirit.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Spring Rehearsals of Redemption (Lev 23:4–22)",
      rows: [
        { badge: "1 · Pesaḥ", dir: "ltr", text: "Passover (Nisan 14) → Lamb slain at twilight", barWeight: 2 },
        { badge: "2 · Maṣṣôṯ", dir: "ltr", text: "Unleavened Bread (Nisan 15) → Sinless purity & burial", barWeight: 3 },
        { badge: "3 · Bikkûrîm", dir: "ltr", text: "Firstfruits (day after Sabbath) → Barley sheaf & Resurrection", barWeight: 4 },
        { badge: "4 · Šāḇûʿôṯ", dir: "ltr", text: "Weeks / Pentecost (+50 days) → Harvest loaves & Acts 2", barWeight: 5 },
      ],
      takeaway:
        "Israel practiced the redemptive calendar every spring for centuries before the ultimate Passover Lamb and Firstfruits rose right on schedule.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 23:11, tap the Hebrew verb for 'wave'—the priestly motion lifting the firstfruits barley sheaf before the LORD on the day after the Sabbath.",
      targetStrongs: "H5130",
      explanation:
        "Yes! `נוּף` (*nûp̄*, H5130) designates the rhythmic wave offering lifting the earliest harvest upward in gratitude and hope of the full crop to come.",
    },
  },

  // 72. LEV 23:23-44
  "sch-w7-lev-23-autumn": {
    focalVerse: { bookCode: "LEV", chapter: 23, verse: 40 },
    discoveryHook:
      "After the spring harvest feasts come Israel's three autumn appointments, turning eyes from rescue already accomplished toward homecoming yet to come. Trumpets sounds the gathering call; Yom Kippur humbles hearts in repentance; and Sukkot invites the entire nation to move into leafy booths for seven joyful days—remembering we are campers heading toward our lasting home.",
    grammarPoints: [
      {
        tag: "Blast / Shout · Tǝrûʿāh (H8643)",
        detail:
          "`תְּרוּעָה` (*tǝrûʿāh*, v. 24) marks a royal trumpet blast or jubilant coronation shout—announcing the New Year assembly before the King.",
      },
      {
        tag: "Joy Commanded · Śǝmaḥtem (H8055)",
        detail:
          "At Sukkot (v. 40), God actually *commands* Israel to rejoice for seven full days waving majestic palm fronds—the scene echoed in John 7:37 and Revelation 7:9.",
      },
      {
        tag: "Humble Memory · v. 43",
        detail:
          "Sleeping under starlit leafy roofs right after filling stone barns kept gratitude alive and cured smug forgetfulness.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Three Autumn Rehearsals of Return (Lev 23:23–44)",
      rows: [
        { badge: "5 · Tǝrûʿāh", dir: "ltr", text: "Trumpets (Tishri 1) → Sacred assembly announced by blast", barWeight: 3 },
        { badge: "6 · Kippûrîm", dir: "ltr", text: "Day of Atonement (Tishri 10) → Humility & cleansing before God", barWeight: 4 },
        { badge: "7 · Sukkôṯ", dir: "ltr", text: "Booths (Tishri 15–22) → Seven days of joyful dwelling with God", barWeight: 5 },
      ],
      takeaway:
        "Notice the emotional arc: solemn awakening, deep cleansing, and finally unbridled seven-day joy camping under the King's shelter.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each autumn festival term in Leviticus 23 to its rich biblical meaning.",
      pairs: [
        { left: "zîḵrôn tǝrûʿāh (v. 24)", right: "Memorial announced by royal trumpet blasts" },
        { left: "Yôm Kippûrîm (v. 28)", right: "Day of Atonement cleansing before the LORD" },
        { left: "Sukkôṯ (v. 42)", right: "Temporary leafy booths recalling wilderness grace" },
        { left: "śāmaḥ (H8055)", right: "Commanded seven-day rejoicing with palm branches" },
      ],
      explanation:
        "Beautifully matched! Even the word 'tabernacle' in Revelation 21:3 brings Sukkot joy straight into the New Creation.",
    },
  },

  // 73. LEV 25:8-13
  "sch-lev-25-deror": {
    focalVerse: { bookCode: "LEV", chapter: 25, verse: 10 },
    discoveryHook:
      "Four words from Leviticus 25:10 still ring across Philadelphia's Liberty Bell: 'Proclaim liberty throughout the land.' In Hebrew, *dǝrôr* means unchained freedom—and remarkably, the Jubilee ram's horn was blown on the evening of Yom Kippur. Lasting social freedom always launches out of forgiven, reconciled grace.",
    grammarPoints: [
      {
        tag: "Swallow-Free Liberty · Dǝrôr (H1865)",
        detail:
          "`דְּרוֹר` (*dǝrôr*) denotes release from debt slavery and return of ancestral land. In Isaiah 61:1—read aloud by Jesus in Nazareth (Luke 4:18)—this exact word heralds Messianic liberty.",
      },
      {
        tag: "Ram's Horn · Yôḇēl (H3104)",
        detail:
          "The word 'Jubilee' comes directly from Hebrew `יוֹבֵל` (*yôḇēl*), meaning 'ram' or 'ram's horn trumpet' sounded across the hills to launch the fiftieth-year reset.",
      },
      {
        tag: "Return Home · Šûḇ (H7725)",
        detail:
          "The verb 'return' repeats in verses 10 and 13: every family reclaimed its inheritance (`אֲחֻזָּה`, H272) so generational poverty could never become permanent.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "andurāru",
        meaning: "royal decree of debt cancellation and release of bonded laborers (direct cognate of dǝrôr)",
      },
      {
        language: "Phoenician",
        term: "ybl",
        meaning: "ram (cognate source behind Jubilee trumpet terminology)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "From Horn Blast to Universal Freedom",
      pairs: [
        {
          leftWord: "יוֹבֵל",
          leftTranslit: "yôḇēl",
          leftRoots: "י-ב-ל",
          leftGloss: "Ram's horn trumpet (Yom Kippur)",
          rightWord: "דְּרוֹר",
          rightTranslit: "dǝrôr",
          rightRoots: "ד-ר-ר",
          rightGloss: "Liberty / release to home & clan",
          relation: "Sound triggers reset",
          dir: "rtl",
        },
      ],
      takeaway:
        "Notice the sequence: the ram's horn sounds on the Day of Atonement first—because real freedom flows straight from forgiveness and restored belonging.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Leviticus 25:10, tap the Hebrew noun for 'liberty'—the exact word echoed in Isaiah 61:1 and inscribed on the Liberty Bell.",
      targetStrongs: "H1865",
      explanation:
        "Got it! `דְּרוֹר` (*dǝrôr*, H1865) shares its ancient root with Akkadian *andurāru*—a king's grand decree canceling debts and sending captives home.",
    },
  },

  // 74. LEV 26:11-13
  "sch-w7-lev-26-hithallek": {
    focalVerse: { bookCode: "LEV", chapter: 26, verse: 12 },
    discoveryHook:
      "One rare Hithpael verb stitches Eden, the wilderness camp, and the New Testament church into one breathtaking story. In Genesis 3:8, God *walked back and forth* with Adam in the garden breeze. Here in Leviticus 26:12, He promises Israel: 'I will walk among you.' Centuries later, Paul quotes this very verse verbatim over Gentile believers in 2 Corinthians 6:16.",
    grammarPoints: [
      {
        tag: "Hithpael Walk · Hithallēḵ (H1980)",
        detail:
          "`וְהִתְהַלַּכְתִּי` (*wǝ-hiṯhallakhtî*) uses the reflexive-iterative Hithpael stem of *hālaḵ*, portraying relaxed, continual fellowship—walking to and fro among His people just like in Eden.",
      },
      {
        tag: "Covenant Formula · Immanuel Core",
        detail:
          "Verse 12 crystallizes the central promise of the entire Bible: 'I will be your God, and you will be My people'—climaxing finally in Revelation 21:3.",
      },
      {
        tag: "Walking Upright · Qômemiyyûṯ (H6968)",
        detail:
          "In verse 13, breaking Egyptian yoke bars allows former slaves to stride `קוֹמְמִיּוּת`—'with heads lifted upright,' freed from bent-back servitude.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Eden Restored in Israel's Camp (Lev 26:11–13)",
      lines: [
        { tier: "A", indent: 0, ref: "Lev 26:11", text: "I will set My dwelling place (miškān) among you" },
        { tier: "B", indent: 1, ref: "Lev 26:12a", text: "I will walk (hithallēḵ) among you just as in Eden", isPivot: true },
        { tier: "A′", indent: 0, ref: "Lev 26:12b-13", text: "I will be your God; I broke your yoke to walk upright" },
      ],
      takeaway:
        "Everything from Genesis 3 forward bends back toward this simple joy: God walking unhindered with freed people holding their heads high.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Leviticus 26:11–13 phrase to its deeper covenant resonance.",
      pairs: [
        { left: "miškānî (H4908)", right: "My dwelling place set among Israel" },
        { left: "wǝhiṯhallakhtî (H1980)", right: "I will walk about freely (echoing Gen 3:8)" },
        { left: "qômemiyyûṯ (H6968)", right: "Striding upright with dignity restored" },
        { left: "mōṭōṯ ʿullǝḵem (v. 13)", right: "Heavy yoke bars shattered by God" },
      ],
      explanation:
        "Well done! Notice how the broken yoke directly serves the privilege of walking side by side with God.",
    },
  },

  // 75. NUM 6:22-27
  "sch-num-6-aaronic": {
    focalVerse: { bookCode: "NUM", chapter: 6, verse: 26 },
    discoveryHook:
      "The Aaronic Blessing is one of the tightest pieces of sacred poetry ever carved into language. Each line expands by exactly two words and five consonants—three, then five, then seven—swelling like sunrise across a valley toward its final jewel: *šālôm*. Better yet, two tiny silver amulets excavated at Ketef Hinnom outside Jerusalem preserve this blessing from around 600 BC, four centuries older than the Dead Sea Scrolls.",
    grammarPoints: [
      {
        tag: "Progressive Pyramid · 3 → 5 → 7 Words",
        detail:
          "Line 1 has 3 words and 15 consonants; line 2 has 5 words and 20 consonants; line 3 has 7 words and 25 consonants—15 words and 60 letters total in the Masoretic Text.",
      },
      {
        tag: "Triple Name Placement · v. 27",
        detail:
          "The covenant name `יהוה` heads every line and sits inside verse 27's rationale: 'So they shall put My name on the Israelites, and I will bless them.' Priests speak; God Himself blesses.",
      },
      {
        tag: "Luminous Face · Yāʾēr Pānāyw",
        detail:
          "Asking God to 'make His face shine' (`יָאֵר פָּנָיו`, H215) flips ancient fear of seeing God into radiant favor—a warm smile turned directly toward His people.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "būni namrūti",
        meaning: "a 'shining/brightened face' — standard royal idiom for a king's delighted favor toward a subject",
      },
    ],
    witnessCard: {
      verseRef: "Num 6:24-26",
      cruxTitle: "Ketef Hinnom Silver Amulets vs. Masoretic Text",
      columns: [
        {
          witness: "Ketef Hinnom KH1 & KH2 (c. 600 BC)",
          reading: "יברכך יהוה וישמרך יאר יהוה פניו אליך וישם לך שלום",
          dir: "rtl",
          translation: "May YHWH bless you and keep you; shine His face upon you and give you peace",
          note: "Unearthed in Jerusalem in 1979 by Gabriel Barkay. KH2 preserves a shorter liturgical form omitting the middle phrase 'and be gracious to you,' dated ~400 years before Qumran.",
        },
        {
          witness: "MT (Leningrad Codex, c. 1008 AD)",
          reading: "יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ ... וִיחֻנֶּךָּ ... שָׁלוֹם",
          dir: "rtl",
          translation: "Full three-line 3–5–7 word blessing",
          note: "Contains all three cascading lines with exact progressive symmetry and vocalization.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "Εὐλογήσαι σε κύριος καὶ φυλάξαι σε",
          dir: "ltr",
          translation: "May the Lord bless you and guard you",
          note: "Uses Greek optative wish verbs faithfully rendering all three jussive petitions from the Hebrew.",
        },
      ],
      verdict:
        "The Ketef Hinnom silver scrolls are the oldest surviving biblical texts ever unearthed—confirming the Aaronic Blessing circulated actively in Judah well before the Babylonian exile.",
    },
    diagram: {
      kind: "meter",
      title: "The 3 → 5 → 7 Word Pyramid (Numbers 6:24–26)",
      rows: [
        {
          badge: "3 words · 15 letters",
          ref: "Num 6:24",
          script: "יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ",
          dir: "rtl",
          text: "May YHWH bless you and keep you",
          barWeight: 3,
        },
        {
          badge: "5 words · 20 letters",
          ref: "Num 6:25",
          script: "יָאֵר יְהוָה פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ",
          dir: "rtl",
          text: "May YHWH make His face shine upon you and be gracious to you",
          barWeight: 5,
        },
        {
          badge: "7 words · 25 letters",
          ref: "Num 6:26",
          script: "יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם",
          dir: "rtl",
          text: "May YHWH lift up His face toward you and give you šālôm",
          barWeight: 7,
        },
      ],
      takeaway:
        "Every line grows by exactly two words and five consonants—rising gracefully like dawn light until it crowns Israel with the single final jewel: *šālôm*.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Numbers 6:26, tap the crowning final Hebrew word of the entire 3–5–7 word pyramid—expressing complete wholeness and flourishing.",
      targetStrongs: "H7965",
      explanation:
        "Yes! `שָׁלוֹם` (*šālôm*, H7965) closes the blessing's widest crescendo: wholeness, harmony, and peace under God's lifted face.",
    },
  },

  // 76. NUM 10:33-36
  "sch-w7-num-10-nuns": {
    focalVerse: { bookCode: "NUM", chapter: 10, verse: 35 },
    discoveryHook:
      "Open a printed Masoretic Hebrew Bible at Numbers 10:35–36 and you will spot two bizarre backwards letters hovering like parentheses. Scribes called them inverted *nûn*s—the oldest surviving editorial brackets in biblical manuscript history. They mark off this two-verse marching song of the Ark as a treasured standalone mini-scroll later echoed at the opening of Psalm 68.",
    grammarPoints: [
      {
        tag: "Inverted Nûn · Nun Hafukhah (׆)",
        detail:
          "Masoretic scribes flanked Numbers 10:35–36 with reversed *nûn* marks (also appearing in Ps 107). Rabbinic tradition (Shabbat 115b–116a) explained they mark a miniature separate book nestled inside Numbers.",
      },
      {
        tag: "Ark Battle Cry · Qûmāh YHWH",
        detail:
          "Verse 35 launches with an emphatic imperative `קוּמָה יְהוָה` ('Arise, O LORD!'), quoted nearly verbatim centuries later to open David's triumphant Psalm 68:1.",
      },
      {
        tag: "Resting Place · Mǝnûḥāh (H4496)",
        detail:
          "Verse 33 portrays the Ark scouting three days ahead `לָתוּר לָהֶם מְנוּחָה` ('to seek a resting place for them')—paired with verse 36's cry, 'Return, O LORD!'",
      },
    ],
    witnessCard: {
      verseRef: "Num 10:34-36",
      cruxTitle: "Inverted Nûn Brackets and Verse Order Across Witnesses",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "׆ וַיְהִי בִּנְסֹעַ הָאָרֹן ... ׆",
          dir: "rtl",
          translation: "[brackets] Whenever the ark set out ... Return, O LORD [brackets]",
          note: "Preserves v. 34 before the inverted *nûn* brackets, setting off the two-verse Ark hymn as an ancient embedded unit.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "vv. 33 → 35 → 36 → 34",
          dir: "ltr",
          translation: "Moves v. 34 *after* v. 36",
          note: "Places the cloud description after the hymn so the Ark's departure chant connects smoothly to v. 33's journey notice.",
        },
        {
          witness: "Samaritan Pentateuch",
          reading: "Standard order, no marks",
          dir: "rtl",
          translation: "Keeps MT order without inverted nûns",
          note: "Retains the textual sequence without the Masoretic marginal bracketing symbols.",
        },
      ],
      verdict:
        "The inverted *nûn* brackets prove ancient scribes carefully tracked both editorial seams and cherished poetic fragments without altering the sacred words inside.",
    },
    diagram: {
      kind: "meter",
      title: "The Bracketed Ark Couplet (Num 10:35–36)",
      rows: [
        {
          badge: "Departure · v. 35",
          script: "קוּמָה יְהוָה",
          dir: "rtl",
          text: "Arise, O LORD! May Your enemies be scattered",
          barWeight: 4,
        },
        {
          badge: "Rest · v. 36",
          script: "שׁוּבָה יְהוָה",
          dir: "rtl",
          text: "Return, O LORD, to the countless thousands of Israel",
          barWeight: 4,
        },
      ],
      takeaway:
        "Balanced imperatives frame Israel's entire wilderness march: YHWH goes ahead in power (*qûmāh*) and settles back home in peace (*šûḇāh*).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each feature of Numbers 10:33–36 to its textual or liturgical role.",
      pairs: [
        { left: "Inverted nûn (׆)", right: "Oldest scribal brackets marking a sacred mini-scroll" },
        { left: "qûmāh YHWH (v. 35)", right: "Ark departure cry later echoed in Psalm 68:1" },
        { left: "šûḇāh YHWH (v. 36)", right: "Call for God to settle back among Israel's camps" },
        { left: "mǝnûḥāh (H4496)", right: "Resting place scouted ahead by the Ark" },
      ],
      explanation:
        "Well done! Those two tiny backwards letters preserve a living window into how ancient scribes honored embedded liturgy.",
    },
  },

  // 77. NUM 12:1-8
  "sch-w7-num-12-mouth": {
    focalVerse: { bookCode: "NUM", chapter: 12, verse: 8 },
    discoveryHook:
      "When Miriam and Aaron criticize Moses' Cushite wife, Moses refuses to defend himself. God Himself steps in—praising Moses as the humblest man on earth and defining his prophetic intimacy with an astonishing idiom: *peh ʾel-peh*, literally 'mouth to mouth.' Unlike other prophets who receive veiled riddles and night dreams, Moses speaks directly with God like trusted friends across a table.",
    grammarPoints: [
      {
        tag: "Mouth to Mouth · Peh ʾEl-Peh (H6310)",
        detail:
          "`פֶּה אֶל־פֶּה` (v. 8) describes unmediated, crystal-clear speech—contrasted sharply with `חִידֹת` (*ḥîḏōṯ*, H2420, 'dark riddles/enigmas') used for ordinary visions.",
      },
      {
        tag: "Meekness / Humility · ʿĀnāw (H6035)",
        detail:
          "In verse 3, `עָנָו` (*ʿānāw*) means bowed low in humble trust rather than weak cowardice—letting God vindicate him instead of seizing control.",
      },
      {
        tag: "Faithful in All My House · v. 7",
        detail:
          "`בְּכָל־בֵּיתִי נֶאֱמָן הוּא` is quoted verbatim in Hebrews 3:2–6 to contrast Moses the faithful servant with Jesus the Son over God's household.",
      },
    ],
    witnessCard: {
      verseRef: "Num 12:8",
      cruxTitle: "Seeing the 'Form' of the LORD: Tǝmûnaṯ YHWH",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "וּתְמֻנַת יְהוָה יַבִּיט",
          dir: "rtl",
          translation: "And the form/likeness of the LORD he beholds",
          note: "Uses *tǝmûnāh* (H8544, 'form/manifestation'), guardedly avoiding claiming Moses saw God's absolute essence.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "τὴν δόξαν κυρίου εἶδεν",
          dir: "ltr",
          translation: "He saw the glory of the Lord",
          note: "Softens the anthropomorphic noun *tǝmûnāh* to *doxa* ('glory') to protect divine transcendence.",
        },
        {
          witness: "Targum Onkelos",
          reading: "דְּמוּת יְקָרָא דַיְיָ",
          dir: "rtl",
          translation: "The likeness of the glory of the LORD",
          note: "Adds *yǝqārāʾ* ('glory') as a reverent buffer, keeping the same protective theology as the LXX.",
        },
      ],
      verdict:
        "Numbers 12:8 honors Moses' unmatched access while preserving God's transcendence—a balance completed only in John 1:18 when the Son reveals the Father fully.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Numbers 12:8, tap the Hebrew word literally meaning 'mouth' in God's idiom *peh ʾel-peh* (rendered 'face to face' in BSB).",
      targetStrongs: "H6310",
      explanation:
        "Exact hit! `פֶּה` (*peh*, H6310) repeats twice (`פֶּה אֶל־פֶּה`, 'mouth to mouth'), highlighting unmistakable clarity without cryptic riddles.",
    },
  },

  // 78. NUM 14:17-20
  "sch-num-14-salach": {
    focalVerse: { bookCode: "NUM", chapter: 14, verse: 19 },
    discoveryHook:
      "Check all forty-six occurrences of the Hebrew verb *sālaḥ* ('forgive, pardon') in the Old Testament and you uncover an astonishing rule: not once is a human being ever its subject. Only God Himself can *sālaḥ*. At Kadesh-Barnea, Moses dares to ask God to magnify His *power*—not by destroying rebellious Israel, but by forgiving them according to His own Exodus 34 character.",
    grammarPoints: [
      {
        tag: "Divine-Only Verb · Sālaḥ (H5545)",
        detail:
          "`סָלַח` is reserved strictly for God's judicial, covenantal pardon. Humans forgive with other verbs (*nāśāʾ* or *kāpar*), but only YHWH grants *sālaḥ*.",
      },
      {
        tag: "Twisted Guilt · ʿĀwōn (H5771)",
        detail:
          "`עָוֹן` (*ʿāwōn*) pictures moral distortion—twisted behavior and the heavy liability it carries. Moses asks God to pardon both the act and its crushing weight.",
      },
      {
        tag: "Instantaneous Verdict · Sālaḥtî (v. 20)",
        detail:
          "God answers in a single emphatic perfect verb: `סָלַחְתִּי כִּדְבָרֶךָ`—'I have pardoned, just as you spoke.' Mercy answers prayer faster than fear can finish.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "salāḫu",
        meaning: "to sprinkle/cleanse ritually (paralleling wiping guilt away)",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "From Intercession to Instant Pardon (Num 14:17–20)",
      lines: [
        { tier: "A", indent: 0, ref: "Num 14:17", text: "Magnify Your power, just as You have spoken" },
        { tier: "B", indent: 1, ref: "Num 14:18", text: "Quoting Exod 34:6–7: slow to anger, abounding in ḥeseḏ", isPivot: true },
        { tier: "A′", indent: 0, ref: "Num 14:19-20", text: "Pardon (sālaḥ) their iniquity → 'I have pardoned as you requested'" },
      ],
      takeaway:
        "Moses' strongest argument in prayer is never Israel's innocence—it is quoting God's own proclaimed mercy straight back to Him.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew mercy term in Numbers 14:17–20 to its exact biblical nuance.",
      pairs: [
        { left: "sālaḥ (סָלַח, H5545)", right: "Divine-only verb for sovereign pardon" },
        { left: "ʿāwōn (עָוֹן, H5771)", right: "Twisted iniquity and its heavy guilt" },
        { left: "kōaḥ (כֹּחַ, H3581)", right: "God's mighty power displayed in showing mercy" },
        { left: "kiḏḇāreḵā (v. 20)", right: "Literally 'according to your word / as you asked'" },
      ],
      explanation:
        "Nicely matched! True divine strength shines brightest not in explosive wrath, but in sovereign *sālaḥ*.",
    },
  },

  // 79. NUM 14:17-21
  "sch-w7-num-14-erekh": {
    focalVerse: { bookCode: "NUM", chapter: 14, verse: 18 },
    discoveryHook:
      "English says God is 'slow to anger,' which sounds calm and polite. The original Hebrew idiom is far more visceral: *ʾereḵ ʾappayim*—literally 'long of nostrils.' In ancient Hebrew imagery, flaring hot anger makes nostrils breathe fire quickly; God takes a long, deeply patient breath before His wrath ever ignites. And right beside pardon, verse 21 seals the cosmos with an oath that the whole earth will overflow with His glory.",
    grammarPoints: [
      {
        tag: "Hebrew Body Idiom · ʾEreḵ ʾAppayim",
        detail:
          "`אֶרֶךְ` (*ʾereḵ*, H750, 'long') + `אַפַּיִם` (*ʾappayim*, H639, dual 'nostrils/nose/anger'). Anger heats breath in the nose; 'long-nostrilled' pictures vast patience before flaring.",
      },
      {
        tag: "Quoting Selective Exod 34",
        detail:
          "Moses focuses directly on patience, *ḥeseḏ*, and carrying iniquity, strategically omitting earlier adjectives to match the crisis of Israel's stubborn unbelief.",
      },
      {
        tag: "Global Glory Oath · v. 21",
        detail:
          "`חַי־אָנִי וְיִמָּלֵא כְבוֹד־יְהוָה אֶת־כָּל־הָאָרֶץ` swears by God's own life that human failure can never cancel His plan to fill the earth with glory (echoed in Ps 72:19 and Hab 2:14).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Numbers 14:18, tap the Hebrew adjective meaning 'long' (translated 'slow' in BSB) inside the literal idiom *ʾereḵ ʾappayim* ('long of nostrils').",
      targetStrongs: "H750",
      explanation:
        "Got it! `אֶרֶךְ` (*ʾereḵ*, H750) pairs with dual `אַפַּיִם` ('nostrils') to paint God as breathtakingly patient before anger erupts.",
    },
  },

  // 80. NUM 21:4-9
  "sch-w6-num-21-nachash": {
    focalVerse: { bookCode: "NUM", chapter: 21, verse: 9 },
    discoveryHook:
      "Numbers 21:9 pops with eerie Hebrew sound-play: *nǝḥaš nǝḥōšeṯ*—a serpent of bronze. God commands Moses to lift the very likeness of the deadly curse high on a military signal pole so dying victims who simply look up in trust will live. Centuries later, Jesus lifts that exact image straight onto the Cross in John 3:14.",
    grammarPoints: [
      {
        tag: "Sonic Pun · Nāḥāš / Nǝḥōšeṯ",
        detail:
          "`נָחָשׁ` (*nāḥāš*, H5175, 'serpent') and `נְחֹשֶׁת` (*nǝḥōšeṯ*, H5178, 'bronze/copper') hiss with nearly identical consonants—connecting the venom and the healing metal in one unforgettable sound.",
      },
      {
        tag: "Rally Pole · Nēs (H5251)",
        detail:
          "Mounted on a `נֵס` (*nēs*, the exact word from Exodus 17:15's *YHWH-Nissî*), the bronze serpent becomes a high banner demanding a decisive upward gaze of faith.",
      },
      {
        tag: "Timna Archaeological Parallel",
        detail:
          "In the Arabah copper-mining valley near Timna—right inside Numbers 21's region—archaeologists unearthed a gilded bronze serpent figurine inside a Midianite shrine.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Hissing Bronze Sound-Play (Num 21:9)",
      pairs: [
        {
          leftWord: "נָחָשׁ",
          leftTranslit: "nāḥāš",
          leftRoots: "נ-ח-ש",
          leftGloss: "Serpent (venomous curse)",
          rightWord: "נְחֹשֶׁת",
          rightTranslit: "nǝḥōšeṯ",
          rightRoots: "נ-ח-ש",
          rightGloss: "Bronze / copper (lifted sign)",
          relation: "Paronomasia / sound echo",
          dir: "rtl",
        },
      ],
      takeaway:
        "No healing came from magic metal; Israel simply obeyed God's word and looked up. When later generations worshiped the bronze itself, King Hezekiah smashed it (2 Ki 18:4).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Numbers 21:8–9 to its vivid role in the wilderness sign.",
      pairs: [
        { left: "nāḥāš (נָחָשׁ, H5175)", right: "Serpent / snake (source of the plague)" },
        { left: "nǝḥōšeṯ (נְחֹשֶׁת, H5178)", right: "Bronze / copper (echoing nāḥāš in sound)" },
        { left: "nēs (נֵס, H5251)", right: "Elevated military signal pole or banner" },
        { left: "śārāp̄ (שָׂרָף, H8314)", right: "Fiery / burning venomous serpent (v. 8)" },
      ],
      explanation:
        "Sharp ear! That triple thread—*nāḥāš*, *nǝḥōšeṯ*, and *nēs*—prepares the ear for John 3:14, where the Son of Man is lifted up.",
    },
  },

  // 81. NUM 23:19-20
  "sch-num-23-nicham": {
    focalVerse: { bookCode: "NUM", chapter: 23, verse: 19 },
    discoveryHook:
      "Moab's king Balak assumes God works like a fickle mortal ruler: swap mountain altars, double the bribes, and He will flip His verdict. Balaam shatters that illusion with one thunderous couplet denying God can lie or vacillate like a human. Yet careful readers also notice Hebrew *nāḥam* behaves subtly—denying deceitful flip-flopping here, while expressing God's tender responsiveness elsewhere when sinners repent.",
    grammarPoints: [
      {
        tag: "Hithpael Nāḥam · H5162",
        detail:
          "`וְיִתְנֶחָם` (*wǝ-yiṯneḥām*) uses the Hithpael stem to picture fickle self-reversing regret born of human miscalculation or broken promises—utterly foreign to God.",
      },
      {
        tag: "Parallel Poetry · ʾÎš || Ben-ʾĀḏām",
        detail:
          "Pairing `אִישׁ` (man) with `בֶּן־אָדָם` (son of man / mortal human) forms classic synonymous parallelism stressing absolute contrast between Creator and creature.",
      },
      {
        tag: "Unchangeable Blessing · v. 20",
        detail:
          "`בֵּרֵךְ וְלֹא אֲשִׁיבֶנָּה` ('He has blessed, and I cannot reverse it'). God's spoken promise carries total reliability once decreed.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In Numbers 23:19, tap the Hebrew verb *nāḥam* rendered 'change His mind'—denying fickle human reversal in God's word.",
      targetStrongs: "H5162",
      explanation:
        "Yes! `נָחַם` (*nāḥam*, H5162) appears here in the Hithpael to rule out human deceit and second-guessing—God's covenant promises always stand.",
    },
  },

  // 82. NUM 23:19-24
  "sch-w7-num-23-lo-ish": {
    focalVerse: { bookCode: "NUM", chapter: 23, verse: 21 },
    discoveryHook:
      "King Balak paid Mesopotamian seer Balaam a fortune to curse Israel—even building seven altars and slaughtering bulls on high Moabite cliffs. Instead, God hijacked Balaam's oracle into dazzling poetry declaring He sees no ruin or trouble over Israel's tents. Even more astonishing, an 8th-century BC ink-on-plaster inscription unearthed at Deir Alla in Jordan names 'Balaam son of Beor, seer of the gods' outside the Bible.",
    grammarPoints: [
      {
        tag: "No Misfortune Seen · ʾĀwen & ʿĀmāl",
        detail:
          "Verse 21 pairs `אָוֶן` (H205, iniquity/disaster) with `עָמָל` (H5999, trouble/misery). Looking down over a complaining wilderness camp, God pronounces covenant protection instead of curse.",
      },
      {
        tag: "Royal Acclamation · Tǝrûʿaṯ Meleḵ",
        detail:
          "`תְּרוּעַת מֶלֶךְ` ('shout of a King') echoes the victory trumpet celebrating YHWH marching actively inside Israel's tents.",
      },
      {
        tag: "Extra-Biblical Corroboration",
        detail:
          "Excavated in 1967, the Deir Alla plaster text preserves an authentic Transjordanian prophetic tradition centering on the very same historical figure: Balaam son of Beor.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each poetic element of Numbers 23:19–24 to its covenant meaning.",
      pairs: [
        { left: "lōʾ ʾîš ʾĒl (v. 19)", right: "God is not a fickle, lying mortal" },
        { left: "ʾāwen / ʿāmāl (v. 21)", right: "No ruin or trouble declared over Jacob" },
        { left: "tǝrûʿaṯ meleḵ (v. 21)", right: "Triumphant shout of the King dwelling among Israel" },
        { left: "Deir Alla plaster text (1967)", right: "8th-c. BC inscription naming Balaam son of Beor" },
      ],
      explanation:
        "Brilliant! Both the poetry and the archaeology confirm why Balak's hired curses melted into blessing.",
    },
  },

  // 83. NUM 24:15-19
  "sch-w7-num-24-star": {
    focalVerse: { bookCode: "NUM", chapter: 24, verse: 17 },
    discoveryHook:
      "Balaam's fourth oracle lifts its gaze from the dusty hills of Moab straight into the night sky above Bethlehem. 'A star will march out of Jacob; a scepter will arise from Israel.' Second Temple Jewish readers—including the Dead Sea Scrolls—embraced this couplet as a blazing royal messianic prophecy, echoed centuries later by eastern Magi following a star and by Jesus calling Himself the Bright Morning Star.",
    grammarPoints: [
      {
        tag: "Marching Star · Dāraḵ Kôḵāḇ",
        detail:
          "`דָּרַךְ כּוֹכָב` pairs royal star (`כּוֹכָב`, H3556) with the military verb `דָּרַךְ` ('stride/march forward', H1869)—fusing celestial radiance with a conquering king.",
      },
      {
        tag: "Tribal Scepter · Šēḇeṭ (H7626)",
        detail:
          "`שֵׁבֶט` echoes Genesis 49:10's promise that the royal scepter will never depart from Judah—linking Balaam's Gentile oracle right back to Jacob's deathbed blessing.",
      },
      {
        tag: "Second Temple Echoes",
        detail:
          "Both the Qumran *Damascus Document* (CD 7:18–20) and *War Scroll* (1QM 11:6) cite Numbers 24:17 explicitly as pointing to the coming Prince of the Congregation.",
      },
    ],
    witnessCard: {
      verseRef: "Num 24:17",
      cruxTitle: "Royal Scepter or Messianic Man? MT, LXX & Qumran",
      columns: [
        {
          witness: "MT (Hebrew)",
          reading: "וְקָם שֵׁבֶט מִיִּשְׂרָאֵל",
          dir: "rtl",
          translation: "And a scepter shall rise out of Israel",
          note: "Uses *šēḇeṭ* ('staff/scepter/tribe'), recalling Genesis 49:10's Judah royalty.",
        },
        {
          witness: "LXX (Septuagint)",
          reading: "ἀναστήσεται ἄνθρωπος ἐξ Ισραηλ",
          dir: "ltr",
          translation: "A man shall arise out of Israel",
          note: "Interprets the royal scepter directly as a personal messianic ruler stepping onto the stage.",
        },
        {
          witness: "Targum Onkelos",
          reading: "וְיִתְרַבֵּי מְשִׁיחָא מִיִּשְׂרָאֵל",
          dir: "rtl",
          translation: "And the Messiah shall grow great out of Israel",
          note: "Translates *šēḇeṭ* openly as *mǝšîḥāʾ* ('Messiah'), reflecting mainstream ancient Jewish hope.",
        },
      ],
      verdict:
        "Across Hebrew, Greek, and Aramaic traditions, Numbers 24:17 steadily glowed as a beacon promising an unmistakable royal Messiah rising from Israel.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Numbers 24:17, tap the Hebrew noun for 'scepter' that echoes Jacob's royal promise over Judah in Genesis 49:10.",
      targetStrongs: "H7626",
      explanation:
        "Right on target! `שֵׁבֶט` (*šēḇeṭ*, H7626) binds Balaam's oracle to Judah's royal line—fulfilled in King Jesus.",
    },
  },

  // 84. PSA 90:1-4, 12-17
  "sch-psa-90-maon": {
    focalVerse: { bookCode: "PSA", chapter: 90, verse: 2 },
    discoveryHook:
      "For forty nomadic years without a single stone foundation or postal address, Moses sang a startling truth: God Himself is our home. Using the rare noun *māʿôn*—'dwelling place' or 'shelter'—he roots homeless pilgrims inside the Creator who stretches from vanishing past to vanishing future. Remembering how brief our days are does not breed despair; it births a wise, focused heart.",
    grammarPoints: [
      {
        tag: "Home in God · Māʿôn (H4583)",
        detail:
          "`מָעוֹן` (*māʿôn*) designates a secure lair, refuge, or permanent habitation—echoing Moses' final blessing in Deuteronomy 33:27 ('the eternal God is your dwelling place').",
      },
      {
        tag: "Eternity Merism · Mēʿôlām ʿAḏ-ʿÔlām",
        detail:
          "`מֵעוֹלָם עַד־עוֹלָם` (v. 2) frames time from the furthest hidden horizon behind us to the furthest horizon ahead—declaring God utterly unbounded by birth or end.",
      },
      {
        tag: "Heart of Wisdom · Lǝḇaḇ Ḥoḵmāh",
        detail:
          "Numbering fleeting days (v. 12) serves one goal: bringing a *heart of wisdom* (`לְבַב חָכְמָה`) that spends short years on what endures.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Eternal Refuge Over Fleeting Dust (Ps 90:1–4)",
      lines: [
        { tier: "A", indent: 0, ref: "Psa 90:1", text: "Lord, You have been our dwelling place across all generations" },
        { tier: "B", indent: 1, ref: "Psa 90:2", text: "Before mountains were born, from everlasting to everlasting You are God", isPivot: true },
        { tier: "A′", indent: 0, ref: "Psa 90:3-4", text: "You turn mortals back to dust; a thousand years are like yesterday" },
      ],
      takeaway:
        "Human fragility never makes us homeless because the timeless Creator Himself welcomes every generation inside His own dwelling.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Moses' prayer in Psalm 90 to its precise poetic nuance.",
      pairs: [
        { left: "māʿôn (מָעוֹן, H4583)", right: "Secure dwelling place, refuge, or lasting home" },
        { left: "mēʿôlām ʿaḏ-ʿôlām (v. 2)", right: "From vanishing past to unending future" },
        { left: "šāḇaʿ babbōqer (v. 14)", right: "Satisfy us in the morning with loyal love" },
        { left: "lǝḇaḇ ḥoḵmāh (v. 12)", right: "Heart of wisdom gained by numbering our days" },
      ],
      explanation:
        "Well done! Moses turns forty years of desert tents into the Bible's deepest hymn on eternity and wise living.",
    },
  },

  // 85. PSA 90:1-12
  "sch-w7-psa-90-maon": {
    focalVerse: { bookCode: "PSA", chapter: 90, verse: 1 },
    discoveryHook:
      "Turn the page from Psalm 89—a heartbroken lament over a fallen throne and shattered walls—and notice the editorial genius that opens Book IV of the Psalter. Right where earthly kings failed, Moses steps forward declaring: 'Lord, *You* have been our dwelling place through every generation.' Even when temples fall, God remains the unshakable home of His people.",
    grammarPoints: [
      {
        tag: "Book IV Editorial Hinge",
        detail:
          "Psalm 90 immediately answers Psalm 89's crisis ('Where is Your covenant love?') by reaching back past David all the way to Moses—proving God's reign predates every throne.",
      },
      {
        tag: "Compressing Time · v. 4",
        detail:
          "`כִּי אֶלֶף שָׁנִים בְּעֵינֶיךָ כְּיוֹם אֶתְמוֹל` compares a full millennium to yesterday and a brief night watch—later cited in 2 Peter 3:8 to explain God's patient timing.",
      },
      {
        tag: "Realistic Brevity · v. 10",
        detail:
          "Naming seventy years—or eighty by strength—humbles human pride cleanly so we seek lasting shelter rather than fleeting status.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Time Shrinks Before the Eternal God (Ps 90:4–10)",
      rows: [
        { badge: "Everlasting", ref: "Ps 90:2", dir: "ltr", text: "From everlasting to everlasting (God's span)", barWeight: 8 },
        { badge: "1,000 years", ref: "Ps 90:4", dir: "ltr", text: "Like yesterday that already slipped past", barWeight: 5 },
        { badge: "70–80 years", ref: "Ps 90:10", dir: "ltr", text: "Human lifespan—brief as morning grass", barWeight: 2 },
        { badge: "Night watch", ref: "Ps 90:4", dir: "ltr", text: "Only a few fleeting hours before dawn", barWeight: 1 },
      ],
      takeaway:
        "Seeing how short our bar is beside God's eternity cures trivial anxiety and turns every ordinary day into a gift worth numbering wisely.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Psalm 90:1, tap the rare Hebrew noun meaning 'dwelling place'—echoing Deuteronomy 33:27 as Book IV opens after Psalm 89's ruin.",
      targetStrongs: "H4583",
      explanation:
        "Yes! `מָעוֹן` (*māʿôn*, H4583) reminds exiles without a temple that the Eternal God Himself has always been their home.",
    },
  },

  // 86. DEU 1:29-33
  "sch-w7-deu-1-nasa": {
    focalVerse: { bookCode: "DEU", chapter: 1, verse: 31 },
    discoveryHook:
      "Before Moses recaps forty grueling wilderness years, he hands Israel one of the tenderest sentences in the entire Old Testament: 'You saw how the LORD your God carried you, as a father carries his son, all the way.' And remarkably, a single Greek consonant difference in the Septuagint creates a famous textual mirror in Acts 13:18—between God *nursing/carrying* Israel and *putting up with* them.",
    grammarPoints: [
      {
        tag: "Carried Like a Son · Nāśāʾ (H5375)",
        detail:
          "`נְשָׂאֲךָ` (*nǝśāʾăḵā*) pictures a father lifting a tired child high onto his shoulders across blistering desert ridges, shielding him from danger and heat.",
      },
      {
        tag: "One-Consonant Variant · φ vs. π",
        detail:
          "Greek *etrophophorēsen* ('nursed/carried') and *etropophorēsen* ('endured/put up with') differ by a single letter—preserving a beloved textual discussion in Acts 13:18.",
      },
      {
        tag: "Memory Fuels Courage · v. 30",
        detail:
          "Looking backward at how faithfully God carried past miles equips frightened hearts to step forward without panic.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 1:31 // Acts 13:18",
      cruxTitle: "Carried Gently or Put Up With? A One-Letter Greek Crux",
      columns: [
        {
          witness: "MT (Deuteronomy 1:31)",
          reading: "כַּאֲשֶׁר יִשָּׂא־אִישׁ אֶת־בְּנוֹ",
          dir: "rtl",
          translation: "As a man carries his son",
          note: "Uses *nāśāʾ* (H5375), unmistakably describing tender parental carrying through the desert.",
        },
        {
          witness: "LXX / P45 / B (Acts 13:18)",
          reading: "ἐτροφοφόρησεν",
          dir: "ltr",
          translation: "He nursed / carried them (with phi: φ)",
          note: "Matches Deuteronomy 1:31's warm picture of parental care (*trophophoreō*).",
        },
        {
          witness: "Majority MSS (Acts 13:18)",
          reading: "ἐτροποφόρησεν",
          dir: "ltr",
          translation: "He put up with them (with pi: π)",
          note: "Shifts one letter (*φ → π*, *tropophoreō*), reflecting patient endurance toward Israel's grumbling.",
        },
      ],
      verdict:
        "Both Greek readings are remarkably true to Israel's wilderness story, yet the *nāśāʾ* Hebrew original tilts strongly toward *etrophophorēsen*—a father lovingly carrying his child.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or term from Deuteronomy 1:29–33 to its exact meaning.",
      pairs: [
        { left: "nāśāʾ (H5375)", right: "Carried gently, like a father hoisting his son" },
        { left: "etrophophorēsen (φ)", right: "Carried / cared for like a parent" },
        { left: "etropophorēsen (π)", right: "Patiently put up with / endured" },
        { left: "hōlēḵ lip̄nêḵem (v. 30)", right: "Going actively ahead of you to fight for you" },
      ],
      explanation:
        "Spot on! One single Greek letter (`φ` vs. `π`) reminds us how carefully textual critics weigh manuscripts against the Hebrew source.",
    },
  },

  // 87. DEU 4:32-40
  "sch-w7-deu-4-en-od": {
    focalVerse: { bookCode: "DEU", chapter: 4, verse: 35 },
    discoveryHook:
      "Modern theories sometimes claim ancient Israel merely believed their tribal god was stronger than rival deities. Deuteronomy 4:35 and 39 smash that theory flat in four stark Hebrew words: *YHWH hûʾ hā-ʾĕlōhîm, ʾên ʿôḏ*—'The LORD, He is God; there is *no other*!' Across heaven above and earth beneath, YHWH stands completely alone.",
    grammarPoints: [
      {
        tag: "Absolute Exclusivity · ʾÊn ʿÔḏ",
        detail:
          "`אֵין עוֹד` combines the existential negative `אֵין` (H369, 'there is not') with `עוֹד` (H5750, 'another/still/besides'). In verse 35, `מִלְּבַדּוֹ` reinforces it: 'apart from Him.'",
      },
      {
        tag: "Twin Unprecedented Wonders · vv. 33–34",
        detail:
          "Moses challenges history with two shocks: what people ever heard a living God speak from fire and survived, or were plucked intact out of another superpower?",
      },
      {
        tag: "Head to Heart · v. 39",
        detail:
          "`וְיָדַעְתָּ … וַהֲשֵׁבֹתָ אֶל־לְבָבֶךָ` calls for both knowledge (*yāḏaʿ*) and deep internalization—literally 'bring it back onto your heart.'",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Total Scope of YHWH's Uniqueness (Deut 4:32–39)",
      rows: [
        { badge: "History", ref: "Deu 4:32", dir: "ltr", text: "From the day God created humankind across the earth", barWeight: 3 },
        { badge: "Sky", ref: "Deu 4:32", dir: "ltr", text: "From one end of the heavens to the other", barWeight: 4 },
        { badge: "Cosmos", ref: "Deu 4:39", dir: "ltr", text: "In heaven above AND on the earth below — no other!", barWeight: 6 },
      ],
      takeaway:
        "Deuteronomy's monotheism isn't cautious local pride; it sweeps across all history, all skies, and all earth declaring there is literally no second.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Deuteronomy 4:35, tap the Hebrew word *ʿôḏ* (rendered 'other') inside the blazing monotheistic formula *ʾên ʿôḏ* ('there is no other').",
      targetStrongs: "H5750",
      explanation:
        "Got it! `עוֹד` (*ʿôḏ*, H5750) paired with `אֵין` (*ʾên*) later becomes Isaiah's favorite thunderclap declaration of the one true God (Isa 45:5, 18, 22).",
    },
  },

  // 88. DEU 6:4-9
  "sch-deut-6-shema": {
    focalVerse: { bookCode: "DEU", chapter: 6, verse: 4 },
    discoveryHook:
      "Morning and evening for three thousand years, faithful Jews have anchored life in the six Hebrew words of the Shema. Surrounded by Canaanite polytheism dividing rain, fertility, and harvest among rival gods, Israel proclaims YHWH alone is *ʾeḥāḏ*—One, undivided, without rival. And because God is wholly One, our love cannot stay neatly partitioned: heart, entire living self, and every ounce of *mǝʾōḏ* belong to Him.",
    grammarPoints: [
      {
        tag: "Compound or Unique Oneness · ʾEḥāḏ (H259)",
        detail:
          "`אֶחָד` (*ʾeḥāḏ*) declares absolute uniqueness and loyalty ('the LORD alone') as well as unified wholeness—the same word used when husband and wife become 'one flesh' (Gen 2:24).",
      },
      {
        tag: "Triple Devotion · Lēḇāḇ / Nepeš / Mǝʾōḏ",
        detail:
          "Mind-will (`לֵבָב`, H3824), whole living self (`נֶפֶשׁ`, H5315), and `מְאֹד` (H3966)—normally an adverb meaning 'very/muchness!' Loving God with your *very-muchness* covers all strength, resources, and margin.",
      },
      {
        tag: "Sharpen / Impress · Šinnan (H8150)",
        detail:
          "`וְשִׁנַּנְתָּם` (v. 7) literally means 'sharpen/etch repeatedly'—turning dinner tables, walking trails, bedtime, and sunrise into natural classrooms of faith.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 6:4",
      cruxTitle: "Ancient Witnesses to the Shema Confession",
      columns: [
        {
          witness: "MT (Leningrad Codex)",
          reading: "שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד",
          dir: "rtl",
          translation: "Hear, O Israel: the LORD our God, the LORD is One",
          note: "Scribes famously enlarge the final `ע` of *šǝmaʿ* and `ד` of *ʾeḥāḏ*, spelling `עֵד` (*ʿēḏ*, 'WITNESS!').",
        },
        {
          witness: "Nash Papyrus (c. 2nd c. BC)",
          reading: "שמע ישראל יהוה אלהינו יהוה אחד",
          dir: "rtl",
          translation: "Identical Shema text with short prelude",
          note: "Pre-Qumran Egyptian devotional papyrus preserving the exact words attached after the Ten Commandments.",
        },
        {
          witness: "LXX / Mark 12:29",
          reading: "κύριος ὁ θεὸς ἡμῶν κύριος εἷς ἐστιν",
          dir: "ltr",
          translation: "The Lord our God, the Lord is one",
          note: "Quoted verbatim by Jesus when asked to name the single greatest commandment.",
        },
      ],
      verdict:
        "Even across centuries and continents—from the Nash Papyrus and Qumran *tefillin* to Jesus' lips in Jerusalem—the Shema stands rock-solid as Israel's defining creed.",
    },
    diagram: {
      kind: "chiasm",
      title: "From One God to Undivided Love (Deut 6:4–5)",
      lines: [
        { tier: "A", indent: 0, ref: "Deu 6:4a", text: "Hear, O Israel: the LORD our God" },
        { tier: "B", indent: 1, ref: "Deu 6:4b", text: "The LORD is One (ʾeḥāḏ — undivided, unique)", isPivot: true },
        { tier: "A′", indent: 0, ref: "Deu 6:5", text: "Love the LORD with all heart, all life, and all your 'muchness' (mǝʾōḏ)" },
      ],
      takeaway:
        "Oneness of God demands wholeness of love: you cannot hand half your week to an undivided King.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each foundational word of the Shema to its rich Hebrew nuance.",
      pairs: [
        { left: "ʾeḥāḏ (אֶחָד, H259)", right: "One, unique, and wholly undivided" },
        { left: "lēḇāḇ (לֵבָב, H3824)", right: "Inner control center: mind, thought, and will" },
        { left: "nepeš (נֶפֶשׁ, H5315)", right: "Your entire breathing, living self" },
        { left: "mǝʾōḏ (מְאֹד, H3966)", right: "All your 'very-muchness' — resources & vigor" },
      ],
      explanation:
        "Perfect! Notice how the Shema's call echoes straight into everyday moments—sitting at home, walking the road, lying down, and rising up.",
    },
  },

  // 89. DEU 7:6-9
  "sch-deu-7-chashaq": {
    focalVerse: { bookCode: "DEU", chapter: 7, verse: 7 },
    discoveryHook:
      "In one of the sharpest cures for spiritual arrogance ever written, Moses strips away every illusion about why God chose Israel. It was never because they were mighty, numerous, or impressive—they were actually the fewest of all peoples. God simply bound His affection tightly to them using *ḥāšaq*, a passionate verb of deep, uncoerced attachment whose reason lives entirely inside His own faithful heart.",
    grammarPoints: [
      {
        tag: "Passionate Attachment · Ḥāšaq (H2836)",
        detail:
          "`חָשַׁק` (*ḥāšaq*) conveys being deeply bound or smitten with love (used of romantic longing in Gen 34:8). Choosing Israel flowed straight from God's eager affection, not obligation.",
      },
      {
        tag: "Faithful God · Hā-ʾĒl Han-Neʾĕmān (v. 9)",
        detail:
          "`הָאֵל הַנֶּאֱמָן` uses the Niphal participle of *ʾāman* (the root of 'Amen!'), celebrating God as rock-solid, utterly dependable across a thousand generations.",
      },
      {
        tag: "Prized Possession Echo · Sǝgullāh",
        detail:
          "Verse 6 recalls Exodus 19:5's royal heirloom term `סְגֻלָּה` (H5459)—proving Israel's treasure status rests on the King's choosing, never Israel's résumé.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Grace Flips Human Metrics (Deut 7:6–9)",
      rows: [
        { badge: "Israel's size", ref: "Deu 7:7", dir: "ltr", text: "The fewest of all peoples on earth", barWeight: 1 },
        { badge: "God's love", ref: "Deu 7:8", dir: "ltr", text: "Set affection (ḥāšaq) & redeemed from slavery", barWeight: 4 },
        { badge: "Covenant reach", ref: "Deu 7:9", dir: "ltr", text: "Faithful (neʾĕmān) to a thousand generations!", barWeight: 7 },
      ],
      takeaway:
        "If God chose you because of your résumé, insecurity would never end—because He chose out of His own love, His faithfulness holds firm for a thousand generations.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In Deuteronomy 7:7, tap the passionate Hebrew verb *ḥāšaq* rendered 'set His affection'—describing God's uncoerced attachment to the smallest nation.",
      targetStrongs: "H2836",
      explanation:
        "Yes! `חָשַׁק` (*ḥāšaq*, H2836) anchors election not in human greatness, but in God's own fierce, freely given delight.",
    },
  },

  // 90. DEU 8:1-10
  "sch-w6-deu-8-anah": {
    focalVerse: { bookCode: "DEU", chapter: 8, verse: 3 },
    discoveryHook:
      "Wilderness years were never aimless wandering—Moses calls them a carefully run classroom. Notice how verse 3 explains forty years of manna: 'so that you might know that man does not live on bread alone, but on every *outgoing* of the mouth of the LORD.' That exact Hebrew phrase points past dry ink toward God's living, sustaining voice—the very weapon Jesus wields first against temptation in Matthew 4:4.",
    grammarPoints: [
      {
        tag: "Humble Dependence · ʿĀnāh (H6031)",
        detail:
          "`וַיְעַנְּךָ` (Piel of *ʿānāh*) means 'brought you low into humble trust,' never sadistic crushing—paired cleanly with verse 5's tender image of a father disciplining (*yāsar*) his son.",
      },
      {
        tag: "Living Utterance · Môṣāʾ Pî-YHWH",
        detail:
          "`כָּל־מוֹצָא פִי־יְהוָה` literally translates 'every going-forth from the mouth of YHWH'—encompassing both written Scripture and God's ongoing creative decrees.",
      },
      {
        tag: "Gratitude Anchor · Bāraḵ (v. 10)",
        detail:
          "Verse 10 launches the classic Jewish meal grace: when you eat and are satisfied, *bless* (`וּבֵרַכְתָּ`, H1288) the LORD—guarding prosperous hearts against pride.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 8:3 // Matt 4:4",
      cruxTitle: "From Hebrew 'Outgoing' to Greek 'Living Word'",
      columns: [
        {
          witness: "MT (Deuteronomy 8:3)",
          reading: "כָּל־מוֹצָא פִי־יְהוָה",
          dir: "rtl",
          translation: "Every outgoing from the mouth of YHWH",
          note: "Uses *môṣāʾ* (H4161), literally 'that which proceeds forth'—stressing God's active, sustaining speech.",
        },
        {
          witness: "LXX (Deuteronomy 8:3)",
          reading: "παντὶ ῥήματι τῷ ἐκπορευομένῳ διὰ στόματος θεοῦ",
          dir: "ltr",
          translation: "Every spoken word proceeding through the mouth of God",
          note: "Supplies *rhēma* (spoken utterance) cleanly to capture *môṣāʾ*'s dynamic force.",
        },
        {
          witness: "Jesus (Matthew 4:4)",
          reading: "ἐπὶ παντὶ ῥήματι ἐκπορευομένῳ",
          dir: "ltr",
          translation: "On every word proceeding from God's mouth",
          note: "After forty fasting days—echoing Israel's forty years—the faithful Son trusts God's voice over instant bread.",
        },
      ],
      verdict:
        "Where Israel stumbled in forty hungry years, Jesus stood firm in forty hungry days—proving Deuteronomy 8:3 by living every syllable out loud.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each wilderness-classroom Hebrew term in Deuteronomy 8:1–10 to its exact meaning.",
      pairs: [
        { left: "ʿānāh (עָנָה, H6031)", right: "Humbled into trusting dependence (not cruelty)" },
        { left: "môṣāʾ pî-YHWH (v. 3)", right: "Every living utterance proceeding from God's mouth" },
        { left: "yāsar (יָסַר, H3256)", right: "Loving parental coaching and discipline (v. 5)" },
        { left: "bāraḵ (בָּרַךְ, H1288)", right: "Blessing God with grateful praise after eating (v. 10)" },
      ],
      explanation:
        "Well finished! All 45 lessons of Part 2 now shine—tracing God's faithfulness from the Red Sea hymn all the way to the doorway of the Promised Land.",
    },
  },
};
