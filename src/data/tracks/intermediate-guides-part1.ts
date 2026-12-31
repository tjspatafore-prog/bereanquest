import type { IntermediateStudyGuide } from "./types";

/**
 * Intermediate Track Study Guides — Part 1 (Lessons 1–32)
 * Eras 1–4: Creation, Patriarchs & Job, Exodus & Wilderness, Conquest & Judges
 */
export const INTERMEDIATE_GUIDES_PART_1: Record<string, IntermediateStudyGuide> = {
  "int-gen-1-creation-order": {
    eraShort: "Era 1: Creation",
    dateShort: "Beginning of Time",
    chronologicalCue: "The opening overture of Scripture, before the Fall",
    pairedMeta: {
      leftLabel: "Days 1–6: Forming & Filling",
      rightLabel: "Day 7: Sacred Rest",
      connectionNote:
        "Six ordered days establish realms (Days 1–3) and rulers (Days 4–6), climaxing not in humanity alone but in God sanctifying Day 7 as rest with Him.",
    },
    contextHighlights: [
      {
        match: "created",
        label: "Bārāʾ (H1254)",
        kind: "word",
        detail:
          "Hebrew bārāʾ is used exclusively with God as the subject—marking effortless, unmatched creative authority.",
      },
      {
        match: "expanse",
        label: "Sky Dome (Rāqîaʿ)",
        kind: "word",
        detail:
          "Literally something stretched or beaten out, separating the atmospheric waters below from the waters above.",
      },
      {
        match: "seventh day",
        label: "Consecrated Rest",
        kind: "culture",
        detail:
          "The very first thing Scripture calls 'holy' is not a temple or mountain, but a day of rest with the Creator.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does John 1:1–5 echo the opening verses of Genesis 1 to reveal who Jesus is?",
      options: [
        "By tracing Jesus' royal line back to David's house",
        "By presenting Jesus as the greater stone temple",
        "By calling the Word God and Creator from the beginning",
        "By showing Jesus fulfilling the day-seven Sabbath rest",
      ],
      correctIndex: 2,
      explanation:
        "John deliberately mirrors Genesis 1:1–4 so readers recognize Jesus as the divine Word through whom creation—and new creation—comes to life.",
      kind: "connection",
      connectionRef: "John 1:1–5",
    },
  },

  "int-gen-3-fall-rescue": {
    eraShort: "Era 1: Creation",
    dateShort: "Eden Crisis",
    chronologicalCue: "Immediately after creation's harmony, east of Eden",
    contextHighlights: [
      {
        match: "fig leaves",
        label: "Self-Made Covering",
        kind: "culture",
        detail:
          "Humanity's first instinct after sin is to hide and manufacture brittle coverings for shame.",
      },
      {
        match: "her seed",
        label: "Protoevangelium (First Gospel)",
        kind: "word",
        detail:
          "Hebrew zeraʿ ('seed/offspring') launches the Bible's long promise of a champion who crushes the serpent's head.",
      },
      {
        match: "garments of skin",
        label: "First Blood Covering",
        kind: "culture",
        detail:
          "An innocent life yields its skin to clothe guilty sinners—foreshadowing every sacrifice through Leviticus to Calvary.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Where does the New Testament proclaim the fulfillment of Genesis 3:15's promise of the woman's Seed crushing the serpent?",
      options: [
        "In Christ being born of a woman and defeating Satan through the cross",
        "In Paul's teaching that Adam's death passed to all humans",
        "In John's vision of the dragon cast from heaven's court",
        "In Peter's note on the gospel preached to past spirits",
      ],
      correctIndex: 0,
      explanation:
        "Galatians 4:4 and Romans 16:20 trace Genesis 3:15 directly to the Messiah—born of a woman, defeating the serpent through His cross and resurrection to restore what Adam lost.",
      kind: "connection",
      connectionRef: "Galatians 4:4",
    },
  },

  "int-gen-6-ark-dimensions": {
    eraShort: "Era 1: Creation",
    dateShort: "Primeval History",
    chronologicalCue: "Generations after Eden, before the Great Flood",
    contextHighlights: [
      {
        match: "300 cubits",
        label: "≈ 450 ft Long (6:1 Ratio)",
        kind: "measure",
        detail:
          "At ~18 in per cubit, the ark measured ≈ 450 × 75 × 45 ft—a stable cargo-barge ratio unlike Gilgamesh's 1:1 cube.",
      },
      {
        match: "pitch",
        label: "Kōp̱er = Root of Kippur",
        kind: "word",
        detail:
          "Hebrew kōp̱er shares the k-p-r root family with 'atonement' (kāpar)—sealing Noah safely from judgment waters.",
      },
      {
        match: "covenant",
        label: "First Bərîṯ in Scripture",
        kind: "word",
        detail:
          "Genesis 6:18 introduces the Bible's very first mention of 'covenant'—salvation anchored in God's sworn oath.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament passage explicitly compares Noah's rescue through floodwaters in the ark to Christian baptism?",
      options: [
        "Romans 6:3–4",
        "Acts 2:38–39",
        "Hebrews 11:7",
        "1 Peter 3:20–21",
      ],
      correctIndex: 3,
      explanation:
        "Peter sees the eight souls brought safely through judgment water as a pattern foreshadowing salvation through Christ's resurrection.",
      kind: "connection",
      connectionRef: "1 Peter 3:20–21",
    },
  },

  "int-gen-11-ziggurat": {
    eraShort: "Era 1: Creation",
    dateShort: "Primeval History",
    chronologicalCue: "After the Flood, just before Abraham's call",
    contextHighlights: [
      {
        match: "Shinar",
        label: "Southern Mesopotamia",
        kind: "geography",
        detail:
          "Flat alluvial plain of ancient Sumer/Babylonia—rich in river clay and bitumen tar, lacking natural stone quarries.",
      },
      {
        match: "brick",
        label: "Kiln-Fired Ziggurat Brick",
        kind: "archaeology",
        detail:
          "Unlike sun-dried mudbrick used for homes, kiln-baked bricks with bitumen mortar matched monumental Sumerian towers.",
      },
      {
        match: "Babel",
        label: "Gate of God vs. Confusion",
        kind: "word",
        detail:
          "Babylonians boasted bāb-ili ('gate of god'); Genesis puns it with bālal ('confused'), mocking proud self-exaltation.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Pentecost in Acts 2 reverse the scattering of Genesis 11 without erasing human cultures?",
      options: [
        "The Spirit restores Hebrew as the shared language of public Scripture reading",
        "The Spirit lets diverse nations hear God's wonders in their own tongues",
        "The Spirit gathers the scattered tribes back into one earthly capital city",
        "The Spirit replaces regional synagogues with a single global temple service",
      ],
      correctIndex: 1,
      explanation:
        "Where pride shattered one tongue into confusion at Babel, the Spirit gathers scattered languages around one crucified and risen King.",
      kind: "connection",
      connectionRef: "Acts 2:5–11",
    },
  },

  "int-gen-28-bethel": {
    eraShort: "Era 2: Patriarchs",
    dateShort: "c. 1928 BC",
    chronologicalCue: "Jacob fleeing Esau from Beersheba toward Haran",
    contextHighlights: [
      {
        match: "ladder",
        label: "Sullām = Stone Stairway",
        kind: "word",
        detail:
          "Unique OT word (H5551) picturing a stepped ramp linking heaven and earth—inverting Babel's man-made tower.",
      },
      {
        match: "Bethel",
        label: "House of God (formerly Luz)",
        kind: "geography",
        detail:
          "Located ~12 miles north of Jerusalem on the central ridge road, renamed after grace transformed a lonely stop.",
      },
      {
        match: "a tenth",
        label: "Early Patriarchal Tithe",
        kind: "culture",
        detail:
          "Like Abraham giving a tenth to Melchizedek (Gen 14:20), Jacob responds to free promise with grateful worship.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus apply Jacob's dream of angels ascending and descending to Himself in John 1:51?",
      options: [
        "He recalls the covenant oath sworn to Jacob at the pillar of Bethel",
        "He calls Himself the Son of Man on whom God's angels ascend and descend",
        "He compares the Galilean hillsides to the sacred ridge of ancient Luz",
        "He promises Nathanael that faithful believers will dream angelic visions",
      ],
      correctIndex: 1,
      explanation:
        "Jesus is the true Bethel—the living intersection where heaven comes down to dwell with earth.",
      kind: "connection",
      connectionRef: "John 1:51",
    },
  },

  "int-gen-32-peniel": {
    eraShort: "Era 2: Patriarchs",
    dateShort: "c. 1908 BC",
    chronologicalCue: "Twenty years later, the night before meeting Esau",
    contextHighlights: [
      {
        match: "Jabbok",
        label: "Modern Zarqa Gorge",
        kind: "geography",
        detail:
          "Steep river gorge in modern Jordan; its name forms a triple Hebrew pun with Jacob (Yaʿăqōḇ) and 'wrestled' (yēʾāḇēq).",
      },
      {
        match: "Israel",
        label: "Struggles With God",
        kind: "word",
        detail:
          "New covenant name replacing 'Jacob' (heel-grabber/schemer)—marking a nation born out of clinging dependence.",
      },
      {
        match: "Peniel",
        label: "Face of God",
        kind: "word",
        detail:
          "Jacob marvels that his life was spared after meeting God face to face, walking into dawn marked by a limp.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which prophet explicitly recalls Jacob's wrestling match at the Jabbok to teach Israel how to seek God in brokenness?",
      options: [
        "Amos 5:4–5",
        "Malachi 1:2–3",
        "Micah 7:18–20",
        "Hosea 12:3–4",
      ],
      correctIndex: 3,
      explanation:
        "Hosea reminds Israel that Jacob prevailed not by scheming, but by weeping and pleading for God's favor at Bethel and Peniel.",
      kind: "connection",
      connectionRef: "Hosea 12:3–4",
    },
  },

  "int-job-19": {
    eraShort: "Era 2: Patriarchs",
    dateShort: "Patriarchal Era",
    chronologicalCue: "Wisdom drama set in the patriarchal age, Uz",
    isPoetry: true,
    stanzas: [
      {
        label: "Crushed by Accusers & God's Siege",
        bookCode: "JOB",
        chapter: 19,
        startVerse: 1,
        endVerse: 12,
      },
      {
        label: "Abandoned by Family & Friends",
        bookCode: "JOB",
        chapter: 19,
        startVerse: 13,
        endVerse: 22,
      },
      {
        label: "Words Carved in Rock Forever",
        bookCode: "JOB",
        chapter: 19,
        startVerse: 23,
        endVerse: 24,
      },
      {
        label: "I Know My Redeemer Lives",
        bookCode: "JOB",
        chapter: 19,
        startVerse: 25,
        endVerse: 27,
      },
      {
        label: "Warning of Coming Judgment",
        bookCode: "JOB",
        chapter: 19,
        startVerse: 28,
        endVerse: 29,
      },
    ],
    contextHighlights: [
      {
        match: "ten times",
        label: "Idiom for 'Again & Again'",
        kind: "culture",
        detail:
          "In ancient Near Eastern speech, 'ten times' expresses relentless repetition rather than a literal tally.",
      },
      {
        match: "iron stylus",
        label: "Lead-Inlaid Rock Inscription",
        kind: "archaeology",
        detail:
          "Chiseling text into stone and filling letters with molten lead preserved royal decrees for centuries.",
      },
      {
        match: "Redeemer",
        label: "Gōʾēl (Kinsman-Vindicator)",
        kind: "word",
        detail:
          "The legal family champion who paid debts, defended honor, and rescued oppressed relatives from ruin.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the New Testament letter to the Hebrews echo Job's longing for a living Redeemer and vindication?",
      options: [
        "By proclaiming the risen Christ who always lives to intercede for us",
        "By recalling Job's steadfast endurance under God's wise discipline",
        "By affirming that suffering believers still wait for an earthly temple",
        "By presenting Melchizedek as the eternal priest who vindicates Israel",
      ],
      correctIndex: 0,
      explanation:
        "Hebrews 7:25 points to Christ's endless life of intercession—fulfilling Job's ancient hope ('my Redeemer lives... in my flesh I will see God') in the light of the bodily resurrection.",
      kind: "connection",
      connectionRef: "Hebrews 7:25",
    },
  },

  "int-passover": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1446 BC",
    chronologicalCue: "Israel's final night in Egypt before the Exodus",
    contextHighlights: [
      {
        match: "first month",
        label: "Calendar Reset (Abib/Nisan)",
        kind: "culture",
        detail:
          "God restarted Israel's entire year around redemption—marking rescue from slavery as their true birthday.",
      },
      {
        match: "twilight",
        label: "'Between Two Evenings'",
        kind: "measure",
        detail:
          "Hebrew phrase pointing to mid-to-late afternoon (~3–5 PM), the exact hour centuries later when Jesus breathed His last.",
      },
      {
        match: "unleavened bread",
        label: "Readiness for Freedom",
        kind: "culture",
        detail:
          "No time to wait for sourdough yeast to rise symbolized departing Egypt with swift obedience.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which apostle plainly calls Jesus 'our Passover lamb' who has been sacrificed for us?",
      options: [
        "John in the opening chapter of his Gospel",
        "Peter in his first letter to scattered believers",
        "Paul in his first letter to the Corinthians",
        "Luke in the closing chapter of his Gospel",
      ],
      correctIndex: 2,
      explanation:
        "In 1 Corinthians 5:7, Paul links Exodus 12 straight to the cross—urging believers to live clean, unleavened lives because Christ, our true Passover Lamb, has been sacrificed.",
      kind: "connection",
      connectionRef: "1 Corinthians 5:7",
    },
  },

  "int-exo-15-song-sea": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1446 BC",
    chronologicalCue: "Just after crossing the Red Sea, before Sinai",
    isPoetry: true,
    stanzas: [
      {
        label: "The LORD Is My Strength & Song",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Majestic Power Over the Deep",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "Who Among the Gods Is Like You?",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 11,
        endVerse: 13,
      },
      {
        label: "Nations Tremble, God Reigns Forever",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 14,
        endVerse: 18,
      },
      {
        label: "Miriam's Chorus & Victory Dance",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 19,
        endVerse: 21,
      },
    ],
    contextHighlights: [
      {
        match: "loving devotion",
        label: "Ḥeseḏ (Covenant Love)",
        kind: "word",
        detail:
          "God's steadfast, loyal mercy carries redeemed slaves safely toward His holy sanctuary.",
      },
      {
        match: "Philistia",
        label: "Coastal Gateway to Canaan",
        kind: "geography",
        detail:
          "Named alongside Edom, Moab, and Canaan—tracing the exact neighboring territories ahead on Israel's march.",
      },
      {
        match: "tambourine",
        label: "Women's Victory Chorus",
        kind: "culture",
        detail:
          "Frame-drum processions led by women anchored military deliverance into shared communal memory.",
      },
    ],
    connectionQuestion: {
      prompt:
        "What song do redeemed believers sing beside a sea of glass at the climax of the Bible in Revelation 15:3?",
      options: [
        "The Song of Hannah praising God's reversal",
        "The Song of Deborah praising Kishon victory",
        "The new Zion psalm of the redeemed remnant",
        "The Song of Moses and the Song of the Lamb",
      ],
      correctIndex: 3,
      explanation:
        "Revelation fuses Exodus 15 directly with Christ's cross—showing the first Exodus was always a preview of the final rescue.",
      kind: "connection",
      connectionRef: "Revelation 15:3",
    },
  },

  "int-exo-16-manna-omer": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1446 BC",
    chronologicalCue: "One month out of Egypt, Wilderness of Sin",
    contextHighlights: [
      {
        match: "omer",
        label: "1 Omer ≈ 2.2 Liters",
        kind: "measure",
        detail:
          "One-tenth of an ephah (~2 quarts) per person daily—enough for strength without wasteful hoarding.",
      },
      {
        match: "two omers",
        label: "Friday Double Portion (≈ 4.4 L)",
        kind: "measure",
        detail:
          "Only on the sixth day did extra manna stay fresh overnight, establishing Sabbath rest before Sinai.",
      },
      {
        match: "manna",
        label: "Man hûʾ ('What Is It?')",
        kind: "word",
        detail:
          "Israel named God's daily bread after their own puzzled question, eating it for forty wilderness years.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus connect Exodus 16's wilderness manna to Himself in John 6:31–35?",
      options: [
        "He interprets the manna as a sign pointing to the coming Sabbath rest",
        "He contrasts desert manna with Himself, the true Bread from heaven",
        "He teaches that Moses gave Israel eternal bread for their journey",
        "He explains that the daily omer foreshadowed the twelve baskets left over",
      ],
      correctIndex: 1,
      explanation:
        "Those who ate manna grew hungry again and died; whoever comes to Jesus, the true Bread from heaven, receives eternal life.",
      kind: "connection",
      connectionRef: "John 6:31–35",
    },
  },

  "int-exo-17-rephidim": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1446 BC",
    chronologicalCue: "Final desert camp just before reaching Mount Sinai",
    contextHighlights: [
      {
        match: "Rephidim",
        label: "Sinai Approach Oasis",
        kind: "geography",
        detail:
          "Dry desert basin near Mount Horeb where both thirst and Amalekite raiders tested young Israel.",
      },
      {
        match: "Horeb",
        label: "Mountain of God",
        kind: "geography",
        detail:
          "Often paired with Sinai—the same mountain where Moses met God at the burning bush (Exo 3:1).",
      },
      {
        match: "Banner",
        label: "YHWH-Nissî",
        kind: "word",
        detail:
          "A raised standard rallied scattered soldiers in battle; Moses' upheld hands signaled God fights for His camp.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Who does Paul identify as the spiritual Rock struck to give Israel water in the wilderness?",
      options: [
        "Christ Himself, providing spiritual water in the wilderness",
        "The living promise of Sinai echoing Moses' intercession",
        "The faithful ministry of Aaron guarding the bronze rod",
        "The heavenly cloud guiding Israel across the dry basin",
      ],
      correctIndex: 0,
      explanation:
        "In 1 Corinthians 10:4, Paul reveals the miraculous rock followed Israel typologically as Christ—providing life-giving refreshment.",
      kind: "connection",
      connectionRef: "1 Corinthians 10:4",
    },
  },

  "int-exo-18-jethro": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "At the Mountain of God, before covenant law-giving",
    contextHighlights: [
      {
        match: "morning until evening",
        label: "Unsustainable Solo Court",
        kind: "culture",
        detail:
          "Without delegation, a single judge exhausts both himself and waiting families lining up in desert heat.",
      },
      {
        match: "thousands",
        label: "Decimal Tiers: 1000 / 100 / 50 / 10",
        kind: "measure",
        detail:
          "Structured tribal administration mirroring ancient Near Eastern military and clan governance.",
      },
      {
        match: "dishonest gain",
        label: "Integrity Over Status",
        kind: "culture",
        detail:
          "Character qualifications—God-fearing, trustworthy, hating bribes—precede every technical skill.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament scene mirrors Jethro's delegation wisdom when apostles became overwhelmed by daily care?",
      options: [
        "Paul appointing local elders across every city in southern Galatia",
        "Paul advising Timothy to entrust sound teaching to faithful men",
        "The Twelve choosing seven trusted servants to oversee food relief",
        "The Jerusalem council sending two witnesses alongside Paul and Barnabas",
      ],
      correctIndex: 2,
      explanation:
        "Just as Moses shared disputes so he could teach God's Word, the Twelve delegated table service in Acts 6 so prayer and preaching stayed healthy.",
      kind: "connection",
      connectionRef: "Acts 6:1–7",
    },
  },

  "int-tabernacle": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "Blueprint given atop Sinai; erected one year after Passover",
    pairedMeta: {
      leftLabel: "The Pattern (Exo 25)",
      rightLabel: "The Glory Arrives (Exo 40)",
      connectionNote:
        "Exodus opens the sanctuary section with voluntary gifts for God to 'dwell among them' (25:8) and closes it with God's cloud filling the finished tent (40:34).",
    },
    contextHighlights: [
      {
        match: "acacia wood",
        label: "Sinai Desert Hardwood",
        kind: "archaeology",
        detail:
          "Locally available, rot-resistant, and insect-proof—ideal for a portable sanctuary built to travel.",
      },
      {
        match: "sanctuary",
        label: "Miškān (Dwelling Tent)",
        kind: "word",
        detail:
          "From šāḵan ('to dwell/settle')—literally pitching God's own tent right in the center of Israel's camp.",
      },
      {
        match: "glory",
        label: "Kāḇôḏ (Weighty Presence)",
        kind: "word",
        detail:
          "Hebrew 'weightiness' describing the visible radiance of God's presence resting thickly over the tent.",
      },
    ],
    connectionQuestion: {
      prompt:
        "What Greek verb in John 1:14 echoes Exodus 25 and 40 to announce God moving in among humanity in person?",
      options: [
        "'Dwelt'—literally meaning He pitched His tent among us",
        "'Appeared'—meaning His radiance briefly flashed before Israel",
        "'Reigned'—meaning His royal throne descended onto Mount Zion",
        "'Sanctified'—meaning His presence cleansed the earthen vessel",
      ],
      correctIndex: 0,
      explanation:
        "John 1:14 uses eskēnōsen ('pitched His tent / tabernacled')—showing the Word became flesh and moved in among humanity, full of glory like Exodus 40.",
      kind: "connection",
      connectionRef: "John 1:14",
    },
  },

  "int-golden-calf": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "At Sinai's base during Moses' 40 days on the summit",
    contextHighlights: [
      {
        match: "molten calf",
        label: "Bull-Pedestal Syncretism",
        kind: "archaeology",
        detail:
          "Ancient deities stood atop bronze or gold bulls symbolizing strength—blending Egypt's imagery with Yahweh's worship.",
      },
      {
        match: "stiff-necked",
        label: "Stubborn Ox Metaphor",
        kind: "word",
        detail:
          "Pictures a plow animal refusing to bend its neck under the farmer's guiding yoke.",
      },
      {
        match: "relented",
        label: "Mercy Answering Intercession",
        kind: "word",
        detail:
          "God responds genuinely to Moses' covenant plea anchored in Abraham, Isaac, and Israel.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul use the golden calf crisis in 1 Corinthians 10:7–11 to instruct the early church?",
      options: [
        "To explain why Israel's priesthood shifted from the firstborn to Levi",
        "To show that ancient covenants lacked the power to restrain human sin",
        "To warn believers against idolatry and trust in Christ's faithfulness",
        "To contrast Sinai's golden image with the bronze serpent of the desert",
      ],
      correctIndex: 2,
      explanation:
        "Paul reminds Gentile and Jewish believers alike that these events were written down as warnings so we don't reshape God for our comfort.",
      kind: "connection",
      connectionRef: "1 Corinthians 10:7–11",
    },
  },

  "int-leviticus-clean": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC & AD 29",
    chronologicalCue: "Sinai holiness law paired with Jesus' Galilean ministry",
    pairedMeta: {
      leftLabel: "The Shadow",
      rightLabel: "The Fulfillment",
      connectionNote:
        "Leviticus 11 trained Israel's daily table habits around holiness and separation; Mark 7 reveals that true uncleanness springs from inside the human heart, declaring all foods clean.",
    },
    contextHighlights: [
      {
        match: "unclean",
        label: "Ritual Status, Not Sin",
        kind: "culture",
        detail:
          "Being ritually ṭāmēʾ marked temporary unfitness for sanctuary worship rather than automatic moral guilt.",
      },
      {
        match: "holy",
        label: "Qāḏôš (Set Apart)",
        kind: "word",
        detail:
          "Means distinct and consecrated—shaping Israel's meals into everyday reminders of belonging to God.",
      },
      {
        match: "all foods are clean",
        label: "Mark's Fulfillment Note",
        kind: "word",
        detail:
          "Parenthetical comment showing Jesus fulfilled the symbolic dietary boundary to focus on heart purity.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which vision in Acts 10 confirms Jesus' declaration in Mark 7:19 so Jews and Gentiles can share the gospel table?",
      options: [
        "Cornelius's vision of an angel instructing him to send for Simon Peter",
        "Paul's vision of the Macedonian man pleading for help across the sea",
        "Stephen's vision of the Son of Man standing at the right hand of God",
        "Peter's rooftop sheet of animals declared clean by a heavenly voice",
      ],
      correctIndex: 3,
      explanation:
        "In Acts 10:9–15, the voice tells Peter, 'Do not call anything impure that God has made clean'—breaking down the dividing wall and welcoming Cornelius's Gentile household into the church.",
      kind: "connection",
      connectionRef: "Acts 10:9–15",
    },
  },

  "int-leviticus-atonement": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "Sinai covenant law uniting annual worship and daily justice",
    pairedMeta: {
      leftLabel: "Vertical Cleansing (Lev 16)",
      rightLabel: "Horizontal Love (Lev 19)",
      connectionNote:
        "Yom Kippur cleanses the sanctuary and people from sin; holiness immediately flows outward into honest scales, open fields, and forgiving neighbors.",
    },
    contextHighlights: [
      {
        match: "mercy seat",
        label: "Ark's Golden Atonement Cover",
        kind: "archaeology",
        detail:
          "Kappōreṯ—the solid gold lid shadowed by cherubim where blood was sprinkled once a year.",
      },
      {
        match: "scapegoat",
        label: "Azazel (Removed Sin)",
        kind: "word",
        detail:
          "Visibly enacted confessed guilt carried far outside camp into a barren, solitary place.",
      },
      {
        match: "tenth day of the seventh month",
        label: "Yom Kippur (Tishri 10)",
        kind: "culture",
        detail:
          "The sole annual fast day when the High Priest entered behind the inner veil on Israel's behalf.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Hebrews 9:11–14 explain Jesus' superiority over Aaron's yearly Day of Atonement ritual?",
      options: [
        "Jesus offers a purer earthly sacrifice that lasts for a full generation",
        "Jesus enters the heavenly sanctuary once for all with His own blood",
        "Jesus replaces the outer veil while keeping the annual Levitical feast",
        "Jesus fulfills the scapegoat ritual while leaving the mercy seat unchanged",
      ],
      correctIndex: 1,
      explanation:
        "Unlike repeated annual sacrifices of goats and bulls, Christ's single self-offering cleanses our conscience permanently.",
      kind: "connection",
      connectionRef: "Hebrews 9:11–14",
    },
  },

  "int-lev-19-neighbor": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "Sinai holiness code guiding settled farming life",
    contextHighlights: [
      {
        match: "edges of your field",
        label: "Pēʾāh (Dignified Margin)",
        kind: "culture",
        detail:
          "Built-in agricultural safety net allowing widows and foreigners to harvest grain with dignity.",
      },
      {
        match: "wages",
        label: "Same-Day Worker Pay",
        kind: "culture",
        detail:
          "Ancient day laborers lived hand-to-mouth; holding wages overnight threatened a family's evening meal.",
      },
      {
        match: "neighbor as yourself",
        label: "Royal Law of Love",
        kind: "word",
        detail:
          "Tucked inside Leviticus, this verse became the ethical heartbeat of Jesus' kingdom teaching.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament book beautifully dramatizes Leviticus 19's field-edge gleaning law in action?",
      options: [
        "Esther protecting Jewish families across the empire",
        "Ezra leading returning exiles back to their inheritance",
        "Ruth gleaning safely in Boaz's Bethlehem barley fields",
        "Proverbs praising wisdom that cares for the vulnerable",
      ],
      correctIndex: 2,
      explanation:
        "Ruth 2:1–16 shows Boaz honoring Leviticus 19 by safeguarding a foreign Moabite widow—a kindness that weaves Ruth straight into David and Jesus' lineage.",
      kind: "connection",
      connectionRef: "Ruth 2:1–16",
    },
  },

  "int-leviticus-jubilee": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "Sinai economic law for Israel's future life in Canaan",
    pairedMeta: {
      leftLabel: "The 50th-Year Reset (vv. 8–17)",
      rightLabel: "Protecting the Vulnerable (vv. 35–42)",
      connectionNote:
        "Jubilee wasn't just a distant horn blast—it capped debt, freed Israelite servants, and forbade profiting off a neighbor's crisis.",
    },
    contextHighlights: [
      {
        match: "forty-nine years",
        label: "7 × 7 Sabbath Cycle",
        kind: "measure",
        detail:
          "Seven weeks of years prepare the ground for the climactic 50th-year national liberty reset.",
      },
      {
        match: "Jubilee",
        label: "Yôḇēl (Ram's Horn)",
        kind: "word",
        detail:
          "Named after the shofar horn blown on Yom Kippur to herald canceled debt and restored homes.",
      },
      {
        match: "interest",
        label: "Zero-Usury Solidarity",
        kind: "culture",
        detail:
          "Lending to a struggling neighbor existed to keep families intact, never to trap them in ruin.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus invoke Jubilee's 'proclaim liberty' theme at the launch of His ministry in Luke 4:18–21?",
      options: [
        "He reads Isaiah 61 and announces that liberty is fulfilled today",
        "He teaches that the debt release awaits the final age of judgment",
        "He compares the fiftieth-year horn blast to the ministry of John",
        "He connects the Jubilee rest to the closing of the Sabbath year",
      ],
      correctIndex: 0,
      explanation:
        "In Luke 4:18–21, Jesus reads Isaiah 61's 'year of the Lord's favor' and declares, 'Today this Scripture is fulfilled in your hearing'—announcing Himself as the ultimate Jubilee liberation.",
      kind: "connection",
      connectionRef: "Luke 4:18–21",
    },
  },

  "int-num-11-quail-elders": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445 BC",
    chronologicalCue: "Shortly after departing Sinai toward Kadesh-barnea",
    contextHighlights: [
      {
        match: "seventy",
        label: "Origin of the Sanhedrin",
        kind: "culture",
        detail:
          "Israel's later 70-member ruling council traced its pattern back to these Spirit-anointed wilderness elders.",
      },
      {
        match: "600,000",
        label: "Foot Soldiers Counted",
        kind: "measure",
        detail:
          "Excluding women and children—underscoring the staggering logistical weight Moses felt carrying camp alone.",
      },
      {
        match: "prophesied",
        label: "Shared Spirit Without Loss",
        kind: "word",
        detail:
          "Taking Spirit from Moses to seventy elders didn't diminish Moses—it multiplied wisdom across the camp.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament prophecy—later quoted at Pentecost in Acts 2—answers Moses' wish that 'all the LORD's people were prophets'?",
      options: [
        "Zechariah 4:6",
        "Joel 2:28–29",
        "Isaiah 44:3–4",
        "Ezekiel 36:27",
      ],
      correctIndex: 1,
      explanation:
        "Joel 2:28–29 promises, 'I will pour out My Spirit on all people.' What briefly rested on 72 elders in Numbers 11 becomes the permanent birthright of every believer at Pentecost.",
      kind: "connection",
      connectionRef: "Joel 2:28–29",
    },
  },

  "int-twelve-spies": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1444 BC",
    chronologicalCue: "On Canaan's southern border at Kadesh-barnea",
    pairedMeta: {
      leftLabel: "The Fearful Report (Num 13)",
      rightLabel: "The Faithful Plea (Num 14)",
      connectionNote:
        "Both groups saw the exact same grapes and fortified walls; ten measured giants against themselves, while Joshua and Caleb measured them against God.",
    },
    contextHighlights: [
      {
        match: "forty days",
        label: "Day-for-Year Consequence",
        kind: "measure",
        detail:
          "Each day of faithless scouting turned into a full year of desert wandering (Num 14:34).",
      },
      {
        match: "Kadesh",
        label: "Southern Oasis Gateway",
        kind: "geography",
        detail:
          "Strategic water oasis just south of the Negev—where Israel turned back from Canaan's doorstep.",
      },
      {
        match: "grasshoppers",
        label: "Distorted Perception",
        kind: "culture",
        detail:
          "The spies assumed how Canaanites saw them—completely unaware Rahab would admit Jericho was terrified.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament chapter warns Christians not to harden their hearts like Israel did in the wilderness at Kadesh?",
      options: [
        "Romans 4:16–25",
        "Galatians 4:21–31",
        "Colossians 2:8–15",
        "Hebrews 3:12–19",
      ],
      correctIndex: 3,
      explanation:
        "Hebrews points straight back to the unbelief of the wilderness generation to urge believers to cling to Christ and enter God's promised rest.",
      kind: "connection",
      connectionRef: "Hebrews 3:12–19",
    },
  },

  "int-bronze-serpent": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1407 BC",
    chronologicalCue: "Near the end of 40 wilderness years, skirting Edom",
    contextHighlights: [
      {
        match: "Mount Hor",
        label: "Edomite Border Ridge",
        kind: "geography",
        detail:
          "High desert landmark along the Arabah valley south of the Dead Sea where Aaron had just died.",
      },
      {
        match: "bronze snake",
        label: "Later Relic: Nehushtan",
        kind: "archaeology",
        detail:
          "Centuries later Hezekiah smashed this bronze object when Israelites began burning incense to it (2 Kgs 18:4).",
      },
      {
        match: "looked",
        label: "Trusting Upward Gaze",
        kind: "word",
        detail:
          "Healing required zero merit or home remedy—simply lifting believing eyes to God's provided sign.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus Himself interpret the bronze serpent of Numbers 21 during His night talk with Nicodemus?",
      options: [
        "As a sign of the Son of Man lifted up to give eternal life",
        "As a reminder that Israel's camp needed a mediator before God",
        "As a warning against turning sacred symbols into objects of worship",
        "As a preview of the healing miracles performed by the disciples",
      ],
      correctIndex: 0,
      explanation:
        "Just as Moses lifted up the image of the curse to heal the bitten, Jesus was lifted up bearing our curse so believers live forever.",
      kind: "connection",
      connectionRef: "John 3:14–15",
    },
  },

  "int-cities-of-refuge": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1406 BC",
    chronologicalCue: "On the Plains of Moab, allocating land before crossing Jordan",
    pairedMeta: {
      leftLabel: "Six Evenly Spaced Towns (vv. 9–15)",
      rightLabel: "Release at the Priest's Death (vv. 22–28)",
      connectionNote:
        "Safe sanctuary stopped endless tribal blood feuds while awaiting fair trial—and tied full legal freedom to the death of Israel's anointed High Priest.",
    },
    contextHighlights: [
      {
        match: "six cities",
        label: "3 East + 3 West of Jordan",
        kind: "geography",
        detail:
          "Strategically spaced so no accidental offender ever stood more than roughly a day's run from refuge.",
      },
      {
        match: "avenger of blood",
        label: "Gōʾēl ha-Dām",
        kind: "culture",
        detail:
          "In a society without formal police, the nearest male relative pursued justice for a slain kinsman.",
      },
      {
        match: "death of the high priest",
        label: "Release by Substitution",
        kind: "word",
        detail:
          "The High Priest's death legally closed the case—letting the exile return home permanently without fear.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament verse echoes Israel's Cities of Refuge when describing believers fleeing to Christ for unshakeable safety?",
      options: [
        "Romans 8:1",
        "1 Peter 2:6",
        "John 14:2",
        "Hebrews 6:18",
      ],
      correctIndex: 3,
      explanation:
        "Hebrews 6:18 describes believers who have 'fled to take hold of the hope set before us.' Christ is both the refuge we flee to for mercy and the Great High Priest whose death sets us permanently free.",
      kind: "connection",
      connectionRef: "Hebrews 6:18",
    },
  },

  "int-psalm-90": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1445–1406 BC",
    chronologicalCue: "Moses' lifelong wilderness prayer, opening Psalter Book IV",
    isPoetry: true,
    stanzas: [
      {
        label: "Our Eternal Dwelling Place",
        bookCode: "PSA",
        chapter: 90,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Frailty Beneath Holy Wrath",
        bookCode: "PSA",
        chapter: 90,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "Teach Us to Number Our Days",
        bookCode: "PSA",
        chapter: 90,
        startVerse: 12,
        endVerse: 13,
      },
      {
        label: "Satisfy Us & Establish Our Work",
        bookCode: "PSA",
        chapter: 90,
        startVerse: 14,
        endVerse: 17,
      },
    ],
    contextHighlights: [
      {
        match: "dwelling place",
        label: "Māʿôn (Home for Nomads)",
        kind: "word",
        detail:
          "Remarkable image from a man living in canvas tents—declaring God Himself to be Israel's permanent refuge.",
      },
      {
        match: "watch of the night",
        label: "≈ 4-Hour Guard Shift",
        kind: "measure",
        detail:
          "Ancient Israel split night into three ~4-hour watches; a millennium passes no slower to God than one shift.",
      },
      {
        match: "seventy years",
        label: "Typical Human Span",
        kind: "culture",
        detail:
          "Matches ancient Near Eastern wisdom literature on an ordinary full lifespan—calling for humble urgency.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament apostle echoes Psalm 90:4 ('a thousand years are but a day') to explain why God seems patient in returning?",
      options: [
        "James in his teaching on life's mist",
        "John in his vision of the thousand years",
        "Peter in his second epistle",
        "Paul in his farewell to Timothy",
      ],
      correctIndex: 2,
      explanation:
        "In 2 Peter 3:8–9, Peter reminds impatient scoffers that God stands above our clocks—not being slow, but extending mercy so more people come to repentance.",
      kind: "connection",
      connectionRef: "2 Peter 3:8–9",
    },
  },

  "int-deuteronomy-shema": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1406 BC",
    chronologicalCue: "Moses' farewell sermon on Moab's plains overlooking Jericho",
    contextHighlights: [
      {
        match: "Hear",
        label: "Šəmaʿ (Listen & Obey)",
        kind: "word",
        detail:
          "Hebrew hearing always implies attentive obedience—never passive background noise.",
      },
      {
        match: "doorposts",
        label: "Origin of the Mezuzah",
        kind: "archaeology",
        detail:
          "Jewish homes still place parchment copies of Deuteronomy 6:4–9 inside cases on right-side doorframes.",
      },
      {
        match: "jealous God",
        label: "Covenant Devotion",
        kind: "word",
        detail:
          "Not petty envy, but the fierce protective loyalty of a faithful spouse guarding exclusive love.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul expand the Shema ('the Lord our God, the Lord is one') in 1 Corinthians 8:6?",
      options: [
        "By placing one Lord Jesus Christ inside Israel's one-God confession",
        "By treating the Shema as a covenant summary reserved for Israel",
        "By contrasting God's oneness with the many gifts given by the Spirit",
        "By turning the confession into a hymn about the coming resurrection",
      ],
      correctIndex: 0,
      explanation:
        "In 1 Corinthians 8:6, Paul confesses 'one God, the Father... and one Lord, Jesus Christ'—placing Father and Son together inside the Shema to reveal Christ's shared divine identity.",
      kind: "connection",
      connectionRef: "1 Corinthians 8:6",
    },
  },

  "int-deu-8-bread": {
    eraShort: "Era 3: Exodus",
    dateShort: "c. 1406 BC",
    chronologicalCue: "Moses' farewell warning before entering fertile Canaan",
    contextHighlights: [
      {
        match: "forty years",
        label: "40 Years → 40 Days",
        kind: "measure",
        detail:
          "Israel's forty-year desert test directly sets the stage for Jesus' forty-day fast in the Judean wilderness.",
      },
      {
        match: "bread alone",
        label: "Quoted in Matt 4:4",
        kind: "word",
        detail:
          "God allowed hunger so Israel would realize physical provision never outranks God's life-giving Word.",
      },
      {
        match: "copper",
        label: "Arabah / Timna Mines",
        kind: "archaeology",
        detail:
          "Excavated ancient smelting camps along the southern Arabah confirm rich copper-bearing hills.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Where does Jesus quote Deuteronomy 8:3 word for word—succeeding in the exact test Israel failed?",
      options: [
        "At the feeding of the five thousand beside the Galilean shore",
        "During His final discourse on the true vine in the upper room",
        "When answering the scribes' question about Sabbath grain plucking",
        "In His wilderness temptation, refusing to turn stones into bread",
      ],
      correctIndex: 3,
      explanation:
        "In Matthew 4:4, all three answers Jesus gives Satan come straight from Deuteronomy 6–8—proving Him the truly obedient Son in the exact test Israel failed.",
      kind: "connection",
      connectionRef: "Matthew 4:1–4",
    },
  },

  "int-jos-2-rahab-cord": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1406 BC",
    chronologicalCue: "Secret scout mission from Shittim into walled Jericho",
    contextHighlights: [
      {
        match: "flax",
        label: "Spring Harvest Marker",
        kind: "archaeology",
        detail:
          "Flax stalks drying on flat roofs fix the story's date to March–April—matching the Passover crossing right ahead.",
      },
      {
        match: "kindness",
        label: "Ḥeseḏ (Covenant Loyalty)",
        kind: "word",
        detail:
          "Rahab asks for loyal, covenant-grade protection—matching the faithful mercy she risked her life to show.",
      },
      {
        match: "scarlet cord",
        label: "Echo of Passover Blood",
        kind: "culture",
        detail:
          "A crimson sign hung outside a home to shelter everyone inside from approaching judgment.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which two New Testament passages praise Rahab as a living example of saving faith working through courageous action?",
      options: [
        "Romans 4 and Galatians 3",
        "Hebrews 11 and James 2",
        "1 Peter 3 and Jude 1",
        "Acts 7 and Ephesians 2",
      ],
      correctIndex: 1,
      explanation:
        "Hebrews 11:31 and James 2:25 both praise Rahab's active, saving faith—and Matthew 1:5 honors this Canaanite outsider right inside the royal genealogy of Jesus.",
      kind: "connection",
      connectionRef: "Matthew 1:5",
    },
  },

  "int-jos-4-jordan-stones": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1406 BC",
    chronologicalCue: "Spring flood crossing into Canaan, forty years after Egypt",
    contextHighlights: [
      {
        match: "twelve stones",
        label: "One Stone per Tribe",
        kind: "culture",
        detail:
          "Twelve stones united every tribe around a single shared story of God's miraculous rescue.",
      },
      {
        match: "40,000",
        label: "East-Jordan Vanguard",
        kind: "measure",
        detail:
          "Armed men from Reuben, Gad, and half-Manasseh kept their promise to fight ahead of their brothers.",
      },
      {
        match: "Gilgal",
        label: "First Base Camp in Canaan",
        kind: "geography",
        detail:
          "Located on Jericho's eastern border—where Israel kept its first Passover in the promised land.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the Jordan River crossing echo the Red Sea and point forward to Jesus' own baptism?",
      options: [
        "It marks the end of Moses' covenant law before entering the promised land",
        "It confirms that only priestly feet could cleanse the flooded river basin",
        "It displays God's mighty hand before Jesus' own baptism in the same river",
        "It establishes Gilgal as the permanent sanctuary replacing the mobile tent",
      ],
      correctIndex: 2,
      explanation:
        "Mark 1 opens with Jesus entering the very Jordan River region where Joshua ('Yeshua') once led Israel into promised rest.",
      kind: "connection",
      connectionRef: "Mark 1:9–11",
    },
  },

  "int-jos-14-caleb": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1399 BC",
    chronologicalCue: "Seven years into Canaan, dividing tribal land at Gilgal",
    contextHighlights: [
      {
        match: "Kenizzite",
        label: "Outsider Grafted Into Judah",
        kind: "culture",
        detail:
          "Originally linked to Edomite clans, Caleb exemplifies faith—not bloodline—determining covenant belonging.",
      },
      {
        match: "eighty-five",
        label: "45 Years Waiting in Faith",
        kind: "measure",
        detail:
          "Caleb endured decades of wandering caused by others' unbelief without losing courage or growing bitter.",
      },
      {
        match: "Hebron",
        label: "~3,000 ft Ridge Capital",
        kind: "geography",
        detail:
          "Patriarchal burial ridge ~20 miles south of Jerusalem—later King David's first royal capital (2 Sam 2).",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which future Israelite king began his reign inside Caleb's hard-won hill city of Hebron?",
      options: [
        "King Saul, crowned after defeating the Ammonites",
        "King David, who reigned there over Judah first",
        "King Solomon, who gathered timber there for Zion",
        "King Hezekiah, who fortified its northern wall",
      ],
      correctIndex: 1,
      explanation:
        "In 2 Samuel 2:1–4, David reigned in Hebron for seven and a half years before taking Jerusalem. Caleb's fearless obedience cleared the exact highland stronghold where God later enthroned the line of the Messiah.",
      kind: "connection",
      connectionRef: "2 Samuel 2:1–4",
    },
  },

  "int-jos-24-shechem": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1390 BC",
    chronologicalCue: "Joshua's closing covenant renewal at Abraham's first altar",
    contextHighlights: [
      {
        match: "Shechem",
        label: "Abraham's First Canaan Altar",
        kind: "geography",
        detail:
          "Set between Mounts Ebal and Gerizim—a natural acoustic bowl echoing covenant promises across all tribes.",
      },
      {
        match: "choose",
        label: "Voluntary Loyalty",
        kind: "word",
        detail:
          "Grace always comes first (vv. 2–13 list God's mighty acts); deliberate allegiance is Israel's grateful answer.",
      },
      {
        match: "large stone",
        label: "Treaty Witness Monument",
        kind: "archaeology",
        detail:
          "Standing stones commemorated sworn ancient Near Eastern suzerainty treaties between king and vassal.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which famous Gospel encounter happens centuries later right beside Jacob's well at ancient Shechem (Sychar)?",
      options: [
        "Jesus offering living water to the Samaritan woman at the well",
        "Jesus affirming Gerizim as a restored site of worship",
        "Jesus renewing Joshua's stone monument with the Twelve",
        "Jesus healing the royal official's son near the gate",
      ],
      correctIndex: 0,
      explanation:
        "In John 4, Jesus returns to the very ridge where Joshua called Israel to worship in spirit and sincerity—offering true worship to an outsider.",
      kind: "connection",
      connectionRef: "John 4:5–26",
    },
  },

  "int-deborah": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1200–1100 BC",
    chronologicalCue: "Mid-Judges era amid northern Canaanite oppression",
    contextHighlights: [
      {
        match: "nine hundred chariots",
        label: "Bronze-Age Iron Tanks",
        kind: "archaeology",
        detail:
          "Iron-fitted chariots dominated flat valley plains—until God's flash flood turned the Kishon floor to mud (Jdg 5:21).",
      },
      {
        match: "Mount Tabor",
        label: "1,886 ft Jezreel Dome",
        kind: "geography",
        detail:
          "Distinctive wooded dome rising steeply above the flat valley—safe from Sisera's wheeled attack.",
      },
      {
        match: "Kishon",
        label: "Flash-Flood Wadi",
        kind: "geography",
        detail:
          "Usually calm seasonal brook that swells into sticky clay rapids during sudden Galilean storms.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament psalm celebrates God's storm victory at the Kishon River alongside Deborah and Barak?",
      options: [
        "Psalm 68:7",
        "Psalm 46:9",
        "Psalm 83:9",
        "Psalm 124:4",
      ],
      correctIndex: 2,
      explanation:
        "In Psalm 83:9, Asaph cries, 'Do to them as to Midian, as to Sisera and Jabin at the river Kishon'—invoking God's deliverance over iron chariots as proof that no superpower can outmatch the LORD.",
      kind: "connection",
      connectionRef: "Psalm 83:9",
    },
  },

  "int-gideon-300": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1160 BC",
    chronologicalCue: "During seven years of Midianite harvest raids in Jezreel",
    pairedMeta: {
      leftLabel: "Stripped to 300 (vv. 1–8)",
      rightLabel: "Torches & Horns (vv. 15–22)",
      connectionNote:
        "God first removes 99% of Gideon's army so zero human pride steals credit—then routes Midian with broken jars, light, and rams' horns.",
    },
    contextHighlights: [
      {
        match: "Harod",
        label: "Spring Below Mount Gilboa",
        kind: "geography",
        detail:
          "Natural crystal spring still flowing at the foot of Gilboa overlooking the broad Jezreel plain.",
      },
      {
        match: "three hundred",
        label: "< 1% of 32,000 Troops",
        kind: "measure",
        detail:
          "Reducing 32,000 down to 300 left impossible human odds—spotlighting pure divine deliverance.",
      },
      {
        match: "middle watch",
        label: "~10 PM–2 AM Guard Shift",
        kind: "measure",
        detail:
          "Timed right after the sentry change, maximizing disorientation in the pitch-dark valley camp.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul echo Gideon's shattered clay jars hiding blazing torches in 2 Corinthians 4:7?",
      options: [
        "He teaches that brokenness disqualifies weak believers from public service",
        "He pictures God's treasure in clay jars so His power gets the credit",
        "He compares the torches to the eternal radiance of the Mosaic covenant",
        "He warns the Corinthians not to rely on numbers when judging apostles",
      ],
      correctIndex: 1,
      explanation:
        "Just like Gideon's broken pitchers letting torchlight blaze out, human weakness makes God's saving power unmistakably bright.",
      kind: "connection",
      connectionRef: "2 Corinthians 4:7",
    },
  },

  "int-jdg-13-manoah": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1095 BC",
    chronologicalCue: "Forty years into Philistine rule, Samson's birth announced",
    contextHighlights: [
      {
        match: "Zorah",
        label: "Shephelah Border Town",
        kind: "geography",
        detail:
          "Foothill town overlooking the Sorek Valley—right along the tense frontier between Judah and Philistia.",
      },
      {
        match: "Nazirite",
        label: "Consecration Vow (Num 6)",
        kind: "culture",
        detail:
          "Set apart to God from grape products, corpses, and razors—normally temporary, uniquely lifelong for Samson.",
      },
      {
        match: "beyond comprehension",
        label: "Peliʾî (Echo of Isa 9:6)",
        kind: "word",
        detail:
          "From pālāʾ (H6381)—the exact Hebrew root behind the Messianic title 'Wonderful' Counselor!",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which prophetic birth announcement shares the exact Hebrew root ('wonderful') of the Angel's name in Judges 13:18?",
      options: [
        "Micah 5:2",
        "Jeremiah 23:5",
        "Malachi 3:1",
        "Isaiah 9:6",
      ],
      correctIndex: 3,
      explanation:
        "Isaiah 9:6 ('For to us a child is born... and He will be called Wonderful Counselor') shares the exact Hebrew root peliʾî with Judges 13:18—foreshadowing Immanuel long before Bethlehem.",
      kind: "connection",
      connectionRef: "Isaiah 9:6",
    },
  },
};
