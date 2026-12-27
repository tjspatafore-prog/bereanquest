import type { IntermediateStudyGuide } from "./types";

/**
 * Intermediate Track Guided Study overlays — Part 2 (31 lessons, orders 33–63).
 * Covers Ruth, 1–2 Samuel, 1 Chronicles 29, Psalms, Proverbs, Ecclesiastes,
 * Song of Songs, and early 1 Kings.
 */
export const INTERMEDIATE_GUIDES_PART_2: Record<string, IntermediateStudyGuide> = {
  "int-ruth-redeemer": {
    eraShort: "Era 4: Conquest & Judges",
    dateShort: "c. 1080 BC",
    chronologicalCue: "Bright mercy shining during the dark era of Judges",
    contextHighlights: [
      {
        match: "ephah of barley",
        label: "1 Ephah (~20 qt)",
        kind: "measure",
        detail:
          "Roughly 30 pounds of barley gathered in a single day—nearly two weeks of food for Ruth and Naomi, reflecting Boaz's lavish grace.",
      },
      {
        match: "glean",
        label: "Torah Gleaning Law",
        kind: "culture",
        detail:
          "Leviticus 19:9–10 commanded landowners to leave field edges and fallen stalks for widows, orphans, and foreigners.",
      },
      {
        match: "under whose wings",
        label: "Kānāp Refuge",
        kind: "word",
        detail:
          "Boaz echoes Ruth's covenant loyalty; in Ruth 3:9 she boldly asks him to spread that same 'wing' (corner of his cloak) over her in redemption.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Boaz's role as a generous 'kinsman-redeemer' (gōʾēl) for a Moabite outsider connect forward to the New Testament?",
      options: [
        "It foreshadows Christ redeeming outsiders and welcoming them into His royal family",
        "It replaces the need for the Law of Moses in Matthew 5",
        "It proves only Israelites are included in Jesus' genealogy",
        "It establishes Bethlehem as the center of sea trade",
      ],
      correctIndex: 0,
      explanation:
        "Ruth the Moabitess enters Matthew 1's genealogy of Jesus, and Boaz pictures Christ our Kinsman-Redeemer welcoming all nations under God's wings.",
      kind: "connection",
      connectionRef: "Matthew 1:5",
    },
  },

  "int-hannah-song": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1102 BC",
    chronologicalCue: "Spoken at Shiloh just before Israel's first king",
    isPoetry: true,
    stanzas: [
      {
        label: "Praise to the Holy Rock",
        bookCode: "1SA",
        chapter: 2,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "The Great Reversal",
        bookCode: "1SA",
        chapter: 2,
        startVerse: 4,
        endVerse: 8,
      },
      {
        label: "God's Coming Anointed",
        bookCode: "1SA",
        chapter: 2,
        startVerse: 9,
        endVerse: 10,
      },
    ],
    contextHighlights: [
      {
        match: "His anointed",
        label: "First 'Messiah' (Māšîaḥ)",
        kind: "word",
        detail:
          "This is the Bible's very first use of māšîaḥ ('anointed one') for God's coming King—before Israel even has a monarchy!",
      },
      {
        match: "Sheol",
        label: "Realm of the Dead",
        kind: "culture",
        detail:
          "Ancient Israel pictured Sheol as the shadowed underworld; Hannah confesses Yahweh holds sovereign power even over death and life.",
      },
      {
        match: "ash heap",
        label: "Seat of Shame to Honor",
        kind: "culture",
        detail:
          "Outside ancient town gates sat refuse mounds where the destitute sat; God lifts the lowly straight to royal seats.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament song directly echoes Hannah's themes of God bringing down the proud and lifting the humble?",
      options: [
        "The song of Moses and the Lamb in Revelation 15",
        "Mary's Magnificat praising God for reversing the proud and lowly",
        "Paul's quotation of Greek poets on Mars Hill",
        "The angels' hymn over Bethlehem in Luke 2:14",
      ],
      correctIndex: 1,
      explanation:
        "A millennium later in Luke 1:46–55, Mary weaves Hannah's very phrases into the Magnificat as she carries the promised Anointed King.",
      kind: "connection",
      connectionRef: "Luke 1:46–55",
    },
  },

  "int-1sa-7-ebenezer": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1075 BC",
    chronologicalCue: "Twenty years after Philistines captured the Ark at Aphek",
    contextHighlights: [
      {
        match: "poured it out",
        label: "Ritual of Repentance",
        kind: "culture",
        detail:
          "Pouring precious water onto the ground symbolized total surrender and confession—admitting they could not rescue themselves.",
      },
      {
        match: "Ebenezer",
        label: "ʾEḇen hā-ʿĒzer ('Stone of Help')",
        kind: "word",
        detail:
          "Samuel reclaims the exact battleground name where Israel previously lost the Ark (1 Sam 4:1) as a monument of mercy.",
      },
      {
        match: "Mizpah",
        label: "Watchtower Highland Ridge",
        kind: "geography",
        detail:
          "Located in Benjamin north of Jerusalem, Mizpah served as a natural hilltop assembly site overlooking Philistine approaches.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Samuel's 'Stone of Help' (Ebenezer) connect with the broader biblical theme of God as Israel's helper?",
      options: [
        "It replaces the Ten Commandments with stone pillars",
        "It bans Israel from keeping historical memorials after Joshua",
        "It echoes the covenant promise of God as 'our help' (ʿēzer) fulfilled in Christ our Helper",
        "It proves military victory never requires prayer or repentance",
      ],
      correctIndex: 2,
      explanation:
        "The Hebrew root ʿēzer runs from the Psalms ('My help comes from the LORD') through Israel's memorials to Jesus sending the Helper and interceding for His people.",
      kind: "connection",
      connectionRef: "Psalm 121:2",
    },
  },

  "int-1sa-14-jonathan": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1040 BC",
    chronologicalCue: "During Saul's early reign with only two iron swords",
    contextHighlights: [
      {
        match: "Bozez",
        label: "Sheer Michmash Canyon",
        kind: "geography",
        detail:
          "Bozez ('Shining/Slippery') and Seneh ('Thorny') flank Wadi Suweinit, a steep limestone gorge verified by modern surveyors.",
      },
      {
        match: "half an acre",
        label: "Ancient Plow-Furrow Measure",
        kind: "measure",
        detail:
          "Hebrew describes roughly the area a yoke of oxen could plow in a single day—tight quarters for hand-to-hand combat!",
      },
      {
        match: "Perhaps the LORD",
        label: "Humble ʾŪlay ('Perhaps')",
        kind: "word",
        detail:
          "Jonathan pairs daring courage with reverent humility, refusing to dictate outcomes to the sovereign LORD.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Jonathan's declaration 'Nothing can hinder the LORD from saving, whether by many or by few' echoes which earlier deliverance in Scripture?",
      options: [
        "Solomon building the Temple with cedar from Lebanon",
        "Israel demanding a king like the surrounding nations",
        "Noah gathering grain into the ark before the flood",
        "Gideon's army trimmed down to 300 men so God alone gets the glory",
      ],
      correctIndex: 3,
      explanation:
        "In Judges 7, God intentionally reduced Gideon's force to 300—the exact same principle that later sends young David against Goliath with a sling.",
      kind: "connection",
      connectionRef: "Judges 7:2–7",
    },
  },

  "int-david-engedi": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1013 BC",
    chronologicalCue: "Years on the run from jealous King Saul",
    contextHighlights: [
      {
        match: "En-gedi",
        label: "Dead Sea Oasis Cliffs",
        kind: "geography",
        detail:
          "Steep limestone cliffs above the Dead Sea hold freshwater springs, waterfalls, and deep echoing caves ideal for fugitives.",
      },
      {
        match: "corner of Saul’s robe",
        label: "Royal Hem Symbolism",
        kind: "culture",
        detail:
          "Cutting the tassel/corner (kānāp) of a king's robe symbolized seizing royal authority—which is why David's conscience stung immediately.",
      },
      {
        match: "three thousand",
        label: "Elite Standing Force",
        kind: "measure",
        detail:
          "Saul brought Israel's entire professional standing army (1 Sam 13:2) against one outnumbered fugitive.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does David's refusal to take vengeance on Saul in the cave prepare for New Testament teaching on enemies?",
      options: [
        "It illustrates Romans 12:19—leaving vengeance to God instead of overcoming evil with evil",
        "It argues that kings should never punish crime in civil courts",
        "It shows David forgot his anointing as Israel's future king",
        "It echoes Elijah calling down fire on Samaria in Luke 9",
      ],
      correctIndex: 0,
      explanation:
        "David literally hands the verdict to the LORD ('May the LORD judge between you and me'), living out the principle Paul later teaches believers in Romans 12:19.",
      kind: "connection",
      connectionRef: "Romans 12:19",
    },
  },

  "int-1sa-25-abigail": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1011 BC",
    chronologicalCue: "Soon after En-Gedi, while mourning Samuel's death",
    contextHighlights: [
      {
        match: "five seahs",
        label: "Lavish Festival Provision",
        kind: "measure",
        detail:
          "Five seahs (~35 quarts) of roasted grain plus 200 loaves, 5 sheep, raisin cakes, and fig cakes could feed a small army.",
      },
      {
        match: "bundle of the living",
        label: "Safe Pouch of Life",
        kind: "culture",
        detail:
          "Ancient traders tied precious jewels inside a leather pouch for safekeeping—Abigail pictures God guarding David's life the same way.",
      },
      {
        match: "means Fool",
        label: "Nābāl Wordplay",
        kind: "word",
        detail:
          "Hebrew nābāl describes not a silly joker but an arrogant moral fool who despises God and generosity.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Abigail's brave intervention on the ravine trail connect to Jesus' vision for His followers in the Sermon on the Mount?",
      options: [
        "She proves violence is always the fastest path to justice",
        "She embodies 'Blessed are the peacemakers,' disarming wrath through wisdom and humility",
        "She demonstrates that wives should never speak up in a crisis",
        "She mirrors Peter drawing his sword in Gethsemane",
      ],
      correctIndex: 1,
      explanation:
        "Unarmed and eloquent, Abigail steps between anger and bloodshed—living out Matthew 5:9 and sparing David's conscience from lasting guilt.",
      kind: "connection",
      connectionRef: "Matthew 5:9",
    },
  },

  "int-2sa-6-ark-joy": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1000 BC",
    chronologicalCue: "Right after David captures Jerusalem as his capital",
    contextHighlights: [
      {
        match: "new cart",
        label: "Philistine Shortcut",
        kind: "culture",
        detail:
          "Copying how Philistines returned the Ark (1 Sam 6:7) broke Torah law—God commanded Levites to carry it on shoulder poles (Num 4:15).",
      },
      {
        match: "six paces",
        label: "Reverent Processional Pace",
        kind: "measure",
        detail:
          "Advancing just six steps before offering sacrifice slowed the triumph into trembling awe and celebration.",
      },
      {
        match: "linen ephod",
        label: "Priestly Humility Garment",
        kind: "culture",
        detail:
          "David laid aside proud royal armor for a simple worshipper's linen tunic, rejoicing openly before the King of Israel.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Why did David's second attempt to bring the Ark to Jerusalem succeed joyfully where his first attempt ended in judgment?",
      options: [
        "He replaced the wooden poles with a stronger iron wagon",
        "He left the Ark permanently in the house of Abinadab",
        "He returned to God's explicit Word in the Torah—reverent obedience paired with wholehearted joy",
        "He forbade singing and instruments during the parade",
      ],
      correctIndex: 2,
      explanation:
        "1 Chronicles 15:13 records David admitting they had not sought God 'according to the ordinance' (Num 4:15)—reverence and joy belong together (Heb 12:28).",
      kind: "connection",
      connectionRef: "Numbers 4:15",
    },
  },

  "int-david-mephibosheth": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 990 BC",
    chronologicalCue: "After David secures peace across Jerusalem's borders",
    contextHighlights: [
      {
        match: "show kindness",
        label: "Covenant Ḥesed",
        kind: "word",
        detail:
          "Repeated three times (vv. 1, 3, 7), 'kindness' translates ḥesed—fiercely loyal, unearned covenant love kept across generations.",
      },
      {
        match: "Lo-debar",
        label: "Means 'No Pasture / Nothing'",
        kind: "geography",
        detail:
          "East of the Jordan in Gilead, this remote hiding place reflected Mephibosheth's fear of royal execution.",
      },
      {
        match: "eat at my table",
        label: "Adopted Son's Seat",
        kind: "culture",
        detail:
          "Sharing the king's permanent banquet table granted status, protection, and daily fellowship—just like one of David's own sons.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Mephibosheth's seat at King David's table paint a vivid preview of the Gospel's doctrine of adoption?",
      options: [
        "It shows believers earn royal seats by bringing land and cattle",
        "It proves old covenant promises expire once a dynasty changes",
        "It teaches that physical weakness disqualifies someone from palace life",
        "It mirrors God seeking out helpless former enemies and adopting them to His table purely by grace",
      ],
      correctIndex: 3,
      explanation:
        "Like Ephesians 2:4–7 and Romans 8:15, the King initiates the summons, erases shame, and seats the adopted heir at His table forever.",
      kind: "connection",
      connectionRef: "Ephesians 2:4–7",
    },
  },

  "int-david-psalm-51": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 990 BC",
    chronologicalCue: "Right after Nathan confronts David's hidden sin",
    isPoetry: true,
    stanzas: [
      {
        label: "Mercy & Honest Confession",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Cleansing & Renewed Joy",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 7,
        endVerse: 9,
      },
      {
        label: "A Newly Created Heart",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 10,
        endVerse: 12,
      },
    ],
    pairedMeta: {
      leftLabel: "The Event",
      rightLabel: "The Prayer",
      connectionNote:
        "2 Samuel 12 exposes David's concealed sin through Nathan's parable; Psalm 51 opens the door into David's shattered, honest repentance immediately afterward.",
    },
    contextHighlights: [
      {
        match: "four times over",
        label: "Exodus 22:1 Restitution",
        kind: "culture",
        detail:
          "David instinctively cites Torah law requiring fourfold repayment for a stolen sheep—condemning himself before Nathan speaks.",
      },
      {
        match: "hyssop",
        label: "Purification Branch",
        kind: "archaeology",
        detail:
          "Small aromatic hyssop sprigs sprinkled Passover blood (Exod 12:22) and cleansed lepers (Lev 14:4)—signaling deep ritual renewal.",
      },
      {
        match: "Create in me",
        label: "Bārāʾ (Divine Creation)",
        kind: "word",
        detail:
          "The exact verb of Genesis 1:1, used exclusively of God—David knows he needs a brand-new creation, not a quick patch.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Psalm 51:10 prays 'Create (bārāʾ) in me a clean heart.' Which pair of passages frames this exact miracle of new creation?",
      options: [
        "Genesis 1:1 (God's creating verb) and 2 Corinthians 5:17 (new creation in Christ)",
        "Exodus 20:1 (Ten Commandments) and Jude 1:9 (Michael disputing)",
        "Joshua 6:1 (Jericho walls) and Acts 12:7 (Peter's prison)",
        "Judges 16:30 (Samson's pillars) and Revelation 13:1 (beast)",
      ],
      correctIndex: 0,
      explanation:
        "Bārāʾ links David's plea straight back to Genesis 1:1 and forward to Ezekiel 36:26 and 2 Corinthians 5:17—only God can create a brand-new heart.",
      kind: "connection",
      connectionRef: "2 Corinthians 5:17",
    },
  },

  "int-1ch-29-generosity": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 971 BC",
    chronologicalCue: "David's final public assembly handing leadership to Solomon",
    contextHighlights: [
      {
        match: "gold of Ophir",
        label: "Purest Ancient Gold",
        kind: "geography",
        detail:
          "Ophir (likely along the Red Sea or Indian Ocean trade routes) was famed across the ancient Near East for top-grade gold.",
      },
      {
        match: "darics",
        label: "Later Persian Coinage",
        kind: "archaeology",
        detail:
          "Writing centuries after David, the Chronicler translated the gold weight into darics so post-exilic readers could grasp its scale.",
      },
      {
        match: "foreigners and strangers",
        label: "Earthly Pilgrimage Lens",
        kind: "word",
        detail:
          "Echoing Psalm 39:12, David admits kings own nothing permanently—every steward simply holds God's gifts for a brief shadow.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which beloved New Testament teaching on cheerful stewardship directly echoes David's closing prayer in 1 Chronicles 29:11–14?",
      options: [
        "Selling the temple vessels to fund a revolt against Rome",
        "The Lord's Prayer doxology and Paul's call to glad, unforced generosity (2 Cor 9:7)",
        "Ananias and Sapphira withholding part of their pledge in Acts 5",
        "The parable of the servant burying his talent in Matthew 25",
      ],
      correctIndex: 1,
      explanation:
        "'Yours is the kingdom, power, and glory' resonates in the church's Lord's Prayer, and joyful, willing giving mirrors 2 Corinthians 9:7.",
      kind: "connection",
      connectionRef: "2 Corinthians 9:7",
    },
  },

  "int-psalm-1": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "Compiled c. 500 BC",
    chronologicalCue: "Opening gateway placed before all 150 Psalms",
    isPoetry: true,
    stanzas: [
      {
        label: "The Rooted Righteous",
        bookCode: "PSA",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "The Blowing Chaff",
        bookCode: "PSA",
        chapter: 1,
        startVerse: 4,
        endVerse: 6,
      },
    ],
    contextHighlights: [
      {
        match: "meditates",
        label: "Hāgāh ('Murmurs Quietly')",
        kind: "word",
        detail:
          "Hebrew meditation wasn't silent emptying—it meant reading Scripture aloud softly, savoring and chewing its words all day.",
      },
      {
        match: "streams of water",
        label: "Irrigation Canals",
        kind: "geography",
        detail:
          "In arid Israel, plowed garden channels fed water continuously to deliberately transplanted orchard trees.",
      },
      {
        match: "chaff",
        label: "Threshing-Floor Husks",
        kind: "culture",
        detail:
          "Farmers tossed harvested wheat into evening breezes on hilltop floors; light worthless husks blew away instantly.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which prophetic passage shares Psalm 1's almost identical portrait of a tree planted by water thriving through drought?",
      options: [
        "Daniel 4's great tree chopped down for Nebuchadnezzar's pride",
        "Jonah's gourd vine wilting overnight beside Nineveh",
        "Jeremiah 17:7–8 contrasting trust in the LORD with a desert bush",
        "Isaiah 5's vineyard producing sour wild grapes",
      ],
      correctIndex: 2,
      explanation:
        "Jeremiah 17:7–8 paints the exact same rooted tree beside a stream whose leaves stay green even in scorching heat—a timeless picture of trusting God.",
      kind: "connection",
      connectionRef: "Jeremiah 17:7–8",
    },
  },

  "int-psalm-19": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1000 BC",
    chronologicalCue: "David unites creation's song with Sinai's Torah",
    isPoetry: true,
    stanzas: [
      {
        label: "Creation's Silent Voice",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "The Perfect Torah",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "A Heart Made Pleasing",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 12,
        endVerse: 14,
      },
    ],
    contextHighlights: [
      {
        match: "tent for the sun",
        label: "Sun Demoted to Creature",
        kind: "culture",
        detail:
          "While neighboring empires worshiped the sun god Shamash, David portrays the sun simply as a created runner obeying God.",
      },
      {
        match: "honey from the comb",
        label: "Richest Ancient Sweetener",
        kind: "culture",
        detail:
          "Without refined sugar, fresh dripping wild honeycomb was Israel's purest luxury—outmatched by God's living Word.",
      },
      {
        match: "my Redeemer",
        label: "Gōʾēl (Kinsman-Redeemer)",
        kind: "word",
        detail:
          "The very covenant term from Ruth—Yahweh is not merely Lawgiver, but the loving Rescuer who pays our debt.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul explicitly quote Psalm 19:4 ('their voice has gone out into all the earth') in Romans 10:18?",
      options: [
        "To prove only scholars in Jerusalem can hear about God",
        "To show astronomy can replace the preaching of Christ",
        "To argue that creation stopped testifying after Sinai",
        "To show the Gospel message now echoes worldwide just as universally as the sky's witness",
      ],
      correctIndex: 3,
      explanation:
        "In Romans 1:20 and 10:18, Paul applies Psalm 19's universal witness first to creation and then to the global spread of the Gospel of Christ.",
      kind: "connection",
      connectionRef: "Romans 10:18",
    },
  },

  "int-psa-27-light": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1000 BC",
    chronologicalCue: "Sung by David amidst hostile encampments and plots",
    isPoetry: true,
    stanzas: [
      {
        label: "Fearless Confidence",
        bookCode: "PSA",
        chapter: 27,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "One Thing Desired",
        bookCode: "PSA",
        chapter: 27,
        startVerse: 4,
        endVerse: 6,
      },
      {
        label: "Seeking God's Face",
        bookCode: "PSA",
        chapter: 27,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Wait With Courage",
        bookCode: "PSA",
        chapter: 27,
        startVerse: 13,
        endVerse: 14,
      },
    ],
    contextHighlights: [
      {
        match: "my light",
        label: "Triple Fear-Slayer",
        kind: "word",
        detail:
          "Light, salvation, and stronghold answer the ancient world's deepest anxieties: darkness, defeat, and sudden siege.",
      },
      {
        match: "One thing",
        label: "Undivided Heart",
        kind: "word",
        detail:
          "Amid military encirclement, David narrows his entire wish list down to nearness—beholding the LORD's beauty.",
      },
      {
        match: "Wait patiently",
        label: "Qāwāh ('Braided Rope')",
        kind: "word",
        detail:
          "Hebrew qāwāh pictures twisting fragile strands tightly into strong cord—active, expectant trust rather than passive stalling.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Psalm 27 opens with 'The LORD is my light' and celebrates 'One thing I have asked.' Where do both themes meet powerfully in the Gospels?",
      options: [
        "Jesus calling Himself the Light of the world (John 8:12) and praising Mary's 'one thing needed' (Luke 10:42)",
        "The disciples debating who is greatest on the road to Capernaum",
        "Pilate asking 'What is truth?' in the praetorium",
        "The rich young ruler walking away sad over his possessions",
      ],
      correctIndex: 0,
      explanation:
        "Jesus incarnates the 'light and salvation' of Psalm 27:1 and gently invites hurried Martha back to the 'one thing' of sitting in His presence.",
      kind: "connection",
      connectionRef: "Luke 10:42",
    },
  },

  "int-psa-34-taste-see": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1012 BC",
    chronologicalCue: "Written after David fled Philistine Gath to Adullam",
    isPoetry: true,
    stanzas: [
      {
        label: "Call to Praise",
        bookCode: "PSA",
        chapter: 34,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Deliverance From Fear",
        bookCode: "PSA",
        chapter: 34,
        startVerse: 4,
        endVerse: 7,
      },
      {
        label: "Taste and See",
        bookCode: "PSA",
        chapter: 34,
        startVerse: 8,
        endVerse: 10,
      },
      {
        label: "Wisdom for Good Days",
        bookCode: "PSA",
        chapter: 34,
        startVerse: 11,
        endVerse: 14,
      },
      {
        label: "Near the Brokenhearted",
        bookCode: "PSA",
        chapter: 34,
        startVerse: 15,
        endVerse: 22,
      },
    ],
    contextHighlights: [
      {
        match: "angel of the LORD",
        label: "Protective Encampment",
        kind: "culture",
        detail:
          "Just as an army pitched rings of tents around a royal camp, God's messenger surrounds vulnerable believers day and night.",
      },
      {
        match: "Taste and see",
        label: "Ṭāʿam (Firsthand Experience)",
        kind: "word",
        detail:
          "Hebrew invites you to sample God's goodness directly—not merely discuss recipes or second-hand rumors.",
      },
      {
        match: "not one of them will be broken",
        label: "Righteous Sufferer Promise",
        kind: "word",
        detail:
          "Echoing the unbroken Passover lamb (Exod 12:46), this verse becomes a direct signpost at Calvary.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which two New Testament passages directly quote Psalm 34—one on Jesus' crucifixion and one on believers' daily speech?",
      options: [
        "Acts 17 (Mars Hill) and Revelation 20 (Millennium)",
        "John 19:36 (unbroken bones) and 1 Peter 2:3 / 3:10–12 (tasting the Lord & seeking peace)",
        "Matthew 2 (Magi) and Philemon 1 (Onesimus)",
        "Hebrews 7 (Melchizedek) and Jude 1:14 (Enoch)",
      ],
      correctIndex: 1,
      explanation:
        "John sees verse 20 fulfilled when soldiers do not break Jesus' legs on the cross, while Peter builds his pastoral encouragement on verses 8 and 12–16.",
      kind: "connection",
      connectionRef: "John 19:36",
    },
  },

  "int-psa-42-deer": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950–600 BC",
    chronologicalCue: "Lamented from exile near Mount Hermon's northern peaks",
    isPoetry: true,
    stanzas: [
      {
        label: "Thirsting for God",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "First Refrain of Hope",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 5,
        endVerse: 5,
      },
      {
        label: "Roaring Deep & Night Song",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "Second Refrain of Hope",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 11,
        endVerse: 11,
      },
    ],
    contextHighlights: [
      {
        match: "peaks of Hermon",
        label: "Far Northern Headwaters",
        kind: "geography",
        detail:
          "Snow-capped Mount Hermon rises over 9,200 feet far north of Jerusalem—emphasizing painful distance from the Temple.",
      },
      {
        match: "waterfalls",
        label: "Crashing Jordan Cascades",
        kind: "geography",
        detail:
          "The roaring rapids around Banias/Dan picture grief waves crashing relentlessly over the exiled worship leader.",
      },
      {
        match: "loving devotion",
        label: "Daytime Ḥesed, Nighttime Song",
        kind: "word",
        detail:
          "Even when surrounded by taunts, covenant love (ḥesed) sends steady daylight mercy and midnight melodies.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the psalmist's honest sorrow ('My soul despairs within me') echo forward into Jesus' own night in Gethsemane?",
      options: [
        "Jesus rebuked His disciples for feeling tired during Passover",
        "Jesus told Peter to hide sorrow behind cheerfulness",
        "Jesus prayed in anguish, 'My soul is consumed with sorrow to the point of death,' mirroring lament",
        "Jesus sang Psalm 42 while clearing the money changers",
      ],
      correctIndex: 2,
      explanation:
        "Mark 14:34 echoes the Greek Septuagint phrasing of Psalm 42:5, 11—showing Jesus entered our deepest downcast ache without sin.",
      kind: "connection",
      connectionRef: "Mark 14:34",
    },
  },

  "int-psalm-46": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 701 BC",
    chronologicalCue: "Often tied to Assyria's terrifying siege of Jerusalem",
    isPoetry: true,
    stanzas: [
      {
        label: "Unshaken Refuge",
        bookCode: "PSA",
        chapter: 46,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "The City & Its River",
        bookCode: "PSA",
        chapter: 46,
        startVerse: 4,
        endVerse: 7,
      },
      {
        label: "Drop Weapons & Be Still",
        bookCode: "PSA",
        chapter: 46,
        startVerse: 8,
        endVerse: 11,
      },
    ],
    contextHighlights: [
      {
        match: "There is a river",
        label: "Quiet Gihon vs. Empires",
        kind: "geography",
        detail:
          "Jerusalem had no Nile or Euphrates—only the modest Gihon Spring flowing quietly through Hezekiah's rock-cut tunnel.",
      },
      {
        match: "Selah",
        label: "Musical Pause Mark",
        kind: "culture",
        detail:
          "Appearing three times here, Selah likely signaled choir or harpists to pause, lift volume, and let the truth sink in.",
      },
      {
        match: "Be still",
        label: "Harpû ('Drop Your Hands')",
        kind: "word",
        detail:
          "Addressed to raging empires and frantic hearts alike: lay down weapons and strive no more against the true King.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Where does Psalm 46's startling picture of 'a river whose streams delight the city of God' reach its grand finale in Scripture?",
      options: [
        "The floodwaters receding from Mount Ararat in Genesis 8",
        "Naaman dipping seven times in the Jordan River in 2 Kings 5",
        "The drying of the Euphrates River for eastern kings in Revelation 16",
        "The river of the water of life flowing through New Jerusalem in Revelation 22:1",
      ],
      correctIndex: 3,
      explanation:
        "From Eden's river (Gen 2) through Ezekiel's temple stream (Ezek 47) to Revelation 22:1, God's lifegiving presence gladdens His eternal city.",
      kind: "connection",
      connectionRef: "Revelation 22:1",
    },
  },

  "int-psa-63-wilderness": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1012 / 978 BC",
    chronologicalCue: "Written while hiding in parched Judean badlands",
    isPoetry: true,
    stanzas: [
      {
        label: "Desert Thirst & Glory",
        bookCode: "PSA",
        chapter: 63,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Feasting in the Night",
        bookCode: "PSA",
        chapter: 63,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "The King's Vindication",
        bookCode: "PSA",
        chapter: 63,
        startVerse: 9,
        endVerse: 11,
      },
    ],
    contextHighlights: [
      {
        match: "dry and weary land",
        label: "Judean Desert Climate",
        kind: "geography",
        detail:
          "East of Jerusalem lies cracked chalk wilderness receiving less than four inches of rain a year—a stark metaphor for thirsting souls.",
      },
      {
        match: "watches of the night",
        label: "Three Ancient Night Watches",
        kind: "measure",
        detail:
          "Old Testament Israel divided the dark hours into three roughly four-hour guard shifts—David turned insomnia into worship.",
      },
      {
        match: "shadow of Your wings",
        label: "Kānāp Refuge Image",
        kind: "word",
        detail:
          "In scorching desert heat, mother-bird wings cast both cool shade and fierce protection—a motif echoed across the Psalter.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus answer the soul-thirst David cried out in the Judean wilderness ('My soul thirsts for You')?",
      options: [
        "By promising living water welling up to eternal life so thirsting souls are satisfied forever",
        "By commanding followers to relocate to the Judean desert permanently",
        "By declaring fasting replaces all need for prayer at night",
        "By limiting access to God's presence to the Jerusalem sanctuary",
      ],
      correctIndex: 0,
      explanation:
        "In John 4:14 and 7:37, Jesus stands forth as the living water quenching the exact desert ache David sang about.",
      kind: "connection",
      connectionRef: "John 7:37",
    },
  },

  "int-psa-84-sparrow": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950–600 BC",
    chronologicalCue: "Sung by pilgrim families climbing toward Zion's feasts",
    isPoetry: true,
    stanzas: [
      {
        label: "Longing for the Courts",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Springs in the Valley",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 5,
        endVerse: 7,
      },
      {
        label: "Sun, Shield & Doorstep",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 8,
        endVerse: 12,
      },
    ],
    contextHighlights: [
      {
        match: "Valley of Baca",
        label: "Valley of Weeping/Balsam",
        kind: "geography",
        detail:
          "Probably an arid ravine along the Jerusalem approach; faith transforms sorrowful stretches into blessing pools.",
      },
      {
        match: "doorkeeper",
        label: "Humblest Threshold Role",
        kind: "culture",
        detail:
          "The Korahites actually guarded temple gates (1 Chr 9:19)—treasuring a doorstep near God over luxury far from Him.",
      },
      {
        match: "sun and a shield",
        label: "Light + Defense Pair",
        kind: "word",
        detail:
          "A sun gives warmth, life, and clear sight; a shield blocks arrows—together assuring God withholds nothing truly good.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus tenderly reclaim the tiny 'sparrow' of Psalm 84:3 in His teaching on anxious hearts?",
      options: [
        "He warns that sparrows destroy temple altars during festivals",
        "He reminds disciples that the Father cares for every sparrow—so His children are far more valuable",
        "He teaches that pilgrims must release two doves before traveling",
        "He compares the scribes' robes to nesting swallows",
      ],
      correctIndex: 1,
      explanation:
        "In Matthew 10:29–31, Jesus echoes the same gentle Father-heart: if even tiny sparrows find notice and shelter, how much more do you!",
      kind: "connection",
      connectionRef: "Matthew 10:29–31",
    },
  },

  "int-psa-91-shadow": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "Post-Moses / Davidic Era",
    chronologicalCue: "Paired right after Moses' Psalm 90 in Book IV",
    isPoetry: true,
    stanzas: [
      {
        label: "Under His Wings",
        bookCode: "PSA",
        chapter: 91,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Safe Day & Night",
        bookCode: "PSA",
        chapter: 91,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "Angels & Victory",
        bookCode: "PSA",
        chapter: 91,
        startVerse: 11,
        endVerse: 13,
      },
      {
        label: "God's Own Promise",
        bookCode: "PSA",
        chapter: 91,
        startVerse: 14,
        endVerse: 16,
      },
    ],
    contextHighlights: [
      {
        match: "Most High",
        label: "Four Stacked Divine Names",
        kind: "word",
        detail:
          "Verses 1–2 pile up ʿElyôn (Most High), Šadday (Almighty), YHWH (LORD), and ʾĔlōhîm (my God) to surround anxious hearts.",
      },
      {
        match: "shield and rampart",
        label: "Surrounding Siege Armor",
        kind: "archaeology",
        detail:
          "A large body shield plus defensive wall rampart depict God's faithfulness wrapping believers on every flank.",
      },
      {
        match: "trample the young lion and serpent",
        label: "Omitted in Temptation",
        kind: "culture",
        detail:
          "In Matthew 4:6, Satan quoted verses 11–12 while skipping verse 13—which announces his own coming defeat!",
      },
    ],
    connectionQuestion: {
      prompt:
        "How did Jesus answer when Satan selectively quoted Psalm 91:11–12 in the wilderness temptation?",
      options: [
        "By saying Psalm 91 did not belong in the Hebrew Scriptures",
        "By leaping off the pinnacle to prove angels obey Him",
        "By quoting Deuteronomy 6:16—refusing to twist God's promise into reckless testing",
        "By promising that His followers would never suffer danger or grief",
      ],
      correctIndex: 2,
      explanation:
        "In Matthew 4:6–7, Jesus models healthy hermeneutics: Scripture interprets Scripture, guarding humble trust against arrogant presumption.",
      kind: "connection",
      connectionRef: "Matthew 4:6–7",
    },
  },

  "int-psalm-103": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1000 BC",
    chronologicalCue: "David turns Sinai's grace creed into joyful worship",
    isPoetry: true,
    stanzas: [
      {
        label: "Bless the LORD, O My Soul",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "East From West Mercy",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 6,
        endVerse: 14,
      },
      {
        label: "Fleeting Grass, Eternal Love",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 15,
        endVerse: 18,
      },
      {
        label: "Cosmic Chorus of Praise",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 19,
        endVerse: 22,
      },
    ],
    contextHighlights: [
      {
        match: "east is from the west",
        label: "Infinite Separation",
        kind: "geography",
        detail:
          "Unlike north and south (which meet at the poles), east and west never meet—picturing total, irreversible forgiveness.",
      },
      {
        match: "compassionate and gracious",
        label: "Exodus 34 Character Creed",
        kind: "word",
        detail:
          "Verse 8 quotes the Old Testament's most-repeated self-portrait of God spoken originally to Moses on Sinai.",
      },
      {
        match: "we are dust",
        label: "Genesis 2 Frailty Echo",
        kind: "word",
        detail:
          "God remembers how He formed us from dust—His fatherly pity (rāḥam) responds gently to weakness, never mocking it.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which foundational Old Testament revelation on Mount Sinai does David weave into the heart of Psalm 103:8?",
      options: [
        "The plague of frogs sent upon Egypt in Exodus 8",
        "The boundary lines assigned to the tribes in Joshua 14",
        "Solomon's prayer for wisdom in 1 Kings 3",
        "God's self-declaration of mercy and steadfast love to Moses in Exodus 34:6–7",
      ],
      correctIndex: 3,
      explanation:
        "After the golden calf disaster, Yahweh revealed Himself to Moses as compassionate, gracious, and slow to anger—a creed echoed across Psalms, Jonah, and John 1:14.",
      kind: "connection",
      connectionRef: "Exodus 34:6–7",
    },
  },

  "int-psa-119-lamp": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 500–450 BC",
    chronologicalCue: "Mem & Nun stanzas inside Scripture's 176-verse acrostic",
    isPoetry: true,
    stanzas: [
      {
        label: "Mem: Sweeter Than Honey",
        bookCode: "PSA",
        chapter: 119,
        startVerse: 97,
        endVerse: 104,
      },
      {
        label: "Nun: A Lamp to My Feet",
        bookCode: "PSA",
        chapter: 119,
        startVerse: 105,
        endVerse: 112,
      },
    ],
    contextHighlights: [
      {
        match: "lamp to my feet",
        label: "Palm-Sized Clay Oil Lamp",
        kind: "archaeology",
        detail:
          "Pinched terracotta lamps held olive oil and lit only one or two rocky steps ahead—inviting daily trust rather than distant control.",
      },
      {
        match: "testimonies",
        label: "Eight Torah Synonyms",
        kind: "word",
        detail:
          "Psalm 119 rotates law, word, testimonies, precepts, statutes, and judgments so every stanza celebrates God's instruction afresh.",
      },
      {
        match: "freewill offerings",
        label: "Praise as Sacrifice",
        kind: "culture",
        detail:
          "Like a voluntary temple gift, the psalmist brings honest, thankful words straight from the heart to God's altar.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the Apostle John widen Psalm 119:105's image of God's written word as a 'lamp' and 'light'?",
      options: [
        "He reveals the living Word (Logos) made flesh—Jesus, the true Light shining in the darkness",
        "He says clay lamps were banned inside early house churches",
        "He replaces Psalm 119 with silent meditation on nature alone",
        "He teaches that Old Testament Scripture holds no enduring light",
      ],
      correctIndex: 0,
      explanation:
        "In John 1:1–5 and 1:14, the written Word's lamp shines brightly in the incarnate Word, Jesus Christ, illuminating every step of faith.",
      kind: "connection",
      connectionRef: "John 1:4–5",
    },
  },

  "int-psalm-121": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "Various Pilgrim Festivals",
    chronologicalCue: "Sung climbing uphill from Jericho to Jerusalem's feasts",
    isPoetry: true,
    stanzas: [
      {
        label: "Help From the Maker",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "The Sleepless Keeper",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 3,
        endVerse: 4,
      },
      {
        label: "Shade by Day & Night",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 5,
        endVerse: 6,
      },
      {
        label: "Guarded Forevermore",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 7,
        endVerse: 8,
      },
    ],
    contextHighlights: [
      {
        match: "to the hills",
        label: "3,400-Foot Judean Ascent",
        kind: "geography",
        detail:
          "Climbing from Jericho (~840 ft below sea level) to Jerusalem (~2,550 ft above) meant steep ravines, bandits, and pagan hilltop shrines.",
      },
      {
        match: "neither slumber nor sleep",
        label: "Contrast With Baal",
        kind: "culture",
        detail:
          "Elijah mocked Baal as maybe sleeping (1 Kgs 18:27), while Israel's Protector stays tirelessly awake on every watch.",
      },
      {
        match: "your keeper",
        label: "Šāmar Repeated 6 Times",
        kind: "word",
        detail:
          "Translated Protector, keeper, guard, preserve, and watch over—six echoes wrap nervous travelers in total security.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Psalm 121's promise that God guards His people's 'soul' and 'coming and going' echo into the New Testament?",
      options: [
        "By promising pilgrims sunny weather every Passover week",
        "In Jesus the Good Shepherd keeping His sheep so none can snatch them from His hand (John 10:28)",
        "By restricting God's watchful care to the Jerusalem city walls",
        "By ending all need for believers to watch and pray",
      ],
      correctIndex: 1,
      explanation:
        "Both John 10:28 and Jude 24 echo Psalm 121's keeper who keeps our feet from stumbling and holds us secure forevermore.",
      kind: "connection",
      connectionRef: "John 10:28",
    },
  },

  "int-psa-139-knitted": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 1000 BC",
    chronologicalCue: "David turns every divine attribute into intimate wonder",
    isPoetry: true,
    stanzas: [
      {
        label: "Omniscience",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Omnipresence",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Creator",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 13,
        endVerse: 18,
      },
      {
        label: "Holiness",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 19,
        endVerse: 24,
      },
    ],
    contextHighlights: [
      {
        match: "woven together",
        label: "Rāqam (Master Embroidery)",
        kind: "word",
        detail:
          "The exact Hebrew artisan verb used for embroidering the Tabernacle's colorful curtains (Exod 26:36)—every life is sanctuary craft!",
      },
      {
        match: "hem me in",
        label: "Protective Siege Turned Hug",
        kind: "word",
        detail:
          "Normally a word for surrounding a city, David transforms it into God gently cradling His child from front and back.",
      },
      {
        match: "farthest sea",
        label: "West Horizon (Mediterranean)",
        kind: "geography",
        detail:
          "Paired with 'wings of the dawn' in the east, these poetic poles span the entire known world—nowhere escapes God's Spirit.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul's letter to the Ephesians mirror Psalm 139's celebration of being hand-woven and known before day one?",
      options: [
        "By arguing that human worth depends on earthly status or lineage",
        "By claiming God loses track of believers in dark seasons",
        "By declaring we are God's 'handiwork' (poiēma) created in Christ Jesus for good works prepared beforehand",
        "By teaching that the Tabernacle curtains were woven by angels alone",
      ],
      correctIndex: 2,
      explanation:
        "Ephesians 2:10 uses poiēma—God's crafted masterpiece—carrying forward Psalm 139's wonder of being purposefully designed and known by Him.",
      kind: "connection",
      connectionRef: "Ephesians 2:10",
    },
  },

  "int-pro-3-trust": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950 BC",
    chronologicalCue: "Father-to-son wisdom framed during Solomon's reign",
    isPoetry: true,
    stanzas: [
      {
        label: "Covenant Loyalty",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Wholehearted Trust",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "A Father's Discipline",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 11,
        endVerse: 12,
      },
      {
        label: "Wisdom: Tree of Life",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 13,
        endVerse: 18,
      },
    ],
    contextHighlights: [
      {
        match: "Trust in the LORD",
        label: "Bāṭaḥ ('Lean Full Weight')",
        kind: "word",
        detail:
          "More than nodding politely, bāṭaḥ pictures resting your entire weight firmly on solid ground instead of your own limited view.",
      },
      {
        match: "firstfruits",
        label: "Torah Harvest Trust",
        kind: "culture",
        detail:
          "Offering the first bundle of grain (Deut 26:2) before counting the rest trained Israelite families to put God first.",
      },
      {
        match: "tree of life",
        label: "Eden Restored",
        kind: "word",
        detail:
          "Wisdom reconnects everyday choices straight back to the flourishing life of Genesis 2's garden.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament letter quotes Proverbs 3:11–12 directly to comfort believers enduring hard seasons?",
      options: [
        "Galatians, contrasting grace with circumcision",
        "1 John, warning against antichrists",
        "Philemon, appealing for a returning servant",
        "Hebrews 12:5–6, reminding us that loving fatherly discipline shapes us for holiness",
      ],
      correctIndex: 3,
      explanation:
        "Hebrews 12:5–6 quotes Proverbs 3:11–12 verbatim so suffering believers hear God's correction not as rejection, but as a loving Father's training.",
      kind: "connection",
      connectionRef: "Hebrews 12:5–6",
    },
  },

  "int-proverbs-8": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950 BC",
    chronologicalCue: "Wisdom cries across bustling city gates and creation's dawn",
    isPoetry: true,
    stanzas: [
      {
        label: "Call at the City Gate",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 1,
        endVerse: 11,
      },
      {
        label: "Wisdom & Just Rule",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 12,
        endVerse: 21,
      },
      {
        label: "Craftsman at Creation",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 22,
        endVerse: 31,
      },
      {
        label: "Invitation to Life",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 32,
        endVerse: 36,
      },
    ],
    contextHighlights: [
      {
        match: "gates to the city",
        label: "Ancient Civic Square",
        kind: "archaeology",
        detail:
          "Excavated multi-chambered gates at Megiddo, Hazor, and Tel Dan served as courthouse, marketplace, and town forum—not hidden towers.",
      },
      {
        match: "circle on the face of the deep",
        label: "Horizon Dome Craftsmanship",
        kind: "word",
        detail:
          "Hebrew portrays God etching the horizon like a master architect drawing a compass arc over the primordial waters.",
      },
      {
        match: "skilled craftsman",
        label: "ʾĀmôn ('Master Artisan')",
        kind: "word",
        detail:
          "Wisdom delights joyfully beside the Creator, showing the universe was built with artistry and affection—not cold chance.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How do John 1 and Colossians 1 build on Proverbs 8's portrait of Wisdom present with God before creation?",
      options: [
        "They reveal Jesus as the eternal Word and Wisdom through whom all things were created and hold together",
        "They treat Lady Wisdom as a rival deity beside Yahweh",
        "They state that creation happened only after human kings arose",
        "They teach that wisdom should be hidden away from public marketplaces",
      ],
      correctIndex: 0,
      explanation:
        "John 1:1–3, 1 Corinthians 1:24, and Colossians 1:15–17 identify Christ as the personal embodiment of God's creative Wisdom.",
      kind: "connection",
      connectionRef: "Colossians 1:15–17",
    },
  },

  "int-proverbs-15-18": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950 BC",
    chronologicalCue: "Solomon's crisp royal-court couplets on words and ears",
    isPoetry: true,
    stanzas: [
      {
        label: "Gentle Answers & Soothing Tongues",
        bookCode: "PRO",
        chapter: 15,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Wisdom & Upright Prayer",
        bookCode: "PRO",
        chapter: 15,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Listening Before Answering",
        bookCode: "PRO",
        chapter: 18,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Life & Death in the Tongue",
        bookCode: "PRO",
        chapter: 18,
        startVerse: 18,
        endVerse: 21,
      },
    ],
    pairedMeta: {
      leftLabel: "Proverbs 15 · Gentle Speech",
      rightLabel: "Proverbs 18 · Listening & Power",
      connectionNote:
        "Proverbs 15 spotlights how soft answers cool conflict and please God; Proverbs 18 adds the discipline of listening first because words carry life-or-death weight.",
    },
    contextHighlights: [
      {
        match: "gentle answer",
        label: "Rak ('Soft / Tender')",
        kind: "word",
        detail:
          "Paired in antithetic parallelism with 'harsh word,' tender speech acts like cool water poured onto boiling wrath.",
      },
      {
        match: "Casting the lot",
        label: "Impartial Ancient Verdict",
        kind: "culture",
        detail:
          "In deadlocked disputes without video or records, Israel used lots (Prov 16:33) to break stalemates fairly before God.",
      },
      {
        match: "fortified city",
        label: "Iron Age Citadel Walls",
        kind: "archaeology",
        detail:
          "Rebuilding trust with a wounded friend is harder than breaching thick stone gate-bars—handle words with care!",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament wisdom passage echoes Proverbs 15:1 and 18:13 by urging believers to be 'quick to listen, slow to speak, and slow to anger'?",
      options: [
        "1 Corinthians 15 on the bodily resurrection",
        "James 1:19 (and James 3 on taming the fiery tongue)",
        "Romans 9 on Israel's covenant promises",
        "Acts 2 on the tongues of fire at Pentecost",
      ],
      correctIndex: 1,
      explanation:
        "Often called the 'Proverbs of the New Testament,' James weaves listening patiently and taming our life-or-death tongues directly into Christian maturity.",
      kind: "connection",
      connectionRef: "James 1:19",
    },
  },

  "int-proverbs-31": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950–700 BC",
    chronologicalCue: "Closing acrostic hymn sealing the book of Proverbs",
    isPoetry: true,
    stanzas: [
      {
        label: "Priceless Trust & Enterprise",
        bookCode: "PRO",
        chapter: 31,
        startVerse: 10,
        endVerse: 19,
      },
      {
        label: "Mercy & Strength",
        bookCode: "PRO",
        chapter: 31,
        startVerse: 20,
        endVerse: 27,
      },
      {
        label: "Praise at the Gates",
        bookCode: "PRO",
        chapter: 31,
        startVerse: 28,
        endVerse: 31,
      },
    ],
    contextHighlights: [
      {
        match: "wife of noble character",
        label: "ʾĒšeṯ Ḥayil ('Woman of Valor')",
        kind: "word",
        detail:
          "Ḥayil is the warrior word used for mighty heroes—celebrating courageous strength, wisdom, and generosity from A to Z.",
      },
      {
        match: "distaff",
        label: "Household Textile Craft",
        kind: "archaeology",
        detail:
          "Archaeologists find limestone spindle whorls inside nearly every Iron Age Israelite home; wool and linen drove family commerce.",
      },
      {
        match: "fine linen and purple",
        label: "Tyrian Royal-Grade Dye",
        kind: "culture",
        detail:
          "Purple cloth dyed from murex sea snails was an expensive status textile—paired here with open hands toward the poor.",
      },
    ],
    connectionQuestion: {
      prompt:
        "In the traditional Hebrew Bible order, which book sits immediately after Proverbs 31 to embody the 'woman of valor' in real life?",
      options: [
        "Esther, risking her life in the Persian palace",
        "Song of Songs, celebrating covenant love in spring",
        "Ruth—the only other person explicitly called ʾēšeṯ ḥayil (Ruth 3:11)",
        "Nehemiah, rebuilding the broken gates of Jerusalem",
      ],
      correctIndex: 2,
      explanation:
        "In the Hebrew canon, Ruth follows right after Proverbs—putting flesh and blood on 'Who can find a woman of noble character?' with Boaz's exact praise in Ruth 3:11.",
      kind: "connection",
      connectionRef: "Ruth 3:11",
    },
  },

  "int-ecclesiastes-3": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 935 BC",
    chronologicalCue: "Qoheleth reflects on fleeting seasons under the sun",
    isPoetry: true,
    stanzas: [
      {
        label: "Fourteen Pairs of Seasons",
        bookCode: "ECC",
        chapter: 3,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Eternity in Our Hearts",
        bookCode: "ECC",
        chapter: 3,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "God's Enduring Gift",
        bookCode: "ECC",
        chapter: 3,
        startVerse: 12,
        endVerse: 15,
      },
    ],
    contextHighlights: [
      {
        match: "cast away stones",
        label: "Clearing or Blocking Fields",
        kind: "culture",
        detail:
          "Ancient farmers gathered stones to build terrace walls or scattered rocks to sabotage enemy farmland in wartime.",
      },
      {
        match: "time to tear",
        label: "Mourning Garment Custom",
        kind: "culture",
        detail:
          "Israelites tore outer tunics in sudden grief (like Jacob or Job), then mended them when sorrow's season gave way.",
      },
      {
        match: "set eternity",
        label: "ʿŌlām in the Heart",
        kind: "word",
        detail:
          "God wired human beings with a built-in sense of 'forever'—explaining why temporary achievements never fully satisfy us.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Paul resolve Ecclesiastes 3's ache of fleeting earthly seasons and 'eternity in our hearts'?",
      options: [
        "By promising earthly wealth removes the desire for forever",
        "By encouraging believers to avoid eating, drinking, or working",
        "By declaring God's creation is permanently meaningless",
        "By pointing to Christ's resurrection—making our labor meaningful in the Lord (1 Cor 15:58)",
      ],
      correctIndex: 3,
      explanation:
        "Romans 8:20–21 and 1 Corinthians 15:58 show Christ redeeming the futility Qoheleth felt—so eternity in Christ fulfills every season.",
      kind: "connection",
      connectionRef: "1 Corinthians 15:58",
    },
  },

  "int-sng-8-love-seal": {
    eraShort: "Era 5: United Kingdom & Wisdom",
    dateShort: "c. 950 BC",
    chronologicalCue: "Climactic final pledge inside Solomon's Wisdom love song",
    isPoetry: true,
    stanzas: [
      {
        label: "A Blazing Covenant Seal",
        bookCode: "SNG",
        chapter: 8,
        startVerse: 6,
        endVerse: 6,
      },
      {
        label: "Unquenchable & Priceless",
        bookCode: "SNG",
        chapter: 8,
        startVerse: 7,
        endVerse: 7,
      },
    ],
    contextHighlights: [
      {
        match: "seal over your heart",
        label: "Cylinder & Signet Seal",
        kind: "archaeology",
        detail:
          "Carved stone seals worn on a cord over the chest or on the arm stamped unique ownership and binding covenant promises.",
      },
      {
        match: "fiercest blaze of all",
        label: "Šalhebetyāh ('Flame of Yah')",
        kind: "word",
        detail:
          "Literally 'a blazing flame of the LORD'—the sole whisper of God's covenant name hidden inside Song of Songs!",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the New Testament echo Song of Songs' portrait of fierce, unbuyable, covenant-sealed love?",
      options: [
        "In Christ's unquenchable love for His Bride, the Church (Eph 5:25), and Romans 8:38–39",
        "In the price paid for Judas' betrayal in Matthew 26",
        "In Ananias keeping back part of his land sale in Acts 5",
        "In Pilate sealing Jesus' tomb with a Roman guard",
      ],
      correctIndex: 0,
      explanation:
        "Song 8:6–7 celebrates God's gift of marriage while pointing beyond it to the unbuyable, unbreakable love of Christ—nothing can quench or separate us from it.",
      kind: "connection",
      connectionRef: "Romans 8:38–39",
    },
  },

  "int-solomon-wisdom": {
    eraShort: "Era 6: Kings & Pre-Exilic Prophets",
    dateShort: "c. 970 BC",
    chronologicalCue: "Young Solomon begins his unified reign at Gibeon",
    contextHighlights: [
      {
        match: "Gibeon",
        label: "Tabernacle High Place",
        kind: "geography",
        detail:
          "Before Jerusalem's Temple stood, the ancient Tabernacle altar still operated on Gibeon's hilltop just northwest of Jerusalem.",
      },
      {
        match: "understanding heart",
        label: "Lēḇ Šōmēaʿ ('Listening Heart')",
        kind: "word",
        detail:
          "Hebrew literally asks for a 'hearing heart'—true biblical wisdom starts with humble, attentive ears toward God and people.",
      },
      {
        match: "how to go out or come in",
        label: "Royal Leadership Idiom",
        kind: "culture",
        detail:
          "An ancient Hebrew idiom describing daily public leadership and military command; young Solomon openly admits his limits.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament promise offers Solomon's exact gift of humble wisdom to every believer who asks God?",
      options: [
        "Revelation 18 warning merchants about fallen Babylon's luxury",
        "James 1:5 promising God gives wisdom generously without finding fault to all who ask",
        "Matthew 12:42 saying Solomon was greater than the Messiah",
        "Acts 19 burning magical scrolls inside Ephesus",
      ],
      correctIndex: 1,
      explanation:
        "God still delights in answering selfless prayers for wisdom—and in Matthew 12:42, Jesus reveals 'something greater than Solomon is here!'",
      kind: "connection",
      connectionRef: "James 1:5",
    },
  },

  "int-solomon-temple": {
    eraShort: "Era 6: Kings & Pre-Exilic Prophets",
    dateShort: "c. 960 BC",
    chronologicalCue: "Seven years after construction began on Mount Moriah",
    pairedMeta: {
      leftLabel: "1 Kings 8:22–30 · Dwelling Place",
      rightLabel: "1 Kings 8:41–43 · Open to Nations",
      connectionNote:
        "Solomon first confesses no temple can box in the infinite God (vv. 22–30), then shocks the assembly by opening that same house of prayer to distant foreigners (vv. 41–43).",
    },
    contextHighlights: [
      {
        match: "spread out his hands",
        label: "Open-Palm Prayer Posture",
        kind: "culture",
        detail:
          "Standing with palms lifted toward heaven was ancient Israel's standard posture of humble dependence and receptivity.",
      },
      {
        match: "highest heavens",
        label: "Anti-Box Theology",
        kind: "word",
        detail:
          "Unlike pagan neighbors who believed statues trapped gods inside shrines, Solomon insists the cosmos cannot contain Yahweh.",
      },
      {
        match: "foreigner",
        label: "Abrahamic Mission Echo",
        kind: "culture",
        detail:
          "Inviting distant nations to pray fulfills Genesis 12:3—all families of the earth blessed through Israel's witness.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament moments fulfill both halves of Solomon's prayer—God dwelling beyond stone walls and welcoming all nations?",
      options: [
        "Only priests entering behind the thick veil on the Day of Atonement",
        "Rebuilding Herod's walls exclusively for Judean citizens",
        "Jesus calling the Temple a 'house of prayer for all nations' (Mark 11:17) and Stephen echoing v. 27 (Acts 7:48–49)",
        "Peter refusing to visit Cornelius' household in Caesarea",
      ],
      correctIndex: 2,
      explanation:
        "Jesus defends the Court of the Gentiles as a house for all nations, and Acts 7:48–49 / John 2:19 reveal God's ultimate dwelling isn't stone—it's Christ and His people.",
      kind: "connection",
      connectionRef: "Mark 11:17",
    },
  },
};
