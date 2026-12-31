import type { IntermediateStudyGuide } from "./types";

/**
 * Guided Study overlays — Part 5 (Lessons 127–157: Acts 10 through Jude).
 */
export const INTERMEDIATE_GUIDES_PART_5: Record<string, IntermediateStudyGuide> = {
  "int-act-10-cornelius": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 38–40",
    chronologicalCue: "Peter crosses the coastal threshold from Joppa into Caesarea.",
    contextHighlights: [
      {
        match: "Italian Regiment",
        label: "Cohors Italica",
        kind: "archaeology",
        detail: "Roman inscriptions attest auxiliary Italian cohorts stationed in Syria-Judea, matching Cornelius's unit of roughly 600 soldiers.",
      },
      {
        match: "ninth hour",
        label: "3:00 PM Prayer",
        kind: "culture",
        detail: "Counting from sunrise (~6 AM), the ninth hour aligned with the afternoon sacrifice in Jerusalem's temple.",
      },
      {
        match: "Simon the tanner",
        label: "Ritually Unclean Trade",
        kind: "culture",
        detail: "Tanners worked with animal hides and carcasses outside town walls—showing Peter was already loosening rigid taboos.",
      },
    ],
    connectionQuestion: {
      prompt: "Which foundational Old Testament promise reaches a turning point when Peter says God welcomes 'every nation' (Acts 10:35)?",
      options: [
        "God's promise to bless all families through Abraham's line",
        "Moses' rule welcoming converts who keep the Passover",
        "David's oath bringing Mephibosheth to the royal table",
        "Cyrus's edict letting exiles rebuild Jerusalem's house",
      ],
      correctIndex: 0,
      explanation: "Cornelius's household marks the gospel stepping decisively into Abraham's worldwide blessing promised in Genesis 12:3.",
      kind: "connection",
      connectionRef: "Gen 12:3",
    },
  },

  "int-act-11-antioch": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 42–44",
    chronologicalCue: "Refugees plant the first multi-ethnic church in Syrian Antioch.",
    contextHighlights: [
      {
        match: "Antioch",
        label: "Empire's 3rd City",
        kind: "geography",
        detail: "Sitting roughly 300 miles north of Jerusalem, Antioch held ~500,000 residents and became Paul's future mission launchpad.",
      },
      {
        match: "Christians",
        label: "Christianoi Nickname",
        kind: "word",
        detail: "Greek root with the Latin -ianos suffix meant 'partisans of Christ'—likely coined by outsiders noticing public devotion.",
      },
      {
        match: "Claudius",
        label: "AD 41–54 Emperor",
        kind: "archaeology",
        detail: "Roman historians Tacitus and Suetonius confirm severe grain shortages during Claudius's reign, matching Agabus's famine prophecy.",
      },
    ],
    connectionQuestion: {
      prompt: "How does Antioch's unnamed believers preaching to Greeks fulfill the Servant mission announced in Isaiah 49:6?",
      options: [
        "By establishing Antioch as the center of Israel's tribes",
        "By extending salvation as a light to all nations",
        "By making Greek the required language of public worship",
        "By replacing Jerusalem's apostles with local elders",
      ],
      correctIndex: 1,
      explanation: "Isaiah declared Israel's Servant was too great to restore Jacob alone; Antioch puts that 'light for the Gentiles' on display.",
      kind: "connection",
      connectionRef: "Isa 49:6",
    },
  },

  "int-jerusalem-council": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 49",
    chronologicalCue: "Apostles gather in Jerusalem to safeguard salvation by grace.",
    contextHighlights: [
      {
        match: "Phoenicia and Samaria",
        label: "Coastal Mission Route",
        kind: "geography",
        detail: "Paul and Barnabas walked south along the Mediterranean highway, turning every church stop into a celebration of Gentile faith.",
      },
      {
        match: "yoke",
        label: "Rabbinic Torah Image",
        kind: "culture",
        detail: "Rabbis spoke warmly of taking on the 'yoke of the Law,' yet Peter admits Israel could not earn salvation under its full weight.",
      },
      {
        match: "fallen tent of David",
        label: "Amos 9:11 Quote",
        kind: "word",
        detail: "James cites the Greek Septuagint reading of Amos 9:11–12 to prove the prophets always expected Gentiles called by God's name.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Pauline letter offers a firsthand companion account of this crucial Jerusalem meeting defending Gentile freedom?",
      options: [
        "Romans 14, guiding food conscience between the weak and strong",
        "1 Corinthians 8, addressing meat offered to pagan temple idols",
        "Galatians 2, recalling the apostles' handshake of fellowship",
        "Ephesians 2, celebrating one household built on the cornerstone",
      ],
      correctIndex: 2,
      explanation: "Galatians 2:1–10 records Paul's own perspective on meeting James, Peter, and John to protect the gospel's purity for Gentiles.",
      kind: "connection",
      connectionRef: "Gal 2:1-10",
    },
  },

  "int-act-16-philippi": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 49–50",
    chronologicalCue: "Paul crosses the Aegean to plant Europe's first church.",
    contextHighlights: [
      {
        match: "Roman colony",
        label: "Miniature Rome",
        kind: "geography",
        detail: "Granted italic legal status after the Battle of Philippi (42 BC), retired legionaries governed it under Roman customs and Latin titles.",
      },
      {
        match: "purple cloth",
        label: "Thyatira Luxury Dye",
        kind: "archaeology",
        detail: "Inscriptions from Thyatira confirm thriving purple and madder-root dye guilds; purple fabric signaled wealth and elite patronage.",
      },
      {
        match: "stocks",
        label: "Torturous Leg Blocks",
        kind: "culture",
        detail: "Wooden stocks forced prisoners' legs apart in painfully cramped holes inside the dark, damp inner cell after severe rod beatings.",
      },
    ],
    connectionQuestion: {
      prompt: "How does Paul's later letter to Philippi echo the extraordinary partnership born beside Lydia's riverbank and the jailer's table?",
      options: [
        "He reminds them of Roman law guarding their church",
        "He urges steady financial aid for Jerusalem's poor",
        "He cautions against trusting local judges in court",
        "He thanks them for partnering in the gospel",
      ],
      correctIndex: 3,
      explanation: "In Philippians 1:3–5, Paul overflows with gratitude for the church's steadfast partnership that began right here in Acts 16.",
      kind: "connection",
      connectionRef: "Php 1:3-5",
    },
  },

  "int-acts-17-bereans": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 50",
    chronologicalCue: "Leaving Thessalonica at night, Paul teaches eager Berean readers.",
    contextHighlights: [
      {
        match: "Berea",
        label: "Macedonian Foothill Town",
        kind: "geography",
        detail: "Located ~45 miles southwest of Thessalonica near Mount Vermion, Berea sat slightly off the main highway with a quieter civic life.",
      },
      {
        match: "noble-minded",
        label: "Eugenesteroi",
        kind: "word",
        detail: "Normally describing highborn aristocrats, Luke redefines true nobility as eager openness paired with intellectual integrity.",
      },
      {
        match: "examined",
        label: "Anakrinō (Forensic Check)",
        kind: "word",
        detail: "A courtroom verb for carefully sifting evidence—showing Luke honors verifying every teaching straight against Scripture.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament call to Joshua mirrors the Bereans' daily habit of inspecting the Scriptures?",
      options: [
        "Meditating on the Book of the Law day and night for wisdom",
        "Copying the sacred Torah scroll upon ascending the royal throne",
        "Reading the whole covenant aloud every seventh year at Sukkot",
        "Binding Scripture's reminders upon the doorposts of every home",
      ],
      correctIndex: 0,
      explanation: "Joshua 1:8 teaches that steady, daily engagement with God's Word guards discernment and guides courageous faithfulness.",
      kind: "connection",
      connectionRef: "Josh 1:8",
    },
  },

  "int-paul-areopagus": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 50",
    chronologicalCue: "Paul addresses Athenian philosophers beneath the Parthenon skyline.",
    contextHighlights: [
      {
        match: "Epicurean and Stoic",
        label: "Rival Greek Schools",
        kind: "culture",
        detail: "Epicureans viewed gods as distant and sought calm pleasure; Stoics saw divine reason permeating nature and prized self-mastery.",
      },
      {
        match: "Areopagus",
        label: "Hill of Ares (Mars Hill)",
        kind: "geography",
        detail: "Both a rocky outcrop northwest of the Acropolis and Athens' historic council overseeing religion, education, and civic morality.",
      },
      {
        match: "UNKNOWN GOD",
        label: "Athenian Altar Evidence",
        kind: "archaeology",
        detail: "Ancient writers Pausanias and Philostratus confirm Athens erected altars to unknown gods to avoid offending any overlooked deity.",
      },
    ],
    connectionQuestion: {
      prompt: "Which earlier speech in Acts mirrors Paul's Areopagus strategy of opening with God's creation and common human experience?",
      options: [
        "Peter's sermon in Solomon's portico explaining the lame man's healing",
        "Paul and Barnabas appealing to the living Creator in Lystra",
        "Stephen's trial speech surveying God's covenant promises in history",
        "Paul's synagogue message in Pisidian Antioch tracing King David's line",
      ],
      correctIndex: 1,
      explanation: "In Acts 14:15–17, facing pagan crowds in Lystra with no synagogue background, Paul likewise starts with the Creator who gives rain and harvests.",
      kind: "connection",
      connectionRef: "Acts 14:15-17",
    },
  },

  "int-act-18-aquila-priscilla": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 49–52",
    chronologicalCue: "Paul partners with tentmakers in Corinth, then sails to Ephesus.",
    contextHighlights: [
      {
        match: "Claudius",
        label: "AD 49 Roman Expulsion",
        kind: "archaeology",
        detail: "Suetonius notes Claudius expelled Jews from Rome over constant unrest around 'Chrestus,' giving Acts one of its firmest dates.",
      },
      {
        match: "tentmakers",
        label: "Skēnopoioi (Leather Craft)",
        kind: "culture",
        detail: "Artisans stitched heavy goat-hair cloth and leather awnings; rabbis often learned a manual trade so teaching stayed unpaid.",
      },
      {
        match: "judgment seat",
        label: "Corinth's Stone Bēma",
        kind: "archaeology",
        detail: "The elevated marble platform where Proconsul Gallio dismissed charges against Paul still stands in Corinth's excavated forum.",
      },
    ],
    connectionQuestion: {
      prompt: "What do we learn about Aquila and Priscilla later in Romans 16:3–5?",
      options: [
        "They settled permanently in Ephesus to manage the city's guild",
        "They sailed with Paul to Jerusalem to deliver the famine gift",
        "They risked their necks for Paul and hosted a church in Rome",
        "They joined Apollos in Corinth to oversee the local synagogue",
      ],
      correctIndex: 2,
      explanation: "After Claudius's edict lapsed, this faithful couple returned to Rome, opening their home as a vibrant church and risking their lives for Paul.",
      kind: "connection",
      connectionRef: "Rom 16:3-5",
    },
  },

  "int-act-19-ephesus": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 55",
    chronologicalCue: "Three years in Ephesus climax in burned scrolls and theater riot.",
    contextHighlights: [
      {
        match: "fifty thousand drachmas",
        label: "≈ 135+ Years of Wages",
        kind: "measure",
        detail: "One silver drachma equaled roughly a laborer's daily pay, making the voluntary bonfire a staggering financial renunciation of magic.",
      },
      {
        match: "silver shrines",
        label: "Artemis Pilgrim Trade",
        kind: "archaeology",
        detail: "Ephesus boasted the colossal Temple of Artemis—one of the Seven Wonders—drawing pilgrims who bought miniature silver temple replicas.",
      },
      {
        match: "two hours",
        label: "25,000-Seat Theater Roar",
        kind: "measure",
        detail: "The excavated stone theater of Ephesus still holds ~24,000–25,000 spectators, amplifying chants until the city clerk restored order.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament command stands behind the Ephesian converts burning their magic scrolls instead of reselling them?",
      options: [
        "Leviticus 19, forbidding blood rituals and tattoos for mourning",
        "Exodus 20, banning carved images representing anything in heaven",
        "Isaiah 47, mocking Babylon's astrologers unable to save the city",
        "Deuteronomy 18, rejecting sorcery, spells, and divination",
      ],
      correctIndex: 3,
      explanation: "Deuteronomy 18:10–12 forbids magic and occult arts, so genuine allegiance to Jesus meant destroying the scrolls completely.",
      kind: "connection",
      connectionRef: "Deut 18:10-12",
    },
  },

  "int-acts-27-shipwreck": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 59",
    chronologicalCue: "Paul's prison voyage to Rome wrecks off Malta after fourteen days.",
    contextHighlights: [
      {
        match: "fourteenth night",
        label: "Measured Drift Time",
        kind: "measure",
        detail: "Nautical studies show a large grain freighter drifting west from Crete before a northeaster hits Malta in roughly 14 days.",
      },
      {
        match: "twenty fathoms",
        label: "≈ 120 Feet Deep",
        kind: "measure",
        detail: "One fathom spans ~6 feet (arm-span); dropping from 120 ft to 90 ft (15 fathoms) matches the seabed contour near Malta's Koura Point.",
      },
      {
        match: "four anchors",
        label: "Rare Stern Anchoring",
        kind: "culture",
        detail: "Normally ships anchored from the bow, but dropping stern anchors prevented spinning sideways so the bow could beach cleanly.",
      },
    ],
    connectionQuestion: {
      prompt: "Which earlier promise from the Lord in Acts 23:11 anchored Paul's calm confidence in the middle of the hurricane?",
      options: [
        "\"Take courage; you must also testify in Rome.\"",
        "\"Hold firm; fair winds will clear Crete soon.\"",
        "\"Stay aboard; the captain trusts your counsel.\"",
        "\"Greet the believers waiting in every port.\"",
      ],
      correctIndex: 0,
      explanation: "In Acts 23:11, Jesus Himself told Paul, 'Take courage! You must also testify in Rome.' That promise turned a deadly Mediterranean storm into a sure voyage.",
      kind: "connection",
      connectionRef: "Acts 23:11",
    },
  },

  "int-jas-1-trials": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 45–49",
    chronologicalCue: "James writes early practical wisdom to scattered Jewish believers.",
    contextHighlights: [
      {
        match: "perseverance",
        label: "Hypomonē (Staying Power)",
        kind: "word",
        detail: "Literally 'remaining under' heavy weight—active, sturdy resilience forged over time, never mere passive resignation.",
      },
      {
        match: "crown of life",
        label: "Stephanos (Victor's Wreath)",
        kind: "culture",
        detail: "Evokes the laurel wreath awarded to athletic finishers—here honoring enduring love for God rather than royal lineage.",
      },
      {
        match: "mirror",
        label: "Polished Bronze Disc",
        kind: "archaeology",
        detail: "First-century mirrors were buffed bronze or silver plates requiring close inspection, sharpening the irony of walking away unchanged.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament book shapes James 1:5's promise that God freely grants wisdom to those who ask?",
      options: [
        "Ecclesiastes 7, weighing sorrow as better than fleeting laughter",
        "Proverbs 2, promising the Lord gives wisdom to those who ask",
        "Job 28, declaring hidden wisdom far beyond human mining",
        "Psalm 119, celebrating Torah statutes wiser than every foe",
      ],
      correctIndex: 1,
      explanation: "Proverbs 2:3–6 promises the Lord Himself grants wisdom from His mouth—making James the quintessential 'Proverbs of the New Testament.'",
      kind: "connection",
      connectionRef: "Prov 2:3-6",
    },
  },

  "int-james-3-tongue": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 45–49",
    chronologicalCue: "James pairs everyday analogies to expose the tongue's power.",
    contextHighlights: [
      {
        match: "bits",
        label: "Bronze Horse Bridles",
        kind: "culture",
        detail: "Excavated cheekpieces show how a tiny metal bar steered a massive warhorse—mirroring how brief words direct entire lives.",
      },
      {
        match: "rudder",
        label: "Tiny Steering Paddle",
        kind: "measure",
        detail: "Roman grain ships exceeding 100 feet long pivoted through Mediterranean gales using remarkably small wooden stern rudders.",
      },
      {
        match: "salt spring",
        label: "Brackish Desert Water",
        kind: "geography",
        detail: "Around the Dead Sea and Jordan rift, bitter saline springs contrast sharply with life-giving fresh streams feeding orchards.",
      },
    ],
    connectionQuestion: {
      prompt: "Which opening truth from Genesis 1 makes cursing fellow human beings unthinkable for someone who blesses God?",
      options: [
        "Every person is a living neighbor covered by Sinai's law",
        "Every believer shares the single breath of God's Spirit",
        "Every human being is created in God's own image",
        "Every tongue was formed to join creation's song of praise",
      ],
      correctIndex: 2,
      explanation: "Because every person bears God's image (Genesis 1:27), James 3:9 insists praising the Creator forbids tearing down His living likeness.",
      kind: "connection",
      connectionRef: "Gen 1:27",
    },
  },

  "int-gal-5-fruit-spirit": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 48–49",
    chronologicalCue: "Paul writes to Galatia defending Spirit-led freedom over legalism.",
    contextHighlights: [
      {
        match: "fruit",
        label: "Singular Karpos",
        kind: "word",
        detail: "Whereas the flesh's 'acts' are plural (fragmented chaos), the Spirit's 'fruit' is singular—one integrated cluster of Christlikeness.",
      },
      {
        match: "crucified",
        label: "Decisive Old-Life Break",
        kind: "culture",
        detail: "Roman crucifixion was irreversible; Paul shocks readers by describing believers decisively renouncing the flesh's rule.",
      },
      {
        match: "walk in step",
        label: "Stoicheō (Keep Cadence)",
        kind: "word",
        detail: "Used of soldiers marching in orderly file—living by the Spirit translates into steady, rhythmic alignment each day.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament portrait echoes Paul's organic contrast between barren self-effort and thriving Spirit-grown fruit?",
      options: [
        "Psalm 1, praising delight in the Lord's law day and night",
        "Isaiah 5, depicting a tended vineyard expected to yield fruit",
        "Hosea 14, comparing Israel's renewal to a blooming lily",
        "Jeremiah 17, contrasting a desert bush with a riverside tree",
      ],
      correctIndex: 3,
      explanation: "Jeremiah 17:7–8 contrasts trust in human flesh (a parched bush) with trusting the Lord (a riverside tree never failing to bear fruit).",
      kind: "connection",
      connectionRef: "Jer 17:7-8",
    },
  },

  "int-1thess-4-hope": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 50–51",
    chronologicalCue: "From Corinth, Paul comforts grieving young believers in Thessalonica.",
    contextHighlights: [
      {
        match: "sleep in death",
        label: "Hopeful Christian Idiom",
        kind: "culture",
        detail: "Unlike grim pagan epitaphs proclaiming eternal oblivion, believers used 'sleep' because resurrection morning is guaranteed.",
      },
      {
        match: "trumpet of God",
        label: "Royal Gathering Blast",
        kind: "culture",
        detail: "In Israel's life, loud trumpets announced Sinai's presence, jubilee freedom, and kings entering victory—never silent secrecy.",
      },
      {
        match: "meet",
        label: "Apantēsis (Civic Escort)",
        kind: "word",
        detail: "Technical term for citizens exiting city gates to welcome an arriving monarch and escort him triumphantly back home.",
      },
    ],
    connectionQuestion: {
      prompt: "Which other Pauline passage pairs the last trumpet with the instant transformation of believers at Christ's return?",
      options: [
        "1 Corinthians 15:51–52, the dead raised at the last trumpet",
        "2 Thessalonians 2:1–3, clarifying the day of the Lord",
        "Philippians 3:20–21, transforming lowly bodies into glory",
        "Romans 8:22–23, awaiting the redemption of our bodies",
      ],
      correctIndex: 0,
      explanation: "1 Corinthians 15:51–52 shares the exact same trumpet-and-resurrection choreography—celebrating victory over death's final sting.",
      kind: "connection",
      connectionRef: "1 Cor 15:51-52",
    },
  },

  "int-1cor-12-body": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 55",
    chronologicalCue: "From Ephesus, Paul calls fractured Corinth back to mutual unity.",
    contextHighlights: [
      {
        match: "one body",
        label: "Civic Fable Subverted",
        kind: "culture",
        detail: "Greco-Roman orators used the body metaphor to justify elite rulers staying on top; Paul turns it into egalitarian mutual care.",
      },
      {
        match: "slave or free",
        label: "Social Rank Dissolved",
        kind: "culture",
        detail: "In status-obsessed Roman Corinth, declaring slaves and aristocrats co-equal drinkers of one Spirit was socially explosive.",
      },
      {
        match: "greater honor",
        label: "Upside-Down Dignity",
        kind: "word",
        detail: "Greek timē means tangible respect and value—God actively redistributes dignity to overlooked, quieter parts of His family.",
      },
    ],
    connectionQuestion: {
      prompt: "Where else does Paul reuse this exact 'many members, one body' illustration to guide practical community gifts?",
      options: [
        "1 Corinthians 13:4–7, describing patient, enduring love",
        "Romans 12:4–5, many members belonging to one another",
        "Philippians 2:3–4, valuing others above selfish pride",
        "2 Corinthians 9:7, encouraging glad, unforced generosity",
      ],
      correctIndex: 1,
      explanation: "About two years later in Romans 12:4–5, Paul teaches the same humble unity: every member belongs to the others and serves with distinct grace.",
      kind: "connection",
      connectionRef: "Rom 12:4-5",
    },
  },

  "int-2co-9-cheerful": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 55–56",
    chronologicalCue: "Paul gathers Gentile famine relief across Greece for Jerusalem's poor.",
    contextHighlights: [
      {
        match: "cheerful",
        label: "Hilaros → 'Hilarious'",
        kind: "word",
        detail: "Ancestor of English 'hilarious,' depicting radiant, unforced gladness rather than begrudging duty or pressured guilt.",
      },
      {
        match: "sower",
        label: "Agrarian Abundance",
        kind: "culture",
        detail: "In rain-fed Mediterranean farming, hoarding seed guarantees zero harvest; scattering wisely multiplies bread and generosity.",
      },
      {
        match: "indescribable gift",
        label: "Anekdiēgētos",
        kind: "word",
        detail: "A rare Greek term meaning 'beyond full telling'—Paul ends a fundraising appeal stunned speechless by God's gift of Christ.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Psalm does Paul directly quote in 2 Corinthians 9:9 to show cheerful generosity reflects God's own enduring character?",
      options: [
        "Proverbs 11:24–25, assuring generous souls will always prosper",
        "Deuteronomy 15:10, urging open hands without a grudging heart",
        "Psalm 112:9, honoring the righteous who give to the poor",
        "Proverbs 19:17, viewing kindness to the needy as lending to God",
      ],
      correctIndex: 2,
      explanation: "Psalm 112 describes someone whose generous hands imitate God's own steady kindness—whose righteousness endures forever.",
      kind: "connection",
      connectionRef: "Ps 112:9",
    },
  },

  "int-2cor-12-grace": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 55–56",
    chronologicalCue: "Paul answers flashy critics by boasting in his scars and weakness.",
    contextHighlights: [
      {
        match: "thorn",
        label: "Skolops (Sharp Stake)",
        kind: "word",
        detail: "Often denoting a painful wooden stake or splinter, pointing to chronic, humbling suffering rather than a mild annoyance.",
      },
      {
        match: "Three times",
        label: "Earnest Repeated Prayer",
        kind: "measure",
        detail: "Echoes Jesus pleading three times in Gethsemane—proving honest, persistent requests are welcome even when the answer is grace to endure.",
      },
      {
        match: "rest on me",
        label: "Episkēnōsē (Pitch Tent)",
        kind: "word",
        detail: "Means literally 'spread a tent over me,' picturing Christ's sheltering strength camping directly atop Paul's frailty.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Gospel opening uses the same tent-dwelling imagery ('tabernacled among us') as Christ's power resting on Paul?",
      options: [
        "Revelation 21:3, declaring God's dwelling is now with humanity",
        "Hebrews 9:11, picturing Christ entering the greater heavenly tent",
        "Luke 9:33, recalling Peter wanting to build three shelters",
        "John 1:14, declaring the Word dwelt among us in flesh",
      ],
      correctIndex: 3,
      explanation: "Both John 1:14 and 2 Corinthians 12:9 draw on the verb for pitching a sacred tent—God's glorious presence moving right into human frailty.",
      kind: "connection",
      connectionRef: "John 1:14",
    },
  },

  "int-romans-12": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 57",
    chronologicalCue: "After eleven chapters of grace, Paul turns theology into daily love.",
    contextHighlights: [
      {
        match: "living sacrifices",
        label: "Altar Reimagined",
        kind: "culture",
        detail: "Temple worship brought dead animals to bronze altars; Paul reimagines whole everyday bodies offered continually alive to God.",
      },
      {
        match: "transformed",
        label: "Metamorphousthe",
        kind: "word",
        detail: "Root of English 'metamorphosis'—deep inside-out renewal of the mind, resisting pressure to conform to the surrounding culture.",
      },
      {
        match: "burning coals",
        label: "Proverbs 25 Quote",
        kind: "culture",
        detail: "Drawing on Proverbs 25:21–22, unexpected kindness toward an enemy either awakens stinging remorse or melts hostility into peace.",
      },
    ],
    connectionQuestion: {
      prompt: "How does Paul's call to present your body as a 'living sacrifice, holy and pleasing' (Rom 12:1) reinterpret Leviticus 1?",
      options: [
        "Whole-burnt offerings become whole-life obedience to God",
        "Daily temple rites become weekly lessons in Scripture",
        "Annual atonement vows become regular times of fasting",
        "Grain offerings become gifts reserved for local elders",
      ],
      correctIndex: 0,
      explanation: "Leviticus 1:3–9 required an unblemished burnt offering given wholly to the Lord as a pleasing aroma; in Christ, our entire living body becomes that joyful offering.",
      kind: "connection",
      connectionRef: "Lev 1:3-9",
    },
  },

  "int-rom-15-welcome": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 57",
    chronologicalCue: "Paul closes Romans urging reunited Jewish and Gentile house churches together.",
    contextHighlights: [
      {
        match: "circumcised",
        label: "Covenant Reliability",
        kind: "culture",
        detail: "Christ served Israel faithfully so God's ancient promises to Abraham, Isaac, and Jacob proved rock-solid before overflowing to the nations.",
      },
      {
        match: "Root of Jesse",
        label: "Isaiah 11:10 Title",
        kind: "word",
        detail: "David's father Jesse symbolized a humbled royal stump; from it sprouts Messiah, the rallying banner inviting every Gentile people to hope.",
      },
      {
        match: "overflow",
        label: "Perisseuō (Brimming Cup)",
        kind: "word",
        detail: "Suggests abundance spilling past the rim—hope energized by the Holy Spirit pushes outward in hospitality and joy.",
      },
    ],
    connectionQuestion: {
      prompt: "Which prophetic era did Paul cite in Romans 15:12 ('Root of Jesse') to prove Gentiles were destined to hope in Israel's King?",
      options: [
        "Jeremiah 23, promising a righteous Branch who rules wisely",
        "Isaiah 11, picturing nations rallying to David's shoot",
        "Micah 5, naming Bethlehem as the birthplace of Israel's ruler",
        "Zechariah 6, crowning the Branch who builds the Lord's house",
      ],
      correctIndex: 1,
      explanation: "Isaiah 11:10 foretold a Davidic King standing as a rallying banner sought by the nations—fulfilled as Jew and Gentile praise side by side.",
      kind: "connection",
      connectionRef: "Isa 11:10",
    },
  },

  "int-grace-ephesians": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 60–62",
    chronologicalCue: "Under Roman house arrest, Paul unveils Christ's unified living temple.",
    contextHighlights: [
      {
        match: "workmanship",
        label: "Poiēma (Crafted Poem)",
        kind: "word",
        detail: "Greek root of 'poem,' presenting believers as God's hand-crafted masterpiece created in Christ for purposeful good works.",
      },
      {
        match: "dividing wall",
        label: "Temple Soreg Barrier",
        kind: "archaeology",
        detail: "A ~4.5-foot stone balustrade in Herod's temple bore Greek inscriptions warning Gentiles not to cross past the outer court on pain of death.",
      },
      {
        match: "cornerstone",
        label: "Master Alignment Block",
        kind: "archaeology",
        detail: "First-century ashlar cornerstones carried immense weight and set true horizontal and vertical lines for every stone fitted afterward.",
      },
    ],
    connectionQuestion: {
      prompt: "How does Ephesians 2's 'one new man' uniting Jew and Gentile resolve a story opened way back in Genesis 12:3?",
      options: [
        "It unites regional churches under one shared Greek liturgy",
        "It confirms Israel's covenant promises remain strictly national",
        "It brings distant nations into Abraham's promised blessing",
        "It opens a second courtyard beside the restored stone temple",
      ],
      correctIndex: 2,
      explanation: "Through the cross, distant Gentiles are brought near (Gen 12:3; cf. Col 3:11) as co-heirs in God's single household temple.",
      kind: "connection",
      connectionRef: "Gen 12:3",
    },
  },

  "int-eph-3-immeasurably": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 60–62",
    chronologicalCue: "Chained in Rome, Paul kneels to pray beyond every horizon.",
    contextHighlights: [
      {
        match: "bow my knees",
        label: "Earnest Prayer Posture",
        kind: "culture",
        detail: "First-century Jews commonly stood with palms raised to pray; dropping to one's knees expressed extraordinary awe and deep urgency.",
      },
      {
        match: "length and width",
        label: "Four-Dimensional Measure",
        kind: "measure",
        detail: "Listing all spatial axes—length, width, height, and depth—sketches a love impossible to map with any human surveying tool.",
      },
      {
        match: "immeasurably more",
        label: "Hyperekperissou",
        kind: "word",
        detail: "Paul stacks Greek superlatives ('above-out-beyond-abundantly') to emphasize God's power dwarfs even our boldest imagination.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament poem similarly uses height, depth, length, and width to describe God's unfathomable wisdom?",
      options: [
        "Psalm 139:7–10, God's presence spanning heaven and the deep",
        "Isaiah 55:8–9, God's thoughts higher than the distant skies",
        "Romans 11:33, marveling at God's unsearchable wisdom and ways",
        "Job 11:7–9, higher than heaven and deeper than the grave",
      ],
      correctIndex: 3,
      explanation: "Zophar invokes cosmic dimensions in Job 11:7–9 to say God's mysteries lie beyond reach; Paul replies that in Christ, believers can genuinely taste that boundless love!",
      kind: "connection",
      connectionRef: "Job 11:7-9",
    },
  },

  "int-php-3-prize": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 61",
    chronologicalCue: "From Roman custody, Paul trades past prestige for knowing Christ.",
    contextHighlights: [
      {
        match: "loss",
        label: "Ledger Accounting Term",
        kind: "culture",
        detail: "Greek zēmia moves every prized religious pedigree from the business profit column into the debit column beside Jesus.",
      },
      {
        match: "rubbish",
        label: "Skybala (Table Scraps)",
        kind: "word",
        detail: "Blunt term for worthless refuse or dung swept aside—underscoring how completely Paul refuses to trust self-made righteousness.",
      },
      {
        match: "straining",
        label: "Isthmian Sprint Posture",
        kind: "culture",
        detail: "Greek epekteinomenos pictures a runner leaning headfirst toward the finish line, eyes locked forward without glancing behind.",
      },
    ],
    connectionQuestion: {
      prompt: "Which other letter from Paul uses the exact same Greek games imagery of running purposefully for an imperishable prize?",
      options: [
        "1 Corinthians 9:24–25, running for an unfading crown",
        "Ephesians 6:11–13, putting on full armor to stand firm",
        "Colossians 3:1–2, setting hearts on things held above",
        "Romans 12:1–2, renewing minds for faithful daily worship",
      ],
      correctIndex: 0,
      explanation: "Corinth hosted the famed Isthmian Games; in 1 Corinthians 9:24–25, Paul compares disciplined faith to athletes training for an unfading wreath.",
      kind: "connection",
      connectionRef: "1 Cor 9:24-25",
    },
  },

  "int-php-4-peace": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 61",
    chronologicalCue: "Paul writes joyful contentment from confinement to veteran Roman Philippi.",
    contextHighlights: [
      {
        match: "anxious",
        label: "Merimnaō (Pulled Apart)",
        kind: "word",
        detail: "Conveys a distracted mind tugged in competing directions; thankful prayer redirects that inward tug-of-war to God's care.",
      },
      {
        match: "guard",
        label: "Phroureō (Armed Sentry)",
        kind: "archaeology",
        detail: "In a Roman veteran colony, readers pictured garrison sentries patrolling fortified gates—God's peace stands watch over thought and heart.",
      },
      {
        match: "content",
        label: "Autarkēs (Steady Trust)",
        kind: "word",
        detail: "Stoics prized detached self-sufficiency; Paul transforms the word into Christ-sufficiency steady through hunger and abundance alike.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Isaiah promise echoes Paul's assurance that trusting prayer brings steadying, protective peace?",
      options: [
        "Isaiah 40:31, renewing strength to wait on the Lord",
        "Isaiah 26:3, promising steady peace to minds trusting God",
        "Isaiah 55:8, declaring God's thoughts higher than ours",
        "Isaiah 12:2, trusting God for strength without fear",
      ],
      correctIndex: 1,
      explanation: "Isaiah 26:3 pairs a focused mind with unshakable shalom—the exact heart-guarding peace Paul promises in Philippians 4:6–7.",
      kind: "connection",
      connectionRef: "Isa 26:3",
    },
  },

  "int-col-3-new-clothes": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 60–62",
    chronologicalCue: "Writing to Colossae, Paul outfits believers in Christ's new humanity.",
    contextHighlights: [
      {
        match: "Scythian",
        label: "Empire's Far Frontier",
        kind: "geography",
        detail: "Nomadic tribes north of the Black Sea whom cultured Greeks viewed as ultimate outsiders—now full equals inside Christ's body.",
      },
      {
        match: "clothe yourselves",
        label: "Baptismal Robe Custom",
        kind: "culture",
        detail: "New converts laid aside old garments before entering baptism water and stepped out into clean robes, enacting their new identity.",
      },
      {
        match: "rule",
        label: "Brabeuō (Games Umpire)",
        kind: "word",
        detail: "Athletic term for the referee deciding fair play—Christ's peace calls the tie-breaking verdict inside strained relationships.",
      },
    ],
    connectionQuestion: {
      prompt: "Which companion prison letter shares this exact 'take off the old self / put on the new self' ethical teaching?",
      options: [
        "Romans 13:14, urging believers to clothe themselves with Christ",
        "Galatians 3:27, baptizing believers who have put on Christ",
        "Ephesians 4:22–24, putting off the old self for the new",
        "1 Peter 5:5, clothing every believer in shared humility",
      ],
      correctIndex: 2,
      explanation: "Dispatched together from Roman imprisonment, Colossians 3 and Ephesians 4:22–24 both portray Christian character as stepping into a brand-new wardrobe.",
      kind: "connection",
      connectionRef: "Eph 4:22-24",
    },
  },

  "int-philemon": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 60–62",
    chronologicalCue: "Paul sends Onesimus back to Colossae alongside this personal plea.",
    contextHighlights: [
      {
        match: "Onesimus",
        label: "'Useful' Name Wordplay",
        kind: "word",
        detail: "A common slave name meaning 'useful' or 'beneficial'—Paul affectionately declares the former runaway now truly lives up to his name.",
      },
      {
        match: "brother",
        label: "Subversive Household Shift",
        kind: "culture",
        detail: "Roman law gave masters total control over runaways; naming Onesimus a 'beloved brother' quietly undermined slavery from within.",
      },
      {
        match: "charge it to my account",
        label: "Signed Legal IOU",
        kind: "culture",
        detail: "Taking the reed pen from his scribe ('with my own hand'), Paul signs a binding promise to absorb any financial loss personally.",
      },
    ],
    connectionQuestion: {
      prompt: "Which sweeping gospel declaration in Galatians 3:28 is put directly into real-life action when Paul calls Onesimus 'no longer as a slave'?",
      options: [
        "We are all justified by faith apart from works of the law",
        "The fruit of the Spirit includes kindness and gentleness",
        "Bear one another's burdens and fulfill the law of Christ",
        "In Christ there is neither slave nor free; all are one",
      ],
      correctIndex: 3,
      explanation: "Philemon turns Galatians 3:28 from stirring slogan into costly daily obedience inside a real first-century living room.",
      kind: "connection",
      connectionRef: "Gal 3:28",
    },
  },

  "int-1ti-6-godliness": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 63–65",
    chronologicalCue: "Paul coaches Timothy amid affluent Ephesus on contentment and generosity.",
    contextHighlights: [
      {
        match: "love of money",
        label: "Philargyria (Greed Root)",
        kind: "word",
        detail: "Literally 'fondness for silver'—Paul warns against craving riches rather than condemning money itself as intrinsically evil.",
      },
      {
        match: "Pontius Pilate",
        label: "Historical Anchor",
        kind: "archaeology",
        detail: "Confirmed by the Caesarea limestone inscription (1961), Rome's prefect anchors Jesus' 'good confession' squarely inside AD 26–36 history.",
      },
      {
        match: "richly provides",
        label: "Stewardship, Not Guilt",
        kind: "culture",
        detail: "Rejecting harsh asceticism, Paul affirms God's gifts are meant to be enjoyed gratefully and circulated generously to neighbors in need.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament wisdom book mirrors Paul's reminder that we enter and leave this world empty-handed (1 Tim 6:7)?",
      options: [
        "Ecclesiastes 5, noting we leave empty-handed like we came",
        "Deuteronomy 8, warning wealth can stir forgetful pride",
        "Psalm 49, showing riches cannot ransom a single soul",
        "Proverbs 23, noting wealth sprouts wings and flies away",
      ],
      correctIndex: 0,
      explanation: "Ecclesiastes 5:10–15 exposes greed's hollow thirst and reminds us we carry nothing from our labor when departing—echoing 1 Timothy 6:6–10.",
      kind: "connection",
      connectionRef: "Eccl 5:10-15",
    },
  },

  "int-tit-2-grace-trains": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 63–65",
    chronologicalCue: "Paul mentors Titus to shape healthy churches across rugged Crete.",
    contextHighlights: [
      {
        match: "instructs",
        label: "Paideuō (Mentor/Train)",
        kind: "word",
        detail: "Root of 'pedagogy'—depicting patient, ongoing coaching as grace reshapes habits and desires rather than handing out lax excuses.",
      },
      {
        match: "great God and Savior",
        label: "Unified Greek Title",
        kind: "word",
        detail: "A single Greek definite article links 'God' and 'Savior' directly to Jesus Christ, expressing robust early apostolic Christology.",
      },
      {
        match: "own possession",
        label: "Periousios (Treasured)",
        kind: "culture",
        detail: "Greek Old Testament equivalent for Israel's covenant nickname—God's prized personal treasure set apart to shine before the nations.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Sinai covenant passage does Paul intentionally echo when calling redeemed believers 'a people for His own possession' (Titus 2:14)?",
      options: [
        "Genesis 15:6, crediting Abraham's trust as righteousness",
        "Exodus 19:5–6, calling Israel God's treasured possession",
        "Deuteronomy 6:4, confessing the Lord our God is one",
        "Leviticus 19:2, calling Israel to reflect God's holiness",
      ],
      correctIndex: 1,
      explanation: "Exodus 19:5–6 calls freed slaves God's cherished possession (sǝgullāh); Titus 2:14 extends that covenant identity to Christ's redeemed church.",
      kind: "connection",
      connectionRef: "Exod 19:5-6",
    },
  },

  "int-2tim-3-scripture": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 66–67",
    chronologicalCue: "From his final Roman dungeon, Paul passes Scripture's torch to Timothy.",
    contextHighlights: [
      {
        match: "infancy",
        label: "Brephos (Early Cradle)",
        kind: "culture",
        detail: "Jewish families taught Torah stories from toddlerhood onward; Timothy absorbed the sacred scrolls beside Eunice and Lois.",
      },
      {
        match: "God-breathed",
        label: "Theopneustos",
        kind: "word",
        detail: "Rare compound highlighting divine origin—Scripture flows directly from God's breath, not merely human speculation.",
      },
      {
        match: "fully equipped",
        label: "Exartizō (Outfitted)",
        kind: "word",
        detail: "Describes a ship provisioned or artisan stocked with every necessary tool—Scripture aims at practical service, never empty pride.",
      },
    ],
    connectionQuestion: {
      prompt: "Which opening act of creation illuminates Paul's bold phrase 'God-breathed' (theopneustos) in 2 Timothy 3:16?",
      options: [
        "God speaking light into darkness on creation's first day",
        "The Spirit hovering gently over the unformed deep waters",
        "God breathing life into humanity's dust in Genesis 2:7",
        "God resting joyfully on day seven after completing work",
      ],
      correctIndex: 2,
      explanation: "Just as God's living breath animated Adam's dust in Genesis 2:7, Scripture carries God's own life-giving breath to equip believers today.",
      kind: "connection",
      connectionRef: "Gen 2:7",
    },
  },

  "int-2ti-4-race-finished": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 66–67",
    chronologicalCue: "Paul pens his farewell words before winter and Roman execution.",
    contextHighlights: [
      {
        match: "drink offering",
        label: "Final Libation Pour",
        kind: "culture",
        detail: "In Old Testament rituals (Num 15), wine was poured over a completed sacrifice—framing Paul's approaching death as worshipful joy.",
      },
      {
        match: "cloak",
        label: "Heavy Winter Phailonēs",
        kind: "culture",
        detail: "A thick wool poncho vital against freezing damp inside Roman stone cells—Paul urgently asks Timothy to bring it before winter.",
      },
      {
        match: "parchments",
        label: "Membrana (Animal Skins)",
        kind: "archaeology",
        detail: "More durable and costly than papyrus scrolls, parchment sheets often held prized notebooks, legal records, or Scripture portions.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Psalm cry does Paul directly echo when testifying 'I was delivered from the mouth of the lion' (2 Tim 4:17)?",
      options: [
        "Psalm 121:7, keeping God's children safe from all harm",
        "Psalm 34:7, describing God's angel guarding the fearful",
        "Psalm 46:1, calling God a present help inside trouble",
        "Psalm 22:21, pleading for rescue from the lion's mouth",
      ],
      correctIndex: 3,
      explanation: "Just like the suffering Messiah in Psalm 22, Paul finds God standing right beside him in abandonment and snatching him from the lion's jaws.",
      kind: "connection",
      connectionRef: "Ps 22:21",
    },
  },

  "int-1pe-1-living-hope": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 62–64",
    chronologicalCue: "Peter encourages scattered believers across five provinces of Asia Minor.",
    contextHighlights: [
      {
        match: "imperishable",
        label: "Safe Beyond Decay",
        kind: "word",
        detail: "Leads a triad (imperishable, undefiled, unfading) contrasting God's secure inheritance with fragile Roman estates and fading wreaths.",
      },
      {
        match: "refined by fire",
        label: "Anatolian Gold Crucible",
        kind: "archaeology",
        detail: "Nearby Sardis pioneered famous gold-smelting workshops; furnace heat separated impure dross so pure gold emerged gleaming.",
      },
      {
        match: "goal",
        label: "Telos (Intended Outcome)",
        kind: "word",
        detail: "Not merely a finish line stopped at, but faith's joyful fulfillment—the present and coming rescue of the whole person.",
      },
    ],
    connectionQuestion: {
      prompt: "Which Old Testament prophecy shares Peter's refining-fire image showing trials purify rather than destroy genuine faith?",
      options: [
        "Zechariah 13:9, refining a remnant like silver and gold",
        "Ezekiel 37:5, breathing fresh life into sun-dry bones",
        "Jeremiah 31:33, writing covenant law on human hearts",
        "Hosea 11:4, drawing Israel with cords of gentle love",
      ],
      correctIndex: 0,
      explanation: "Zechariah 13:9 promises God puts His people through fire like gold to refine them so they cry, 'The Lord is my God!'",
      kind: "connection",
      connectionRef: "Zech 13:9",
    },
  },

  "int-2jn-3jn-truth-hospitality": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 85–95",
    chronologicalCue: "John writes twin one-sheet letters balancing truth and open hospitality.",
    pairedMeta: {
      leftLabel: "Guard the Truth (2 John)",
      rightLabel: "Practice Hospitality (3 John)",
      connectionNote:
        "Read side by side, John's two postcard-sized letters guard churches against both naive compromise and suspicious closed doors: refuse platforms to Christ-denying deceivers (2 Jn 7–9), while generously equipping faithful gospel travelers (3 Jn 5–8).",
    },
    contextHighlights: [
      {
        match: "in the flesh",
        label: "Anti-Docetic Safeguard",
        kind: "word",
        detail: "Early deceivers denied Jesus truly took a physical human body; John insists rejecting the real incarnation empties the gospel.",
      },
      {
        match: "send them on their way",
        label: "Propempō (Travel Provision)",
        kind: "culture",
        detail: "Roman inns were notoriously unsafe and corrupt, so churches funded lodging, food, and escort funds for faithful gospel workers.",
      },
      {
        match: "fellow workers",
        label: "Synergoi (Active Partners)",
        kind: "word",
        detail: "Shares the exact partnership vocabulary Paul uses for coworkers—hosts actively co-labor in advancing truth across every mile.",
      },
    ],
    connectionQuestion: {
      prompt: "Which New Testament exhortation echoes 3 John's praise for warmly welcoming 'strangers' traveling in Christ's name?",
      options: [
        "Ephesians 4:32, forgiving others just as Christ forgave us",
        "Hebrews 13:2, welcoming strangers with warm hospitality",
        "James 1:27, visiting orphans and widows in their distress",
        "Galatians 6:2, carrying one another's burdens with grace",
      ],
      correctIndex: 1,
      explanation: "Hebrews 13:2 celebrates open-door hospitality—reminding believers that welcoming traveling strangers reflects God's generous welcome.",
      kind: "connection",
      connectionRef: "Heb 13:2",
    },
  },

  "int-jud-1-doxology": {
    eraShort: "Era 11: Apostolic Letters",
    dateShort: "c. AD 65–80",
    chronologicalCue: "Jude closes the epistles lifting eyes to God's keeping power.",
    contextHighlights: [
      {
        match: "snatching them from the fire",
        label: "Zechariah 3 Rescue Echo",
        kind: "culture",
        detail: "Recalls Zechariah 3:2's 'burning stick snatched from the fire'—urging fierce, compassionate urgency toward friends flirting with ruin.",
      },
      {
        match: "keep you from stumbling",
        label: "Aptaistous (Sure-Footed)",
        kind: "word",
        detail: "Used of sure-footed horses navigating rocky mountain slopes without slipping—celebrating God's firm grip holding His people upright.",
      },
      {
        match: "unblemished",
        label: "Amōmos (Spotless Offering)",
        kind: "culture",
        detail: "Temple-sacrifice language for perfection without defect—in Christ, believers stand pure and welcomed with exuberant joy.",
      },
    ],
    connectionQuestion: {
      prompt: "Which majestic Pauline benediction shares Jude's 'to Him who is able' closing praise for eternal glory through Jesus Christ?",
      options: [
        "2 Corinthians 13:14, blessing saints with triune grace",
        "1 Timothy 1:17, honoring the eternal, invisible God",
        "Philippians 4:20, offering glory to our God forever",
        "Romans 16:25–27, praising God able to strengthen forever",
      ],
      correctIndex: 3,
      explanation: "Both Romans 16:25–27 and Jude 1:24–25 crown the apostolic letters with unstoppable praise to the only God able to keep and establish His people forever.",
      kind: "connection",
      connectionRef: "Rom 16:25-27",
    },
  },
};
