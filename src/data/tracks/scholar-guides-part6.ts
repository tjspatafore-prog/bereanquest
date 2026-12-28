import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_6: Record<string, ScholarStudyGuide> = {
  // 226. EZK 37:1–14
  "sch-w6-ezk-37-ruach": {
    focalVerse: { bookCode: "EZK", chapter: 37, verse: 9 },
    discoveryHook:
      "In just fourteen verses, the Hebrew noun rûaḥ fires ten times, seamlessly sliding between breath, wind, and God's own Spirit. Ezekiel 37:9 packs three of those occurrences into one breath while borrowing the exact creation verb from Genesis 2:7.",
    grammarPoints: [
      {
        tag: "Polysemous Leitwort",
        detail:
          "רוּחַ (rûaḥ) shifts from physical breath in v. 5, to cosmic four winds in v. 9, to Yahweh's own indwelling Spirit in v. 14 without changing a single consonant.",
      },
      {
        tag: "Gen 2:7 Verb Echo",
        detail:
          "וּפְחִי (ûpǝḥî, Qal imperative of נָפַח, nāpaḥ) mirrors Genesis 2:7 where Yahweh breathes life into dust, staging Israel's renewal as a second creation.",
      },
      {
        tag: "Two-Stage Sequence",
        detail:
          "Verses 7–8 assemble tendons, flesh, and skin with zero rûaḥ yet; only the prophetic summons of v. 9 brings the corpses upright as a living army.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "רוּחַ (rûaḥ)",
        meaning: "wind, breath, spirit (Dan 2:35; 4:8)",
      },
      {
        language: "LXX Greek",
        term: "πνεῦμα (pneuma)",
        meaning: "renders rûaḥ across breath, wind, and Spirit, echoed in John 3:8",
      },
      {
        language: "Arabic",
        term: "rūḥ / rīḥ",
        meaning: "splits the single Semitic root into 'spirit' and 'wind'",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "One Word, Three Resurrection Notes: rûaḥ in Ezk 37",
      pairs: [
        {
          leftWord: "רוּחַ",
          leftTranslit: "rûaḥ (v. 5–6)",
          leftRoots: "ר־ו־ח",
          leftGloss: "breath inside lungs",
          rightWord: "רוּחוֹת",
          rightTranslit: "rûḥôṯ (v. 9)",
          rightRoots: "ר־ו־ח",
          rightGloss: "four cosmic winds",
          relation: "same root widens from body to sky",
          dir: "rtl",
        },
        {
          leftWord: "רוּחִי",
          leftTranslit: "rûḥî (v. 14)",
          leftRoots: "ר־ו־ח",
          leftGloss: "My Spirit within you",
          rightWord: "נָפַח",
          rightTranslit: "nāpaḥ (v. 9)",
          rightRoots: "נ־פ־ח",
          rightGloss: "breathe (Gen 2:7)",
          relation: "resurrection replays Eden's first breath",
          dir: "rtl",
        },
      ],
      takeaway:
        "English splits breath, wind, and Spirit into three words; Hebrew keeps them fused so the reader hears creation and resurrection in one syllable.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the imperative verb that deliberately replays Genesis 2:7, where God breathed life into Adam's nostrils.",
      targetStrongs: "H5301",
      explanation:
        "H5301 (נָפַח, nāpaḥ, 'breathe') appears only 12 times in the Hebrew Bible—linking Ezekiel's valley directly back to Yahweh forming Adam from dust and breathing life into him.",
    },
  },

  // 227. EZK 47:1–12
  "sch-w7-ezk-47-river": {
    focalVerse: { bookCode: "EZK", chapter: 47, verse: 12 },
    discoveryHook:
      "A trickle slipping out beneath the temple threshold swells every thousand cubits with zero tributaries joining it—ankle, knee, waist, then deep enough for swimming. When that fresh stream hits the Dead Sea, the Hebrew verb rāpaʾ says the brine is literally healed alive.",
    grammarPoints: [
      {
        tag: "Healing Verb",
        detail:
          "יֵרָפְאוּ (yērāpǝʾû, Niphal of רָפָא) in vv. 8–9 is medical language: the lifeless salt sea is cured of death.",
      },
      {
        tag: "Rare Swimming Noun",
        detail:
          "שָׂחוּ (śāḥû, 'swimming') in v. 5 is a biblical hapax legomenon, coining a vivid word for water beyond human footing.",
      },
      {
        tag: "Edenic Leaves",
        detail:
          "לִתְרוּפָה (liṯrûpāh, 'for healing') in v. 12 supplies the exact image John adapts in Revelation 22:2 for the leaves of the tree of life.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "θεραπεία (therapeia)",
        meaning: "translates tǝrûpāh in v. 12 and reappears in Rev 22:2",
      },
      {
        language: "Akkadian",
        term: "miptānu / sippu",
        meaning: "temple threshold terminology paralleling Heb. mipṯān (v. 1)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four × 1,000 Cubits: Exponential Temple Stream",
      rows: [
        {
          badge: "1,000",
          ref: "v. 3",
          script: "מֵי אָפְסָיִם",
          dir: "rtl",
          text: "Ankle-deep trickle leaving the east gate",
          barWeight: 25,
        },
        {
          badge: "2,000",
          ref: "v. 4a",
          script: "מֵי בִרְכָּיִם",
          dir: "rtl",
          text: "Knee-deep current with zero side streams",
          barWeight: 50,
        },
        {
          badge: "3,000",
          ref: "v. 4b",
          script: "מֵי מָתְנָיִם",
          dir: "rtl",
          text: "Waist-deep surge pulling the prophet forward",
          barWeight: 75,
        },
        {
          badge: "4,000",
          ref: "v. 5",
          script: "מֵי שָׂחוּ",
          dir: "rtl",
          text: "Uncrossable river deep enough for swimming",
          barWeight: 100,
        },
      ],
      takeaway:
        "No tributary ever feeds the stream—all its rising depth flows solely from the presence dwelling inside the sanctuary.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Ezekiel 47 to its vivid temple-river image.",
      pairs: [
        { left: "מִפְתָּן (mipṯān)", right: "Threshold under which the trickle starts" },
        { left: "שָׂחוּ (śāḥû)", right: "Hapax noun for water deep enough to swim" },
        { left: "רָפָא (rāpaʾ)", right: "Medical verb for healing the Dead Sea" },
        { left: "תְּרוּפָה (tǝrûpāh)", right: "Healing leaf echoed in Revelation 22:2" },
      ],
      explanation:
        "Every stage of Ezekiel's vision uses ordinary body and medical vocabulary to turn the deadest landscape on earth into a second Eden.",
    },
  },

  // 228. DAN 2:34–35, 44–45
  "sch-dan-2-aramaic": {
    focalVerse: { bookCode: "DAN", chapter: 2, verse: 34 },
    discoveryHook:
      "At Daniel 2:4b the text pivots from Hebrew into Imperial Aramaic, the diplomatic tongue from Egypt to India, so every pagan empire can hear its expiration date. A single uncut stone breaks loose without human hands and grows into a mountain filling the entire earth.",
    grammarPoints: [
      {
        tag: "Aramaic Relative Idiom",
        detail:
          "דִּי־לָא בִידַיִן (dî-lāʾ ḇîḏayin, 'not with hands') uses the Aramaic particle dî and dual noun yaḏayin to signal supernatural, non-human origin.",
      },
      {
        tag: "Hitpael/Hitpeel Passive",
        detail:
          "הִתְגְּזֶרֶת (hiṯgǝzereṯ, 'was cut out') leaves the stone-cutter unnamed, acting as a reverent passive pointing to the God of heaven.",
      },
      {
        tag: "Chaff Metaphor",
        detail:
          "Aramaic עֻוּר (ʿûr, 'chaff') on a summer threshing floor contrasts featherweight empire pride with a stone that expands permanently.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "אֶבֶן (ʾeḇen)",
        meaning: "counterpart to Aramaic ʾaḇnāʾ ('stone', H69)",
      },
      {
        language: "LXX Greek",
        term: "ἄνευ χειρῶν",
        meaning: "literal 'without hands', echoed as ἀχειροποίητος in 2 Cor 5:1 and Col 2:11",
      },
      {
        language: "Akkadian",
        term: "abnu",
        meaning: "stone, rock, or gemstone across Mesopotamian royal inscriptions",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Dream & Interpretation Symmetry in Daniel 2:31–45",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 32–33", text: "Statue metals descend: gold → silver → bronze → iron/clay" },
        { tier: "B", indent: 1, ref: "v. 34", text: "Stone cut out not by human hands strikes the feet" },
        { tier: "C", indent: 2, ref: "v. 35", text: "Empires blow away like chaff; stone fills earth", isPivot: true },
        { tier: "B'", indent: 1, ref: "vv. 38–43", text: "Babylon, inferior kingdoms, and divided iron/clay" },
        { tier: "A'", indent: 0, ref: "vv. 44–45", text: "God sets up an eternal kingdom from the uncut stone" },
      ],
      takeaway:
        "Descending metals grow harder yet more brittle; only the supernatural stone grows organically until nothing else remains.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Aramaic passive verb meaning 'was cut out'—describing the stone loosened without human quarry tools.",
      targetStrongs: "H1505",
      explanation:
        "H1505 (גְּזַר, gǝzar, 'to cut, determine') appears here in the Hitpeel passive stem, leaving God as the implied agent who quarries the Kingdom rock.",
    },
  },

  // 229. DAN 2:34–45
  "sch-w7-dan-2-ebhen": {
    focalVerse: { bookCode: "DAN", chapter: 2, verse: 44 },
    discoveryHook:
      "Nebuchadnezzar wanted a timeless dynasty carved in gold, yet Daniel reads out a reverse mineral chart where each successive empire grows less precious and more fragile. Verse 44 anchors the climax on the Aramaic phrase lǝʿālamîn, swearing that heaven's kingdom can never be passed off to another ruler.",
    grammarPoints: [
      {
        tag: "Aramaic Determinate State",
        detail:
          "Aramaic appends final -āʾ as the definite article, turning אֶבֶן ('stone') into אַבְנָא ('the stone') and טוּר ('mountain') into טוּרָא.",
      },
      {
        tag: "Haphel Causative",
        detail:
          "יְקִים (yǝqîm, Haphel of קוּם, 'raise up') mirrors Hebrew Hiphil: the God of heaven actively installs His own kingdom while human kings fall.",
      },
      {
        tag: "Emphatic Negation",
        detail:
          "לְעָלְמִין לָא תִתְחַבַּל ('for ages it will not be destroyed') stacks an eternal plural noun ahead of a Hitpael passive verb for unbreakable finality.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "לְעוֹלָם (lǝʿôlām)",
        meaning: "matches Aramaic plural לְעָלְמִין (lǝʿālamîn, 'forever')",
      },
      {
        language: "Persian",
        term: "gazar / patikāra",
        meaning: "Imperial Aramaic court era blended Mesopotamian and Persian state vocabulary",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Imperial Aramaic feature in Daniel 2:34–45 to its exact meaning.",
      pairs: [
        { left: "אַבְנָא (ʾaḇnāʾ)", right: "The stone (definite suffix -āʾ)" },
        { left: "דִּי־לָא בִידַיִן", right: "Not by human hands" },
        { left: "טְלַל / עוּר (ʿûr)", right: "Summer threshing-floor chaff" },
        { left: "לְעָלְמִין (lǝʿālamîn)", right: "Forever / for all ages" },
      ],
      explanation:
        "Daniel switches to Imperial Aramaic precisely for the chapters addressed to world empires, using clear definite forms and eternal negatives to outlast every throne.",
    },
  },

  // 230. DAN 3:25
  "sch-w7-dan-3-fourth": {
    focalVerse: { bookCode: "DAN", chapter: 3, verse: 25 },
    discoveryHook:
      "Honest exegesis lets Nebuchadnezzar talk like a Babylonian king, not a Nicene theologian. Peering into the furnace, he gasps that the fourth figure resembles bar-ʾĕlāhîn, 'a son of the gods,' yet notices the three Hebrews are walking completely unbound.",
    grammarPoints: [
      {
        tag: "Plural ʾĔlāhîn",
        detail:
          "Aramaic אֱלָהִין (ʾĕlāhîn) is the indefinite plural 'gods'; in the mouth of a polytheistic king it signals a dazzling heavenly being, which v. 28 also calls 'His angel.'",
      },
      {
        tag: "State-of-Freedom Participle",
        detail:
          "שְׁרַיִן (šǝrayin, passive participle of שְׁרָא) literally means 'untied, released'—the furnace burned only the ropes that bound them.",
      },
      {
        tag: "Negated Harm",
        detail:
          "וַחֲבָל לָא־אִיתַי בְּהוֹן uses the Aramaic existential particle ʾîṯay ('there is') with lāʾ to deny even a single trace of scorching.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "בֶּן־אֱלֹהִים (ben-ʾĕlōhîm)",
        meaning: "Hebrew parallel for Aramaic בַּר־אֱלָהִין (bar-ʾĕlāhîn)",
      },
      {
        language: "Akkadian",
        term: "mār ili",
        meaning: "literally 'son of a god', denoting a divine emissary in ancient Near Eastern courts",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Aramaic phrase from Daniel 3:25 to its plain-sense meaning in the king's mouth.",
      pairs: [
        { left: "בַּר־אֱלָהִין (bar-ʾĕlāhîn)", right: "A son of the gods (heavenly figure)" },
        { left: "שְׁרַיִן (šǝrayin)", right: "Unbound, with ropes burned free" },
        { left: "חֲבָל לָא־אִיתַי", right: "Zero harm or injury upon them" },
        { left: "מַהְלְכִין (mahlǝḵîn)", right: "Walking around freely inside fire" },
      ],
      explanation:
        "Reading bar-ʾĕlāhîn on Nebuchadnezzar's own terms preserves historical honesty while highlighting the canonical wonder of God stepping straight into the flame with His servants.",
    },
  },

  // 231. DAN 7:9–14
  "sch-daniel-7-aramaic": {
    focalVerse: { bookCode: "DAN", chapter: 7, verse: 13 },
    discoveryHook:
      "Four mutated beasts claw up out of a churning chaos sea, but the climax arrives from the opposite direction: one like a human son rides the storm clouds of heaven. In the Old Testament, only Yahweh rides the clouds—making this Aramaic courtroom scene explosive Christology.",
    grammarPoints: [
      {
        tag: "Aramaic Cloud-Rider",
        detail:
          "עִם־עֲנָנֵי שְׁמַיָּא (ʿim-ʿănānê šǝmayyāʾ, 'with the clouds of heaven') transfers Yahweh's exclusive storm-chariot motif (Ps 68:4; Isa 19:1) onto a human figure.",
      },
      {
        tag: "Haphel Approach",
        detail:
          "הַקְרְבוּהִי ('they brought him near') uses the plural indefinite subject for the heavenly court escorting the Son of Man right before the Ancient of Days.",
      },
      {
        tag: "Worship Verb Pǝlaḥ",
        detail:
          "In v. 14, יִפְלְחוּן (yiplǝḥûn, 'serve/worship') uses Daniel's exclusive verb for religious devotion owed strictly to deity (cf. Dan 3:12; 6:16).",
      },
    ],
    cognates: [
      {
        language: "Ugaritic",
        term: "rkb ʿrpt",
        meaning: "'Rider of the Clouds'—ancient Canaanite storm-god title Yahweh claims solely for Himself in Ps 68:4",
      },
      {
        language: "Hebrew",
        term: "בֶּן־אָדָם (ben-ʾāḏām)",
        meaning: "matches Aramaic בַּר אֱנָשׁ (bar ʾĕnāš, 'human being / son of man')",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Aramaic noun naming the storm vehicle reserved exclusively for Yahweh across the Old Testament.",
      targetStrongs: "H6050",
      explanation:
        "H6050 (עֲנָן, ʿănān, 'cloud') marks the decisive clue in Daniel 7:13: empires arise from the chaotic sea, but this human king arrives aboard Yahweh's heavenly cloud-chariot.",
    },
  },

  // 232. DAN 7:13–14
  "sch-w7-dan-7-bar-enash": {
    focalVerse: { bookCode: "DAN", chapter: 7, verse: 14 },
    discoveryHook:
      "Over eighty times in the Gospels, Jesus adopts 'Son of Man' as His signature self-title—not to sound modest, but to echo Daniel 7:13's Aramaic kǝḇar ʾĕnāš. That is precisely why the High Priest tore his robes shouting blasphemy when Jesus quoted it beside Psalm 110:1.",
    grammarPoints: [
      {
        tag: "Threefold Royal Endowment",
        detail:
          "Verse 14 stacks three Aramaic nouns—שָׁלְטָן (šolṭān, dominion), יְקָר (yǝqār, glory), and מַלְכוּ (malḵû, kingship)—given permanently to the Son of Man.",
      },
      {
        tag: "Universal Worship",
        detail:
          "כֹּל עַמְמַיָּא אֻמַּיָּא וְלִשָּׁנַיָּא ('all peoples, nations, and languages') reverses Babel's scattering into global worship (pǝlaḥ).",
      },
      {
        tag: "Indestructible Reign",
        detail:
          "לָא תִתְחַבַּל ('will not be destroyed') uses the Hitpael passive of חבל, answering the beasts' violent rise with permanence.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "υἱὸς ἀνθρώπου",
        meaning: "Greek rendering of bar ʾĕnāš carried directly into Jesus' trial reply in Mark 14:62",
      },
      {
        language: "Syriac",
        term: "br nšʾ",
        meaning: "later Aramaic descendant used seamlessly in the Peshitta Gospels",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Aramaic crown word in Daniel 7:14 to its meaning.",
      pairs: [
        { left: "שָׁלְטָן (šolṭān)", right: "Everlasting dominion and authority" },
        { left: "יְקָר (yǝqār)", right: "Royal honor and radiant glory" },
        { left: "פְּלַח (pǝlaḥ)", right: "Religious worship given to deity" },
        { left: "חֲבַל (ḥăbal)", right: "Destroy (negated: never ruined)" },
      ],
      explanation:
        "Daniel 7:14 fuses royal sovereignty with religious worship, giving Jesus' favorite self-title unmistakable heavenly weight.",
    },
  },

  // 233. DAN 9:24–27
  "sch-w6-dan-9-shavuim": {
    focalVerse: { bookCode: "DAN", chapter: 9, verse: 26 },
    discoveryHook:
      "Daniel prays about Jeremiah's seventy years of exile, and Gabriel responds with a redemption scale seven times larger: seventy 'sevens,' or ten full Jubilee cycles. Then verse 26 drops a haunting Hebrew clause saying the Anointed One will be cut off and have nothing.",
    grammarPoints: [
      {
        tag: "Gender-Marked Plural",
        detail:
          "שָׁבֻעִים (šāḇuʿîm, 'sevens/weeks') takes the unusual masculine plural ending instead of feminine, fitting units of years rather than ordinary calendar weeks.",
      },
      {
        tag: "Six Infinitive Constructs",
        detail:
          "Verse 24 lines up six prefixed lǝ- infinitives in two matching triads: three verbs remove sin, and three establish righteousness and sanctuary consecration.",
      },
      {
        tag: "Cut-Off Idiom",
        detail:
          "יִכָּרֵת מָשִׁיחַ וְאֵין לוֹ ('Messiah will be cut off and nothing for him') uses Niphal of כָּרַת (covenant-cutting or violent death) followed by the bleak particle ʾên.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "ἑβδομήκοντα ἑβδομάδες",
        meaning: "Theodotion and LXX read 'seventy sevens', preserving the Jubilee echo of Lev 25:8",
      },
      {
        language: "Akkadian",
        term: "šibittu",
        meaning: "group of seven, paralleling Semitic šbʿ unit counting",
      },
    ],
    witnessCard: {
      verseRef: "Daniel 9:26",
      cruxTitle: "Cut Off — And Nothing for Himself",
      columns: [
        {
          witness: "MT",
          reading: "יִכָּרֵת מָשִׁיחַ וְאֵין לוֹ",
          dir: "rtl",
          translation: "An anointed one will be cut off and have nothing",
          note: "Literally 'and there is nothing to him'—evoking Isaiah 53:8.",
        },
        {
          witness: "Theodotion Greek",
          reading: "ἐξολοθρευθήσεται χρίσμα καὶ κρίμα οὐκ ἔστιν ἐν αὐτῷ",
          dir: "ltr",
          translation: "Anointing will be destroyed and there is no judgment in him",
          note: "Early Greek witness reads 'anointing' (χρίσμα) and interprets ʾên lô forensically.",
        },
        {
          witness: "Vulgate",
          reading: "occidetur Christus et non erit eius populus",
          dir: "ltr",
          translation: "Christ will be slain and will not have His people",
          note: "Jerome supplies 'people' to smooth the terse Hebrew ellipsis.",
        },
      ],
      verdict:
        "The terse Masoretic reading 'and nothing for him' is both oldest and most evocative, leaving the reader staring at a stripped, forsaken Messiah.",
    },
    diagram: {
      kind: "meter",
      title: "Six Infinitive Goals of the 70 Sevens (Dan 9:24)",
      rows: [
        { badge: "−1", text: "Finish transgression (לְכַלֵּא הַפֶּשַׁע)", barWeight: 60 },
        { badge: "−2", text: "Seal up / end sin (לַחְתֹּם חַטָּאות)", barWeight: 60 },
        { badge: "−3", text: "Atone for iniquity (לְכַפֵּר עָוֺן)", barWeight: 60 },
        { badge: "+1", text: "Bring everlasting righteousness (צֶדֶק עֹלָמִים)", barWeight: 95 },
        { badge: "+2", text: "Seal vision and prophecy (חָזוֹן וְנָבִיא)", barWeight: 95 },
        { badge: "+3", text: "Anoint the Most Holy Place (קֹדֶשׁ קָדָשִׁים)", barWeight: 95 },
      ],
      takeaway:
        "Three infinitives undo exile guilt; three infinitives inaugurate a clean, everlasting sanctuary age.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Niphal verb in Daniel 9:26 describing the Anointed One being violently severed.",
      targetStrongs: "H3772",
      explanation:
        "H3772 (כָּרַת, kāraṯ, 'cut off') is the exact covenant and execution verb used here to announce a suffering, stripped Messiah.",
    },
  },

  // 234. EZR 7:10
  "sch-ezr-7-darash": {
    focalVerse: { bookCode: "EZR", chapter: 7, verse: 10 },
    discoveryHook:
      "In ten crisp Hebrew words, Ezra's biography delivers the gold standard for every Bible student and teacher. Notice the order before teaching ever starts: prepare the heart, dig deep into the text, live it out, and only then instruct others.",
    grammarPoints: [
      {
        tag: "Hiphil Resolve",
        detail:
          "הֵכִין (hēḵîn, Hiphil of כּוּן, 'firmly fixed') governs the direct object לְבָבוֹ ('his heart'), showing deliberate inward readiness precedes skill.",
      },
      {
        tag: "Three lǝ- Infinitive Chain",
        detail:
          "לִדְרוֹשׁ (study/seek), לַעֲשׂוֹת (practice), and לְלַמֵּד (train/teach) cascade in irreversible sequence so exegesis never splits from obedience.",
      },
      {
        tag: "Piel Training Verb",
        detail:
          "לְלַמֵּד (lǝlammēḏ, Piel of לָמַד) emphasizes patient, repeated coaching rather than dropping facts from a podium.",
      },
    ],
    cognates: [
      {
        language: "Post-Biblical Hebrew",
        term: "מִדְרָשׁ (midrāš)",
        meaning: "derives directly from dāraš ('inquire, dig carefully')",
      },
      {
        language: "Aramaic",
        term: "סָפַר (sāpar)",
        meaning: "Ezra's official Persian-era title 'scribe' (Ezr 7:12)",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Ezra 7:10 — Four-Step Rhythm of Faithful Exegesis",
      rows: [
        { badge: "1", script: "הֵכִין לְבָבוֹ", dir: "rtl", text: "Fix the heart — humble posture first", barWeight: 40 },
        { badge: "2", script: "לִדְרוֹשׁ", dir: "rtl", text: "Dig deeply — inquire carefully (dāraš)", barWeight: 65 },
        { badge: "3", script: "לַעֲשׂוֹת", dir: "rtl", text: "Live it out — embodied obedience (ʿāśāh)", barWeight: 85 },
        { badge: "4", script: "וּלְלַמֵּד", dir: "rtl", text: "Teach others — train in covenant life (lāmad)", barWeight: 100 },
      ],
      takeaway:
        "Skipping step three turns biblical scholarship into hollow trivia; Ezra moves straight from heart to study to life to teaching.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew verb from Ezra 7:10 to its role in Ezra's four-step motto.",
      pairs: [
        { left: "הֵכִין (hēḵîn)", right: "Firmly set and prepare his heart" },
        { left: "לִדְרוֹשׁ (liḏrôš)", right: "Diligently search and inquire (root of midrash)" },
        { left: "לַעֲשׂוֹת (laʿăśôṯ)", right: "Practice and embody the Law personally" },
        { left: "לְלַמֵּד (lǝlammēḏ)", right: "Patiently train Israel in God's statutes" },
      ],
      explanation:
        "Ezra 7:10 compresses an entire philosophy of discipleship into four Hebrew verbs that still define healthy Bible teaching.",
    },
  },

  // 235. ZEC 9:9–10
  "sch-w7-zec-9-ani": {
    focalVerse: { bookCode: "ZEC", chapter: 9, verse: 9 },
    discoveryHook:
      "Conquering emperors rode war stallions; peace-making kings entered treaty cities on a donkey. Zechariah 9:9 stacks four surprising adjectives onto Zion's coming ruler—calling Him righteous, saved/victorious, humble, and mounted on a colt.",
    grammarPoints: [
      {
        tag: "Niphal Participle Nôšāʿ",
        detail:
          "נוֹשָׁע (nôšāʿ, Niphal of יָשַׁע) is passive in form—literally 'saved/vindicated by God'—highlighting a king rescued and exalted rather than self-made.",
      },
      {
        tag: "Double Donkey Idiom",
        detail:
          "עַל־חֲמוֹר וְעַל־עַיִר בֶּן־אֲתֹנוֹת uses poetic epexegetical wāw ('even on a colt, foal of a donkey'), clarifying one animal rather than two.",
      },
      {
        tag: "Disarmament Climax",
        detail:
          "Verse 10 pairs הִכְרַתִּי ('I will cut off' chariot and horse) with וְדִבֶּר שָׁלוֹם ('and he will speak peace'), replacing iron weapons with treaty words.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "σῴζων (sōzōn)",
        meaning: "turns Niphal passive 'saved' into active 'saving', shaping Christian exegesis",
      },
      {
        language: "Akkadian",
        term: "atānu / imēru",
        meaning: "she-donkey and donkey, classic royal diplomatic mount in Mari treaty texts",
      },
    ],
    witnessCard: {
      verseRef: "Zechariah 9:9",
      cruxTitle: "Vindicated or Saving? Passive vs. Active Voice",
      columns: [
        {
          witness: "MT",
          reading: "צַדִּיק וְנוֹשָׁע הוּא",
          dir: "rtl",
          translation: "Righteous and saved/vindicated is he",
          note: "Niphal participle (passive/reflexive): the king is delivered by Yahweh.",
        },
        {
          witness: "LXX",
          reading: "δίκαιος καὶ σῴζων αὐτός",
          dir: "ltr",
          translation: "Righteous and saving is he",
          note: "Greek translator renders Niphal as active participle, emphasizing savior role.",
        },
        {
          witness: "Matt 21:5",
          reading: "πραῢς καὶ ἐπιβεβηκὼς ἐπὶ ὄνον",
          dir: "ltr",
          translation: "Gentle and mounted on a donkey",
          note: "Matthew trims to highlight humility and blends Isa 62:11 with Zech 9:9.",
        },
      ],
      verdict:
        "Both truths shine together: the righteous king is vindicated by God (MT) precisely so he can bring salvation and peace to the nations (LXX).",
    },
    diagram: {
      kind: "meter",
      title: "Four Traits of the Peace-King (Zech 9:9)",
      rows: [
        { badge: "1", script: "צַדִּיק", dir: "rtl", text: "Righteous — rules with covenant justice", barWeight: 60 },
        { badge: "2", script: "נוֹשָׁע", dir: "rtl", text: "Vindicated / victorious — saved by God", barWeight: 75 },
        { badge: "3", script: "עָנִי", dir: "rtl", text: "Humble / gentle — zero imperial arrogance", barWeight: 85 },
        { badge: "4", script: "רֹכֵב עַל־חֲמוֹר", dir: "rtl", text: "Riding a donkey's colt — treaty peace, not war", barWeight: 100 },
      ],
      takeaway:
        "Every line flips ancient royal propaganda upside down, culminating in the disarmament of Jerusalem in v. 10.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the word tagged to yāšaʿ (Niphal nôšāʿ)—literally 'saved' or 'vindicated'—rendered 'victorious' in the BSB.",
      targetStrongs: "H3467",
      explanation:
        "H3467 (יָשַׁע, yāšaʿ) stands in the Niphal passive stem (nôšāʿ) here, marking a king whose victory comes directly from God's vindication.",
    },
  },

  // 236. ZEC 12:10
  "sch-zec-12-daqar": {
    focalVerse: { bookCode: "ZEC", chapter: 12, verse: 10 },
    discoveryHook:
      "Read the pronoun shift in Zechariah 12:10 slowly because it has stopped commentators in their tracks for centuries. Yahweh Himself speaks of pouring out a Spirit of grace so Israel looks on 'Me' whom they pierced—and then seamlessly mourns for 'Him' like an only son.",
    grammarPoints: [
      {
        tag: "Striking Pronoun Shift",
        detail:
          "אֵלַי ('unto Me', 1st person) switches immediately to עָלָיו ('over Him', 3rd person) within one breath, linking the pierced figure directly to Yahweh's own person.",
      },
      {
        tag: "Violent Verb Dāqar",
        detail:
          "דָּקָרוּ (dāqārû, 'they pierced') always describes literal physical stabbing or spear-thrusting elsewhere in the Hebrew Bible (Num 25:8; Judg 9:54).",
      },
      {
        tag: "Grace Precedes Tears",
        detail:
          "וְשָׁפַכְתִּי ('I will pour out') precedes mourning—the Spirit of grace and supplication produces repentance rather than human willpower.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "κατωρχήσαντο (katōrchēsanto)",
        meaning: "LXX reads 'mocked/danced against', likely confusing דָּקָרוּ (dqr) with רָקָדוּ (rqd)",
      },
      {
        language: "John 19:37 / Rev 1:7",
        term: "ἐξεκέντησαν (exekentēsan)",
        meaning: "corrects LXX back to the Hebrew meaning 'pierced through' with a spear",
      },
    ],
    witnessCard: {
      verseRef: "Zechariah 12:10",
      cruxTitle: "Pierced (dqr) vs. Mocked (rqd) & 'Me' vs. 'Him'",
      columns: [
        {
          witness: "MT",
          reading: "וְהִבִּיטוּ אֵלַי אֵת אֲשֶׁר־דָּקָרוּ",
          dir: "rtl",
          translation: "They will look on Me, whom they pierced",
          note: "Preserves both 1st-person ʾēlay and literal spear verb dāqārû.",
        },
        {
          witness: "LXX",
          reading: "ἐπιβλέψονται πρός με ἀνθ᾽ ὧν κατωρχήσαντο",
          dir: "ltr",
          translation: "They will look to Me because they mocked/danced",
          note: "Likely transposed similar Hebrew letters d-q-r → r-q-d ('dance/mock').",
        },
        {
          witness: "John 19:37",
          reading: "ὄψονται εἰς ὃν ἐξεκέντησαν",
          dir: "ltr",
          translation: "They will look on the one they pierced",
          note: "Matches MT's 'pierced' directly, reflecting the Roman spear in v. 34.",
        },
      ],
      verdict:
        "Hebrew dāqārû is clearly original; a single consonant swap (d/r) explains the softer LXX reading while John 19:37 restores the sharp original image.",
    },
    diagram: {
      kind: "wordplay",
      title: "Pronoun Shift & Parallel Grief in Zechariah 12:10",
      pairs: [
        {
          leftWord: "אֵלַי",
          leftTranslit: "ʾēlay",
          leftRoots: "אֶל + 1cs",
          leftGloss: "unto Me (Yahweh)",
          rightWord: "עָלָיו",
          rightTranslit: "ʿālāyw",
          rightRoots: "עַל + 3ms",
          rightGloss: "over Him (the pierced)",
          relation: "1st-to-3rd person shift unites God and sufferer",
          dir: "rtl",
        },
        {
          leftWord: "יָחִיד",
          leftTranslit: "yāḥîḏ",
          leftRoots: "י־ח־ד",
          leftGloss: "only child (Gen 22:2)",
          rightWord: "בְּכוֹר",
          rightTranslit: "bǝḵôr",
          rightRoots: "ב־כ־ר",
          rightGloss: "firstborn son",
          relation: "twin covenant grief intensifies lament",
          dir: "rtl",
        },
      ],
      takeaway:
        "Zechariah ties Yahweh's own identity to a pierced firstborn, turning a literal spear-wound into the doorway of national grace.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb meaning 'pierced' or 'run through with a spear'—quoted in both John 19:37 and Revelation 1:7.",
      targetStrongs: "H1856",
      explanation:
        "H1856 (דָּקַר, dāqar) consistently depicts physical piercing in the OT, which is why the Gospel of John saw its stark fulfillment beside the Roman spear at Calvary.",
    },
  },

  // 237. EST 4:14
  "sch-w7-est-4-maqom": {
    focalVerse: { bookCode: "EST", chapter: 4, verse: 14 },
    discoveryHook:
      "Esther never once spells out the divine name Yahweh or Elohim, yet Mordecai slips an unmistakable wink into verse 14. Relief and deliverance will arise from 'another place'—a phrase that later blossomed into Judaism's reverent title Ha-Māqôm, 'The Place,' for God Himself.",
    grammarPoints: [
      {
        tag: "Veiled Divine Designation",
        detail:
          "מִמָּקוֹם אַחֵר (mimmāqôm ʾaḥēr, 'from another place') keeps God unnamed while affirming unstoppable providence above Persian decree.",
      },
      {
        tag: "Physical-Relief Root",
        detail:
          "רֶוַח (rewaḥ, 'relief') literally means 'breathing space / wide room' (cf. Gen 32:16), picturing fresh oxygen rushing into a suffocating crisis.",
      },
      {
        tag: "Providential Kairos Clause",
        detail:
          "וּמִי יוֹדֵעַ אִם־לְעֵת כָּזֹאת ('who knows whether for a time like this') turns royal placement into covenant responsibility.",
      },
    ],
    cognates: [
      {
        language: "Rabbinic Hebrew",
        term: "הַמָּקוֹם (Ha-Māqôm)",
        meaning: "'The Place'—reverent circumlocution for the omnipresent God",
      },
      {
        language: "Arabic",
        term: "raḥb / rūḥ",
        meaning: "shares the Semitic notion of spaciousness and breathing relief",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew gem from Esther 4:14 to its hidden providence nuance.",
      pairs: [
        { left: "רֶוַח (rewaḥ)", right: "Literally 'breathing room / space'" },
        { left: "הַצָּלָה (haṣṣālāh)", right: "Rescue / snatching out of danger" },
        { left: "מָקוֹם אַחֵר", right: "'Another place'—veiled nod to God" },
        { left: "לְעֵת כָּזֹאת", right: "Providential timing turned calling" },
      ],
      explanation:
        "Even with God's name withheld from the ink of Esther, every word of Mordecai's appeal rests squarely on divine sovereignty and timing.",
    },
  },

  // 238. NEH 8:8
  "sch-w7-neh-8-mephorash": {
    focalVerse: { bookCode: "NEH", chapter: 8, verse: 8 },
    discoveryHook:
      "After seventy years in Babylon, everyday Jews spoke Aramaic and struggled to follow classical Hebrew Torah. At the Water Gate, Ezra and the Levites read the scroll mǝpōrāš—making it crystal-clear and translating the sense so every listener could understand.",
    grammarPoints: [
      {
        tag: "Pual Participle Mǝpōrāš",
        detail:
          "מְפֹרָשׁ (mǝpōrāš, Pual of פָּרַשׁ) means 'made distinct, clearly articulated, translated'—matching the administrative Aramaic use in Ezra 4:18.",
      },
      {
        tag: "Giving the Sense",
        detail:
          "וְשׂוֹם שֶׂכֶל (wǝśôm śeḵel, 'setting insight') pairs the raw reading with thoughtful explanation so meaning lands in the mind.",
      },
      {
        tag: "Causative Understanding",
        detail:
          "וַיָּבִינוּ (wayyāḇînû, 'so they understood') shows clarity—not mystifying jargon—is the goal of public Scripture reading.",
      },
    ],
    cognates: [
      {
        language: "Imperial Aramaic",
        term: "מְפָרַשׁ (mǝpāraš)",
        meaning: "used in Ezra 4:18 for reading a Persian royal letter 'distinctly / translated'",
      },
      {
        language: "Post-Biblical Hebrew",
        term: "תַּרְגּוּם (targûm)",
        meaning: "Aramaic synagogue paraphrases born from this exact Water Gate practice",
      },
    ],
    witnessCard: {
      verseRef: "Nehemiah 8:8",
      cruxTitle: "Read 'Clearly' or 'Translated Paragraph by Paragraph'?",
      columns: [
        {
          witness: "MT",
          reading: "מְפֹרָשׁ וְשׂוֹם שֶׂכֶל",
          dir: "rtl",
          translation: "Clearly/explained, and giving the sense",
          note: "Mirrors Ezra 4:18 Aramaic mǝpāraš for making a foreign document clear.",
        },
        {
          witness: "Talmud (b. Meg. 3a)",
          reading: "מְפֹרָשׁ זֶה תַּרְגּוּם",
          dir: "rtl",
          translation: "Mǝpōrāš refers to the Aramaic translation (Targum)",
          note: "Classical Jewish tradition traces live translation directly to Ezra's platform.",
        },
        {
          witness: "LXX / 2 Esdras",
          reading: "καὶ ἐδίδασκεν Εσδρας καὶ διέστελλεν",
          dir: "ltr",
          translation: "And Ezra taught and set apart/explained",
          note: "Emphasizes pedagogical clarity and structured exposition.",
        },
      ],
      verdict:
        "Whether rendered 'distinctly' or 'translated,' mǝpōrāš marks the birth of accessible, audience-centered Bible exposition.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew participle mǝpōrāš ('explaining it' / 'making it clear') that captures Ezra's translation and exposition method.",
      targetStrongs: "H6567",
      explanation:
        "H6567 (פָּרַשׁ, pāraš) in the Pual stem means 'made distinct, clearly explained'—establishing clarity as the non-negotiable mark of faithful teaching.",
    },
  },

  // 239. NEH 8:8–10
  "sch-neh-8-mephorash": {
    focalVerse: { bookCode: "NEH", chapter: 8, verse: 10 },
    discoveryHook:
      "When the returned exiles finally understood the Law, their first reflex was weeping over how short they had fallen. Ezra and Nehemiah interrupt their grief with feast orders—declaring that the joy of the Lord, not chronic guilt, is their stronghold.",
    grammarPoints: [
      {
        tag: "Clarity Sparks Conviction",
        detail:
          "Verses 8–9 link understanding (bîn) directly to weeping (bāḵāh): clear exegesis exposes sin honestly before grace speaks.",
      },
      {
        tag: "Imperative Feast Commands",
        detail:
          "לְכוּ אִכְלוּ … וּשְׁתוּ … וְשִׁלְחוּ ('go, eat… drink… send portions') turn holiness into joyful generosity toward the empty-handed.",
      },
      {
        tag: "Nominal Fortress Clause",
        detail:
          "חֶדְוַת יְהוָה הִיא מָעֻזְּכֶם uses the pronoun הִיא as a crisp equals sign: Yahweh's joy equals your armored fortress.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "חֶדְוָה (ḥeḏwāh)",
        meaning: "borrowed from Aramaic into Late Biblical Hebrew (only Neh 8:10 and 1 Chr 16:27)",
      },
      {
        language: "LXX Greek",
        term: "εὐφροσύνη κυρίου",
        meaning: "translates 'joy of the Lord' as glad celebration, paired with ἰσχύς ('strength')",
      },
    ],
    witnessCard: {
      verseRef: "Nehemiah 8:8–10",
      cruxTitle: "From Understanding to Joy — Textual Echo",
      columns: [
        {
          witness: "MT",
          reading: "כִּי־חֶדְוַת יְהוָה הִיא מָעֻזְּכֶם",
          dir: "rtl",
          translation: "For the joy of the LORD is your stronghold",
          note: "Rare Aramaic-colored noun ḥeḏwāh paired with military fortress noun māʿôz.",
        },
        {
          witness: "1 Esdras 9:51–52",
          reading: "ἡ γὰρ χαρὰ τοῦ κυρίου ἰσχὺς ἡμῶν",
          dir: "ltr",
          translation: "For the joy of the Lord is our strength",
          note: "Greek paraphrase shifts 'your' to communal 'our' for liturgical reading.",
        },
      ],
      verdict:
        "The Water Gate scene pairs clear explanation (v. 8) with covenant feast joy (v. 10), proving Scripture aims to strengthen weary hearts, not crush them.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each stage of the Water Gate revival in Nehemiah 8:8–10.",
      pairs: [
        { left: "מְפֹרָשׁ (v. 8)", right: "Reading made clear and translated" },
        { left: "וְשׂוֹם שֶׂכֶל (v. 8)", right: "Giving insight so meaning lands" },
        { left: "בֹּכִים (v. 9)", right: "Crowds weeping under conviction" },
        { left: "חֶדְוַת יְהוָה (v. 10)", right: "Joy fortress replacing grief with feast" },
      ],
      explanation:
        "Ezra refuses to leave people stuck in tears; faithful teaching leads cleanly from understanding through conviction into strengthening joy.",
    },
  },

  // 240. NEH 8:10
  "sch-w7-neh-8-joy": {
    focalVerse: { bookCode: "NEH", chapter: 8, verse: 10 },
    discoveryHook:
      "Most readers hear 'the joy of the Lord is your strength' as a cheerful slogan, yet the Hebrew noun māʿôz names a stone mountain stronghold. Joy in Nehemiah 8:10 is not flimsy cotton candy—it is armored defense against discouragement.",
    grammarPoints: [
      {
        tag: "Aramaic-Colored Hapax-Pair",
        detail:
          "חֶדְוָה (ḥeḏwāh, 'joy') occurs only twice in the entire Hebrew OT (here and 1 Chr 16:27), echoing the exiles' everyday Aramaic.",
      },
      {
        tag: "Double Genitive Richness",
        detail:
          "חֶדְוַת יְהוָה can carry both senses: the joy Yahweh gives to His people, and Yahweh's own fierce delight over returning children.",
      },
      {
        tag: "Fortress Metaphor",
        detail:
          "מָעֹז (māʿôz) derives from עָזַז ('be strong') and regularly describes walled rock refuges in the Psalms (Ps 27:1; 31:2).",
      },
    ],
    cognates: [
      {
        language: "Biblical Aramaic",
        term: "חֶדְוָה (ḥeḏwāh)",
        meaning: "used at temple dedication joy in Ezra 6:16",
      },
      {
        language: "Arabic",
        term: "ʿazza / maʿāz",
        meaning: "might, refuge, and protected stronghold sharing the root ʿ-z-z",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew fortress noun (māʿôz) meaning a fortified refuge or mountain stronghold—translated 'strength' in the BSB.",
      targetStrongs: "H4581",
      explanation:
        "H4581 (מָעוֹז, māʿôz) pictures stone walls and high crags; Nehemiah reframes celebrating God's goodness as Israel's toughest defense.",
    },
  },

  // 241. MAL 3:1–6
  "sch-w6-mal-3-malak": {
    focalVerse: { bookCode: "MAL", chapter: 3, verse: 1 },
    discoveryHook:
      "Malachi's own name means 'my messenger,' and verse 1 puns directly on it to introduce two distinct visitors: a forerunner who clears the road, and the Lord Himself stepping suddenly into His temple. Yet He arrives not to burn His people down, but like a silversmith skimming dross until the metal gleams.",
    grammarPoints: [
      {
        tag: "Own-Name Wordplay",
        detail:
          "מַלְאָכִי (malʾāḵî, 'My messenger') doubles as the prophet's title and previews the forerunner John the Baptist, paired immediately with מַלְאַךְ הַבְּרִית ('Messenger of the Covenant').",
      },
      {
        tag: "Article of Unique Title",
        detail:
          "הָאָדוֹן (hāʾāḏôn, 'the Lord') with the definite article designates Yahweh Himself entering הֵיכָלוֹ ('His temple').",
      },
      {
        tag: "Piel Refining Verbs",
        detail:
          "וְטִהַר ('he will purify') and וְזִקַּק ('and refine') describe intense yet careful laundering and smelting that saves the gold and silver.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "ἄγγελόν μου (angelon mou)",
        meaning: "translates malʾāḵî; quoted with a shift to 'before you' in Mark 1:2",
      },
      {
        language: "Akkadian",
        term: "bōr / ubbutu",
        meaning: "lye/alkali washing agent paralleling launderer's soap בֹּרִית (bōrîṯ, v. 2)",
      },
    ],
    witnessCard: {
      verseRef: "Malachi 3:1",
      cruxTitle: "Pronoun Shift: 'Before Me' vs. 'Before You'",
      columns: [
        {
          witness: "MT",
          reading: "וּפִנָּה־דֶרֶךְ לְפָנָי",
          dir: "rtl",
          translation: "And he will clear the way before Me",
          note: "Yahweh speaks in 1st person: the forerunner prepares Yahweh's own arrival.",
        },
        {
          witness: "LXX",
          reading: "καὶ ἐπιβλέψεται ὁδὸν πρὸ προσώπου μου",
          dir: "ltr",
          translation: "And he will survey the way before My face",
          note: "Follows MT's 1st-person 'My face.'",
        },
        {
          witness: "Mark 1:2",
          reading: "ὃς κατασκευάσει τὴν ὁδόν σου",
          dir: "ltr",
          translation: "Who will prepare your way",
          note: "Mark blends Exod 23:20 with Mal 3:1, applying Yahweh's arrival straight to Jesus.",
        },
      ],
      verdict:
        "Mark's pronoun shift treats Yahweh's own temple visit in Malachi 3:1 as fulfilled directly in the arrival of Jesus.",
    },
    diagram: {
      kind: "wordplay",
      title: "Two Messengers & Two Purifiers in Malachi 3:1–3",
      pairs: [
        {
          leftWord: "מַלְאָכִי",
          leftTranslit: "malʾāḵî",
          leftRoots: "ל־א־ך + 1cs",
          leftGloss: "My messenger (puns on Malachi)",
          rightWord: "מַלְאַךְ הַבְּרִית",
          rightTranslit: "malʾaḵ hab-bǝrîṯ",
          rightRoots: "ל־א־ך + ב־ר־ת",
          rightGloss: "Messenger of the Covenant (= the Lord)",
          relation: "forerunner announces Yahweh's own entry",
          dir: "rtl",
        },
        {
          leftWord: "אֵשׁ מְצָרֵף",
          leftTranslit: "ʾēš mǝṣārēp̄",
          leftRoots: "צ־ר־ף",
          leftGloss: "refiner's fire (metal)",
          rightWord: "בֹּרִית מְכַבְּסִים",
          rightTranslit: "bōrîṯ mǝḵabbǝsîm",
          rightRoots: "ב־ר־ר / כ־ב־ס",
          rightGloss: "launderer's soap (linen)",
          relation: "both cleanse impurities without destroying treasure",
          dir: "rtl",
        },
      ],
      takeaway:
        "God's arrival is scorching to dross and stains, yet mercifully preserves the silver—anchored in v. 6's unchanging covenant oath.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase in Malachi 3:1–6 to its exact biblical significance.",
      pairs: [
        { left: "מַלְאָכִי (malʾāḵî)", right: "Pun on Malachi's name; forerunner John" },
        { left: "הָאָדוֹן (hāʾāḏôn)", right: "THE Lord arriving in His own temple" },
        { left: "בֹּרִית (bōrîṯ)", right: "Strong alkali soap removing stubborn stains" },
        { left: "לֹא שָׁנִיתִי (v. 6)", right: "God's unchanging loyalty sparing Jacob" },
      ],
      explanation:
        "The final book of the Old Testament closes with twin messengers, gentle refining, and an unchanging covenant promise leading right into Mark 1.",
    },
  },

  // 242. JHN 1:1–5
  "sch-w7-jhn-1-pros": {
    focalVerse: { bookCode: "JHN", chapter: 1, verse: 1 },
    discoveryHook:
      "Three short clauses in John 1:1 pack surgical Trinitarian balance. The imperfect verb ēn declares continuous pre-existence, pros ton theon places the Word face-to-face with the Father, and fronted anarthrous theos affirms full divine nature without erasing the distinction of persons.",
    grammarPoints: [
      {
        tag: "Qualitative Anarthrous Predicate",
        detail:
          "In καὶ θεὸς ἦν ὁ λόγος, θεός lacks the article and stands before the verb (Colwell/Harner rule): it states what the Word is in nature without confusing Him with ὁ θεός (the Father).",
      },
      {
        tag: "Relational Preposition Pros",
        detail:
          "πρὸς τὸν θεόν uses πρός with the accusative to signal dynamic face-to-face communion, never lifeless proximity.",
      },
      {
        tag: "Imperfect vs. Aorist",
        detail:
          "John keeps ἦν (imperfect, 'already was') for the Word in vv. 1–2 and shifts to ἐγένετο (aorist, 'came into being') for every created thing in v. 3.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "בְּרֵאשִׁית (bǝrēʾšîṯ)",
        meaning: "Genesis 1:1 opening echoed by LXX and John's Ἐν ἀρχῇ",
      },
      {
        language: "Aramaic Targums",
        term: "מֵימְרָא (mēmrāʾ)",
        meaning: "'the Word'—reverent divine expression in synagogue Targums",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Stair-Step Anadiplosis in John 1:1–2",
      lines: [
        { tier: "A", indent: 0, ref: "1:1a", text: "In the beginning was the Word (Logos)" },
        { tier: "B", indent: 1, ref: "1:1b", text: "And the Word was with God (pros ton theon)" },
        { tier: "C", indent: 2, ref: "1:1c", text: "And God (theos) was the Word", isPivot: true },
        { tier: "B'", indent: 1, ref: "1:2a", text: "This One was with God (pros ton theon)" },
        { tier: "A'", indent: 0, ref: "1:2b", text: "In the beginning (en archē)" },
      ],
      takeaway:
        "Verse 2 folds the sentence cleanly back to its opening line, sealing both full deity (1c) and personal distinction (1b, 2a).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek grammatical clue in John 1:1–3 to what it protects.",
      pairs: [
        { left: "ἦν (imperfect)", right: "Uncreated, continuous existence before Genesis" },
        { left: "πρὸς τὸν θεόν", right: "Face-to-face personal communion with the Father" },
        { left: "θεός (no article, fronted)", right: "Full divine nature without modalism" },
        { left: "ἐγένετο (aorist, v. 3)", right: "Created things coming into existence" },
      ],
      explanation:
        "Every article, word order, and tense in John's opening three verses guards both full equality and real relationship between Father and Son.",
    },
  },

  // 243. JHN 1:1–18
  "sch-jhn-1-logos": {
    focalVerse: { bookCode: "JHN", chapter: 1, verse: 14 },
    discoveryHook:
      "John's prologue braids Genesis 1, Jewish Wisdom and Memra theology, and Greek philosophy into one breathtaking hymn. Everything descends from eternity into real human flesh in verse 14—so the invisible God finally pitches His tent in our neighborhood.",
    grammarPoints: [
      {
        tag: "Ontological Verb Shift",
        detail:
          "The eternal Word who ἦν ('was') in v. 1 finally ἐγένετο ('became') flesh in v. 14—entering history without surrendering deity.",
      },
      {
        tag: "Blunt Noun Sarx",
        detail:
          "John chooses σάρξ ('flesh'), not softer σῶμα ('body'), highlighting real physical vulnerability and mortality.",
      },
      {
        tag: "Prologue Envelope",
        detail:
          "En archē (v. 1) balances eis ton kolpon tou patros (v. 18), wrapping creation and revelation tightly around receiving Him in vv. 12–13.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "דָּבָר / חָכְמָה",
        meaning: "creative spoken Word (Gen 1) and personified Wisdom (Prov 8)",
      },
      {
        language: "Aramaic",
        term: "שְׁכִינָה (Šǝḵînāh)",
        meaning: "dwelling glory paralleled by ἐσκήνωσεν ('tabernacled') in v. 14",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Literary Chiasm of the Logos Prologue (John 1:1–18)",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 1–2", text: "The Word eternally with God" },
        { tier: "B", indent: 1, ref: "vv. 3–5", text: "Creation, life, and unstoppable light" },
        { tier: "C", indent: 2, ref: "vv. 6–8", text: "John's witness to the light" },
        { tier: "D", indent: 3, ref: "vv. 12–13", text: "Born of God: right to become children", isPivot: true },
        { tier: "C'", indent: 2, ref: "v. 15", text: "John's resumed witness" },
        { tier: "B'", indent: 1, ref: "vv. 16–17", text: "Grace and truth overflowing in Christ" },
        { tier: "A'", indent: 0, ref: "v. 18", text: "Only God in the Father's bosom explains Him" },
      ],
      takeaway:
        "The hymn folds directly onto its pastoral heart: the eternal Word became flesh so humans could be reborn as God's own children.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in John's Prologue to its theological weight.",
      pairs: [
        { left: "ἀρχή (archē)", right: "Echoes Genesis 1:1's beginning" },
        { left: "λόγος (logos)", right: "Creative divine Word and Wisdom" },
        { left: "σάρξ (sarx)", right: "Real, fragile human flesh" },
        { left: "δόξα (doxa)", right: "Visible Shekinah glory revealed in Jesus" },
      ],
      explanation:
        "John weaves Jewish Scripture and Greek vocabulary into one clean arc from eternal creation to flesh-and-blood grace.",
    },
  },

  // 244. JHN 1:14, 18
  "sch-jhn-1-monogenes": {
    focalVerse: { bookCode: "JHN", chapter: 1, verse: 18 },
    discoveryHook:
      "The closing line of John's prologue hides both a startling manuscript reading and the root of an English word. The earliest papyri read monogenēs theos—'the one-and-only God'—and end with exēgēsato, declaring that Jesus literally exegetes the invisible Father.",
    grammarPoints: [
      {
        tag: "Earliest Textual Crux",
        detail:
          "μονογενὴς θεός ('one-and-only God') is supported by P66, P75, Sinaiticus, and Vaticanus; the later reading υἱός ('Son') likely conformed to familiar Johannine wording.",
      },
      {
        tag: "Root of 'Exegesis'",
        detail:
          "ἐξηγήσατο (aorist middle of ἐξηγέομαι, G1834) means 'unfolded, narrated, interpreted completely'—giving us the English word exegesis.",
      },
      {
        tag: "Intimate Bosom Idiom",
        detail:
          "εἰς τὸν κόλπον τοῦ πατρός ('into the Father's side/bosom') uses the exact dining-couch intimacy echoed when John leans near Jesus in 13:23.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "μονογενής (monogenēs)",
        meaning: "translates Hebrew יָחִיד (yāḥîḏ, 'unique/only beloved', Judg 11:34; Ps 22:20)",
      },
      {
        language: "Hebrew",
        term: "חֵיק (ḥēq)",
        meaning: "bosom/lap of closest covenant intimacy, echoed in εἰς τὸν κόλπον",
      },
    ],
    witnessCard: {
      verseRef: "John 1:18",
      cruxTitle: "One-and-Only 'God' vs. One-and-Only 'Son'",
      columns: [
        {
          witness: "P66 / P75 / א* / B",
          reading: "μονογενὴς θεός",
          dir: "ltr",
          translation: "The one-and-only God",
          note: "2nd–4th c. Alexandrian witnesses; harder, more striking phrase matching 1:1c.",
        },
        {
          witness: "A / C³ / Byz / TR",
          reading: "ὁ μονογενὴς υἱός",
          dir: "ltr",
          translation: "The one-and-only Son",
          note: "Later majority reading harmonizing with John 3:16 and 3:18.",
        },
      ],
      verdict:
        "Monogenēs theos is both earlier and harder (lectio difficilior), forming a stunning bookend with theos ēn ho logos in John 1:1.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the final verb of John 1:18—the direct ancestor of our English word 'exegesis,' meaning Jesus unfolded and explained the Father.",
      targetStrongs: "G1834",
      explanation:
        "G1834 (ἐξηγέομαι, exēgeomai) means to lead out, narrate, or interpret clearly. Nobody has seen God—yet Jesus has exegeted Him right in front of us.",
    },
  },

  // 245. JHN 1:14–18
  "sch-w6-jhn-1-eskenosen": {
    focalVerse: { bookCode: "JHN", chapter: 1, verse: 14 },
    discoveryHook:
      "Three Old Testament echoes explode inside four Greek lines. Eskēnōsen replays the consonants of Israel's wandering Tabernacle (miškān), 'grace and truth' translates Exodus 34:6, and charin anti charitos pictures waves of grace constantly replacing the wave before.",
    grammarPoints: [
      {
        tag: "Consonant Echo S-K-N",
        detail:
          "ἐσκήνωσεν (eskēnōsen, 'pitched His tent') shares the exact s-k-n consonant skeleton of Hebrew שָׁכַן (šākan, dwell) and מִשְׁכָּן (miškān, Tabernacle).",
      },
      {
        tag: "Substitution Preposition Anti",
        detail:
          "χάριν ἀντὶ χάριτος (v. 16) literally reads 'grace in place of grace'—unending fresh supply replacing prior grace rather than running dry.",
      },
      {
        tag: "Riveted Eyewitness Verb",
        detail:
          "ἐθεασάμεθα (etheasametha, root of 'theater') describes sustained, awestruck beholding rather than a casual glance.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "מִשְׁכָּן (miškān)",
        meaning: "Tabernacle—literally 'dwelling place', echoed in Greek σκηνή",
      },
      {
        language: "Hebrew",
        term: "חֶסֶד וֶאֱמֶת",
        meaning: "Exod 34:6 covenant pair 'loyal love and faithfulness' → χάρις καὶ ἀλήθεια",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Greek Sounds Awakening Sinai Memories (John 1:14–17)",
      pairs: [
        {
          leftWord: "שָׁכַן / מִשְׁכָּן",
          leftTranslit: "š-k-n / miškān",
          leftRoots: "ש־כ־ן",
          leftGloss: "dwell / Tabernacle tent",
          rightWord: "ἐσκήνωσεν",
          rightTranslit: "eskēnōsen",
          rightRoots: "σ־κ־ν",
          rightGloss: "pitched His tent among us",
          relation: "mirrored s-k-n consonants evoke Shekinah",
          dir: "ltr",
        },
        {
          leftWord: "חֶסֶד וֶאֱמֶת",
          leftTranslit: "ḥesed we-ʾĕmeṯ",
          leftRoots: "Exod 34:6",
          leftGloss: "steadfast love & truth",
          rightWord: "χάριτος καὶ ἀληθείας",
          rightTranslit: "charitos kai alētheias",
          rightRoots: "John 1:14, 17",
          rightGloss: "grace and truth",
          relation: "Moses' glory-flash embodied in flesh",
          dir: "ltr",
        },
      ],
      takeaway:
        "Jesus does not merely visit the temple—He walks through Galilee as God's portable Holy of Holies.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek expression in John 1:14–16 to its Sinai background.",
      pairs: [
        { left: "ἐσκήνωσεν (eskēnōsen)", right: "God pitching His miškān tent in flesh" },
        { left: "ἐθεασάμεθα", right: "Riveted eyewitness gazing (root of theater)" },
        { left: "χάριτος καὶ ἀληθείας", right: "Echo of Exodus 34:6 ḥesed and ʾĕmeṯ" },
        { left: "χάριν ἀντὶ χάριτος", right: "Fresh grace endlessly replacing prior grace" },
      ],
      explanation:
        "Every phrase of John 1:14–16 translates Exodus' tent-dwelling glory into the living person of Jesus.",
    },
  },

  // 246. MAT 1:18–25
  "sch-w6-mat-1-genesis": {
    focalVerse: { bookCode: "MAT", chapter: 1, verse: 21 },
    discoveryHook:
      "Matthew deliberately opens both his book (1:1) and his birth story (1:18) with genesis, echoing the Septuagint's Greek title for the first book of Moses. Then the angel explains the child's name using emphatic autos—'He Himself' will perform the Yahweh-only rescue from sins.",
    grammarPoints: [
      {
        tag: "Septuagint Book Echo",
        detail:
          "γένεσις (genesis, 1:18) recalls LXX Gen 2:4 and 5:1 ('book of the generations'), framing Jesus' arrival as New Creation.",
      },
      {
        tag: "Emphatic Subject Pronoun",
        detail:
          "αὐτὸς γὰρ σώσει ('for He Himself will save') puts unnecessary αὐτός in front for punchy stress: no proxy, He Himself saves.",
      },
      {
        tag: "Plural Fulfillment Verb",
        detail:
          "In v. 23, καλέσουσιν ('they will call Him Immanuel') widens Isaiah's promise to a global chorus recognizing God with us.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "יֵשׁוּעַ (Yēšûaʿ)",
        meaning: "shortened form of Joshua ('Yahweh saves'), matching Greek Ἰησοῦς",
      },
      {
        language: "LXX Greek",
        term: "βίβλος γενέσεως",
        meaning: "exact Septuagint phrase opening Gen 2:4 and Gen 5:1",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek clue in Matthew 1:18–23 to its Old Testament echo.",
      pairs: [
        { left: "γένεσις (genesis)", right: "New creation echoing LXX Genesis 2:4; 5:1" },
        { left: "αὐτὸς σώσει (v. 21)", right: "Emphatic 'He Himself' echoes Ps 130:8" },
        { left: "δίκαιος (v. 19)", right: "Righteous mercy choosing quiet dismissal" },
        { left: "καλέσουσιν (v. 23)", right: "Plural 'they will call' Him God With Us" },
      ],
      explanation:
        "Before Jesus speaks a syllable, Matthew's opening grammar announces a New Creation where Yahweh Himself saves His people from their sins.",
    },
  },

  // 247. LUK 1:1–4
  "sch-w6-luk-1-prologue": {
    focalVerse: { bookCode: "LUK", chapter: 1, verse: 2 },
    discoveryHook:
      "Luke opens his Gospel with a single razor-sharp classical Greek periodic sentence that rivals Thucydides and Josephus. Packed inside four verses sit four technical history words promising carefully checked eyewitness certainty.",
    grammarPoints: [
      {
        tag: "Classical Periodic Sentence",
        detail:
          "All four verses form one sweeping grammatical period leading from a broad concessive setup (ἐπειδήπερ) straight to the purpose clause (ἵνα ἐπιγνῷς).",
      },
      {
        tag: "Compounded Research Verb",
        detail:
          "παρηκολουθηκότι (perfect active participle of παρακολουθέω) depicts tracking sources closely alongside the facts from the very beginning (ἄνωθεν).",
      },
      {
        tag: "Final Assurance Noun",
        detail:
          "ἀσφάλεια (asphaleia, v. 4) sits in the emphatic closing slot—meaning unshakeable, reliable footing you can build life upon.",
      },
    ],
    cognates: [
      {
        language: "Classical Greek",
        term: "αὐτόπτης (autoptēs)",
        meaning: "literally 'seeing for oneself' (ancestor of English autopsy), standard history credential",
      },
      {
        language: "Latin Parallel",
        term: "egregius / κράτιστος",
        meaning: "formal address for Roman equestrian patrons (cf. Acts 23:26; 26:25)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each classical historiographical term in Luke 1:1–4 to its meaning.",
      pairs: [
        { left: "διήγησις (diēgēsis)", right: "Structured, ordered historical narrative" },
        { left: "αὐτόπται (autoptai)", right: "First-hand eyewitnesses (root of autopsy)" },
        { left: "ἀκριβῶς (akribōs)", right: "Thoroughly and accurately investigated" },
        { left: "ἀσφάλεια (asphaleia)", right: "Solid, unshakeable certainty" },
      ],
      explanation:
        "Luke meets the highest standards of ancient Mediterranean historical writing so Theophilus knows faith rests on verified facts.",
    },
  },

  // 248. LUK 1:26–38
  "sch-luk-1-charitoo": {
    focalVerse: { bookCode: "LUK", chapter: 1, verse: 28 },
    discoveryHook:
      "Gabriel greets a teenage village girl with one of the rarest verb forms in Greek: kecharitōmenē, a perfect passive participle built directly on charis ('grace'). The same verb appears only one other time in the entire New Testament—describing every believer in Ephesians 1:6.",
    grammarPoints: [
      {
        tag: "Perfect Passive Participle",
        detail:
          "κεχαριτωμένη (from χαριτόω, G5487) describes an enduring state produced by grace received from God—not merit generated by the recipient.",
      },
      {
        tag: "Only Two NT Uses",
        detail:
          "Luke 1:28 (Mary) and Ephesians 1:6 (all believers 'freely graced' in the Beloved) are the sole NT occurrences of χαριτόω.",
      },
      {
        tag: "Tabernacle Verb Echo",
        detail:
          "ἐπισκιάσει ('will overshadow', v. 35) matches LXX Exodus 40:35 where God's glory cloud settles over the newly built Tabernacle.",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "κεχαριτωμένῳ",
        meaning: "used in Sirach 18:17 for a gracious, favored person receiving kindness",
      },
      {
        language: "Latin Vulgate",
        term: "gratia plena",
        meaning: "Jerome's translation 'full of grace' highlights the abiding perfect-tense state",
      },
    ],
    witnessCard: {
      verseRef: "Luke 1:28",
      cruxTitle: "Rendering the Rare Perfect Passive Kecharitōmenē",
      columns: [
        {
          witness: "Greek NT",
          reading: "χαῖρε, κεχαριτωμένη",
          dir: "ltr",
          translation: "Greetings, favored/graced one!",
          note: "Perfect passive participle of charitoō—permanent state caused by God's gift.",
        },
        {
          witness: "Vulgate (Latin)",
          reading: "Ave, gratia plena",
          dir: "ltr",
          translation: "Hail, full of grace",
          note: "Captures completeness of the state; sometimes misread as merit rather than gift.",
        },
        {
          witness: "Eph 1:6 (Same Verb)",
          reading: "ἧς ἐχαρίτωσεν ἡμᾶς",
          dir: "ltr",
          translation: "With which He freely favored us",
          note: "Clarifies charitoō as pure sovereign grace freely lavished in Christ.",
        },
      ],
      verdict:
        "Comparing Luke 1:28 with Ephesians 1:6 keeps the focus squarely on the Giver: Mary is uniquely blessed because God freely poured grace upon her.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare perfect passive participle built on charis ('grace') that greets Mary as one permanently favored by God.",
      targetStrongs: "G5487",
      explanation:
        "G5487 (χαριτόω, charitoō) appears only here and in Ephesians 1:6—always pointing to free, unmerited divine grace resting on the recipient.",
    },
  },

  // 249. LUK 2:10–14
  "sch-luk-2-eudokia": {
    focalVerse: { bookCode: "LUK", chapter: 2, verse: 14 },
    discoveryHook:
      "One single final Greek letter—sigma (ς)—reshapes our most familiar Christmas carol. The oldest manuscripts read the genitive eudokias rather than nominative eudokia, shifting the promise from vague human 'goodwill' to peace resting on people favored by God.",
    grammarPoints: [
      {
        tag: "One-Letter Case Change",
        detail:
          "εὐδοκίας (genitive singular) attaches directly to ἐν ἀνθρώποις, meaning 'among people of [God's] good pleasure / favor.'",
      },
      {
        tag: "Parallel Two-Line Couplet",
        detail:
          "δόξα (glory) pairs with εἰρήνη (peace); θεῷ (to God) pairs with ἐν ἀνθρώποις εὐδοκίας; ἐν ὑψίστοις (highest) pairs with ἐπὶ γῆς (on earth).",
      },
      {
        tag: "Imperial Title Subversion",
        detail:
          "Verse 11 stamps Sōtēr ('Savior'), Christos, and Kyrios ('Lord')—Caesar Augustus' propaganda labels—straight onto a manger infant.",
      },
    ],
    cognates: [
      {
        language: "DSS Hebrew",
        term: "בְּנֵי רְצוֹנוֹ",
        meaning: "'sons of His good pleasure' (1QH / 4Q) confirms Semitic idiom behind ἀνθρώποις εὐδοκίας",
      },
      {
        language: "Aramaic",
        term: "רְעוּתָא (rǝʿûṯāʾ)",
        meaning: "good pleasure/will—exact Semitic background for Greek εὐδοκία",
      },
    ],
    witnessCard: {
      verseRef: "Luke 2:14",
      cruxTitle: "One Letter Changes the Carol: eudokias vs. eudokia",
      columns: [
        {
          witness: "א* / A / B* / D / W",
          reading: "ἐν ἀνθρώποις εὐδοκίας",
          dir: "ltr",
          translation: "Among people of [God's] favor",
          note: "Oldest uncials across Alexandria & West; matches Qumran 'sons of good pleasure.'",
        },
        {
          witness: "א² / B³ / Byz / TR",
          reading: "ἐν ἀνθρώποις εὐδοκία",
          dir: "ltr",
          translation: "Toward men, goodwill",
          note: "Dropping final sigma yields a tidy three-clause rhythm favored by later scribes.",
        },
        {
          witness: "Qumran (1QH 12:32)",
          reading: "בני רצונו",
          dir: "rtl",
          translation: "Sons of His favor / good pleasure",
          note: "Confirms a live 1st-century Jewish idiom for recipients of sovereign grace.",
        },
      ],
      verdict:
        "Genitive eudokias wins hands down on both early manuscript weight and Qumran idiom—turning sentiment into a proclamation of God's free grace.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the word carrying the decisive single-letter sigma variant (eudokias) marking people on whom God's favor rests.",
      targetStrongs: "G2107",
      explanation:
        "G2107 (εὐδοκία, eudokia) stands in the genitive singular (eudokias) in the earliest codices, echoing the Dead Sea Scrolls idiom 'people of God's favor.'",
    },
  },

  // 250. MRK 1:9–15
  "sch-mrk-1-schizo": {
    focalVerse: { bookCode: "MRK", chapter: 1, verse: 10 },
    discoveryHook:
      "Mark reads like a sprint race punctuated over forty times by euthys ('immediately'). At Jesus' baptism, while Matthew and Luke describe the sky simply opening, Mark chooses schizō—violently ripping open—to answer Isaiah 64:1's desperate prayer.",
    grammarPoints: [
      {
        tag: "Violent Tearing Verb",
        detail:
          "σχιζομένους (present passive participle of σχίζω, G4977) matches the exact verb Mark later uses for the temple curtain tearing top to bottom in 15:38.",
      },
      {
        tag: "Kinetic Adverb Euthys",
        detail:
          "εὐθύς (G2112) fires roughly 41 times across Mark's brief Gospel, propelling readers straight from baptism into wilderness battle.",
      },
      {
        tag: "Trinitarian Scene",
        detail:
          "Verses 10–11 present Son, Spirit (descending into/upon Him), and Father's voice simultaneously in one crisp frame.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "קָרַע (qāraʿ)",
        meaning: "'rend, tear' in Isa 64:1 ('O that You would rend the heavens!')",
      },
      {
        language: "LXX Greek",
        term: "ἀνοίγω vs. σχίζω",
        meaning: "LXX Isa 64:1 softens to anoigō ('open'), but Mark restores the fierce Hebrew tear",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Schizō Bookend: Sky Torn (1:10) & Curtain Torn (15:38)",
      pairs: [
        {
          leftWord: "σχιζομένους",
          leftTranslit: "schizomenous",
          leftRoots: "Mark 1:10",
          leftGloss: "heavens ripped open",
          rightWord: "ἐσχίσθη",
          rightTranslit: "eschisthē",
          rightRoots: "Mark 15:38",
          rightGloss: "temple veil ripped top to bottom",
          relation: "same tearing verb brackets Jesus' entire mission",
          dir: "ltr",
        },
        {
          leftWord: "φωνὴ ἐκ τῶν οὐρανῶν",
          leftTranslit: "Mark 1:11",
          leftRoots: "baptism",
          leftGloss: "'You are My beloved Son'",
          rightWord: "υἱὸς θεοῦ",
          rightTranslit: "Mark 15:39",
          rightRoots: "cross",
          rightGloss: "'Truly this man was God's Son'",
          relation: "opening & closing torn boundaries unveil the Son",
          dir: "ltr",
        },
      ],
      takeaway:
        "Mark uses schizō exclusively at Jordan and Golgotha—removing both the barrier above us and the veil separating us from God.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the violent tearing verb (schizō) answering Isaiah 64:1 and matching the ripped temple veil in Mark 15:38.",
      targetStrongs: "G4977",
      explanation:
        "G4977 (σχίζω, schizō) replaces polite 'opening' with a cosmic rip—echoing Israel's plea for God to tear the sky and come down.",
    },
  },

  // 251. MRK 1:14–15
  "sch-w7-mrk-1-kairos": {
    focalVerse: { bookCode: "MRK", chapter: 1, verse: 15 },
    discoveryHook:
      "Jesus' very first recorded sentence in Mark packs two electrifying perfect-tense verbs: the decisive hour stands fulfilled, and God's kingdom has drawn near to stay. Even the noun euangelion ('gospel') steals Rome's headline term used for Caesar's birthday announcements.",
    grammarPoints: [
      {
        tag: "Perfect Passive Peplērōtai",
        detail:
          "πεπλήρωται ὁ καιρός ('the appointed moment stands fulfilled') uses the perfect tense to announce a completed shift with permanent ongoing results.",
      },
      {
        tag: "Kairos vs. Chronos",
        detail:
          "καιρός (G2540) marks a ripe, history-splitting crisis moment rather than ticking clock time (χρόνος).",
      },
      {
        tag: "Believe 'In' the Gospel",
        detail:
          "πιστεύετε ἐν τῷ εὐαγγελίῳ uses the rare ἐν preposition after πιστεύω—inviting listeners to step inside the royal good news.",
      },
    ],
    cognates: [
      {
        language: "Inscriptional Greek",
        term: "εὐαγγέλια (euangelia)",
        meaning: "Priene Calendar Inscription (9 BC) hails Caesar Augustus' birth as 'good tidings'",
      },
      {
        language: "Hebrew",
        term: "בְּשׂוֹרָה (bǝśôrāh)",
        meaning: "Isa 52:7's battlefield herald shouting 'Your God reigns!'",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in Mark 1:15 to its royal announcement punch.",
      pairs: [
        { left: "καιρός (kairos)", right: "Ripe, decisive breakthrough moment" },
        { left: "πεπλήρωται (perfect)", right: "Stands fulfilled right now with lasting effect" },
        { left: "ἤγγικεν (perfect)", right: "Has broken near and remains within reach" },
        { left: "εὐαγγέλιον (euangelion)", right: "Royal herald news eclipsing Caesar's PR" },
      ],
      explanation:
        "Mark 1:15 sounds less like quiet advice and more like a royal decree reshaping the calendar of the world.",
    },
  },

  // 252. MRK 1:40–45
  "sch-w7-mrk-1-leper": {
    focalVerse: { bookCode: "MRK", chapter: 1, verse: 41 },
    discoveryHook:
      "Mark 1:41 hides one of the most fascinating textual puzzles in the Gospels. Most Greek manuscripts describe Jesus as moved with gut-deep compassion, yet Codex Bezae and Old Latin copies read 'moved with anger'—raising the classic question of why any scribe would invent an angry Jesus.",
    grammarPoints: [
      {
        tag: "Lectio Difficilior",
        detail:
          "ὀργισθείς ('angered') is much harder theologically than σπλαγχνισθείς ('moved with compassion'), leading many scholars to argue later scribes softened anger toward disease into compassion.",
      },
      {
        tag: "Touching the Untouchable",
        detail:
          "ἥψατο ('He touched') breaks Leviticus 13 quarantine before speaking the healing word—yet purity flows outward instead of defilement flowing inward.",
      },
      {
        tag: "Great Role Reversal",
        detail:
          "In v. 45, the healed outcast walks freely into towns while Jesus stays outside in solitary places—a quiet preview of the cross.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "רַחֲמִים (raḥămîm)",
        meaning: "visceral 'womb-compassion' mirrored by Greek σπλαγχνίζομαι ('moved in the gut')",
      },
      {
        language: "Old Latin",
        term: "iratus",
        meaning: "translates ὀργισθείς ('indignant/angry') in manuscripts a, ff², r¹",
      },
    ],
    witnessCard: {
      verseRef: "Mark 1:41",
      cruxTitle: "Moved With 'Compassion' vs. Moved With 'Anger'",
      columns: [
        {
          witness: "D / Old Latin (a, ff², r¹)",
          reading: "ὀργισθείς",
          dir: "ltr",
          translation: "Filled with anger / indignation",
          note: "Harder reading (cf. Jesus' stern verb ἐμβριμησάμενος in v. 43); targets disease's cruelty.",
        },
        {
          witness: "א / A / B / C / Byz",
          reading: "σπλαγχνισθείς",
          dir: "ltr",
          translation: "Moved with deep compassion",
          note: "Vast majority reading; fits Mark 6:34 and 8:2 where Jesus pities suffering crowds.",
        },
      ],
      verdict:
        "Even scholars stay divided—either way, the harder reading ὀργισθείς explains why scribes might soften it, and never softens Jesus' instant, gentle touch.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the participle meaning 'moved with gut-deep compassion' (where Codex Bezae reads the puzzling variant 'moved with anger').",
      targetStrongs: "G4697",
      explanation:
        "G4697 (σπλαγχνίζομαι, splagchnizomai) describes visceral compassion felt in the inward parts—standing opposite the harder textual variant orgistheis ('angered').",
    },
  },

  // 253. LUK 4:16–21
  "sch-w6-luk-4-aphesis": {
    focalVerse: { bookCode: "LUK", chapter: 4, verse: 18 },
    discoveryHook:
      "Inside the Nazareth synagogue, Jesus does classic first-century rabbinic exegesis called gezerah shavah. He splices a line from Isaiah 58:6 straight into Isaiah 61:1–2 because both Septuagint passages hinge on one shared catchword: aphesis, meaning Jubilee release.",
    grammarPoints: [
      {
        tag: "Gezerah Shavah Technique",
        detail:
          "Linking two Scripture texts by one shared Greek word—ἄφεσις (G859, 'release/liberty/forgiveness')—fuses Isaiah 61:1 and Isaiah 58:6 into one manifesto.",
      },
      {
        tag: "Selective Pause",
        detail:
          "Jesus rolls the scroll shut right before Isaiah 61:2's 'day of vengeance,' declaring the age of Jubilee favor has opened first.",
      },
      {
        tag: "Perfect Fulfillment",
        detail:
          "In v. 21, πεπλήρωται ('stands fulfilled') announces the prophecy is not merely explained—it is happening before their ears.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "דְּרוֹר (dǝrôr)",
        meaning: "Lev 25:10 Jubilee 'liberty' translated as ἄφεσις in LXX Isaiah 61:1",
      },
      {
        language: "Rabbinic Aramaic",
        term: "גְּזֵרָה שָׁוָה",
        meaning: "'equal decree'—standard rabbinic rule connecting verses via identical catchwords",
      },
    ],
    witnessCard: {
      verseRef: "Luke 4:18–19",
      cruxTitle: "Composite LXX Quote: Isa 61:1–2 + Isa 58:6",
      columns: [
        {
          witness: "Isa 61:1–2 (MT)",
          reading: "לִקְרֹא לִשְׁבוּיִם דְּרוֹר",
          dir: "rtl",
          translation: "To proclaim liberty (dǝrôr) to captives",
          note: "Does not include the line 'set the oppressed free' or 'sight to the blind.'",
        },
        {
          witness: "LXX Isa 61:1 & 58:6",
          reading: "ἀποστεῖλαι τεθραυσμένους ἐν ἀφέσει",
          dir: "ltr",
          translation: "To send out the broken/oppressed in release (aphesis)",
          note: "Exact clause pulled from Isa 58:6 via shared catchword ἄφεσις.",
        },
        {
          witness: "Luke 4:18",
          reading: "κηρύξαι αἰχμαλώτοις ἄφεσιν … ἀποστεῖλαι τεθραυσμένους ἐν ἀφέσει",
          dir: "ltr",
          translation: "Proclaim release… send out the oppressed in release",
          note: "Preserves both occurrences of aphesis in one seamless sermon text.",
        },
      ],
      verdict:
        "By reading Luke alongside MT and LXX Isaiah, we watch Jesus apply authentic Second Temple catchword exegesis to proclaim true Jubilee.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the catchword aphesis ('liberty / release / forgiveness') that stitches Isaiah 61:1 and Isaiah 58:6 together.",
      targetStrongs: "G859",
      explanation:
        "G859 (ἄφεσις, aphesis) bridges Jubilee liberty in Leviticus 25, freedom for the oppressed in Isaiah 58, and forgiveness of sins across Luke-Acts.",
    },
  },

  // 254. JHN 1:29
  "sch-w7-jhn-1-lamb": {
    focalVerse: { bookCode: "JHN", chapter: 1, verse: 29 },
    discoveryHook:
      "John the Baptist crushes four Old Testament sacrifices into one nine-word headline. Look closely at two sharp Greek choices: ho airōn is a present participle ('who lifts and bears away'), and tēn hamartian is singular—picturing the combined mass of the world's sin lifted onto one Lamb.",
    grammarPoints: [
      {
        tag: "Present Participle Ho Airōn",
        detail:
          "ὁ αἴρων (present active participle of αἴρω, G142) captures ongoing, decisive lifting and carrying away—fusing Passover protection with Yom Kippur removal.",
      },
      {
        tag: "Singular 'Sin' + 'World'",
        detail:
          "τὴν ἁμαρτίαν (singular) treats human rebellion as one crushing collective weight, while τοῦ κόσμου removes every ethnic boundary.",
      },
      {
        tag: "Amnos vs. Arnion",
        detail:
          "John's Gospel uses ἀμνός (G286, echoing LXX Isa 53:7's silent lamb), whereas Revelation switches to ἀρνίον (small slaughtered lamb standing on the throne).",
      },
    ],
    cognates: [
      {
        language: "LXX Greek",
        term: "ἀμνός (amnos)",
        meaning: "matches the silent lamb led to slaughter in LXX Isaiah 53:7",
      },
      {
        language: "Hebrew",
        term: "נָשָׂא עָוֺן (nāśāʾ ʿāwōn)",
        meaning: "'lift/bear iniquity' (Exod 34:7; Lev 16:22; Isa 53:12)",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek detail in John 1:29 to its Old Testament background.",
      pairs: [
        { left: "ἀμνός (amnos)", right: "Echoes Isa 53:7, Exod 12, and Gen 22:8" },
        { left: "ὁ αἴρων (present ptcp.)", right: "Lifts up and carries away (Lev 16:22)" },
        { left: "τὴν ἁμαρτίαν (singular)", right: "Entire collective mass of human rebellion" },
        { left: "τοῦ κόσμου (of the world)", right: "Zero ethnic borders around the rescue" },
      ],
      explanation:
        "In one breathtaking pointer sentence, John fuses Abraham's ram, Moses' Passover, Aaron's scapegoat, and Isaiah's Servant onto Jesus.",
    },
  },

  // 255. JHN 3:1–8
  "sch-john-3-anothen": {
    focalVerse: { bookCode: "JHN", chapter: 3, verse: 3 },
    discoveryHook:
      "John loves deliberate double-meaning, and Nicodemus walks straight into two of them in one night. Anōthen means both 'again' and 'from above,' while pneuma means both 'wind' and 'Spirit'—exposing how earthly logic misses a heavenly rebirth.",
    grammarPoints: [
      {
        tag: "Dual Adverb Anōthen",
        detail:
          "ἄνωθεν (G509) means 'again / anew' AND 'from above' (used exclusively for 'from above' later in John 3:31 and 19:11); Nicodemus grabs the wrong layer.",
      },
      {
        tag: "Wind-Spirit Wordplay",
        detail:
          "πνεῦμα (G4151) opens v. 8 as blowing wind and closes the same sentence as the Holy Spirit, mirroring Hebrew rûaḥ and Ezekiel 37.",
      },
      {
        tag: "Passive Birth Verb",
        detail:
          "γεννηθῇ (aorist passive subjunctive) proves new birth is something received from God, never a ladder climbed by effort.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "רוּחַ (rûaḥ)",
        meaning: "single noun behind Greek πνεῦμα linking wind and Spirit (cf. Ezk 37:9)",
      },
      {
        language: "Aramaic",
        term: "מִן־לְעֵלָא",
        meaning: "'from above', capturing the heavenly thrust of Jesus' reply",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Johannine Double-Meanings in John 3:3–8",
      pairs: [
        {
          leftWord: "ἄνωθεν",
          leftTranslit: "anōthen (layer 1)",
          leftRoots: "Nicodemus hears",
          leftGloss: "again / a second time",
          rightWord: "ἄνωθεν",
          rightTranslit: "anōthen (layer 2)",
          rightRoots: "Jesus intends",
          rightGloss: "from above (heavenly origin)",
          relation: "one adverb exposes earthly vs. heavenly vision",
          dir: "ltr",
        },
        {
          leftWord: "πνεῦμα",
          leftTranslit: "pneuma (v. 8a)",
          leftRoots: "Hebrew rûaḥ",
          leftGloss: "wind blowing freely",
          rightWord: "πνεῦμα",
          rightTranslit: "pneuma (v. 8b)",
          rightRoots: "Hebrew rûaḥ",
          rightGloss: "Spirit birthing life",
          relation: "unseen cause, unmistakable visible effects",
          dir: "ltr",
        },
      ],
      takeaway:
        "John crafts intentional ambiguity so the reader must rise from physical literalism to Spirit-born understanding.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the key Greek adverb (anōthen) that deliberately means both 'again' and 'from above,' sparking Nicodemus' confused reply.",
      targetStrongs: "G509",
      explanation:
        "G509 (ἄνωθεν, anōthen) operates on two tracks at once—and John uses it again in 3:31 ('comes from above') and 19:11 ('given from above') to confirm Jesus' heavenly meaning.",
    },
  },

  // 256. JHN 3:16
  "sch-w7-jhn-3-houtos": {
    focalVerse: { bookCode: "JHN", chapter: 3, verse: 16 },
    discoveryHook:
      "Over-familiarity hides the sharpest edge of John 3:16. Houtōs does not only gush 'so much'—it primarily means 'in this manner,' pointing backward to the lifted serpent in v. 14 and forward to God handing over His unique Son for a hostile world.",
    grammarPoints: [
      {
        tag: "Manner Adverb Houtōs",
        detail:
          "οὕτως (G3779) defines the shape of God's love: 'in this costly way—that He gave His only Son.'",
      },
      {
        tag: "Adjective Monogenēs",
        detail:
          "μονογενής (G3439) combines monos ('only') and genos ('kind') to mean 'one-of-a-kind / uniquely beloved,' echoing Isaac in Genesis 22:2.",
      },
      {
        tag: "Johannine Kosmos",
        detail:
          "In John, κόσμος denotes humanity in darkened rebellion (cf. 1:10; 15:18)—making God's self-giving love far more staggering than affection for an innocent planet.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "יָחִיד (yāḥîḏ)",
        meaning: "'only/beloved' applied to Isaac in Gen 22:2—even though Abraham also had Ishmael",
      },
      {
        language: "LXX Greek",
        term: "αἰώνιος (aiōnios)",
        meaning: "translates ʿôlām: life belonging to the coming age already enjoyed now",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term in John 3:16 to its sharper original-text nuance.",
      pairs: [
        { left: "οὕτως (houtōs)", right: "In this costly manner (not merely 'so much')" },
        { left: "κόσμος (kosmos)", right: "A rebellious, darkened humanity" },
        { left: "μονογενής (monogenēs)", right: "One-of-a-kind / uniquely beloved" },
        { left: "ζωὴ αἰώνιος", right: "Life of the coming age starting right now" },
      ],
      explanation:
        "Restoring houtōs, kosmos, and monogenēs turns a familiar slogan back into a breathtaking portrait of costly rescue.",
    },
  },

  // 257. JHN 4:21–26
  "sch-w6-jhn-4-pneumati": {
    focalVerse: { bookCode: "JHN", chapter: 4, verse: 23 },
    discoveryHook:
      "When Jesus tells the Samaritan woman that true worship happens 'in spirit and truth,' Greek drops just one preposition en before both nouns. That tight syntax binds Spirit-birthed devotion and Jesus-anchored reality into one unified act instead of splitting emotion from intellect.",
    grammarPoints: [
      {
        tag: "Single-Preposition Link",
        detail:
          "ἐν πνεύματι καὶ ἀληθείᾳ shares one governing preposition ἐν, joining Spirit and truth as a single indivisible reality (hendiadys-like bond).",
      },
      {
        tag: "Seeking Father",
        detail:
          "ζητεῖ (present active, 'is actively seeking') portrays the Father pursuing true worshipers—turning worship from human climbing into divine finding.",
      },
      {
        tag: "Absolute Egō Eimi",
        detail:
          "Verse 26's ἐγώ εἰμι, ὁ λαλῶν σοι ('I AM—the one speaking to you') drops any predicate, quietly echoing Exodus 3:14.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "אֱמֶת (ʾĕmeṯ)",
        meaning: "reliability and faithfulness—not cold textbook trivia—behind ἀλήθεια",
      },
      {
        language: "Samaritan Aramaic",
        term: "תָּהֵב (Tāhēb)",
        meaning: "'the Restorer', Samaritan expectation matching v. 25's 'He will explain everything'",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek construction in John 4:23–26 to its meaning.",
      pairs: [
        { left: "ἐν πνεύματι καὶ ἀληθείᾳ", right: "One preposition unites Spirit and Truth" },
        { left: "ζητεῖ (zētei)", right: "Father actively seeking true worshipers" },
        { left: "ἀληθινοί (alēthinoi)", right: "Genuine, real worshipers vs. rival geography" },
        { left: "ἐγώ εἰμι (v. 26)", right: "Subtle Exodus 3:14 self-identification" },
      ],
      explanation:
        "Standing beneath Mount Gerizim, Jesus moves worship off rival mountain ridges and anchors it inside the Spirit and Himself.",
    },
  },

  // 258. MAT 5:3–10
  "sch-mat-5-makarioi": {
    focalVerse: { bookCode: "MAT", chapter: 5, verse: 3 },
    discoveryHook:
      "All eight Beatitudes drop the verb 'are,' ringing out like the Hebrew exclamation ʾašrê: 'Oh, the deep flourishing of the empty-handed!' Greek ptōchoi names not working poor (penēs) but destitute beggars—making the kingdom a gift, never a merit badge.",
    grammarPoints: [
      {
        tag: "Verbless Exclamation",
        detail:
          "μακάριοι (G3107) mirrors LXX Psalms' Hebrew אַשְׁרֵי (ʾašrê), declaring congratulatory blessing rather than handing out entrance rules.",
      },
      {
        tag: "Ptōchoi vs. Penēs",
        detail:
          "πτωχοί (G4434) depicts crouching, empty-handed destitution rather than modest wage-earners (πένης), echoing Isaiah 61:1's good news to the broken.",
      },
      {
        tag: "Present-Tense Envelope",
        detail:
          "Only vv. 3 and 10 use present ἐστίν ('is theirs right now'), framing the future promises of vv. 4–9 inside present kingdom ownership.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "אַשְׁרֵי (ʾašrê)",
        meaning: "Psalms 1:1 and 32:1 exclamation translated μακάριοι in the LXX",
      },
      {
        language: "Hebrew",
        term: "עֲנָוִים (ʿănāwîm)",
        meaning: "humble afflicted poor of Isa 61:1 and Ps 37:11 behind πτωχοί and πραεῖς",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Beatitude Verb Envelope (Matthew 5:3–10)",
      rows: [
        { badge: "v. 3", script: "αὐτῶν ἐστιν", dir: "ltr", text: "PRESENT: Theirs IS the kingdom of heaven", barWeight: 100 },
        { badge: "vv. 4–9", script: "παρακληθήσονται …", dir: "ltr", text: "FUTURE (×6): comforted, inherit, filled, mercy, see God, sons", barWeight: 72 },
        { badge: "v. 10", script: "αὐτῶν ἐστιν", dir: "ltr", text: "PRESENT: Theirs IS the kingdom of heaven", barWeight: 100 },
      ],
      takeaway:
        "Two identical present-tense bookends wrap six future-tense promises—assuring empty-handed disciples that the Kingdom is already theirs.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek word for destitute, empty-handed beggars (ptōchoi)—sharper than ordinary working poor (penēs).",
      targetStrongs: "G4434",
      explanation:
        "G4434 (πτωχός, ptōchos) leaves zero room for self-credit: flourishing in God's Kingdom starts with honest spiritual bankruptcy.",
    },
  },

  // 259. MAT 5:13–16
  "sch-w7-mat-5-salt": {
    focalVerse: { bookCode: "MAT", chapter: 5, verse: 13 },
    discoveryHook:
      "Pure table salt never loses chemistry, yet Dead Sea salt mixed with gypsum washed into flat chalky dust dumped on footpaths. Jesus captures that loss with a sharp Greek verb pun: mōranthē literally means 'goes foolish'—sharing its exact root with mōros ('fool/moron').",
    grammarPoints: [
      {
        tag: "Sharp Pun on Mōros",
        detail:
          "μωρανθῇ (aorist passive subjunctive of μωραίνω, G3471) means both 'grow insipid/tasteless' and 'become foolish' (cf. Rom 1:22; 1 Cor 1:20).",
      },
      {
        tag: "Emphatic Plural Hymeis",
        detail:
          "ὑμεῖς ἐστε ('YOU—collectively—are') places the plural pronoun ahead of the verb in both vv. 13 and 14 for shared mission.",
      },
      {
        tag: "Purpose Chain Hopōs",
        detail:
          "In v. 16, ὅπως ἴδωσιν … καὶ δοξάσωσιν directs public praise away from believers' resumes straight upward to the Father.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "טְפַשׁ (ṭǝpaš)",
        meaning: "carries the exact same double sense of 'tasteless/insipid' and 'foolish/dull'",
      },
      {
        language: "Hebrew",
        term: "תָּפֵל (tāpēl)",
        meaning: "bland, unsalted food (Job 6:6) and foolish nonsense (Lam 2:14)",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Mōranthē: One Verb, Two Edges (Matt 5:13)",
      pairs: [
        {
          leftWord: "μωρανθῇ",
          leftTranslit: "mōranthē (literal)",
          leftRoots: "salt image",
          leftGloss: "loses flavor / turns chalky flat",
          rightWord: "μωρός",
          rightTranslit: "mōros (pun)",
          rightRoots: "Matt 5:22 / 1 Cor 1:20",
          rightGloss: "becomes foolish / senseless",
          relation: "blending invisibly into culture makes salt 'foolish'",
          dir: "ltr",
        },
        {
          leftWord: "ἀλίσθησεται",
          leftTranslit: "halisthēsetai",
          leftRoots: "from ἅλς (salt)",
          leftGloss: "how will it be re-salted?",
          rightWord: "καταπατεῖσθαι",
          rightTranslit: "katapateisthai",
          rightRoots: "footpath fate",
          rightGloss: "trampled underfoot like gravel",
          relation: "lost distinctness leaves only road-dust",
          dir: "ltr",
        },
      ],
      takeaway:
        "Both Greek μωραίνω and Semitic ṭǝpaš fuse 'tasteless' and 'foolish'—warning disciples not to surrender their distinct savor.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek verb pun (mōranthē) translated 'loses its savor' that literally shares its root with 'foolish' (mōros).",
      targetStrongs: "G3471",
      explanation:
        "G3471 (μωραίνω, mōrainō) comes from mōros ('foolish'): salt that loses its bite literally acts foolish and ends up trampled like Dead Sea chalk.",
    },
  },

  // 260. MAT 5:17–20
  "sch-matt-5-pleroo": {
    focalVerse: { bookCode: "MAT", chapter: 5, verse: 17 },
    discoveryHook:
      "Before delivering six soaring reinterpretations of Torah, Jesus draws an unmistakable contrast with two architectural Greek verbs. Katalyō means dismantling stone from stone, while plēroō means filling something full to its intended goal—like an acorn becoming an oak.",
    grammarPoints: [
      {
        tag: "Contrast Pair",
        detail:
          "καταλῦσαι (G2647, demolish—used for tearing down the Temple in Matt 24:2) stands opposite πληρῶσαι (G4137, bring to full, overflowing completion).",
      },
      {
        tag: "Smallest Letter & Serif",
        detail:
          "ἰῶτα (G2503, Greek iota representing tiny Hebrew yod י) and κεραία (G2762, tiny corner pen-stroke/horn distinguishing letters like ד and ר) safeguard even microscopic fidelity.",
      },
      {
        tag: "Surpassing Righteousness",
        detail:
          "περισσεύσῃ ('abounds beyond', v. 20) calls not for piling up extra rules but for heart-deep Kingdom righteousness.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "יוֹד (yôḏ)",
        meaning: "smallest letter of the Hebrew alphabet, echoed by Greek ἰῶτα",
      },
      {
        language: "Aramaic",
        term: "תָּג (tag)",
        meaning: "tiny scribal ornament or horn on Hebrew letters, parallel to κεραία",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Demolish vs. Fulfill (Matthew 5:17–18)",
      pairs: [
        {
          leftWord: "καταλῦσαι",
          leftTranslit: "katalysai",
          leftRoots: "κατά + λύω",
          leftGloss: "tear down / dismantle stone by stone",
          rightWord: "πληρῶσαι",
          rightTranslit: "plērōsai",
          rightRoots: "root πλήρης (full)",
          rightGloss: "fill full to intended completion",
          relation: "not destruction, but organic goal reached",
          dir: "ltr",
        },
        {
          leftWord: "ἰῶτα ἕν",
          leftTranslit: "iōta hen",
          leftRoots: "Hebrew yod (י)",
          leftGloss: "smallest alphabet letter",
          rightWord: "μία κεραία",
          rightTranslit: "mia keraia",
          rightRoots: "literally 'little horn'",
          rightGloss: "tiniest ink serif on a stroke",
          relation: "every letter holds purpose until accomplished",
          dir: "ltr",
        },
      ],
      takeaway:
        "Jesus never scraps the blueprint of the Law and Prophets—He builds the finished house the blueprint was always pointing toward.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in Matthew 5:17–20 to its concrete picture.",
      pairs: [
        { left: "καταλύω (katalyō)", right: "Demolish or loosen stone from stone" },
        { left: "πληρόω (plēroō)", right: "Fill full to its intended goal" },
        { left: "ἰῶτα (iōta)", right: "Smallest letter (mirroring Hebrew yod)" },
        { left: "κεραία (keraia)", right: "Tiny ink serif distinguishing letters" },
      ],
      explanation:
        "Matthew 5:17–18 uses vivid builder and scribal metaphors to prove Jesus brings the Hebrew Scriptures to full blossom.",
    },
  },

  // 261. MAT 6:9–13
  "sch-mat-6-epiousios": {
    focalVerse: { bookCode: "MAT", chapter: 6, verse: 11 },
    discoveryHook:
      "Origen marveled that the adjective epiousios in the Lord's Prayer never appeared anywhere in earlier Greek literature—Matthew and Luke hold the earliest surviving uses. Right below it, 'debts' reflects the Aramaic noun ḥôḇāʾ, explaining why Luke writes 'sins' for the exact same prayer.",
    grammarPoints: [
      {
        tag: "Ultimate Hapax Word",
        detail:
          "ἐπιούσιος (G1967) is unattested before the Gospels; scholars trace it either to ἐπί + οὐσία ('necessary for existence') or ἐπί + ἰέναι ('for the coming day').",
      },
      {
        tag: "Aramaic Substrate Ḥôḇāʾ",
        detail:
          "ὀφειλήματα ('debts', v. 12) translates Aramaic חוֹבָא (ḥôḇāʾ), a single word covering both financial debt and moral sin.",
      },
      {
        tag: "Inverted Petition Pyramid",
        detail:
          "Three 'Your' petitions (Name, Kingdom, Will) anchor God's glory before three 'us' petitions (bread, pardon, rescue).",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "חוֹבָא (ḥôḇāʾ)",
        meaning: "means both 'debt' (Matt 6:12) and 'sin/guilt' (Luke 11:4)",
      },
      {
        language: "Latin Vulgate",
        term: "supersubstantialem",
        meaning: "Jerome renders Matt 6:11 'supersubstantial', preserving the epi + ousia derivation",
      },
    ],
    witnessCard: {
      verseRef: "Matthew 6:11–12",
      cruxTitle: "Mystery Adjective Epiousios & Aramaic 'Debts/Sins'",
      columns: [
        {
          witness: "Matt 6:11 (Greek)",
          reading: "τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον",
          dir: "ltr",
          translation: "Our daily / tomorrow's / essential bread",
          note: "Two competing etymologies: epi+ousia ('for existence') vs. epi+ienai ('for the coming day').",
        },
        {
          witness: "Vulgate (Jerome)",
          reading: "panem nostrum supersubstantialem",
          dir: "ltr",
          translation: "Our supersubstantial bread",
          note: "Follows epi + ousia in Matthew while keeping quotidianum ('daily') in Luke 11:3.",
        },
        {
          witness: "Luke 11:4 vs. Matt 6:12",
          reading: "ἁμαρτίας vs. ὀφειλήματα",
          dir: "ltr",
          translation: "'Sins' vs. 'debts'",
          note: "Both accurately translate one shared Aramaic word: ḥôḇāʾ.",
        },
      ],
      verdict:
        "Even scholars pause in wonder at epiousios: whether 'today's needed portion' or 'coming-day manna,' it trains daily dependence on the Father.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap Greek's most famous mystery word (epiousios)—unattested in prior literature and translated 'daily' in the Lord's Prayer.",
      targetStrongs: "G1967",
      explanation:
        "G1967 (ἐπιούσιος, epiousios) appears only in Matthew 6:11 and Luke 11:3 across the entire Bible—teaching daily reliance like Israel gathering morning manna.",
    },
  },

  // 262. MAT 6:25–34
  "sch-w7-mat-6-merimnao": {
    focalVerse: { bookCode: "MAT", chapter: 6, verse: 25 },
    discoveryHook:
      "Six times in ten verses, Jesus forbids merimnaō ('be anxious/worry'). Built from the same root as merizō ('divide or tear apart'), the word pictures a mind split between today's provision and imaginary tomorrows—until verse 33 pulls it back together around one single priority.",
    grammarPoints: [
      {
        tag: "Sixfold Repetition",
        detail:
          "μεριμνάω (G3309) strikes six times in vv. 25, 27, 28, 31, and 34 (twice), turning the paragraph into a rhythmic diagnosis of divided attention.",
      },
      {
        tag: "Prohibition Tense Nuance",
        detail:
          "μὴ μεριμνᾶτε (present imperative, v. 25) urges disciples to stop living in ongoing anxiety, contrasting with aorist μὴ μεριμνήσητε (vv. 31, 34).",
      },
      {
        tag: "Unified Counter-Verb",
        detail:
          "ζητεῖτε δὲ πρῶτον ('but seek first', v. 33) answers split-mind worry with one laser-focused kingdom pursuit.",
      },
    ],
    cognates: [
      {
        language: "Classical Greek",
        term: "μερίζω (merizō)",
        meaning: "cognate verb 'divide, split into pieces', illuminating anxiety's fragmented focus",
      },
      {
        language: "LXX Greek",
        term: "κλίβανος (klibanos)",
        meaning: "clay baking oven (v. 30) fired with dried wildflower stalks",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Split Mind vs. Single Goal (Matthew 6:25–33)",
      pairs: [
        {
          leftWord: "μεριμνάω (×6)",
          leftTranslit: "merimnaō",
          leftRoots: "cognate μερίζω",
          leftGloss: "pulled apart / anxious",
          rightWord: "ζητεῖτε πρῶτον",
          rightTranslit: "zēteite prōton",
          rightRoots: "Matt 6:33",
          rightGloss: "seek first one Kingdom",
          relation: "single devotion heals a divided mind",
          dir: "ltr",
        },
      ],
      takeaway:
        "Anxiety shreds attention across tomorrow's unknowns; trust gathers the whole mind back under one heavenly Father's care.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in Matthew 6:25–34 to its everyday Galilean clue.",
      pairs: [
        { left: "μεριμνάω (merimnaō)", right: "Mind pulled apart by anxious distraction" },
        { left: "κρίνα (krina)", right: "Brief wild Galilean blooms out-dressing Solomon" },
        { left: "κλίβανος (klibanos)", right: "Clay baking oven fueled with dried grass" },
        { left: "κακία (kakia, v. 34)", right: "Tomorrow's own sufficient daily trouble" },
      ],
      explanation:
        "Jesus grounds anti-anxiety theology in ordinary sights—working birds, brief hillside flowers, and clay ovens—all held inside the Father's care.",
    },
  },

  // 263. MAT 7:1–5
  "sch-w7-mat-7-dokos": {
    focalVerse: { bookCode: "MAT", chapter: 7, verse: 3 },
    discoveryHook:
      "You can practically hear the carpenter from Nazareth making a hillside crowd burst out laughing. Karphos is a microscopic wood-chip speck, while dokos is a massive structural roof-beam—turning a hypocritical critic into an eye surgeon swinging a timber from his own socket.",
    grammarPoints: [
      {
        tag: "Comic Scale Contrast",
        detail:
          "κάρφος (G2595, tiny dry splinter/speck) contrasts absurdly with δοκός (G1385, heavy load-bearing roof timber).",
      },
      {
        tag: "Seeing Clearly To Help",
        detail:
          "διαβλέψεις (v. 5, 'you will see clearly') does not abolish loving correction—it sequences honest self-surgery first, then gentle restoration.",
      },
      {
        tag: "Measure-for-Measure Passive",
        detail:
          "κριθήσεσθε and μετρηθήσεται (v. 2) use judicial passives warning that the harshness you scoop onto others measures back on you.",
      },
    ],
    cognates: [
      {
        language: "Rabbinic Aramaic",
        term: "קִיסָם / קוֹרָה",
        meaning: "famous Talmudic proverb pairing a tiny splinter (qîsām) with a massive beam (qôrāh)",
      },
      {
        language: "Greek Trade Term",
        term: "τέκτων (tektōn)",
        meaning: "wood/stone craftsman (Mark 6:3) fluent in sawdust chips and roof joists",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Carpenter's Comic Hyperbole (Matthew 7:3–5)",
      pairs: [
        {
          leftWord: "κάρφος",
          leftTranslit: "karphos",
          leftRoots: "tiny speck",
          leftGloss: "sawdust splinter in brother's eye",
          rightWord: "δοκός",
          rightTranslit: "dokos",
          rightRoots: "main timber",
          rightGloss: "12-ft roof beam in your own eye",
          relation: "laugh-out-loud absurdity exposes blind hypocrisy",
          dir: "ltr",
        },
      ],
      takeaway:
        "Jesus uses joyful humor to disarm self-righteousness, then invites humble self-examination so we can actually help our brother.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each carpentry and courtroom word from Matthew 7:1–5.",
      pairs: [
        { left: "κάρφος (karphos)", right: "Microscopic wood-chip or straw speck" },
        { left: "δοκός (dokos)", right: "Massive load-bearing roof beam" },
        { left: "ὑποκριτά (hypokrita)", right: "Stage-actor masking his own blind spot" },
        { left: "διαβλέψεις (diablepseis)", right: "Seeing clearly after removing your beam" },
      ],
      explanation:
        "Rather than forbidding all discernment, Jesus restores genuine sight—first operating on ourselves so we help others with humility.",
    },
  },

  // 264. MAT 11:25–30
  "sch-w6-mat-11-epiginosko": {
    focalVerse: { bookCode: "MAT", chapter: 11, verse: 27 },
    discoveryHook:
      "Scholars nickname Matthew 11:27 the 'Johannine thunderbolt' because it flashes pure high Christology right inside a Synoptic Gospel. The Greek uses the intensive compound epiginōskō—exhaustive, mutual knowing shared exclusively between Father and Son, then generously opened by revelation.",
    grammarPoints: [
      {
        tag: "Intensive Compound Verb",
        detail:
          "ἐπιγινώσκει ('thoroughly/fully knows', Greek NT lemma behind BSB's G1921 tag) intensifies γινώσκω with ἐπί to describe complete mutual knowledge.",
      },
      {
        tag: "Symmetric Exclusivity",
        detail:
          "No one knows the Son except the Father, and no one knows the Father except the Son—putting the Son on equal infinite footing with the Father.",
      },
      {
        tag: "Revealing Sovereignty",
        detail:
          "βούληται ἀποκαλύψαι ('chooses to reveal') echoes v. 25, proving true knowledge of God comes by gracious disclosure, never proud intellect.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "יָדַע (yāḏaʿ)",
        meaning: "deep relational covenant knowing rather than detached head-data",
      },
      {
        language: "LXX Greek",
        term: "ἐπίγνωσις (epignōsis)",
        meaning: "full relational knowledge echoing Hos 4:1 and Prov 2:5",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Symmetric Father–Son Knowing (Matthew 11:27)",
      lines: [
        { tier: "A", indent: 0, ref: "27a", text: "All things entrusted to Me by My Father" },
        { tier: "B", indent: 1, ref: "27b", text: "No one fully knows the Son except the Father" },
        { tier: "B'", indent: 1, ref: "27c", text: "No one fully knows the Father except the Son", isPivot: true },
        { tier: "A'", indent: 0, ref: "27d", text: "And anyone to whom the Son chooses to reveal Him" },
      ],
      takeaway:
        "Mutual, exhaustive knowledge belongs strictly to Father and Son—and the Son joyfully shares it with 'little children' (v. 25).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from Matthew 11:25–29 to its theological gem.",
      pairs: [
        { left: "νηπίοις (nēpiois, v. 25)", right: "Little children receiving grace's unveiling" },
        { left: "ἐπιγινώσκει (v. 27)", right: "Exhaustive, mutual Father–Son knowing" },
        { left: "ἀποκαλύψαι (v. 27)", right: "Graciously unveiling the invisible Father" },
        { left: "ταπεινός (tapeinos, v. 29)", right: "Humble in heart—inverted honor virtue" },
      ],
      explanation:
        "Matthew 11:25–29 unites infinite divine mystery with tender accessibility: the all-knowing Son opens His Father's heart to the humble.",
    },
  },

  // 265. MAT 11:28–30
  "sch-mat-11-zygos": {
    focalVerse: { bookCode: "MAT", chapter: 11, verse: 30 },
    discoveryHook:
      "First-century rabbis called their teaching system a 'yoke,' and legal experts loaded exhausting burdens onto villagers. Jesus—a Nazareth craftsman who likely carved wooden ox yokes—calls His yoke chrēstos, meaning not effortless, but kind, smooth, and custom-fitted.",
    grammarPoints: [
      {
        tag: "Nuanced Adjective Chrēstos",
        detail:
          "χρηστός (G5543) carries the sense 'kind, pleasant, well-fitting'—describing a yoke sanded smooth so it never chafes the shoulder.",
      },
      {
        tag: "Echo of Jeremiah 6:16",
        detail:
          "ἀνάπαυσιν ταῖς ψυχαῖς ὑμῶν ('rest for your souls', v. 29) quotes LXX Jeremiah 6:16 word-for-word, promising true covenant rest.",
      },
      {
        tag: "Only Self-Portrait of Heart",
        detail:
          "πραῢς … καὶ ταπεινὸς τῇ καρδίᾳ (v. 29) is the sole place in all four Gospels where Jesus explicitly describes His own heart.",
      },
    ],
    cognates: [
      {
        language: "Hebrew",
        term: "עֹל (ʿōl)",
        meaning: "wooden ox yoke and rabbinic idiom for submitting to Torah instruction",
      },
      {
        language: "Hebrew",
        term: "מַרְגּוֹעַ (margôaʿ)",
        meaning: "Jeremiah 6:16 'resting place' behind Greek ἀνάπαυσις (G372/G373)",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek adjective (chrēstos) translated 'easy,' which actually means 'kind, smooth, and well-fitting'—like a custom-carved yoke.",
      targetStrongs: "G5543",
      explanation:
        "G5543 (χρηστός, chrēstos) never promises zero work; it promises a kind, non-chafing yoke pulled right beside Jesus Himself.",
    },
  },

  // 266. MAT 16:16–19
  "sch-mat-16-petra": {
    focalVerse: { bookCode: "MAT", chapter: 16, verse: 18 },
    discoveryHook:
      "Honest scholarship holds both Greek gender grammar and spoken Aramaic together. In Greek, masculine Petros gives Simon a male name while feminine petra names massive bedrock; behind both sits one spoken Aramaic pun—Kēpāʾ ('You are Kēpāʾ, and on this kēpāʾ!').",
    grammarPoints: [
      {
        tag: "Greek Gender Shift",
        detail:
          "Πέτρος (G4074, masculine) names a man; πέτρα (G4073, feminine) names a bedrock ledge—Greek naturally shifts gender so Peter does not carry a feminine name.",
      },
      {
        tag: "Aramaic Pun Kēpāʾ",
        detail:
          "Since Jesus spoke Aramaic and Paul still calls Peter Κηφᾶς (Cephas, 1 Cor 1:12; Gal 2:9), both words originally echoed כֵּיפָא (kēpāʾ).",
      },
      {
        tag: "Christ the Builder",
        detail:
          "οἰκοδομήσω μου τὴν ἐκκλησίαν ('I will build My church') keeps construction and ownership firmly in Jesus' own hands.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "כֵּיפָא (kēpāʾ)",
        meaning: "means 'rock/stone' with no masculine/feminine split",
      },
      {
        language: "Hebrew",
        term: "מַפְתֵּחַ (maptēaḥ)",
        meaning: "Isaiah 22:22 royal steward's key behind Matthew 16:19's keys of the kingdom",
      },
    ],
    witnessCard: {
      verseRef: "Matthew 16:18",
      cruxTitle: "Greek Gender Shift vs. Underlying Aramaic Pun",
      columns: [
        {
          witness: "Greek NT",
          reading: "σὺ εἶ Πέτρος, καὶ ἐπὶ ταύτῃ τῇ πέτρᾳ",
          dir: "ltr",
          translation: "You are Petros, and on this petra",
          note: "Masculine name Petros paired with feminine bedrock noun petra.",
        },
        {
          witness: "Syriac Peshitta",
          reading: "ܐܢܬ ܗܘ ܟܐܦܐ ܘܥܠ ܗܕܐ ܟܐܦܐ",
          dir: "rtl",
          translation: "You are Kēpāʾ, and on this kēpāʾ",
          note: "Preserves the exact identical Aramaic word in both positions.",
        },
      ],
      verdict:
        "In Greek, gender keeps Simon's name masculine; in Aramaic, one echoing rock-pun highlights the apostolic confession rooted in Christ.",
    },
    diagram: {
      kind: "wordplay",
      title: "Petros / Petra ↔ Aramaic Kēpāʾ (Matt 16:18)",
      pairs: [
        {
          leftWord: "Πέτρος",
          leftTranslit: "Petros (masc.)",
          leftRoots: "Simon's new name",
          leftGloss: "Peter (male form)",
          rightWord: "πέτρα",
          rightTranslit: "petra (fem.)",
          rightRoots: "foundation ledge",
          rightGloss: "this bedrock",
          relation: "Greek gender shifts; spoken Aramaic repeats כֵּיפָא",
          dir: "ltr",
        },
      ],
      takeaway:
        "Whether focusing on Peter's confession or the apostle confessing it, Jesus alone declares: 'I will build My church.'",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each original-language element of Matthew 16:18–19 to its meaning.",
      pairs: [
        { left: "Πέτρος (Petros)", right: "Masculine Greek form for Simon's name" },
        { left: "πέτρα (petra)", right: "Feminine noun for massive bedrock" },
        { left: "כֵּיפָא (Kēpāʾ)", right: "Aramaic 'rock' repeated verbatim in speech" },
        { left: "πύλαι ᾅδου", right: "Defensive gates of Death unable to hold out" },
      ],
      explanation:
        "Holding Greek and Aramaic side by side keeps our exegesis accurate, humble, and focused on Christ the Builder.",
    },
  },

  // 267. MAT 16:18–19
  "sch-w7-mat-16-future-perf": {
    focalVerse: { bookCode: "MAT", chapter: 16, verse: 19 },
    discoveryHook:
      "Hidden behind the simple English phrase 'will be bound in heaven' sits one of Matthew's most astonishing verb tenses: the future perfect periphrastic. Literally, it declares that whatever the church binds or looses on earth will already have been decided in heaven.",
    grammarPoints: [
      {
        tag: "Future Perfect Periphrastic",
        detail:
          "ἔσται δεδεμένον (future of εἰμί + perfect passive participle of δέω) and ἔσται λελυμένον translate literally 'will already have been bound / loosed.'",
      },
      {
        tag: "Heaven Leads, Church Echoes",
        detail:
          "The tense rules out arrogant human dictation; rather, the church faithfully declares and applies heaven's already-settled Gospel verdict.",
      },
      {
        tag: "Rabbinic Legal Pair",
        detail:
          "Binding and loosing mirrors standard Jewish courtroom terms for forbidding and permitting—unlocked directly onto the nations in Acts 2 and 10.",
      },
    ],
    cognates: [
      {
        language: "Rabbinic Hebrew",
        term: "אָסַר / הִתִּיר",
        meaning: "'bind / loose'—standard halakhic terms for forbidding vs. permitting",
      },
      {
        language: "LXX Greek",
        term: "κλεῖς (kleis)",
        meaning: "matches Eliakim's royal house-steward keys in Isa 22:22",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the verb deō ('bind') that teams up with estai in the future perfect periphrastic ('will already have been bound').",
      targetStrongs: "G1210",
      explanation:
        "G1210 (δέω, deō) appears here first as an aorist subjunctive and then as a perfect passive participle—showing earth announcing a verdict heaven has already sealed.",
    },
  },

  // 268. MAT 18:15–20
  "sch-w7-mat-18-kerdaino": {
    focalVerse: { bookCode: "MAT", chapter: 18, verse: 15 },
    discoveryHook:
      "Many read Matthew 18:15–17 like a cold courtroom checklist for expelling people, yet Jesus uses a warm merchant verb for profit: ekerdēsas, 'you have won/gained a priceless treasure.' Reconciliation—never winning an argument or humiliating a sibling—is the entire prize.",
    grammarPoints: [
      {
        tag: "Commercial Gain Verb",
        detail:
          "ἐκέρδησας (aorist active of κερδαίνω, G2770) denotes merchant profit (cf. Matt 16:26; 1 Cor 9:19), casting a restored sibling as priceless gain.",
      },
      {
        tag: "Protective Privacy",
        detail:
          "μεταξὺ σοῦ καὶ αὐτοῦ μόνου ('between you and him alone') insists on 1-on-1 dignity first, shutting down gossip before it spreads.",
      },
      {
        tag: "Presence Promise Context",
        detail:
          "Verse 20's famous 'two or three gathered' sits directly inside hard reconciliation meetings—echoing the rabbinic promise of the Shekinah wherever two gather in God's Word.",
      },
    ],
    cognates: [
      {
        language: "Mishnaic Hebrew",
        term: "שְׁכִינָה (Šǝḵînāh)",
        meaning: "m. Abot 3:2 teaches that when two sit studying Torah, the divine presence dwells between them",
      },
      {
        language: "Hebrew",
        term: "עַל־פִּי שְׁנַיִם",
        meaning: "Deut 19:15 witness safeguard echoed directly in v. 16",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the commercial 'gain/profit' verb (ekerdēsas) translated 'won over,' showing that winning back a brother is the real treasure.",
      targetStrongs: "G2770",
      explanation:
        "G2770 (κερδαίνω, kerdainō) turns peacemaking into treasure-hunting: the goal of confronting sin privately is always joyful restoration.",
    },
  },

  // 269. MRK 2:1–12
  "sch-w6-mrk-2-exousia": {
    focalVerse: { bookCode: "MRK", chapter: 2, verse: 10 },
    discoveryHook:
      "Mark loves his signature 'sandwich' storytelling, nesting a courtroom showdown over legal authority right inside a healing miracle. When Jesus says 'your sins are forgiven,' the present passive verb aphientai works as a Jewish divine passive—claiming heaven's courtroom verdict already operates on earth.",
    grammarPoints: [
      {
        tag: "Divine Passive Aphientai",
        detail:
          "ἀφίενται (present passive of ἀφίημι, G863) discreetly declares 'God forgives your sins right now'—which is why the scribes immediately cry blasphemy.",
      },
      {
        tag: "Jurisdiction Noun Exousia",
        detail:
          "ἐξουσία (G1849) means lawful authority and jurisdiction, distinct from raw force (δύναμις)—claimed here specifically ἐπὶ τῆς γῆς ('on earth').",
      },
      {
        tag: "Daniel 7 Echo",
        detail:
          "Pairing 'Son of Man' with 'authority on earth' recalls Daniel 7:13–14's heavenly King exercising dominion right on Galilee's dirt floor.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "שְׁבַק (šǝḇaq)",
        meaning: "standard Aramaic verb 'release, cancel debt, forgive' underlying ἀφίημι",
      },
      {
        language: "Aramaic",
        term: "שָׁלְטָן (šolṭān)",
        meaning: "Daniel 7:14's royal 'dominion' echoed by Greek ἐξουσία",
      },
    ],
    witnessCard: {
      verseRef: "Mark 2:5",
      cruxTitle: "Present Passive vs. Doric Perfect Form of 'Forgiven'",
      columns: [
        {
          witness: "א / B / D / W",
          reading: "ἀφίενταί σου αἱ ἁμαρτίαι",
          dir: "ltr",
          translation: "Your sins are being forgiven right now",
          note: "Present passive (divine passive): God forgives on the spot.",
        },
        {
          witness: "Byz / TR",
          reading: "ἀφέωνταί σοι αἱ ἁμαρτίαι",
          dir: "ltr",
          translation: "Your sins have been forgiven",
          note: "Harmonizes toward Luke 5:20's Doric perfect form (ἀφέωνται).",
        },
      ],
      verdict:
        "Mark's earliest manuscripts preserve the dynamic present passive aphientai—making the pronouncement feel instantaneous right before the scribes' eyes.",
    },
    diagram: {
      kind: "chiasm",
      title: "Mark's Sandwich Craft (Intercalation) in Mark 2:1–12",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 1–4", text: "Outer crust: lowered mat through a dug-open roof" },
        { tier: "B", indent: 1, ref: "v. 5", text: "Shocking verdict: 'Your sins are forgiven'" },
        { tier: "C", indent: 2, ref: "vv. 6–9", text: "Center filling: scribes' debate & 'Which is easier?'", isPivot: true },
        { tier: "B'", indent: 1, ref: "v. 10", text: "Exousia claimed: Son of Man forgives on earth" },
        { tier: "A'", indent: 0, ref: "vv. 11–12", text: "Outer crust: man picks up mat and walks home" },
      ],
      takeaway:
        "Mark nests the invisible claim (forgiveness) tightly inside the visible proof (walking out), validating Jesus' heavenly authority on earth.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term and craft tool in Mark 2:1–12 to its function.",
      pairs: [
        { left: "ἀφίενται (aphientai)", right: "Divine passive: God forgives right now" },
        { left: "ἐξουσία (exousia)", right: "Lawful courtroom authority (vs. raw force)" },
        { left: "ἐπὶ τῆς γῆς", right: "'On earth'—Daniel 7 operating in Capernaum" },
        { left: "Markan sandwich", right: "Courtroom debate nested inside healing frame" },
      ],
      explanation:
        "The visible miracle of walking legs serves as the stamped receipt for the invisible miracle of forgiven sins.",
    },
  },

  // 270. MRK 4:10–20
  "sch-w7-mrk-4-mysterion": {
    focalVerse: { bookCode: "MRK", chapter: 4, verse: 11 },
    discoveryHook:
      "In modern English a 'mystery' is a riddle kept dark, yet in the Bible mystērion translates Daniel 2's Aramaic rāz: a long-hidden royal secret now unveiled to humble listeners. Parables act as a dual-purpose filter, turning away scoffers while drawing hungry disciples closer.",
    grammarPoints: [
      {
        tag: "Given Mystery",
        detail:
          "δέδοται (perfect passive of δίδωμι, 'has been given') stresses that grasping the Kingdom secret is a gift received from God, never earned by cleverness.",
      },
      {
        tag: "Insiders vs. Outsiders",
        detail:
          "ὑμῖν ('to you' who stayed behind to ask, v. 10) contrasts sharply with ἐκείνοις δὲ τοῖς ἔξω ('those on the outside'), where everything arrives ἐν παραβολαῖς.",
      },
      {
        tag: "Isaiah 6:9–10 Filter",
        detail:
          "Verse 12 paraphrases Isaiah's sober warning: parables both veil proud hearts and reward those who lean in to ask.",
      },
    ],
    cognates: [
      {
        language: "Aramaic",
        term: "רָז (rāz)",
        meaning: "Persian loanword in Daniel 2:18–30 ('revealed royal secret'), rendered μυστήριον in LXX",
      },
      {
        language: "Hebrew",
        term: "מָשָׁל (māšāl)",
        meaning: "proverb, riddle, or parable lying behind Greek παραβολή (G3850)",
      },
    ],
    witnessCard: {
      verseRef: "Mark 4:11–12",
      cruxTitle: "Aramaic Rāz → Mystērion & Isaiah 6:9–10 Quotation",
      columns: [
        {
          witness: "Dan 2:28 (Aramaic / LXX)",
          reading: "רָזִין / μυστήρια",
          dir: "ltr",
          translation: "Secrets/mysteries now revealed by God",
          note: "Fixes the biblical meaning of mystērion: hidden before, disclosed now.",
        },
        {
          witness: "Isa 6:9–10 (MT)",
          reading: "שִׁמְעוּ שָׁמוֹעַ וְאַל־תָּבִינוּ",
          dir: "rtl",
          translation: "Keep hearing, do not understand",
          note: "Prophetic irony targeting already-hardened refusal to repent.",
        },
        {
          witness: "Mark 4:12 (Greek)",
          reading: "μήποτε ἐπιστρέψωσιν καὶ ἀφεθῇ αὐτοῖς",
          dir: "ltr",
          translation: "Otherwise they might turn and be forgiven",
          note: "Matches Targum Isaiah's 'be forgiven' instead of MT/LXX 'be healed.'",
        },
      ],
      verdict:
        "Mark 4:12 aligns closely with the Aramaic Targum tradition of Isaiah ('be forgiven'), proving Jesus spoke inside living synagogue Scripture interpretation.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the noun mystērion—translating Daniel 2's Aramaic rāz ('once-hidden royal secret now unveiled as a gift').",
      targetStrongs: "G3466",
      explanation:
        "G3466 (μυστήριον, mystērion) never means an unsolvable puzzle; it names the long-awaited Kingdom secret that God gladly hands to hungry insiders who ask.",
    },
  },
};
