import type { IntermediateStudyGuide } from "./types";

/**
 * Guided Study overlays for Intermediate Track lessons 64–95 (32 lessons):
 * Era 6 (Divided Kingdom & Pre-Exilic Prophets), Era 7 (Babylonian Exile),
 * Era 8 (Return & Intertestamental Bridge), and Era 9 (Early Gospels).
 */
export const INTERMEDIATE_GUIDES_PART_3: Record<string, IntermediateStudyGuide> = {
  "int-1ki-17-zarephath": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 865 BC",
    chronologicalCue: "During Israel's 3.5-year drought under King Ahab",
    contextHighlights: [
      {
        match: "Zarephath of Sidon",
        label: "Inside Baal's Homeland",
        kind: "geography",
        detail:
          "Coastal Phoenician town ~100 miles north of Samaria, right in Queen Jezebel's home region where Baal was worshiped as lord of rain and fertility.",
      },
      {
        match: "jar of flour",
        label: "Daily Provision Vessel",
        kind: "culture",
        detail:
          "Ancient household flour jars held only modest rations—teaching trust one day's bread at a time rather than hoarding a warehouse supply.",
      },
      {
        match: "upper room",
        label: "Rooftop Guest Chamber",
        kind: "archaeology",
        detail:
          "Prosperous or hospitable Levantine homes added a small second-story mudbrick chamber for privacy and cool evening air, reserved for honored guests.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus Himself apply the story of Elijah and the widow of Zarephath in Luke 4:25–26?",
      options: [
        "To argue that drought was only a symbolic myth",
        "To instruct the disciples to build upper rooms in Galilee",
        "To show that God's rescuing grace overflows even to outsiders outside Israel",
        "To warn that Gentile widows cannot enter the synagogue",
      ],
      correctIndex: 2,
      explanation:
        "In Nazareth's synagogue, Jesus highlights that during a wide famine Elijah was sent specifically to a Phoenician widow—previewing the Gospel's reach to all nations.",
      kind: "connection",
      connectionRef: "Luke 4:25–26",
    },
  },

  "int-elijah-carmel": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 860 BC",
    chronologicalCue: "Climax of the drought, challenging Ahab's Baal worship",
    contextHighlights: [
      {
        match: "Mount Carmel",
        label: "Baal's Coastal Peak",
        kind: "geography",
        detail:
          "Rising ~1,791 ft beside the Mediterranean, Carmel stayed green with dew year-round—making the drought and showdown a direct blow to the storm god Baal.",
      },
      {
        match: "twelve stones",
        label: "One Covenant Family",
        kind: "culture",
        detail:
          "Even though Israel had split into northern and southern kingdoms decades earlier, Elijah repairs the altar using twelve stones for all Jacob's sons.",
      },
      {
        match: "two seahs of seed",
        label: "Trench Capacity",
        kind: "measure",
        detail:
          "Two seahs equal roughly 14–16 quarts (about 15 liters)—a substantial circular ditch soaked with twelve jars of water so no hidden spark could cheat.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Luke 1:17 connect Elijah's Mount Carmel plea ('turned their hearts back again') to the New Testament?",
      options: [
        "John the Baptist comes in the spirit and power of Elijah to turn hearts back to God",
        "Jesus rebuilds a stone altar of twelve rocks inside Herod's temple",
        "Paul confronts four hundred fifty prophets of Baal in Corinth",
        "Fire falls from heaven to destroy Samaria during Pentecost",
      ],
      correctIndex: 0,
      explanation:
        "The angel Gabriel echoes Elijah's heart-turning mission, announcing that John the Baptist will prepare a people ready for the Lord.",
      kind: "connection",
      connectionRef: "Luke 1:17",
    },
  },

  "int-elijah-whisper": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 859 BC",
    chronologicalCue: "Immediately after Carmel, fleeing south to Sinai's cave",
    contextHighlights: [
      {
        match: "Beersheba",
        label: "Southern Border Town",
        kind: "geography",
        detail:
          "Marking Judah's southern frontier—roughly 100 miles south of Jezreel—leaving behind Ahab's jurisdiction before heading deep into the Negev desert.",
      },
      {
        match: "forty days and forty nights",
        label: "Echo of Moses at Sinai",
        kind: "measure",
        detail:
          "Forty days recalls Moses' fast on this very mountain (Horeb/Sinai) and anticipates Jesus' forty days in the wilderness.",
      },
      {
        match: "still, small voice",
        label: "Sound of Sheer Silence",
        kind: "word",
        detail:
          "Hebrew qôl dəmāmāh daqqāh literally reads 'a sound of gentle, thin stillness'—revealing God is not confined to dramatic spectacle.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the apostle Paul use God's promise of seven thousand faithful Israelites (1 Kings 19:18) in Romans 11:2–5?",
      options: [
        "To argue that prophets should always flee from opposition",
        "To insist that Mount Sinai replaces Jerusalem as the temple site",
        "To prove that God abandoned Israel permanently after Carmel",
        "To show that God always preserves a faithful remnant chosen by grace",
      ],
      correctIndex: 3,
      explanation:
        "Even when God's people look outnumbered or defeated, Paul cites the 7,000 who refused to bow to Baal as proof that God faithfully keeps a remnant.",
      kind: "connection",
      connectionRef: "Romans 11:2–5",
    },
  },

  "int-2ki-4-widow-oil": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 848 BC",
    chronologicalCue: "Elisha's early ministry among northern Israel's prophetic guilds",
    contextHighlights: [
      {
        match: "creditor",
        label: "Ancient Debt Bondage",
        kind: "culture",
        detail:
          "In the ancient Near East, unpaid debts could legally force a deceased borrower's children into temporary servitude until the Year of Jubilee.",
      },
      {
        match: "jar of oil",
        label: "Liquid Gold",
        kind: "culture",
        detail:
          "Olive oil served as cooking fat, lamp fuel, skin balm, and trade currency—making every filled jar immediately sellable to erase debt.",
      },
      {
        match: "empty jars",
        label: "Faith's Capacity",
        kind: "measure",
        detail:
          "Borrowed household vessels ranged from small jugs to multi-gallon storage amphorae; the miracle halted only when the neighbors' supply ran dry.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament miracle echoes Elisha's multiplication of oil until no empty jars remained?",
      options: [
        "Peter catching a coin inside a fish's mouth",
        "Jesus multiplying loaves and fish until everyone ate with twelve baskets left over",
        "Paul shaking a viper off his hand on Malta",
        "The disciples casting lots to replace Judas",
      ],
      correctIndex: 1,
      explanation:
        "In Matthew 14:19–20 (and parallels), just as God kept pouring oil past the widow's need, Jesus multiplies humble provision until crowds are satisfied with abundance remaining.",
      kind: "connection",
      connectionRef: "Matthew 14:19–20",
    },
  },

  "int-elisha-naaman": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 845 BC",
    chronologicalCue: "Elisha's miracle era amid Israel-Aram border conflicts",
    contextHighlights: [
      {
        match: "ten talents of silver",
        label: "A Royal Ransom",
        kind: "measure",
        detail:
          "Ten talents weighed roughly 750 pounds (340 kg) of silver—paired with 6,000 gold shekels, a fortune Naaman offered hoping to purchase healing.",
      },
      {
        match: "Abanah and Pharpar",
        label: "Damascus' Twin Rivers",
        kind: "geography",
        detail:
          "Clear, snow-fed streams flowing out of Mount Hermon into Damascus' oasis—far grander looking than the muddy, winding Jordan River.",
      },
      {
        match: "Jordan",
        label: "Humble River of Obedience",
        kind: "geography",
        detail:
          "Israel's modest border river—already the site of Joshua's crossing and later Jesus' baptism—chosen to strip away Naaman's pride.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Gospel passage directly cites Naaman's cleansing alongside the widow of Zarephath to announce God's welcome to outsiders?",
      options: [
        "Mark 16:1–8 at the empty tomb",
        "Matthew 24:1–2 outside the temple",
        "Luke 4:27 in Nazareth's synagogue",
        "John 19:25–27 beside the cross",
      ],
      correctIndex: 2,
      explanation:
        "In Luke 4:27, Jesus points out that out of many with leprosy in Israel, Elisha cleansed Naaman the Syrian—revealing grace flows to humble outsiders.",
      kind: "connection",
      connectionRef: "Luke 4:27",
    },
  },

  "int-2ki-6-dothan": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 845 BC",
    chronologicalCue: "During ongoing Aramean raids across northern Israel's hills",
    contextHighlights: [
      {
        match: "Dothan",
        label: "Crossroads Valley",
        kind: "geography",
        detail:
          "Hilltop town ~12 miles north of Samaria overlooking the same caravan valley where Joseph's brothers sold him into Egypt centuries earlier (Gen 37).",
      },
      {
        match: "chariots of fire",
        label: "Heavenly Host",
        kind: "word",
        detail:
          "Echoing the fiery chariot at Elijah's departure (2 Ki 2:11), symbolizing God's unseen angelic army far outnumbering visible threats.",
      },
      {
        match: "great feast",
        label: "Table Peace Treaty",
        kind: "culture",
        detail:
          "Sharing a banquet in the ancient Near East forged a moral bond of peace and goodwill—ending enemy raids more effectively than execution.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament ethical command echoes Elisha's order to feed the captured Aramean soldiers and send them home?",
      options: [
        "Romans 12:20 — 'If your enemy is hungry, feed him; if he is thirsty, give him something to drink'",
        "Acts 5:1–11 — Ananias and Sapphira selling property",
        "1 Corinthians 11:23–26 — observing the Lord's Supper",
        "Revelation 6:1–2 — the rider on a white horse",
      ],
      correctIndex: 0,
      explanation:
        "Elisha overcame evil with good at Samaria's banquet table, anticipating Jesus' enemy-love teaching and Paul's citation in Romans 12:20.",
      kind: "connection",
      connectionRef: "Romans 12:20",
    },
  },

  "int-hezekiah-tunnel": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "701 BC",
    chronologicalCue: "Assyria besieges Jerusalem; Hezekiah digs Siloam water tunnel",
    pairedMeta: {
      leftLabel: "Hezekiah's Prayer (2 Ki 19:14–19)",
      rightLabel: "God's Rescue (2 Ki 19:32–37)",
      connectionNote:
        "Hezekiah spreads Assyria's threat before God and prays that all kingdoms will know the LORD alone; God answers point for point, pledging to defend Jerusalem 'for My own sake' and for His covenant with David.",
    },
    contextHighlights: [
      {
        match: "cherubim",
        label: "Throne Room Imagery",
        kind: "culture",
        detail:
          "Golden winged guardians above the Ark of the Covenant portrayed Yahweh as cosmic King seated far above Assyrian emperors.",
      },
      {
        match: "siege ramp",
        label: "Assyrian Warfare Tech",
        kind: "archaeology",
        detail:
          "Massive packed-earth ramps—still visible today at excavated Lachish—let Assyrian battering rams smash stone city walls.",
      },
      {
        match: "185,000 men",
        label: "Overwhelming Odds",
        kind: "measure",
        detail:
          "Assyria's war machine dwarfed tiny Judah; Sennacherib's Prism admits he only penned Hezekiah inside Jerusalem without capturing the city.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament prayer mirrors Hezekiah's exact move—bringing powerful threats before the Creator God who made heaven and earth?",
      options: [
        "The Pharisee boasting at the temple in Luke 18:11",
        "Jonah fleeing toward Tarshish in the ship's hold",
        "Pilate asking 'What is truth?' in John 18:38",
        "The early Church praying after Sanhedrin threats in Acts 4:24–30",
      ],
      correctIndex: 3,
      explanation:
        "Confronted by hostile rulers, the believers in Acts 4 lift their voices just like Hezekiah—appealing first to the Sovereign Lord who made heaven, earth, and sea.",
      kind: "connection",
      connectionRef: "Acts 4:24–30",
    },
  },

  "int-josiah-law": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "622 BC",
    chronologicalCue: "Judah's final revival, 36 years before Babylon's conquest",
    contextHighlights: [
      {
        match: "Book of the Law",
        label: "Recovered Covenant Scroll",
        kind: "archaeology",
        detail:
          "Likely Deuteronomy (or the full Torah), tucked away during decades of Manasseh's idolatry until temple stonecutters and carpenters funded repairs.",
      },
      {
        match: "tore his clothes",
        label: "Public Grief & Repentance",
        kind: "culture",
        detail:
          "Tearing the outer garment visibly expressed shock, mourning, and humility before God's verdict rather than royal defensiveness.",
      },
      {
        match: "Second District",
        label: "Jerusalem's Western Quarter",
        kind: "geography",
        detail:
          "The expanded newer neighborhood (Mishneh) built west of the old city ridge under Hezekiah, where the respected prophetess Huldah lived.",
      },
    ],
    connectionQuestion: {
      prompt:
        "What earlier Torah instruction explains why discovering the forgotten Book of the Law struck King Josiah's conscience so deeply?",
      options: [
        "Exodus 12 commanding unleavened bread during Passover",
        "Deuteronomy 17:18–20 requiring every king to copy and read the Law daily so his heart stays humble",
        "Genesis 11 scattering the builders of Babel",
        "Judges 16 outlining the Nazirite vow",
      ],
      correctIndex: 1,
      explanation:
        "Moses had explicitly ordered Israel's kings to keep a personal copy of the Law at hand; discovering it missing proved how far Judah's throne had drifted.",
      kind: "connection",
      connectionRef: "Deuteronomy 17:18–20",
    },
  },

  "int-2ch-20-jehoshaphat": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 853 BC",
    chronologicalCue: "Judah faces Moabite-Ammonite coalition during Jehoshaphat's reign",
    contextHighlights: [
      {
        match: "En-gedi",
        label: "Dead Sea Oasis",
        kind: "geography",
        detail:
          "Freshwater spring oasis on the western shore of the Dead Sea, putting the invading coalition roughly a day's march southeast of Jerusalem.",
      },
      {
        match: "Ascent of Ziz",
        label: "Steep Desert Pass",
        kind: "geography",
        detail:
          "Dramatic limestone switchback trail climbing nearly 3,000 ft from En-gedi up toward the Judean wilderness plateau around Tekoa.",
      },
      {
        match: "Valley of Beracah",
        label: "'Valley of Blessing'",
        kind: "word",
        detail:
          "Hebrew bərāḵāh means 'blessing'—renaming a valley of terror as a lasting monument to the LORD's deliverance.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament scene echoes Jehoshaphat's choir singing praise before deliverance arrived?",
      options: [
        "Judas bargaining for thirty silver coins",
        "Demas abandoning Paul for the present world",
        "Paul and Silas singing hymns in a Philippian prison before the earthquake struck",
        "Peter warming himself by a courtyard fire",
      ],
      correctIndex: 2,
      explanation:
        "In Acts 16:25–26, just like Judah marching out behind worshipers, Paul and Silas sing praise to God inside danger before He shakes the foundations open.",
      kind: "connection",
      connectionRef: "Acts 16:25–26",
    },
  },

  "int-amos-justice": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 760 BC",
    chronologicalCue: "Northern Israel prospers economically just before Assyria's rise",
    isPoetry: true,
    stanzas: [
      {
        label: "Seek Good, Love Justice",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 14,
        endVerse: 15,
      },
      {
        label: "Wailing in the Streets",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 16,
        endVerse: 17,
      },
      {
        label: "Darkness of the Day of the LORD",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "Empty Feasts vs. Rolling Justice",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 21,
        endVerse: 24,
      },
    ],
    contextHighlights: [
      {
        match: "justice in the gate",
        label: "Village Courtroom",
        kind: "culture",
        detail:
          "City gates served as Israel's open-air courtroom and marketplace where elders judged cases—the exact spot bribes crushed the poor.",
      },
      {
        match: "Day of the LORD",
        label: "Reversed Expectation",
        kind: "word",
        detail:
          "Israel assumed God's intervention day meant automatic victory over foreigners; Amos warns it brings judgment on corrupt insiders first.",
      },
      {
        match: "ever-flowing stream",
        label: "Perennial River (ʾēṯān)",
        kind: "geography",
        detail:
          "Unlike seasonal desert wadis that rush briefly then bake dry, Amos demands steady, year-round righteousness that never runs out.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus echo Amos 5:21–24 when confronting religious leaders in Matthew 23:23?",
      options: [
        "He rebukes meticulous religious displays that neglect 'justice, mercy, and faithfulness'",
        "He tells the crowds to stop singing psalms forever",
        "He abolishes giving to the poor across Judea",
        "He moves the temple altar from Jerusalem to Bethel",
      ],
      correctIndex: 0,
      explanation:
        "Just as Amos rejects loud festivals paired with rigged courts, Jesus insists outward tithing never replaces weighty covenant justice and mercy.",
      kind: "connection",
      connectionRef: "Matthew 23:23",
    },
  },

  "int-hosea-11": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 740 BC",
    chronologicalCue: "Final warnings to Northern Israel before 722 BC fall",
    isPoetry: true,
    stanzas: [
      {
        label: "Tender Father Calling His Child",
        bookCode: "HOS",
        chapter: 11,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "The Cost of Stubborn Exile",
        bookCode: "HOS",
        chapter: 11,
        startVerse: 5,
        endVerse: 7,
      },
      {
        label: "Compassion Triumphs Over Wrath",
        bookCode: "HOS",
        chapter: 11,
        startVerse: 8,
        endVerse: 9,
      },
    ],
    contextHighlights: [
      {
        match: "Ephraim",
        label: "Nickname for Northern Israel",
        kind: "geography",
        detail:
          "The largest northern tribe, used affectionately throughout Hosea to speak of the whole rebellious ten-tribe kingdom as a beloved child.",
      },
      {
        match: "cords of kindness",
        label: "Gentle Leading Bands",
        kind: "word",
        detail:
          "Literally 'bands of human affection'—contrasting harsh ropes of animal drivers with a parent softly guiding toddler steps.",
      },
      {
        match: "Admah",
        label: "Cities Beside Sodom",
        kind: "geography",
        detail:
          "Admah and Zeboiim were overthrown alongside Sodom and Gomorrah (Deut 29:23)—symbols of total, irreversible devastation God refuses to repeat.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which parable told by Jesus beautifully mirrors the heartbroken yet compassionate Father of Hosea 11:8?",
      options: [
        "The vineyard owner sending armies to burn a city",
        "The rich fool building bigger barns",
        "The servant who buries his single talent",
        "The father filled with compassion who runs to embrace his returning prodigal son",
      ],
      correctIndex: 3,
      explanation:
        "In Luke 15:20, Jesus puts Hosea's divine heartbeat into human flesh—showing a Father whose mercy rushes out to restore rebellious children.",
      kind: "connection",
      connectionRef: "Luke 15:20",
    },
  },

  "int-micah-6": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 735–700 BC",
    chronologicalCue: "Judah watches Assyria threaten alongside Isaiah and Hosea",
    isPoetry: true,
    stanzas: [
      {
        label: "The LORD's Courtroom Summons",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Remembering Covenant Rescue",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "What Extravagant Bribe?",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 6,
        endVerse: 7,
      },
      {
        label: "What the LORD Requires",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 8,
        endVerse: 8,
      },
    ],
    contextHighlights: [
      {
        match: "mountains",
        label: "Ancient Jury Witnesses",
        kind: "culture",
        detail:
          "Ancient covenant treaties called enduring mountains and earth's foundations as silent witnesses able to testify across generations.",
      },
      {
        match: "Shittim to Gilgal",
        label: "Across the Jordan",
        kind: "geography",
        detail:
          "Israel's final east-bank camp (Shittim) to their first west-bank memorial inside Canaan (Gilgal)—recalling God's miracle crossing.",
      },
      {
        match: "ten thousand rivers of oil",
        label: "Hyperbolic Bribe",
        kind: "measure",
        detail:
          "Olive oil was precious currency; imagining rivers of it exposes the absurd illusion that lavish gifts can buy off a holy God.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does a thoughtful teacher in Mark 12:33 echo Micah 6:6–8 when conversing with Jesus?",
      options: [
        "By proposing ten thousand animal offerings on Passover",
        "By affirming that loving God and neighbor is worth more than all burnt offerings and sacrifices",
        "By asking whether Gentiles may live in the Judean foothills",
        "By demanding that Moses' writings be sealed in the temple",
      ],
      correctIndex: 1,
      explanation:
        "Jesus commends the scribe ('You are not far from the kingdom of God') because he grasped Micah's core truth: wholehearted love eclipses ritual performance.",
      kind: "connection",
      connectionRef: "Mark 12:33",
    },
  },

  "int-nam-1-stronghold": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 663–612 BC",
    chronologicalCue: "A century after Jonah, prophesying Nineveh's final collapse",
    isPoetry: true,
    stanzas: [
      {
        label: "Title & Jealous Justice",
        bookCode: "NAM",
        chapter: 1,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Slow to Anger, Mighty in Storm",
        bookCode: "NAM",
        chapter: 1,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "Refuge Amid the Flood",
        bookCode: "NAM",
        chapter: 1,
        startVerse: 6,
        endVerse: 8,
      },
    ],
    contextHighlights: [
      {
        match: "slow to anger",
        label: "Sinai Character Creed",
        kind: "word",
        detail:
          "Hebrew ʾereḵ ʾappayim directly echoes Exodus 34:6—God waited over a century after Jonah before bringing Nineveh's brutal empire down.",
      },
      {
        match: "Bashan and Carmel",
        label: "Lush Strongholds Withering",
        kind: "geography",
        detail:
          "Northern Israel's richest grazing heights and forests—used poetically to show even the greenest powers fade before Yahweh.",
      },
      {
        match: "overwhelming flood",
        label: "612 BC River Breach",
        kind: "archaeology",
        detail:
          "Ancient Babylonian chronicles describe heavy rains and river flooding helping breach Nineveh's towering defenses in 612 BC.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which foundational Old Testament self-revelation of God does Nahum 1:3 quote directly even while pronouncing judgment on Nineveh?",
      options: [
        "Genesis 6:14 — instructions to coat the ark with pitch",
        "Leviticus 11:3 — rules for distinguishing clean animals",
        "Exodus 34:6–7 — 'slow to anger,' yet not leaving the guilty unpunished",
        "Proverbs 31:10 — praising a noble wife",
      ],
      correctIndex: 2,
      explanation:
        "Nahum grounds Assyria's fall in Yahweh's steady Sinai character: patient beyond measure, yet steadfastly unwilling to ignore cruelty forever.",
      kind: "connection",
      connectionRef: "Exodus 34:6–7",
    },
  },

  "int-zep-3-singing-god": {
    eraShort: "Era 6: Divided Kingdom & Prophets",
    dateShort: "c. 630 BC",
    chronologicalCue: "Early in Josiah's reign, before Babylon's exile begins",
    isPoetry: true,
    stanzas: [
      {
        label: "Call to Rejoice in Zion",
        bookCode: "ZEP",
        chapter: 3,
        startVerse: 14,
        endVerse: 15,
      },
      {
        label: "The Warrior Who Sings",
        bookCode: "ZEP",
        chapter: 3,
        startVerse: 16,
        endVerse: 17,
      },
      {
        label: "Gathering the Scattered Home",
        bookCode: "ZEP",
        chapter: 3,
        startVerse: 18,
        endVerse: 20,
      },
    ],
    contextHighlights: [
      {
        match: "Daughter of Zion",
        label: "Beloved City Personified",
        kind: "word",
        detail:
          "Affectionate prophetic title picturing Jerusalem not as stone walls, but as a cherished daughter welcomed home from fear.",
      },
      {
        match: "mighty to save",
        label: "Warrior-Savior (gibbôr yôšîaʿ)",
        kind: "word",
        detail:
          "Combines the word for a champion warrior with 'one who rescues'—infinite power wholly devoted to saving His people.",
      },
      {
        match: "restore your captives",
        label: "Turning Fortunes Around",
        kind: "culture",
        detail:
          "Idiomatic covenant promise meaning reversing exile's devastation and honoring disgraced survivors before watching nations.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which final vision of the New Testament expands Zephaniah's promise that God Himself dwells among His people without fear or sorrow?",
      options: [
        "Revelation 21:3–4 — God's dwelling is now among humanity, wiping away every tear",
        "Acts 19:28 — the riot inside the theater of Ephesus",
        "Galatians 2:11 — Paul opposing Cephas at Antioch",
        "Matthew 2:1 — Magi arriving from the east",
      ],
      correctIndex: 0,
      explanation:
        "Zephaniah's joyful picture of the King dwelling right in Zion's midst reaches its final crescendo in the New Jerusalem of Revelation 21.",
      kind: "connection",
      connectionRef: "Revelation 21:3–4",
    },
  },

  "int-jer-29-babylon": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 594 BC",
    chronologicalCue: "Letter sent to Judah's first exiles already in Babylon",
    contextHighlights: [
      {
        match: "exiles",
        label: "Deported Community",
        kind: "culture",
        detail:
          "Refers to the skilled craftsmen, nobles, and families carried off by Nebuchadnezzar in 597 BC (including young Ezekiel).",
      },
      {
        match: "prosperity of the city",
        label: "Šālôm for Babylon",
        kind: "word",
        detail:
          "Hebrew šālôm means holistic peace, justice, and flourishing—commanding exiles to pray for their captor city's welfare.",
      },
      {
        match: "seventy years",
        label: "Appointed Waiting Span",
        kind: "measure",
        detail:
          "Spans roughly one lifetime (70 years from 605 BC first deportation to 536 BC return)—shattering false hopes of an instant escape.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament letter applies Jeremiah's exile posture to Christians scattered across the Roman Empire?",
      options: [
        "Philemon asking welcome for Onesimus",
        "3 John commending faithful hospitality to Gaius",
        "Matthew 21 cursing the barren fig tree",
        "1 Peter 2:11–12 calling believers 'exiles' who bless society through good conduct",
      ],
      correctIndex: 3,
      explanation:
        "Peter adopts Babylon-exile identity for the Church, urging believers to live honorable, peace-seeking lives inside a foreign culture while awaiting home.",
      kind: "connection",
      connectionRef: "1 Peter 2:11–12",
    },
  },

  "int-e7-jer-31-new-covenant": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 587 BC",
    chronologicalCue: "Spoken as Babylon's siege destroys Solomon's Jerusalem temple",
    contextHighlights: [
      {
        match: "new covenant",
        label: "Unique OT Phrase",
        kind: "word",
        detail:
          "The sole Old Testament appearance of bərîṯ ḥăḏāšāh ('new covenant'), framing Jesus' Last Supper words centuries ahead.",
      },
      {
        match: "inscribe it on their hearts",
        label: "Stone to Flesh",
        kind: "culture",
        detail:
          "Ancient treaties were carved on stone tablets stored in temples; God promises to write His Torah directly onto living human minds and wills.",
      },
      {
        match: "remember their sins no more",
        label: "Covenant Amnesty",
        kind: "word",
        detail:
          "Not divine forgetfulness, but God's binding promise never again to bring forgiven sins back up as grounds for condemnation.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament book quotes Jeremiah 31:31–34 in full—making it the longest Old Testament quotation in the New Testament?",
      options: [
        "Jude in his short warning against false teachers",
        "Hebrews 8:8–12 celebrating Jesus as mediator of a better covenant",
        "Mark in his opening account of John the Baptist",
        "Acts in Stephen's trial speech before the council",
      ],
      correctIndex: 1,
      explanation:
        "Hebrews 8 cites all four verses verbatim to demonstrate that Christ's finished work inaugurates the very inner transformation and lasting forgiveness Jeremiah foresaw.",
      kind: "connection",
      connectionRef: "Hebrews 8:8–12",
    },
  },

  "int-lamentations-3": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 586 BC",
    chronologicalCue: "Amid Jerusalem's smoking ruins right after 586 BC fall",
    isPoetry: true,
    stanzas: [
      {
        label: "Walking in Darkness & Siege",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 1,
        endVerse: 9,
      },
      {
        label: "Wounded & Embittered",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 10,
        endVerse: 18,
      },
      {
        label: "Remembering Steadfast Mercy",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 19,
        endVerse: 24,
      },
      {
        label: "Quiet Waiting in Hope",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 25,
        endVerse: 30,
      },
      {
        label: "Compassion Outweighs Grief",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 31,
        endVerse: 33,
      },
    ],
    contextHighlights: [
      {
        match: "wormwood",
        label: "Bitter Desert Herb",
        kind: "culture",
        detail:
          "An intensely bitter woody plant growing across arid Judea—a vivid metaphor for the sharp grief and disorientation of exile.",
      },
      {
        match: "loving devotion",
        label: "Steadfast Covenant Love (ḥeseḏ)",
        kind: "word",
        detail:
          "Hebrew ḥeseḏ denotes stubborn, loyal love that refuses to quit—standing right at the poetic hinge of the entire book.",
      },
      {
        match: "offer his cheek",
        label: "Humble Endurance",
        kind: "culture",
        detail:
          "Accepting unjust insult quietly without vengeance—strikingly anticipating Isaiah's Suffering Servant and Jesus' Sermon on the Mount.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament testimony reflects Lamentations 3:22's endurance ('we are not consumed') in the middle of crushing suffering?",
      options: [
        "1 Corinthians 14:1–5 discussing tongues and prophecy",
        "Luke 12:16–21 warning against storing grain in larger barns",
        "2 Corinthians 4:8–9 — 'hard pressed on every side, yet not crushed... struck down, yet not destroyed'",
        "Acts 17:16–21 debating philosophers on Mars Hill",
      ],
      correctIndex: 2,
      explanation:
        "Like Jeremiah amid Jerusalem's ashes, Paul holds genuine anguish and unshakeable hope side by side—sustained solely by God's unfailing mercy.",
      kind: "connection",
      connectionRef: "2 Corinthians 4:8–9",
    },
  },

  "int-e7-ezk-37-dry-bones": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 585 BC",
    chronologicalCue: "Exile's darkest hour right after news of Jerusalem's fall",
    contextHighlights: [
      {
        match: "very dry",
        label: "Beyond Human Rescue",
        kind: "word",
        detail:
          "Sun-bleached bones lying unburied—the sharpest possible picture of Israel's despair and spiritual death in Babylonian exile.",
      },
      {
        match: "four winds",
        label: "All Compass Corners",
        kind: "geography",
        detail:
          "Summoning breath from north, south, east, and west signals God can gather scattered exiles from every corner of the earth.",
      },
      {
        match: "open your graves",
        label: "Exile as Burial",
        kind: "culture",
        detail:
          "Being cut off from temple, land, and covenant felt like death; bringing Israel home is pictured literally as resurrection.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Romans 8:11 carry Ezekiel 37:14 ('I will put My Spirit in you and you will live') into its full New Testament promise?",
      options: [
        "God's indwelling Spirit who raised Jesus from the dead gives life to our mortal bodies",
        "The temple priesthood returns permanently to Babylon's canals",
        "Angels physically transport believers back to Mount Sinai",
        "Resurrection applies only to the twelve apostles",
      ],
      correctIndex: 0,
      explanation:
        "Paul links Christ's empty tomb straight to Ezekiel's Spirit-breath promise: God's indwelling Spirit is the guarantee of new creation life.",
      kind: "connection",
      connectionRef: "Romans 8:11",
    },
  },

  "int-dan-3-furnace": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 590–585 BC",
    chronologicalCue: "Under Nebuchadnezzar's rule during Judah's early Babylonian exile",
    contextHighlights: [
      {
        match: "sixty cubits high",
        label: "Nine-Story Monument",
        kind: "measure",
        detail:
          "At ~18 inches per cubit, 60 × 6 cubits stands roughly 90 ft tall by 9 ft wide—a striking gold-plated pillar visible across the flat plain.",
      },
      {
        match: "plain of Dura",
        label: "Flat Alluvial Stage",
        kind: "geography",
        detail:
          "A wide Mesopotamian plain south of Babylon where an empire-wide assembly could gather and view the towering statue together.",
      },
      {
        match: "satraps",
        label: "Imperial Governors",
        kind: "culture",
        detail:
          "Senior regional officials overseeing conquered provinces—later an administrative title standard across the Persian Empire too.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament passage honors Shadrach, Meshach, and Abednego inside its famous gallery of courageous faith?",
      options: [
        "Revelation 2:1–7 commending Ephesus' hard work",
        "James 3:1–5 comparing the tongue to a ship's rudder",
        "Acts 27:27–38 describing Paul's shipwreck off Malta",
        "Hebrews 11:34 remembering those who 'quenched the fury of the flames'",
      ],
      correctIndex: 3,
      explanation:
        "Hebrews 11 celebrates the three friends' fearless 'even if He does not' loyalty alongside heroes who trusted God over empire threats.",
      kind: "connection",
      connectionRef: "Hebrews 11:34",
    },
  },

  "int-e7-dan-9-prayer": {
    eraShort: "Era 7: Babylonian Exile",
    dateShort: "c. 539 BC",
    chronologicalCue: "Babylon falls to Persia as 70-year exile nears completion",
    contextHighlights: [
      {
        match: "seventy years",
        label: "Jeremiah's Prophetic Clock",
        kind: "measure",
        detail:
          "Nearly seven decades since the 605 BC deportation—prompting Daniel to check Scripture's timeline and respond with earnest prayer.",
      },
      {
        match: "sackcloth, and ashes",
        label: "Posture of Repentance",
        kind: "culture",
        detail:
          "Scratchy dark goat-hair cloth and dust on the head expressed grief and solidarity with a broken nation's sin.",
      },
      {
        match: "Law of Moses",
        label: "Covenant Warning Confirmed",
        kind: "word",
        detail:
          "Daniel recognizes that exile fulfilled Deuteronomy 28's warnings—proving God keeps both His warnings and His promises faithfully.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament promise mirrors Daniel's confidence that honest confession meets a forgiving, righteous God?",
      options: [
        "Matthew 7:15 warning about wolves in sheep's clothing",
        "1 John 1:9 — 'If we confess our sins, He is faithful and just to forgive us'",
        "Acts 8:18–20 rebuking Simon for trying to buy the Spirit",
        "Luke 19:1–4 Zacchaeus climbing the sycamore tree",
      ],
      correctIndex: 1,
      explanation:
        "Just as Daniel rests his plea solely on God's great compassion and righteousness (vv. 9, 18), John assures us God's faithfulness guarantees forgiveness to confessing hearts.",
      kind: "connection",
      connectionRef: "1 John 1:9",
    },
  },

  "int-ezr-7-ezra-heart": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "458 BC",
    chronologicalCue: "Second wave returning from Babylon under Persian King Artaxerxes",
    contextHighlights: [
      {
        match: "scribe skilled",
        label: "Torah Scholar-Official",
        kind: "culture",
        detail:
          "More than a copyist—Ezra held high standing in Persia's court as an authorized legal interpreter of Israel's Scriptures.",
      },
      {
        match: "first day of the fifth month",
        label: "Four-Month Desert Trek",
        kind: "measure",
        detail:
          "Departing on the first day of month 1, the caravan covered ~900 miles in roughly 120 days without an armed Persian escort.",
      },
      {
        match: "set his heart",
        label: "Deliberate Devotion",
        kind: "word",
        detail:
          "Hebrew hēḵîn ləḇāḇô pictures anchoring or fixing the mind firmly—spiritual fruitfulness starts with intentional commitment.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament instruction captures Ezra's essential middle step—practicing God's Word before teaching it to others?",
      options: [
        "Luke 14:28 counting the cost of building a tower",
        "Acts 1:12 walking a Sabbath day's journey from Olivet",
        "James 1:22 — 'Be doers of the word, and not hearers only, deceiving yourselves'",
        "1 Corinthians 16:1 collecting gifts for Jerusalem's saints",
      ],
      correctIndex: 2,
      explanation:
        "Ezra's unbreakable order—study, practice, then teach—matches James' warning that genuine wisdom lives out Scripture first.",
      kind: "connection",
      connectionRef: "James 1:22",
    },
  },

  "int-hag-1-2-temple": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "520 BC",
    chronologicalCue: "Sixteen years post-return, reigniting Jerusalem's stalled temple rebuild",
    pairedMeta: {
      leftLabel: "Shifting Priorities (Hag 1:2–15)",
      rightLabel: "Greater Glory (Hag 2:6–9)",
      connectionNote:
        "Chapter 1 confronts comfort-first apathy that leaves God's house in ruins; once the remnant obeys in chapter 1, chapter 2 answers their discouragement with a cosmic promise of greater glory and peace.",
    },
    contextHighlights: [
      {
        match: "paneled houses",
        label: "Cedar-Lined Comfort",
        kind: "archaeology",
        detail:
          "Interior timber paneling—normally reserved for palaces and temples—exposed misplaced luxury while God's sanctuary sat unroofed.",
      },
      {
        match: "bag pierced through",
        label: "Leaking Paycheck",
        kind: "measure",
        detail:
          "Coins carried in cloth pouches at the waist vanished through holes—a sharp metaphor for chasing comfort while neglecting God.",
      },
      {
        match: "twenty-fourth day of the sixth month",
        label: "Exact Revival Timestamp",
        kind: "measure",
        detail:
          "September 21, 520 BC—only 23 days after Haggai's opening sermon, recording one of the swiftest prophetic responses in Scripture.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament letter quotes Haggai 2:6 ('Once more I will shake the heavens and the earth') to point toward an unshakeable kingdom?",
      options: [
        "Hebrews 12:26–27 contrasting shaking creation with the eternal kingdom believers receive",
        "2 John 1:1 greeting the chosen lady and her children",
        "Matthew 1:1–17 tracing Jesus' royal genealogy",
        "Acts 12:6–10 an angel releasing Peter from prison",
      ],
      correctIndex: 0,
      explanation:
        "Hebrews 12 lifts Haggai's temple promise straight onto a cosmic scale: God shakes everything temporary so His eternal kingdom in Christ stands unmoved.",
      kind: "connection",
      connectionRef: "Hebrews 12:26–27",
    },
  },

  "int-zec-4-not-by-might": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "519 BC",
    chronologicalCue: "Months after Haggai, encouraging Zerubbabel's modest temple foundation",
    contextHighlights: [
      {
        match: "solid gold lampstand",
        label: "Spirit-Fed Menorah",
        kind: "culture",
        detail:
          "Echoed the tabernacle's golden menorah (Exod 25), yet required zero priestly oil refills because living olive trees fed it straight.",
      },
      {
        match: "capstone",
        label: "Final Top Stone",
        kind: "archaeology",
        detail:
          "The crowning stone marking a temple's completion—greeted not with boasting over human muscle, but cries of 'Grace, grace!'",
      },
      {
        match: "plumb line",
        label: "Builder's Weighted String",
        kind: "measure",
        detail:
          "A lead weight hung on linen cord to check true vertical walls—reassuring critics that God cheers even modest faithful progress.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which apocalyptic vision in the New Testament reuses Zechariah 4's image of two olive trees standing beside lampstands?",
      options: [
        "Acts 10:11–16 Peter's vision of a descending sheet",
        "Luke 2:8–14 angels appearing to Bethlehem shepherds",
        "2 Corinthians 12:2–4 Paul describing a third heaven",
        "Revelation 11:4 depicting Spirit-empowered witnesses before the Lord of the earth",
      ],
      correctIndex: 3,
      explanation:
        "John intentionally echoes Zechariah 4's olive trees and lampstands to picture God's Church shining by His Spirit's supply, not worldly power.",
      kind: "connection",
      connectionRef: "Revelation 11:4",
    },
  },

  "int-est-4-for-such-time": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "c. 474 BC",
    chronologicalCue: "Between Zerubbabel's temple rebuild and Ezra's return to Jerusalem",
    contextHighlights: [
      {
        match: "king’s gate",
        label: "Susa's Imperial Checkpoint",
        kind: "archaeology",
        detail:
          "Excavated monumental gateway at Susa separating the public square from the royal inner palace—where Mordecai sat and heard court plots.",
      },
      {
        match: "gold scepter",
        label: "Life-or-Death Protocol",
        kind: "culture",
        detail:
          "Carved Persepolis reliefs show Persian monarchs holding a royal scepter flanked by armed guards enforcing strict uninvited-entry laws.",
      },
      {
        match: "three days",
        label: "Unified Crisis Fast",
        kind: "measure",
        detail:
          "A total 72-hour fast without food or water—echoing Israel's collective cries to God without Esther naming Him aloud.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Hebrews 4:16 offer a breathtaking contrast to the terrifying golden-scepter law of Xerxes' palace in Esther 4:11?",
      options: [
        "It commands believers to fast three days before praying",
        "It invites believers to approach God's throne of grace with confidence, finding mercy anytime",
        "It teaches that only queens may intercede for a nation",
        "It warns that uninvited prayer brings immediate death",
      ],
      correctIndex: 1,
      explanation:
        "Unlike Susa's forbidding throne guarded by execution, Christ opens the heavenly throne room permanently so we may draw near boldly for timely help.",
      kind: "connection",
      connectionRef: "Hebrews 4:16",
    },
  },

  "int-nehemiah-wall": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "445 BC",
    chronologicalCue: "Thirteen years after Ezra, rebuilding Jerusalem's fallen city walls",
    pairedMeta: {
      leftLabel: "Royal Petition (Neh 2:1–8)",
      rightLabel: "Building Under Fire (Neh 4:6–17)",
      connectionNote:
        "Nehemiah pairs instant arrow-prayer with careful royal planning in Persia's court (ch. 2), then multiplies that exact rhythm across every family rebuilding Jerusalem's wall with prayer and watchfulness (ch. 4).",
    },
    contextHighlights: [
      {
        match: "month of Nisan",
        label: "Four Months of Prayer",
        kind: "measure",
        detail:
          "Roughly March–April—four full months after Nehemiah first wept in Chislev (Neh 1:1), showing patience before speaking to the king.",
      },
      {
        match: "west of the Euphrates",
        label: "Trans-Euphrates Province",
        kind: "geography",
        detail:
          "Official Persian satrapy encompassing Syria, Phoenicia, and Judea—whose regional governors could block travelers without imperial letters.",
      },
      {
        match: "swords, spears, and bows",
        label: "Citizen Militia Defense",
        kind: "culture",
        detail:
          "Without a standing army, families stationed themselves directly beside their home wall-sections, balancing vigilance and labor.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul echo Nehemiah 4's 'work with one hand, hold a weapon with the other' mindset in Ephesians 6:10–18?",
      options: [
        "He orders churches to surround cities with stone walls",
        "He advises retiring from public life during opposition",
        "He calls believers to stand firm in spiritual armor while staying alert in continual prayer",
        "He sends timber letters to Roman governors in Ephesus",
      ],
      correctIndex: 2,
      explanation:
        "Just as Jerusalem's rebuilders combined labor, armor, and constant prayer under attack, Paul equips the Church for steady spiritual building amid opposition.",
      kind: "connection",
      connectionRef: "Ephesians 6:10–18",
    },
  },

  "int-ezra-reads-law": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "445 BC",
    chronologicalCue: "Days after the walls finish, sparking public Scripture renewal",
    contextHighlights: [
      {
        match: "Water Gate",
        label: "Eastern Public Plaza",
        kind: "geography",
        detail:
          "Broad open square inside Jerusalem's east wall near the Gihon Spring—large enough to hold families from every Judean town.",
      },
      {
        match: "daybreak until noon",
        label: "Six-Hour Scripture Gathering",
        kind: "measure",
        detail:
          "Roughly six steady hours standing attentively—revealing how deeply exiled families hungered to hear God's Word plainly.",
      },
      {
        match: "wooden platform",
        label: "Birth of Pulpit Teaching",
        kind: "culture",
        detail:
          "Built specifically for clear sight and sound, previewing the synagogue reading-desk tradition where Jesus later read Isaiah (Luke 4).",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which resurrection-day moment echoes the Levites explaining Scripture plainly until sorrow gave way to overflowing joy?",
      options: [
        "The risen Jesus opening the Scriptures on the Emmaus road so disciples' hearts burned with joy",
        "Judas returning silver coins inside the temple",
        "Herod mocking Jesus with a purple robe",
        "Pilate washing his hands before the crowd",
      ],
      correctIndex: 0,
      explanation:
        "In Luke 24:27–32, just as Ezra and the Levites unlocked understanding at the Water Gate, Jesus Himself interprets Moses and the Prophets until grief turns to radiant joy.",
      kind: "connection",
      connectionRef: "Luke 24:27",
    },
  },

  "int-malachi-fire": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "c. 435–420 BC",
    chronologicalCue: "Final Old Testament prophet, before 400 intertestamental bridge years",
    contextHighlights: [
      {
        match: "refiner’s fire",
        label: "Silver-Purifying Heat",
        kind: "culture",
        detail:
          "Ancient metallurgists sat closely over crucibles, skimming off slag until pure silver reflected their own face—cleansing, never destroying.",
      },
      {
        match: "full tithe",
        label: "Ten Percent Store Support",
        kind: "measure",
        detail:
          "The tenth sustaining temple worshipers, Levites, and the vulnerable—holding back robbed both God's house and needy neighbors.",
      },
      {
        match: "windows of heaven",
        label: "Floodgate Abundance",
        kind: "word",
        detail:
          "Deliberately reverses Noah's flood imagery (Gen 7:11): instead of judgment pouring out, God promises overflowing covenant blessing.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament verse applies Malachi's purifying-fire image to God refining believers' faith like precious metal?",
      options: [
        "Matthew 8:28 describing two men among the tombs",
        "Acts 14:11 crowds calling Barnabas Zeus",
        "John 11:35 weeping outside Lazarus' grave",
        "1 Peter 1:7 — genuine faith tested by fire proving worthier than gold",
      ],
      correctIndex: 3,
      explanation:
        "Like Malachi's silversmith tending the heat carefully, Peter reminds suffering Christians that trials refine faith to radiate praise when Jesus appears.",
      kind: "connection",
      connectionRef: "1 Peter 1:7",
    },
  },

  "int-e8-between-empires": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "c. 430–63 BC",
    chronologicalCue: "Persia yields to Greece, spreading Koine Greek and Septuagint",
    pairedMeta: {
      leftLabel: "The Vision (Dan 8:1–8)",
      rightLabel: "Gabriel's Interpretation (Dan 8:19–22)",
      connectionNote:
        "Daniel witnesses a charging two-horned ram crushed by a swift leaping goat; Gabriel then removes all guesswork, naming Medo-Persia, Greece, and Alexander's four divided successor kingdoms.",
    },
    contextHighlights: [
      {
        match: "citadel of Susa",
        label: "Persian Winter Capital",
        kind: "geography",
        detail:
          "Major administrative palace in Elam (modern Iran)—the same royal setting where Nehemiah served and Esther later lived.",
      },
      {
        match: "Ulai Canal",
        label: "Waterway Beside Susa",
        kind: "geography",
        detail:
          "Artificial royal canal connecting the Kerkha and Karun rivers beside Susa's citadel, verified by archaeological surveys.",
      },
      {
        match: "four winds of heaven",
        label: "Four Divided Kingdoms",
        kind: "word",
        detail:
          "After Alexander the Great died young in 323 BC, his vast empire fractured among four generals—shaping Judea between Egypt's Ptolemies and Syria's Seleucids.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament sermon captures the exact lesson of Daniel 8—that God steers the rise, spread, and boundaries of every empire on schedule?",
      options: [
        "Peter rebuking Simon Magus in Samaria",
        "Paul at Athens (Acts 17:26) declaring God determined the exact times and boundaries of every nation",
        "Stephen listing Abraham's purchase of Machpelah",
        "James urging patience during early rain and late rain",
      ],
      correctIndex: 1,
      explanation:
        "Across Persia, Greece, and Rome, God ruled history's clock—setting languages, translations, and borders right where people could seek and find Christ.",
      kind: "connection",
      connectionRef: "Acts 17:26",
    },
  },

  "int-e8-between-fullness": {
    eraShort: "Era 8: Return & Intertestamental",
    dateShort: "63 BC – 4 BC",
    chronologicalCue: "Rome replaces Greece, setting roads and synagogues for Christ",
    pairedMeta: {
      leftLabel: "OT Closing Promise (Mal 4:1–6)",
      rightLabel: "NT Fulfillment (Gal 4:4–5)",
      connectionNote:
        "Malachi closes the Old Testament pointing toward healing dawn and Elijah's forerunner; Galatians 4 unveils God's exact appointed hour when Rome, Greek, and Jewish longing converged in Christ's birth.",
    },
    contextHighlights: [
      {
        match: "sun of righteousness",
        label: "Healing Dawn",
        kind: "word",
        detail:
          "Ancient Near Eastern winged-sun symbols signaled royal justice; Malachi promises Messiah brings healing warmth, not destruction, to the humble.",
      },
      {
        match: "Horeb",
        label: "Mountain of Covenant Law",
        kind: "geography",
        detail:
          "Alternate name for Mount Sinai—closing the entire Old Testament by linking Moses, Elijah, and the coming Messiah together.",
      },
      {
        match: "adoption as sons",
        label: "Roman Legal Status",
        kind: "culture",
        detail:
          "In Greco-Roman law, an adopted heir gained full permanent family rights, inheritance, and a brand-new legal standing—illustrating salvation's security.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Gospel passage directly quotes Malachi 4:6 as the 400-year intertestamental wait comes to a close?",
      options: [
        "Matthew 27:46 citing Psalm 22 from the cross",
        "John 12:15 citing Zechariah 9 on Palm Sunday",
        "Luke 1:17 announcing John the Baptist will turn hearts of fathers to their children",
        "Mark 14:27 citing Zechariah 13 at Gethsemane",
      ],
      correctIndex: 2,
      explanation:
        "Gabriel's very first announcement in Luke's Gospel quotes Malachi's closing words verbatim—connecting the end of the Old Testament seamlessly to Jesus' arrival.",
      kind: "connection",
      connectionRef: "Luke 1:17",
    },
  },

  "int-wedding-cana": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 27",
    chronologicalCue: "Opening sign of Jesus' public ministry in rural Galilee",
    contextHighlights: [
      {
        match: "Cana in Galilee",
        label: "Rural Hilltop Village",
        kind: "geography",
        detail:
          "Small Galilean village a few miles north of Nazareth—showing Jesus launches His public signs among ordinary neighbors, not palace elites.",
      },
      {
        match: "six stone water jars",
        label: "Ritual Purity Vessels",
        kind: "archaeology",
        detail:
          "Excavated first-century limestone jars across Galilee confirm Jewish households used stone because it avoided contracting ceremonial impurity.",
      },
      {
        match: "twenty to thirty gallons",
        label: "Lavish Banquet Volume",
        kind: "measure",
        detail:
          "Two to three Greek metrētēs each—filling six jars yields roughly 120–180 gallons of choice celebration wine, far surpassing any village need.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament prophecy of a joyful end-times banquet overflowing with finest aged wine stands behind Jesus' sign at Cana?",
      options: [
        "Isaiah 25:6 promising a feast of rich food and aged, well-refined wine for all peoples",
        "Leviticus 10:9 forbidding priests from drinking inside the tent",
        "Judges 9:13 Jotham's parable about vines and thornbushes",
        "Proverbs 20:1 warning against noisy drunkenness",
      ],
      correctIndex: 0,
      explanation:
        "Jesus' astonishing 120–180 gallons of finest wine announces that the prophesied messianic feast of abundant grace has arrived.",
      kind: "connection",
      connectionRef: "Isaiah 25:6",
    },
  },

  "int-woman-at-well": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 27–28",
    chronologicalCue: "Jesus journeys north from Judea to Galilee through Samaria",
    contextHighlights: [
      {
        match: "Sychar",
        label: "Samaria's Ancient Valley",
        kind: "geography",
        detail:
          "Nestled between Mount Ebal and Mount Gerizim beside Jacob's historic plot—still accessible at modern Nablus.",
      },
      {
        match: "sixth hour",
        label: "Blazing Midday Noon",
        kind: "measure",
        detail:
          "Counted from sunrise (~6 a.m.), the sixth hour meant noon—unusual heat for drawing water, hinting at social isolation from morning village crowds.",
      },
      {
        match: "living water",
        label: "Running Spring / Eternal Life",
        kind: "word",
        detail:
          "First-century Greek hydōr zōn literally meant fresh moving spring water—doubling as John's rich symbol for the life-giving Spirit.",
      },
    ],
    connectionQuestion: {
      prompt:
        "What Old Testament title in Jeremiah 2:13 illuminates the astonishing claim Jesus makes when offering 'living water'?",
      options: [
        "Jacob stacking stones into a pillar at Bethel",
        "Elijah mocking Baal's silent prophets at noon",
        "Noah sending a dove across receding floodwaters",
        "God calling Himself 'the fountain of living water' that Israel had forsaken",
      ],
      correctIndex: 3,
      explanation:
        "In offering a springing fount of living water inside the soul, Jesus quietly claims the life-giving identity Jeremiah reserved for Yahweh alone.",
      kind: "connection",
      connectionRef: "Jeremiah 2:13",
    },
  },

  "int-sermon-mount": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28–29",
    chronologicalCue: "Early Galilean ministry unveiling Kingdom ethics from a hillside",
    contextHighlights: [
      {
        match: "poor in spirit",
        label: "Humble Dependence",
        kind: "word",
        detail:
          "Uses Greek ptōchos (destitute beggar) rather than merely 'low income'—naming those who openly recognize their total need for God's grace.",
      },
      {
        match: "salt of the earth",
        label: "Preserving Influence",
        kind: "culture",
        detail:
          "Before refrigeration, impure Dead Sea salt prevented decay and added flavor; if rain leached the salt out, only chalky grit remained.",
      },
      {
        match: "stroke of a pen",
        label: "Smallest Hebrew Marks",
        kind: "word",
        detail:
          "Points to tiny Hebrew letter strokes distinguishing nearly identical consonants—affirming the complete reliability of the written Scriptures.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament psalm does Jesus quote almost word for word in the Beatitude 'Blessed are the meek, for they will inherit the earth'?",
      options: [
        "Psalm 137:1 weeping beside the rivers of Babylon",
        "Psalm 37:11 promising the humble will inherit the land and delight in great peace",
        "Psalm 51:10 asking God to create a clean heart",
        "Psalm 110:1 declaring the LORD says to my Lord, sit at My right hand",
      ],
      correctIndex: 1,
      explanation:
        "Matthew 5:5 quotes Psalm 37:11 directly—showing Jesus widens David's promise of the land into the renewed whole earth inherited by God's meek kingdom citizens.",
      kind: "connection",
      connectionRef: "Psalm 37:11",
    },
  },
};
