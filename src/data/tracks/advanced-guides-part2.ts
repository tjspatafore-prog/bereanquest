import type { AdvancedStudyGuide } from "./types";

/**
 * Advanced Track Study Guides — Part 2 (Lessons 39–76)
 * Eras 3–5: Late Deuteronomy, Conquest, Judges & Ruth, United Kingdom & Psalms/Wisdom
 */
export const ADVANCED_GUIDES_PART_2: Record<string, AdvancedStudyGuide> = {
  "adv-deu-17-law-king": {
    canonicalThread: {
      arcTitle: "The Constitutional King Under Torah",
      nodes: [
        {
          ref: "Gen 49:10",
          stage: "Promise",
          summary: "Jacob prophesies a royal scepter from Judah to whom the nations' obedience belongs.",
        },
        {
          ref: "Deut 17:14–20",
          stage: "Charter",
          summary: "Moses places Israel's future king squarely under Torah with limits on horses, wives, and wealth.",
          isCurrent: true,
        },
        {
          ref: "1 Ki 10:26–29",
          stage: "Violation",
          summary: "Solomon breaks the royal limits in sequence—accumulating war horses, gold, and foreign wives.",
        },
        {
          ref: "Matt 21:5",
          stage: "Fulfillment",
          summary: "Jesus enters Jerusalem humble and riding a donkey—rejecting empire horses to fulfill the true King's rule.",
        },
      ],
    },
    movements: [
      {
        label: "Three Royal Restraints: Horses, Wives & Silver",
        fulfillmentTag: "Violated in sequence by Solomon (1 Ki 10:26–29; 11:1–4)",
        tone: "navy",
        bookCode: "DEU",
        chapter: 17,
        startVerse: 14,
        endVerse: 17,
      },
      {
        label: "Handwritten Torah & Brotherly Humility",
        fulfillmentTag: "Christ embodies humble submission to the Father's Word (John 5:19)",
        tone: "gold",
        bookCode: "DEU",
        chapter: 17,
        startVerse: 18,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ancient Near Eastern Divine Monarchs",
      cultureView:
        "Surrounding empires viewed kings as semi-divine lawgivers above scrutiny—power was proven by chariot fleets, sprawling harems, and hoarded tribute.",
      scriptureLabel: "Torah's Brother-King (Deut 17:14–20)",
      scriptureSubversion:
        "Israel's king is forbidden to return to Egypt for horses, barred from royal excess, and ordered to hand-copy Scripture daily so his heart never lifts above his fellow citizens.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader claims Deuteronomy 17:14–20 proves God always wanted Israel to stay a kingless tribe and forbids all forms of civil leadership. What corrects this reading?",
      options: [
        "The passage authorizes a future God-chosen king, regulating royal power under Torah to prevent imperial arrogance",
        "The passage tolerates monarchy briefly in emergencies while expecting prophets to replace kings shortly afterward",
        "The passage limits kingship strictly to military command in wartime, leaving civil justice wholly to tribal elders",
        "The passage permits a royal figure only as a symbolic title honoring the high priest presiding at the sanctuary",
      ],
      correctIndex: 0,
      explanation:
        
        "Deuteronomy 17 does not ban kingship outright—it puts monarchy inside covenant guardrails, exposing Solomon's later excess (1 Ki 10:26–29) and preparing for the humble Messiah.",
      kind: "hermeneutics",
      connectionRef: "1 Ki 10:26–29",
    },
  },

  "adv-deut-18-prophet": {
    canonicalThread: {
      arcTitle: "The Prophet Like Moses",
      nodes: [
        {
          ref: "Deut 18:15–22",
          stage: "Promise",
          summary: "YHWH promises a mediator-prophet from among Israel's brothers whose words carry divine authority.",
          isCurrent: true,
        },
        {
          ref: "Deut 34:10–12",
          stage: "Cliffhanger",
          summary: "Torah closes noting that no prophet like Moses has risen yet, stretching hope forward.",
        },
        {
          ref: "Matt 17:5",
          stage: "Identification",
          summary: "On the Mount of Transfiguration the Father quotes Deut 18:15 directly: 'Listen to Him!'",
        },
        {
          ref: "Acts 3:22–26",
          stage: "Proclamation",
          summary: "Peter explicitly applies Moses' prophecy to the risen Jesus in the temple courts.",
        },
      ],
    },
    movements: [
      {
        label: "The Raised-Up Mediator & Command to Listen",
        fulfillmentTag: "Echoed by the Father at the Transfiguration (Matt 17:5)",
        tone: "gold",
        bookCode: "DEU",
        chapter: 18,
        startVerse: 15,
        endVerse: 19,
      },
      {
        label: "Testing True vs. Presumptuous Prophecy",
        fulfillmentTag: "Fulfillment and covenant fidelity verify God's voice",
        tone: "terracotta",
        bookCode: "DEU",
        chapter: 18,
        startVerse: 20,
        endVerse: 22,
      },
    ],
    cultureContrast: {
      cultureLabel: "Canaanite Omens, Diviners & Mediums",
      cultureView:
        "Neighbors read animal livers, cast lots, and consulted the dead—trying to manipulate hidden forces for political advantage and survival.",
      scriptureLabel: "Clear Spoken Revelation (Deut 18:15–22)",
      scriptureSubversion:
        "YHWH bans occult manipulation entirely and personally initiates clear, testable, covenant-aligned speech through a mediator raised from Israel's own family.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: A commentator treats Deuteronomy 18:15–22 solely as a prediction about a single 1st-century event with zero relevance to Israel's ongoing prophetic office. What nuance does the wider context require?",
      options: [
        "It sets up a temporary panel of judges to mediate border disputes until permanent priests take over Israel's guidance",
        "It establishes an ongoing prophetic line rejecting divination, culminating uniquely in the ultimate Prophet, Jesus Christ",
        "It addresses Moses' immediate successor Joshua alone, closing the prophetic office once Israel settles securely in Canaan",
        "It outlines a general wisdom tradition shared across neighboring nations rather than claiming direct revelation from God",
      ],
      correctIndex: 1,
      explanation:
        
        "In immediate context Moses contrasts pagan diviners with an ongoing line of faithful prophets—yet Deut 34:10 leaves the ultimate singular 'Prophet like Moses' open until Acts 3:22–26.",
      kind: "hermeneutics",
      connectionRef: "Acts 3:22–26",
    },
  },

  "adv-deut-30-heart": {
    canonicalThread: {
      arcTitle: "Circumcised Hearts & the Near Word",
      nodes: [
        {
          ref: "Deut 10:16",
          stage: "Demand",
          summary: "Moses commands Israel to circumcise their hearts and stop being stiff-necked.",
        },
        {
          ref: "Deut 30:1–20",
          stage: "Grace Promise",
          summary: "Anticipating exile, YHWH pledges that He Himself will circumcise their hearts to love Him.",
          isCurrent: true,
        },
        {
          ref: "Jer 31:31–34",
          stage: "New Covenant",
          summary: "Jeremiah expands Moses' promise into God writing the law directly on human hearts.",
        },
        {
          ref: "Rom 10:6–8",
          stage: "Gospel Echo",
          summary: "Paul applies Deut 30:12–14 to the righteousness by faith proclaimed near in Christ.",
        },
      ],
    },
    movements: [
      {
        label: "Return From Exile & the Circumcised Heart",
        fulfillmentTag: "New Covenant inward renewal (Jer 31:33; Ezek 36:26)",
        tone: "emerald",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "The Word Near in Your Mouth & Heart",
        fulfillmentTag: "Cited as the Gospel of faith (Rom 10:6–8)",
        tone: "gold",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 11,
        endVerse: 14,
      },
      {
        label: "Two Ways: Choose Life & Cling to God",
        fulfillmentTag: "Sets up the Bible's two-paths call (Ps 1:1–6; John 14:6)",
        tone: "navy",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 15,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "External Ritual & Unreachable Mysteries",
      cultureView:
        "Ancient mystery cults taught that divine knowledge stayed hidden beyond cosmic seas or elite initiations, earned through rigid external appeasement.",
      scriptureLabel: "Heart Renewal & Accessible Grace (Deut 30:6, 11–14)",
      scriptureSubversion:
        "God refuses to let His covenant remain unreachable or merely skin-deep; He brings His Word right into ordinary mouths and performs the inward heart-surgery Himself.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes Deuteronomy 30:11–14 to argue that sinful humans need zero divine help—keeping the whole Law perfectly is effortless willpower. Which verse right above it exposes that misread?",
      options: [
        "Verse 18, which cautions that prosperity in the land may dull Israel's memory of covenant commands over several generations",
        "Verse 2, which frames future restoration around careful reflection during exile rather than relying on immediate obedience",
        "Verse 6, where Moses insists God Himself must circumcise their hearts so they can genuinely love and live faithfully",
        "Verse 15, which sets out life and death purely as corporate national outcomes independent of any individual heart change",
      ],
      correctIndex: 2,
      explanation:
        
        "Deut 30:11–14 speaks of Scripture's clarity and nearness—not sinless human willpower. Just lines earlier (v. 6), Moses declares God must transform the heart first, which is why Paul reads vv. 12–14 through faith in Christ (Rom 10:6–8).",
      kind: "hermeneutics",
      connectionRef: "Rom 10:6–8",
    },
  },

  "adv-deu-32-song-moses": {
    canonicalThread: {
      arcTitle: "The Rock, the Eagle & the Nations",
      nodes: [
        {
          ref: "Gen 1:2",
          stage: "Creation Echo",
          summary: "The Spirit 'hovers' (mərāḥep̱eṯ) protectively over the primordial deep.",
        },
        {
          ref: "Deut 32:1–18",
          stage: "Witness Song",
          summary: "Moses calls heaven and earth to testify to the flawless Rock who carried Israel on eagle wings.",
          isCurrent: true,
        },
        {
          ref: "1 Cor 10:4",
          stage: "Typology",
          summary: "Paul identifies the sustaining wilderness Rock with Christ Himself.",
        },
        {
          ref: "Rev 15:3",
          stage: "Final Anthem",
          summary: "The redeemed stand beside the sea singing 'the song of Moses' and the song of the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Cosmic Witnesses & the Flawless Rock (ṣûr)",
        fulfillmentTag: "Moral perfection anchoring all biblical theodicy",
        tone: "gold",
        bookCode: "DEU",
        chapter: 32,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Eagle-Wing Rescue & Covenant Portion",
        fulfillmentTag: "Hovering verb echoes Gen 1:2; nurturing grace before failure",
        tone: "emerald",
        bookCode: "DEU",
        chapter: 32,
        startVerse: 5,
        endVerse: 14,
      },
      {
        label: "Prosperity Forgetfulness & New Idols",
        tone: "terracotta",
        bookCode: "DEU",
        chapter: 32,
        startVerse: 15,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Fickle ANE Pantheon & Royal Propaganda",
      cultureView:
        "Surrounding myths portrayed gods as moody, selfish, and unpredictable—while national songs flattered the people's own invincible virtue.",
      scriptureLabel: "Flawless Rock & Self-Indicting Song (Deut 32:4, 15–18)",
      scriptureSubversion:
        "Moses gives Israel a national anthem that celebrates a God who does zero wrong (tāmîm) while candidly memorizing Israel's own tendency to forget Him when life gets comfortable.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Deuteronomy 32:1–4 open as a poetic courtroom summons to 'heavens and earth' rather than a dry legal memo?",
      options: [
        "Because elevated poetry softens covenant warnings so returning generations can hear difficult threats without feeling overwhelmed",
        "Because the song was composed later as a royal coronation anthem celebrating Jerusalem's victory over neighboring kingdoms",
        "Because legal prose could not capture the emotional grief Moses felt while standing just outside the promised land at Moab",
        "Because covenant-lawsuit poetry calls enduring witnesses and anchors God's flawless character in communal memory across generations",
      ],
      correctIndex: 3,
      explanation:
        
        "Deut 31:19–22 explains that the song was designed as an enduring sung witness against future drift, pairing unforgettable imagery (Rock, eagle) with covenant accountability.",
      kind: "hermeneutics",
      connectionRef: "Rev 15:3",
    },
  },

  "adv-w6-deut-33-34-moses": {
    canonicalThread: {
      arcTitle: "Everlasting Arms & the Open Torah Ending",
      nodes: [
        {
          ref: "Exod 33:11",
          stage: "Intimacy",
          summary: "YHWH speaks with Moses face to face as a man speaks with his friend.",
        },
        {
          ref: "Deut 33:26–29",
          stage: "Blessing",
          summary: "Moses names the eternal God as Israel's refuge whose everlasting arms hold them up.",
          isCurrent: true,
        },
        {
          ref: "Deut 34:10",
          stage: "Unfinished Arc",
          summary: "The Pentateuch closes waiting because no prophet like Moses has arisen yet.",
        },
        {
          ref: "John 1:17–18",
          stage: "Climax",
          summary: "Grace and truth arrive through the Incarnate Son, who makes the unseen Father fully known.",
        },
      ],
    },
    movements: [
      {
        label: "Everlasting Arms & Unmatched Salvation",
        fulfillmentTag: "Refuge motif (māʿôn) echoes Moses' own prayer (Ps 90:1)",
        tone: "gold",
        bookCode: "DEU",
        chapter: 33,
        startVerse: 26,
        endVerse: 29,
      },
      {
        label: "Mount Nebo Panorama & Unmarked Grave",
        fulfillmentTag: "Blocks relic-idolatry; directs worship strictly to YHWH (Jude 9)",
        tone: "navy",
        bookCode: "DEU",
        chapter: 34,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Joshua's Baton & the Open Cliffhanger",
        fulfillmentTag: "Awaits the greater Mediator (Acts 3:22; Heb 3:3–6)",
        tone: "emerald",
        bookCode: "DEU",
        chapter: 34,
        startVerse: 9,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Tombs, Pyramids & Ancestor Shrines",
      cultureView:
        "Egypt and neighboring kingdoms immortalized founders inside monumental tombs and pilgrimage shrines where the dead received ongoing veneration.",
      scriptureLabel: "YHWH Buries Moses in Secret (Deut 34:5–6)",
      scriptureSubversion:
        "God denies Israel a tomb to worship. Even the Torah's greatest human mediator stays a humble 'servant of the LORD' whose hidden grave keeps all glory fixed on the living God.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says Deuteronomy 34:1–12 proves God harshly rejected Moses and ended the Torah in defeat. What two details in chapters 33–34 correct that conclusion?",
      options: [
        "God shows Moses the land and buries him personally, while verse 10 strains forward toward the greater Prophet to come",
        "Deuteronomy 33 transfers guilt onto the tribes quietly so Moses' own personal record ends completely clear",
        "Chapter 34 notes Israel mourned thirty days simply to echo royal funerals before moving immediately past memory",
        "The closing verses emphasize Joshua's strong leadership, framing Moses' earlier years as a lesson in failure",
      ],
      correctIndex: 0,
      explanation:
        
        "Though earthly entry is withheld after Meribah, Moses dies in intimate favor—blessing 'Jeshurun' in 33:26–29 and buried by God Himself—while the Torah deliberately closes awaiting Christ.",
      kind: "hermeneutics",
      connectionRef: "John 1:17–18",
    },
  },

  "adv-w6-rahab-commander": {
    canonicalThread: {
      arcTitle: "Outsider Faith & Holy Allegiance",
      nodes: [
        {
          ref: "Exod 3:5",
          stage: "Pattern",
          summary: "At the burning bush, God declares the ground holy and commands Moses to remove his sandals.",
        },
        {
          ref: "Josh 2:8–14",
          stage: "Outsider Creed",
          summary: "Rahab confesses YHWH as God of heaven and earth and appeals to covenant ḥesed.",
          isCurrent: true,
        },
        {
          ref: "Josh 5:13–15",
          stage: "Sovereign Line",
          summary: "The sword-bearing Commander answers Joshua's 'us or them?' with a startling 'Neither.'",
        },
        {
          ref: "Matt 1:5",
          stage: "Grace Lineage",
          summary: "Rahab the former outsider stands prominently inside the genealogy of Jesus the Messiah.",
        },
      ],
    },
    movements: [
      {
        label: "Rahab's Deut 4 Creed & Plea for ḥesed",
        fulfillmentTag: "Celebrated in Hebrews 11:31 and Matthew 1:5",
        tone: "emerald",
        bookCode: "JOS",
        chapter: 2,
        startVerse: 8,
        endVerse: 14,
      },
      {
        label: "Neither Side: Holy Ground Before Jericho",
        fulfillmentTag: "Mirrors Exod 3:5; God co-opts no human faction",
        tone: "gold",
        bookCode: "JOS",
        chapter: 5,
        startVerse: 13,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tribal Patron Deities",
      cultureView:
        "In ancient warfare every nation assumed its national god automatically endorsed its borders, armies, and ethnic pride against outsider peoples.",
      scriptureLabel: "Rahab Included & 'Neither' (Josh 2:11; 5:14)",
      scriptureSubversion:
        "Before Jericho falls, Scripture welcomes a Canaanite prostitute reciting Israel's highest creed while telling Israel's own general to drop his sandals—God never takes human sides; we surrender to His.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People often reduce Joshua 5:13–15 to a patriotic slogan claiming God always backs Israel's politics unconditionally. What single word in verse 14 dismantles that misread?",
      options: [
        "Forward, reminding Israel's scouts that past generations forfeited blessing whenever they hesitated near Canaan",
        "Neither, followed by announcing Himself as Commander of the Lord's army and calling Joshua to align with God's holiness",
        "Peace, signaling that Israel should negotiate surrender with Jericho instead of relying on armed confrontation",
        "Wait, instructing the army to suspend covenant renewal rites until the surrounding hill towns submitted peacefully to Israel",
      ],
      correctIndex: 1,
      explanation:
        
        "The Commander refuses Joshua's binary ('for us or our enemies'). Joshua bows and removes his sandals, echoing Moses at Sinai (Exod 3:5): God's people must be on God's side, never vice versa.",
      kind: "hermeneutics",
      connectionRef: "Exod 3:5",
    },
  },

  "adv-w6-shechem-renewal": {
    canonicalThread: {
      arcTitle: "Grace-First Covenant Renewal at Shechem",
      nodes: [
        {
          ref: "Gen 12:6–7",
          stage: "First Altar",
          summary: "Abraham builds his very first Canaan altar in the valley of Shechem.",
        },
        {
          ref: "Josh 24:14–28",
          stage: "Treaty Renewal",
          summary: "Joshua recounts pure grace history, warns against casual vows, and sets a witness stone.",
          isCurrent: true,
        },
        {
          ref: "Josh 24:32",
          stage: "Promise Kept",
          summary: "Joseph's bones return from Egypt to rest in the very valley promised centuries earlier.",
        },
        {
          ref: "John 4:5–26",
          stage: "New Worship",
          summary: "Near Shechem's valley, Jesus invites a Samaritan outsider into worship in spirit and truth.",
        },
      ],
    },
    movements: [
      {
        label: "Choose Wholeheartedly: Reject Rival Gods",
        fulfillmentTag: "Grace history (vv. 2–13) precedes every ethical imperative",
        tone: "gold",
        bookCode: "JOS",
        chapter: 24,
        startVerse: 14,
        endVerse: 18,
      },
      {
        label: "Holy Honesty: 'You Are Not Able' (v. 19)",
        fulfillmentTag: "Exposes shallow willpower; points forward to heart renewal (Ezek 36:27)",
        tone: "terracotta",
        bookCode: "JOS",
        chapter: 24,
        startVerse: 19,
        endVerse: 24,
      },
      {
        label: "Book, Decree & Limestone Witness Stone",
        tone: "navy",
        bookCode: "JOS",
        chapter: 24,
        startVerse: 25,
        endVerse: 28,
      },
    ],
    cultureContrast: {
      cultureLabel: "Syncretistic Polytheism",
      cultureView:
        "Ancient households happily hedged their bets—keeping ancestral Mesopotamian figurines alongside local Canaanite fertility gods just in case.",
      scriptureLabel: "Exclusive Covenant Loyalty (Josh 24:14–15, 23)",
      scriptureSubversion:
        "YHWH rejects being added as one lucky charm among many. After rescuing Israel by pure grace, He asks for undivided devotion—no side idols kept in the tent.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A speaker reads Joshua 24:15 ('choose this day whom you will serve') as a flattering compliment on Israel's reliable free-will resolve. How does verse 19 immediately challenge that framing?",
      options: [
        "Verse 19 concedes that covenant loyalty is impossible outside the sanctuary, nudging Israel toward stricter priestly rituals",
        "Verse 19 warns that the older generation's wilderness record permanently disqualifies their descendants from inheriting the land",
        "Verse 19 interrupts their eager vow by exposing that they cannot serve a holy God while still clinging quietly to idols",
        "Verse 19 urges Israel to delay any formal covenant oath until every remaining Canaanite city adopts peaceful trade treaties",
      ],
      correctIndex: 2,
      explanation:
        
        "Joshua isn't discouraging genuine faith; he strips away easy lip-service (note v. 23: they still owned foreign gods) so Israel faces the gravity of a holy, jealous God.",
      kind: "hermeneutics",
      connectionRef: "Gen 12:6–7",
    },
  },

  "adv-jdg-2-17-no-king": {
    canonicalThread: {
      arcTitle: "The Fractured Era Longing for a True King",
      nodes: [
        {
          ref: "Deut 6:6–9",
          stage: "Mandate",
          summary: "Parents are charged to weave God's rescue story diligently into daily household life.",
        },
        {
          ref: "Judg 2:10–23",
          stage: "Forgetting",
          summary: "Within one generation, forgetting God triggers the downward cycle of idolatry and oppression.",
          isCurrent: true,
        },
        {
          ref: "Judg 21:25",
          stage: "Diagnosis",
          summary: "The final line nails the crisis: 'no king in Israel; everyone did what was right in his own eyes.'",
        },
        {
          ref: "Luke 1:32–33",
          stage: "Answer",
          summary: "Gabriel announces the eternal Davidic King whose righteous reign will never end.",
        },
      ],
    },
    movements: [
      {
        label: "One Generation Away From Spiritual Amnesia",
        fulfillmentTag: "Neglecting Deut 6:6–9 triggers covenant fracture",
        tone: "terracotta",
        bookCode: "JDG",
        chapter: 2,
        startVerse: 10,
        endVerse: 15,
      },
      {
        label: "Moved to Pity: The Repeated Rescue Spiral",
        fulfillmentTag: "Grace persists despite chronic repeat-offending",
        tone: "navy",
        bookCode: "JDG",
        chapter: 2,
        startVerse: 16,
        endVerse: 23,
      },
      {
        label: "No King in Israel: Relativism's End",
        fulfillmentTag: "Book's closing hook pulling straight toward 1 Samuel and Messiah",
        tone: "gold",
        bookCode: "JDG",
        chapter: 21,
        startVerse: 25,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Heroic Clan Propaganda",
      cultureView:
        "Iron Age oral epics celebrated tribal champions as spotless paragons whose courage secured eternal peace for their bloodline.",
      scriptureLabel: "Unvarnished Moral Spiral (Judg 2:10–23; 21:25)",
      scriptureSubversion:
        "Judges refuses to flatter its heroes. Every deliverer grows more flawed, proving self-appointed morality fractures community—only YHWH's pity sustains Israel until a righteous King comes.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Many readers treat Judges as a collection of inspiring moral role-model stories ('be brave like Gideon or Samson!'). How do the book's bookends (2:10–23 and 21:25) correct that approach?",
      options: [
        "They present the era as a golden age of decentralized freedom before the later monarchy compromised Israel's tribal simplicity",
        "They arrange the stories chronologically purely as archival folklore meant to preserve regional memories of tribal skirmishes",
        "They highlight the judges as steady moral exemplars whose occasional flaws simply prove ordinary villagers can achieve heroism",
        "They frame the book as a cautionary spiral showing human autonomy collapses without God's righteous King, despite His rescuing pity",
      ],
      correctIndex: 3,
      explanation:
        
        "Judges is tragic theology, not a hero-worship storybook. Its descriptive honesty warns against generational amnesia (2:10) and autonomous morality (21:25) while magnifying God's persistent mercy (2:18).",
      kind: "hermeneutics",
      connectionRef: "Luke 1:32–33",
    },
  },

  "adv-w6-deborah-song": {
    canonicalThread: {
      arcTitle: "The Divine Warrior & Victory Song",
      nodes: [
        {
          ref: "Exod 15:1–18",
          stage: "Prototype",
          summary: "Israel's archaic victory hymn after the Red Sea turns rescue into congregational song.",
        },
        {
          ref: "Judg 5:1–21",
          stage: "Storm Victory",
          summary: "Deborah and Barak celebrate YHWH bogging 900 iron chariots in a Kishon flash flood.",
          isCurrent: true,
        },
        {
          ref: "Ps 68:7–8",
          stage: "Liturgical Echo",
          summary: "David echoes Deborah's exact imagery of earth trembling and heavens pouring rain from Sinai.",
        },
        {
          ref: "Col 2:15",
          stage: "Ultimate Triumph",
          summary: "Christ disarms hostile cosmic powers decisively—not with iron chariots, but the cross.",
        },
      ],
    },
    movements: [
      {
        label: "Sinai-to-Canaan: YHWH Marches as Warrior",
        fulfillmentTag: "Archaic poetry echoing Exod 15 and echoed by Ps 68:7–8",
        tone: "gold",
        bookCode: "JDG",
        chapter: 5,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Silent Roads & a Mother in Israel",
        tone: "navy",
        bookCode: "JDG",
        chapter: 5,
        startVerse: 6,
        endVerse: 13,
      },
      {
        label: "Stars, Torrent Kishon & Sunk Chariots",
        fulfillmentTag: "Defeats Baal worshippers with a rainstorm on their own turf",
        tone: "emerald",
        bookCode: "JDG",
        chapter: 5,
        startVerse: 14,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Baal the Canaanite Storm-God",
      cultureView:
        "Canaanite epics hailed Baal as the 'Rider of the Clouds' controlling rain, harvest fertility, and military storm-power—backed by 900 elite iron-rimmed chariots.",
      scriptureLabel: "YHWH Commands the Kishon Flood (Judg 5:4, 20–21)",
      scriptureSubversion:
        "Deborah mocks Canaanite theology directly: Israel's covenant God—not Baal—commands the rainclouds and turns unstoppable bronze-age tanks into helpless anchors of mud.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone insists Judges 5:20 ('the stars fought from heaven') must be read as literal astrology proving zodiac signs control warfare. What genre cue clarifies verse 20?",
      options: [
        "It is elevated victory poetry paired with the real Kishon flood, celebrating God marshaling all creation against oppressors",
        "It is a figurative proverb praising the alertness of night watchmen who tracked enemy chariot wheels under clear starry skies",
        "It borrows familiar Canaanite battle epithets ironically to mock Sisera's soldiers without describing any actual storm event",
        "It preserves an early folk legend later corrected by the more cautious prose account preserved inside chapter four of Judges",
      ],
      correctIndex: 0,
      explanation:
        
        "Respecting poetic genre prevents flattening metaphor into superstition. Judges 5 translates the storm-flood victory of Judges 4 into cosmic hymn language praising the Creator.",
      kind: "hermeneutics",
      connectionRef: "Ps 68:7–8",
    },
  },

  "adv-w6-ruth-4-gate": {
    canonicalThread: {
      arcTitle: "The Kinsman-Redeemer & David's Dawn",
      nodes: [
        {
          ref: "Deut 23:3",
          stage: "Tension",
          summary: "Torah bars Ammonites and Moabites from Israel's assembly after wilderness hostility.",
        },
        {
          ref: "Ruth 4:1–22",
          stage: "Redemption",
          summary: "At Bethlehem's gate Boaz redeems land and Moabite Ruth—producing David's grandfather.",
          isCurrent: true,
        },
        {
          ref: "Matt 1:5–6",
          stage: "Royal Tree",
          summary: "Ruth joins Tamar and Rahab right inside Jesus Christ's ancestral record.",
        },
        {
          ref: "Gal 4:4–5",
          stage: "Fulfillment",
          summary: "Christ acts as the ultimate Kinsman-Redeemer buying back trapped outsiders as heirs.",
        },
      ],
    },
    movements: [
      {
        label: "The Unnamed Kinsman & Sandal Title Transfer",
        fulfillmentTag: "Self-protection erases legacy; costly love endures",
        tone: "navy",
        bookCode: "RUT",
        chapter: 4,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Boaz Redeems & Bethlehem's Blessing",
        fulfillmentTag: "Gōʾēl redemption prefigures Christ our Redeemer (Gal 4:4–5)",
        tone: "emerald",
        bookCode: "RUT",
        chapter: 4,
        startVerse: 9,
        endVerse: 15,
      },
      {
        label: "From Bitter Naomi to David's Cradle",
        fulfillmentTag: "Quiet ḥesed in Bethlehem resets Israel's royal future",
        tone: "gold",
        bookCode: "RUT",
        chapter: 4,
        startVerse: 16,
        endVerse: 22,
      },
    ],
    cultureContrast: {
      cultureLabel: "Estate Hoarding & Ethnic Exclusion",
      cultureView:
        "In ancient village economies, protecting family land and pure bloodline mattered above vulnerable foreign widows—taking on a Moabite heir seemed financial suicide.",
      scriptureLabel: "Costly ḥesed at the Gate (Ruth 4:6, 10, 17–22)",
      scriptureSubversion:
        "The narrator intentionally forgets the name of the estate-hoarding kinsman ('Mr. So-and-So') while engraving Boaz and Moabite Ruth forever inside the lineage of King David and Christ.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does the narrator withhold the closer relative's actual name in Ruth 4:1 ('turn aside, friend' / pǝlōnî ʾalmōnî) while closing with a 10-name genealogy ending in David?",
      options: [
        "To respect privacy customs at Bethlehem's gate so a disappointed relative would not suffer lasting shame among local elders",
        "To craft sharp literary irony where the man protecting his name vanishes unnamed while Boaz's costly loyalty anchors David's line",
        "To signal that the unnamed kinsman belonged to a foreign branch of the family without standing in Judah's official registry",
        "To keep the story focused on Naomi's grief by omitting minor legal details considered irrelevant to the closing family blessing",
      ],
      correctIndex: 1,
      explanation:
        
        "The Hebrew idiom pǝlōnî ʾalmōnî works like 'Mr. So-and-So.' Paired with the closing 10-name genealogy ending in David, it contrasts self-protective anonymity with kingdom-building covenant loyalty (ḥesed).",
      kind: "hermeneutics",
      connectionRef: "Matt 1:5–6",
    },
  },

  "adv-w6-hannah-song": {
    canonicalThread: {
      arcTitle: "The Great Reversal & First Royal 'Messiah'",
      nodes: [
        {
          ref: "1 Sam 2:1–10",
          stage: "Overture",
          summary: "Hannah's hymn introduces God's great reversal and names His coming royal 'Anointed' (Messiah).",
          isCurrent: true,
        },
        {
          ref: "2 Sam 22:2–4",
          stage: "Echo",
          summary: "David closes Samuel's story echoing Hannah's exact 'Rock' and 'horn of salvation' themes.",
        },
        {
          ref: "Ps 113:7–9",
          stage: "Liturgy",
          summary: "Israel's Passover Hallel celebrates the God who lifts the poor from ash heaps and seats the barren.",
        },
        {
          ref: "Luke 1:46–55",
          stage: "Fulfillment",
          summary: "Mary weaves Hannah's exact reversal lines into the Magnificat announcing Jesus.",
        },
      ],
    },
    movements: [
      {
        label: "No Rock Like Our God: Arrogance Silenced",
        fulfillmentTag: "Keynote warning against proud dynasties ahead (1 Sam 2:3)",
        tone: "gold",
        bookCode: "1SA",
        chapter: 2,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Great Reversal & the First Royal 'Anointed'",
        fulfillmentTag: "First royal mǝšîḥô ('Messiah') in Scripture; echoed in Luke 1:46–55",
        tone: "emerald",
        bookCode: "1SA",
        chapter: 2,
        startVerse: 6,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Shame-Based Status & Royal Propaganda",
      cultureView:
        "Barrenness carried crushing social shame, and ancient kings celebrated their own towering strength while crushing weak commoners underfoot.",
      scriptureLabel: "Lifting From the Ash Heap (1 Sam 2:7–10)",
      scriptureSubversion:
        "A small-town mother writes the royal anthem for all of 1–2 Samuel: God breaks proud bows, arms the weak, and exalts the horn of His humble Anointed King.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader treats 1 Samuel 2:1–10 as merely a private thank-you card about winning an argument with Peninnah. What clue in verse 10 shows Hannah's prayer has far wider canonical scope?",
      options: [
        "Verse 10 adapts a traditional harvest blessing honoring Israel's tribal elders as anointed guardians over the sanctuary gates",
        "Verse 10 reflects a later editorial refrain expressing gratitude solely for Samuel's future prophetic ministry inside Shiloh",
        "Verse 10 leaps from one answered birth to earth's ends and God's royal Anointed, long before Israel even crowns a king",
        "Verse 10 uses the phrase metaphorically to celebrate every humble Israelite parent who dedicates a child faithfully at the shrine",
      ],
      correctIndex: 2,
      explanation:
        
        "Placed intentionally at the front of Samuel (and paired with David's psalm in 2 Sam 22), Hannah's hymn acts as the theological overture for Israel's monarchy and Christ's upside-down kingdom—using mǝšîḥô ('His Anointed').",
      kind: "hermeneutics",
      connectionRef: "Luke 1:46–55",
    },
  },

  "adv-1sa-8-kingship": {
    canonicalThread: {
      arcTitle: "Earthly Kings Who 'Take' vs. the King Who Gives",
      nodes: [
        {
          ref: "Deut 17:14–15",
          stage: "Permission",
          summary: "Moses foresees kingship—stipulating the king must be God's choice, never pagan copycatting.",
        },
        {
          ref: "1 Sam 8:4–22",
          stage: "Crisis",
          summary: "Israel demands a king 'like all the nations,' rejecting YHWH's kingship despite Samuel's warnings.",
          isCurrent: true,
        },
        {
          ref: "Mark 10:42–45",
          stage: "Contrast",
          summary: "Jesus warns Gentile rulers lord power over people, whereas He came to serve and give His life.",
        },
        {
          ref: "Rev 19:16",
          stage: "Consummation",
          summary: "The risen Lamb returns wearing the rightful title 'King of kings and Lord of lords.'",
        },
      ],
    },
    movements: [
      {
        label: "The Fatal Motive: 'Like All the Nations'",
        fulfillmentTag: "God diagnoses it clearly: rejecting YHWH as King (v. 7)",
        tone: "terracotta",
        bookCode: "1SA",
        chapter: 8,
        startVerse: 4,
        endVerse: 9,
      },
      {
        label: "Samuel's Warning: 'He Will TAKE' Six Times",
        fulfillmentTag: "Inverted by Christ, who gives His life as ransom (Mark 10:45)",
        tone: "navy",
        bookCode: "1SA",
        chapter: 8,
        startVerse: 10,
        endVerse: 18,
      },
      {
        label: "Stubborn Demand & God's Sovereign Permission",
        tone: "gold",
        bookCode: "1SA",
        chapter: 8,
        startVerse: 19,
        endVerse: 22,
      },
    ],
    cultureContrast: {
      cultureLabel: "Empire Security & Standing Armies",
      cultureView:
        "Iron Age nations measured safety by centralized monarchs who taxed harvests, conscripted sons, and projected military prestige equal to their neighbors.",
      scriptureLabel: "God's Unique Rule vs. Royal Taking (1 Sam 8:7, 11–17)",
      scriptureSubversion:
        "Samuel pulls the curtain back on assimilation: trading God's distinctive leadership for a copycat king doesn't buy security—it buys conscription, taxation, and servitude.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: How do you harmonize Deuteronomy 17 (which permits a king) with 1 Samuel 8:7 (where God says requesting a king rejects Him)?",
      options: [
        "Deuteronomy 17 speaks solely of foreign rulers in neighboring kingdoms, whereas 1 Samuel 8 forbids monarchy inside Israel itself",
        "Samuel misreads God's permission as personal rejection until chapter twelve finally reconciles both texts around the harvest feast",
        "The two chapters reflect competing historical eras in which later scribes reconsidered whether centralized thrones honored covenant life",
        "The flaw was Israel's motive and model, craving a king like the nations to replace trust in God with visible control",
      ],
      correctIndex: 3,
      explanation:
        
        "Structure matters less than allegiance. Israel didn't seek a Torah-bound brother-king (Deut 17); they wanted a fashionable imperial champion 'like all the other nations,' trading God's invisible care for human 'taking.'",
      kind: "hermeneutics",
      connectionRef: "Mark 10:42–45",
    },
  },

  "adv-w6-obedience-sacrifice": {
    canonicalThread: {
      arcTitle: "Obedience Better Than Sacrifice",
      nodes: [
        {
          ref: "1 Sam 15:10–29",
          stage: "Keynote",
          summary: "Saul substitutes selective plunder and pious spin for listening to God's voice.",
          isCurrent: true,
        },
        {
          ref: "Hos 6:6",
          stage: "Prophets",
          summary: "Hosea echoes Samuel: God desires covenant loyalty (ḥesed) more than burnt offerings.",
        },
        {
          ref: "Mic 6:6–8",
          stage: "Justice Call",
          summary: "Micah contrasts thousands of rams with doing justice, loving mercy, and walking humbly.",
        },
        {
          ref: "Mark 12:33",
          stage: "Confirmation",
          summary: "Jesus affirms that wholehearted love outweighs all burnt offerings and sacrifices.",
        },
      ],
    },
    movements: [
      {
        label: "Monuments to Self & Bleating Excuses",
        fulfillmentTag: "Compromise always leaks noise beneath religious spin",
        tone: "terracotta",
        bookCode: "1SA",
        chapter: 15,
        startVerse: 10,
        endVerse: 16,
      },
      {
        label: "Listening Outranks Fat Rams (vv. 22–23)",
        fulfillmentTag: "DNA of Hebrew prophets (Hos 6:6; Amos 5:22; Mic 6:6–8)",
        tone: "gold",
        bookCode: "1SA",
        chapter: 15,
        startVerse: 17,
        endVerse: 23,
      },
      {
        label: "Managing Image vs. the Unchanging Glory of Israel",
        tone: "navy",
        bookCode: "1SA",
        chapter: 15,
        startVerse: 24,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Manipulative Sacrifice & Victory Stelae",
      cultureView:
        "Across the Levant, kings erected self-glorifying victory monuments and treated lavish sacrifices like celestial bribes that bought divine forgiveness after disobedience.",
      scriptureLabel: "Listening (šāmaʿ) Over Ritual Spin (1 Sam 15:12, 22–23)",
      scriptureSubversion:
        "YHWH cannot be bribed with leftover livestock. Samuel equates stubborn manipulation to divination—using religion as a tool to manage God instead of submitting to His Word.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Readers stumble over 1 Samuel 15:11 ('I regret that I made Saul king') beside verse 29 ('the Glory of Israel does not change His mind'). What careful reading holds both verses together?",
      options: [
        "Verse 11 voices genuine grief over Saul's folly, while verse 29 affirms God's unwavering integrity",
        "Verse 11 reports Samuel's personal disappointment in Saul, while verse 29 stresses God's timeless foreknowledge",
        "Verse 11 uses hyperbole for Israel's sudden change of mood, while verse 29 assures Saul kingship stays hereditary",
        "Verse 11 describes a temporary delay in the royal decree, while verse 29 seals the sentence finally at Gilgal",
      ],
      correctIndex: 0,
      explanation:
        
        "Hebrew covenant theology holds relational grief and moral constancy side by side: God truly responds to human choices (v. 11) yet never wavers, lies, or rescinds His righteous decree (v. 29).",
      kind: "hermeneutics",
      connectionRef: "Hos 6:6",
    },
  },

  "adv-w6-ark-jerusalem": {
    canonicalThread: {
      arcTitle: "God's Holy Presence Comes to Zion",
      nodes: [
        {
          ref: "Exod 25:14–15",
          stage: "Blueprint",
          summary: "Torah commands that the Ark be carried exclusively on poles borne by consecrated shoulders.",
        },
        {
          ref: "2 Sam 6:1–19",
          stage: "Procession",
          summary: "After a costly Philistine-style shortcut, David honors God's prescribed way with joyful dancing.",
          isCurrent: true,
        },
        {
          ref: "1 Chr 15:13",
          stage: "Clarification",
          summary: "David later admits openly: 'We did not inquire of Him about the prescribed way.'",
        },
        {
          ref: "John 1:14",
          stage: "Indwelling",
          summary: "The Word pitches His tent among us—bringing God's holy presence near with grace and truth.",
        },
      ],
    },
    movements: [
      {
        label: "The Ox-Cart Shortcut & Weight of Holiness",
        fulfillmentTag: "Copied Philistines (1 Sam 6:7) rather than Exod 25:14",
        tone: "terracotta",
        bookCode: "2SA",
        chapter: 6,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Blessing, Linen Ephod & Joyful Ascent",
        fulfillmentTag: "David lays aside royal ego to worship as humble servant",
        tone: "emerald",
        bookCode: "2SA",
        chapter: 6,
        startVerse: 9,
        endVerse: 15,
      },
      {
        label: "Michal's Cold Window vs. Shared Feast",
        tone: "gold",
        bookCode: "2SA",
        chapter: 6,
        startVerse: 16,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Dignity & Religious Convenience",
      cultureView:
        "Ancient monarchs projected aloof, untouchable dignity—and pagan priests happily transported cult statues on wheeled carts as convenient victory props.",
      scriptureLabel: "Prescribed Reverence & Undignified Joy (2 Sam 6:13–19)",
      scriptureSubversion:
        "God refuses Philistine shortcuts (ox-cart convenience), yet delights when Israel's king strips off pomp to dance in linen and share bread with every ordinary citizen.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Many readers feel Uzzah's death (2 Sam 6:6–7) was an arbitrary burst of anger over an innocent helper. Which cross-reference illuminates the exact covenant issue?",
      options: [
        "Joshua 3, which restricted movement of the Ark strictly to spring harvest seasons when the Jordan riverbanks remained low",
        "1 Chronicles 15 with Numbers 4, showing David placed the Ark on a Philistine-style cart instead of priestly carrying poles",
        "Exodus 25, which allowed only the high priest's eldest son to escort sacred furnishings whenever crossing open farmland",
        "Deuteronomy 12, which forbade relocating sanctuary objects outside Shiloh until a permanent stone temple stood in Jerusalem",
      ],
      correctIndex: 1,
      explanation:
        
        "Good intentions never replace God's Word. Uzzah died because the leaders copied Philistine convenience (1 Sam 6:7) and violated Torah instructions (1 Chr 15:13; Num 4:15), treating God's holy throne casually.",
      kind: "hermeneutics",
      connectionRef: "1 Chr 15:13",
    },
  },

  "adv-2sa-7-davidic": {
    canonicalThread: {
      arcTitle: "The Everlasting House of David",
      nodes: [
        {
          ref: "2 Sam 7:8–17",
          stage: "Oath",
          summary: "God flips David's temple offer upside down—promising David an eternal royal 'house' (dynasty).",
          isCurrent: true,
        },
        {
          ref: "Ps 89:3–4",
          stage: "Celebration",
          summary: "The Psalter enshrines the unbreakable oath to establish David's line forever.",
        },
        {
          ref: "Isa 9:6–7",
          stage: "Prophecy",
          summary: "A coming Child will reign on David's throne with justice and peace without end.",
        },
        {
          ref: "Luke 1:32–33",
          stage: "Fulfillment",
          summary: "Gabriel declares God will give Jesus the throne of His father David forever.",
        },
      ],
    },
    movements: [
      {
        label: "From Pasture to Name: Grace History Recapped",
        tone: "navy",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 8,
        endVerse: 11,
      },
      {
        label: "The Eternal Bayiṯ: Son, Discipline & 'Forever'",
        fulfillmentTag: "Near horizon: Solomon; eternal horizon: Jesus Christ (Luke 1:32–33)",
        tone: "gold",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 12,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Building Temples to Bind the Gods",
      cultureView:
        "In Ancient Near Eastern politics, victorious kings built grand cedar temples to secure a patron god's favor, anchoring their own fragile dynasty through reciprocity.",
      scriptureLabel: "God Builds David's House First (2 Sam 7:11, 16)",
      scriptureSubversion:
        "YHWH reverses patronage completely: David does not do God a favor by building a palace; God freely binds Himself by oath to build David an eternal dynasty out of pure ḥesed.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says 2 Samuel 7:14 ('when he does wrong, I will discipline him') makes it impossible for the passage to point to sinless Jesus. What prophetic reading pattern resolves this?",
      options: [
        "Nathan's promise addresses only Solomon's immediate temple building project, leaving later messianic claims purely poetic tributes",
        "The word forever denotes a stable dynasty lasting several centuries rather than guaranteeing an unbroken eternal royal reign",
        "Dual-horizon prophecy addresses disciplined Davidic sons like Solomon while fulfilling the forever oath in the righteous Son, Jesus",
        "Verse 14 describes the suffering of the innocent king bearing Israel's discipline rather than any literal moral stumbling in office",
      ],
      correctIndex: 2,
      explanation:
        
        "Classic OT covenant prophecy telescopes near and far horizons. Solomon built the stone temple and stumbled under discipline (1 Ki 11), while Gabriel reads 'forever' (ʿōlām, v. 16) as fulfilled in Jesus (Luke 1:32–33).",
      kind: "hermeneutics",
      connectionRef: "Luke 1:32–33",
    },
  },

  "adv-w6-nathan-parable": {
    canonicalThread: {
      arcTitle: "Truth to Power & Instant Restorative Grace",
      nodes: [
        {
          ref: "Exod 22:1",
          stage: "Law",
          summary: "Torah requires fourfold restitution for a stolen lamb—the very standard David pronounces.",
        },
        {
          ref: "2 Sam 12:1–15",
          stage: "Confrontation",
          summary: "Nathan disarms David's ego with a parable, announces guilt, and immediately grants forgiveness.",
          isCurrent: true,
        },
        {
          ref: "Ps 51:1–17",
          stage: "Confession",
          summary: "David pours out unmasked repentance asking the Creator for a brand-new heart.",
        },
        {
          ref: "1 John 1:9",
          stage: "Assurance",
          summary: "Confessing sin without spin meets God's faithful, immediate forgiveness and cleansing.",
        },
      ],
    },
    movements: [
      {
        label: "The Poor Man's Ewe Lamb: Self-Condemnation",
        fulfillmentTag: "Parable bypasses royal defensiveness to wake buried conscience",
        tone: "navy",
        bookCode: "2SA",
        chapter: 12,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "'You Are the Man!' — Exposing Despised Grace",
        fulfillmentTag: "Hidden sin strikes directly against God's Word (v. 9)",
        tone: "terracotta",
        bookCode: "2SA",
        chapter: 12,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Honest Confession & Instant Pardon",
        fulfillmentTag: "Guilt lifted immediately; earthly discipline remains (Ps 32:5)",
        tone: "emerald",
        bookCode: "2SA",
        chapter: 12,
        startVerse: 13,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Sanitized Imperial Annals",
      cultureView:
        "Egyptian, Assyrian, and Babylonian chronicles scrubbed royal failures and abuses completely—kings appeared flawless, immune to prophetic rebuke.",
      scriptureLabel: "Public Accountability & Mercy (2 Sam 12:7–13)",
      scriptureSubversion:
        "Israel canonized its greatest king's darkest crime alongside a fearless prophet who stood above the throne—proving God's Word governs kings and forgives honest confession instantly.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Looking at 2 Samuel 12:13–14, a skeptic concludes God didn't actually forgive David because painful consequences still followed. What biblical distinction corrects that view?",
      options: [
        "Forgiveness in verse 13 covered David's private confession alone, while verse 14 addressed separate public guilt before the army",
        "God's mercy awaited visible national fasting over several years before full spiritual reconciliation could finally take effect",
        "The wording reflects royal privilege under ancient law, sparing the throne while transferring civic penalty onto the wider household",
        "Eternal guilt and earthly consequence are distinct, so pardon came instantly even as tragic family fallout unfolded",
      ],
      correctIndex: 3,
      explanation:
        
        "Psalms 32 and 51 confirm David truly tasted full pardon the moment he stopped hiding—yet forgiving grace does not magically erase every real-world ripple of harm inflicted on others.",
      kind: "hermeneutics",
      connectionRef: "Ps 51:1–17",
    },
  },

  "adv-w6-1ch-16-praise": {
    canonicalThread: {
      arcTitle: "David's Three-Psalm Medley for a Fragile Remnant",
      nodes: [
        {
          ref: "1 Chr 16:7–36",
          stage: "Assembly",
          summary: "David weaves Psalms 105, 96, and 106 into one liturgy reminding returnees of covenant and mission.",
          isCurrent: true,
        },
        {
          ref: "Ps 105:1–15",
          stage: "Memory",
          summary: "Anchors fragile identity inside God's unbreakable oath to Abraham, Isaac, and Jacob.",
        },
        {
          ref: "Ps 96:1–13",
          stage: "Mission",
          summary: "Summons all nations and creation itself to rejoice because the Creator reigns.",
        },
        {
          ref: "Ps 106:47–48",
          stage: "Doxology",
          summary: "Closes with the enduring ḥesed refrain and the whole congregation's resounding 'Amen!'",
        },
      ],
    },
    movements: [
      {
        label: "Remember His Wonders (Ps 105:1–7)",
        fulfillmentTag: "Liturgical call launching full-time Ark worship",
        tone: "gold",
        bookCode: "1CH",
        chapter: 16,
        startVerse: 7,
        endVerse: 14,
      },
      {
        label: "Everlasting Covenant Protected (Ps 105:8–15)",
        fulfillmentTag: "Abraham → Isaac → Jacob oath endures through smallness",
        tone: "navy",
        bookCode: "1CH",
        chapter: 16,
        startVerse: 15,
        endVerse: 22,
      },
      {
        label: "Proclaim to All Nations & Creation (Ps 96)",
        fulfillmentTag: "Global mission replaces anxious post-exilic insularity",
        tone: "emerald",
        bookCode: "1CH",
        chapter: 16,
        startVerse: 23,
        endVerse: 33,
      },
      {
        label: "Enduring ḥesed & 'Amen!' Doxology (Ps 106)",
        fulfillmentTag: "Post-exilic rescue plea crowned by congregational worship",
        tone: "terracotta",
        bookCode: "1CH",
        chapter: 16,
        startVerse: 34,
        endVerse: 36,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Assimilation & Small-State Despair",
      cultureView:
        "Under Persian dominance, tiny post-exilic Judea felt insignificant—tempted either to hoard tribal boundaries or lose faith beside Babylon's grand temples.",
      scriptureLabel: "Missionary Orchestra of Hope (1 Chr 16:23–36)",
      scriptureSubversion:
        "The Chronicler sets the nations inside YHWH's choir: local idols are worthless nothingness (v. 26), while Israel's small worshipping community belongs to a cosmic anthem calling the whole earth home.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does the Chronicler insert a rescue prayer ('gather and deliver us from the nations', v. 35) inside David's joyful Ark dedication song?",
      options: [
        "Writing for post-exilic returnees, he weaves three psalms together so David's liturgy speaks directly into their ongoing restoration",
        "He preserves an alternate court tradition assuming David foresaw Assyrian captivity generations before the divided monarchy began",
        "He adds a generic liturgical closing used at every annual harvest feast whenever neighboring border tribes threatened Judah",
        "He quotes verse 35 purely as a poetic reminder of Israel's wandering years before David finally settled peacefully inside Jerusalem",
      ],
      correctIndex: 0,
      explanation:
        
        "Recognizing the Chronicler's post-exilic audience illuminates the mashup: memory of covenant (Ps 105) + global witness (Ps 96) + enduring mercy and gathering plea (Ps 106) re-center a fragile remnant.",
      kind: "hermeneutics",
      connectionRef: "Ps 96:1–13",
    },
  },

  "adv-psalm-2-royal": {
    canonicalThread: {
      arcTitle: "Heaven's Enthroned Son & Refuge",
      nodes: [
        {
          ref: "2 Sam 7:14",
          stage: "Promise",
          summary: "God pledges a unique father-son relationship with David's royal heir.",
        },
        {
          ref: "Ps 2:1–12",
          stage: "Coronation",
          summary: "Nations plot in vain while heaven enthrones the Anointed Son and calls rulers to refuge.",
          isCurrent: true,
        },
        {
          ref: "Acts 4:25–28",
          stage: "Cross Lens",
          summary: "The early church prays Psalm 2 recognizing Herod, Pilate, and Gentiles fulfilling God's plan.",
        },
        {
          ref: "Acts 13:33",
          stage: "Resurrection",
          summary: "Paul cites 'Today I have begotten You' as triumphantly fulfilled in Jesus' resurrection.",
        },
      ],
    },
    movements: [
      {
        label: "Raging Nations & Empty Conspiracies",
        fulfillmentTag: "Seen fulfilled against Jesus in Acts 4:25–28",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Heaven Laughs & Installs Zion's King",
        tone: "navy",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 4,
        endVerse: 6,
      },
      {
        label: "Royal Decree: 'You Are My Son'",
        fulfillmentTag: "Proclaimed at baptism (Mark 1:11) & resurrection (Acts 13:33)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 7,
        endVerse: 9,
      },
      {
        label: "Kiss the Son: Refuge Before Judgment",
        fulfillmentTag: "Matches Ps 1's 'Blessed' bookend to open the Psalter",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 10,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Revolts & Vassal Brinkmanship",
      cultureView:
        "When an ANE king died, vassal nations routinely scrambled to snap treaty cords and topple the untested young successor through raw coalition force.",
      scriptureLabel: "Unbothered Sovereignty & Mercy Offer (Ps 2:4, 12)",
      scriptureSubversion:
        "Human empire-building looks laughable from heaven—yet the true King ends not with blind annihilation, but with an urgent mercy invitation: 'Blessed are all who take refuge in Him.'",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone claims 'Today I have begotten You' in Psalm 2:7 means God the Son was a created being who did not exist before a literal birthday. How does biblical royal-adoption language and Acts 13:33 correct that?",
      options: [
        "It speaks figuratively of Israel's rebirth from Egyptian slavery, marking the day the nation received its written covenant charter",
        "In coronation liturgy it declares royal enthronement, and Acts applies it to Jesus' resurrection vindication as eternal Son",
        "It celebrates the morning David conquered Jerusalem from the Jebusites, signaling the official beginning of his Judean dynasty",
        "It uses poetic language for spiritual adoption open to every righteous Israelite ruler who obeys Torah faithfully without exception",
      ],
      correctIndex: 1,
      explanation:
        
        "Psalm 2:7 echoes the ANE royal-decree formula (cf. 2 Sam 7:14) signifying public enthronement. Acts 13:33 confirms Jesus didn't begin existing then—He was vindicated and crowned in glory at His resurrection.",
      kind: "hermeneutics",
      connectionRef: "Acts 13:33",
    },
  },

  "adv-psa-8-son-of-man": {
    canonicalThread: {
      arcTitle: "Humanity's Lost Crown Reclaimed by Jesus",
      nodes: [
        {
          ref: "Gen 1:26–28",
          stage: "Vocation",
          summary: "God appoints image-bearing humanity as royal stewards over His good creation.",
        },
        {
          ref: "Ps 8:1–9",
          stage: "Wonder",
          summary: "Beneath blazing stars, David marvels that God crowns fragile humans with glory and honor.",
          isCurrent: true,
        },
        {
          ref: "Matt 21:16",
          stage: "Praise",
          summary: "Jesus quotes v. 2 to defend children's joyful shouts silencing cynical critics.",
        },
        {
          ref: "Heb 2:6–9",
          stage: "Fulfillment",
          summary: "We don't yet see all things under humanity—'but we see Jesus,' crowned after tasting death.",
        },
      ],
    },
    movements: [
      {
        label: "Majestic Name & Praise From Infants",
        fulfillmentTag: "Cited on Palm Sunday silencing critics (Matt 21:16)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 8,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Starlit Humility & Crowned Dominion",
        fulfillmentTag: "Read christologically in Heb 2:6–9 & 1 Cor 15:27",
        tone: "navy",
        bookCode: "PSA",
        chapter: 8,
        startVerse: 3,
        endVerse: 8,
      },
      {
        label: "Closing Doxology: Majestic Earth-Wide Name",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 8,
        startVerse: 9,
        endVerse: 9,
      },
    ],
    cultureContrast: {
      cultureLabel: "Babylonian Mud-Slave Myths",
      cultureView:
        "Mesopotamian myths (like Atrahasis and Enuma Elish) claimed humans were crafted from rebel god-blood and clay merely as disposable laborers feeding lazy deities.",
      scriptureLabel: "Crowned Image-Bearers (Ps 8:4–6)",
      scriptureSubversion:
        "Looking at the infinite night sky, David concludes the exact opposite: tiny fragile humans are crowned with royal honor and dignity to steward God's household under His majestic name.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: If Genesis 3 fractured human dominion and history looks full of suffering, why does Hebrews 2:6–9 still quote Psalm 8 triumphantly?",
      options: [
        "Hebrews treats Psalm 8 strictly as an idealized portrait of pre-fall Eden that no longer applies meaningfully to present history",
        "Hebrews argues human dominion already functions smoothly wherever faithful communities practice wise stewardship across the earth",
        "Hebrews admits we do not yet see everything subjected, pointing to Jesus as the true Representative Human wearing the crown",
        "Hebrews reinterprets the psalm's imagery as referring solely to angelic rulers administering cosmic order above earthly affairs",
      ],
      correctIndex: 2,
      explanation:
        
        "Reading Psalm 8 in the full canon keeps realism and hope united: Jesus briefly became lower than angels to taste death for everyone, and now wears humanity's restored crown (Heb 2:6–9).",
      kind: "hermeneutics",
      connectionRef: "Heb 2:6–9",
    },
  },

  "adv-psa-16-holy-one": {
    canonicalThread: {
      arcTitle: "The Holy One Undefeated by Sheol",
      nodes: [
        {
          ref: "Ps 16:1–11",
          stage: "Confidence",
          summary: "David treasures God as his portion and trusts His Holy One will not see decay.",
          isCurrent: true,
        },
        {
          ref: "Acts 2:25–32",
          stage: "Pentecost",
          summary: "Peter points toward David's intact tomb to prove v. 10 foretold Jesus' resurrection.",
        },
        {
          ref: "Acts 13:35–37",
          stage: "Mission",
          summary: "Paul echoes the exact argument in Pisidian Antioch: David decayed, Christ did not.",
        },
        {
          ref: "1 Cor 15:20–23",
          stage: "Firstfruits",
          summary: "Jesus' victory over death guarantees the joyful path of life for all who belong to Him.",
        },
      ],
    },
    movements: [
      {
        label: "No Good Apart From God: Rejecting Rival Altars",
        tone: "navy",
        bookCode: "PSA",
        chapter: 16,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "God Himself as Portion & Counselor",
        fulfillmentTag: "Reverses transactional religion: God is the reward itself",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 16,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Path of Life Beyond Sheol's Decay",
        fulfillmentTag: "Apostolic empty-tomb proof (Acts 2:29–31; 13:35–37)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 16,
        startVerse: 9,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Transaction & Hopeless Underworld",
      cultureView:
        "Surrounding cultures offered libations to appease gods for crops—and pictured the afterlife as a gloomy, inescapable dust-pit with zero joy left.",
      scriptureLabel: "God as Treasure & Eternal Pleasures (Ps 16:2, 10–11)",
      scriptureSubversion:
        "David refuses blood-libations to idols because God isn't a vendor—He is the inheritance. And His presence breaks the gloom of Sheol with everlasting fullness of joy.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone argues Peter stretched Psalm 16:10 unfairly at Pentecost because David was only talking about surviving a close call in battle. How does Peter defend his apostolic reading?",
      options: [
        "Peter claims David's psalm contained a hidden secondary code unrelated to David's own historical trust during life-threatening trials",
        "Peter relies primarily on Greek phrasing rather than Hebrew meaning, adapting a battlefield prayer to match the Easter message",
        "Peter argues the entire Psalter speaks exclusively of the Messiah's ministry without describing genuine experiences of ancient kings",
        "Peter notes David's tomb held decayed remains, so the prophet-king's words exceeded himself to foresee Messiah's resurrection",
      ],
      correctIndex: 3,
      explanation:
        
        "Peter respects history first (David died and was buried), then reads David's psalm through the covenant oath (2 Sam 7) and empty tomb: God's ultimate 'Holy One' could not stay locked in decay.",
      kind: "hermeneutics",
      connectionRef: "Acts 2:25–32",
    },
  },

  "adv-w6-psa-19-skies-torah": {
    canonicalThread: {
      arcTitle: "Two Books: Wordless Sky & Speaking Scroll",
      nodes: [
        {
          ref: "Gen 1:14–19",
          stage: "Day 4",
          summary: "Sun, moon, and stars serve as created signs marking seasons—never rival deities.",
        },
        {
          ref: "Ps 19:1–14",
          stage: "Two Books",
          summary: "The skies testify to El's glory, while YHWH's Torah revives the soul and exposes hidden faults.",
          isCurrent: true,
        },
        {
          ref: "Rom 1:20",
          stage: "General Witness",
          summary: "Paul affirms creation broadcasts God's eternal power and divine nature visibly to all.",
        },
        {
          ref: "Rom 10:18",
          stage: "Global Sound",
          summary: "Paul borrows Ps 19:4's cosmic reach to describe the Gospel voice echoing everywhere.",
        },
      ],
    },
    movements: [
      {
        label: "Book of Creation: El's Silent Symphony",
        fulfillmentTag: "Demotes the sun from pagan deity to joyful athlete (Rom 1:20)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Book of Scripture: YHWH's Soul-Reviving Torah",
        fulfillmentTag: "Divine name shifts from El (1×) to personal YHWH (7×)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "Humble Prayer: Hidden Faults & Rock-Redeemer",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 12,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Sun-God Worship (Shamash & Ra)",
      cultureView:
        "Mesopotamian hymns praised Shamash the sun-god as the supreme heavenly judge governing justice and cosmic order.",
      scriptureLabel: "The Sun as Creature-Runner (Ps 19:4–6)",
      scriptureSubversion:
        "David playfully strips divinity from the blazing sun—demoting it to a beaming bridegroom/athlete running along a track inside the tent that YHWH pitched—and reserves moral wisdom exclusively for God's spoken Word.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What vital theological danger does keeping both halves of Psalm 19 together (vv. 1–6 and vv. 7–14) protect us from?",
      options: [
        "Thinking starry skies alone replace Scripture's covenant revelation, or despising creation as irrelevant to God's glory",
        "Treating the psalm as an early science textbook describing sunrise mechanics rather than honoring its liturgical poetry",
        "Limiting God's moral instruction strictly to temple scrolls while ignoring His enduring testimony embedded across creation",
        "Assuming poetic praise of Torah implies strict merit-based obedience can restore the soul apart from covenant forgiveness",
      ],
      correctIndex: 0,
      explanation:
        
        "The divine name shift—El (Creator) in vv. 1–6 to YHWH (Covenant Redeemer) seven times in vv. 7–14—unites general revelation (sky) with special revelation (Scripture). Only the latter restores the soul.",
      kind: "hermeneutics",
      connectionRef: "Rom 1:20",
    },
  },

  "adv-psalm-22-cross": {
    canonicalThread: {
      arcTitle: "From Forsaken Cry to Worldwide Praise",
      nodes: [
        {
          ref: "Ps 22:1–31",
          stage: "Lament → Triumph",
          summary: "The righteous sufferer moves from mocking encirclement straight into global family worship.",
          isCurrent: true,
        },
        {
          ref: "Mark 15:34",
          stage: "Cross Cry",
          summary: "Jesus cries verse 1 aloud in Aramaic—summoning the entire psalm from agony to victory.",
        },
        {
          ref: "John 19:30",
          stage: "Accomplished",
          summary: "'It is finished!' (tetelestai) resonates with v. 31's victorious closing: 'He has done it!'",
        },
        {
          ref: "Heb 2:12",
          stage: "Resurrection Song",
          summary: "Hebrews places v. 22 directly on the risen Jesus' lips praising God among His brothers.",
        },
      ],
    },
    movements: [
      {
        label: "Forsaken Cry & Ancestral Trust",
        fulfillmentTag: "Line 1 summons the whole psalm from the cross (Mark 15:34)",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 1,
        endVerse: 11,
      },
      {
        label: "Encircled, Pierced & Stripped by Lots",
        fulfillmentTag: "Vivid Passion echoes (Matt 27:35; John 19:24)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 12,
        endVerse: 21,
      },
      {
        label: "Deliverance Shouted in the Great Assembly",
        fulfillmentTag: "Quoted as Christ's victory hymn (Heb 2:12)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 22,
        endVerse: 26,
      },
      {
        label: "Global Feast & 'He Has Done It!'",
        fulfillmentTag: "All nations turn; echoes 'It is finished' (John 19:30)",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 27,
        endVerse: 31,
      },
    ],
    cultureContrast: {
      cultureLabel: "Crucifixion as Ultimate Shame & Silence",
      cultureView:
        "Roman society treated public execution and stripped garments as total erasure—a victim abandoned by gods, mocking every hope of legacy.",
      scriptureLabel: "Suffering That Births Global Worship (Ps 22:22–31)",
      scriptureSubversion:
        "Psalm 22 flips the world's shame verdict upside down: the mocked, pierced sufferer is vindicated by God—turning agony into a worldwide feast reaching generations yet unborn.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Readers often stop at Psalm 22:1 on the cross and assume Jesus surrendered to hopeless atheistic despair. What first-century Jewish reading practice overturns that misread?",
      options: [
        "Jesus voices genuine momentary loss of hope during exhaustion before recovering confidence in His Father later in the afternoon",
        "Quoting a psalm's opening line summoned the whole poem, culminating here in rescue and global praise across the nations",
        "The line reflects an Aramaic proverb common among Galilean teachers whenever innocent people endured unjust local verdicts",
        "Matthew selects only the opening sorrowful phrase to contrast Christ's despair sharply against the triumphant prayers of martyrs",
      ],
      correctIndex: 1,
      explanation:
        
        "In oral culture without chapter numbers, quoting a psalm's opening line ('incipit') stands for the whole song. Jesus still prays 'My God, My God'—entering genuine suffering while trusting the Father's vindication in vv. 22–31 ('He has done it').",
      kind: "hermeneutics",
      connectionRef: "Heb 2:12",
    },
  },

  "adv-w6-psa-24-holy-hill": {
    canonicalThread: {
      arcTitle: "The King of Glory Enters the Gates",
      nodes: [
        {
          ref: "Ps 22:1",
          stage: "Cross (Trilogy 1)",
          summary: "The Good Shepherd lays down His life amid mocking enemies.",
        },
        {
          ref: "Ps 23:1–6",
          stage: "Care (Trilogy 2)",
          summary: "The Living Shepherd guides His flock through dark valleys to a banquet table.",
        },
        {
          ref: "Ps 24:1–10",
          stage: "Crown (Trilogy 3)",
          summary: "The King of Glory ascends Zion's hill, summoning ancient gates to open wide.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:11–16",
          stage: "Return",
          summary: "Heaven's gates open wide as the victorious Warrior-King rides forth in glory.",
        },
      ],
    },
    movements: [
      {
        label: "Cosmic Ownership Over Chaos Seas",
        fulfillmentTag: "YHWH anchors creation effortlessly without rival myths",
        tone: "navy",
        bookCode: "PSA",
        chapter: 24,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Clean Hands & Pure Heart: Climbing Zion",
        fulfillmentTag: "Integrity replaces hollow ritual; Christ alone ascends sinlessly",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 24,
        startVerse: 3,
        endVerse: 6,
      },
      {
        label: "Lift Up Your Heads: King of Glory Procession",
        fulfillmentTag: "Sung by the early church of Christ's ascension",
        tone: "gold",
        bookCode: "PSA",
        chapter: 24,
        startVerse: 7,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Chaos Sea Monsters & Ritual Bribes",
      cultureView:
        "ANE temple myths portrayed gods barely subduing watery chaos—and assumed wealthy donors bought privileged temple access with lavish animal sacrifices.",
      scriptureLabel: "Effortless Creator & Ethical Purity (Ps 24:2–6)",
      scriptureSubversion:
        "YHWH calmly owns the earth founded atop the seas—and asks worshipers not for status or silver, but for clean hands, an honest heart, and a face-seeking spirit.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What canonical insight emerges when we read Psalms 22, 23, and 24 together instead of isolating Psalm 24:10 as a standalone victory chant?",
      options: [
        "They preserve three stages of David's private career written in strict chronological sequence from outlaw flight to coronation",
        "They move intentionally from personal lament toward communal liturgy without implying any unified messianic or royal arc",
        "They form a deliberate Shepherd-King trilogy moving from cross to guiding care and finally to glorious ascension and reign",
        "They group psalms that share common musical instruments rather than reflecting theological progression across the editors' arrangement",
      ],
      correctIndex: 2,
      explanation:
        
        "Canonical placement adds melody. The Psalter editors arranged Psalms 22–24 so readers see the Suffering Shepherd (Ps 22) become the Guiding Shepherd (Ps 23) and the reigning King of Glory (Ps 24).",
      kind: "hermeneutics",
      connectionRef: "Ps 23:1–6",
    },
  },

  "adv-w6-psa-42-43-lament": {
    canonicalThread: {
      arcTitle: "Honest Lament Preaching Truth to the Soul",
      nodes: [
        {
          ref: "Ps 42:1–11",
          stage: "Exile Ache",
          summary: "Cut off from Zion beside Hermon's waterfalls, the psalmist wrestles grief with truth.",
          isCurrent: true,
        },
        {
          ref: "Lam 3:21–24",
          stage: "Same Habit",
          summary: "Amid Jerusalem's rubble, Jeremiah intentionally calls God's steadfast mercies to mind.",
        },
        {
          ref: "Matt 26:38",
          stage: "Shared Sorrow",
          summary: "In Gethsemane Jesus echoes Ps 42's exact lament: 'My soul is overwhelmed with sorrow.'",
        },
        {
          ref: "Heb 4:15–16",
          stage: "Sympathy",
          summary: "Because Christ entered deep distress, lamenters approach the throne of grace boldly.",
        },
      ],
    },
    movements: [
      {
        label: "Stanza 1: Panting for God & Past Joy (Refrain 1)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Stanza 2: Hermon Waterfalls & Day/Night Song (Refrain 2)",
        fulfillmentTag: "24-hour covenant care: ḥesed by day, song by night",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 42,
        startVerse: 6,
        endVerse: 11,
      },
      {
        label: "Stanza 3: Send Light & Truth Home (Refrain 3)",
        fulfillmentTag: "United with Ps 42 as one continuous 3-stanza poem",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 43,
        startVerse: 1,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stoic Suppression or Fatalistic Despair",
      cultureView:
        "Ancient stoicism treated weeping as shameful weakness, while despairing pagans saw distant fate as deaf to human tears.",
      scriptureLabel: "Lament as Courageous Worship (Ps 42:3, 5, 11; 43:5)",
      scriptureSubversion:
        "Nearly a third of the Psalter is honest lament. The Korahite poet refuses fake smiles—bringing raw tears straight to God while gently preaching future hope back to his own downcast soul.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone teaches that Psalms 42–43 prove feeling depressed or crying 'Why have You forgotten me?' is a sinful failure of faith. How do Scripture's structure and Matt 26:38 refute that?",
      options: [
        "The psalm treats prolonged sorrow mainly as a temporary consequence of neglecting annual pilgrimage feasts at Jerusalem's sanctuary",
        "The refrain urges worshippers to silence honest questions quickly so melancholy will not discourage surrounding temple pilgrims",
        "Psalms 42 and 43 trace a shift from misplaced earthly grief toward detached calm unaffected by memory or outward hardship",
        "God canonized these honest tears in Israel's hymnbook, and Jesus adopted their words in Gethsemane, modeling hope-filled lament",
      ],
      correctIndex: 3,
      explanation:
        
        "Notice the three-time refrain ('Put your hope in God'). Biblical faith doesn't deny heavy grief; Jesus Himself echoes the psalm in Matt 26:38, refusing to let sorrow have the final word without bringing it honestly before God.",
      kind: "hermeneutics",
      connectionRef: "Matt 26:38",
    },
  },

  "adv-psa-45-wedding": {
    canonicalThread: {
      arcTitle: "The Divine Bridegroom-King",
      nodes: [
        {
          ref: "Ps 45:1–9",
          stage: "Royal Hymn",
          summary: "A glittering wedding song erupts beyond mortal limits: 'Your throne, O God, will last forever.'",
          isCurrent: true,
        },
        {
          ref: "Isa 54:5",
          stage: "Prophecy",
          summary: "Israel's Maker explicitly names Himself the tender Husband of His redeemed people.",
        },
        {
          ref: "Heb 1:8–9",
          stage: "Deity Proof",
          summary: "Hebrews cites Ps 45:6–7 verbatim as the Father addressing the Son as 'O God.'",
        },
        {
          ref: "Rev 19:7–9",
          stage: "Wedding Feast",
          summary: "The story climaxes at the joyous marriage supper of the Lamb and His radiant Bride.",
        },
      ],
    },
    movements: [
      {
        label: "A Noble Theme: The King's Grace-Filled Lips",
        tone: "gold",
        bookCode: "PSA",
        chapter: 45,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Warrior for Truth, Humility & Justice",
        tone: "navy",
        bookCode: "PSA",
        chapter: 45,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "'Your Throne, O God': Spiced Wedding Glory",
        fulfillmentTag: "Explicitly applied to Jesus Christ (Heb 1:8–9)",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 45,
        startVerse: 6,
        endVerse: 9,
      },
    ],
    cultureContrast: {
      cultureLabel: "Flattering Court Epithalamia",
      cultureView:
        "ANE royal wedding odes flattered kings with hyperbolic praise for conquest, wealth, and fertility—usually ignoring ethical righteousness entirely.",
      scriptureLabel: "Justice-Loving Divine Bridegroom (Ps 45:4, 6–7)",
      scriptureSubversion:
        "The psalmist crowns his King for humility, truth, and righteousness—then speaks words too vast for any mere descendant of David until the Father speaks them over the incarnate Son.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: A skeptical reader argues Hebrews 1:8 misuses Psalm 45 because an ancient court singer originally sang it at a human Davidic king's wedding. How does biblical typology explain this?",
      options: [
        "Royal psalms praised Davidic kings as God's earthly representatives, yet the eternal throne language overflowed every human monarch",
        "Hebrews treats the wedding setting purely as a later misunderstanding, arguing the psalm never actually addressed an Israelite king",
        "The wording O God functions strictly as polite exaggeration common in Mesopotamian court odes with no deeper theological intent",
        "Hebrews borrows a familiar royal hymn mainly as rhetorical illustration without claiming it truly anticipated the Messiah's nature",
      ],
      correctIndex: 0,
      explanation:
        
        "In OT typology, real historical occasions (a Davidic wedding) cast real prophetic shadows. Notice the Trinitarian glimmer in v. 7 ('God, Your God, has set You above Your companions')—fulfilled seamlessly in Father and Son (Heb 1:8).",
      kind: "hermeneutics",
      connectionRef: "Heb 1:8–9",
    },
  },

  "adv-w6-psa-51-contrite": {
    canonicalThread: {
      arcTitle: "Bārāʾ: New Creation Inside a Broken Heart",
      nodes: [
        {
          ref: "Gen 1:1",
          stage: "Creation Verb",
          summary: "Bārāʾ marks God's exclusive power to bring brand-new reality out of nothing.",
        },
        {
          ref: "2 Sam 12:13",
          stage: "Catalyst",
          summary: "Confronted by Nathan, David confesses plainly without spin and receives pardon.",
        },
        {
          ref: "Ps 51:1–19",
          stage: "Repentance",
          summary: "David pleads for hyssop cleansing and asks the Creator to bārāʾ a pure heart within him.",
          isCurrent: true,
        },
        {
          ref: "2 Cor 5:17",
          stage: "New Creation",
          summary: "In Christ the old passes away—every forgiven sinner becomes a brand-new creation.",
        },
      ],
    },
    movements: [
      {
        label: "Mercy Appeal & Honest Ownership of Sin",
        fulfillmentTag: "Rests strictly on covenant ḥesed, never royal merit",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Hyssop Cleansing & 'Create' (bārāʾ) a Pure Heart",
        fulfillmentTag: "Echoes Passover hyssop (Exod 12:22) and Gen 1:1 creation",
        tone: "gold",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Forgiven Teachers & the Broken Heart Sacrifice",
        fulfillmentTag: "True worship posture God never despises (v. 17)",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Restored Zion & Whole-Hearted Offerings",
        tone: "navy",
        bookCode: "PSA",
        chapter: 51,
        startVerse: 18,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Penance Rituals & Image-Washing",
      cultureView:
        "Ancient penitential prayers often blamed mysterious demons, minimized guilt, or tried to pay off angry gods with hefty animal bribes and magical incantations.",
      scriptureLabel: "Total Ownership & Contrite Heart (Ps 51:4, 10, 17)",
      scriptureSubversion:
        "David offers zero excuses and zero bargains. He begs the Creator Himself to perform a Genesis 1 miracle on his conscience—declaring a humbled, contrite heart the one sacrifice God rushes to accept.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Critics claim David minimized his devastating abuse of Bathsheba and murder of Uriah when he prayed 'Against You, You only, have I sinned' (Ps 51:4). What Hebrew nuance corrects that charge?",
      options: [
        "The phrase reflects ancient legal language distinguishing offenses against a royal family from ordinary disputes between neighbors",
        "It uses covenantal focus language because every sin against a neighbor ultimately strikes first against God's own image",
        "The psalm addresses private doubt during prayer rather than directly referencing the public events recorded in 2 Samuel eleven",
        "David uses poetic exaggeration to stress personal guilt while intending to settle human restitution separately after the psalm ends",
      ],
      correctIndex: 1,
      explanation:
        
        "Verse 14 literally cries 'deliver me from bloodguilt'—confirming David knows he crushed real people (Bathsheba and Uriah). Yet his deepest realization is that every wound inflicted on a neighbor also defies the holy God whose image they bear.",
      kind: "hermeneutics",
      connectionRef: "2 Sam 12:13",
    },
  },

  "adv-w6-psa-68-ascension": {
    canonicalThread: {
      arcTitle: "The Cloud-Rider's Triumph & Ascension Gifts",
      nodes: [
        {
          ref: "Num 10:35",
          stage: "Battle Cry",
          summary: "Moses lifts the Ark praying: 'Arise, O LORD! May Your enemies be scattered!'",
        },
        {
          ref: "Ps 68:1–19",
          stage: "Triumph March",
          summary: "The Cloud-Rider marches from Sinai to Zion defending orphans and ascending with gifts.",
          isCurrent: true,
        },
        {
          ref: "Eph 4:8–10",
          stage: "Ascension",
          summary: "Paul applies v. 18 to the risen Christ ascending on high and pouring gifts onto His church.",
        },
        {
          ref: "Rev 1:7",
          stage: "Final Coming",
          summary: "The true Rider of the clouds returns visibly in triumph to renew creation.",
        },
      ],
    },
    movements: [
      {
        label: "Cloud-Rider Arises for Orphans & Widows",
        fulfillmentTag: "Reclaims Baal's title exclusively for YHWH (v. 4)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 68,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Sinai Rain, Scattered Kings & Silent Doves",
        fulfillmentTag: "Echoes Deborah's victory song (Judg 5:4–5)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 68,
        startVerse: 7,
        endVerse: 14,
      },
      {
        label: "Mount Zion Chosen & Burden-Bearing King",
        fulfillmentTag: "V. 18 reshaped for Christ's ascension gifts (Eph 4:8)",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 68,
        startVerse: 15,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Baal 'Rider of the Clouds' & Imperial Spoils",
      cultureView:
        "Ugaritic epics praised Baal as the warrior cloud-rider—while human conquerors paraded captive slaves and kept plunder strictly for royal palaces.",
      scriptureLabel: "Defender of the Weak Who Gives (Ps 68:4–6, 18–19)",
      scriptureSubversion:
        "YHWH strips Baal of his cloud-chariot title—and places orphans, widows, and lonely exiles at the front of His parade, carrying His people's daily burdens instead of piling tribute on them.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Readers notice a shift from Psalm 68:18 ('You received gifts from people') to Paul's citation in Ephesians 4:8 ('He gave gifts to people'). How does understanding targumic/royal triumph context clarify Paul's move?",
      options: [
        "Paul quotes an alternate Hebrew scroll no longer preserved while leaving the traditional reading of royal tribute largely unresolved",
        "Paul adapts the verse freely as a loose spiritual motto without intending to echo the ancient context of Psalm 68's victory march",
        "Paul reverses the verb solely to contrast Christ's humble ministry sharply against the harsh taxation imposed by earthly kings",
        "A conquering king receives tribute only to distribute spoils generously, so Paul unveils the full direction of Christ's ascension victory",
      ],
      correctIndex: 3,
      explanation:
        
        "Even ancient Jewish Aramaic Targums rendered Ps 68:18 as 'you gave gifts.' In ancient royal triumphs a generous victor (compare v. 19) shares conquest blessings with His entire household—which Jesus does at Pentecost (Eph 4:8).",
      kind: "hermeneutics",
      connectionRef: "Eph 4:8–10",
    },
  },

  "adv-psa-72-royal-justice": {
    canonicalThread: {
      arcTitle: "From Sea to Sea: Abraham's Blessing on David's Throne",
      nodes: [
        {
          ref: "Gen 12:3",
          stage: "Abrahamic Oath",
          summary: "God promises every family on earth will be blessed through Abraham's offspring.",
        },
        {
          ref: "Ps 72:1–19",
          stage: "Royal Charter",
          summary: "The ideal King champions the crushed, receives global tribute, and carries Gen 12:3 worldwide.",
          isCurrent: true,
        },
        {
          ref: "Matt 2:11",
          stage: "Magi Echo",
          summary: "Eastern wise men bow with gold and gifts—previewing Tarshish, Sheba, and Seba.",
        },
        {
          ref: "Rev 21:24–26",
          stage: "New Earth",
          summary: "The kings of the earth bring their splendor joyfully into the city of the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Justice That Falls Like Rain on Mown Grass",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 72,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Sea to Sea: Tarshish, Sheba & Seba Bow",
        fulfillmentTag: "Anticipates the Magi's tribute to Christ (Matt 2:11)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 72,
        startVerse: 8,
        endVerse: 11,
      },
      {
        label: "Precious Blood of the Poor & Gen 12:3 Blessing",
        fulfillmentTag: "Unites David's throne directly to Abraham's global promise",
        tone: "navy",
        bookCode: "PSA",
        chapter: 72,
        startVerse: 12,
        endVerse: 17,
      },
      {
        label: "Book II Doxology: Whole Earth Filled With Glory",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 72,
        startVerse: 18,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Monumental Power & Disposable Labor",
      cultureView:
        "Imperial greatness was measured by towering monuments, vast tax ledgers, and cheap conscripted labor—the blood of peasants barely counted in royal annals.",
      scriptureLabel: "Rescue Measured by the Weak (Ps 72:4, 12–14)",
      scriptureSubversion:
        "In God's kingdom report card, royal glory rises when the oppressor is crushed, the needy are rescued, and poor people's blood is treated as infinitely precious in the King's sight.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Since Psalm 72 bears the heading 'Of Solomon,' some readers conclude its promises failed completely because Solomon's empire split and collapsed in tyranny. How does canonical context answer that?",
      options: [
        "The heading dedicates the song strictly to Solomon's early reign, meaning later division shows history outgrowing prayer",
        "The royal promises describe idealized wishes offered at coronations without expecting literal fulfillment from monarchs",
        "Book II closes with a kingdom vision too pure and global for Solomon, pointing forward to the righteous Messiah-King",
        "The psalm functions primarily as a civic guide urging Judah's judges to imitate Solomon's foreign trade alliances",
      ],
      correctIndex: 2,
      explanation:
        
        "Notice the phrasing in Ps 72:17: 'All nations will be blessed through him'—quoting Gen 12:3. Every earthly king falls short (1 Ki 12), leaving Psalm 72 glowing as a messianic portrait fulfilled in Christ.",
      kind: "hermeneutics",
      connectionRef: "Matt 2:11",
    },
  },

  "adv-psa-73-asaph": {
    canonicalThread: {
      arcTitle: "Envy Cured by the Sanctuary Lens",
      nodes: [
        {
          ref: "Job 21:7–15",
          stage: "Same Tension",
          summary: "Job wrestles painfully with the same puzzle: why do arrogant mockers prosper carefree?",
        },
        {
          ref: "Ps 73:1–28",
          stage: "Sanctuary Pivot",
          summary: "Asaph nearly slips in envy—until worship shifts his lens from today's optics to eternity.",
          isCurrent: true,
        },
        {
          ref: "Luke 16:25",
          stage: "Eternity Check",
          summary: "Jesus warns that comfortable self-indulgence blinds the rich to final accountability.",
        },
        {
          ref: "Rom 8:38–39",
          stage: "Secure Grip",
          summary: "Nothing in life or death can rip believers out of God's right-hand grip.",
        },
      ],
    },
    movements: [
      {
        label: "Almost Slipped: Envy of Carefree Bullies",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 73,
        startVerse: 1,
        endVerse: 12,
      },
      {
        label: "Burnout & the Sanctuary Pivot (v. 17)",
        fulfillmentTag: "Worship recalibrates zoomed-in envy to eternal destiny",
        tone: "gold",
        bookCode: "PSA",
        chapter: 73,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Slippery Ground & Brute-Beast Confession",
        tone: "navy",
        bookCode: "PSA",
        chapter: 73,
        startVerse: 18,
        endVerse: 22,
      },
      {
        label: "Held by the Right Hand: God My Portion Forever",
        fulfillmentTag: "Anticipates unbreakable union with God (Rom 8:38–39)",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 73,
        startVerse: 23,
        endVerse: 28,
      },
    ],
    cultureContrast: {
      cultureLabel: "Prosperity Optics & Cynical Envy",
      cultureView:
        "Both ancient fatalism and modern status-culture equate wealth, health, and painless ease with winning at life—concluding holiness is a fool's bargain.",
      scriptureLabel: "Nearness to God as True Good (Ps 73:17, 25–28)",
      scriptureSubversion:
        "Asaph doesn't solve envy by getting richer than the bullies—he steps into worship and discovers God Himself is infinitely better than everything the arrogant hoard.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes Psalm 73:13–14 ('surely in vain I have kept my heart pure') as biblical evidence that righteousness really doesn't pay off. What reading mistake occurred?",
      options: [
        "Isolating a mid-argument crisis quote before the sanctuary turning point in verse 17 and final resolution in verses 25 to 28",
        "Forgetting that Asaph addresses only wealthy temple officials rather than speaking to ordinary believers struggling with daily envy",
        "Assuming poetic complaints reflect final doctrinal conclusions rather than noting the psalm's joyful opening declaration in verse one",
        "Reading purity strictly as ceremonial handwashing rather than honoring the moral faithfulness described across the opening stanza",
      ],
      correctIndex: 0,
      explanation:
        
        "Wisdom laments regularly voice wrong-angle temptations out loud so the reader walks through them to truth. Always read to the pivot—here v. 17 ('until I entered God's sanctuary') transforms Asaph's perspective completely.",
      kind: "hermeneutics",
      connectionRef: "Rom 8:38–39",
    },
  },

  "adv-w6-psa-84-pilgrimage": {
    canonicalThread: {
      arcTitle: "Pilgrim Joy & Oasis Springs in Dry Valleys",
      nodes: [
        {
          ref: "Deut 16:16",
          stage: "Rhythm",
          summary: "Israelite families journeyed three times yearly to appear with joy before YHWH in Jerusalem.",
        },
        {
          ref: "Ps 84:1–12",
          stage: "Highway Song",
          summary: "Sparrows nest beside the altar while determined pilgrims turn dry Baca valleys into springs.",
          isCurrent: true,
        },
        {
          ref: "John 4:23–24",
          stage: "True Temple",
          summary: "Jesus shifts pilgrimage from one hilltop to whole-life worship in Spirit and truth.",
        },
        {
          ref: "Heb 11:13–16",
          stage: "Destination",
          summary: "All believers walk as pilgrims whose hearts are set on God's better heavenly city.",
        },
      ],
    },
    movements: [
      {
        label: "Altar Nests: Home Even for Tiny Sparrows",
        fulfillmentTag: "Beatitude 1 (v. 4): Blessed who dwell in Your house",
        tone: "gold",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Valley of Baca Turned Into Fresh Springs",
        fulfillmentTag: "Beatitude 2 (v. 5): Blessed whose hearts walk Zion's highway",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "One Day Better Than 1,000: Sun & Shield",
        fulfillmentTag: "Beatitude 3 (v. 12): Blessed is the one who trusts in You",
        tone: "navy",
        bookCode: "PSA",
        chapter: 84,
        startVerse: 9,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Exclusive Sanctuaries & Elite Access",
      cultureView:
        "Grand ANE temples restricted inner courts to wealthy patrons and elite priests—driving away lowly creatures and common wanderers as defiling.",
      scriptureLabel: "Sparrows Welcome & Doorkeeper Joy (Ps 84:3, 10)",
      scriptureSubversion:
        "God's house welcomes fragile sparrows right near the altar, and even standing at the threshold beats a thousand days inside luxury palaces divorced from His presence.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Psalm 84:6 ('passing through the Valley of Baca, they make it a place of springs') teach—versus a shallow reading claiming Christians never walk through grief?",
      options: [
        "It assures worshippers that pilgrims receive shelter from harsh seasonal weather traveling toward Zion",
        "It admits pilgrims cross dry weeping valleys, yet hearts fixed on God leave springs behind for others",
        "It treats arid valleys mainly as inner doubt that lifts once worshippers finally reach the temple gate",
        "It contrasts Jerusalem's hillside terraces against southern deserts to praise the city's autumn climate",
      ],
      correctIndex: 1,
      explanation:
        
        "Notice the order: pilgrims *do* walk through arid Baca ('weeping'). Faith doesn't delete the hard terrain, it transforms how we carry worship through it so dry seasons become living water for others.",
      kind: "hermeneutics",
      connectionRef: "Heb 11:13–16",
    },
  },

  "adv-psa-89-ethan": {
    canonicalThread: {
      arcTitle: "Holding the Oath Against the Ruins of Exile",
      nodes: [
        {
          ref: "2 Sam 7:15–16",
          stage: "Oath",
          summary: "God promises His ḥesed and David's throne will never be stripped away forever.",
        },
        {
          ref: "Ps 89:1–52",
          stage: "Cliffhanger",
          summary: "Book III ends in raw rubble: David's crown lies in the dust—yet Ethan clings to doxology.",
          isCurrent: true,
        },
        {
          ref: "Ps 90:1",
          stage: "Book IV Reply",
          summary: "Moses immediately answers exile's rubble: 'Lord, You have been our dwelling place!'",
        },
        {
          ref: "Acts 2:30–36",
          stage: "Resolution",
          summary: "God raises Jesus—proving David's throne was never broken, only exalted to heaven.",
        },
      ],
    },
    movements: [
      {
        label: "Ḥesed & ʾĔmûnāh: Who Is Like YHWH?",
        fulfillmentTag: "7× completeness celebrating unbreakable covenant loyalty",
        tone: "gold",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Sworn By Holiness: David's Sun-Like Throne",
        fulfillmentTag: "Recalls 2 Sam 7's unconditional promise before the crash",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 34,
        endVerse: 37,
      },
      {
        label: "Whiplash: Crown Sullied in the Dust",
        fulfillmentTag: "Exile crisis ending Book III without tidy clichés",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 38,
        endVerse: 45,
      },
      {
        label: "'How Long?' — Stubborn Doxology Amid Tears",
        fulfillmentTag: "Answered by Jesus' risen Davidic reign (Luke 1:32–33)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 46,
        endVerse: 52,
      },
    ],
    cultureContrast: {
      cultureLabel: "Shame, Denial & Switching Gods",
      cultureView:
        "When an ancient kingdom's walls fell, survivors normally concluded their patron deity had been defeated—either abandoning him or fabricating myths that hid the loss.",
      scriptureLabel: "Covenant Protest Anchored in Praise (Ps 89:38–52)",
      scriptureSubversion:
        "Ethan neither abandons YHWH nor papers over the rubble. He drags God's own oath straight into the ruins—holding fierce 'Where are You?' grief inside unwavering 'Amen and Amen!' praise.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says Psalm 89:39 ('You have renounced the covenant') proves God broke His 2 Samuel 7 promise permanently. How does reading Book III → IV and the NT complete the picture?",
      options: [
        "Verse 39 confirms that the Davidic promise carried hidden national conditions, expiring permanently once Jerusalem fell to Babylon",
        "The psalmist treats the covenant primarily as a symbolic poetic hope rather than an enduring pledge tied to literal history",
        "Verse 39 voices raw exilic perception, answered by Psalm 90's enduring refuge and finally by Christ's eternal resurrection throne",
        "The closing complaint implies Israel misunderstood Nathan's oracle, confusing a temporary dynasty with an everlasting royal reign",
      ],
      correctIndex: 2,
      explanation:
        
        "Psalm 89 is canonized wrestling. The psalmist doesn't lie about what the ruins look like, yet refuses to surrender faith—pointing straight across the Book III to IV hinge (Ps 90: 'You are our dwelling') to Jesus, the risen Son of David.",
      kind: "hermeneutics",
      connectionRef: "Acts 2:30–36",
    },
  },

  "adv-w6-psa-104-creation-hymn": {
    canonicalThread: {
      arcTitle: "Creation Set to Music & Renewed by the Spirit",
      nodes: [
        {
          ref: "Gen 1:1–31",
          stage: "Blueprint",
          summary: "God brings light, skies, dry land, creatures, and abundant life out of formless chaos.",
        },
        {
          ref: "Ps 104:1–35",
          stage: "Cosmic Hymn",
          summary: "Davidic-style praise demotes the sun, turns Leviathan into a sea-toy, and honors the renewing Spirit.",
          isCurrent: true,
        },
        {
          ref: "Job 41:1–5",
          stage: "Awe Contrast",
          summary: "Where mortals cannot even hook Leviathan on a fishing line, the Creator plays with him effortlessly.",
        },
        {
          ref: "Rom 8:19–22",
          stage: "New Creation",
          summary: "Groaning creation awaits the Spirit's final renewal echoed in Psalm 104:30.",
        },
      ],
    },
    movements: [
      {
        label: "Day 1: Clothed in Light",
        tone: "gold",
        bookCode: "PSA",
        chapter: 104,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Days 2–3: Skies, Waters & Dry Land",
        tone: "navy",
        bookCode: "PSA",
        chapter: 104,
        startVerse: 3,
        endVerse: 9,
      },
      {
        label: "Days 3–6: Streams, Creatures & Leviathan",
        fulfillmentTag: "Creation echoes Gen 1; Leviathan becomes YHWH's playful sea-toy",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 104,
        startVerse: 10,
        endVerse: 26,
      },
      {
        label: "Sustaining Breath & Final Praise",
        fulfillmentTag: "God's Spirit (rûaḥ) renews creation (Rom 8:19–22)",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 104,
        startVerse: 27,
        endVerse: 35,
      },
    ],
    cultureContrast: {
      cultureLabel: "Canaanite Myth Leviathan & Akhenaten's Sun-Hymn",
      cultureView:
        "In Canaanite myth, Leviathan (Lōtān) was a terrifying seven-headed chaos monster feared by gods and mortals alike; meanwhile Akhenaten's Egyptian Hymn to the Aten worshiped the physical sun-disk itself as the sole creator and life-giver.",
      scriptureLabel: "Playful Sea-Toy & Personal Creator (Ps 104:19, 26, 30)",
      scriptureSubversion:
        "Psalm 104 playfully mocks both: YHWH formed Leviathan as a playful sea-toy splashing effortlessly in His ocean (v. 26)—and strips Akhenaten's sun of deity entirely, crediting the personal covenant LORD whose own Spirit (rûaḥ) feeds and renews every creature.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: After noticing poetic parallels between Psalm 104 and Akhenaten's Hymn to the Aten, a reader claims Israel simply borrowed Egyptian sun-worship verbatim. What textual detail completely overturns that claim?",
      options: [
        "Both hymns celebrate separate local deities, with Israel's poet simply replacing Egyptian river scenes with Judean mountain valleys",
        "The shared poetic imagery reflects common royal diplomacy intended to reassure Judean exiles living peacefully inside Egypt",
        "Psalm 104 adapts the Aten hymn as a secular nature poem focusing on seasonal cycles while setting aside questions of worship",
        "It demotes sun and moon to created timekeepers, turns Leviathan into a sea-toy, and credits a personal Creator renewing earth",
      ],
      correctIndex: 3,
      explanation:
        
        "Using familiar ANE poetic imagery isn't plagiarism—it's brilliant polemic. Psalm 104 borrows the cultural skyline only to glorify the personal, generous Creator above the sun (v. 19), playfully holding Leviathan (v. 26), and renewing earth by His Spirit.",
      kind: "hermeneutics",
      connectionRef: "Rom 8:19–22",
    },
  },

  "adv-psalm-110-priest-king": {
    canonicalThread: {
      arcTitle: "The Eternal Priest-King at God's Right Hand",
      nodes: [
        {
          ref: "Gen 14:18–20",
          stage: "Foreshadow",
          summary: "Melchizedek, both King of Salem and Priest of God Most High, blesses Abraham.",
        },
        {
          ref: "Ps 110:1–7",
          stage: "Oath",
          summary: "YHWH enthrones David's 'Lord' at His right hand and swears an eternal Melchizedekian priesthood.",
          isCurrent: true,
        },
        {
          ref: "Mark 12:35–37",
          stage: "Challenge",
          summary: "Jesus stumps the scribes: how can David call his own descendant 'my Lord'?",
        },
        {
          ref: "Heb 7:17–25",
          stage: "Fulfillment",
          summary: "Jesus lives forever to intercede as the permanent Priest-King on David's throne.",
        },
      ],
    },
    movements: [
      {
        label: "YHWH to 'My Lord': Enthroned Right-Hand Reign",
        fulfillmentTag: "NT's most quoted OT verse (Mark 12:36; Acts 2:34; 1 Cor 15:25)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 110,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Oath of Melchizedek & Final Triumph",
        fulfillmentTag: "Unites throne and altar forever in Christ (Heb 7:17–25)",
        tone: "navy",
        bookCode: "PSA",
        chapter: 110,
        startVerse: 4,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Separated Offices & Mortal Priests",
      cultureView:
        "Even inside Israel's Torah, kings came from Judah while priests came from Levi—no human king (like Uzziah in 2 Chr 26) dared seize both throne and altar.",
      scriptureLabel: "One Eternal Priest-King (Ps 110:1, 4)",
      scriptureSubversion:
        "Reaching behind Sinai back to Melchizedek, YHWH seals by oath a single Messiah who both rules enemies with sovereign power and intercedes mercifully as an unending priest.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why did Psalm 110:1 baffle Jesus' opponents when He asked 'If David calls him Lord, how is he his son?' (Mark 12:37)?",
      options: [
        "Because they read the psalm exclusively as a historical victory ode celebrating David's early defeat over surrounding Philistine armies",
        "Because Second Temple interpreters reserved royal titles strictly for angels standing before the heavenly throne rather than kings",
        "Because in honor culture a father never called a merely human heir my Lord, demanding a Messiah greater than David",
        "Because the psalm's reference to sitting at God's right hand seemed to blur the line between priestly service and royal office",
      ],
      correctIndex: 2,
      explanation:
        
        "Mark 12:35–37 honors David as author yet presses his wording: calling a future descendant 'my Lord' (ʾĂdōnî) shows the Messiah is both in David's lineage and far greater than David—his divine, reigning Sovereign.",
      kind: "hermeneutics",
      connectionRef: "Heb 7:17–25",
    },
  },

  "adv-psa-118-cornerstone": {
    canonicalThread: {
      arcTitle: "The Rejected Stone Becomes the Cornerstone",
      nodes: [
        {
          ref: "Ps 118:19–29",
          stage: "Passover Hallel",
          summary: "Pilgrims shout 'Hosanna!' and celebrate the rejected stone becoming the head of the corner.",
          isCurrent: true,
        },
        {
          ref: "Matt 21:9",
          stage: "Palm Sunday",
          summary: "Crowds greet Jesus riding into Jerusalem shouting vv. 25–26 verbatim.",
        },
        {
          ref: "Mark 14:26",
          stage: "Last Supper",
          summary: "Jesus sings the Egyptian Hallel (ending in Ps 118) right before entering Gethsemane.",
        },
        {
          ref: "Acts 4:11",
          stage: "Witness",
          summary: "Peter boldly declares the crucified-and-risen Jesus is the exact cornerstone rejected by elites.",
        },
      ],
    },
    movements: [
      {
        label: "Gates of Righteousness: Entering to Praise",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 118,
        startVerse: 19,
        endVerse: 21,
      },
      {
        label: "Rejected Cornerstone, Victory Day & 'Hosanna!'",
        fulfillmentTag: "Quoted on Palm Sunday (Matt 21:9) & before Sanhedrin (Acts 4:11)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 118,
        startVerse: 22,
        endVerse: 26,
      },
      {
        label: "Festal Sacrifice & Enduring ḥesed Refrain",
        fulfillmentTag: "Sung by Jesus hours before Calvary (Mark 14:26)",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 118,
        startVerse: 27,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Elite Masonry & Status Gatekeeping",
      cultureView:
        "Master builders discarded irregular stones that failed to match prestigious blueprints—just as religious elites dismissed lowly outsiders lacking credentials.",
      scriptureLabel: "The Discarded Stone Carries Everything (Ps 118:22–23)",
      scriptureSubversion:
        "God delights in reversing elite verdicts: the very stone human experts threw into the rubble becomes the load-bearing cornerstone aligning God's entire new temple.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: People print Psalm 118:24 ('This is the day the LORD has made') on cheerful coffee mugs to mean 'enjoy sunny weather today.' What deeper Passover-and-resurrection meaning sits inside verses 22–24?",
      options: [
        "It expresses gratitude for daily sunlight and steady harvests, grounding everyday cheerfulness in God's ongoing faithfulness",
        "It marks the quiet seventh day of creation week, inviting worshippers to rest from ordinary labor and enjoy peaceful family meals",
        "It celebrates a royal coronation procession generally, without connecting the rejected stone directly to rescue or vindication",
        "It celebrates the decisive salvation day when God vindicates the rejected stone and opens righteousness' gates, echoed in resurrection",
      ],
      correctIndex: 3,
      explanation:
        
        "Every day is indeed God's gift, yet Ps 118:24 specifically erupts right after v. 22's reversal ('the stone the builders rejected'). It is the rejoicing anthem of accomplished salvation echoed in Christ's resurrection.",
      kind: "hermeneutics",
      connectionRef: "Acts 4:11",
    },
  },

  "adv-w6-songs-ascents": {
    canonicalThread: {
      arcTitle: "Songs of Ascents: Climbing Home Together",
      nodes: [
        {
          ref: "Ps 121:1–8",
          stage: "Vigilance",
          summary: "Six times the traveler declares YHWH faithfully keeps His people—never sleeping.",
          isCurrent: true,
        },
        {
          ref: "Ps 126:1–6",
          stage: "Tears → Harvest",
          summary: "Memories of shock-rescue turn tearful sowing into joyful harvest assurance.",
        },
        {
          ref: "Ps 133:1–3",
          stage: "Arrival Unity",
          summary: "Arriving at Zion, families savor supernatural unity like Hermon's dew falling on dry hills.",
        },
        {
          ref: "John 17:20–23",
          stage: "Fulfillment",
          summary: "Jesus prays that His global pilgrim family share that exact wondrous oneness.",
        },
      ],
    },
    movements: [
      {
        label: "Ps 121: The Sleepless Keeper (šōmēr × 6)",
        fulfillmentTag: "Guards our coming and going now and forever",
        tone: "navy",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Ps 126: Dreamers & Sowing Seed in Tears",
        fulfillmentTag: "Painful faithfulness yields guaranteed harvest joy",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 126,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Ps 133: Hermon Dew & Blessed Unity",
        fulfillmentTag: "Prefigures Christ's prayer for oneness (John 17:21)",
        tone: "gold",
        bookCode: "PSA",
        chapter: 133,
        startVerse: 1,
        endVerse: 3,
      },
    ],
    cultureContrast: {
      cultureLabel: "Sleeping Idols & Tribal Rivalry",
      cultureView:
        "Neighbors joked about gods needing rest, travel, or waking shouts (cf. Elijah in 1 Ki 18:27)—while climbing desert roads bred clan suspicion and exhaustion.",
      scriptureLabel: "Sleepless Keeper & Miracle Unity (Ps 121:4; 133:1–3)",
      scriptureSubversion:
        "Israel's Protector never naps or clocks off—turning anxious uphill climbs into a singing pilgrimage culminating in brothers and sisters sharing astonishing, dew-like harmony.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: In Psalm 121:1 ('I lift up my eyes to the hills—from where does my help come?'), why is it wrong to assume the hills themselves are the source of help?",
      options: [
        "Because the psalmist contrasts earthly hills fondly against higher distant peaks, teaching God favors humble countryside shrines",
        "Because the pilgrim looks toward distant Jerusalem nostalgically, doubting whether protection reaches travelers outside the city walls",
        "Because hills held ambush threats and rival shrines, so verse 2 answers that help comes from the Maker above them",
        "Because the opening question uses quiet nature imagery simply to express gratitude for clear mountain paths during pilgrimage",
      ],
      correctIndex: 2,
      explanation:
        
        "Hebrew hills meant both real ambush danger on the ~3,350-foot climb and tempting pagan 'high places.' Help doesn't come *from* the hills—it comes from YHWH, Maker of heaven and earth, towering *above* them.",
      kind: "hermeneutics",
      connectionRef: "John 17:20–23",
    },
  },

  "adv-w6-final-hallel": {
    canonicalThread: {
      arcTitle: "From Quiet Torah Study to Deafening Cosmic Praise",
      nodes: [
        {
          ref: "Gen 2:7",
          stage: "First Breath",
          summary: "God breathes the breath of life (nǝšāmāh) into dust—giving humanity its existence.",
        },
        {
          ref: "Exod 34:6–7",
          stage: "Core Name",
          summary: "YHWH declares Himself gracious, compassionate, slow to anger, and abounding in ḥesed.",
        },
        {
          ref: "Ps 145:1–21",
          stage: "Acrostic Summit",
          summary: "David echoes Exod 34:6 in an A–Z anthem launching the five-psalm Hallelujah finale.",
          isCurrent: true,
        },
        {
          ref: "Rev 5:13",
          stage: "Final Choir",
          summary: "Every creature in heaven, earth, and sea joins the unstoppable praise launched in Ps 150.",
        },
      ],
    },
    movements: [
      {
        label: "Ps 145: Unsearchable Greatness & Exod 34:6",
        fulfillmentTag: "Unchanging compassionate character across a millennium",
        tone: "gold",
        bookCode: "PSA",
        chapter: 145,
        startVerse: 1,
        endVerse: 9,
      },
      {
        label: "Ps 145: An Everlasting Kingdom (v. 13)",
        fulfillmentTag: "Echoed verbatim in Dan 4:3 and Luke 1:33",
        tone: "navy",
        bookCode: "PSA",
        chapter: 145,
        startVerse: 10,
        endVerse: 13,
      },
      {
        label: "Ps 145: Upholding the Fallen & Nearness",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 145,
        startVerse: 14,
        endVerse: 21,
      },
      {
        label: "Ps 150: Every Breath (nǝšāmāh) Joins the Orchestra",
        fulfillmentTag: "Returns Gen 2:7's breath back upward in cosmic Hallelujah",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 150,
        startVerse: 1,
        endVerse: 6,
      },
    ],
    cultureContrast: {
      cultureLabel: "Hushed Fatalism & Exclusive Temple Chants",
      cultureView:
        "Many ancient liturgies treated gods as irritable powers best pacified quietly by professional priests keeping ordinary crowds outside.",
      scriptureLabel: "Loud, Embodied Cosmic Chorus (Ps 150:3–6)",
      scriptureSubversion:
        "After 149 psalms including raw laments, Scripture ends with ram's horns, dancing, clashing bronze cymbals, and *every living breath* recruited into joyful, unstoppable Hallelujah.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says Psalm 150 proves biblical faith ignores suffering and always insists on loud, happy emotions. What canonical fact corrects that misread immediately?",
      options: [
        "The closing psalm serves as a liturgical ideal meant strictly for temple feasts, separate from the heavier prayers of daily life",
        "The joyful trumpets celebrate Israel's final military victory, suggesting grief belongs only to earlier wilderness generations",
        "The editors placed loud praise at the end solely because scroll traditions discouraged finishing a collection on a quiet tone",
        "It closes the Psalter after roughly fifty raw laments, showing honest grief journeys faithfully toward hard-won cosmic praise",
      ],
      correctIndex: 3,
      explanation:
        
        "The placement of Psalm 150 matters deeply. It isn't toxic positivity denying tears; it is the resurrection-like finale where every lament heard across Books I–V resolves in everlasting joy.",
      kind: "hermeneutics",
      connectionRef: "Rev 5:13",
    },
  },

  "adv-w6-proverbs-two-hosts": {
    canonicalThread: {
      arcTitle: "Two Houses, Two Tables & Christ Our Wisdom",
      nodes: [
        {
          ref: "Prov 1:20–33",
          stage: "Street Cry",
          summary: "Wisdom calls loudly inside busy marketplaces—warning scorners before ruin strikes.",
          isCurrent: true,
        },
        {
          ref: "Prov 9:1–18",
          stage: "Two Feasts",
          summary: "Wisdom and Folly shout the exact same pitch from the city heights—leading to life or Sheol.",
        },
        {
          ref: "Matt 7:13–14",
          stage: "Two Gates",
          summary: "Jesus revives the two-paths framing: discerning the fruit and destination of every invitation.",
        },
        {
          ref: "1 Cor 1:24",
          stage: "Fulfillment",
          summary: "Paul unveils Jesus Himself as the true Wisdom of God welcoming sinners to His table.",
        },
      ],
    },
    movements: [
      {
        label: "Wisdom Calls in Busy Markets & Gates",
        fulfillmentTag: "Everyday public-square wisdom, never ivory-tower isolation",
        tone: "gold",
        bookCode: "PRO",
        chapter: 1,
        startVerse: 20,
        endVerse: 27,
      },
      {
        label: "Cost of Ignoring Wisdom vs. Secure Rest",
        tone: "terracotta",
        bookCode: "PRO",
        chapter: 1,
        startVerse: 28,
        endVerse: 33,
      },
      {
        label: "Lady Wisdom's Seven-Pillar Banquet (vv. 1–12)",
        fulfillmentTag: "Bookends Prov 1:7 with 'fear of the LORD' (v. 10)",
        tone: "emerald",
        bookCode: "PRO",
        chapter: 9,
        startVerse: 1,
        endVerse: 12,
      },
      {
        label: "Dame Folly's Counterfeit & Sheol's Room",
        fulfillmentTag: "Identical pitch (9:4 vs 9:16)—inspect the table's outcome",
        tone: "navy",
        bookCode: "PRO",
        chapter: 9,
        startVerse: 13,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cloistered Elite Philosophy",
      cultureView:
        "Much ancient wisdom literature stayed locked inside elite scribal academies teaching wealthy sons how to climb bureaucratic ladders smoothly.",
      scriptureLabel: "Marketplace Call & Moral Discernment (Prov 1:20–21; 9:10)",
      scriptureSubversion:
        "Israel's Lady Wisdom shouts right inside noisy plazas and city gates—offering her costly banquet openly to the simple and rooting real intellect in humble reverence for YHWH.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Proverbs spend nine whole chapters on Wisdom vs. Folly before listing a single short proverb in chapter 10?",
      options: [
        "Wise living requires shaping desires and discernment first, recognizing counterfeit invitations before applying brief practical sayings",
        "Proverbs 1 to 9 preserves longer royal speeches from court archives before the shorter village sayings of chapter ten begin",
        "The opening chapters target young rulers specifically, while chapter ten widens the audience toward ordinary merchants and families",
        "The extended poems summarize all the moral rules systematically so readers can treat chapter ten onward as optional illustrations",
      ],
      correctIndex: 0,
      explanation:
        
        "Proverbs 1–9 forms the heart's appetite. Notice both Wisdom and Folly shout 'Whoever is simple, turn in here' (9:4 vs. 9:16)—without the fear of the Lord (9:10), clever people still walk into Folly's dining room.",
      kind: "hermeneutics",
      connectionRef: "1 Cor 1:24",
    },
  },

  "adv-w6-eccl-3-5-eternity": {
    canonicalThread: {
      arcTitle: "Eternity in the Heart & Reverent Silence",
      nodes: [
        {
          ref: "Gen 1:31",
          stage: "Good Time",
          summary: "Everything God crafts stands 'very good'—seasons anchored inside His wise design.",
        },
        {
          ref: "Eccl 3:1–15",
          stage: "Seasons",
          summary: "Fourteen paired times reveal God placed eternity (ʿōlām) inside restless human hearts.",
          isCurrent: true,
        },
        {
          ref: "Eccl 5:1–7",
          stage: "Posture",
          summary: "Approaching God's house calls for listening ears, honest awe, and few words.",
        },
        {
          ref: "Matt 6:7–10",
          stage: "Prayer Echo",
          summary: "Jesus warns against empty babbling and anchors anxious hearts in the Father's kingdom.",
        },
      ],
    },
    movements: [
      {
        label: "Fourteen Paired Seasons (4 × 7 Completeness)",
        fulfillmentTag: "Every human season rests beneath God's sovereign clock",
        tone: "navy",
        bookCode: "ECC",
        chapter: 3,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Eternity (ʿōlām) in the Heart & Daily Gifts",
        fulfillmentTag: "Finite life points beyond itself to Christ's eternal joy",
        tone: "gold",
        bookCode: "ECC",
        chapter: 3,
        startVerse: 9,
        endVerse: 15,
      },
      {
        label: "Draw Near to Listen: Few Honest Words",
        fulfillmentTag: "Anticipates Jesus' call against babbling vows (Matt 6:7)",
        tone: "emerald",
        bookCode: "ECC",
        chapter: 5,
        startVerse: 1,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Monumental Ego & Bargaining Prayer",
      cultureView:
        "Ancient rulers claimed monuments froze their glory forever—and religious seekers poured out verbose, frantic vows trying to pressure gods into guaranteeing outcomes.",
      scriptureLabel: "Sovereign Seasons & Quiet Awe (Eccl 3:11–14; 5:1–2)",
      scriptureSubversion:
        "Qoheleth punctures every illusion of control: we cannot master the timeline or hoard eternity by toil—yet receiving today's bread with joy and approaching God to *listen* frees the soul completely.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many readers quote Ecclesiastes 3:1–8 to say 'everything is meaningless fatalism, so passivity is fine.' How do verses 11–13 and 5:1–2 expose that misread?",
      options: [
        "They frame repeating cycles purely as practical farming reminders, urging communities to plan harvests wisely without expectation",
        "They reframe seasons as God's fitting timing, calling eternity-wired hearts to grateful joy, active good, and humble listening",
        "They soften the opening poem's stark tone somewhat, allowing readers to enjoy temporary comforts while accepting ultimate futility",
        "They advise retreating quietly from unpredictable public life so seekers can preserve inner serenity beyond changing fortunes",
      ],
      correctIndex: 1,
      explanation:
        
        "Qoheleth demolishes fake control—not meaning. Ecclesiastes 3:11's 'eternity in the human heart' explains why nothing under the sun satisfies completely, pointing us right into humble awe, active good, and joyful gratitude (5:1–2).",
      kind: "hermeneutics",
      connectionRef: "Matt 6:7–10",
    },
  },
};
