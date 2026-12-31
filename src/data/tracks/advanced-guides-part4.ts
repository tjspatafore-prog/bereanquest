import type { AdvancedStudyGuide } from "./types";

export const ADVANCED_GUIDES_PART_4: Record<string, AdvancedStudyGuide> = {
  // 115
  "adv-w6-lam-3-acrostic": {
    canonicalThread: {
      arcTitle: "Covenant Hesed Through Judgment",
      nodes: [
        {
          ref: "Exod 34:6–7",
          stage: "Sinai",
          summary: "YHWH defines His name as abounding in steadfast love and compassion even after the golden calf.",
        },
        {
          ref: "Lam 3:21–24",
          stage: "Exile",
          summary: "At the structural heart of Jerusalem's ruins, plural covenant mercies renew every dawn.",
          isCurrent: true,
        },
        {
          ref: "2 Cor 4:8–9",
          stage: "New Covenant",
          summary: "Paul echoes lament-held hope: struck down in affliction yet never crushed or abandoned.",
        },
        {
          ref: "Rev 21:4",
          stage: "Consummation",
          summary: "The God who never willingly grieves wipes every tear permanently in the New Jerusalem.",
        },
      ],
    },
    movements: [
      {
        label: "Humbled Memory Turns Toward Hope",
        fulfillmentTag: "Deliberate Recall",
        tone: "terracotta",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 19,
        endVerse: 21,
      },
      {
        label: "Morning Mercies at the Book's Center",
        fulfillmentTag: "Exodus 34:6 Echo",
        tone: "gold",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 22,
        endVerse: 26,
      },
      {
        label: "Quiet Endurance Under Discipline",
        fulfillmentTag: "Suffering Servant Pattern",
        tone: "navy",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 27,
        endVerse: 30,
      },
      {
        label: "God Never Willingly Afflicts",
        fulfillmentTag: "Covenant Compassion",
        tone: "emerald",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 31,
        endVerse: 33,
      },
    ],
    cultureContrast: {
      cultureLabel: "Mesopotamian City-Laments",
      cultureView: "Sumerian and Babylonian laments over fallen Ur or Nippur portrayed deities as capricious patrons who abandoned their city in inexplicable wrath, offering survivors little ethical hope beyond appeasement.",
      scriptureLabel: "Covenant Lament & Hesed",
      scriptureSubversion: "Lamentations frames 586 BC inside an A–Z triple acrostic so grief stays honest before a moral, promise-keeping God whose plural mercies outweigh discipline and never cast off forever.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: How do many devotional readings distort Lamentations 3:22–23 ('Great is Your faithfulness')?",
      options: [
        "By quoting it as a breezy promise of easy days while erasing the siege, wormwood, and unanswered prayers surrounding it.",
        "By treating the lines strictly as ancient funeral liturgy detached from any present hope for surviving exilic grief.",
        "By focusing solely on the triple acrostic structure while viewing the confession of mercy as poetic ornament.",
        "By reading the promise of fresh morning compassion purely as a national prophecy limited to rebuilding the walls.",
      ],
      correctIndex: 0,
      explanation: 
        "Lamentations 3:22–23 shines precisely because it sits inside catastrophic 586 BC loss—not by denying suffering, but by anchoring survival in God's covenant faithfulness when everything else has burned.",
      kind: "hermeneutics",
      connectionRef: "Exod 34:6",
    },
  },

  // 116
  "adv-psa-137-138-exile": {
    canonicalThread: {
      arcTitle: "Worship Between Grief and Glory",
      nodes: [
        {
          ref: "1 Kgs 8:46–49",
          stage: "Temple Dedication",
          summary: "Solomon foresees exiles praying toward Jerusalem's ruined house in humble longing.",
        },
        {
          ref: "Ps 137:1–6",
          stage: "Exilic Lament",
          summary: "Silent harps beside Babylonian canals refuse to turn Zion's sacred songs into captor entertainment.",
          isCurrent: true,
        },
        {
          ref: "Ps 138:4–8",
          stage: "Royal Confidence",
          summary: "The Psalter immediately pivots to global praise and God completing His work for the lowly.",
        },
        {
          ref: "Phil 1:6",
          stage: "Apostolic Promise",
          summary: "God who starts a redeeming work in fragile exiles faithfully brings it to completion.",
        },
      ],
    },
    movements: [
      {
        label: "Silent Harps by the Canals",
        fulfillmentTag: "Refusing Mockery",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 137,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Oath to Remember Zion",
        fulfillmentTag: "Covenant Loyalty",
        tone: "navy",
        bookCode: "PSA",
        chapter: 137,
        startVerse: 5,
        endVerse: 6,
      },
      {
        label: "Praise Before Rival Gods & Kings",
        fulfillmentTag: "Global Worship",
        tone: "gold",
        bookCode: "PSA",
        chapter: 138,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "God Completes His Handiwork",
        fulfillmentTag: "Persevering Grace",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 138,
        startVerse: 6,
        endVerse: 8,
      },
    ],
    cultureContrast: {
      cultureLabel: "Babylonian Imperial Assimilation",
      cultureView: "Conquering Mesopotamian courts treated deported musicians as exotic spoils, demanding songs of defeated lands to parade the supremacy of Marduk over vanquished local gods.",
      scriptureLabel: "Unbought Worship & Global Vindication",
      scriptureSubversion: "Psalm 137 withholds sacred praise from imperial ridicule while Psalm 138 flips the script: earth's kings will ultimately sing YHWH's praises because He stoops to rescue the lowly.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does the canonical ordering place Psalm 138 right after Psalm 137's exilic grief?",
      options: [
        "Because liturgical rubrics routinely paired every river hymn with a royal processional song celebrating temple glory.",
        "Because editorial pairing answers lament with hope, showing the remembered God reigns over rival powers and finishes His work.",
        "Because scribes grouped psalms by shared words alone without intending deliberate dialogue between adjacent poems.",
        "Because Psalm 138 corrects the raw honesty of exilic grief, moving readers quickly past memories toward gratitude.",
      ],
      correctIndex: 1,
      explanation: 
        "Reading adjacent psalms canonically reveals intentional theological dialogue: Psalm 137 refuses cheap songs under oppression, and Psalm 138 anchors that loyalty in YHWH's enduring purpose and cosmic sovereignty.",
      kind: "hermeneutics",
      connectionRef: "Rom 12:19",
    },
  },

  // 117
  "adv-ezk-1-10-throne": {
    canonicalThread: {
      arcTitle: "The Mobile Glory of YHWH",
      nodes: [
        {
          ref: "Exod 40:34–35",
          stage: "Tabernacle",
          summary: "The glory cloud descends to dwell visibly at the center of Israel's desert camp.",
        },
        {
          ref: "1 Kgs 8:10–11",
          stage: "First Temple",
          summary: "Glory fills Solomon's stone house, anchoring worship in Jerusalem.",
        },
        {
          ref: "Ezek 1:26–28",
          stage: "Babylonian Exile",
          summary: "The throne-chariot appears in Iraq on omni-directional wheels, ringed by covenant rainbow light.",
          isCurrent: true,
        },
        {
          ref: "Ezek 43:2–5",
          stage: "Restoration",
          summary: "The departing east-gate glory promises to return and fill the renewed sanctuary.",
        },
        {
          ref: "John 1:14",
          stage: "Incarnation",
          summary: "The Word pitches His tabernacle among humanity, manifesting God's full glory in flesh.",
        },
      ],
    },
    movements: [
      {
        label: "Crystal Expanse & Sapphire Throne",
        fulfillmentTag: "Exod 24:10 Echo",
        tone: "navy",
        bookCode: "EZK",
        chapter: 1,
        startVerse: 22,
        endVerse: 26,
      },
      {
        label: "Blazing Glory Ringed by Rainbow",
        fulfillmentTag: "Gen 9 Covenant Sign",
        tone: "gold",
        bookCode: "EZK",
        chapter: 1,
        startVerse: 27,
        endVerse: 28,
      },
      {
        label: "Glory Departs the East Gate",
        fulfillmentTag: "Judgment on Idolatry",
        tone: "terracotta",
        bookCode: "EZK",
        chapter: 10,
        startVerse: 18,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Localized ANE Temple Deities",
      cultureView: "Ancient Near Eastern empires assumed a god was tied to its city shrine; burning a temple and deporting its statues proved the patron deity had been defeated or captured by Marduk.",
      scriptureLabel: "Sovereign Mobility & Covenant Sanctuary",
      scriptureSubversion: "Ezekiel strips away geographic confinement: YHWH vacates Jerusalem voluntarily because of sin, riding a wheeled cosmic throne directly to refugees by the Kebar Canal.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What mistake occurs when interpreters draw literal blueprint schematics of Ezekiel's throne-chariot?",
      options: [
        "They understate the symbolic role of compass directions in mapping the exact orientation of the later restored sanctuary.",
        "They assume the prophet borrowed common Babylonian palace motifs strictly to mock foreign kings without spiritual meaning.",
        "They ignore Ezekiel's repeated hedging words like appearance and likeness, flattening visionary awe into physical mechanics.",
        "They overlook that ancient apocalyptic writers reserved wheel imagery exclusively for describing seasonal agricultural cycles.",
      ],
      correctIndex: 2,
      explanation: 
        "Ezekiel deliberately buffers every sensory image with 28+ hedging words ('likeness,' 'appearance of') to preserve God's transcendence—the rainbowed throne signals sovereign, mobile covenant rule, not an engineering diagram.",
      kind: "hermeneutics",
      connectionRef: "Rev 4:3",
    },
  },

  // 118
  "adv-w6-ezk-16-28-eden-fall": {
    canonicalThread: {
      arcTitle: "Grace Over Pride: From Eden to Covenant",
      nodes: [
        {
          ref: "Gen 3:1–6",
          stage: "Eden",
          summary: "Reaching for godlike status ruins humanity's priesthood inside God's garden-sanctuary.",
        },
        {
          ref: "Ezek 16:60–63",
          stage: "Exile Promise",
          summary: "After brutal indictment, YHWH vows an everlasting covenant sealed by His own atonement.",
          isCurrent: true,
        },
        {
          ref: "Ezek 28:12–17",
          stage: "Oracle on Tyre",
          summary: "Tyre's merchant-king replays Eden's jeweled splendor and proud self-deification.",
        },
        {
          ref: "Phil 2:6–8",
          stage: "Anti-Adam",
          summary: "Unlike Tyre and Eden's grasp for glory, Christ empties Himself in humble obedience unto death.",
        },
      ],
    },
    movements: [
      {
        label: "Everlasting Covenant After Betrayal",
        fulfillmentTag: "Unilateral Grace",
        tone: "gold",
        bookCode: "EZK",
        chapter: 16,
        startVerse: 59,
        endVerse: 61,
      },
      {
        label: "Atonement Silences Boasting",
        fulfillmentTag: "Redemptive Humility",
        tone: "emerald",
        bookCode: "EZK",
        chapter: 16,
        startVerse: 62,
        endVerse: 63,
      },
      {
        label: "Tyre Cast in Jeweled Eden Imagery",
        fulfillmentTag: "Gen 2–3 Allusion",
        tone: "navy",
        bookCode: "EZK",
        chapter: 28,
        startVerse: 11,
        endVerse: 15,
      },
      {
        label: "Pride & Trade Profane the Sanctuary",
        fulfillmentTag: "Cosmic Rebellion Pattern",
        tone: "terracotta",
        bookCode: "EZK",
        chapter: 28,
        startVerse: 16,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tyrian Merchant Hubris & Shame Honor",
      cultureView: "Phoenician elites boasted that maritime monopoly, purple dye wealth, and an impregnable island fortress conferred divine wisdom and immunity; in marriage treaties, gross infidelity ended permanently in repudiation.",
      scriptureLabel: "Atoning Fidelity & Exposing Imperial Pride",
      scriptureSubversion: "Ezekiel overturns both scripts: YHWH responds to Judah's betrayal with an everlasting covenant that humbles through atonement, while exposing Tyre's 'godlike' pride as a doomed replay of Eden's fall.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: How should careful readers handle the Eden/cherub imagery directed at the 'king of Tyre' in Ezekiel 28:11–19?",
      options: [
        "Read it strictly as literal ancient history, placing Tyre's merchant king inside Genesis 2 before his city's decline.",
        "Treat it purely as timeless cosmic mythology about spiritual rebellion while setting Tyre's historical trade empire aside.",
        "Read the jewel list mainly as architectural inventory cataloging royal imports traded across Phoenician coastal harbors.",
        "Read it on two horizons, lamenting Tyre's historic arrogance in Eden imagery while exposing cosmic pride behind fallen powers.",
      ],
      correctIndex: 3,
      explanation: 
        "Good prophetic hermeneutics honors the immediate historical target (Tyre's king and dishonest trade, Ezek 28:16–18) without flattening the deliberately mythic Eden/high-priest language that unveils spiritual evil behind human empire.",
      kind: "hermeneutics",
      connectionRef: "Isa 14:12–15",
    },
  },

  // 119
  "adv-ezk-34-shepherds": {
    canonicalThread: {
      arcTitle: "The True Shepherd-King",
      nodes: [
        {
          ref: "2 Sam 5:2",
          stage: "Davidic Mandate",
          summary: "Israel crowns David with the covenant charge to shepherd YHWH's people.",
        },
        {
          ref: "Ezek 34:11–24",
          stage: "Exilic Promise",
          summary: "Condemning predatory rulers, YHWH pledges to shepherd His flock Himself through one servant David.",
          isCurrent: true,
        },
        {
          ref: "John 10:11–16",
          stage: "Gospel Fulfillment",
          summary: "Jesus claims Ezekiel's promise directly, laying down His life to gather one flock.",
        },
        {
          ref: "1 Pet 5:2–4",
          stage: "Church Leadership",
          summary: "Elders must shepherd eagerly without greed under the returning Chief Shepherd.",
        },
      ],
    },
    movements: [
      {
        label: "Indictment of Self-Feeding Shepherds",
        fulfillmentTag: "Predatory Leadership",
        tone: "terracotta",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Shepherds Stripped of Office",
        fulfillmentTag: "Divine Reckoning",
        tone: "navy",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 7,
        endVerse: 10,
      },
      {
        label: "'I Myself Will Search and Rescue'",
        fulfillmentTag: "YHWH as Shepherd",
        tone: "emerald",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 11,
        endVerse: 16,
      },
      {
        label: "One Shepherd: My Servant David",
        fulfillmentTag: "Messianic Convergence",
        tone: "gold",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 23,
        endVerse: 24,
      },
    ],
    cultureContrast: {
      cultureLabel: "ANE Royal 'Shepherd' Propaganda",
      cultureView: "Kings from Hammurabi to Nebuchadnezzar routinely styled themselves 'shepherd of the people' on victory steles while taxing peasants, seizing land, and crushing dissent to sustain palace luxury.",
      scriptureLabel: "Self-Spending Pastoral Kingship",
      scriptureSubversion: "Ezekiel unmasks Judah's elite as wolves in shepherd titles and unveils a radical paradox: YHWH Himself will personally bind the wounded—and reign through a Davidic Shepherd who gives rather than consumes.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What theological tension in Ezekiel 34 do flat literalist readings miss between verses 11 and 23?",
      options: [
        "God promises He Himself will shepherd Israel yet appoints one shepherd David, converging in the divine Son in David's line.",
        "The chapter contrasts brief divine rescue during exile with later restoration led solely by an ordinary human king.",
        "Verse 23 uses David loosely as a poetic emblem for wise civic leaders rather than pointing to a literal royal ruler.",
        "The dual phrasing preserves two separate drafts combined after return without attempting one unified royal theology.",
      ],
      correctIndex: 0,
      explanation: 
        "Rather than a contradiction, Ezekiel 34 weaves divine shepherding (vv. 11–16) and Davidic shepherding (vv. 23–24) together—creating the exact biblical category Jesus claims in John 10 as both Good Shepherd and one with the Father.",
      kind: "hermeneutics",
      connectionRef: "John 10:11",
    },
  },

  // 120
  "adv-ezekiel-36": {
    canonicalThread: {
      arcTitle: "Internal Renewal by the Spirit",
      nodes: [
        {
          ref: "Deut 30:6",
          stage: "Torah Horizon",
          summary: "Moses anticipates the day YHWH Himself will circumcise hearts to love Him fully.",
        },
        {
          ref: "Jer 31:31–34",
          stage: "New Covenant",
          summary: "Jeremiah prophesies Torah written inside the heart rather than on external stone.",
        },
        {
          ref: "Ezek 36:25–27",
          stage: "Exilic Promise",
          summary: "Clean water and the indwelling Spirit replace dead stone hearts with living flesh.",
          isCurrent: true,
        },
        {
          ref: "John 3:5–10",
          stage: "Gospel Application",
          summary: "Jesus expects Israel's teacher Nicodemus to recognize rebirth of 'water and Spirit.'",
        },
      ],
    },
    movements: [
      {
        label: "Acting for His Holy Name's Sake",
        fulfillmentTag: "Sovereign Initiative",
        tone: "navy",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 22,
        endVerse: 24,
      },
      {
        label: "Clean Water & Heart Transplant",
        fulfillmentTag: "John 3:5 Root",
        tone: "emerald",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 25,
        endVerse: 27,
      },
      {
        label: "Restored Fruitfulness & Humbled Memory",
        fulfillmentTag: "Grace Produces Repentance",
        tone: "gold",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 28,
        endVerse: 32,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ritual Purity & Moral Self-Repair",
      cultureView: "Both pagan cultic washings and externalized Second Temple rigor assumed that outward ablutions, sacrificial quotas, or tougher discipline could polish a defective human nature into divine acceptability.",
      scriptureLabel: "Monergistic Heart Replacement",
      scriptureSubversion: "Ezekiel piles up God-centered 'I will' verbs: cleansing water must pair with a Spirit-given heart transplant, and obedience flows as a gift of grace—never as a bribe to earn rescue.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does reading Ezekiel 36:25–27 dismantle the common assumption that Jesus meant physical amniotic fluid in John 3:5 ('born of water and Spirit')?",
      options: [
        "Because Jesus contrasts natural birth with water baptism exclusively, leaving Old Testament prophetic texts largely behind.",
        "Because Jesus expects Israel's teacher to recall Ezekiel 36's prophetic pairing of cleansing water and the renewing Spirit.",
        "Because the phrase echoes ordinary first-century hospitality washings practiced whenever guests entered a scholar's home.",
        "Because Nicodemus understood water strictly as poetic wisdom instruction rather than referring to spiritual inner renewal.",
      ],
      correctIndex: 1,
      explanation: 
        "Jesus holds Nicodemus accountable to Old Testament Scripture ('Israel's teacher'), not obstetrics. Ezekiel 36:25–27 pairs 'clean water' and 'My Spirit' directly to describe new-covenant cleansing and regeneration.",
      kind: "hermeneutics",
      connectionRef: "John 3:5–10",
    },
  },

  // 121
  "adv-ezekiel-37": {
    canonicalThread: {
      arcTitle: "Ruach & New-Creation Resurrection",
      nodes: [
        {
          ref: "Gen 2:7",
          stage: "Creation",
          summary: "YHWH breathes the breath of life into lifeless dust, creating a living soul.",
        },
        {
          ref: "Ezek 37:1–14",
          stage: "Exilic Vision",
          summary: "Tenfold ruach resurrects Israel's 'graves,' promising national return and Spirit-indwelt life.",
          isCurrent: true,
        },
        {
          ref: "John 20:22",
          stage: "New Creation",
          summary: "The risen Christ breathes His Spirit on stunned disciples like a second Genesis dawn.",
        },
        {
          ref: "Rom 8:11",
          stage: "Future Hope",
          summary: "The same indwelling Spirit guarantees bodily resurrection for all who belong to Christ.",
        },
      ],
    },
    movements: [
      {
        label: "A Valley of Very Dry Bones",
        fulfillmentTag: "Exilic Despair",
        tone: "terracotta",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Prophesying Flesh Without Breath",
        fulfillmentTag: "Two-Stage Revival",
        tone: "navy",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 4,
        endVerse: 8,
      },
      {
        label: "Summoning the Ruach to Live",
        fulfillmentTag: "Gen 2:7 Echo",
        tone: "emerald",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 9,
        endVerse: 10,
      },
      {
        label: "Graves Opened & Spirit Indwelt",
        fulfillmentTag: "Return & Resurrection",
        tone: "gold",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 11,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Mesopotamian Underworld Resignation",
      cultureView: "Babylonian epics like Gilgamesh portrayed death as an irreversible descent into a dusty 'house of no return,' where bleached bones in the wilderness confirmed final defeat by conquering gods.",
      scriptureLabel: "Breath That Unmakes Graves",
      scriptureSubversion: "Ezekiel converts a cursed battlefield of unburied bones—the ultimate emblem of covenant judgment—into the very womb of new creation when God's sovereign ruach speaks.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What error occurs when readers interpret Ezekiel 37:1–14 purely as an individual pep-talk about 'dry motivation' while omitting verse 11?",
      options: [
        "They read the valley bones strictly as private spiritual fatigue, ignoring how prophets addressed individual repentance directly.",
        "They emphasize physical resurrection exclusively without noticing how the passage applies metaphorically to daily encouragement.",
        "They detach the vision from verse 11's own key of communal death in exile, promised renewal, and the indwelling Spirit.",
        "They miss that Ezekiel portrays quiet inward meditation rather than depicting a dramatic national restoration inside the land.",
      ],
      correctIndex: 2,
      explanation: 
        "Scripture supplies its own primary referent in Ezekiel 37:11: 'These bones are the whole house of Israel.' Individual encouragement flows validly only after honoring the corporate exilic and new-creation meaning (vv. 11–14).",
      kind: "hermeneutics",
      connectionRef: "Rom 8:11",
    },
  },

  // 122
  "adv-ezekiel-47-river": {
    canonicalThread: {
      arcTitle: "The Eden-to-New-Jerusalem River",
      nodes: [
        {
          ref: "Gen 2:10",
          stage: "Eden",
          summary: "A river flows out of God's garden sanctuary to water the surrounding world.",
        },
        {
          ref: "Ezek 47:1–12",
          stage: "Restored Temple",
          summary: "A miraculous threshold stream deepens without tributaries and heals the Dead Sea.",
          isCurrent: true,
        },
        {
          ref: "John 7:37–39",
          stage: "Living Temple",
          summary: "Jesus declares streams of living water flow from within Him by the Spirit.",
        },
        {
          ref: "Rev 22:1–2",
          stage: "New Creation",
          summary: "The crystal river flows from God and the Lamb's throne with trees healing the nations.",
        },
      ],
    },
    movements: [
      {
        label: "Trickle Beneath the Sanctuary Threshold",
        fulfillmentTag: "Eden Reborn",
        tone: "navy",
        bookCode: "EZK",
        chapter: 47,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Four Measurements to Uncrossable Flood",
        fulfillmentTag: "Supernatural Multiplication",
        tone: "gold",
        bookCode: "EZK",
        chapter: 47,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "Healing the Salt Sea to Life",
        fulfillmentTag: "Curse Reversed",
        tone: "emerald",
        bookCode: "EZK",
        chapter: 47,
        startVerse: 6,
        endVerse: 11,
      },
      {
        label: "Evergreen Fruit & Healing Leaves",
        fulfillmentTag: "Rev 22:2 Echo",
        tone: "terracotta",
        bookCode: "EZK",
        chapter: 47,
        startVerse: 12,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Desert Hydrology & Dead Sea Barrenness",
      cultureView: "In arid Judea, streams shrank by summer unless fed by winter wadis or tributaries, and the hypersaline Dead Sea stood as the ultimate geographical icon of sterility, curse, and Sodom's judgment.",
      scriptureLabel: "Life Radiating From God's Presence",
      scriptureSubversion: "Ezekiel defies hydrology: temple water multiplies with zero tributaries and turns the deadest lake on earth into a bustling fishery bordered by monthly Eden fruit trees.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does John 7:38 cite Ezekiel's temple-river motif right during the Feast of Tabernacles?",
      options: [
        "Because Tabernacles celebrated harvest rains generally, offering a convenient seasonal backdrop unrelated to sanctuary prophecy.",
        "Because the crowd expected Jesus to launch a literal water-supply improvement easing seasonal shortages near Jerusalem's gates.",
        "Because John links Jesus' call strictly to wilderness rock traditions while leaving Ezekiel's temple vision outside the scene.",
        "Because daily water-pouring echoed Ezekiel 47's sanctuary river, and Jesus claimed Himself as the life-giving Spirit's source.",
      ],
      correctIndex: 3,
      explanation: 
        "Ezekiel 47 (alongside Zechariah 14) feeds straight into Second Temple Tabernacles liturgy; standing up during daily water-pouring ceremonies, Jesus reveals His glorified body is the true Temple pouring out the Spirit (John 7:38).",
      kind: "hermeneutics",
      connectionRef: "Rev 22:1–2",
    },
  },

  // 123
  "adv-daniel-2": {
    canonicalThread: {
      arcTitle: "The Uncut Stone & Unshakeable Kingdom",
      nodes: [
        {
          ref: "Ps 118:22",
          stage: "Psalmist's Stone",
          summary: "The stone rejected by human builders becomes the cornerstone of God's design.",
        },
        {
          ref: "Dan 2:34–45",
          stage: "Babylonian Court",
          summary: "Four deteriorating metallic empires collapse before a heavenly stone growing into a global mountain.",
          isCurrent: true,
        },
        {
          ref: "Mark 1:15",
          stage: "Kingdom Arrival",
          summary: "Under Rome's iron shadow, Jesus announces that God's appointed kingdom has arrived.",
        },
        {
          ref: "Heb 12:28",
          stage: "Enduring Reign",
          summary: "Believers receive a kingdom that cannot be shaken while temporal powers crumble.",
        },
      ],
    },
    movements: [
      {
        label: "The Dazzling Four-Metal Statue",
        fulfillmentTag: "Imperial Succession",
        tone: "gold",
        bookCode: "DAN",
        chapter: 2,
        startVerse: 31,
        endVerse: 33,
      },
      {
        label: "The Stone Cut Without Human Hands",
        fulfillmentTag: "Divine Kingdom Origin",
        tone: "emerald",
        bookCode: "DAN",
        chapter: 2,
        startVerse: 34,
        endVerse: 35,
      },
      {
        label: "Four Kingdoms Interpreted",
        fulfillmentTag: "Aramaic History Arc",
        tone: "navy",
        bookCode: "DAN",
        chapter: 2,
        startVerse: 36,
        endVerse: 43,
      },
      {
        label: "The Eternal Global Mountain",
        fulfillmentTag: "Mark 1:15 Horizon",
        tone: "terracotta",
        bookCode: "DAN",
        chapter: 2,
        startVerse: 44,
        endVerse: 45,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Monumental Progress",
      cultureView: "Babylonian royal inscriptions treated Nebuchadnezzar's empire as an eternal axis of civilization blessed by Marduk, assuming mighty conquerors perfected human order through ever-stronger monuments.",
      scriptureLabel: "Top-Heavy Empires & Humble Rock",
      scriptureSubversion: "Daniel's statue degrades from gold to iron-clay brittleness, revealing that empires never evolve into utopia—God's everlasting reign starts small, arrives 'without human hands,' and replaces them all.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What core interpretive error happens when readers focus exclusively on identifying modern politicians in the statue's ten toes?",
      options: [
        "They miss the plain central contrast between temporary top-heavy empires and God's enduring kingdom launched not by human hands.",
        "They overread the sequence of metals spiritually while overlooking the detailed geopolitical calendar encoded in the statue's feet.",
        "They assume the dream addresses Babylon's court exclusively rather than forecasting successive historical dynasties across centuries.",
        "They forget that Daniel interprets the final stone mainly as a warning about internal palace divisions rather than God's reign.",
      ],
      correctIndex: 0,
      explanation: 
        "Daniel 2 devotes its climax (vv. 44–45) not to sensational geopolitical guessing games, but to the humbling truth that God sets up and removes kings—and His stone-kingdom alone endures forever.",
      kind: "hermeneutics",
      connectionRef: "Luke 20:17–18",
    },
  },

  // 124
  "adv-w6-dan-3-6-resistance": {
    canonicalThread: {
      arcTitle: "Faithful Presence Under Hostile Empire",
      nodes: [
        {
          ref: "Jer 29:7",
          stage: "Exile Ethic",
          summary: "Exiles are commanded to seek Babylon's welfare without adopting its idols.",
        },
        {
          ref: "Dan 3:16–18",
          stage: "Furnace Trial",
          summary: "Three young exiles refuse coerced idolatry with 'even if He does not' fidelity.",
          isCurrent: true,
        },
        {
          ref: "Acts 5:29",
          stage: "Early Church",
          summary: "Apostles echo exilic courage before hostile councils: obey God rather than human mandates.",
        },
        {
          ref: "Rev 13:15",
          stage: "Apocalyptic Echo",
          summary: "Final-era saints face renewed image-worship decrees calling for steadfast endurance.",
        },
      ],
    },
    movements: [
      {
        label: "'Even If He Does Not' Defiance",
        fulfillmentTag: "Unconditional Loyalty",
        tone: "terracotta",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 16,
        endVerse: 23,
      },
      {
        label: "Fourth Figure in the Unbound Fire",
        fulfillmentTag: "Immanuel Presence",
        tone: "gold",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 24,
        endVerse: 28,
      },
      {
        label: "Sealed Den & Sleepless King",
        fulfillmentTag: "Subverting 'Unchangeable' Law",
        tone: "navy",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 16,
        endVerse: 20,
      },
      {
        label: "Angelic Rescue & Imperial Decree",
        fulfillmentTag: "Living God Exalted",
        tone: "emerald",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 21,
        endVerse: 27,
      },
    ],
    cultureContrast: {
      cultureLabel: "Totalizing Imperial Liturgies",
      cultureView: "Nebuchadnezzar's 90-ft gold statue and Darius's 30-day prayer edict weaponized civic unity and 'unchangeable' law, forcing every ethnic minority to prove loyalty by bowing exclusively to state-sponsored divinity.",
      scriptureLabel: "Loyal Dissent Without Violence",
      scriptureSubversion: "Daniel and his friends serve the empire competently yet draw an immovable line at worship—proving true allegiance belongs to the God who walks inside flames and overrules 'irrevocable' royal seals.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why does quoting Daniel 3 and 6 as a guarantee that faithful Christians will never suffer harm misread the text?",
      options: [
        "Because miraculous rescues applied exclusively to royal officials serving inside exile courts rather than ordinary believers.",
        "Because even if He does not refuses transactional faith, honoring loyalty whether deliverance comes through escape or death.",
        "Because both narratives highlight clever courtroom persuasion as the real safeguard protecting faithful minorities in diaspora.",
        "Because the stories intentionally exaggerate historical danger to reassure anxious readers that trials rarely turn truly fatal.",
      ],
      correctIndex: 1,
      explanation: 
        "Daniel 3:18 ('even if He does not') is the theological anchor of both stories (echoed by Heb 11:33–38): God is certainly able to deliver, yet faith obeys because He is worthy—not because physical survival is contractually promised.",
      kind: "hermeneutics",
      connectionRef: "Heb 11:33–38",
    },
  },

  // 125
  "adv-daniel-7": {
    canonicalThread: {
      arcTitle: "The Cloud-Riding Son of Man",
      nodes: [
        {
          ref: "Ps 110:1",
          stage: "Royal Psalm",
          summary: "YHWH invites the Davidic Lord to share the heavenly throne until foes are subdued.",
        },
        {
          ref: "Dan 7:13–14",
          stage: "Apocalyptic Vision",
          summary: "Amid monster-like empires, a truly human One rides heaven's clouds to receive eternal rule.",
          isCurrent: true,
        },
        {
          ref: "Mark 14:62",
          stage: "Sanhedrin Trial",
          summary: "Jesus fuses Daniel 7:13 and Psalm 110:1, prompting the high priest's charge of blasphemy.",
        },
        {
          ref: "Rev 1:7",
          stage: "Final Unveiling",
          summary: "The risen Son of Man returns on the clouds for every tribe and tongue to see.",
        },
      ],
    },
    movements: [
      {
        label: "Four Beasts From the Chaos Sea",
        fulfillmentTag: "Gen 1 Disorder Reversed",
        tone: "terracotta",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Courtroom of the Ancient of Days",
        fulfillmentTag: "Heavenly Verdict",
        tone: "gold",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 9,
        endVerse: 12,
      },
      {
        label: "Son of Man Given Eternal Dominion",
        fulfillmentTag: "Mark 14:62 Claim",
        tone: "navy",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Chaos-Monster Imperial Iconography",
      cultureView: "Babylon's Ishtar Gate celebrated winged lions and mythic beasts as invincible guardians of empire, portraying order as achieved through monstrous dominance over the turbulent sea.",
      scriptureLabel: "Truly Human, Divinely Exalted Rule",
      scriptureSubversion: "Daniel flips the propaganda: roaring empires *are* the chaos beasts rising from the sea, while God's true everlasting dominion belongs to a gentle human figure sharing YHWH's cloud-chariot.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why did first-century listeners react with shock when Jesus claimed the 'Son of Man' title from Daniel 7:13?",
      options: [
        "Because first-century audiences heard the phrase purely as a humble self-reference signaling ordinary prophetic mortality.",
        "Because the title implied a quiet priestly mediator avoiding political thrones rather than exercising sovereign royal authority.",
        "Because riding clouds was God's prerogative in Scripture, uniting true humanity with direct share in divine glory and worship.",
        "Because popular expectation reserved cloud imagery strictly for unnamed angelic messengers announcing future covenant renewal.",
      ],
      correctIndex: 2,
      explanation: 
        "People often flatten 'Son of Man' to mean merely 'ordinary human.' In Daniel 7:13–14, the human figure rides divine storm-clouds (cf. Ps 104:3) and receives universal worship (pĕlaḥ) offered only to God.",
      kind: "hermeneutics",
      connectionRef: "Mark 14:62",
    },
  },

  // 126
  "adv-daniel-9-prayer": {
    canonicalThread: {
      arcTitle: "Scripture-Fueled Corporate Repentance",
      nodes: [
        {
          ref: "Jer 29:10–14",
          stage: "Exilic Letter",
          summary: "God promises a 70-year limit to exile—coupled with wholehearted seeking and prayer.",
        },
        {
          ref: "Dan 9:1–19",
          stage: "Persian Transition",
          summary: "Reading Jeremiah's scroll drives blameless Daniel to confess 'we have sinned' in solidarity.",
          isCurrent: true,
        },
        {
          ref: "Neh 1:5–11",
          stage: "Post-Exilic Echo",
          summary: "Nehemiah mirrors Daniel's pattern, uniting corporate confession with covenant mercy.",
        },
        {
          ref: "1 John 1:9",
          stage: "New Covenant",
          summary: "Forgiveness and cleansing remain grounded solely in God's righteous faithfulness.",
        },
      ],
    },
    movements: [
      {
        label: "Reading Jeremiah Ignites Prayer",
        fulfillmentTag: "Jer 25 & 29 Promise",
        tone: "navy",
        bookCode: "DAN",
        chapter: 9,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "'We Have Sinned' in Solidarity",
        fulfillmentTag: "Deut 28–30 Confession",
        tone: "terracotta",
        bookCode: "DAN",
        chapter: 9,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "Vindicating God's Righteous Judgment",
        fulfillmentTag: "Covenant Honesty",
        tone: "emerald",
        bookCode: "DAN",
        chapter: 9,
        startVerse: 11,
        endVerse: 14,
      },
      {
        label: "Pleading Mercy for God's Name",
        fulfillmentTag: "Exodus 32 Echo",
        tone: "gold",
        bookCode: "DAN",
        chapter: 9,
        startVerse: 15,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Divination & Scapegoating",
      cultureView: "Mesopotamian court omens treated national disaster as ritual errors or rival sorcery, prompting elites to blame underlings and multiply magical appeasements to secure divine favor.",
      scriptureLabel: "Sovereign Promises & Humble Solidarity",
      scriptureSubversion: "Instead of pointing fingers at 'those wicked rebels,' blameless Daniel wears sackcloth, kneels inside Scripture's timeline, vindicates God's justice, and appeals strictly to His mercy and Name.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What false conclusion about God's sovereignty does Daniel 9:2–4 directly refute?",
      options: [
        "That historical prophecy unfolds on God's appointed timetable regardless of shifting imperial decrees across Babylon or Persia.",
        "That faithful leaders regularly study earlier canonical scrolls to anchor present hope inside enduring covenant promises.",
        "That corporate intercession appeals humbly to God's steadfast mercy rather than claiming moral merit earned by the people.",
        "That promised outcomes make prayer unnecessary, whereas Jeremiah's 70-year word actually ignited Daniel's urgent intercession.",
      ],
      correctIndex: 3,
      explanation: 
        "Jeremiah 29:10–12 pairs the 70-year promise directly with God's call to seek Him in prayer. Knowing God's sure word never breeds passive fatalism; it fuels bold, humble petition (Dan 9:2–4).",
      kind: "hermeneutics",
      connectionRef: "Jer 29:10–13",
    },
  },

  // 127
  "adv-ezr-neh-second-temple": {
    canonicalThread: {
      arcTitle: "Covenant Renewal Amid Diminished Glory",
      nodes: [
        {
          ref: "Ps 136:1",
          stage: "Liturgy",
          summary: "Israel's enduring refrain anchors worship in God's unbreakable steadfast love.",
        },
        {
          ref: "Ezra 3:10–13",
          stage: "Foundation Laid",
          summary: "Joyful shouts and weeping memories blend over the modest Second Temple footprint.",
          isCurrent: true,
        },
        {
          ref: "Neh 9:32–38",
          stage: "Public Renewal",
          summary: "The Bible's longest historical prayer pairs human guilt with God's unbroken justice.",
        },
        {
          ref: "Heb 12:18–24",
          stage: "Final Sanctuary",
          summary: "Renewed hearts approach the heavenly Zion whose glory no empire can diminish.",
        },
      ],
    },
    movements: [
      {
        label: "Foundation Laid With Antiphonal Praise",
        fulfillmentTag: "Ps 136 Refrain",
        tone: "gold",
        bookCode: "EZR",
        chapter: 3,
        startVerse: 8,
        endVerse: 11,
      },
      {
        label: "Weeping & Shouting Blended Together",
        fulfillmentTag: "Honest Lament + Hope",
        tone: "terracotta",
        bookCode: "EZR",
        chapter: 3,
        startVerse: 12,
        endVerse: 13,
      },
      {
        label: "'You Are Just; We Have Been Wicked'",
        fulfillmentTag: "Historical Confession",
        tone: "navy",
        bookCode: "NEH",
        chapter: 9,
        startVerse: 32,
        endVerse: 35,
      },
      {
        label: "Slaves in the Land Seal a Covenant",
        fulfillmentTag: "Unfinished Exile",
        tone: "emerald",
        bookCode: "NEH",
        chapter: 9,
        startVerse: 36,
        endVerse: 38,
      },
    ],
    cultureContrast: {
      cultureLabel: "Persian Restoration Propaganda",
      cultureView: "Imperial decrees like the Cyrus Cylinder cast returning captives as grateful, triumphant subjects praising the Great King for benevolent reconstruction and flawless new beginnings.",
      scriptureLabel: "Clear-Eyed Honesty & Unfinished Exile",
      scriptureSubversion: "Ezra-Nehemiah refuses triumphalist spin: elders openly weep for lost glory, and Nehemiah 9 confesses 'we are slaves today' in our own land—driving hope forward to a deeper Messiah-led restoration.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why is Nehemiah 9:36 ('Here we are today as slaves') a crucial clue for understanding the New Testament's arrival?",
      options: [
        "It shows geographic return had not ended spiritual exile under foreign rule, preparing for Jesus' true Kingdom liberation.",
        "It expresses exaggerated liturgical humility meant to win sympathy from Persian administrators auditing Jerusalem's tax tribute.",
        "It reflects nostalgia for Solomon's wealth generally without implying Israel still awaited deeper covenant restoration.",
        "It signals the community regretted leaving Babylon's stable commerce rather than expressing longing for divine deliverance.",
      ],
      correctIndex: 0,
      explanation: 
        "Even back in Judea with walls and an altar, Israel still paid heavy imperial tribute without a Davidic king or returning glory cloud. That honest ache in Nehemiah 9:36 explains the urgency of the Gospels.",
      kind: "hermeneutics",
      connectionRef: "Hag 2:9",
    },
  },

  // 128
  "adv-w6-hag-zec-spirit-temple": {
    canonicalThread: {
      arcTitle: "Cleansed Priesthood & Spirit-Built House",
      nodes: [
        {
          ref: "Exod 28:36–38",
          stage: "Sinai Priesthood",
          summary: "The high priest wears a clean turban bearing Israel's guilt before YHWH.",
        },
        {
          ref: "Zech 3:1–10",
          stage: "Post-Exile",
          summary: "YHWH rebukes the Accuser, strips Joshua's filthy garments, and announces the coming Branch.",
          isCurrent: true,
        },
        {
          ref: "Hag 2:6–9",
          stage: "Greater Glory",
          summary: "A seemingly humble house will welcome greater glory and lasting shalom.",
        },
        {
          ref: "Rom 8:33–34",
          stage: "Justification",
          summary: "No accuser can condemn those whom God Himself has declared righteous in Christ.",
        },
        {
          ref: "1 Cor 3:16",
          stage: "Spirit Temple",
          summary: "Believers now form God's living temple built not by human might but by His Spirit.",
        },
      ],
    },
    movements: [
      {
        label: "Shaking Nations & Greater Latter Glory",
        fulfillmentTag: "Luke 2:27 Horizon",
        tone: "gold",
        bookCode: "HAG",
        chapter: 2,
        startVerse: 6,
        endVerse: 9,
      },
      {
        label: "Accuser Silenced & Filthy Robes Replaced",
        fulfillmentTag: "Pure Justification",
        tone: "emerald",
        bookCode: "ZEC",
        chapter: 3,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "The Coming Branch Removes Sin in One Day",
        fulfillmentTag: "Jer 23:5 Echo",
        tone: "navy",
        bookCode: "ZEC",
        chapter: 3,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "'Not by Might' & Day of Small Things",
        fulfillmentTag: "Spirit Empowerment",
        tone: "terracotta",
        bookCode: "ZEC",
        chapter: 4,
        startVerse: 6,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Monumental Scale",
      cultureView: "Persian subjects measured a deity's prestige by marble budgets, gold tribute, and military power—mocking Jerusalem's tiny 516 BC walls as proof Israel's God had shrunk.",
      scriptureLabel: "Gracious Clothing & Spirit-Empowered Smallness",
      scriptureSubversion: "Zechariah reverses every metric: heaven delights in a humble plumb line held by faith, silences cosmic accusation with pure gift-garments, and declares God's house rises by Spirit power alone.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What happens when readers cite Haggai 2:9 ('the latter glory of this house will be greater') solely as a promise of architectural luxury under Herod?",
      options: [
        "They exaggerate minor construction delays while forgetting Ezra's elders openly celebrated the modest restored altar outside.",
        "They shrink cosmic shaking, global treasure, and divine peace to stonework, missing glory arriving in the incarnate Messiah.",
        "They confuse the later expansion with Ezekiel's visionary sanctuary rather than honoring Zerubbabel's humble timber frame.",
        "They overlook that Haggai spoke purely of renewed agricultural harvests financing brighter festival lamps inside the courtyard.",
      ],
      correctIndex: 1,
      explanation: 
        "Herod's later expansion added marble splendor, yet Haggai 2:6–9 explicitly climaxes in cosmic shaking (cf. Heb 12:26) and YHWH filling the house with His glory and šālôm—fulfilled when the Word made flesh entered the Second Temple and became the true Temple (John 1:14; 2:19–21).",
      kind: "hermeneutics",
      connectionRef: "Heb 12:26–28",
    },
  },

  // 129
  "adv-zechariah-king": {
    canonicalThread: {
      arcTitle: "The Gentle & Pierced King",
      nodes: [
        {
          ref: "1 Kgs 1:38–39",
          stage: "Solomon's Entry",
          summary: "David's royal heir rides a humble mule to signal peaceful enthronement.",
        },
        {
          ref: "Zech 9:9–10",
          stage: "Post-Exile Hope",
          summary: "Zion's righteous King arrives on a donkey to abolish war horses and speak global peace.",
          isCurrent: true,
        },
        {
          ref: "Matt 21:4–5",
          stage: "Palm Sunday",
          summary: "Jesus deliberately stages His entry into Jerusalem to claim Zechariah's meek kingship.",
        },
        {
          ref: "John 19:37",
          stage: "Calvary",
          summary: "The pierced side of Jesus fulfills Zechariah 12:10's astonishing 'look on Me' oracle.",
        },
      ],
    },
    movements: [
      {
        label: "Zion's Righteous King on a Donkey",
        fulfillmentTag: "Matt 21:5 Fulfillment",
        tone: "gold",
        bookCode: "ZEC",
        chapter: 9,
        startVerse: 9,
        endVerse: 9,
      },
      {
        label: "War Chariots Broken for Global Peace",
        fulfillmentTag: "Disarmed Kingdom",
        tone: "emerald",
        bookCode: "ZEC",
        chapter: 9,
        startVerse: 10,
        endVerse: 10,
      },
      {
        label: "Grace Poured Out Before the Pierced One",
        fulfillmentTag: "John 19:37 Citation",
        tone: "terracotta",
        bookCode: "ZEC",
        chapter: 12,
        startVerse: 10,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Hellenistic & Roman Triumphal Entries",
      cultureView: "Conquering generals entered cities astride towering white war horses or chariots, flaunting chained captives and spear-won spoils to broadcast terror across subjected provinces.",
      scriptureLabel: "Disarmed Meekness & Wounded Sovereign",
      scriptureSubversion: "Zechariah pictures a King who banishes chariots and enters on a colt of burden—then shocks monotheistic expectations by having YHWH declare, 'They will look on Me, the One they pierced.'",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why is the first-person pronoun in Zechariah 12:10 ('they will look on Me, the one they have pierced') so exegetically explosive?",
      options: [
        "Because the verse refers strictly to public grief over an unnamed military captain falling during Jerusalem's late defense.",
        "Because the Hebrew phrasing preserves a rare poetic lament borrowed freely from neighboring annual harvest mourning customs.",
        "Because God speaks as the pierced One yet shifts to mourn for him, unlocking a divine-human mystery fulfilled at Calvary.",
        "Because ancient scribes regularly alternated first- and third-person pronouns randomly without carrying theological weight.",
      ],
      correctIndex: 2,
      explanation: 
        "The striking pronoun pivot in Zechariah 12:10 ('on Me… for him') refuses simplistic resolution—until the New Testament reveals YHWH's own pierced representative, Jesus Christ, opening a fountain of grace and supplication (John 19:37).",
      kind: "hermeneutics",
      connectionRef: "John 19:37",
    },
  },

  // 130
  "adv-w6-esther-providence": {
    canonicalThread: {
      arcTitle: "Hidden Providence & The Great Reversal",
      nodes: [
        {
          ref: "Gen 50:20",
          stage: "Patriarchs",
          summary: "What brothers intend for ruin, God quietly weaves into rescue for many lives.",
        },
        {
          ref: "Esth 4:14",
          stage: "Persian Susa",
          summary: "Without naming God once, Mordecai trusts deliverance will arise while summoning Esther's courage.",
          isCurrent: true,
        },
        {
          ref: "Esth 8:15–17",
          stage: "Purim Reversal",
          summary: "The royal death-date flips into light, joy, honor, and Gentiles joining Israel.",
        },
        {
          ref: "Rom 8:28",
          stage: "New Covenant",
          summary: "God providentially works even opaque, hostile circumstances for His people's good.",
        },
      ],
    },
    movements: [
      {
        label: "'For Such a Time as This'",
        fulfillmentTag: "Sovereignty + Courage",
        tone: "navy",
        bookCode: "EST",
        chapter: 4,
        startVerse: 12,
        endVerse: 14,
      },
      {
        label: "'If I Perish, I Perish'",
        fulfillmentTag: "Costly Intercession",
        tone: "terracotta",
        bookCode: "EST",
        chapter: 4,
        startVerse: 15,
        endVerse: 17,
      },
      {
        label: "Counter-Edict Races Across the Empire",
        fulfillmentTag: "Reversing Haman's Seal",
        tone: "gold",
        bookCode: "EST",
        chapter: 8,
        startVerse: 11,
        endVerse: 14,
      },
      {
        label: "Light, Joy & Purim Reversal",
        fulfillmentTag: "Exile Survival & Witness",
        tone: "emerald",
        bookCode: "EST",
        chapter: 8,
        startVerse: 15,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Persian Fate & Casting Lots (Pur)",
      cultureView: "Courtiers like Haman cast dice (*pur*) before imperial deities to pick a 'lucky' genocide date, trusting blind fate and inflexible Persian royal decrees signed with the king's ring.",
      scriptureLabel: "Silent, Unstoppable Providence",
      scriptureSubversion: "By omitting God's explicit name while stacking ironic 'coincidences' (sleeplessness, gallows reversal, royal counter-mail), Esther teaches diaspora believers that God rules the dice without needing fanfare.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What mistake do readers make when they treat Esther's silence about God as evidence of a weak, secular book?",
      options: [
        "They assume the court chronicle survives purely as an origin story for Purim detached from Israel's wider covenant story.",
        "They treat the narrator's restraint as mild skepticism common among wealthy diaspora officials living far from the temple.",
        "They notice the Persian setting mainly to excuse Esther's silence rather than tracing moral courage inside the palace.",
        "They miss deliberate artistry, since hiding God's name mirrors diaspora life while exposing His hand behind reversals.",
      ],
      correctIndex: 3,
      explanation: 
        "Esther's silence is rhetorical genius, not secular skepticism. Mordecai's certainty that deliverance 'will arise from another place' (Esth 4:14) openly rests on Israel's unbreakable Abrahamic covenant.",
      kind: "hermeneutics",
      connectionRef: "Gen 12:3",
    },
  },

  // 131
  "adv-mal-4-elijah": {
    canonicalThread: {
      arcTitle: "The 400-Year Bridge to the Dawn",
      nodes: [
        {
          ref: "1 Kgs 18:37",
          stage: "Mount Carmel",
          summary: "Elijah prays to turn Israel's divided hearts back to YHWH alone.",
        },
        {
          ref: "Mal 4:1–6",
          stage: "OT Finale",
          summary: "Torah, Sun of Righteousness, and coming Elijah hang two lanterns across silent centuries.",
          isCurrent: true,
        },
        {
          ref: "Luke 1:17",
          stage: "NT Opening",
          summary: "Gabriel quotes Malachi 4:6 verbatim to announce John the Baptist's prophetic mission.",
        },
        {
          ref: "Mark 5:27–30",
          stage: "Healing Wings",
          summary: "A suffering woman reaches for Messiah's robe-hem (*kanaph*/tassel) expecting healing.",
        },
      ],
    },
    movements: [
      {
        label: "Sun of Righteousness With Healing Wings",
        fulfillmentTag: "Mal 4:2 / Luke 1:78",
        tone: "gold",
        bookCode: "MAL",
        chapter: 4,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Remember Moses & Watch for Elijah",
        fulfillmentTag: "Law + Prophets Bridge",
        tone: "navy",
        bookCode: "MAL",
        chapter: 4,
        startVerse: 4,
        endVerse: 6,
      },
    ],
    cultureContrast: {
      cultureLabel: "Persian Solar Deities & Post-Exilic Cynicism",
      cultureView: "Weary Judeans doubted justice mattered while surrounding empires honored cosmic sun-gods as emblems of royal law and unavoidable fate.",
      scriptureLabel: "Merciful Dawn & Restored Generations",
      scriptureSubversion: "Malachi reclaims solar imagery for YHWH's righteous healing—comparing freed believers to leaping calves—and pairs Torah memory with a reconciling Elijah who heals fractured families before judgment.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: How did Jesus resolve the Second Temple expectation that Elijah must literally descend from heaven before Messiah arrives?",
      options: [
        "By explaining John came in Elijah's spirit and power, offering typological fulfillment rather than literal physical return.",
        "By reinterpreting Malachi's closing promise purely as a poetic symbol describing internal repentance inside every believer.",
        "By placing the expected arrival strictly after His own ministry ended, separating John entirely from Malachi's oracle.",
        "By pointing toward His own prophetic teaching style exclusively while treating John simply as an ordinary desert preacher.",
      ],
      correctIndex: 0,
      explanation: 
        "Old Testament prophecy routinely signals future messengers by the names of past archetypes (just as Messiah is called 'David'). John's desert dress, bold repentance call, and heart-turning ministry fulfill Malachi 4:5–6 (Luke 1:17; Matt 11:14).",
      kind: "hermeneutics",
      connectionRef: "Matt 11:14",
    },
  },

  // 132
  "adv-e8-between-apocalyptic": {
    canonicalThread: {
      arcTitle: "Faithful Wisdom Between the Testaments",
      nodes: [
        {
          ref: "Dan 11:31–35",
          stage: "Seleucid Crisis",
          summary: "Desecration and flattery test who truly knows God during Antiochus IV's persecution.",
          isCurrent: true,
        },
        {
          ref: "Matt 24:15",
          stage: "Olivet Discourse",
          summary: "Jesus treats Antiochus's 'abomination of desolation' as a real historical pattern pointing ahead.",
        },
        {
          ref: "2 Thess 2:4",
          stage: "Apostolic Warning",
          summary: "Paul applies Daniel's temple-defiling arrogance pattern to the final man of lawlessness.",
        },
        {
          ref: "Rev 12:11",
          stage: "Martyr Victory",
          summary: "Refined witnesses overcome hostile empire not by flattery, but by faithful testimony.",
        },
      ],
    },
    movements: [
      {
        label: "Persia Yields to Divided Greece",
        fulfillmentTag: "Historical Precision",
        tone: "navy",
        bookCode: "DAN",
        chapter: 11,
        startVerse: 2,
        endVerse: 4,
      },
      {
        label: "Temple Desecration & Faithful Resistance",
        fulfillmentTag: "Matt 24:15 Pattern",
        tone: "terracotta",
        bookCode: "DAN",
        chapter: 11,
        startVerse: 31,
        endVerse: 32,
      },
      {
        label: "Refining Fire Until the Appointed End",
        fulfillmentTag: "Cruciform Wisdom",
        tone: "emerald",
        bookCode: "DAN",
        chapter: 11,
        startVerse: 33,
        endVerse: 35,
      },
    ],
    cultureContrast: {
      cultureLabel: "Hellenistic Cultural Assimilation",
      cultureView: "Seleucid king Antiochus IV Epiphanes ('God Manifest') sought empire unity by banning Sabbath and circumcision, flattering accommodating elites, and renaming Jerusalem's altar for Zeus Olympios.",
      scriptureLabel: "Unbribable Fidelity & Refining Hope",
      scriptureSubversion: "Daniel 11:32–35 refuses to equate martyrdom with defeat: those who deeply know their God stand firm without selling out, turning persecution into refining preparation for God's appointed hour.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What error happens when readers assume Jesus' quote of 'the abomination of desolation' (Matt 24:15) cancels out its historical fulfillment under Antiochus IV?",
      options: [
        "They treat Jesus' warning purely as figurative moral advice without intending any connection to literal events in Judea.",
        "They miss multi-horizon typology where Antiochus fulfilled Daniel's pattern and set the template Jesus applies beyond.",
        "They confuse Daniel's historical crisis under Greek rulers with later Maccabean festival songs celebrating altar purification.",
        "They assume Matthew borrowed a generic warning phrase loosely without echoing Daniel's specific prophetic framework.",
      ],
      correctIndex: 1,
      explanation: 
        "Recognizing historical fulfillment (Antiochus IV, 167 BC) plus typological recurrence (AD 70 and beyond) prevents false either/or traps. Real past events furnished the exact pattern Jesus invokes to warn first-century disciples.",
      kind: "hermeneutics",
      connectionRef: "Matt 24:15",
    },
  },

  // 133
  "adv-e8-between-second-temple": {
    canonicalThread: {
      arcTitle: "Preparing the Way in the Fullness of Time",
      nodes: [
        {
          ref: "Isa 40:3–5",
          stage: "Exilic Herald",
          summary: "A wilderness voice clears the royal highway for YHWH's visible glory to return.",
          isCurrent: true,
        },
        {
          ref: "Matt 3:1–3",
          stage: "Jordan Wilderness",
          summary: "John the Baptist steps into Isaiah 40:3's role, calling Judea to repent for the King.",
        },
        {
          ref: "Gal 4:4–7",
          stage: "Fullness of Time",
          summary: "God sends His Son under Torah at history's exact hinge to adopt slaves as heirs.",
        },
        {
          ref: "Rev 5:9–10",
          stage: "Global Family",
          summary: "Adopted heirs from every tongue fulfill the global vision of Isaiah 40:5.",
        },
      ],
    },
    movements: [
      {
        label: "Wilderness Highway for Returning Glory",
        fulfillmentTag: "1QIsaᵃ & John the Baptist",
        tone: "gold",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "Born Under Law to Redeem Slaves",
        fulfillmentTag: "Incarnation Purpose",
        tone: "navy",
        bookCode: "GAL",
        chapter: 4,
        startVerse: 4,
        endVerse: 5,
      },
      {
        label: "Spirit-Cry 'Abba' & Full Adoption",
        fulfillmentTag: "New-Covenant Heirs",
        tone: "emerald",
        bookCode: "GAL",
        chapter: 4,
        startVerse: 6,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Second Temple Sectarian Isolation",
      cultureView: "Qumran Essenes retreated to the Judean desert reading Isaiah 40:3 as a call to separate from a corrupt Temple and copy scrolls for an exclusive 'sons of light' remnant.",
      scriptureLabel: "Open Highway & Adopted World-Family",
      scriptureSubversion: "Jesus fulfills Isaiah 40:3 not by retreating into a walled desert compound, but by sending His Son into history's Roman-Greek crossroads so *all* humanity sees God's glory and cries 'Abba, Father!'",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: How does comparing Qumran's use of Isaiah 40:3 with John the Baptist's illuminate the uniqueness of the Gospel?",
      options: [
        "Both movements viewed Isaiah's highway metaphor mainly as private inner study while discouraging bold public calls to repent.",
        "Qumran awaited an immediate military campaign opening Jerusalem, whereas John withdrew quietly into monastic desert caves.",
        "Qumran withdrew into sectarian isolation over scrolls, while John preached an open highway welcoming sinners to returning God.",
        "The scrolls used Isaiah 40 strictly as liturgical poetry for feast days, leaving Messianic hope outside daily community life.",
      ],
      correctIndex: 2,
      explanation: 
        "The Dead Sea Scrolls confirm both extraordinary textual preservation (1QIsaᵃ) and genuine Second Temple longing—highlighting how radically open and outward Jesus' fulfillment of Isaiah 40 proved to be.",
      kind: "hermeneutics",
      connectionRef: "John 1:23",
    },
  },

  // 134
  "adv-matthew-genealogy": {
    canonicalThread: {
      arcTitle: "Abrahamic Blessing Through David's Line",
      nodes: [
        {
          ref: "Gen 12:3",
          stage: "Abrahamic Oath",
          summary: "God vows all families of the earth will be blessed through Abraham's seed.",
        },
        {
          ref: "2 Sam 7:12–16",
          stage: "Davidic Promise",
          summary: "A royal descendant from David's house will rule on an eternal throne.",
        },
        {
          ref: "Matt 1:1–17",
          stage: "Gospel Overture",
          summary: "Three 14-generation epochs—framed with four outsider women—converge on Jesus Messiah.",
          isCurrent: true,
        },
        {
          ref: "Rev 7:9",
          stage: "Global Harvest",
          summary: "Every nation welcomes the Lamb from the line of Judah's unexpected family tree.",
        },
      ],
    },
    movements: [
      {
        label: "Abraham to David: Promise & Outsiders",
        fulfillmentTag: "Tamar, Rahab, Ruth",
        tone: "gold",
        bookCode: "MAT",
        chapter: 1,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Solomon to Exile: Failed Kings & Mercy",
        fulfillmentTag: "Royal Decline",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 1,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "Exile to Messiah: Quiet Continuity",
        fulfillmentTag: "D-W-D = 14 Symmetry",
        tone: "navy",
        bookCode: "MAT",
        chapter: 1,
        startVerse: 12,
        endVerse: 16,
      },
      {
        label: "The Three-Times-Fourteen Keynote",
        fulfillmentTag: "Davidic Gematria",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 1,
        startVerse: 17,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman & Royal Pedigrees",
      cultureView: "Ancient dynastic lists scrubbed scandals, omitted foreign mothers, and inflated heroic purity to legitimize an emperor's divine right to rule by flawless bloodline.",
      scriptureLabel: "Grace-Soaked Royal Inclusion",
      scriptureSubversion: "Matthew deliberately flags Tamar, Rahab, Ruth, and 'Uriah's wife'—plus failed kings like Manasseh—to announce a Messiah who redeems the scandalized and gathers Gentile outsiders from line one.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why do critics misunderstand Matthew 1:17 when they attack it for omitting a few historical kings (e.g., between Joram and Uzziah)?",
      options: [
        "Because Matthew relied on abbreviated oral summaries circulating in Galilee without intending historical accuracy in lineage.",
        "Because royal scribes customarily dropped unpopular monarchs purely to protect the reputation of later Davidic households.",
        "Because ancient readers viewed genealogical lists as decorative prefaces rather than tracking actual family descent carefully.",
        "Because Hebrew genealogies telescoped names for theology, shaping three balanced fourteens echoing David's numerical value.",
      ],
      correctIndex: 3,
      explanation: 
        "Skipping intermediate generations was standard biblical practice (cf. Ezra 7:1–5). Matthew 1:17 isn't making a math slip; he's orchestrating a literary fanfare that shouts 'Son of David' (D-W-D = 4+6+4 = 14) in three rhythmic movements.",
      kind: "hermeneutics",
      connectionRef: "Ruth 4:18–22",
    },
  },

  // 135
  "adv-mat-2-new-moses": {
    canonicalThread: {
      arcTitle: "Jesus Recapitulates Israel's Exodus",
      nodes: [
        {
          ref: "Exod 1:22",
          stage: "First Exodus",
          summary: "Pharaoh slaughters Hebrew boys while God shields Moses to rescue Israel.",
        },
        {
          ref: "Hos 11:1",
          stage: "Prophetic Recall",
          summary: "Hosea remembers God's tender love calling His firstborn son Israel out of Egypt.",
        },
        {
          ref: "Matt 2:13–23",
          stage: "True Son & New Moses",
          summary: "Jesus relives Egypt, persecution, and Ramah's grief—fulfilling Israel's story faithfully.",
          isCurrent: true,
        },
        {
          ref: "Luke 9:30–31",
          stage: "Transfiguration",
          summary: "Moses and Elijah discuss Jesus' ultimate 'exodus' to be accomplished at Jerusalem.",
        },
      ],
    },
    movements: [
      {
        label: "Flight to Egypt & Hosea 11:1",
        fulfillmentTag: "True Son Typology",
        tone: "gold",
        bookCode: "MAT",
        chapter: 2,
        startVerse: 13,
        endVerse: 15,
      },
      {
        label: "Bethlehem Slaughter & Ramah's Weeping",
        fulfillmentTag: "Jer 31:15 Echo",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 2,
        startVerse: 16,
        endVerse: 18,
      },
      {
        label: "Return & Humble Nazareth Branch",
        fulfillmentTag: "Isa 11:1 Nēṣer",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 2,
        startVerse: 19,
        endVerse: 23,
      },
    ],
    cultureContrast: {
      cultureLabel: "Herodian Brutality & Propaganda",
      cultureView: "Herod the Great styled himself 'King of the Jews' through massive marble temples and paranoid purges of rival heirs, securing power through Rome and ruthless violence.",
      scriptureLabel: "Recapitulating Exile in Humility",
      scriptureSubversion: "The true King flees into Egypt as a refugee, shares Israel's bitter weeping from Ramah, and grows up in obscure Nazareth—fulfilling the humble 'shoot/branch' (*nēṣer*) of Jesse.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why does accusing Matthew of 'misquoting Hosea 11:1 out of context' miss how biblical fulfillment (*plēroō*) works?",
      options: [
        "He applies typological fulfillment, honoring Hosea's Exodus sense while unveiling Jesus completing Israel's whole history.",
        "He reuses a familiar phrase purely as poetic ornament without claiming real theological correspondence between both events.",
        "He argues Hosea's opening line remained unfulfilled historically until Jesus finally arrived to give it actual meaning.",
        "He cites Greek phrasing selectively to contrast Christ's peaceful childhood sharply against Israel's earlier desert murmuring.",
      ],
      correctIndex: 0,
      explanation: 
        "Hosea 11:1 plainly looks back at the Exodus. By invoking fulfillment (plēroō), Matthew activates a rich Exodus drama where Herod plays Pharaoh, Jesus plays both Israel and Moses, and Ramah's grief (Jer 31:15) anticipates restoration.",
      kind: "hermeneutics",
      connectionRef: "Jer 31:15",
    },
  },

  // 136
  "adv-luk-1-hymns": {
    canonicalThread: {
      arcTitle: "Songs of Abrahamic Mercy & Dawn",
      nodes: [
        {
          ref: "1 Sam 2:1–10",
          stage: "Hannah's Song",
          summary: "A humbled mother celebrates God toppling the proud and exalting His anointed King.",
        },
        {
          ref: "Luke 1:46–55",
          stage: "Magnificat",
          summary: "Mary casts Jesus' birth as the decisive fulfillment of God's oath to Abraham.",
          isCurrent: true,
        },
        {
          ref: "Luke 1:68–79",
          stage: "Benedictus",
          summary: "Zechariah sings of forgiveness and the rising Dawn guiding feet into peace.",
        },
        {
          ref: "Rev 15:3–4",
          stage: "Final Hymn",
          summary: "Redeemed saints sing the enduring song of Moses and the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Personal Wonder at the Mighty One",
        fulfillmentTag: "1 Sam 2 Echo",
        tone: "gold",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 46,
        endVerse: 50,
      },
      {
        label: "Prophetic Reversal & Oath to Abraham",
        fulfillmentTag: "Gen 12 Fulfillment",
        tone: "terracotta",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 51,
        endVerse: 55,
      },
      {
        label: "Horn of David & Covenant Remembrance",
        fulfillmentTag: "2 Sam 7 Fulfillment",
        tone: "navy",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 68,
        endVerse: 75,
      },
      {
        label: "John's Mission & the Rising Dawn",
        fulfillmentTag: "Mal 4:2 & Zech 6:12",
        tone: "emerald",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 76,
        endVerse: 79,
      },
    ],
    cultureContrast: {
      cultureLabel: "Augustan Peace (Pax Romana)",
      cultureView: "Roman civic poetry hailed Caesar Augustus as the divine savior bringing world peace through legions, taxes, and marble altars—depicting imperial hierarchy as permanent natural order.",
      scriptureLabel: "Upside-Down Mercy & True Shalom",
      scriptureSubversion: "Before a single angel greets shepherds, Mary and Zechariah proclaim a revolution rooted in Abraham's oath: pride scattered, hungry filled, sins forgiven, and true peace shining onto death's shadow.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why are Mary's verbs in Luke 1:51–53 ('He has brought down rulers… filled the hungry') written in the past/aorist tense even before Jesus' birth?",
      options: [
        "Mary recalls past political turnovers in Judea as reassuring proof that proud rulers rarely keep authority indefinitely.",
        "They act as prophetic aorists, echoing victory hymns speaking of God's reversal as already sealed once Messiah arrives.",
        "Luke mirrors classical Greek storytelling habits that narrate hopeful wishes in past tense to soften dramatic tension.",
        "The hymn celebrates John's birth primarily, looking back gratefully on the silent relief granted inside Zechariah's home.",
      ],
      correctIndex: 1,
      explanation: 
        "Steeped in Hannah's song (1 Sam 2) and the Psalms, Mary sings with covenant certainty in Luke 1:51–53: the moment God takes flesh in her womb, the defeat of arrogance and hunger is as good as done.",
      kind: "hermeneutics",
      connectionRef: "1 Sam 2:1–10",
    },
  },

  // 137
  "adv-w6-luk-2-simeon": {
    canonicalThread: {
      arcTitle: "Light to the Nations in the Temple",
      nodes: [
        {
          ref: "Isa 49:6",
          stage: "Servant Song",
          summary: "God vows His Servant will be a light bringing salvation to the ends of the earth.",
        },
        {
          ref: "Luke 2:25–35",
          stage: "Temple Dedication",
          summary: "Holding the poverty-born child, Simeon announces Gentile light and a piercing sword.",
          isCurrent: true,
        },
        {
          ref: "Luke 2:41–52",
          stage: "Boy in the Temple",
          summary: "At age twelve, Jesus names God uniquely 'My Father' while growing in genuine humanity.",
        },
        {
          ref: "Acts 13:47",
          stage: "Gentile Mission",
          summary: "Paul cites Isaiah 49:6 as the mandate driving Christ's light across the Roman world.",
        },
      ],
    },
    movements: [
      {
        label: "Simeon's Nunc Dimittis & Gentile Light",
        fulfillmentTag: "Isa 49:6 Fulfillment",
        tone: "gold",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 25,
        endVerse: 32,
      },
      {
        label: "A Piercing Sword & Anna's Witness",
        fulfillmentTag: "Cross Foreshadowed",
        tone: "terracotta",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 33,
        endVerse: 38,
      },
      {
        label: "Galilean Growth in Wisdom & Grace",
        fulfillmentTag: "Authentic Humanity",
        tone: "emerald",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 39,
        endVerse: 40,
      },
      {
        label: "Twelve-Year-Old Son in the Father's House",
        fulfillmentTag: "First Recorded Words",
        tone: "navy",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 41,
        endVerse: 52,
      },
    ],
    cultureContrast: {
      cultureLabel: "Elite Status & Temple Stratification",
      cultureView: "First-century Mediterranean society honored wealth, male pedigree, and elite priestly rank, often overlooking widows, peasants, and Gentiles relegated to outer courts.",
      scriptureLabel: "Hidden Majesty Among the Humble",
      scriptureSubversion: "The world's Light enters under Torah's lowest-income bird offering (Lev 12:8), is heralded first by an aging layperson and an 84-year-old widow, and reveals hearts from the margins.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What imbalance occurs when readers ignore Luke 2:52 ('Jesus grew in wisdom and stature') while defending His full deity?",
      options: [
        "They understate the cultural honor young Jewish sons owed village elders during annual Passover pilgrimages to Jerusalem.",
        "They treat Jesus' childhood summary strictly as symbolic allegory celebrating spiritual maturity inside the early church.",
        "They drift toward docetism, treating humanity like a costume, whereas Luke insists Jesus truly experienced learning and growth.",
        "They overlook that Luke contrasts human growth sharply against divine wisdom rather than uniting both inside one person.",
      ],
      correctIndex: 2,
      explanation: 
        "Orthodox Christology holds both mysteries tightly: at age 12 Jesus uniquely calls the Temple 'My Father's house' (Luke 2:49), yet genuinely grows in wisdom, stature, and favor (v. 52).",
      kind: "hermeneutics",
      connectionRef: "Isa 49:6",
    },
  },

  // 138
  "adv-mat-4-wilderness": {
    canonicalThread: {
      arcTitle: "True Israel Wins the Wilderness Test",
      nodes: [
        {
          ref: "Deut 8:2–3",
          stage: "Sinai Wilderness",
          summary: "God humbles Israel 40 years with hunger to teach reliance on every word from His mouth.",
        },
        {
          ref: "Matt 4:1–11",
          stage: "Judean Desert",
          summary: "Led by the Spirit, Jesus overcomes all three classic Israel failures in 40 days.",
          isCurrent: true,
        },
        {
          ref: "Heb 4:15",
          stage: "Great High Priest",
          summary: "Because He endured real temptation without sin, Jesus sympathizes deeply with our weakness.",
        },
        {
          ref: "Rev 11:15",
          stage: "Crown Through Cross",
          summary: "All world kingdoms belong rightfully to Christ—won by obedience, not Satan's shortcut.",
        },
      ],
    },
    movements: [
      {
        label: "Test 1: Stones, Bread & Every Word",
        fulfillmentTag: "Deut 8:3 Answer",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Test 2: Temple Pinnacle & Presumption",
        fulfillmentTag: "Deut 6:16 Answer",
        tone: "navy",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 5,
        endVerse: 7,
      },
      {
        label: "Test 3: Crown-Without-Cross Rejected",
        fulfillmentTag: "Deut 6:13 Answer",
        tone: "gold",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 8,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Patronage & Instant Triumph",
      cultureView: "Imperial destiny stories celebrated heroic shortcuts, spectacular public stunts, and tactical alliances with powerful patrons to seize kingdoms immediately without suffering.",
      scriptureLabel: "Obedient Sonship & Plain Scripture",
      scriptureSubversion: "Jesus refuses spectacle, comfort-first miracles, and painless crowns—answering twisted proof-texts (Ps 91) with whole-context trust drawn straight from Israel's wilderness manual (Deuteronomy 6–8).",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: What hermeneutical trap did Satan model in Matthew 4:6 by quoting Psalm 91:11–12?",
      options: [
        "He interpreted metaphorical psalm poetry strictly as literal instruction, ignoring how wisdom hymns celebrate inner security.",
        "He quoted a royal enthronement ode meant strictly for Davidic kings, overlooking Jesus' humble role during wilderness trials.",
        "He shifted focus from trusting God's Word toward questioning whether the angels truly obeyed divine commands in Jerusalem.",
        "He isolated a true promise from its context of humble trust, twisting it to manufacture a reckless test of God.",
      ],
      correctIndex: 3,
      explanation: 
        "Scripture must be interpreted by Scripture in full context. Jesus refutes isolated proof-texting not by rejecting Psalm 91:11–12, but by balancing it with Deuteronomy 6:16 ('Do not test the Lord').",
      kind: "hermeneutics",
      connectionRef: "Deut 6:16",
    },
  },

  // 139
  "adv-mrk-1-exodus": {
    canonicalThread: {
      arcTitle: "Mark's New Exodus Prologue",
      nodes: [
        {
          ref: "Gen 1:1",
          stage: "Creation",
          summary: "In the beginning, God's Spirit hovers over waters as His voice creates anew.",
        },
        {
          ref: "Mal 3:1",
          stage: "Messenger",
          summary: "YHWH promises a herald clearing the path before He suddenly comes to His people.",
        },
        {
          ref: "Mark 1:1–15",
          stage: "Gospel Launch",
          summary: "Heavens tear open at the Jordan, launching the New Exodus and announcing the Kingdom.",
          isCurrent: true,
        },
        {
          ref: "Mark 15:38–39",
          stage: "Calvary Bookend",
          summary: "The same verb *schizō* rips the Temple veil, confirming the crucified Jesus as Son of God.",
        },
      ],
    },
    movements: [
      {
        label: "Composite Desert-Highway Overture",
        fulfillmentTag: "Exod 23 + Mal 3 + Isa 40",
        tone: "gold",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Elijah-Clad Herald at the Jordan",
        fulfillmentTag: "Spirit-Baptizer Announced",
        tone: "emerald",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 4,
        endVerse: 8,
      },
      {
        label: "Heavens Torn Open & Beloved Son",
        fulfillmentTag: "Mark 15:38 Bookend",
        tone: "navy",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "Wilderness Test & Kingdom Proclamation",
        fulfillmentTag: "Euangelion vs. Rome",
        tone: "terracotta",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 12,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Imperial Euangelion",
      cultureView: "Imperial inscriptions (like the Priene Calendar Inscription) used *euangelion* ('good news') to herald Caesar's birth or military accession as the beginning of global peace.",
      scriptureLabel: "YHWH's New Exodus Begins",
      scriptureSubversion: "Mark hijacks Caesar's headline word on line one: the real world-changing *euangelion* belongs not to Rome's palace, but to the crucified-and-risen Son walking down Israel's desert highway.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why do critics err when claiming Mark 1:2–3 'blundered' by attributing Exodus 23:20 and Malachi 3:1 solely to Isaiah?",
      options: [
        "First-century citation practice named the crowning prophet in a composite quote, framing Exodus and Malachi under Isaiah.",
        "Early Gospel writers grouped prophetic sayings thematically from memory while leaving exact scroll origins largely secondary.",
        "Mark cites Isaiah exclusively as a respectful tribute to the largest prophetic book circulating inside synagogues.",
        "The opening formula attaches Malachi's messenger strictly to historical renewal while reserving Isaiah purely for later chapters.",
      ],
      correctIndex: 0,
      explanation: 
        "Composite citations (haraz, 'stringing pearls') routinely cited the major prophet setting the overarching framework—weaving Exodus 23:20, Malachi 3:1, and Isaiah 40:3 under Isaiah's New-Exodus banner, with Jesus standing in YHWH's place.",
      kind: "hermeneutics",
      connectionRef: "Mark 15:38",
    },
  },

  // 140
  "adv-luke-4-nazareth": {
    canonicalThread: {
      arcTitle: "Jubilee Grace & Global Welcome",
      nodes: [
        {
          ref: "Lev 25:10",
          stage: "Torah Jubilee",
          summary: "Every fiftieth year, debts cancel, captives go free, and lost inheritance returns.",
        },
        {
          ref: "Isa 61:1–2",
          stage: "Prophetic Herald",
          summary: "The Spirit-anointed Servant proclaims good news, freedom, favor, and coming vengeance.",
        },
        {
          ref: "Luke 4:16–30",
          stage: "Nazareth Manifesto",
          summary: "Jesus halts before 'vengeance' and highlights God's past mercy to Gentile outsiders.",
          isCurrent: true,
        },
        {
          ref: "Acts 10:34–38",
          stage: "Cornelius's House",
          summary: "Peter summarizes Jesus' Spirit-anointed ministry bursting permanently into the Gentile world.",
        },
      ],
    },
    movements: [
      {
        label: "Isaiah 61 Unrolled — Stopped Mid-Sentence",
        fulfillmentTag: "Jubilee Era Opens",
        tone: "gold",
        bookCode: "LUK",
        chapter: 4,
        startVerse: 16,
        endVerse: 21,
      },
      {
        label: "Admiration Collides With Expectations",
        fulfillmentTag: "Hometown Skepticism",
        tone: "navy",
        bookCode: "LUK",
        chapter: 4,
        startVerse: 22,
        endVerse: 24,
      },
      {
        label: "Widow of Zarephath & Naaman Cited",
        fulfillmentTag: "Outsider Mercy",
        tone: "emerald",
        bookCode: "LUK",
        chapter: 4,
        startVerse: 25,
        endVerse: 27,
      },
      {
        label: "Nationalist Fury & Cliff Rejection",
        fulfillmentTag: "Cross Pattern Preview",
        tone: "terracotta",
        bookCode: "LUK",
        chapter: 4,
        startVerse: 28,
        endVerse: 30,
      },
    ],
    cultureContrast: {
      cultureLabel: "Exclusive Messianic Nationalism",
      cultureView: "First-century villagers longed for a hometown Messiah who would vindicate loyal Judeans, restore local honor, and call down immediate vengeance on Gentile oppressors.",
      scriptureLabel: "Open Door of Grace Before Judgment",
      scriptureSubversion: "Jesus rolls the scroll shut *before* vengeance—proclaiming an extended age of Jubilee mercy that prioritizes outsider widows and Syrian generals, foreshadowing His own rejection and global mission.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why did Luke 4:19 intentionally halt *before* reading the next phrase of Isaiah 61:2 ('and the day of vengeance of our God')?",
      options: [
        "Because Nazareth's listeners expected comfort readings exclusively during Sabbath worship rather than stern judgment texts.",
        "Because His first coming opens an extended year of mercy, holding final judgment open until His glorious return.",
        "Because Luke reorganizes prophetic citations carefully to reserve harsher judgment warnings strictly for later city chapters.",
        "Because Jesus frames Isaiah's closing clause metaphorically as fulfilled inside Rome's earlier defeat of foreign occupiers.",
      ],
      correctIndex: 1,
      explanation: 
        "Old Testament prophets often saw Messiah's salvation and judgment like two mountain peaks appearing side by side. Stopping mid-sentence in Luke 4:19 unveils the entire Church age of grace stretching between them.",
      kind: "hermeneutics",
      connectionRef: "Isa 61:1–2",
    },
  },

  // 141
  "adv-jhn-1-lamb-of-god": {
    canonicalThread: {
      arcTitle: "Convergence of the Four OT Lambs",
      nodes: [
        {
          ref: "Gen 22:8",
          stage: "Moriah",
          summary: "Abraham prophesies that God Himself will provide the lamb for the burnt offering.",
        },
        {
          ref: "Exod 12:13",
          stage: "Passover",
          summary: "Unblemished lamb's blood shields Israelite households from judgment and launches exodus.",
        },
        {
          ref: "Isa 53:7",
          stage: "Suffering Servant",
          summary: "Like a silent lamb led to slaughter, the Servant bears the guilt of the many.",
        },
        {
          ref: "John 1:29–36",
          stage: "Jordan Witness",
          summary: "John introduces Jesus as the Lamb lifting off the sin of the entire *kosmos*.",
          isCurrent: true,
        },
        {
          ref: "Rev 5:6",
          stage: "Heavenly Throne",
          summary: "The slain-yet-standing Lamb shares God's eternal throne and receives universal praise.",
        },
      ],
    },
    movements: [
      {
        label: "'Look, the Lamb of God' for the World",
        fulfillmentTag: "4 Lamb Streams Converge",
        tone: "gold",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 29,
        endVerse: 31,
      },
      {
        label: "The Spirit Remains Upon the Son",
        fulfillmentTag: "Permanent Anointing",
        tone: "navy",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 32,
        endVerse: 34,
      },
      {
        label: "Pointing Disciples Away to the Lamb",
        fulfillmentTag: "Herald's Legacy",
        tone: "emerald",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 35,
        endVerse: 36,
      },
    ],
    cultureContrast: {
      cultureLabel: "Limited & Repetitive Temple Sacrifices",
      cultureView: "Daily *Tamid* lambs and annual Passover rites served strictly within Israel's national covenant and had to be repeated endlessly because blood of animals could never erase human guilt permanently.",
      scriptureLabel: "One Final World-Lifting Sacrifice",
      scriptureSubversion: "John combines singular *sin* (*hamartia*) with global *world* (*kosmos*)—unveiling a God-provided Lamb upon whom the Spirit *remains*, carrying away humanity's collective debt once for all.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why does limiting John 1:29's 'Lamb of God' solely to the Passover lamb miss the richness of John's theology?",
      options: [
        "Because John draws chiefly from apocalyptic warrior imagery symbolizing victory rather than recalling temple sacrificial rites.",
        "Because Passover serves strictly as historical calendar framing without shaping the deeper theological meaning of Christ's death.",
        "Because Passover lambs were not labeled sin-bearers, and John fuses Moriah, daily offerings, Passover, and Isaiah 53.",
        "Because the Baptist speaks mainly of moral reform clearing away impurities rather than pointing toward substitutionary rescue.",
      ],
      correctIndex: 2,
      explanation: 
        "Passover frames the exodus liberation in John's Gospel (cf. John 19:36), while Isaiah 53 supplies the sin-bearing substitute. John 1:29 intentionally packs Moriah (Gen 22), daily Tamid offerings, Passover, and the Servant into one title.",
      kind: "hermeneutics",
      connectionRef: "Isa 53:7",
    },
  },

  // 142
  "adv-w6-jhn-2-4-cana-well": {
    canonicalThread: {
      arcTitle: "New Wine, Living Water & True Worship",
      nodes: [
        {
          ref: "Isa 25:6",
          stage: "Prophetic Banquet",
          summary: "God promises a lavish mountaintop feast of aged wine wiping away every tear.",
        },
        {
          ref: "John 2:6–11",
          stage: "Cana Sign",
          summary: "Six stone purification jars overflow with ~150 gallons of best messianic wine.",
          isCurrent: true,
        },
        {
          ref: "John 4:21–26",
          stage: "Sychar Well",
          summary: "Worship moves off stone mountains as Jesus declares 'I AM' to a Samaritan outcast.",
        },
        {
          ref: "Rev 19:7–9",
          stage: "Marriage Supper",
          summary: "Cana's abundant banquet foreshadows the joyful wedding supper of the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Six Stone Jars Filled to the Brim",
        fulfillmentTag: "Incomplete Ritual",
        tone: "navy",
        bookCode: "JHN",
        chapter: 2,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "The Best Wine Saved for Last",
        fulfillmentTag: "Isa 25:6 Banquet Sign",
        tone: "gold",
        bookCode: "JHN",
        chapter: 2,
        startVerse: 8,
        endVerse: 11,
      },
      {
        label: "Crossing Walls With Living Water",
        fulfillmentTag: "Jer 2:13 Echo",
        tone: "emerald",
        bookCode: "JHN",
        chapter: 4,
        startVerse: 7,
        endVerse: 18,
      },
      {
        label: "'Spirit & Truth' + First Plain 'I AM'",
        fulfillmentTag: "True Temple Worship",
        tone: "terracotta",
        bookCode: "JHN",
        chapter: 4,
        startVerse: 19,
        endVerse: 26,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ethnic Walls & Ritual Boundary Markers",
      cultureView: "First-century rabbis avoided speaking publicly with unrelated women and considered Samaritans perpetually unclean; carved stone jars guarded households against ritual defilement.",
      scriptureLabel: "Overflowing Grace & Unwalled Worship",
      scriptureSubversion: "Jesus transforms purification stone into wedding wine and chooses a shunned Samaritan woman at noon to receive His first unfiltered 'I AM' Messiah disclosure and His theology of Spirit-and-truth worship.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does John carefully note that the Cana jars were carved of *stone* and held 'for Jewish rites of purification' (2:6)?",
      options: [
        "To confirm the wealthy host could afford durable furnishings capable of hosting an unusually large Galilean wedding guest list.",
        "To record vivid eyewitness hospitality detail grounding the miracle naturally inside everyday first-century village life.",
        "To demonstrate that ceremonial water remained readily available whenever unexpected shortages embarrassed local families.",
        "Because stone jars are theological signs where turning six cleansing jars into lavish wine announces New-Creation joy.",
      ],
      correctIndex: 3,
      explanation: 
        "Archaeology confirms stone jars resisted ritual impurity. John highlights both material and number (six, incomplete) so attentive readers grasp the old-to-new covenant transition inside Cana's courtyard—a true sēmeion (sign).",
      kind: "hermeneutics",
      connectionRef: "Amos 9:13",
    },
  },

  // 143
  "adv-jhn-3-serpent": {
    canonicalThread: {
      arcTitle: "Lifted Up to Heal the World",
      nodes: [
        {
          ref: "Num 21:8–9",
          stage: "Wilderness",
          summary: "Bitten Israelites look up at a bronze serpent raised on a pole and live by faith.",
        },
        {
          ref: "Isa 52:13",
          stage: "Servant Song",
          summary: "The Servant will be 'raised and lifted up'—even through disfiguring suffering.",
        },
        {
          ref: "John 3:14–21",
          stage: "Night Discourse",
          summary: "God's unique Son must be lifted up so a looking world escapes death into light.",
          isCurrent: true,
        },
        {
          ref: "John 12:32",
          stage: "Passion Week",
          summary: "Lifted up from the earth on the cross, Jesus draws all peoples to Himself.",
        },
      ],
    },
    movements: [
      {
        label: "The Lifted Serpent & Looking Faith",
        fulfillmentTag: "Num 21:8–9 Typology",
        tone: "terracotta",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 14,
        endVerse: 15,
      },
      {
        label: "How God Loved: His Unique Son Sent to Save",
        fulfillmentTag: "Non-Condemning Rescue",
        tone: "gold",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 16,
        endVerse: 18,
      },
      {
        label: "Light Exposes Hearts & Draws Truth",
        fulfillmentTag: "Self-Imposed Verdict",
        tone: "navy",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 19,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Cross Shame & Magic Healing",
      cultureView: "Roman society viewed crucifixion as the vilest humiliation imaginable while folk medicine treated snake venom with charms, potions, and rigorous self-cures.",
      scriptureLabel: "Glory Hidden in the Lifted Cross",
      scriptureSubversion: "John weaponizes a Greek double-entendre (*hypsōthēnai*, 'lifted up'): the shameful pole of execution is simultaneously Christ's royal exaltation, and helpless trust—not moral self-repair—heals sin's venom.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What nuance of John 3:16 is lost when readers overlook *houtōs* ('in *this* way') and verses 14–15 right before it?",
      options: [
        "They miss it explains how God loved the world, giving His unique Son lifted up like Moses' bronze serpent.",
        "They overlook the intense emotional warmth conveyed by the Greek adverb while emphasizing the cross mechanics too narrowly.",
        "They miss that John speaks mainly about God's enduring care for creation generally rather than targeting human unbelief.",
        "They detach the verse from the opening dialogue's subtle irony praising Nicodemus for coming quietly to ask honest questions.",
      ],
      correctIndex: 0,
      explanation: 
        "Reading John 3:16 standalone turns it into a vague sentiment. Noting houtōs ('in this way') attached to vv. 14–15 (bronze serpent) and v. 17 turns it into a razor-sharp cross proclamation of God giving His unique Son (monogenēs).",
      kind: "hermeneutics",
      connectionRef: "Num 21:8–9",
    },
  },

  // 144
  "adv-mat-5-antitheses": {
    canonicalThread: {
      arcTitle: "Torah Internalized From the Mountain",
      nodes: [
        {
          ref: "Exod 20:13–14",
          stage: "Mount Sinai",
          summary: "God delivers external guardrails defining covenant holiness for redeemed Israel.",
        },
        {
          ref: "Jer 31:33",
          stage: "Prophetic Horizon",
          summary: "God vows to write His law inward upon transformed hearts.",
        },
        {
          ref: "Matt 5:21–48",
          stage: "Sermon on the Mount",
          summary: "With personal divine authority, Jesus drives six commands straight down to heart motive.",
          isCurrent: true,
        },
        {
          ref: "Rom 12:19–21",
          stage: "Apostolic Ethic",
          summary: "Enemy-love overcomes evil with active good rather than escalating retaliation.",
        },
      ],
    },
    movements: [
      {
        label: "Murder's Root: Anger & Reconciliation",
        fulfillmentTag: "Heart-Level Law",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 21,
        endVerse: 26,
      },
      {
        label: "Adultery, Lust & Covenant Divorce",
        fulfillmentTag: "Radical Purity",
        tone: "navy",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 27,
        endVerse: 32,
      },
      {
        label: "Simple Honesty Without Oath Loopholes",
        fulfillmentTag: "Integrity Before God",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 33,
        endVerse: 37,
      },
      {
        label: "Retaliation Overcome by Nonviolent Love",
        fulfillmentTag: "Lex Talionis Subverted",
        tone: "gold",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 38,
        endVerse: 42,
      },
      {
        label: "Enemy Love Mirrors the Father's Wholeness",
        fulfillmentTag: "Luke 6:36 Parallel",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 43,
        endVerse: 48,
      },
    ],
    cultureContrast: {
      cultureLabel: "Rabbinic Chain & Roman Honor Retaliation",
      cultureView: "Rabbis anchored interpretations in senior sages ('Hillel ruled…'), while Roman *lex* and honor-shame culture expected proud citizens to avenge slights with equal force and hoard loyalty for kin.",
      scriptureLabel: "Direct Divine Voice & Enemy-Loving Mercy",
      scriptureSubversion: "Without citing a single rabbi, Jesus declares six times 'But I say to you,' exposing legal loopholes and calling disciples to sun-and-rain generosity toward enemies as wholehearted (*teleios*) heirs of the Father.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What error happens when readers treat Jesus' 'You have heard it said… but I say to you' as abolishing Moses' Torah?",
      options: [
        "They overlook that Jesus replaces Mosaic ethics gently with simpler inner intentions suited for life under Roman governance.",
        "They ignore Matthew 5:17, where Jesus affirms Torah's goal, clearing distorted traditions and deepening commands to the heart.",
        "They confuse the Sermon on the Mount's sweeping ideals with practical community rules intended strictly for later apostles.",
        "They treat the antitheses as rhetorical debates praising Pharisee legal precision while merely adjusting outer application.",
      ],
      correctIndex: 1,
      explanation: 
        "Jesus never pits grace against Torah's heart. He clears away evasive loopholes (like oath-tiers or 'hate your enemy,' never in Lev 19:18) and intensifies the Law toward mercy—clarified directly by Luke 6:36 ('Be merciful').",
      kind: "hermeneutics",
      connectionRef: "Luke 6:36",
    },
  },

  // 145
  "adv-w6-mat-11-12-yoke": {
    canonicalThread: {
      arcTitle: "Divine Wisdom's Gentle Yoke & Sign",
      nodes: [
        {
          ref: "Jer 6:16",
          stage: "Prophetic Offer",
          summary: "Stand at the crossroads, walk the good way, and find true rest for your souls.",
        },
        {
          ref: "Matt 11:25–30",
          stage: "Wisdom Call",
          summary: "The Son unveils the Father and invites the burdened under His gentle, well-fitted yoke.",
          isCurrent: true,
        },
        {
          ref: "Matt 12:38–42",
          stage: "Sign of Jonah",
          summary: "Greater than Jonah and Solomon, Jesus stakes everything on three days in earth's heart.",
        },
        {
          ref: "Heb 4:9–10",
          stage: "Sabbath Rest",
          summary: "True Sabbath rest remains open for those who cease exhausting self-justification.",
        },
      ],
    },
    movements: [
      {
        label: "Hidden From the Proud, Revealed to Children",
        fulfillmentTag: "High Synoptic Christology",
        tone: "navy",
        bookCode: "MAT",
        chapter: 11,
        startVerse: 25,
        endVerse: 27,
      },
      {
        label: "Gentle & Humble Heart Offering Rest",
        fulfillmentTag: "Jer 6:16 Echo",
        tone: "gold",
        bookCode: "MAT",
        chapter: 11,
        startVerse: 28,
        endVerse: 30,
      },
      {
        label: "Only the Sign of Jonah Granted",
        fulfillmentTag: "Resurrection Preview",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 38,
        endVerse: 40,
      },
      {
        label: "Nineveh & Sheba Judge Unbelief",
        fulfillmentTag: "Global Gentile Vindication",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 41,
        endVerse: 42,
      },
    ],
    cultureContrast: {
      cultureLabel: "Heavy Oral Legalism & Sign-Demanding Pride",
      cultureView: "First-century factions stacked intricate oral 'yokes' (interpretive fences) onto exhausted peasants while demanding spectacular sky-signs to verify a teacher's credentials before submitting.",
      scriptureLabel: "Gentle Apprenticeship & Cross-Shaped Sign",
      scriptureSubversion: "Stepping into personified Wisdom's seat, Jesus swaps crushing rule-fatigue for a shared, custom-fit yoke alongside His humble heart—offering skeptics the lone sign of death-and-resurrection for Gentiles.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does reading Matthew 11:27 ('No one knows the Father except the Son') challenge the popular claim that 'high Christology' was invented late only in John?",
      options: [
        "Because Matthew borrows common wisdom idioms describing devoted prophets who enjoyed unusually close communion during prayer.",
        "Because the verse highlights Jesus' modest teaching authority compared against John's bolder cosmic claims about eternity.",
        "Because inside early Synoptic tradition stands mutual divine knowledge between Father and Son, matching John's voice verbatim.",
        "Because the saying applies strictly to post-resurrection instruction inserted briefly into the Galilean ministry narrative.",
      ],
      correctIndex: 2,
      explanation: 
        "Scholars nickname Matthew 11:27 'the Johannine thunderbolt' because it proves the earliest Gospel tradition already testified to Jesus' uniquely transcendent sonship and authority to reveal God.",
      kind: "hermeneutics",
      connectionRef: "Jer 6:16",
    },
  },

  // 146
  "adv-mat-12-sabbath": {
    canonicalThread: {
      arcTitle: "Mercy & The True Temple",
      nodes: [
        {
          ref: "1 Sam 21:6",
          stage: "Davidic Precedent",
          summary: "Hungry David eats consecrated bread, elevating human survival over ritual rigidity.",
        },
        {
          ref: "Hos 6:6",
          stage: "Prophetic Lens",
          summary: "God prizes steadfast covenant mercy far above mechanical sacrificial performance.",
        },
        {
          ref: "Matt 12:1–14",
          stage: "Sabbath Showdown",
          summary: "One greater than the Temple declares mercy the true key to keeping Sabbath whole.",
          isCurrent: true,
        },
        {
          ref: "John 2:19–21",
          stage: "Living Sanctuary",
          summary: "Jesus replaces stone walls as the permanent meeting place of God and humanity.",
        },
      ],
    },
    movements: [
      {
        label: "Hungry Disciples & David's Bread",
        fulfillmentTag: "1 Sam 21 Precedent",
        tone: "navy",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Greater Than Temple & Hosea 6:6",
        fulfillmentTag: "Mercy Hermeneutic",
        tone: "gold",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Withered Hand Restored on Sabbath",
        fulfillmentTag: "Doing Good Fulfills Rest",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 9,
        endVerse: 13,
      },
      {
        label: "Conspiracy to Destroy the Healer",
        fulfillmentTag: "Blind Hardness",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 12,
        startVerse: 14,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Sabbath Boundary Policing",
      cultureView: "Strict sectarian interpreters expanded Sabbath protections into 39 labor categories, treating plucking trailside grain as illicit 'reaping' and postponing non-emergency healing until sunset.",
      scriptureLabel: "Rest Designed for Human Wholeness",
      scriptureSubversion: "Using rabbinic *qal wa-ḥōmer* ('how much more') logic, Jesus cites Hosea 6:6 as Scripture's master key—showing restoration of hungry travelers and withered hands fulfills Sabbath's true creation joy.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What interpretive mistake do readers make if they conclude Matthew 12:1–14 teaches that God's laws are optional whenever inconvenient?",
      options: [
        "They miss Jesus prioritizes personal inner peace over communal worship rhythms whenever travelers feel fatigued in transit.",
        "They overlook that Jesus treats harvest laws casually while honoring temple sacrifices strictly during major pilgrimage weeks.",
        "They assume the Pharisees objected to hunger itself rather than debating lawful grain borders established inside Deuteronomy.",
        "They miss Jesus appeals to Torah and Hosea 6:6 to prove compassion is the Law's own heart rather than its abolition.",
      ],
      correctIndex: 3,
      explanation: 
        "Jesus defeats rigid legalism using deeper Scripture (David, priests, sheep-rescue, Hosea 6:6), not personal convenience. He asks what the Law's own purpose is—preserving life and mercy—and crowns Himself Lord of the Sabbath.",
      kind: "hermeneutics",
      connectionRef: "Hos 6:6",
    },
  },

  // 147
  "adv-mat-13-parables": {
    canonicalThread: {
      arcTitle: "Hidden, Unstoppable Kingdom Growth",
      nodes: [
        {
          ref: "Ps 78:2",
          stage: "Wisdom Voice",
          summary: "Asaph opens his mouth in parables to reveal hidden lessons from Israel's ancient past.",
        },
        {
          ref: "Ezek 17:23",
          stage: "Cedar Shade",
          summary: "God plants a tender sprig that becomes a towering tree sheltering every kind of bird.",
        },
        {
          ref: "Matt 13:24–35",
          stage: "Galilean Parables",
          summary: "Weeds stay till harvest while tiny seed and hidden yeast quietly transform the world.",
          isCurrent: true,
        },
        {
          ref: "Rev 14:15–16",
          stage: "Final Harvest",
          summary: "Only at history's appointed end does God's sickle execute final separation.",
        },
      ],
    },
    movements: [
      {
        label: "Darnel Among Wheat: Delaying Separation",
        fulfillmentTag: "Patience Protects Wheat",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 13,
        startVerse: 24,
        endVerse: 30,
      },
      {
        label: "Tiny Mustard Seed → Towering Shelter",
        fulfillmentTag: "Ezek 17 / Dan 4 Echo",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 13,
        startVerse: 31,
        endVerse: 32,
      },
      {
        label: "Three Seahs Permeated by Hidden Leaven",
        fulfillmentTag: "Subversive Permeation",
        tone: "gold",
        bookCode: "MAT",
        chapter: 13,
        startVerse: 33,
        endVerse: 33,
      },
      {
        label: "Parables Reveal Hidden Mysteries",
        fulfillmentTag: "Ps 78:2 Fulfillment",
        tone: "navy",
        bookCode: "MAT",
        chapter: 13,
        startVerse: 34,
        endVerse: 35,
      },
    ],
    cultureContrast: {
      cultureLabel: "Instant Apocalyptic Purges",
      cultureView: "Zealot and sectarian contemporaries expected Messiah to arrive with blazing swords, immediately uprooting Romans and compromising Jews to establish a pure overnight empire.",
      scriptureLabel: "Patient, Small-Start Transformation",
      scriptureSubversion: "Jesus replaces violent impatience with farming wisdom: fragile wheat survives because judgment waits till harvest, while an unimpressive seed and 50 lbs of hidden dough quietly saturate the nations.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why do interpreters distort Matthew 13:33 ('kingdom… like leaven') when they automatically label leaven 'evil sin' because of Passover?",
      options: [
        "Context governs symbols because leaven pictures corruption elsewhere yet illustrates the Kingdom's unstoppable good here.",
        "The parable warns disciples subtly that even faithful local churches quickly absorb harmful compromises unless watched closely.",
        "Matthew records an alternate peasant proverb celebrating abundant village baking without implying deeper Kingdom symbolism.",
        "The verse reverses Passover imagery strictly to emphasize Gentile inclusion rather than illustrating hidden inward growth.",
      ],
      correctIndex: 0,
      explanation: 
        "Biblical metaphors are never rigid code-rings (just as 'lion' can mean either Jesus or Satan). Paired with the mustard seed, leaven in Matt 13:33 celebrates joyful, unstoppable transformation across three seahs (~100 people's worth) of flour.",
      kind: "hermeneutics",
      connectionRef: "Ps 78:2",
    },
  },

  // 148
  "adv-matt-16-caesarea": {
    canonicalThread: {
      arcTitle: "True Lordship & The Cross-Shaped Rock",
      nodes: [
        {
          ref: "Isa 22:22",
          stage: "Royal Keys",
          summary: "The Davidic palace steward holds keys to open and shut authority in the King's house.",
        },
        {
          ref: "Matt 16:13–28",
          stage: "Caesarea Philippi",
          summary: "Before Pan's cave and Caesar's shrine, Peter confesses Christ—then stumbles at the cross.",
          isCurrent: true,
        },
        {
          ref: "Acts 2:14–41",
          stage: "Keys Unlocked",
          summary: "Restored Peter wields gospel keys at Pentecost, opening the Kingdom door to 3,000 souls.",
        },
        {
          ref: "Rev 1:18",
          stage: "Keys of Death",
          summary: "The risen Christ holds the keys of Death and Hades, forever shattering their gates.",
        },
      ],
    },
    movements: [
      {
        label: "Confessing Messiah Before Pan's Cliff",
        fulfillmentTag: "Revealed by Father",
        tone: "gold",
        bookCode: "MAT",
        chapter: 16,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Gates of Hades & Kingdom Keys",
        fulfillmentTag: "Isa 22:22 Echo",
        tone: "navy",
        bookCode: "MAT",
        chapter: 16,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "Passion Foretold & Peter's Reversal",
        fulfillmentTag: "From Rock to Stumbling Stone",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 16,
        startVerse: 21,
        endVerse: 23,
      },
      {
        label: "Take Up the Cross to Find True Life",
        fulfillmentTag: "Upside-Down Glory",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 16,
        startVerse: 24,
        endVerse: 28,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Shrine & Underworld Fear",
      cultureView: "At Caesarea Philippi's towering rock grotto—nicknamed 'gates of Hades'—pagans offered sacrifices to Pan and honored Augustus as 'son of god' to appease mortality and win imperial favor.",
      scriptureLabel: "Offensive Mercy Storming Death's Fortress",
      scriptureSubversion: "Standing squarely beneath Caesar's marble wall, Jesus claims *true* divine sonship, promises His church will breach death's defensive gates, and reveals victory wears a wooden cross—not a laurel crown.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why does noting the defensive function of ancient city 'gates' flip the common reading of 'the gates of Hades will not prevail' (Matt 16:18)?",
      options: [
        "Gates stand for royal courtroom decrees generally, picturing faithful church elders winning theological debates against skeptics.",
        "Gates lock fortresses shut, so Christ pictures His church advancing against death's stronghold while death cannot hold out.",
        "The phrase echoes fortified mountain passes in Caesarea Philippi, promising quiet safety whenever surrounding culture turns hostile.",
        "The imagery reflects standard ancient battle boasts celebrating enduring walls rather than implying active mission outside them.",
      ],
      correctIndex: 1,
      explanation: 
        "The popular mental picture of Christians cowering behind walls while hell attacks reverses Matt 16:18's metaphor. Gates are defensive—the Church storms the prison-house of death with gospel keys, setting captives free.",
      kind: "hermeneutics",
      connectionRef: "Rev 1:18",
    },
  },

  // 149
  "adv-w6-mat-18-forgiveness": {
    canonicalThread: {
      arcTitle: "Reversing Lamech's Seventy-Sevenfold Math",
      nodes: [
        {
          ref: "Gen 4:24",
          stage: "Primeval Violence",
          summary: "Lamech boasts of escalating blood vengeance multiplied seventy-sevenfold.",
        },
        {
          ref: "Matt 18:1–6",
          stage: "Childlike Greatness",
          summary: "Jesus centers a powerless child, shattering disciple status games.",
        },
        {
          ref: "Matt 18:21–35",
          stage: "Unlimited Mercy",
          summary: "Forgiving 77× and canceling 10,000 talents expose the absurdity of holding small grudges.",
          isCurrent: true,
        },
        {
          ref: "Col 3:13",
          stage: "Church Ethic",
          summary: "Forgive one another just as the Lord freely forgave your unpayable debt.",
        },
      ],
    },
    movements: [
      {
        label: "A Child Defines Kingdom Greatness",
        fulfillmentTag: "Status Reversed",
        tone: "emerald",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Seventy-Seven Times Undoes Lamech",
        fulfillmentTag: "Gen 4:24 Reversed",
        tone: "navy",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 21,
        endVerse: 22,
      },
      {
        label: "10,000 Talents Canceled vs. 100 Denarii",
        fulfillmentTag: "600,000× Debt Ratio",
        tone: "gold",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 23,
        endVerse: 30,
      },
      {
        label: "Mercy Received Must Become Mercy Extended",
        fulfillmentTag: "Forgive From the Heart",
        tone: "terracotta",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 31,
        endVerse: 35,
      },
    ],
    cultureContrast: {
      cultureLabel: "Patronage Debt & Escalating Vengeance",
      cultureView: "Greco-Roman society ranked greatness by leverage and treated debt default with family enslavement, while honor codes kept careful ledgers of wrongs to repay with interest.",
      scriptureLabel: "Absurd Grace Breaking the Ledger",
      scriptureSubversion: "Jesus places a legally powerless child at center stage and mocks grudge-keeping with cosmic math: a King canceling more than Judea's entire yearly tax burden × 16 leaves zero room to choke a neighbor.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: What imbalance occurs when readers treat Matthew 18:22–35 as requiring victims to erase wisdom, accountability, or safe boundaries?",
      options: [
        "They forget the king's final judgment addresses only major financial debts while leaving everyday relational hurts flexible.",
        "They treat the parable purely as hyperbolic storytelling meant to emphasize gratitude without shaping actual community ethics.",
        "They confuse heart-forgiveness releasing vengeance with denying harm, ignoring verses 15 to 17's steps confronting sin.",
        "They miss that forgiving seventy-seven times speaks strictly of minor accidental slips rather than repeated moral failure.",
      ],
      correctIndex: 2,
      explanation: 
        "Just four verses earlier (Matt 18:15–17), Jesus laid out honest confrontation and accountability. Forgiving from the heart cancels private payback while leaving justice, truth, and wise protection intact.",
      kind: "hermeneutics",
      connectionRef: "Gen 4:24",
    },
  },

  // 150
  "adv-w6-mrk-2-3-controversies": {
    canonicalThread: {
      arcTitle: "Authority to Forgive & Renew Sabbath",
      nodes: [
        {
          ref: "Gen 2:2–3",
          stage: "Creation Rest",
          summary: "God sanctifies the seventh day as a life-giving gift completing creation's delight.",
        },
        {
          ref: "Ps 103:3",
          stage: "YHWH's Domain",
          summary: "Pardoning all iniquity and healing every disease belong uniquely to God alone.",
        },
        {
          ref: "Mark 2:1–12",
          stage: "Capernaum Roof",
          summary: "Visible healing validates Jesus' invisible, divine authority to forgive sins.",
          isCurrent: true,
        },
        {
          ref: "Mark 2:23–28",
          stage: "Sabbath Claim",
          summary: "The Son of Man reclaims Sabbath as a blessing for humanity and asserts lordship over it.",
        },
      ],
    },
    movements: [
      {
        label: "Roof-Digging Faith & Sins Pardoned",
        fulfillmentTag: "Friends' Intercession",
        tone: "emerald",
        bookCode: "MRK",
        chapter: 2,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Visible Mat Proves Invisible Authority",
        fulfillmentTag: "Divine Prerogative Claimed",
        tone: "gold",
        bookCode: "MRK",
        chapter: 2,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Grainfield Precedent: David & Abiathar",
        fulfillmentTag: "1 Sam 21 Echo",
        tone: "navy",
        bookCode: "MRK",
        chapter: 2,
        startVerse: 23,
        endVerse: 26,
      },
      {
        label: "Lord Even of Creation's Sabbath",
        fulfillmentTag: "Gen 2:3 Authority",
        tone: "terracotta",
        bookCode: "MRK",
        chapter: 2,
        startVerse: 27,
        endVerse: 28,
      },
    ],
    cultureContrast: {
      cultureLabel: "Priestly Monopoly & Rule-Encrusted Rest",
      cultureView: "First-century scribes rightly insisted forgiveness belonged to God alone—normally mediated through Jerusalem's altar—while fence-laws burdened ordinary families on the Sabbath.",
      scriptureLabel: "Walking Temple & Liberating Rest",
      scriptureSubversion: "Inside a packed basalt home in Capernaum, Jesus bypasses altar distance to pronounce direct pardon, proving it with restored legs—then restores Sabbath from tyrant to life-giving gift.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why is the scribes' shocked question in Mark 2:7 ('Who can forgive sins but God alone?') actually essential to Mark's Christology?",
      options: [
        "It exposes stubborn misunderstanding, since teachers knew ordinary prophets routinely pronounced sins forgiven on God's behalf.",
        "It emphasizes dramatic tension before Jesus politely clarifies that His words simply announced God's separate future pardon.",
        "It highlights regional jealousy between local Capernaum teachers and visiting Galilean rabbis competing for synagogue influence.",
        "Their premise is right because only God pardons, so healing on command leaves readers reckoning with Jesus in God's place.",
      ],
      correctIndex: 3,
      explanation: 
        "Jesus never replies, 'You misunderstood—I'm just offering friendly comfort.' In Mark 2:7–12 He validates the scribes' premise by doing the harder, verifiable miracle ('Get up, walk') to unveil His divine identity.",
      kind: "hermeneutics",
      connectionRef: "Ps 103:3",
    },
  },

  // 151
  "adv-w6-mrk-4-5-chaos": {
    canonicalThread: {
      arcTitle: "YHWH Tames Chaos & Frees the Nations",
      nodes: [
        {
          ref: "Ps 107:28–30",
          stage: "Storm Psalm",
          summary: "YHWH alone hushes howling waves to a whisper and guides terrified sailors home.",
        },
        {
          ref: "Jonah 1:4–16",
          stage: "Prophetic Foil",
          summary: "Sleeping Jonah cries for help and yields to sacrifice; Jesus sleeps then *commands* the sea.",
        },
        {
          ref: "Mark 4:35–41",
          stage: "Sea of Galilee",
          summary: "Wind and waves obey a single muzzle-command, sparking greater awe inside the boat.",
          isCurrent: true,
        },
        {
          ref: "Mark 5:1–20",
          stage: "Decapolis Mission",
          summary: "A freed Gentile becomes Jesus' earliest missionary proclaiming mercy across ten cities.",
        },
      ],
    },
    movements: [
      {
        label: "Sudden Squall & Unbothered Sleep",
        fulfillmentTag: "Jonah 1 Contrast",
        tone: "navy",
        bookCode: "MRK",
        chapter: 4,
        startVerse: 35,
        endVerse: 38,
      },
      {
        label: "Rebuking Chaos: 'Who Then Is This?'",
        fulfillmentTag: "Ps 107:29 Echo",
        tone: "gold",
        bookCode: "MRK",
        chapter: 4,
        startVerse: 39,
        endVerse: 41,
      },
      {
        label: "Legion Cast Into the Abyssal Sea",
        fulfillmentTag: "Imperial Bondage Broken",
        tone: "terracotta",
        bookCode: "MRK",
        chapter: 5,
        startVerse: 1,
        endVerse: 13,
      },
      {
        label: "First Gentile Witness to the Decapolis",
        fulfillmentTag: "Abrahamic Blessing Spreads",
        tone: "emerald",
        bookCode: "MRK",
        chapter: 5,
        startVerse: 14,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Chaos Seas & Roman Legion Power",
      cultureView: "Ancient cultures trembled before untamable sea-chaos gods, while occupied Decapolis towns lived under the shadow of a Roman *Legion* (~6,000 heavily armed troops) enforcing peace by sword.",
      scriptureLabel: "Voice Over Chaos & Unarmed Liberation",
      scriptureSubversion: "With the exact verb used to muzzle demons (*pephimōso*), Jesus quiets roaring water like YHWH in Psalm 107, drives 'Legion' into the sea like Pharaoh's horses, and commissions an ex-outcast as preacher.",
    },
    hermeneuticsQuestion: {
      prompt: "Spot the Misread: Why does reducing Mark 4:35–41 to a comforting slogan about 'Jesus calming your personal stress' miss Mark's most jarring verse?",
      options: [
        "Because Jesus calms the wind mainly to prove His superior familiarity with sudden Galilean weather patterns across the lake.",
        "Because verse 41 leaves disciples even more terrified, grasping the One commanding chaos shares God's own exclusive identity.",
        "Because Mark emphasizes the sleeping cushion detail chiefly to underline Jesus' genuine physical exhaustion after long teaching.",
        "Because the storm miracle functions primarily as an allegory encouraging anxious churches to trust quiet prayer during storms.",
      ],
      correctIndex: 1,
      explanation: 
        "Comfort comes through awe, not by shrinking Jesus into a life-coach. Mark 4:41's question—'Who then is this?'—stands deliberately unanswered so the reader confesses Jesus as the Creator-King (Ps 107:29).",
      kind: "hermeneutics",
      connectionRef: "Ps 107:28–30",
    },
  },

  // 152
  "adv-mrk-8-blind-man": {
    canonicalThread: {
      arcTitle: "Two-Stage Sight & The Crucified King",
      nodes: [
        {
          ref: "Isa 35:5",
          stage: "Messianic Sign",
          summary: "When God comes to save, the eyes of the blind will be opened.",
        },
        {
          ref: "Mark 8:22–33",
          stage: "Mark's Hinge",
          summary: "A two-touch healing frames Peter's half-clear confession: Messiah yes, cross no.",
          isCurrent: true,
        },
        {
          ref: "Mark 10:51–52",
          stage: "Second Bookend",
          summary: "Blind Bartimaeus sees instantly and follows Jesus straight onto the Jerusalem road.",
        },
        {
          ref: "Luke 24:31",
          stage: "Emmaus Recognition",
          summary: "Only after the cross and resurrection are disciples' eyes fully opened to Scripture.",
        },
      ],
    },
    movements: [
      {
        label: "Touch 1: Blurry 'Walking Trees' Sight",
        fulfillmentTag: "Partial Perception",
        tone: "navy",
        bookCode: "MRK",
        chapter: 8,
        startVerse: 22,
        endVerse: 24,
      },
      {
        label: "Touch 2: Clear 20/20 Restoration",
        fulfillmentTag: "Isa 35:5 Sign",
        tone: "emerald",
        bookCode: "MRK",
        chapter: 8,
        startVerse: 25,
        endVerse: 26,
      },
      {
        label: "Peter Confesses 'Christ' — Stage 1",
        fulfillmentTag: "True Yet Incomplete",
        tone: "gold",
        bookCode: "MRK",
        chapter: 8,
        startVerse: 27,
        endVerse: 30,
      },
      {
        label: "Rebuking the Cross — Blurry Vision Exposed",
        fulfillmentTag: "Needs Touch 2",
        tone: "terracotta",
        bookCode: "MRK",
        chapter: 8,
        startVerse: 31,
        endVerse: 33,
      },
    ],
    cultureContrast: {
      cultureLabel: "Triumphalist Messianic Expectation",
      cultureView: "First-century hopes pictured Messiah smashing Rome with royal splendor; a suffering, rejected, executed King felt like contradiction and shameful defeat.",
      scriptureLabel: "Cruciform Vision Learned in Stages",
      scriptureSubversion: "Mark frames the entire Gospel pivot around Bethsaida's two-touch miracle: recognizing Jesus as Messiah is only half-sight until our vision heals enough to embrace a cross-bearing Savior.",
    },
    hermeneuticsQuestion: {
      prompt: "Context Check: Why is treating Mark 8:22–26 purely as an odd account of a 'weak first attempt' a classic misread of Mark's literary craft?",
      options: [
        "Because the hesitant progress reflects temporary unbelief among Bethsaida's villagers before Jesus tries a second prayer quietly.",
        "Because Mark preserves raw eyewitness hesitation simply to highlight how patiently Jesus worked with unusually stubborn ailments.",
        "Because ancient healing stories customarily featured two distinct steps showing gentle bedside care rather than sudden command.",
        "Because Mark sandwiches his hinge between two blind healings, turning blurry sight into a parable of Peter's partial grasp.",
      ],
      correctIndex: 3,
      explanation: 
        "Jesus never ran out of power in Bethsaida. Mark frames his Gospel's hinge between Mark 8:22–26 and 10:46–52 so 'walking trees' becomes an acted parable of Peter seeing 'Messiah' clearly while still seeing the cross blurry.",
      kind: "hermeneutics",
      connectionRef: "Mark 10:52",
    },
  },
};
