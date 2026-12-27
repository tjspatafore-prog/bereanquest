import type { IntermediateStudyGuide } from "./types";

export const INTERMEDIATE_GUIDES_PART_4: Record<string, IntermediateStudyGuide> = {
  "int-mat-6-lilies": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Early Galilean ministry; Sermon on the Mount teaching",
    contextHighlights: [
      {
        match: "lilies of the field",
        label: "Wildflowers of Galilee",
        kind: "geography",
        detail:
          "Likely scarlet anemones (Anemone coronaria) that carpet Galilee's green hills each spring before drying out.",
      },
      {
        match: "thrown into the furnace",
        label: "Clay Oven Fuel",
        kind: "culture",
        detail:
          "Dried grass and wildflowers were gathered as quick-burning kindling inside village clay bread ovens (tabuns).",
      },
      {
        match: "worry",
        label: "Merimnaō (Divided Mind)",
        kind: "word",
        detail:
          "Greek merimnaō pictures a heart pulled apart into pieces, contrasted with single-minded trust in the Father.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Jesus' command not to worry about tomorrow's food echo God's wilderness training in Exodus 16?",
      options: [
        "Israel received fresh manna one day at a time, teaching daily dependence on God rather than hoarding",
        "Israel stored seven years of grain in Egypt's granaries during a global famine",
        "Israel was forbidden to eat anything that grew on the ground during Sinai worship",
        "Israel bought daily bread from Moabite merchants using temple half-shekel taxes",
      ],
      correctIndex: 0,
      explanation:
        "Just as manna spoiled if hoarded overnight (except before Sabbath), Jesus invites disciples to trust the Father for today's needs rather than multiplying tomorrow's anxieties.",
      kind: "connection",
      connectionRef: "Exodus 16:4",
    },
  },
  "int-centurion-faith": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Early Galilean ministry; healing Gentile servant in Capernaum",
    contextHighlights: [
      {
        match: "centurion",
        label: "Roman Officer (~80 Men)",
        kind: "culture",
        detail:
          "A centurion commanded a Roman century of roughly 80–100 soldiers—representing occupying imperial authority in Galilee.",
      },
      {
        match: "Capernaum",
        label: "Lakeside Garrison Town",
        kind: "geography",
        detail:
          "A key basalt fishing village on the northern Sea of Galilee where trade routes and tax stations converged.",
      },
      {
        match: "authority",
        label: "Exousia (Chain of Command)",
        kind: "word",
        detail:
          "Greek exousia denotes rightful delegated power; the officer grasped that sickness obeys Jesus' word like troops obey orders.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament promise does Jesus' vision of many coming 'from the east and the west' (Matt 8:11) directly fulfill?",
      options: [
        "Moses' command that only Levites may enter the inner courtyard of the tabernacle",
        "God's covenant pledge to Abraham that all families of the earth would be blessed through his offspring",
        "Solomon's treaty sending cedar logs from Lebanon to build the temple porch",
        "Daniel's decree requiring every satrap to worship facing Babylon three times daily",
      ],
      correctIndex: 1,
      explanation:
        "A Gentile Roman officer showing extraordinary faith previews Genesis 12:3 and Isaiah 25:6, where people from every nation gather at God's covenant banquet.",
      kind: "connection",
      connectionRef: "Genesis 12:3",
    },
  },
  "int-mat-13-treasure": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Mid-Galilean ministry; Kingdom parables by the sea",
    contextHighlights: [
      {
        match: "treasure hidden in a field",
        label: "Pre-Bank Coin Hoards",
        kind: "archaeology",
        detail:
          "Without modern banks, families buried silver and gold coins in clay jars underground during war or invasion.",
      },
      {
        match: "in his joy",
        label: "Joy-Driven Surrender",
        kind: "word",
        detail:
          "Greek apo tēs charas means 'out of his joy'—surrender flows from delight in a greater prize, not grim loss.",
      },
      {
        match: "fine pearls",
        label: "Top Roman Luxury Gem",
        kind: "culture",
        detail:
          "Harvested from the Red Sea and Persian Gulf, flawless pearls outranked diamonds in Roman value.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which later New Testament letter echoes the exact 'trade everything in joy for Christ' attitude of Matthew 13:44–46?",
      options: [
        "Jude warning against clouds without rain and wandering stars",
        "Philemon asking that Onesimus be welcomed back as a brother",
        "Philippians 3:7–8, where Paul counts all former gains as loss for the surpassing worth of knowing Christ",
        "James 2 explaining that Abraham was justified when offering Isaac on the altar",
      ],
      correctIndex: 2,
      explanation:
        "Like the plowman and pearl merchant, Paul discovered Jesus outvalues every earthly credential, gladly trading lesser treasures for Him.",
      kind: "connection",
      connectionRef: "Philippians 3:7–8",
    },
  },
  "int-mat-14-water-walk": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "After feeding 5,000; pre-dawn crossing on Galilee",
    contextHighlights: [
      {
        match: "fourth watch",
        label: "3:00–6:00 AM",
        kind: "measure",
        detail:
          "Roman night watches ran in three-hour shifts, meaning the disciples had rowed against headwinds nearly all night.",
      },
      {
        match: "It is I",
        label: "Egō Eimi ('I AM')",
        kind: "word",
        detail:
          "Literally 'I AM' in Greek, recalling God's self-disclosure in Exodus 3:14 right as Jesus walks over the storm.",
      },
      {
        match: "buffeted by the waves",
        label: "Galilee Squall Basin",
        kind: "geography",
        detail:
          "Lying ~680 ft below sea level, cool mountain air drops suddenly onto warm lake water, whipping up fierce gales.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament verse uniquely identifies Yahweh as the One who walks upon the sea—making Jesus' approach unmistakable?",
      options: [
        "Joshua 3:15, describing the Jordan River overflowing its banks at harvest",
        "1 Kings 17:1, announcing three years without dew or rain over Israel",
        "Jonah 1:4, describing a ship threatening to break apart near Tarshish",
        "Job 9:8, declaring that God alone stretches out the heavens and treads on the waves of the sea",
      ],
      correctIndex: 3,
      explanation:
        "Only Israel's Creator 'treads on the waves of the sea' (Job 9:8). When Jesus arrives walking on the storm and speaks 'It is I,' the boat erupts in worship.",
      kind: "connection",
      connectionRef: "Job 9:8",
    },
  },
  "int-transfiguration": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "Six days after Peter's confession; preview of glory",
    contextHighlights: [
      {
        match: "transfigured",
        label: "Metamorphoō (Changed Form)",
        kind: "word",
        detail:
          "From Greek metamorphoō—not reflected light from outside, but Jesus' own divine glory shining outward from within.",
      },
      {
        match: "three shelters",
        label: "Booths / Tabernacles (Sukkōt)",
        kind: "culture",
        detail:
          "Peter likely recalled the Feast of Tabernacles, when Israel built leafy huts celebrating God dwelling with His people.",
      },
      {
        match: "bright cloud",
        label: "Glory Cloud Presence",
        kind: "word",
        detail:
          "Recalls the visible Shekinah cloud that overshadowed Mount Sinai and filled the tabernacle and Solomon's temple.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the Father's command 'Listen to Him!' (Matt 17:5) fulfill Moses' prophecy in Deuteronomy 18:15?",
      options: [
        "Moses promised God would raise up a prophet like him and commanded Israel, 'You must listen to him'",
        "Moses promised the Levites would build a permanent stone temple on Mount Hermon",
        "Moses foretold that Elijah would replace the Torah with a brand-new alphabet",
        "Moses instructed Joshua to keep the ark hidden inside a cave until Messiah came",
      ],
      correctIndex: 0,
      explanation:
        "Standing between Moses (the Law) and Elijah (the Prophets), Jesus is revealed as the supreme Prophet of Deuteronomy 18:15 whose voice outranks every predecessor.",
      kind: "connection",
      connectionRef: "Deuteronomy 18:15",
    },
  },
  "int-unforgiving-servant": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "Late Galilean teaching on community forgiveness and mercy",
    contextHighlights: [
      {
        match: "ten thousand talents",
        label: "~200,000 Years' Wages",
        kind: "measure",
        detail:
          "One talent equaled ~6,000 denarii (20 years of labor); 10,000 talents was an astronomically unpayable royal debt.",
      },
      {
        match: "hundred denarii",
        label: "~3–4 Months' Wages",
        kind: "measure",
        detail:
          "One denarius was a day's pay—a painful sum, yet only 1/600,000th of the debt the king had just canceled.",
      },
      {
        match: "seventy-seven times",
        label: "Limitless Forgiveness",
        kind: "word",
        detail:
          "Hyperbolic arithmetic signaling mercy without a tally sheet, reversing ancient spirals of endless revenge.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament boast does Jesus' call to forgive 'seventy-seven times' (Matt 18:22) directly invert?",
      options: [
        "Noah's pledge never to build another cedar boat on dry land",
        "Lamech's boast in Genesis 4:24 that he would avenge himself seventy-sevenfold",
        "Samson's vow to repay the Philistines with thirty linen garments",
        "Gideon's fleece test asking for dry ground and morning dew",
      ],
      correctIndex: 1,
      explanation:
        "In Genesis 4:24, Lamech boasted of 77-fold vengeance. In the Kingdom—echoed in Ephesians 4:32—Jesus reverses that spiral into 77-fold forgiveness grounded in God's mercy.",
      kind: "connection",
      connectionRef: "Genesis 4:24",
    },
  },
  "int-mrk-2-roof": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 27–28",
    chronologicalCue: "Early Capernaum ministry; first open clash with scribes",
    contextHighlights: [
      {
        match: "Capernaum",
        label: "Basalt Courtyard Homes",
        kind: "archaeology",
        detail:
          "Excavated first-century homes in Capernaum featured flat roofs reached by exterior stone stairs around small courtyards.",
      },
      {
        match: "uncovered the roof",
        label: "Dug-Out Mud & Thatch",
        kind: "archaeology",
        detail:
          "Wooden beams covered with reeds, brush, and dried mud plaster could literally be scooped open from above.",
      },
      {
        match: "Son of Man",
        label: "Daniel 7 Royal Title",
        kind: "word",
        detail:
          "Jesus' favorite self-title recalls Daniel 7:13–14, claiming heavenly authority on earth to forgive sins.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament prophet already declared that God forgives sins AND heals bodily brokenness together—just like Mark 2:5–12?",
      options: [
        "Obadiah promising judgment against Edom's high rock fortresses",
        "Haggai rebuking the people for living in paneled houses before finishing the temple",
        "Psalm 103:3, praising the Lord 'who forgives all your iniquities and heals all your diseases'",
        "Esther fasting three days before approaching King Xerxes' inner court",
      ],
      correctIndex: 2,
      explanation:
        "The scribes rightly knew only God forgives sins (Mark 2:7). By forgiving first and healing legs visibly, Jesus enacts Yahweh's exact role celebrated in Psalm 103:3.",
      kind: "connection",
      connectionRef: "Psalm 103:3",
    },
  },
  "int-parable-sower": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Galilean sea teaching; first major Kingdom parable explained",
    contextHighlights: [
      {
        match: "sat in it",
        label: "Acoustic Sea Cove",
        kind: "geography",
        detail:
          "Natural hillside coves along Galilee's shore act like stone amphitheaters, projecting a voice clearly from a boat.",
      },
      {
        match: "a hundredfold",
        label: "Supernatural Yield",
        kind: "measure",
        detail:
          "Normal Galilean grain crops returned roughly 7–10×; a 100-fold harvest signaled miraculous Kingdom fruitfulness.",
      },
      {
        match: "rocky ground",
        label: "Shallow Limestone Shelf",
        kind: "geography",
        detail:
          "Galilean fields often hid flat limestone bedrock inches below topsoil, causing quick sprouts that scorched in heat.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which prophetic passage does Jesus quote in Mark 4:12 ('ever seeing but never perceiving') to explain hardened hearts?",
      options: [
        "Proverbs 3:5, urging trust in the Lord with all your heart",
        "Malachi 3:10, challenging Israel to bring the whole tithe into the storehouse",
        "Ruth 1:16, pledging lifelong loyalty beside Naomi",
        "Isaiah 6:9–10, God's commissioning warning that stubborn hearts resist clear truth",
      ],
      correctIndex: 3,
      explanation:
        "Jesus draws directly from Isaiah's throne-room call: the same message either softens receptive soil or exposes resistance in closed ears.",
      kind: "connection",
      connectionRef: "Isaiah 6:9–10",
    },
  },
  "int-mrk-5-jairus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Galilean lakeside; twin miracles of restoration and life",
    contextHighlights: [
      {
        match: "twelve years",
        label: "Twelve-Year Exclusion",
        kind: "measure",
        detail:
          "Continuous bleeding rendered her ritually unclean under Leviticus 15, isolating her from family touch and temple worship.",
      },
      {
        match: "synagogue leader",
        label: "Archisynagōgos",
        kind: "culture",
        detail:
          "A respected community elder overseeing weekly Torah readings, prayers, and maintenance of the local synagogue.",
      },
      {
        match: "Talitha koum",
        label: "Aramaic Household Phrase",
        kind: "word",
        detail:
          "Mark preserves Jesus' native Aramaic—tenderly meaning 'Little girl, get up!' like a parent waking a sleepy child.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does the bleeding woman's healing in Mark 5:27–29 overturn the purity rule found in Leviticus 15:25–27?",
      options: [
        "Instead of ritual impurity spreading to Jesus, His unstoppable holiness and power flow outward to cleanse her",
        "Jesus instructed her to stay outside the town gate for another seven winters",
        "Jesus refused to speak to her until two priests signed a scroll",
        "Jesus required her to offer a pair of doves before touching her garment",
      ],
      correctIndex: 0,
      explanation:
        "Under Leviticus 15, uncleanness contaminated everything it touched. With Jesus, the direction reverses—His healing wholeness conquers impurity and even death itself.",
      kind: "connection",
      connectionRef: "Leviticus 15:25",
    },
  },
  "int-luk-7-alabaster": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Galilean banquet; extravagant love answers forgiven debt",
    contextHighlights: [
      {
        match: "alabaster jar",
        label: "Sealed Stone Flask",
        kind: "archaeology",
        detail:
          "Carved translucent stone flasks preserved costly perfumed oils; its slender neck was often snapped open for one use.",
      },
      {
        match: "five hundred denarii",
        label: "~18 Months vs. ~2 Months",
        kind: "measure",
        detail:
          "500 denarii (~1.5 years' wages) vs. 50 denarii (~2 months' wages)—neither debtor could pay without mercy.",
      },
      {
        match: "water for My feet",
        label: "Skipped Host Courtesy",
        kind: "culture",
        detail:
          "Providing foot-washing water, a welcoming kiss, and head oil were standard honors Simon conspicuously withheld.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament psalm celebrates the same generous welcome of head anointing and overflowing blessing that Simon skipped?",
      options: [
        "Psalm 137 lamenting exile by the rivers of Babylon",
        "Psalm 23:5, where the Lord prepares a table and anoints His guest's head with oil",
        "Psalm 88 ending alone in the shadows of darkness",
        "Psalm 109 calling down covenant curses on deceitful accusers",
      ],
      correctIndex: 1,
      explanation:
        "In Psalm 23:5, God Himself honors guests with oil and lavish welcome. Simon offered bare formality, while the forgiven woman poured out royal hospitality.",
      kind: "connection",
      connectionRef: "Psalm 23:5",
    },
  },
  "int-good-samaritan": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "Judean travel teaching; radical mercy across rival borders",
    contextHighlights: [
      {
        match: "going down from Jerusalem to Jericho",
        label: "3,300-Foot Canyon Drop",
        kind: "geography",
        detail:
          "A ~17-mile desert descent from +2,500 ft down to -825 ft through steep limestone wadis notorious for bandits.",
      },
      {
        match: "two denarii",
        label: "Two Full Days' Wages",
        kind: "measure",
        detail:
          "Generously covered roughly two to three weeks of modest food and lodging at a roadside caravan inn.",
      },
      {
        match: "Samaritan",
        label: "Rival Neighbor Group",
        kind: "culture",
        detail:
          "Centuries of religious and ethnic hostility separated Jews and Samaritans, making him the story's shocking hero.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Torah command quoted by the lawyer in Luke 10:27 does Jesus widen beyond tribal borders?",
      options: [
        "Exodus 23:19 forbidding boiling a young goat in its mother's milk",
        "Numbers 15:38 commanding blue cords on the corners of garments",
        "Leviticus 19:18, 'Love your neighbor as yourself' (plus v. 34 extending love to the foreigner)",
        "Deuteronomy 25:4 instructing farmers not to muzzle an ox while treading grain",
      ],
      correctIndex: 2,
      explanation:
        "The lawyer hoped to shrink 'neighbor' to insiders; Jesus echoes Leviticus 19:18 and 19:34, showing mercy crosses every ethnic and religious boundary.",
      kind: "connection",
      connectionRef: "Leviticus 19:18",
    },
  },
  "int-luk-10-mary-martha": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "Judean journey; stop in Bethany before Jerusalem feasts",
    contextHighlights: [
      {
        match: "sat at the Lord’s feet",
        label: "Enrolled Disciple Posture",
        kind: "culture",
        detail:
          "Sitting 'at a rabbi's feet' (cf. Acts 22:3) marked formal student training—rarely extended to women in antiquity.",
      },
      {
        match: "distracted",
        label: "Periespato (Pulled Around)",
        kind: "word",
        detail:
          "Greek periespato pictures a mind dragged in circles by busy expectations, turning generous hosting into anxiety.",
      },
      {
        match: "good portion",
        label: "Best Dish at the Table",
        kind: "word",
        detail:
          "Playful meal wordplay: while Martha prepares many dishes, Mary chooses the single lasting 'portion'—Jesus Himself.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Where else does Luke use the phrase 'at the feet of' to describe formal discipleship under a famous teacher?",
      options: [
        "Acts 16:25 when Paul and Silas sing hymns while locked in inner stocks",
        "Luke 2:7 when Mary lays the newborn Jesus in an animal feeding trough",
        "Acts 27:27 when sailors sense land near Malta on the fourteenth night",
        "Acts 22:3, where Paul recalls being trained 'at the feet of Gamaliel'",
      ],
      correctIndex: 3,
      explanation:
        "Luke uses the same idiomatic phrase in Acts 22:3 for Paul studying under Gamaliel—showing Jesus openly affirmed Mary as a full disciple of His Word.",
      kind: "connection",
      connectionRef: "Acts 22:3",
    },
  },
  "int-pool-bethesda": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 28",
    chronologicalCue: "Early Jerusalem feast visit; Sabbath healing conflict",
    contextHighlights: [
      {
        match: "five covered colonnades",
        label: "Twin Pools Excavated",
        kind: "archaeology",
        detail:
          "Archaeologists uncovered two trapezoidal pools with four outer porticoes plus one central dividing colonnade—five total.",
      },
      {
        match: "Bethesda",
        label: "House of Mercy",
        kind: "word",
        detail:
          "From Aramaic Beṯ-Ḥesdā ('House of Mercy/Outpouring'), situated beside Jerusalem's northeastern Sheep Gate.",
      },
      {
        match: "thirty-eight years",
        label: "A Generation Waiting",
        kind: "measure",
        detail:
          "Thirty-eight years parallels nearly an entire lifetime—matching Israel's 38-year wilderness wandering in Deuteronomy 2:14.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament span curiously mirrors the invalid's 'thirty-eight years' of waiting by the pool (John 5:5)?",
      options: [
        "Israel's thirty-eight years of wilderness wandering between Kadesh Barnea and crossing the Zered (Deut 2:14)",
        "David's thirty-three years ruling over united Israel in Jerusalem",
        "Noah's forty days and forty nights of rainfall inside the ark",
        "Hezekiah's fifteen extra years granted after his tearful prayer",
      ],
      correctIndex: 0,
      explanation:
        "John often frames signs against Israel's history: as Joshua led a generation past 38 years of paralysis into rest, Jesus ('Yeshua') speaks life on the Sabbath.",
      kind: "connection",
      connectionRef: "Deuteronomy 2:14",
    },
  },
  "int-jhn-9-blind-siloam": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 29",
    chronologicalCue: "Jerusalem post-Tabernacles; light-of-the-world Sabbath sign",
    contextHighlights: [
      {
        match: "Pool of Siloam",
        label: "2004 Stepped Pool Dig",
        kind: "archaeology",
        detail:
          "Uncovered in 2004 at the foot of the City of David—a monumental first-century stepped limestone immersion pool.",
      },
      {
        match: "made some mud",
        label: "Clay Creation Echo",
        kind: "word",
        detail:
          "Sculpting clay for sight recalls Genesis 2:7, picturing the Creator forming new life directly on the Sabbath.",
      },
      {
        match: "light of the world",
        label: "Tabernacles Lamp Echo",
        kind: "culture",
        detail:
          "Spoken after Sukkot's giant temple lamps blazed over Jerusalem—claiming Jesus is the true guiding light of creation.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which prophecy of Isaiah comes visibly alive when Jesus opens the eyes of a man born blind in John 9?",
      options: [
        "Isaiah 2:4 promising swords beaten into plowshares across Mount Zion",
        "Isaiah 35:5, announcing that when God comes to save, 'the eyes of the blind will be opened'",
        "Isaiah 14:12 describing the fall of Babylon's proud morning star",
        "Isaiah 45:1 naming Cyrus as the king who releases Judean exiles",
      ],
      correctIndex: 1,
      explanation:
        "Nobody in Scripture had ever healed congenital blindness before (John 9:32). Opening eyes with clay fulfills both Genesis 2:7's creation imagery and Isaiah 35:5's messianic sign.",
      kind: "connection",
      connectionRef: "Isaiah 35:5",
    },
  },
  "int-vineyard-workers": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Final journey south to Jerusalem; Kingdom grace parable",
    contextHighlights: [
      {
        match: "denarius",
        label: "One Day's Bread Wage",
        kind: "measure",
        detail:
          "A standard Roman silver coin covering one day of manual labor and basic family food.",
      },
      {
        match: "eleventh hour",
        label: "5:00 PM (1 Hour Left)",
        kind: "measure",
        detail:
          "Jewish daylight ran roughly 6 AM–6 PM; hiring at 5 PM meant just sixty minutes remained before sunset.",
      },
      {
        match: "envious because I am generous",
        label: "'Evil Eye' Idiom",
        kind: "word",
        detail:
          "Literally 'Is your eye evil because I am good?'—a Hebrew idiom contrasting stingy jealousy with generous grace.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Torah fairness law stands behind the vineyard owner paying every laborer promptly 'when evening came' (Matt 20:8)?",
      options: [
        "Leviticus 25:10 sounding the ram's horn on the fiftieth Year of Jubilee",
        "Exodus 12:7 brushing Passover lamb blood across both doorposts and lintel",
        "Deuteronomy 24:15, commanding employers to pay poor day laborers before the sun goes down",
        "Numbers 6:5 forbidding a Nazirite from cutting hair during a vow",
      ],
      correctIndex: 2,
      explanation:
        "Torah demanded same-day wages so families could buy supper that night (Deut 24:15). The owner honors the law for early workers and exceeds it in grace for latecomers.",
      kind: "connection",
      connectionRef: "Deuteronomy 24:15",
    },
  },
  "int-blind-bartimaeus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Leaving Jericho on final climb to Passion Week",
    contextHighlights: [
      {
        match: "Jericho",
        label: "Lowland Gateway City",
        kind: "geography",
        detail:
          "An oasis ~825 ft below sea level marking the last major stop before the steep climb up to Jerusalem.",
      },
      {
        match: "Son of David",
        label: "Messianic Royal Title",
        kind: "word",
        detail:
          "First public shout of Jesus' Davidic kingship in Mark—echoed minutes later in Jerusalem's Palm Sunday welcome.",
      },
      {
        match: "Throwing off his cloak",
        label: "Leaving His Only Asset",
        kind: "culture",
        detail:
          "A beggar's outer cloak served as blanket, mattress, and coin-mat; casting it aside signaled total faith.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament covenant promised Israel an eternal King—the title 'Son of David' shouted by Bartimaeus?",
      options: [
        "The rainbow covenant made with Noah after the floodwaters receded",
        "The bronze serpent lifted in the wilderness during Numbers 21",
        "The boundary treaty agreed upon by Jacob and Laban at Gilead",
        "God's promise to David in 2 Samuel 7:12–16 that his royal throne would stand forever",
      ],
      correctIndex: 3,
      explanation:
        "Calling Jesus 'Son of David' invokes 2 Samuel 7's royal promise right outside Jericho—Israel's first entry point under Joshua—just before Jesus rides into Jerusalem.",
      kind: "connection",
      connectionRef: "2 Samuel 7:16",
    },
  },
  "int-rich-man-lazarus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Judean/Perean parables challenging wealth and Scripture neglect",
    contextHighlights: [
      {
        match: "purple and fine linen",
        label: "Tyrian Royal Dye",
        kind: "archaeology",
        detail:
          "Purple dye extracted from thousands of Phoenician murex sea snails cost more per ounce than silver.",
      },
      {
        match: "Lazarus",
        label: "Eleazar ('God Helps')",
        kind: "word",
        detail:
          "The only parable character Jesus names—honoring the forgotten poor while the wealthy host stays nameless.",
      },
      {
        match: "Moses and the Prophets",
        label: "The Entire Old Testament",
        kind: "word",
        detail:
          "Standard Jewish shorthand for the Scriptures, already brimming with calls to care for the poor and seek God.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which later event in John's Gospel hauntingly echoes Abraham's warning that some won't believe 'even if someone rises from the dead'?",
      options: [
        "John 11–12, when leaders plot to kill both Jesus and the raised Lazarus of Bethany",
        "Acts 10, when Cornelius receives a vision sending him to summon Peter from Joppa",
        "Mark 6, when Herod throws a birthday banquet for his Galilean nobles",
        "Luke 2, when Simeon holds the infant Messiah in the temple courts",
      ],
      correctIndex: 0,
      explanation:
        "In a stunning real-life parallel, another man named Lazarus rose from the tomb in John 11—yet hardened leaders still refused to believe, plotting against both Jesus and Lazarus (John 12:10).",
      kind: "connection",
      connectionRef: "John 12:10",
    },
  },
  "int-luk-17-ten-lepers": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Borderland march toward Jerusalem; gratitude precedes wholeness",
    contextHighlights: [
      {
        match: "between Samaria and Galilee",
        label: "Borderland Outsiders",
        kind: "geography",
        detail:
          "Shared suffering erased ethnic barriers along the frontier, grouping nine Jewish lepers with one Samaritan.",
      },
      {
        match: "show yourselves to the priests",
        label: "Torah Verification Step",
        kind: "culture",
        detail:
          "Leviticus 14 required priests to inspect healed skin and issue a declaration restoring lepers to community life.",
      },
      {
        match: "made you well",
        label: "Sōzō (Saved / Whole)",
        kind: "word",
        detail:
          "All ten were physically cleansed, yet the thankful Samaritan heard sōzō—wholeness of both body and soul.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament foreigner healed of leprosy in 2 Kings 5 likewise returned in humble gratitude to glorify Israel's God?",
      options: [
        "Balaam the seer traveling from the rivers of Aram",
        "Naaman the Syrian commander, who returned to Elisha confessing there is no God except in Israel",
        "Nebuchadnezzar building a golden image on the plain of Dura",
        "Pharaoh Neco marching north to fight at Carchemish",
      ],
      correctIndex: 1,
      explanation:
        "Like Naaman (2 Kings 5:14–15)—an outsider cleansed by obeying God's word—the lone Samaritan returns praising God at Jesus' feet.",
      kind: "connection",
      connectionRef: "2 Kings 5:15",
    },
  },
  "int-pharisee-tax-collector": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Final ascent to Jerusalem; prayer parable on justification",
    contextHighlights: [
      {
        match: "fast twice a week",
        label: "Beyond Torah Minimum",
        kind: "culture",
        detail:
          "Torah commanded one annual fast (Day of Atonement); devout Pharisees fasted every Monday and Thursday.",
      },
      {
        match: "have mercy on me",
        label: "Hilasthēti ('Mercy Seat')",
        kind: "word",
        detail:
          "Greek cognate of hilastērion (mercy seat/propitiation)—literally pleading, 'Be atoned toward me, the sinner!'",
      },
      {
        match: "justified",
        label: "Declared Righteous",
        kind: "word",
        detail:
          "Legal verdict word (dedikaiōmenos): the humble sinner walked home right with God immediately by grace.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament verse uses the same Greek 'mercy seat' word family (hilastērion) as the tax collector's cry in Luke 18:13?",
      options: [
        "1 Corinthians 13:4 stating that love is patient and kind",
        "Hebrews 11:1 defining faith as assurance of things hoped for",
        "Romans 3:25, presenting Jesus as the sacrifice of atonement (hilastērion) through His blood",
        "Ephesians 6:17 calling Scripture the sword of the Spirit",
      ],
      correctIndex: 2,
      explanation:
        "The tax collector begged God for mercy-seat atonement (hilasthēti); Paul reveals Jesus Himself is that mercy seat (hilastērion) justifying sinners by faith apart from boasting.",
      kind: "connection",
      connectionRef: "Romans 3:25",
    },
  },
  "int-zacchaeus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "AD 30",
    chronologicalCue: "Jericho stop days before Palm Sunday; final seek-and-save encounter",
    contextHighlights: [
      {
        match: "chief tax collector",
        label: "Toll Franchise Boss",
        kind: "culture",
        detail:
          "Managed Roman customs on Jericho's lucrative date-palm and balsam trade, resented as a rich collaborator.",
      },
      {
        match: "sycamore tree",
        label: "Wide Low-Limbed Fig",
        kind: "geography",
        detail:
          "Mediterranean sycamore-fig trees grew broad, sturdy low branches along oasis roads—easy for climbing.",
      },
      {
        match: "fourfold",
        label: "Exodus Restitution Code",
        kind: "culture",
        detail:
          "Exceeding the 20% voluntary payback rule (Lev 6:5), Zacchaeus chose the steep fourfold theft penalty.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament law explicitly established the 'fourfold' repayment Zacchaeus pledged out of transformed joy?",
      options: [
        "Deuteronomy 17:17 warning kings not to multiply horses or silver",
        "Leviticus 23:24 commanding a trumpet blast on the first day of the seventh month",
        "Numbers 19:2 requiring an unblemished red heifer outside the camp",
        "Exodus 22:1, which mandated fourfold restitution when someone stole and disposed of a sheep",
      ],
      correctIndex: 3,
      explanation:
        "Grace came first (Luke 19:5), and genuine repentance quickly followed—fulfilling Exodus 22:1's fourfold restitution without being coerced.",
      kind: "connection",
      connectionRef: "Exodus 22:1",
    },
  },
  "int-raising-lazarus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Weeks before Calvary; seventh sign sparks Sanhedrin plot",
    contextHighlights: [
      {
        match: "four days",
        label: "Beyond Hope of Revival",
        kind: "culture",
        detail:
          "Jewish tradition taught a soul lingered near the body three days; Day 4 proved death was irreversible.",
      },
      {
        match: "deeply moved",
        label: "Grief Mixed With Anger",
        kind: "word",
        detail:
          "Greek enebrimēsato expresses intense agitation and indignation—Jesus hates death as a cruel intruder.",
      },
      {
        match: "strips of linen",
        label: "First-Century Burial Wraps",
        kind: "archaeology",
        detail:
          "Bodies were bound with linen bands and spices, then sealed inside rock-cut limestone caves by rolling stones.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does John 11:44 contrast with Jesus' own empty tomb in John 20:6–7 weeks later?",
      options: [
        "Lazarus emerged still bound in grave clothes needing help, while Jesus left His linens neatly behind—conquering death permanently",
        "Lazarus was buried beneath the Jordan River while Jesus stayed in Bethany",
        "Lazarus refused to leave the cave until Pentecost morning",
        "Both tombs were guarded around the clock by Herod's palace archers",
      ],
      correctIndex: 0,
      explanation:
        "Lazarus was resuscitated back to mortal life and had to be unwrapped; Jesus rose immortal, leaving His linen wrappings folded behind as proof death is defeated forever.",
      kind: "connection",
      connectionRef: "John 20:6–7",
    },
  },
  "int-widows-mite": {
    eraShort: "Era 9: The Gospels",
    dateShort: "AD 30",
    chronologicalCue: "Passion Week in temple courts; Tuesday teaching on true devotion",
    contextHighlights: [
      {
        match: "two small copper coins",
        label: "Two Lepta (~5–10 Min Pay)",
        kind: "measure",
        detail:
          "Two bronze lepta (1/128 of a denarius each) were Judea's tiniest coins—barely minutes of manual wages.",
      },
      {
        match: "treasury",
        label: "13 Trumpet Chests",
        kind: "archaeology",
        detail:
          "Shaped like inverted bronze horns in the Court of Women, amplifying loud clangs when rich donors poured coins.",
      },
      {
        match: "out of her poverty",
        label: "Whole-Life Trust",
        kind: "word",
        detail:
          "Greek holon ton bion literally says she gave 'her whole life/livelihood,' trusting God completely.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament widow similarly entrusted her very last bit of sustenance to God and experienced miraculous care?",
      options: [
        "Michal warning David through an upper-story window at night",
        "The widow of Zarephath in 1 Kings 17:12–16, sharing her final handful of flour and oil with Elijah",
        "Rahab tying a scarlet cord from Jericho's outer mudbrick wall",
        "Deborah singing beneath a palm tree between Ramah and Bethel",
      ],
      correctIndex: 1,
      explanation:
        "Just as Zarephath's widow gave from poverty and watched God sustain her jar (1 Kings 17), the temple widow models sacrificial trust that outshines surplus gifts.",
      kind: "connection",
      connectionRef: "1 Kings 17:12–16",
    },
  },
  "int-foot-washing": {
    eraShort: "Era 9: The Gospels",
    dateShort: "AD 30",
    chronologicalCue: "Thursday night Upper Room; Passover Eve servant lesson",
    contextHighlights: [
      {
        match: "Passover Feast",
        label: "Exodus Liberation Meal",
        kind: "culture",
        detail:
          "Annual spring feast commemorating God's rescue from Egypt—the backdrop where Jesus reveals a greater exodus.",
      },
      {
        match: "wrapped a towel",
        label: "Lowest Slave's Posture",
        kind: "culture",
        detail:
          "Removing outer robes and girding a linen towel was a task Jewish law exempted even Hebrew slaves from doing.",
      },
      {
        match: "example",
        label: "Hypodeigma (Living Pattern)",
        kind: "word",
        detail:
          "Greek hypodeigma denotes a tracing model meant to be copied—humble service defining Jesus' followers.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which New Testament hymn sums up the exact downward path of humility Jesus acted out with basin and towel?",
      options: [
        "Revelation 4's twenty-four elders casting golden crowns before the throne",
        "Luke 1:46–47 celebrating Mary's joy in God her Savior",
        "Philippians 2:6–8, where Christ took the form of a servant and humbled Himself to the cross",
        "Hebrews 1:3 proclaiming Christ sustains the universe by His powerful word",
      ],
      correctIndex: 2,
      explanation:
        "Removing His outer robe to wash dusty feet visibly enacted Philippians 2:6–8: the King of all taking the role of a servant out of love.",
      kind: "connection",
      connectionRef: "Philippians 2:7",
    },
  },
  "int-luk-23-thief": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Friday afternoon at Golgotha; grace spoken from the cross",
    contextHighlights: [
      {
        match: "Paradise",
        label: "Paradeisos (Royal Garden)",
        kind: "word",
        detail:
          "A Persian loanword for a walled king's garden—used in the Greek Old Testament for the Garden of Eden.",
      },
      {
        match: "remember me",
        label: "Covenant Mercy Plea",
        kind: "word",
        detail:
          "In Scripture, God 'remembering' someone (like Noah or Hannah) means acting powerfully to rescue and restore.",
      },
      {
        match: "today",
        label: "Immediate Grace",
        kind: "word",
        detail:
          "Luke highlights 'today' (sēmeron) as salvation's joyful hallmark—from Bethlehem's birth to Zacchaeus to the cross.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which loss in Genesis 3:23–24 does Jesus' promise of 'Paradise' to a dying criminal triumphantly reverse?",
      options: [
        "The confusion of human languages at the unfinished Tower of Babel",
        "The famine that drove Jacob's sons down into Egypt for grain",
        "The tearing of Israel's united kingdom into north and south",
        "Humanity's exile from the Garden of Eden, blocked by cherubim and a flaming sword",
      ],
      correctIndex: 3,
      explanation:
        "The Greek Septuagint calls Eden paradeisos (Gen 2:8; 3:24). On the cross, Jesus reopens the guarded garden gate purely by grace for all who trust Him.",
      kind: "connection",
      connectionRef: "Genesis 3:24",
    },
  },
  "int-road-to-emmaus": {
    eraShort: "Era 9: The Gospels",
    dateShort: "AD 30",
    chronologicalCue: "Resurrection Sunday afternoon; walk west from Jerusalem",
    contextHighlights: [
      {
        match: "seven miles",
        label: "60 Stadia (~11 km)",
        kind: "measure",
        detail:
          "Luke measures 60 Greek stadia—about a two-hour walk west from Jerusalem that they joyfully retraced at night.",
      },
      {
        match: "Moses and all the Prophets",
        label: "Whole Hebrew Bible",
        kind: "word",
        detail:
          "Standard summary of the Old Testament canon, all converging on the Messiah's suffering and glory.",
      },
      {
        match: "reclining at the table",
        label: "Host's Blessing Role",
        kind: "culture",
        detail:
          "Though invited as the guest, Jesus takes bread, blesses, breaks, and gives it—revealing Himself like the Last Supper.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament prophecy best explains Jesus' question, 'Was it not necessary for the Christ to suffer... and then enter His glory?'",
      options: [
        "Isaiah 53:5–12, foretelling the Servant pierced for transgressions and afterward exalted",
        "Psalms 150 calling cymbals, harps, and trumpets to praise the Lord",
        "Proverbs 31 praising a noble wife who strengthens her household",
        "Ezra 1 recording Cyrus's edict allowing exiles to rebuild the temple",
      ],
      correctIndex: 0,
      explanation:
        "The disciples expected crown without cross. From Isaiah 53 and Psalm 22, Jesus proved suffering was never defeat—it was the prophesied road to glory.",
      kind: "connection",
      connectionRef: "Isaiah 53:5",
    },
  },
  "int-jhn-20-thomas": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Eight days post-Easter; locked room in Jerusalem",
    contextHighlights: [
      {
        match: "Didymus",
        label: "'Twin' (Greek Name)",
        kind: "word",
        detail:
          "Greek translation of Aramaic Toma ('twin'), showing the Gospel's bridge between Jewish and Greek worlds.",
      },
      {
        match: "Eight days later",
        label: "The Next Sunday",
        kind: "measure",
        detail:
          "By inclusive Jewish counting, 'eight days later' is the following first day of the week—early Christian worship day.",
      },
      {
        match: "My Lord and my God",
        label: "Climax of John's Gospel",
        kind: "word",
        detail:
          "Greek uses definite articles twice ('the Lord of me and the God of me'), confessing Jesus' full deity directly.",
      },
    ],
    connectionQuestion: {
      prompt:
        "How does Thomas's confession 'My Lord and my God!' (John 20:28) close the loop opened in John 1:1?",
      options: [
        "It reveals that John the Baptist returned from the dead to baptize Thomas",
        "It echoes John 1:1's opening declaration ('the Word was God') as an eyewitness worship confession",
        "It fulfills Abraham's purchase of the Cave of Machpelah near Hebron",
        "It establishes that only locked-door assemblies could receive the Spirit",
      ],
      correctIndex: 1,
      explanation:
        "John's Gospel forms a grand bookend: it opens declaring the Word was God (John 1:1) and climaxes with Thomas addressing the risen Jesus directly as 'My Lord and my God!'",
      kind: "connection",
      connectionRef: "John 1:1",
    },
  },
  "int-peter-restored": {
    eraShort: "Era 9: The Gospels",
    dateShort: "c. AD 30",
    chronologicalCue: "Post-resurrection Galilee; dawn breakfast and threefold renewal",
    contextHighlights: [
      {
        match: "hundred yards",
        label: "200 Cubits Offshore",
        kind: "measure",
        detail:
          "Close enough to hear Jesus' voice across calm dawn water and impatient enough for Peter to swim ashore.",
      },
      {
        match: "charcoal fire",
        label: "Anthrakia (Only Twice!)",
        kind: "word",
        detail:
          "Appears in the NT only here and at Peter's denial (John 18:18)—the smoke scent turns shame into grace.",
      },
      {
        match: "153",
        label: "Eyewitness Boat Catch",
        kind: "measure",
        detail:
          "Large Galilean nets held substantial hauls; the exact count reflects an eyewitness fisherman's vivid memory.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which earlier scene in John directly shares the rare Greek word for 'charcoal fire' (anthrakia) with John 21:9?",
      options: [
        "The wedding jars of stone filled with water at Cana (John 2:6)",
        "Nicodemus visiting Jesus under cover of night (John 3:2)",
        "The high priest's courtyard fire where Peter denied knowing Jesus (John 18:18)",
        "The bronze cross-title written in three languages above Golgotha (John 19:20)",
      ],
      correctIndex: 2,
      explanation:
        "John intentionally echoes the courtyard charcoal fire (John 18:18) beside Galilee's breakfast fire so Jesus can undo Peter's three denials with three gentle commissions.",
      kind: "connection",
      connectionRef: "John 18:18",
    },
  },
  "int-act-3-beautiful-gate": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 30",
    chronologicalCue: "Early post-Pentecost Jerusalem; temple hour-of-prayer miracle",
    contextHighlights: [
      {
        match: "ninth hour",
        label: "3:00 PM Sacrifice Time",
        kind: "measure",
        detail:
          "Daily afternoon prayer aligned with the evening burnt offering at the Jerusalem temple.",
      },
      {
        match: "Beautiful",
        label: "Gleaming Bronze Gate",
        kind: "archaeology",
        detail:
          "Josephus described towering Corinthian bronze temple doors shining brighter than gold—yet powerless to heal.",
      },
      {
        match: "feet and ankles",
        label: "Luke's Medical Detail",
        kind: "word",
        detail:
          "Physician Luke uses exact anatomical Greek terms (baseis, sphyra) confirming instant musculoskeletal strength.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament image springs alive as the healed beggar enters the temple 'walking and leaping and praising God'?",
      options: [
        "Ecclesiastes 3 noting there is a time to tear and a time to mend",
        "Jonah fleeing west toward Tarshish inside a cargo vessel",
        "Nehemiah inspecting broken city walls secretly by moonlight",
        "Isaiah 35:6, declaring that in God's salvation era 'the lame will leap like a deer'",
      ],
      correctIndex: 3,
      explanation:
        "In Acts 3:8, the man born lame doesn't just shuffle—he leaps like a deer into God's house, visibly declaring Isaiah 35:6's messianic renewal has dawned.",
      kind: "connection",
      connectionRef: "Isaiah 35:6",
    },
  },
  "int-act-4-bold-fishermen": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 30",
    chronologicalCue: "Morning after Beautiful Gate healing; first Sanhedrin trial",
    contextHighlights: [
      {
        match: "Caiaphas",
        label: "High Priest Dynasty",
        kind: "archaeology",
        detail:
          "His ornate carved limestone ossuary (burial box) was discovered in Jerusalem in 1990, confirming Luke's record.",
      },
      {
        match: "boldness",
        label: "Parrhēsia (Plain Speech)",
        kind: "word",
        detail:
          "Fearless, unmuzzled honesty—striking transformation in Peter, who weeks earlier trembled at a servant girl's question.",
      },
      {
        match: "unschooled, ordinary",
        label: "Idiōtai (No Seminary)",
        kind: "culture",
        detail:
          "Not unintelligent, simply untrained by formal rabbinic schools—yet unmistakably shaped by time with Jesus.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which Old Testament psalm does Peter quote in Acts 4:11 ('the stone you builders rejected') to confront the Sanhedrin?",
      options: [
        "Psalm 118:22, celebrating the rejected stone God makes into the cornerstone",
        "Psalm 1:1 warning against walking in the counsel of the wicked",
        "Psalm 51:10 begging God to create a clean heart after failure",
        "Psalm 121:1 lifting weary eyes toward the hills for help",
      ],
      correctIndex: 0,
      explanation:
        "Quoted also by Jesus during Passion Week (Mark 12:10), Psalm 118:22 exposes the Council's verdict: the One they discarded is the cornerstone of God's saving temple.",
      kind: "connection",
      connectionRef: "Psalm 118:22",
    },
  },
  "int-stephen-witness": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 32–33",
    chronologicalCue: "First Christian martyrdom; scattering sparks wider mission",
    contextHighlights: [
      {
        match: "stiff-necked",
        label: "Stubborn Ox Metaphor",
        kind: "word",
        detail:
          "Torah phrase (Exod 32:9) picturing a work ox stiffening its neck against the plow owner's gentle direction.",
      },
      {
        match: "standing at the right hand",
        label: "Advocate Rising to Honor",
        kind: "word",
        detail:
          "Scripture normally portrays Jesus seated in majesty; here He stands to advocate for and welcome His first martyr.",
      },
      {
        match: "young man named Saul",
        label: "Future Apostle Paul",
        kind: "culture",
        detail:
          "Witnesses shed outer cloaks to throw stones freely—introducing the persecutor grace will soon transform.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Which dying prayer of Jesus on the cross does Stephen nearly word-for-word mirror in Acts 7:60?",
      options: [
        "Mark 15:34, 'My God, My God, why have You forsaken Me?'",
        "Luke 23:34, 'Father, forgive them, for they do not know what they are doing'",
        "John 19:28, saying 'I am thirsty' before receiving sour wine",
        "John 19:30, declaring 'It is finished' with His final breath",
      ],
      correctIndex: 1,
      explanation:
        "Echoing both Luke 23:46 ('receive my spirit') and Luke 23:34 (forgiving his killers), Stephen dies looking just like Jesus—planting seeds for Saul's later conversion in Acts 9.",
      kind: "connection",
      connectionRef: "Luke 23:34",
    },
  },
  "int-act-8-ethiopian": {
    eraShort: "Era 10: Early Church",
    dateShort: "c. AD 32–34",
    chronologicalCue: "Persecution scatters believers; Gospel reaches African royal court",
    contextHighlights: [
      {
        match: "desert road",
        label: "Old Caravan Route",
        kind: "geography",
        detail:
          "Led southwest ~50 miles from Jerusalem toward Gaza and onward across Egypt into Upper Nile kingdoms.",
      },
      {
        match: "Candace",
        label: "Kandake (Queen Title)",
        kind: "archaeology",
        detail:
          "Dynastic title of ruling queen-mothers in Nubian Kush/Meroë (modern Sudan), verified by Roman historians.",
      },
      {
        match: "heard the man reading",
        label: "Ancient Aloud Reading",
        kind: "culture",
        detail:
          "In antiquity nearly everyone read scrolls aloud, allowing Philip to identify Isaiah 53 simply by listening.",
      },
    ],
    connectionQuestion: {
      prompt:
        "Besides Isaiah 53:7–8 quoted in Acts 8:32–33, which later Isaiah promise is fulfilled when an excluded foreign eunuch joins God's people?",
      options: [
        "Isaiah 6:1 describing seraphim with six wings flying above the throne",
        "Isaiah 40:3 calling for a straight desert highway before a herald",
        "Isaiah 56:3–5, promising foreigners and eunuchs an everlasting name inside God's house",
        "Isaiah 7:14 offering King Ahaz the sign of a child named Immanuel",
      ],
      correctIndex: 2,
      explanation:
        "Deuteronomy 23:1 barred eunuchs from the temple assembly, yet Isaiah 56:3–5 promised God would welcome them with an eternal name—joyfully fulfilled at the desert roadside water!",
      kind: "connection",
      connectionRef: "Isaiah 56:3–5",
    },
  },
};
