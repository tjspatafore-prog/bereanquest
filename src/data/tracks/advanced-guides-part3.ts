import type { AdvancedStudyGuide } from "./types";

/**
 * Advanced Track Study Guides — Part 3 (Orders 77–114, 38 lessons).
 * Ecclesiastes 12, Song of Songs, Kings & Chronicles, Obadiah–Habakkuk,
 * Isaiah 1–66, Micah, Nahum, Zephaniah, and Jeremiah 1–33.
 */
export const ADVANCED_GUIDES_PART_3: Record<string, AdvancedStudyGuide> = {
  // ─── Order 77: Ecclesiastes 12: Remember Your Creator ───
  "adv-ecc-12-creator": {
    canonicalThread: {
      arcTitle: "Breath, Dust & Reverent Wisdom",
      nodes: [
        {
          ref: "Gen 2:7",
          stage: "Creation",
          summary:
            "God forms humanity from the dust of the ground and breathes the breath of life (*nešāmāh*) into Adam—establishing our radical dependence on the Creator.",
        },
        {
          ref: "Ps 90:10–12",
          stage: "Lament",
          summary:
            "Moses prays that numbering our fleeting seventy or eighty years would yield not cynicism, but **a heart of wisdom** grounded in God's eternity.",
        },
        {
          ref: "Ecc 12:1–14",
          stage: "Climax",
          isCurrent: true,
          summary:
            "Qoheleth reverses Gen 2:7 with tender aging imagery, gathers all twelve chapters under *the fear of God*, and places every hidden deed in divine light.",
        },
        {
          ref: "1 Cor 15:53–54",
          stage: "New Creation",
          summary:
            "Where Ecclesiastes ends at dust returning to ground, Paul proclaims the perishable putting on imperishability so death itself is swallowed up.",
        },
        {
          ref: "Rev 20:12",
          stage: "Consummation",
          summary:
            "Echoing Ecc 12:14's promise of judgment on *every hidden thing*, the opened books vindicate faithfulness and answer every unresolved injustice.",
        },
      ],
    },
    movements: [
      {
        label: "The Poetic Unwinding of Aging & Mortality",
        fulfillmentTag: "Direct reversal of Gen 2:7 — dust to earth, spirit (*rûaḥ*) back to God",
        tone: "terracotta",
        bookCode: "ECC",
        chapter: 12,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "The Epilogue: Wisdom Goads & the Whole of Humanity",
        fulfillmentTag: "Answers *heḇel* not with despair, but reverent obedience (cf. 2 Cor 5:10)",
        tone: "gold",
        bookCode: "ECC",
        chapter: 12,
        startVerse: 8,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "ANE Carpe Diem & Mesopotamian Gilgamesh",
      cultureView:
        "Mesopotamian wisdom texts like *Gilgamesh* (Siduri's speech) and the Egyptian *Harper's Songs* urge mortals to eat, drink, and numb grief because the afterlife is a dusty shadow-pit devoid of moral reckoning.",
      scriptureLabel: "Accountable Joy Under the Creator",
      scriptureSubversion:
        "Qoheleth agrees life is brief (*heḇel*, mist), yet refuses nihilism: your breath belongs to a *Creator* (12:1, 7) who remembers **every hidden deed**, giving quiet faithfulness eternal weight.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader cites Ecc 12:8 ('Everything is futile!') and Ecc 12:12 ('much study wearies the body') to argue the Bible rejects intellectual effort and sees earthly life as meaningless.",
      options: [
        "They isolate hyperbole from the epilogue frame, which honors careful study and calls life under God deeply accountable.",
        "They miss that verse 8 describes only royal disappointment during Solomon's reign rather than speaking to students.",
        "They overlook that the closing poem favors quiet manual labor while gently discouraging long philosophical debates.",
        "They read the proverb literally as a warning about eye strain caused by studying scrolls in dim courtyard light.",
      ],
      correctIndex: 0,
      explanation:
        
        "Read within its frame (Ecc 12:9–14), the epilogue honors diligent wisdom—comparing the Teacher's careful words to goads and firmly embedded nails—while clarifying that heḇel ('fleeting vapor,' not 'futile nonsense') warns against chasing infinite books apart from the fear of God.",
      kind: "hermeneutics",
      connectionRef: "Ecc 12:13–14",
    },
  },

  // ─── Order 78: Song of Songs: A Mighty Flame of YHWH ───
  "adv-w6-song-of-songs": {
    canonicalThread: {
      arcTitle: "Covenant Love as Divine Fire",
      nodes: [
        {
          ref: "Gen 2:23–25",
          stage: "Eden Pattern",
          summary:
            "Creation culminates in delighted, unashamed covenant union—naked and unashamed—mirroring God's own faithful attachment to humanity.",
        },
        {
          ref: "Song 8:6–7",
          stage: "Wisdom Peak",
          isCurrent: true,
          summary:
            "The sole flash of God's covenant name in Song (*šalhēḇeṯ-yāh*, 'flame of YAH') reveals real love as fierce as death, unquenchable, and unpurchasable.",
        },
        {
          ref: "Hos 2:19–20",
          stage: "Prophetic Echo",
          summary:
            "God adopts marriage language to describe betrothing His wayward people forever in righteousness, steadfast love, and faithfulness.",
        },
        {
          ref: "Eph 5:25–32",
          stage: "Apostolic Fulfillment",
          summary:
            "Paul explicitly reads marital covenant love as a living mystery pointing to Christ giving Himself wholly for His purified Bride.",
        },
        {
          ref: "Rev 19:7–9",
          stage: "Marriage Supper",
          summary:
            "Redemption history closes in Eden's joy multiplied—the wedding feast of the Lamb where the Beloved claims His Bride forever.",
        },
      ],
    },
    movements: [
      {
        label: "Springtime Pursuit & Covenant Voice",
        fulfillmentTag: "Eden winter ends — blossoms echo new-creation longing (cf. John 10:4)",
        tone: "emerald",
        bookCode: "SNG",
        chapter: 2,
        startVerse: 8,
        endVerse: 13,
      },
      {
        label: "Guarding the Vineyard & Mutual Belonging",
        fulfillmentTag: "Covenant reciprocity: 'My beloved is mine and I am his' (cf. Ezek 36:28)",
        tone: "navy",
        bookCode: "SNG",
        chapter: 2,
        startVerse: 14,
        endVerse: 17,
      },
      {
        label: "The Signet Seal & the Flame of YAH",
        fulfillmentTag: "Stronger than death — pointing to Christ's unquenchable love (Rom 8:35–39)",
        tone: "terracotta",
        bookCode: "SNG",
        chapter: 8,
        startVerse: 6,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Canaanite Fertility Cults & Graeco-Roman Cynicism",
      cultureView:
        "Surrounding Canaanite sacred-marriage rituals treated sex as sympathetic magic to manipulate Baal for rain, while ancient elites frequently reduced marriage to cold dynastic wealth-transfer and concubinage.",
      scriptureLabel: "Exclusive, Mutual, Unpurchasable Covenant",
      scriptureSubversion:
        "Song of Songs strips love of magic and transaction: if someone offered *all the wealth of his house*, it would be utterly scorned (8:7). True passion bears the exclusive signet seal of the Creator's flame.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which approach best honors how Jewish and Christian interpreters read the Song of Songs without distorting the text?",
      options: [
        "Reading every romantic metaphor exclusively as a coded allegory so physical affection stays safely outside the literal meaning.",
        "Affirming first the literal celebration of faithful covenant love, while hearing how its imagery echoes God's love for His people.",
        "Treating the book strictly as secular Near Eastern wedding verse with no enduring canonical link to covenant theology or Christ.",
        "Interpreting the poem mainly as a moral caution urging young listeners to avoid intense emotion until family negotiations conclude.",
      ],
      correctIndex: 1,
      explanation:
        
        "Canonically, the Song's typological power depends on its literal goodness: if faithful human covenant love were shameful, it could never mirror God's fierce love for His people (Hos 2:19–20) or Christ's delight in His Bride (Eph 5:32).",
      kind: "hermeneutics",
      connectionRef: "Eph 5:31–32",
    },
  },

  // ─── Order 79: Solomon's Wisdom & the Eden Temple ───
  "adv-w6-solomon-eden-temple": {
    canonicalThread: {
      arcTitle: "Cosmic Garden-Temple Dwellings",
      nodes: [
        {
          ref: "Gen 2:8–15",
          stage: "Original Sanctuary",
          summary:
            "Eden functions as creation's archetype sanctuary—guarded by cherubim at the east gate (Gen 3:24) where God walked with humanity in harmony.",
        },
        {
          ref: "Exod 25:8–22",
          stage: "Portable Tent",
          summary:
            "At Sinai God instructs Israel to build a mobile sanctuary patterned after heavenly realities, complete with gold-covered cherubim over the ark.",
        },
        {
          ref: "1 Ki 6:14–29",
          stage: "Permanent House",
          isCurrent: true,
          summary:
            "Solomon carves cedar walls with gourds, blossoms, palm trees, and cherubim—turning the stone temple into a gleaming architectural memory of Eden.",
        },
        {
          ref: "John 1:14",
          stage: "Incarnate Temple",
          summary:
            "The eternal Word literally *tabernacles* (*eskēnōsen*) in human flesh—uniting God's presence and perfect Solomonic wisdom in Jesus.",
        },
        {
          ref: "Rev 21:16",
          stage: "Cube City",
          summary:
            "Solomon's 20×20×20 cubit inner sanctuary expands globally into a giant cube New Jerusalem filled with the Tree of Life (Rev 22:2).",
        },
      ],
    },
    movements: [
      {
        label: "The Dream at Gibeon & the Listening Heart",
        fulfillmentTag: "Wisdom begins in humble listening (*lēḇ šōmēaʿ*), foreshadowing Col 2:3",
        tone: "navy",
        bookCode: "1KI",
        chapter: 3,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "Divine Promise & Conditional Covenant",
        fulfillmentTag: "Riches and honor follow sought-first wisdom (cf. Matt 6:33)",
        tone: "gold",
        bookCode: "1KI",
        chapter: 3,
        startVerse: 11,
        endVerse: 15,
      },
      {
        label: "The Cedar Cube: Holy of Holies Architecture",
        fulfillmentTag: "Perfect 20×20×20 cube previews the New Jerusalem (Rev 21:16)",
        tone: "emerald",
        bookCode: "1KI",
        chapter: 6,
        startVerse: 14,
        endVerse: 22,
      },
      {
        label: "Guardian Cherubim & Carved Eden Walls",
        fulfillmentTag: "Palms, open blossoms, and cherubim reopen Eden's eastward memory (Gen 3:24)",
        tone: "terracotta",
        bookCode: "1KI",
        chapter: 6,
        startVerse: 23,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Phoenician & Syrian Royal Sanctuaries (Ain Dara)",
      cultureView:
        "Neighbors like Tyre and Aram built identical tripartite stone temples (vestibule, hall, inner sanctum) specifically to house an imposing carved *cult statue* representing the king's patron deity.",
      scriptureLabel: "An Empty Throne Room Inside a Garden",
      scriptureSubversion:
        "Solomon borrows Phoenician craftsmanship yet leaves the gold-plated cube **completely devoid of any idol**. No statue sits between the cherubim—only the covenant tablets witnessing the living God's Word.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A commentator reads 1 Ki 3:13 ('I will give you riches and honor') alongside Solomon's gold-plated temple to teach a universal guarantee that God always rewards faithful prayer with massive wealth.",
      options: [
        "They overlook that Solomon's wealth served purely as diplomatic tribute owed to Phoenician builders and fleets.",
        "They treat the dream vision as a symbolic parable praising wisdom's hidden worth rather than literal prosperity.",
        "They turn a unique royal covenant promise conditioned on obedience into a blanket prosperity formula for every believer.",
        "They separate chapter three from chapter four's detailed trade lists explaining how regional commerce raised Jerusalem's wealth.",
      ],
      correctIndex: 2,
      explanation:
        
        "Descriptive royal-covenant promises (like Solomon's unmatched wisdom and splendor) are tied to his unique redemptive-historical office and explicitly conditioned on ongoing obedience (1 Ki 3:14)—which he later breached (1 Ki 11)—while Jesus and the apostles walked in simplicity.",
      kind: "hermeneutics",
      connectionRef: "1 Ki 3:14",
    },
  },

  // ─── Order 80: 1 Kings 8: Heaven of Heavens & the Foreigner ───
  "adv-1ki-8-solomon-prayer": {
    canonicalThread: {
      arcTitle: "House of Prayer for All Nations",
      nodes: [
        {
          ref: "Gen 12:3",
          stage: "Abrahamic Mandate",
          summary:
            "From day one, electing Israel serves a global horizon: through Abraham's family *all families of the earth* will be blessed.",
        },
        {
          ref: "1 Ki 8:27–43",
          stage: "Temple Dedication",
          isCurrent: true,
          summary:
            "Solomon confesses the highest heavens cannot contain God—naming the temple a place of prayer for both repentant Israel and distant foreigners.",
        },
        {
          ref: "Isa 56:6–7",
          stage: "Prophetic Expansion",
          summary:
            "Isaiah expands Solomon's prayer explicitly, declaring foreigners who love God's Name will make His temple *a house of prayer for all peoples*.",
        },
        {
          ref: "Mark 11:17",
          stage: "Temple Cleansing",
          summary:
            "Jesus clears the Court of the Gentiles citing Isa 56:7—defending the exact outsider-welcome Solomon prayed into the temple's cornerstone.",
        },
        {
          ref: "Rev 7:9–10",
          stage: "Global Fulfilment",
          summary:
            "Every nation, tribe, people, and tongue stands before the heavenly throne—the complete answer to Solomon's prayer in 1 Ki 8:43.",
        },
      ],
    },
    movements: [
      {
        label: "Covenant Faithfulness & the Uncontainable God",
        fulfillmentTag: "Destroys temple-as-cage myth — God places His *Name*, not His limits (Acts 7:48–49)",
        tone: "navy",
        bookCode: "1KI",
        chapter: 8,
        startVerse: 22,
        endVerse: 30,
      },
      {
        label: "Petitions for Justice, Defeat, Drought & Plague",
        fulfillmentTag: "Sin breaks community peace; humble prayer toward grace restores (cf. 2 Chr 7:14)",
        tone: "gold",
        bookCode: "1KI",
        chapter: 8,
        startVerse: 31,
        endVerse: 40,
      },
      {
        label: "The Foreigner's Prayer & Global Mission",
        fulfillmentTag: "Gentile welcome beaten straight into the sanctuary's dedication (Mark 11:17)",
        tone: "emerald",
        bookCode: "1KI",
        chapter: 8,
        startVerse: 41,
        endVerse: 43,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Temple Containment Ideology",
      cultureView:
        "In Egypt and Babylon, monumental shrines were treated as literal mansions that *localized and fed* the deity—binding the god's power to the king's masonry, priests, and ethnic borders.",
      scriptureLabel: "Transcendent Name-Theology & Open Courts",
      scriptureSubversion:
        "Solomon publicly undercuts his own seven-year building project: *not even the highest heaven can contain You* (v. 27). God resides in heaven yet graciously hears even a non-Israelite traveler calling on His Name (vv. 41–43).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: When reading 1 Ki 8:29 ('My Name shall be there'), what theological safeguard prevents us from concluding God literally shrinks inside Jerusalem's stone walls?",
      options: [
        "The prayer narrows the Name strictly to the Ark inside the inner room, leaving the outer courts as ordinary civic space.",
        "The dedication speech adopts diplomatic language assuring foreign ambassadors that Israel honors heaven above local shrines.",
        "The surrounding chapters treat Jerusalem's temple merely as a temporary shrine awaiting a grander sanctuary built after exile.",
        "Solomon balances Name-theology with declaring heaven cannot contain God, framing the temple as a meeting point rather than a cage.",
      ],
      correctIndex: 3,
      explanation:
        
        "Deuteronomic Name-theology keeps transcendence and immanence in balance: 1 Ki 8:27 and 8:30 remind worshippers that the highest heavens cannot contain God and He hears from heaven, so the temple is a covenant meeting point, never a spatial cage.",
      kind: "hermeneutics",
      connectionRef: "Acts 17:24–25",
    },
  },

  // ─── Order 81: 1 Kings 12: Golden Calves & Convenient Religion ───
  "adv-1ki-12-calves": {
    canonicalThread: {
      arcTitle: "Idols of Convenience & the True Sanctuary",
      nodes: [
        {
          ref: "Exod 32:4–5",
          stage: "Sinai Warning",
          summary:
            "Aaron casts a golden calf calling it 'the LORD who brought you up from Egypt'—syncretism disguised as familiar worship.",
        },
        {
          ref: "1 Ki 12:25–33",
          stage: "Institutionalized Schism",
          isCurrent: true,
          summary:
            "Jeroboam repeats Aaron's exact slogan at Dan and Bethel, inventing shrines, priests, and calendar dates *of his own choosing* to secure his throne.",
        },
        {
          ref: "2 Ki 17:21–23",
          stage: "Exilic Verdict",
          summary:
            "Two centuries of kings cling to Jeroboam's political compromise until Northern Israel collapses under Assyria in 722 BC.",
        },
        {
          ref: "John 4:21–24",
          stage: "True Worship",
          summary:
            "Speaking beside Samaritan heirs of the north, Jesus announces true worshipers will bypass rival shrines and worship the Father *in Spirit and truth*.",
        },
      ],
    },
    movements: [
      {
        label: "Political Paranoia & Calculated Fear",
        fulfillmentTag: "Distrusting God's covenant promise (1 Ki 11:38) breeds defensive control",
        tone: "terracotta",
        bookCode: "1KI",
        chapter: 12,
        startVerse: 25,
        endVerse: 27,
      },
      {
        label: "DIY Shrines, Non-Levitical Priests & Invented Feast",
        fulfillmentTag: "Four shortcuts *of his own choosing* (*millibbô*) echo Exodus 32:4",
        tone: "navy",
        bookCode: "1KI",
        chapter: 12,
        startVerse: 28,
        endVerse: 33,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal State-Sponsored Cults",
      cultureView:
        "Across the Ancient Near East, kings routinely established rival border sanctuaries depicting the storm-god standing atop a **bull pedestal** (*empty throne*), cementing royal ideology and preventing cross-border pilgrimages.",
      scriptureLabel: "Exclusive Worship Under Revealed Torah",
      scriptureSubversion:
        "Even if Jeroboam intended the calves as *pedestals for Yahweh* rather than foreign gods, the biblical author exposes state-engineered religion as fatal rebellion: God is never redesigned to protect human approval or power.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone defends Jeroboam by claiming he never forced Israel to abandon Yahweh—he simply built convenient regional campuses using familiar bull pedestals for national unity.",
      options: [
        "First Kings brands it sin for violating God's word on place, imagery, priesthood, and calendar for political expediency.",
        "The narrative criticizes mainly the costly bronze craftsmanship rather than objecting to the northern shrines or altered feast dates.",
        "The historian objects primarily to Jeroboam's low family status, arguing only Davidic descendants could dedicate worship sites.",
        "The text concedes the calves were acceptable temporarily until northern Israel negotiated safe pilgrim routes back through Judah.",
      ],
      correctIndex: 0,
      explanation:
        
        "Synchronistic 'convenient worship' is deadly because it keeps orthodox vocabulary ('who brought you out of Egypt') while quietly rearranging God's commands around human comfort and power—which 1 Ki 12:30–33 explicitly brands 'a sin.'",
      kind: "hermeneutics",
      connectionRef: "Deut 12:4–8",
    },
  },

  // ─── Order 82: Mount Carmel: Thunder vs. Silence ───
  "adv-w6-elijah-carmel": {
    canonicalThread: {
      arcTitle: "Yahweh's Fire & Heart Revival",
      nodes: [
        {
          ref: "Exod 19:16–18",
          stage: "Sinai Theophany",
          summary:
            "At Horeb/Sinai Yahweh descends in fire and cloud, claiming exclusive covenant allegiance from all twelve tribes.",
        },
        {
          ref: "1 Ki 18:20–39",
          stage: "Courtroom Showdown",
          isCurrent: true,
          summary:
            "On Baal's coastal ridge, Elijah rebuilds an altar of twelve stones, drenches it in drought-precious water, and prays heaven's fire down to turn hearts back.",
        },
        {
          ref: "1 Ki 19:11–13",
          stage: "Whisper After Fire",
          summary:
            "Immediately after Carmel, God teaches Elijah at Horeb that fire demonstrates sovereignty, yet enduring work also arrives in a gentle whisper.",
        },
        {
          ref: "Luke 9:54–56",
          stage: "Gospel Correction",
          summary:
            "When disciples ask to call down Elijah's fire on an unwelcoming village, Jesus rebukes them—showing judgment waits while the cross wins hearts.",
        },
        {
          ref: "Acts 2:3–4",
          stage: "Pentecostal Fire",
          summary:
            "Fire from heaven descends again—not to consume an enemy, but to ignite repentant believers as God's living temple for the nations.",
        },
      ],
    },
    movements: [
      {
        label: "The Indictment & Terms of the Test",
        fulfillmentTag: "Exposes fence-sitting syncretism — covenant loyalty refuses half-measures",
        tone: "navy",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 20,
        endVerse: 24,
      },
      {
        label: "Baal's Silence Amid Blood & Frenzy",
        fulfillmentTag: "Ugarit's storm-god fails on his own lightning specialty (Ps 115:4–8)",
        tone: "terracotta",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 25,
        endVerse: 29,
      },
      {
        label: "Twelve Stones, Drenched Trench & Heaven's Fire",
        fulfillmentTag: "Reasserts united 12-tribe covenant aimed at *turning hearts back* (v. 37)",
        tone: "gold",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 30,
        endVerse: 39,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ugaritic Baal-Hadad Storm Mythology",
      cultureView:
        "In Canaanite texts from Ugarit, Baal was celebrated as the *Cloud-Rider* brandishing a thunderbolt spear—awakened each year by ecstatic rites, loud cries, and self-laceration to bring rain and fertility.",
      scriptureLabel: "Sovereign Silence-Breaker Who Answers Prayer",
      scriptureSubversion:
        "Elijah gives Baal home-field advantage—coastal ridge, noon peak, rainless years, water-soaked bull—and mocks the myth with biting irony (v. 27). Yahweh needs zero manipulation; one calm 29-second prayer summons sky-fire.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Elijah deliberately arrange *twelve stones* (1 Ki 18:31) for the rebuilt altar inside the separated Northern Kingdom of Israel?",
      options: [
        "He replicates traditional hillside altar architecture so Baal worshippers will recognize a familiar regional sanctuary form.",
        "He makes a silent covenant claim that God still sees one unified twelve-tribe people despite political division under Ahab.",
        "He honors each of the remaining southern clans supporting Judah while symbolizing a clean break from the northern crown.",
        "He marks the twelve months of Israel's agricultural cycle to challenge Baal's supposed control over seasonal rainstorms.",
      ],
      correctIndex: 1,
      explanation:
        
        "Every physical detail in prophetic narrative carries theology: arranging twelve stones (1 Ki 18:31) inside the separated Northern Kingdom quietly asserts that Israel's political split never cancels God's singular covenant promise to Jacob's twelve tribes.",
      kind: "hermeneutics",
      connectionRef: "1 Ki 18:31",
    },
  },

  // ─── Order 83: Naaman: Dirt, Rivers & Humility ───
  "adv-w6-naaman-grace": {
    canonicalThread: {
      arcTitle: "Grace Reaching Beyond Israel's Borders",
      nodes: [
        {
          ref: "Gen 12:2–3",
          stage: "Original Mission",
          summary:
            "Israel is blessed specifically so outsiders might witness Yahweh's mercy and be blessed across the earth.",
        },
        {
          ref: "2 Ki 5:1–19",
          stage: "Enemy Healed",
          isCurrent: true,
          summary:
            "An unnamed captive girl points Aram's general to Samaria; stripped of pride in the muddy Jordan, Naaman confesses there is no God in all the earth except Israel's.",
        },
        {
          ref: "Luke 4:27",
          stage: "Nazareth Shock",
          summary:
            "Jesus cites Naaman in His hometown synagogue to prove God's grace has *always* overflowed beyond entitled insiders to humble outsiders.",
        },
        {
          ref: "Acts 10:34–35",
          stage: "Cornelius Parallel",
          summary:
            "Another Gentile military commander encounters the living God, shattering residual barriers between Israel and the nations.",
        },
      ],
    },
    movements: [
      {
        label: "A Captive Girl's Mercy & Royal Panic",
        fulfillmentTag: "Weakness shames empire — a slave's faith eclipses two fearful kings",
        tone: "emerald",
        bookCode: "2KI",
        chapter: 5,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Wounded Ego & the Muddy Jordan",
        fulfillmentTag: "Grace refuses VIP pricing (~750 lbs silver rejected); pride must stoop to wash",
        tone: "terracotta",
        bookCode: "2KI",
        chapter: 5,
        startVerse: 9,
        endVerse: 14,
      },
      {
        label: "Monotheist Confession & Patient Pastoral Blessing",
        fulfillmentTag: "Free grace births bold confession; newborn faith given room to grow (Rom 14:1)",
        tone: "gold",
        bookCode: "2KI",
        chapter: 5,
        startVerse: 15,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Patron-Client Magic & Territorial Deities",
      cultureView:
        "ANE diplomats assumed healing required huge tribute payments to buy a famous healer's incantations—and assumed deities stayed bound to their homeland's literal soil (explaining Naaman's mule-loads of dirt).",
      scriptureLabel: "Free, Unbuyable Grace & Patient Mercy",
      scriptureSubversion:
        "Elisha refuses every ounce of Naaman's fortune (v. 16), strips away theatrical magic, and then refuses to crush a brand-new believer's imperfect soil-theology—sending him home with gentle blessing: *Go in peace.*",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader assumes Elisha's parting words ('Go in peace', 2 Ki 5:19) prove that Scripture endorses syncretistic worship of Rimmon alongside Yahweh for all believers.",
      options: [
        "Elisha offers a formal legal dispensation allowing royal officials to worship neighboring deities privately during state duties.",
        "The parting phrase signals subtle prophetic disapproval, releasing Naaman to learn obedience slowly without Israel's further help.",
        "Narrative silence is not endorsement, since Naaman confesses exclusive faith and Elisha shows grace to a new convert.",
        "The text treats Rimmon merely as a harmless civic emblem honoring Syrian history rather than an actual religious loyalty.",
      ],
      correctIndex: 2,
      explanation:
        
        "Good hermeneutics distinguishes descriptive pastoral patience in a transitional moment from prescriptive endorsement of idolatry—holding firm to Naaman's monotheistic confession in 2 Ki 5:15 alongside his plea for pardon in unavoidable civil duty.",
      kind: "hermeneutics",
      connectionRef: "Luke 4:27",
    },
  },

  // ─── Order 84: 2 Kings 17: Why Northern Israel Fell (722 BC) ───
  "adv-2ki-17-samaria": {
    canonicalThread: {
      arcTitle: "Covenant Warnings & Exile Autopsy",
      nodes: [
        {
          ref: "Deut 28:63–64",
          stage: "Sinai Warning",
          summary:
            "Centuries earlier Moses foretold that persistent covenant breach would scatter Israel among the nations.",
        },
        {
          ref: "2 Ki 17:6–23",
          stage: "Historical Verdict",
          isCurrent: true,
          summary:
            "After 200+ years of prophetic pleading, Samaria falls in 722 BC—the text's theological autopsy traces exile to becoming hollow like worthless idols.",
        },
        {
          ref: "Hos 11:8–9",
          stage: "Divine Heartbreak",
          summary:
            "Alongside exile's justice, the contemporary prophet Hosea unveils a grieving Father who refuses to make His covenant love extinct.",
        },
        {
          ref: "Ezk 37:19–22",
          stage: "Reunion Promise",
          summary:
            "Ezekiel promises the scattered northern tribes and southern Judah will be reunited as one stick under one faithful Davidic shepherd.",
        },
        {
          ref: "John 4:39–42",
          stage: "Samaritan Harvest",
          summary:
            "Jesus walks straight into Samaria's spiritual heritage—turning 722 BC's fractured wound into eager confession of the Savior of the world.",
        },
      ],
    },
    movements: [
      {
        label: "The Fall of Samaria & Root Cause of Exile",
        fulfillmentTag: "External confirmation: Sargon II's Khorsabad prism records 27,290 captives",
        tone: "navy",
        bookCode: "2KI",
        chapter: 17,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Two Centuries of Ignored Prophets & Idol Assimilation",
        fulfillmentTag: "Mirror law (v. 15): follow hollow vapor (*heḇel*) and shrink hollow inside (Ps 115:8)",
        tone: "terracotta",
        bookCode: "2KI",
        chapter: 17,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Removal From Presence & Judah's Warning Shadow",
        fulfillmentTag: "Even Jeroboam's shadow lingers — warning Judah (and readers) against drift",
        tone: "gold",
        bookCode: "2KI",
        chapter: 17,
        startVerse: 18,
        endVerse: 23,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Annals Attributing Victory to Ashur",
      cultureView:
        "Assyrian prisms boasted that Samaria fell simply because mighty **Ashur** crushed a weaker local deity and Sargon II's iron siege engines outmatched Hoshea's army.",
      scriptureLabel: "Covenant Sovereignty Over Geopolitics",
      scriptureSubversion:
        "Kings refuses to blame military weakness or pagan supremacy: **Yahweh Himself** removed Israel *after two centuries of patient prophetic warnings* (v. 13), proving the God of Israel remains sovereign even inside defeat.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What common misconception about Old Testament judgment does 2 Kings 17:13 decisively correct?",
      options: [
        "That exile resulted purely from geopolitical miscalculation rather than reflecting Israel's moral drift from the Sinai covenant.",
        "That northern tribes alone drifted from pure worship while Judah remained faithfully guarded inside Jerusalem's stone temple.",
        "That covenant warnings remained hidden from ordinary villagers, leaving only royal advisors accountable for spiritual decline.",
        "That God strikes impulsively without warning, yet verse 13 notes centuries of prophets warning both kingdoms first.",
      ],
      correctIndex: 3,
      explanation:
        
        "The Deuteronomistic autopsy highlights slow-to-anger patience: 200 years of Elijah, Elisha, Amos, and Hosea preceded 722 BC, proving exile followed persistent refusal rather than caprice.",
      kind: "hermeneutics",
      connectionRef: "2 Ki 17:13",
    },
  },

  // ─── Order 85: Josiah: Rediscovering Lost Scripture ───
  "adv-w6-josiah-reform": {
    canonicalThread: {
      arcTitle: "Covenant Renewal Through the Open Book",
      nodes: [
        {
          ref: "Deut 17:18–20",
          stage: "Royal Mandate",
          summary:
            "Every Israelite king was commanded to copy and read the Book of the Law all the days of his life to keep his heart humble.",
        },
        {
          ref: "2 Ki 22:8–20",
          stage: "Scroll Rediscovered",
          isCurrent: true,
          summary:
            "Forgotten inside God's own temple, the Law pierces young Josiah; Huldah authenticates the scroll and honors the king's tender, repentant heart.",
        },
        {
          ref: "Neh 8:1–8",
          stage: "Post-Exilic Echo",
          summary:
            "Centuries later Ezra reads the recovered Torah publicly in the square, sparking weeping turned to covenant renewal and joy.",
        },
        {
          ref: "Heb 4:12",
          stage: "Living Word",
          summary:
            "Scripture remains living and sharp—exposing hearts beneath religious autopilot just as it did inside Josiah's palace.",
        },
      ],
    },
    movements: [
      {
        label: "The Lost Scroll & the Torn Royal Robe",
        fulfillmentTag: "Scripture buried inside church/temple walls still holds power to awaken revival",
        tone: "gold",
        bookCode: "2KI",
        chapter: 22,
        startVerse: 8,
        endVerse: 13,
      },
      {
        label: "Huldah's Authentication & Tender-Heart Mercy",
        fulfillmentTag: "A woman prophet validates written Scripture and affirms humble repentance",
        tone: "navy",
        bookCode: "2KI",
        chapter: 22,
        startVerse: 14,
        endVerse: 20,
      },
      {
        label: "Public Reading & Whole-Nation Covenant Renewal",
        fulfillmentTag: "Private conviction overflows into shared obedience with heart and soul (v. 3)",
        tone: "emerald",
        bookCode: "2KI",
        chapter: 23,
        startVerse: 1,
        endVerse: 3,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Archive Secrecy & State Literacy",
      cultureView:
        "In Mesopotamian and Egyptian courts, sacred omens and law-codes functioned primarily as elite scribal secrets kept inside guarded archives to reinforce royal legitimacy and divine mystique.",
      scriptureLabel: "Democratized, Self-Critiquing Word",
      scriptureSubversion:
        "Josiah gathers *every person from least to greatest* (23:2) to hear Scripture publicly read aloud—letting the Book sit in authority **over the king himself**, rather than under the throne.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some readers claim Huldah's promise that Josiah would 'be gathered to your grave in peace' (2 Ki 22:20) failed because Josiah was killed in battle at Megiddo (2 Ki 23:29).",
      options: [
        "The idiom means dying in covenant favor before Jerusalem's calamity, as the next clause clarifies.",
        "The phrase promises a peaceful domestic reign generally, leaving Egypt's clash outside Huldah's purview.",
        "The oracle reflects conditional hope that depended on avoiding Pharaoh Neco's army near Megiddo.",
        "The wording describes Josiah's calm courage in battle rather than addressing later national events.",
      ],
      correctIndex: 0,
      explanation:
        
        "Always let the immediate clause interpret the idiom: Huldah explicitly defines 'in peace' (2 Ki 22:20) by saying 'your eyes will not see all the calamity'—sparing Josiah from witnessing Jerusalem's impending destruction.",
      kind: "hermeneutics",
      connectionRef: "2 Ki 22:20",
    },
  },

  // ─── Order 86: Jehoshaphat: Choir at the Front Line ───
  "adv-w6-jehoshaphat-choir": {
    canonicalThread: {
      arcTitle: "Stand Firm & See the LORD's Deliverance",
      nodes: [
        {
          ref: "Exod 14:13–14",
          stage: "Red Sea Blueprint",
          summary:
            "Moses commands trapped Israel to stand firm and watch the LORD fight—creating the template for every impossible rescue ahead.",
        },
        {
          ref: "2 Chr 20:1–24",
          stage: "Battle Through Praise",
          isCurrent: true,
          summary:
            "Surrounded above En-Gedi, Jehoshaphat confesses helpless dependence and marches Levitical singers *ahead of swords* straight into victory.",
        },
        {
          ref: "Isa 7:9",
          stage: "Prophetic Echo",
          summary:
            "Jehoshaphat's battle cry ('have faith… and you will be upheld', v. 20) mirrors Isaiah's call to unshakable trust during siege.",
        },
        {
          ref: "Col 2:15",
          stage: "Ultimate Triumph",
          summary:
            "Where human armies appear unstoppable, the cross disarms rulers and powers through seemingly weak, upside-down triumph.",
        },
      ],
    },
    movements: [
      {
        label: "Crisis Fast & the Honest Helplessness Prayer",
        fulfillmentTag: "Faith starts with honesty: *'We do not know what to do, but our eyes are on You'* (v. 12)",
        tone: "navy",
        bookCode: "2CH",
        chapter: 20,
        startVerse: 1,
        endVerse: 13,
      },
      {
        label: "Prophetic Assurance: 'The Battle Is God's'",
        fulfillmentTag: "Replays Exod 14:13 word-for-word — stand firm and see salvation",
        tone: "gold",
        bookCode: "2CH",
        chapter: 20,
        startVerse: 14,
        endVerse: 19,
      },
      {
        label: "The Singing Vanguard & Self-Defeating Coalition",
        fulfillmentTag: "Praise precedes proof — marching straight into the fog chanting *ḥesed*",
        tone: "emerald",
        bookCode: "2CH",
        chapter: 20,
        startVerse: 20,
        endVerse: 24,
      },
    ],
    cultureContrast: {
      cultureLabel: "ANE Military Propaganda & War-Chariot Boasts",
      cultureView:
        "Near Eastern kings routinely boasted in their own iron chariots, mercenary alliances, and numerical superiority—celebrating victory hymns strictly *after* counting severed heads and plunder.",
      scriptureLabel: "Liturgy as Warfare Before Results",
      scriptureSubversion:
        "Chronicler flips martial wisdom upside down: Judah's king admits total powerlessness with families standing in the courtyard, puts **unarmed choirs** on the front line, and sings God's enduring love *before* seeing a single fallen enemy.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which theological mistake turns 2 Chronicles 20 into a misreading rather than a faithful reading of the Chronicler's message?",
      options: [
        "Treating Jehoshaphat's appeal to Abraham's promise as an example of covenant-grounded prayer during overwhelming national crisis.",
        "Turning a specific prophetic oracle into a blanket formula claiming loud singing guarantees invincibility in every battle.",
        "Highlighting the literary echo of Exodus 14 inside Jahaziel's reassurance to stand firm and watch God's deliverance unfold.",
        "Noting that public praise preceded the visible outcome in the wilderness, displaying confident trust in God's spoken promise.",
      ],
      correctIndex: 1,
      explanation:
        
        "Jehoshaphat acted on an explicit, Spirit-spoken oracle (2 Chr 20:14–17: 'Tomorrow march down…'). True faith obeys God's actual word rather than forcing unique historical miracles into reckless formulas.",
      kind: "hermeneutics",
      connectionRef: "2 Chr 20:15–17",
    },
  },

  // ─── Order 87: Obadiah: Edom's Cliff Pride & Brotherly Betrayal ───
  "adv-oba-1-edom": {
    canonicalThread: {
      arcTitle: "From Brotherly Rivalry to God's Kingdom",
      nodes: [
        {
          ref: "Gen 25:23",
          stage: "Twin Nations",
          summary:
            "Jacob and Esau's prenatal struggle foreshadows centuries of tense kinship between Israel and Edom.",
        },
        {
          ref: "Obad 1:1–15",
          stage: "Covenant Indictment",
          isCurrent: true,
          summary:
            "As Babylon burns Jerusalem, brother Edom gloats from sandstone cliffs, loots refugees, and triggers the Day of the LORD's moral boomerang.",
        },
        {
          ref: "Obad 1:21",
          stage: "Sovereign Finale",
          summary:
            "The shortest OT book closes beyond Edom's collapse with sweeping victory: *'And the kingdom will be the LORD's.'*",
        },
        {
          ref: "Rev 11:15",
          stage: "Cosmic Coronation",
          summary:
            "Obadiah's final line erupts worldwide as heaven declares the kingdom of the world has become the kingdom of our Lord and His Christ.",
        },
      ],
    },
    movements: [
      {
        label: "Humbling the Eagle-Nest Pride of Petra",
        fulfillmentTag: "No sandstone cliff escapes divine justice (cf. Prov 16:18)",
        tone: "terracotta",
        bookCode: "OBA",
        chapter: 1,
        startVerse: 1,
        endVerse: 9,
      },
      {
        label: "Brotherly Betrayal & the Moral Boomerang",
        fulfillmentTag: "Lex talionis on a national scale (v. 15) — anticipating Matt 7:2",
        tone: "navy",
        bookCode: "OBA",
        chapter: 1,
        startVerse: 10,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Opportunistic Realpolitik & Fortress Hubris",
      cultureView:
        "In Ancient Near Eastern diplomacy, kicking a rival neighbor after Babylon sacked them—looting refugees and selling captives at crossroads—was considered savvy statecraft by nations perched inside impregnable rock clefts.",
      scriptureLabel: "Kinship Ethics Under Global Accountability",
      scriptureSubversion:
        "Obadiah strips away geopolitical excuses: *silence and gloating* while a brother bleeds makes Edom equally guilty before the Judge of *all nations* (v. 15)—whose moral order boomerangs cruelty right back on its sender.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone argues Obadiah proves God only cares about narrow tribal revenge because it focuses exclusively on punishing Edom.",
      options: [
        "The book addresses Edom solely as a family mediator dispute while leaving neighboring empires completely outside divine scrutiny.",
        "The oracle promises unconditional national restoration for Judah without holding Israel itself accountable to righteous standards.",
        "Verse 15 widens judgment to all nations, and verse 21 points past Judah's pride to God's righteous reign over history.",
        "The prophet uses poetic exaggeration common in ancient grief laments rather than offering a literal ethical verdict on cruelty.",
      ],
      correctIndex: 2,
      explanation:
        
        "In the Prophets, indicting one arrogant bully serves as a moral mirror for every empire: universal justice measures all nations equally against cruelty toward the vulnerable, culminating in 'the kingdom will be the LORD's' (Obad 21).",
      kind: "hermeneutics",
      connectionRef: "Obad 1:15",
    },
  },

  // ─── Order 88: Joel 2: 'I Will Pour Out My Spirit on All' ───
  "adv-joel-2": {
    canonicalThread: {
      arcTitle: "Democratization of the Spirit",
      nodes: [
        {
          ref: "Num 11:29",
          stage: "Moses' Longing",
          summary:
            "When two elders prophesy inside the camp, Moses sighs with prophetic longing: *'I wish all the LORD's people were prophets.'*",
        },
        {
          ref: "Joel 2:28–32",
          stage: "Prophetic Promise",
          isCurrent: true,
          summary:
            "God pledges to shatter VIP barriers—pouring His Spirit on sons, daughters, elders, youth, and servants alike, saving all who call on His Name.",
        },
        {
          ref: "Acts 2:16–21",
          stage: "Pentecost Arrival",
          summary:
            "Peter declares *'This is what was spoken by the prophet Joel!'* as tongues of fire empower the entire gathered community equally.",
        },
        {
          ref: "Rom 10:12–13",
          stage: "Christological Shift",
          summary:
            "Paul quotes Joel 2:32 verbatim—applying Yahweh's saving Name directly to calling on Jesus Christ, erasing Jew-Greek hierarchy.",
        },
      ],
    },
    movements: [
      {
        label: "The Spirit Poured on Every Tier of Society",
        fulfillmentTag: "Sons, daughters, old, young, servants — fulfills Num 11:29 in Acts 2:17–18",
        tone: "gold",
        bookCode: "JOL",
        chapter: 2,
        startVerse: 28,
        endVerse: 29,
      },
      {
        label: "Cosmic Signs & Open Deliverance in the Name",
        fulfillmentTag: "Applied directly to Jesus in Rom 10:13 — zero VIP line for salvation",
        tone: "emerald",
        bookCode: "JOL",
        chapter: 2,
        startVerse: 30,
        endVerse: 32,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stratified Antiquity & Elite Oracular Classes",
      cultureView:
        "Across ancient civilizations—and even in Israel's earlier monarchic era—direct divine mediation belonged largely to elite specialists: monarchs, male priests, palace prophets, and temple guilds, rarely slaves or daughters.",
      scriptureLabel: "Classless, Gender-Inclusive Covenant Empowerment",
      scriptureSubversion:
        "Joel blows open the mediation ceiling: the Spirit of God falls without distinction upon **male and female, aged and youthful, master and servant**—every believer equally invited to speak God's truth and call on His Name.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What crucial New Testament Christological insight surfaces when we compare Joel 2:32 ('name of the LORD') with Romans 10:13?",
      options: [
        "Paul narrows Joel's broad mercy offer to baptized leaders, reflecting the stricter membership boundaries of early churches.",
        "Paul treats Joel's phrase purely as poetic background without intending to comment directly on Jesus' status before God.",
        "Paul shifts the quote's focus from personal salvation back to national survival during rising pressure from Roman governors.",
        "Paul applies Joel's saving Name of Yahweh directly to calling on Jesus, claiming Jesus shares God's own divine identity.",
      ],
      correctIndex: 3,
      explanation:
        
        "When apostles quote OT 'YHWH' texts directly of Jesus (Joel 2:32 in Rom 10:9–13; cf. Phil 2:10–11), they aren't playing loose with Scripture—they are witnessing clearly to Jesus' full deity.",
      kind: "hermeneutics",
      connectionRef: "Rom 10:13",
    },
  },

  // ─── Order 89: Jonah & the Reluctant Prophet ───
  "adv-jonah": {
    canonicalThread: {
      arcTitle: "Mercy Beyond Tribal Borders",
      nodes: [
        {
          ref: "Exod 34:6",
          stage: "Core Creed",
          summary:
            "Yahweh unveils His signature character—compassionate, gracious, slow to anger, abounding in steadfast love.",
        },
        {
          ref: "Jonah 4:1–11",
          stage: "Prophetic Satire",
          isCurrent: true,
          summary:
            "Jonah weaponizes Exod 34:6 as a *complaint*—furious that God's compassion extends even to brutal Nineveh and its livestock.",
        },
        {
          ref: "Matt 12:39–41",
          stage: "Greater Than Jonah",
          summary:
            "Jesus points to Jonah's three days and the Gentile repentance of Nineveh—becoming the willing Prophet who goes into death to save enemies.",
        },
        {
          ref: "Acts 10:44–45",
          stage: "Church Stretched",
          summary:
            "Like Jonah, circumcised believers are astonished when the God of Israel pours His gift freely onto uncircumcised outsiders.",
        },
      ],
    },
    movements: [
      {
        label: "Fleeing West While Pagan Sailors Pray",
        fulfillmentTag: "Ironic reversal: God's prophet sleeps while foreigners seek mercy",
        tone: "navy",
        bookCode: "JON",
        chapter: 1,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "The Exodus 34:6 Complaint & Death Wish",
        fulfillmentTag: "Jonah hates the exact grace that keeps Israel alive (cf. Luke 15:28)",
        tone: "terracotta",
        bookCode: "JON",
        chapter: 4,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "The Vine, the Worm & God's Open Question",
        fulfillmentTag: "Unfinished ending puts the reader on trial — will we mirror the Father's mercy?",
        tone: "gold",
        bookCode: "JON",
        chapter: 4,
        startVerse: 5,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tribal Patron-Deities & Assyria's Terror Machine",
      cultureView:
        "Nineveh's palace reliefs celebrate flaying prisoners alive, while ancient peoples expected each nation's god to favor only home-team citizens and annihilate dreaded foreign rivals on request.",
      scriptureLabel: "Creator Whose Compassion Reaches Enemies",
      scriptureSubversion:
        "Jonah satirizes patriotic theology: the God who hurled the storm refuses to stay boxed inside Israel's border. He grieves over *120,000 confused people*—and even Nineveh's **cattle** (v. 11)—inviting His sulking prophet to share His heart.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many treat Jonah's sudden flight in ch. 1 as simple fear of sailing or cowardice before Assyria's violent army.",
      options: [
        "Chapter 4 reveals he fled because he knew God's mercy and feared Nineveh would actually repent and receive forgiveness.",
        "The opening voyage shows prophetic hesitation before unfamiliar pagan customs rather than expressing theological protest against mercy.",
        "Jonah's departure reflects lingering sorrow over northern Israel's hardships, leaving him simply too weary for foreign travel.",
        "The narrative portrays Jonah fleeing mainly to avoid public mockery if Nineveh ignored his brief warning inside the city.",
      ],
      correctIndex: 0,
      explanation:
        
        "Reading Jonah 1 without Jonah 4 misses the book's sharp irony: Jonah 4:2 quotes Exodus 34:6, revealing he wasn't afraid of failing in Nineveh—he was terrified of succeeding and watching God forgive Israel's worst enemy.",
      kind: "hermeneutics",
      connectionRef: "Jonah 4:2",
    },
  },

  // ─── Order 90: Amos 5: Justice Like a Perennial Stream ───
  "adv-w6-amos-5-justice": {
    canonicalThread: {
      arcTitle: "Empty Ritual vs. Living Justice",
      nodes: [
        {
          ref: "Deut 16:18–20",
          stage: "Torah Standard",
          summary:
            "Israel's social charter mandates impartial judges and zero bribes: *'Justice, and only justice, you shall pursue.'*",
        },
        {
          ref: "Amos 5:14–24",
          stage: "Prophetic Confrontation",
          isCurrent: true,
          summary:
            "Amos crashes booming Bethel—warning privileged worshipers that the Day of the LORD brings darkness unless justice flows year-round like a perennial stream.",
        },
        {
          ref: "Isa 1:11–17",
          stage: "Judah Echo",
          summary:
            "Contemporary Isaiah carries the identical lawsuit south: wash blood off lifted hands and defend orphans and widows.",
        },
        {
          ref: "Matt 23:23",
          stage: "Jesus' Rebuke",
          summary:
            "Jesus condemns tithing tiny herbs while neglecting *the weightier matters of the law: justice, mercy, and faithfulness*.",
        },
      ],
    },
    movements: [
      {
        label: "Seek Good, Establish Justice in the Gate",
        fulfillmentTag: "Covenant grace still extends a *'perhaps'* of mercy to repentant hearts (v. 15)",
        tone: "emerald",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 14,
        endVerse: 17,
      },
      {
        label: "Inverting the Day of the LORD",
        fulfillmentTag: "Privilege without justice turns expected light into inescapable darkness",
        tone: "terracotta",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "Rejected Songs & the Perennial Stream",
        fulfillmentTag: "Steady *naḥal ʾêṯān* justice — not seasonal charity spikes (cf. Jas 1:27)",
        tone: "gold",
        bookCode: "AMO",
        chapter: 5,
        startVerse: 21,
        endVerse: 24,
      },
    ],
    cultureContrast: {
      cultureLabel: "Luxury-Era Temple Patronage & Bribed City Gates",
      cultureView:
        "During Jeroboam II's GDP boom (attested by Samaria's carved ivories), elites assumed opulent feasts and loud harp worship automatically bought divine favor—even while manipulating courts at the city gate to seize poor farmers' land.",
      scriptureLabel: "Ethical Integrity as True Liturgy",
      scriptureSubversion:
        "God refuses to be bought off with music and fat calves: He *despises* solemn assemblies detached from righteousness. Worship isn't a tip paid to keep God silent while the poor get crushed.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Does Amos 5:21–23 teach that God permanently abolished singing, liturgy, and all formal corporate worship?",
      options: [
        "Yes, because the northern shrines lacked Jerusalem's authorized priesthood, making every song offered there permanently invalid.",
        "No; prophetic hyperbole rejects worship severed from justice, despising songs used as cover while abusing the vulnerable.",
        "Yes, because Amos urges Israel to replace formal gatherings permanently with quiet private reflection and practical charity.",
        "No; the verse critiques only excessive feast spending rather than challenging the morality of daily business and courts.",
      ],
      correctIndex: 1,
      explanation:
        
        "The prophets aren't anti-liturgy (Amos 9 celebrates restored worship); Amos 5:21–24 uses razor-sharp antithesis to insist Sunday songs cannot bribe God into ignoring Monday courts.",
      kind: "hermeneutics",
      connectionRef: "Hos 6:6",
    },
  },

  // ─── Order 91: Amos 9: Rebuilding David's Fallen Tent ───
  "adv-amo-9-booth-david": {
    canonicalThread: {
      arcTitle: "David's Booth & the Nations' Welcome",
      nodes: [
        {
          ref: "2 Sam 7:12–16",
          stage: "Davidic Promise",
          summary:
            "God covenants an eternal royal house and kingdom springing from David's lineage.",
        },
        {
          ref: "Amos 9:11–15",
          stage: "Post-Judgment Hope",
          isCurrent: true,
          summary:
            "After 8½ chapters of roaring verdict, Amos sees Yahweh raising David's collapsed *booth* (*sukkāh*) to shelter *all the nations* bearing His Name.",
        },
        {
          ref: "Acts 15:16–18",
          stage: "Jerusalem Council",
          summary:
            "James quotes the LXX of Amos 9:11–12 as the decisive proof text liberating Gentile believers from circumcision—Plan A all along.",
        },
        {
          ref: "Rev 21:3",
          stage: "Ultimate Tent",
          summary:
            "God's eternal dwelling (*skēnē*) rests over redeemed humanity from every nation—permanently planted, never uprooted again.",
        },
      ],
    },
    movements: [
      {
        label: "Rebuilding David's Fallen Tent for the Nations",
        fulfillmentTag: "Decisive proof text at the Jerusalem Council (Acts 15:16–18)",
        tone: "navy",
        bookCode: "AMO",
        chapter: 9,
        startVerse: 11,
        endVerse: 12,
      },
      {
        label: "Edenic Abundance & Permanent Planting",
        fulfillmentTag: "Plowman overtakes reaper — unshakeable rest reversing exile curses",
        tone: "emerald",
        bookCode: "AMO",
        chapter: 9,
        startVerse: 13,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Triumphalism Over Vanquished Neighbors",
      cultureView:
        "Royal restoration myths across Mesopotamia imagined a rebuilt king crushing rival peoples into permanent tributary servitude inside gilded marble palaces.",
      scriptureLabel: "Humble Booth Expanded Into Shared Harvest",
      scriptureSubversion:
        "Amos pictures David's dynasty not as a dominating fortress, but a humble **collapsed *booth/hut*** (*sukkāh*) raised up so **nations bearing God's Name** step right inside an unstoppable harvest.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why did James quote the *Septuagint (Greek LXX)* rendering of Amos 9:11–12 at the Jerusalem Council (Acts 15:16–18) instead of a woodenly narrow reading of 'possess the remnant of Edom'?",
      options: [
        "James treats the Greek version as more elegant for Gentile listeners while setting aside the Hebrew consonants completely.",
        "James invokes Amos merely as a flexible sermon illustration acknowledging that every nation enjoys similar spiritual wisdom.",
        "Nearly identical Hebrew consonants for Edom and mankind align with the canonical arc gathering all peoples under God's Name.",
        "James limits the quotation strictly to returning Jewish exiles scattered across Greek-speaking cities throughout the Mediterranean.",
      ],
      correctIndex: 2,
      explanation:
        
        "In unpointed Hebrew, Edom (ʾĒdôm, ʾdm) and humankind (ʾĀdām) share identical consonants, and yrš ('possess') can mean inherit/seek. Both the LXX and canonical trajectory confirm David's restored reign blesses the whole human family (Acts 15:16–18).",
      kind: "hermeneutics",
      connectionRef: "Acts 15:16–17",
    },
  },

  // ─── Order 92: Hosea 3 & 11: Buying Back & Bleeding Heart ───
  "adv-w6-hosea-3-11-heart": {
    canonicalThread: {
      arcTitle: "Redeeming Love & the True Son",
      nodes: [
        {
          ref: "Exod 4:22–23",
          stage: "Firstborn Son",
          summary:
            "God names enslaved Israel *'My firstborn son'*—calling him out of Egypt into covenant freedom.",
        },
        {
          ref: "Hos 11:1–9",
          stage: "Heartbroken Father",
          isCurrent: true,
          summary:
            "Having taught toddler Israel to walk, God refuses to destroy Ephraim forever: *'I am God and not a man—the Holy One among you.'*",
        },
        {
          ref: "Matt 2:15",
          stage: "Christological Fulfillment",
          summary:
            "Matthew cites Hos 11:1 directly as Jesus returns from Egypt—unveiling Him as the faithful Son who succeeds where Israel wandered.",
        },
        {
          ref: "Rom 5:8",
          stage: "Costly Purchase",
          summary:
            "Echoing Hosea buying back wandering Gomer for fifteen silver shekels (Hos 3:2), Christ buys us back while we were still sinners.",
        },
      ],
    },
    movements: [
      {
        label: "The Slave-Price Redemption & Waiting Hope",
        fulfillmentTag: "Buying back an unfaithful spouse previews the cross's costly ransom (1 Pet 1:18–19)",
        tone: "terracotta",
        bookCode: "HOS",
        chapter: 3,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Teaching a Toddler to Walk & Betrayal",
        fulfillmentTag: "Quoted in Matt 2:15 — Jesus retraces Israel's exodus as the obedient Son",
        tone: "navy",
        bookCode: "HOS",
        chapter: 11,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Divinely Conflicted Compassion: 'How Could I Give You Up?'",
        fulfillmentTag: "Holiness *redefines* anger — refusing to imitate human vengeance",
        tone: "gold",
        bookCode: "HOS",
        chapter: 11,
        startVerse: 8,
        endVerse: 9,
      },
    ],
    cultureContrast: {
      cultureLabel: "ANE Divorce Law & Honor-Shame Retaliation",
      cultureView:
        "Under ancient Near Eastern law and honor codes, an adulterous spouse faced public shaming, execution, or permanent casting out; a rejected king likewise owed rebellious vassals scorched-earth annihilation (like Sodom's twin Admah).",
      scriptureLabel: "Holiness That Chooses Redeeming Mercy",
      scriptureSubversion:
        "Shocking every ancient expectation, Hosea **buys back** his wayward wife—and God grounds His refusal to obliterate Ephraim not in weakness, but in **transcendent holiness** (11:9): divine holiness refuses to behave like fickle human rage.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Critics sometimes claim Matthew 2:15 ('Out of Egypt I called My Son') twists Hosea 11:1 out of context because Hosea clearly wrote about historical Israel leaving Egypt under Moses.",
      options: [
        "Matthew treats Hosea's wording as a loose poetic parallel without claiming any real redemptive connection to historical Israel.",
        "Hosea actually intended the verse strictly as a veiled riddle about a future Bethlehem family hiding briefly in Egypt.",
        "Matthew cites the Greek text selectively to replace Israel's exodus heritage with an entirely new Christian foundation story.",
        "Matthew uses typology, presenting Jesus as faithful Son recapitulating and perfecting Israel's divinely patterned exodus story.",
      ],
      correctIndex: 3,
      explanation:
        
        "Typological fulfillment honors the literal historical sense first—it is precisely because Israel was God's called-out son who stumbled (Hos 11:1) that Matthew sees Jesus retracing the path in perfect obedience (cf. Hos 3:5).",
      kind: "hermeneutics",
      connectionRef: "Matt 2:15",
    },
  },

  // ─── Order 93: Isaiah 1 & 5: Courtroom & Sour Grapes ───
  "adv-w6-isa-1-5-vineyard": {
    canonicalThread: {
      arcTitle: "Israel's Vineyard & the True Vine",
      nodes: [
        {
          ref: "Isa 5:1–7",
          stage: "Lawsuit Song",
          isCurrent: true,
          summary:
            "Isaiah's love song turns into a stinging courtroom verdict: God built a terrace, tower, and winepress yet harvested *bloodshed* and *cries* instead of justice.",
        },
        {
          ref: "Ps 80:8–14",
          stage: "Lament Echo",
          summary:
            "Israel remembers being transplanted like a prized vine from Egypt—pleading for the Son of Man to restore the burned vineyard.",
        },
        {
          ref: "Matt 21:33–43",
          stage: "Wicked Tenants",
          summary:
            "Jesus directly reprises Isaiah 5's tower, hedge, and winepress—exposing leaders who reject not only prophets but the Vineyard Owner's beloved Son.",
        },
        {
          ref: "John 15:1–5",
          stage: "True Vine",
          summary:
            "Where national Israel bore wild sour grapes, Jesus steps forward as *the True Vine* whose branches bear sweet kingdom fruit by abiding in Him.",
        },
      ],
    },
    movements: [
      {
        label: "Rejection of Bloody Worship & Call to Justice",
        fulfillmentTag: "Liturgical noise never masks oppression of widows and orphans (cf. Jas 1:27)",
        tone: "terracotta",
        bookCode: "ISA",
        chapter: 1,
        startVerse: 10,
        endVerse: 17,
      },
      {
        label: "Courtroom Grace: Scarlet Bleached White as Snow",
        fulfillmentTag: "Mercy precedes demand — permanent crimson erased only by divine miracle (1 John 1:7)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 1,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "The Vineyard Song & Devastating Wordplay Reveal",
        fulfillmentTag: "*Mišpāṭ* → *miśpāḥ*; *ṣǝḏāqāh* → *ṣǝʿāqāh* — reprised in Matt 21:33–43",
        tone: "navy",
        bookCode: "ISA",
        chapter: 5,
        startVerse: 1,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Covenant Lawsuit (*Rîb*) & Judean Terraced Viticulture",
      cultureView:
        "Judean nobles assumed multiplying costly ram sacrifices and incense at Zion automatically satisfied divine patron demands, just as ancient royal courts accepted hefty tribute to overlook elite land-grabs.",
      scriptureLabel: "Love Song That Self-Indicts the Audience",
      scriptureSubversion:
        "Isaiah borrows the genre of a joyous folk ballad so his listeners nod along condemning the ungrateful vineyard—only to drop the gavel in v. 7: *You are the sour grapes.* Yet the same lawsuit holds out astonishing grace (1:18).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What literary strategy makes Isaiah 5:1–7 so devastating—and why does Nathan's parable (2 Sam 12) share its exact logic?",
      options: [
        "It acts as a juridical parable, drawing listeners into a fair verdict before unmasking them as the guilty party.",
        "It operates as gentle pastoral allegory offering discouraged farmers encouragement that faithful labor eventually yields abundant fruit.",
        "It follows standard diplomatic treaty style reminding surrounding empires of Judah's ancient territorial claim over hillside vineyards.",
        "It frames national grief poetically as a tragic harvest loss without assigning direct moral blame to Jerusalem's leaders.",
      ],
      correctIndex: 0,
      explanation:
        
        "Juridical parables slip past human defensiveness: once Judah agrees the ungrateful vineyard deserves judgment (Isa 5:3: 'judge between Me and My vineyard'), Isaiah's Hebrew wordplay (justice/bloodshed) locks the verdict straight onto their conscience.",
      kind: "hermeneutics",
      connectionRef: "Matt 21:33–43",
    },
  },

  // ─── Order 94: Isaiah 2: Swords Into Plowshares ───
  "adv-isa-2-plowshares": {
    canonicalThread: {
      arcTitle: "Zion & the Nations Streaming to Torah",
      nodes: [
        {
          ref: "Isa 2:1–5",
          stage: "Peace Vision",
          isCurrent: true,
          summary:
            "Opposite imperial armies marching down for conquest, nations stream *uphill* to learn God's Word—hammering weapons into farm tools.",
        },
        {
          ref: "Mic 4:1–3",
          stage: "Twin Witness",
          summary:
            "Isaiah's Judean contemporary preaches the nearly identical oracle—proving this global *šālôm* anchored prophetic hope across the 8th century.",
        },
        {
          ref: "Joel 3:10",
          stage: "Deliberate Reversal",
          summary:
            "For judgment Joel shouts to forge plowshares *into* swords; Isaiah reverses the metallurgy back into lasting harvest peace.",
        },
        {
          ref: "Luke 24:47",
          stage: "Word Going Out",
          summary:
            "Jesus commands that repentance and forgiveness be proclaimed *beginning from Jerusalem* to all nations—launching Isa 2:3's outflow.",
        },
        {
          ref: "Rev 21:24",
          stage: "Nations Walk in Light",
          summary:
            "The kings of the earth bring their splendor peacefully into God's city—walking permanently in His light (Isa 2:5).",
        },
      ],
    },
    movements: [
      {
        label: "The Exalted Mountain & Global Hunger for Torah",
        fulfillmentTag: "Word goes forth from Zion (cf. Luke 24:47) — nations climb for truth, not loot",
        tone: "navy",
        bookCode: "ISA",
        chapter: 2,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Weapons Recycled & the Present-Tense Summons",
        fulfillmentTag: "Future *šālôm* fuels today's ethics: *'Come, let us walk in the light'* (v. 5)",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 2,
        startVerse: 4,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "Assyrian Iron War Machine & Tribute Processions",
      cultureView:
        "During Isaiah's century, reliefs from Nineveh depicted conquered peoples streaming toward the imperial capital *in chains*, carrying weapons as tribute beneath an iron empire imposing peace by terror (*Pax Assyriaca*).",
      scriptureLabel: "Voluntary Pilgrimage & Disarmed Peace",
      scriptureSubversion:
        "Isaiah flips the procession completely: nations come **willingly and gladly** up Zion—drawn not by siege rams, but by thirst for God's teaching (*tôrāh*), disarming willingly as arbitration replaces arms races.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone reads Isaiah 2:4 ('neither will they train for war anymore') as a purely escapist daydream unrelated to how God's people live right now.",
      options: [
        "They miss the poetic parallel reminding readers that Jerusalem's defenses always depended on regional alliances rather than swords.",
        "They miss verse 5's immediate call to walk in God's light, showing future peace shapes present discipleship right now.",
        "They overlook that the vision applies purely to post-exilic rebuilding efforts while leaving later moral ethics unaddressed.",
        "They treat the mountain imagery literally as a geographical forecast predicting geological shifts around Zion during judgment.",
      ],
      correctIndex: 1,
      explanation:
        
        "Biblical eschatology never sedates the present—Isaiah 2:5 ('Come, O house of Jacob, let us walk in the light of the LORD') pulls God's promised future forward into how His community pursues truth, peace, and reconciliation today.",
      kind: "hermeneutics",
      connectionRef: "Isa 2:5",
    },
  },

  // ─── Order 95: Isaiah 6: Hem of His Robe & Holy Seed ───
  "adv-w6-isa-6-throne": {
    canonicalThread: {
      arcTitle: "Beholding the King's Glory & the Holy Seed",
      nodes: [
        {
          ref: "Exod 33:18–20",
          stage: "Hidden Glory",
          summary:
            "Even Moses cannot look directly at Yahweh's unveiled face and live—setting up the awe of Isaiah's temple vision.",
        },
        {
          ref: "Isa 6:1–13",
          stage: "Throne Commission",
          isCurrent: true,
          summary:
            "The year Uzziah dies, Isaiah sees heaven's unshaken King, receives cleansing coal grace, and hears judgment ends with a *holy seed* stump.",
        },
        {
          ref: "Isa 11:1",
          stage: "Sprout Explained",
          summary:
            "That felled-oak stump image blossoms directly into the Messianic Shoot from Jesse's stump.",
        },
        {
          ref: "John 12:41",
          stage: "Christological Shock",
          summary:
            "John explicitly identifies the enthroned King of Isaiah 6: *'Isaiah saw **Jesus'** glory and spoke about Him.'*",
        },
        {
          ref: "Rev 4:8",
          stage: "Eternal Song",
          summary:
            "The four living creatures echo the seraphim's superlative triple *'Holy, holy, holy'* eternally around the throne.",
        },
      ],
    },
    movements: [
      {
        label: "The Empty Earthly Throne & Triple-Holy King",
        fulfillmentTag: "Earth trembles as Uzziah dies; John 12:41 unveils the enthroned King as *Jesus*",
        tone: "gold",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Unclean Lips, Altar Coal & Willing Commission",
        fulfillmentTag: "Atoning grace always precedes mission — *'Here am I, send me'* (v. 8)",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Hardened Ears & the Surviving Stump of Holy Seed",
        fulfillmentTag: "Judgment preserves a remnant stump pointing straight to Jesse's Shoot (Isa 11:1)",
        tone: "terracotta",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 9,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Hem-Of-Robe Sovereignty & Divination Omens",
      cultureView:
        "In the ANE, the ornate fringed *hem* of a king's robe signified his legal identity and vast authority—and a prosperous monarch's shameful death (Uzziah died leprous) sparked panic over whether the nation's god had weakened.",
      scriptureLabel: "Unshaken Sovereign & Gracious Purifier",
      scriptureSubversion:
        "Just the *hem* of Yahweh's robe floods the entire sanctuary—earth's king dies, yet the real King never blinks. Rather than incinerating the terrified prophet, heaven brings fire *from the altar of atonement* to cleanse and send him.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: How does reading Isaiah 6:9–10 ('Be ever hearing, but never understanding') alongside the surrounding chapters avoid a fatalistic caricature of God?",
      options: [
        "The oracle reflects Isaiah's temporary discouragement during his commissioning before later prophecies soften its stern tone.",
        "The command serves purely as hyperbolic poetry urging listeners to focus harder on temple sermons rather than resisting truth.",
        "Prophetic hardening is judicial response to persistent refusal, while verse 13 preserves hope inside the surviving holy seed.",
        "The passage addresses foreign envoys visiting Uzziah's palace while assuring ordinary Judeans they remain fully receptive.",
      ],
      correctIndex: 2,
      explanation:
        
        "Notice the sequence: Judah already chose corrupt worship and injustice (Isa 1 and 5); prophetic speech deepens the existing trajectory of stubborn hearts (echoed in Mark 4:12; Acts 28:26–27) while God faithfully preserves a remnant seed (v. 13).",
      kind: "hermeneutics",
      connectionRef: "John 12:39–41",
    },
  },

  // ─── Order 96: Isaiah 7–8: Immanuel in the Crisis ───
  "adv-isa-6-8-emmanuel": {
    canonicalThread: {
      arcTitle: "Immanuel: God With Us",
      nodes: [
        {
          ref: "Exod 3:12",
          stage: "Exodus Promise",
          summary:
            "Facing Pharaoh, Moses receives the foundational assurance of covenant rescue: *'Certainly I will be with you.'*",
        },
        {
          ref: "Isa 7:10–14",
          stage: "Crisis Sign",
          isCurrent: true,
          summary:
            "Rejecting fake piety from terrified King Ahaz, God pledges a royal sign-child named *Immanuel*—and Isaiah 8:10 turns the name into defiant faith.",
        },
        {
          ref: "Matt 1:22–23",
          stage: "Opening Bookend",
          summary:
            "Quoting the pre-Christian Greek LXX (*parthenos*, virgin), Matthew unveils Jesus as the fullest, literal embodiment of *God with us*.",
        },
        {
          ref: "Matt 28:20",
          stage: "Closing Bookend",
          summary:
            "Matthew seals his Gospel with the exact echo of Immanuel: *'I am with you always, to the very end of the age.'*",
        },
      ],
    },
    movements: [
      {
        label: "Ahaz's False Piety & the Immanuel Sign",
        fulfillmentTag: "Hebrew *ʿalmāh* → pre-Christian LXX *parthenos* ('virgin'), fulfilled in Matt 1:23",
        tone: "navy",
        bookCode: "ISA",
        chapter: 7,
        startVerse: 10,
        endVerse: 14,
      },
      {
        label: "Flooding Waters & Defiant Confidence: 'God Is With Us'",
        fulfillmentTag: "Enemy plots shatter against *ʿimmānû ʾēl* (cf. Rom 8:31)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 8,
        startVerse: 8,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Realpolitik Vassal Alliances (Appealing to Assyria)",
      cultureView:
        "Faced with a Syria–Israel coalition in 734 BC, King Ahaz trusted ancient superpower logic: stripping gold from the Temple to buy protection from Tiglath-Pileser III—cloaking unbelief in pious refusal (*I will not test the LORD*).",
      scriptureLabel: "Stand Firm in Faith, Not Superpower Bribes",
      scriptureSubversion:
        "Isaiah exposes Ahaz's faux humility and gives a shocking sign: survival never flows from Assyria's swords (which will flood *right up to Judah's neck*, 8:8!), but from a **Child whose presence means God is with us**.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Critics sometimes claim Matthew invented the virgin-birth sense of Isaiah 7:14 solely by forcing an obscure Christian meaning onto the Hebrew word *ʿalmāh*.",
      options: [
        "Early Christian copyists revised Isaiah's phrasing quietly during the second century so it matched Matthew's infancy narrative.",
        "The Hebrew noun consistently described mature widows in royal palaces, requiring Matthew to apply it strictly through metaphor.",
        "Matthew ignored the historical context entirely, inventing a miraculous reading unknown among earlier Jewish interpreters.",
        "Pre-Christian Jewish translators rendered the Hebrew term as virgin in Greek, and it never denotes a married woman in Scripture.",
      ],
      correctIndex: 3,
      explanation:
        
        "Two centuries before Jesus, Jewish translators of the Septuagint (LXX) rendered ʿalmāh as parthenos ('virgin'), and in OT usage ʿalmāh never denotes a married woman. Even with a near-horizon sign-child in Ahaz's crisis, the prophetic horizon overflows into Jesus' miraculous birth.",
      kind: "hermeneutics",
      connectionRef: "Matt 1:22–23",
    },
  },

  // ─── Order 97: Isaiah 9: Light Breaks Over Galilee ───
  "adv-isaiah-9-light": {
    canonicalThread: {
      arcTitle: "Light Rising in Shadowed Borderlands",
      nodes: [
        {
          ref: "Isa 9:1–7",
          stage: "Galilee Dawn",
          isCurrent: true,
          summary:
            "Assyria's first-conquered northern tribes—Zebulun and Naphtali—are promised the first flash of a *great light* and a divine-royal Child of endless peace.",
        },
        {
          ref: "Isa 10:21",
          stage: "Title Cross-Check",
          summary:
            "Just one chapter later, Isaiah uses the *exact same title* *ʾĒl Gibbôr* ('Mighty God') unmistakably for Yahweh Himself.",
        },
        {
          ref: "Matt 4:13–16",
          stage: "Base Camp Fulfilled",
          summary:
            "Bypassing elite Jerusalem, Jesus moves His headquarters to Capernaum in Zebulun and Naphtali—explicitly triggering Isa 9:1–2.",
        },
        {
          ref: "Luke 1:32–33",
          stage: "Endless Throne",
          summary:
            "Gabriel echoes Isa 9:7 over Mary's unborn Child: David's throne, and of His kingdom there will be no end.",
        },
      ],
    },
    movements: [
      {
        label: "Humiliated Galilee Sees the Dawn & Shattered Yoke",
        fulfillmentTag: "Via Maris borderlands become Jesus' ministry launchpad (Matt 4:13–16)",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 9,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "The Four Royal Titles & Endless Kingdom of Peace",
        fulfillmentTag: "*ʾĒl Gibbôr* links Child to full deity — guaranteed by *the zeal of the LORD*",
        tone: "gold",
        bookCode: "ISA",
        chapter: 9,
        startVerse: 6,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Egyptian & Assyrian Coronation Throne-Names",
      cultureView:
        "At coronations, ancient Near Eastern monarchs received grand titular strings proclaiming cosmic might, yet their empires inevitably fell to the next conqueror and rested on blood-soaked battle boots (v. 5).",
      scriptureLabel: "Divine Child Bringing Endless *Šālôm*",
      scriptureSubversion:
        "Isaiah co-opts royal coronation titles (*Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace*), burns the war boots for fuel, and anchors peace not in human politics but in **God's own zeal**.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which observation protects Isaiah 9:6's phrase 'Everlasting Father' from being misread as confusing the Son with God the Father (modalism)?",
      options: [
        "In royal idiom Father marks permanent paternal care over his people, preserving Trinitarian distinction while affirming eternal deity.",
        "The title expresses the king's deep reverence for Abraham and David as founding fathers of Israel's enduring covenant line.",
        "The phrase applies strictly to God the Father standing behind the human monarch rather than naming the promised child.",
        "The poetic pairing uses familiar family metaphors loosely to express hopes for long life and peaceful domestic stability.",
      ],
      correctIndex: 0,
      explanation:
        
        "Context governs semantics: in biblical Hebrew royal titles, 'father' names a benevolent guardian-king (like Eliakim called 'a father to Jerusalem' in Isa 22:21), so the Child ('ʾĒl Gibbôr', Mighty God) cares forever without erasing the Father-Son distinction.",
      kind: "hermeneutics",
      connectionRef: "Isa 10:21",
    },
  },

  // ─── Order 98: The Shoot From Jesse's Stump ───
  "adv-isaiah-11": {
    canonicalThread: {
      arcTitle: "Spirit-Anointed Branch & Healed Creation",
      nodes: [
        {
          ref: "2 Sam 7:16",
          stage: "Royal Dynasty",
          summary:
            "David's house is promised an enduring throne—even after human sin chops the proud tree down.",
        },
        {
          ref: "Isa 11:1–10",
          stage: "Stump to Banner",
          isCurrent: true,
          summary:
            "From David's humble root *Jesse* sprouts a sevenfold-Spirit-filled Branch who judges the poor equitably and reverses Eden's curse.",
        },
        {
          ref: "Matt 2:23",
          stage: "Nazareth Wordplay",
          summary:
            "Hebrew *nēṣer* ('branch/shoot') resonates softly with humble *Nazareth*, where the overlooked Branch grew up.",
        },
        {
          ref: "Rom 15:12",
          stage: "Gentile Banner",
          summary:
            "Paul quotes Isa 11:10 directly to celebrate the Root of Jesse rising to rule Gentiles with hope.",
        },
      ],
    },
    movements: [
      {
        label: "The Humble Shoot & Sevenfold Spirit-Filled Justice",
        fulfillmentTag: "Descending Spirit anticipates Jesus' baptism (Mark 1:10) & humble Nazareth roots",
        tone: "navy",
        bookCode: "ISA",
        chapter: 11,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Eden's Curse Reversed & Banner for All Nations",
        fulfillmentTag: "Quoted in Rom 15:12 — cosmic *šālôm* reaching from beasts to Gentiles",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 11,
        startVerse: 6,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Cedar-Tree Boasts & Might-Makes-Right Courts",
      cultureView:
        "Empires like Assyria portrayed themselves as towering **forest cedars** (Isa 10:33–34) crushing small nations and administering justice by visual status, wealth, and royal rumor.",
      scriptureLabel: "Stump Sprout Judging by Heart-Truth & Peace",
      scriptureSubversion:
        "God axes the proud cedar forest, starts over from **humble farmer *Jesse*** (not triumphant King David!), and raises a Ruler who defends the poor *without judging by outward appearance*—healing even serpent and child enmity.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Isaiah 11:1 deliberately trace the Messiah back to *Jesse* (David's farmer father) instead of celebrated *King David*?",
      options: [
        "Isaiah prefers Jesse to emphasize quiet agricultural humility rather than recalling the political turbulence of David's later court.",
        "After the royal tree falls to a stump, naming Jesse resets hope to humble beginnings where God's Spirit raises new life.",
        "The prophet nods toward an earlier tribal census confirming Bethlehem's elders preserved purer covenant loyalty than Jerusalem.",
        "Mentioning Jesse deliberately bypasses Solomon's legacy while assuring northern listeners the future king honors older clan ties.",
      ],
      correctIndex: 1,
      explanation:
        
        "The imagery of stump (Isa 10:33–34) plus Jesse (11:1) highlights both continuity with the covenant line and radical humility: God delights in bringing unstoppable life out of what looks finished.",
      kind: "hermeneutics",
      connectionRef: "Rom 15:12",
    },
  },

  // ─── Order 99: Isaiah 25: Swallowing Death Forever ───
  "adv-isa-25-banquet": {
    canonicalThread: {
      arcTitle: "The Mountain Banquet & Defeat of Death",
      nodes: [
        {
          ref: "Exod 24:9–11",
          stage: "Sinai Meal",
          summary:
            "Israel's elders eat and drink peacefully on the mountain in God's presence—foreshadowing a table for the whole world.",
        },
        {
          ref: "Isa 25:6–9",
          stage: "Death Swallowed",
          isCurrent: true,
          summary:
            "Yahweh spreads aged wine for *all peoples*, tears off the burial shroud, swallows *Death* forever, and wipes every face dry.",
        },
        {
          ref: "Luke 13:29",
          stage: "Global Guests",
          summary:
            "Jesus promises people from east, west, north, and south will recline together at the kingdom feast.",
        },
        {
          ref: "1 Cor 15:54",
          stage: "Resurrection Shout",
          summary:
            "Paul quotes Isa 25:8 triumphantly over the empty tomb: *'Death has been swallowed up in victory.'*",
        },
        {
          ref: "Rev 21:4",
          stage: "Tear-Free Eternity",
          summary:
            "John echoes Isa 25:8 verbatim inside the New Jerusalem—God Himself wiping every tear from every eye.",
        },
      ],
    },
    movements: [
      {
        label: "The Lavish Mountain Feast for All Peoples",
        fulfillmentTag: "No VIP rope — global hospitality previews the wedding supper of the Lamb (Rev 19:9)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 25,
        startVerse: 6,
        endVerse: 7,
      },
      {
        label: "Swallowing Death & Wiping Every Tear",
        fulfillmentTag: "Directly quoted in 1 Cor 15:54 & Rev 7:17 / 21:4",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 25,
        startVerse: 8,
        endVerse: 9,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ugaritic Myth of *Môt* (All-Swallowing Death)",
      cultureView:
        "In Canaanite tablets from Ugarit, **Môt** (Death) is an insatiable underworld maw boasting one lip to earth and one lip to sky—swallowing even the storm-god Baal into the grave.",
      scriptureLabel: "Yahweh Swallows Death Whole",
      scriptureSubversion:
        "Isaiah turns Canaan's darkest nightmare upside down: Death doesn't swallow the King—**Yahweh swallows Death forever**! The burial shroud over all nations becomes a celebration banquet table.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader treats Isaiah 25:6–8 purely as a metaphor for Israel winning a single military truce against Assyria with zero future resurrection meaning.",
      options: [
        "The banquet describes celebratory peace treaties following local victories, using elevated language common in ancient thanksgiving songs.",
        "The feast promises lasting prosperity inside rebuilt Jerusalem while keeping final mortality questions outside the prophet's horizon.",
        "Removing death's shroud over all nations and drying every face overshoot any truce, anchoring resurrection in the New Testament.",
        "The imagery functions as wisdom encouragement praising quiet fellowship around God's altar during turbulent years of exile.",
      ],
      correctIndex: 2,
      explanation:
        
        "Old Testament apocalyptic feasts intentionally use universal, cosmic scope (all peoples, forever, every face)—which is why both 1 Cor 15:54 and Rev 21:4 anchor physical resurrection and new creation directly in Isaiah 25:6–8.",
      kind: "hermeneutics",
      connectionRef: "1 Cor 15:54",
    },
  },

  // ─── Order 100: Comfort My People: New Exodus Highway ───
  "adv-isaiah-40": {
    canonicalThread: {
      arcTitle: "The New Exodus Highway of the Lord",
      nodes: [
        {
          ref: "Exod 15:1–18",
          stage: "First Exodus",
          summary:
            "Yahweh leads His liberated people across the wilderness like a warrior-shepherd guiding His flock home.",
        },
        {
          ref: "Isa 40:1–11",
          stage: "Comfort Pivot",
          isCurrent: true,
          summary:
            "Isaiah shifts from warning to consolation: level a desert highway for Yahweh returning in glory—strong arm joined with lamb-carrying tenderness.",
        },
        {
          ref: "Mark 1:2–3",
          stage: "Gospel Opening",
          summary:
            "All four Gospels introduce John the Baptist straight through Isa 40:3—identifying *Jesus* as the returning Yahweh walking down the prepared road.",
        },
        {
          ref: "John 10:11",
          stage: "Good Shepherd",
          summary:
            "The mighty Creator who cradles lambs against His chest (v. 11) walks personally into view as the Good Shepherd laying down His life.",
        },
      ],
    },
    movements: [
      {
        label: "Pardon Proclaimed & Desert Highway Prepared",
        fulfillmentTag: "Cited by all four Gospels for John the Baptist preparing Jesus' arrival (Mark 1:3)",
        tone: "navy",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Fading Empires vs. God's Unbreakable Word",
        fulfillmentTag: "Quoted in 1 Pet 1:24–25 — the Gospel is the enduring word that outlasts kingdoms",
        tone: "terracotta",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 6,
        endVerse: 8,
      },
      {
        label: "Warrior Arm & Gentle Lamb-Carrying Shepherd",
        fulfillmentTag: "Divine paradox: sovereign might (*v. 10*) cradles weary lambs (*v. 11*)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "Unfading Creator & Renewed Strength (*Qāwāh*)",
        fulfillmentTag: "Active braided waiting trades human exhaustion for eagles' endurance",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 28,
        endVerse: 31,
      },
    ],
    cultureContrast: {
      cultureLabel: "Babylonian Processional Ways & Heroic Youth Cult",
      cultureView:
        "Empires like Babylon paved straight raised *processional ways* (like the Ishtar Gate road) so conquering kings and idol statues could parade home in triumph—celebrating youth, iron strength, and dominance over captives.",
      scriptureLabel: "Highway for a Shepherd Who Carries the Weak",
      scriptureSubversion:
        "Yahweh paves a highway *not* to parade chained trophies, but to **gather trembling lambs close to His chest** (v. 11). Even elite youths stumble—yet frail people braided in hope (*qāwāh*) outrun empires.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What staggering claim about Jesus' identity is implied when all four Gospels apply Isaiah 40:3 ('prepare the way for the LORD [YHWH]') to John the Baptist introducing Jesus?",
      options: [
        "They present John mainly as a wise wilderness mentor training disciples in practical humility before public ministry begins.",
        "They treat the desert quotation loosely as geographical setting highlighting where Judea's crowds gathered to hear preaching.",
        "They frame Jesus as another faithful prophet repeating Isaiah's earlier call to moral renewal before foreign occupation ends.",
        "By having John herald the Lord's own highway, all four Gospels unveil Jesus as Israel's returning covenant God Himself.",
      ],
      correctIndex: 3,
      explanation:
        
        "Watch the tetragrammaton in Isa 40:3: the road is prepared for 'our God / YHWH.' Placing Jesus at the end of that road is quiet, unmistakable early-Gospel Christology.",
      kind: "hermeneutics",
      connectionRef: "Mark 1:2–3",
    },
  },

  // ─── Order 101: Servant Songs I & II: Light to the Nations ───
  "adv-w6-isa-42-49-servants": {
    canonicalThread: {
      arcTitle: "The Servant Who Lights the Nations",
      nodes: [
        {
          ref: "Isa 42:1–9",
          stage: "Servant Song I",
          isCurrent: true,
          summary:
            "Spirit-anointed, gentle, un-crushing—the Servant establishes global justice without snapping a bruised reed.",
        },
        {
          ref: "Isa 49:6",
          stage: "Servant Song II",
          summary:
            "Rescuing Israel alone is called *'too small a thing'*—the Servant becomes a covenant and *light for the Gentiles* to earth's ends.",
        },
        {
          ref: "Matt 12:18–21",
          stage: "Gospel Portrait",
          summary:
            "Matthew quotes Isa 42:1–4 verbatim over Jesus' quiet healing ministry—proving His gentleness *is* royal strength.",
        },
        {
          ref: "Acts 13:47",
          stage: "Mission Charter",
          summary:
            "Paul and Barnabas turn Isa 49:6 directly into the Church's global warrant to carry salvation to every Gentile coastland.",
        },
      ],
    },
    movements: [
      {
        label: "Song I: Gentle Strength Establishing Global Justice",
        fulfillmentTag: "Quoted in Matt 12:18–21 — bruised reeds and smoldering wicks preserved",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 42,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Covenant for the People & Light to Open Blind Eyes",
        fulfillmentTag: "Creator who gives breath (*v. 5*) frees prisoners from darkness (Luke 4:18)",
        tone: "navy",
        bookCode: "ISA",
        chapter: 42,
        startVerse: 5,
        endVerse: 9,
      },
      {
        label: "Song II: Individual 'Israel' Rescuing Israel & Nations",
        fulfillmentTag: "Too small for one nation alone — quoted directly in Acts 13:47",
        tone: "gold",
        bookCode: "ISA",
        chapter: 49,
        startVerse: 1,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Mesopotamian Conquest Kings & Crushing Dominance",
      cultureView:
        "Assyrian and Babylonian palace reliefs defined royal 'justice' through intimidation—shouting proclamations, stomping captives beneath royal sandals, and snuffing out weak vassals who flickered in resistance.",
      scriptureLabel: "Gentle Deliverance That Wins Coastlands",
      scriptureSubversion:
        "The Servant refuses to shout or crush fragile reeds (42:2–3)—yet achieves what no sword could: **nations wait for His teaching**, and kings stand up in silent awe before the once-despised Servant (49:7).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: How does Isaiah 49:3–6 resolve the famous interpretive riddle about whether the 'Servant' is corporate Israel or a single Messianic individual?",
      options: [
        "Calling Him Israel while commissioning Him to restore Israel reveals an individual Representative fulfilling the nation's true calling.",
        "The tension reflects two alternating poetic voices where chapter forty-nine shifts gradually from national lament toward priestly duty.",
        "The oracle addresses only a faithful inner remnant tasked with encouraging discouraged tribes to return home from Babylon.",
        "The wording praises King Cyrus metaphorically as Israel's honorary partner executing God's broader diplomatic plan across Persia.",
      ],
      correctIndex: 0,
      explanation:
        
        "Read Isa 49:3 and 49:5–6 together: Israel cannot rescue Israel from Israel's sin. So God raises up one faithful Embodiment of Israel—Jesus—to bring Jacob home and flood the Gentiles with light.",
      kind: "hermeneutics",
      connectionRef: "Isa 49:5–6",
    },
  },

  // ─── Order 102: Isaiah 50 & 54: Face Like Flint, Expanding Tent ───
  "adv-w6-isa-50-54-servant-tent": {
    canonicalThread: {
      arcTitle: "From the Flint Face to the Expanding Tent",
      nodes: [
        {
          ref: "Gen 9:11–13",
          stage: "Noah's Oath",
          summary:
            "God seals an unbreakable cosmic promise—never again will floodwaters destroy the earth.",
        },
        {
          ref: "Isa 50:4–7",
          stage: "Servant Song III",
          isCurrent: true,
          summary:
            "Morning by morning the Servant listens like a disciple—and endures blows, beard-pulling, and spitting with His face set *like flint*.",
        },
        {
          ref: "Luke 9:51",
          stage: "Journey to Cross",
          summary:
            "Echoing Isa 50:7, Luke notes Jesus *resolutely set His face* toward Jerusalem—marching into humiliation to secure vindication.",
        },
        {
          ref: "Gal 4:27",
          stage: "Expanding Family",
          summary:
            "Because the Servant paid the ransom (Isa 53), Paul quotes Isa 54:1—celebrating barren exiles erupting into a global family bursting its tent seams.",
        },
      ],
    },
    movements: [
      {
        label: "Song III: Wakened Ear & Face Set Like Flint",
        fulfillmentTag: "Echoed in Luke 9:51 & Matt 26:67 — listening fuels fearless suffering",
        tone: "terracotta",
        bookCode: "ISA",
        chapter: 50,
        startVerse: 4,
        endVerse: 11,
      },
      {
        label: "Enlarge Your Tent: Barren Zion's Singing Reversal",
        fulfillmentTag: "Quoted in Gal 4:27 — direct harvest flowing straight past Isaiah 53's cross",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 54,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Noah's Oath & Unshakeable Covenant of Peace",
        fulfillmentTag: "Mountains move, *ḥesed* remains — eternal rainbow pledge of peace (Rom 8:38–39)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 54,
        startVerse: 6,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Honor-Shame Humiliation & Nomadic Tent Limits",
      cultureView:
        "In ancient Semitic honor culture, tearing a man's beard and spitting in his face (50:6) inflicted total public ruin—and barrenness carried crushing communal shame and extinction of one's household.",
      scriptureLabel: "Shame Absorbed & Fruitfulness Unleashed",
      scriptureSubversion:
        "The Servant refuses to duck public shame because **God's verdict vindicates Him** (50:8)—and one chapter past the cross, the 'barren woman' must *hammer deeper tent-pegs* to hold an overflowing multinational family (54:2–3).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does *structural sequence*—reading Isaiah 54 *right after* Isaiah 53—dramatically sharpen the meaning of 'Enlarge the site of your tent' (54:2)?",
      options: [
        "Chapter 54 shifts away from suffering altogether, replacing earlier exile sorrow with practical plans for rebuilding outer walls.",
        "Joy erupts because the Servant just bore sin's penalty, reconciling alienated exiles and unlocking fearless global multiplication.",
        "The tent imagery simply echoes early patriarchal journeys before Israel established permanent stone neighborhoods across Judea.",
        "Both chapters stand side by side primarily as loose anthology selections gathered from similar post-exilic liturgical hymns.",
      ],
      correctIndex: 1,
      explanation:
        
        "Canonical placement is theology: Isaiah 53's finished atonement turns Isaiah 54's barren widow into a rejoicing mother whose covenant of peace can never be revoked (54:10).",
      kind: "hermeneutics",
      connectionRef: "Gal 4:27",
    },
  },

  // ─── Order 103: The Suffering Servant (Isaiah 53) ───
  "adv-isaiah-53": {
    canonicalThread: {
      arcTitle: "Victory Through the Pierced Servant",
      nodes: [
        {
          ref: "Lev 5:15–16",
          stage: "Guilt Offering",
          summary:
            "Torah's *ʾāšām* (guilt offering) demands spotless restitution when sin violates sacred trust—framing the Servant's life laid down.",
        },
        {
          ref: "Isa 53:1–12",
          stage: "Atonement Peak",
          isCurrent: true,
          summary:
            "Crushed for *our* iniquities and assigned a grave with a rich man—yet *seeing His offspring* and prolonging His days beyond death.",
        },
        {
          ref: "Acts 8:32–35",
          stage: "Apostolic Key",
          summary:
            "Sitting beside the Ethiopian official reading Isa 53:7–8, Philip begins *from that very Scripture* and proclaims the good news about Jesus.",
        },
        {
          ref: "1 Pet 2:22–25",
          stage: "Cross Commentary",
          summary:
            "Peter weaves nearly every verse of Isaiah 53 straight into Christ's cross—zero deceit, silent lamb, bearing our sins so straying sheep return.",
        },
        {
          ref: "Rev 5:6",
          stage: "Slain Lamb Enthroned",
          summary:
            "Heaven's throne reveals *a Lamb looking as if it had been slain*—Isa 53's quiet vindication reigning forever.",
        },
      ],
    },
    movements: [
      {
        label: "Rejected Root & Misread Suffering",
        fulfillmentTag: "Outwardly unimpressive — our mistaking *our* punishment for His guilt",
        tone: "navy",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Substitutionary Piercing & the Stray Sheep",
        fulfillmentTag: "Quoted in 1 Pet 2:24–25 — *He* bears what *we* deserved so *šālôm* heals us",
        tone: "terracotta",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 4,
        endVerse: 6,
      },
      {
        label: "Silent Lamb, Unjust Trial & Rich Man's Grave",
        fulfillmentTag: "Fulfilled before Pilate & Joseph of Arimathea's tomb (Acts 8:32–35)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 7,
        endVerse: 9,
      },
      {
        label: "Guilt Offering (*ʾĀšām*) & Vindication Beyond Death",
        fulfillmentTag: "Killed (*v. 8–9*) yet *sees His offspring & light of life* — resurrection unveiled",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Retribution Theology & Glorified Hero-Kings",
      cultureView:
        "In the ancient world (and among Job's friends), crushing public agony always signaled *personal guilt* or divine abandonment; kings won honor strictly by spilling *others'* blood, never their own.",
      scriptureLabel: "Innocent Substitute Who Triumphs by Self-Giving",
      scriptureSubversion:
        "The onlookers admit their stunned reversal: *we considered Him stricken by God*—until discovering **our sins** lay on Him. The Great Isaiah Scroll (1QIsaᵃ, c. 125 BC) confirms this radical cross-shaped portrait predates Jesus by over a century.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone interprets Isaiah 53 solely as a description of Israel's national suffering in exile—claiming it leaves no hint of an *innocent individual* dying in place of others.",
      options: [
        "The poem portrays innocent suffering generally as an inspiring symbol of endurance during long generations of foreign rule.",
        "The third-person pronouns express dramatic self-pity where exiled Israel speaks poetically about its own undeserved national grief.",
        "It contrasts an innocent singular He suffering for guilty people, meaning the Servant cannot simply equal sinful Israel.",
        "The passage celebrates Jeremiah's personal hardship strictly while offering no hint of substitutionary atonement for others.",
      ],
      correctIndex: 2,
      explanation:
        
        "Even the Ethiopian official asked, 'About whom is the prophet speaking?' (Acts 8:34)—because sinless substitution (Isa 53:8–9, 12: done no violence, cut off for the transgression of My people) demands a Redeemer distinct from guilty Israel.",
      kind: "hermeneutics",
      connectionRef: "Acts 8:34–35",
    },
  },

  // ─── Order 104: Isaiah 55: Buy Without Money & Sure Mercies ───
  "adv-isa-55-free-feast": {
    canonicalThread: {
      arcTitle: "Paid-In-Full Feast & Unstoppable Word",
      nodes: [
        {
          ref: "2 Sam 7:15–16",
          stage: "Davidic *Ḥesed*",
          summary:
            "God pledges *unfailing love* (*ḥesed*) to David's royal house that will never be taken away.",
        },
        {
          ref: "Isa 55:1–13",
          stage: "Open Invitation",
          isCurrent: true,
          summary:
            "Standing after the Servant's payment (Isa 53), God offers free wine and milk, extends David's *sure mercies* to the nations, and pledges His Word always bears fruit.",
        },
        {
          ref: "John 7:37–38",
          stage: "Thirst Answered",
          summary:
            "Echoing Isa 55:1, Jesus stands at the Feast of Booths crying out: *'Let anyone who is thirsty come to Me and drink!'*",
        },
        {
          ref: "Acts 13:34",
          stage: "Resurrection Proof",
          summary:
            "Paul quotes Isa 55:3 verbatim—declaring the risen Jesus secures the *holy and sure blessings promised to David* for all nations.",
        },
        {
          ref: "Rev 22:17",
          stage: "Final Call",
          summary:
            "The entire Bible closes echoing Isaiah 55:1: *'Let the one who is thirsty come; let the one who wishes take the free gift of the water of life.'*",
        },
      ],
    },
    movements: [
      {
        label: "Free Wine & Milk — David's Covenant Widened to Nations",
        fulfillmentTag: "Quoted in Acts 13:34 & echoed in John 7:37 / Rev 22:17",
        tone: "gold",
        bookCode: "ISA",
        chapter: 55,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Abundant Pardon & Shockingly Higher Thoughts",
        fulfillmentTag: "Context of v. 8–9 is v. 7's eagerness to forgive — grace outpaces human logic",
        tone: "navy",
        bookCode: "ISA",
        chapter: 55,
        startVerse: 6,
        endVerse: 9,
      },
      {
        label: "Rain-Like Word & Creation Reversing the Curse",
        fulfillmentTag: "Thorns become cypress — Eden's reversal guaranteed by God's living speech",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 55,
        startVerse: 10,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Market-Economy Religion & Dynastic Exclusivity",
      cultureView:
        "In ancient markets and shrines, wine, milk, and divine favor carried steep silver prices—and royal covenant promises (*like Assyria's king-lists*) remained jealously guarded property of one ruling bloodline.",
      scriptureLabel: "Bankrupt-Friendly Grace & Global Davidic Promise",
      scriptureSubversion:
        "The Servant already paid full price two chapters earlier (Isa 53)—so Isaiah hawks royal wine and milk **to penniless exiles for zero cost**, while handing David's *everlasting covenant* straight to unknown nations (55:3–5).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People often quote Isa 55:8–9 ('My thoughts are not your thoughts') merely to sigh over mysterious tragedies. What *actual* preceding verse drives vv. 8–9?",
      options: [
        "Verse 1's call to buy grain without silver, urging readers to leave behind anxious pursuit of ordinary earthly luxuries.",
        "Verse 12's joyful departure scene, reminding exiles that nature itself celebrates mysterious changes beyond human calculation.",
        "Verse 3's pledge of Davidic mercy, highlighting the surprising geopolitical alliances God uses to rebuild fallen kingdoms.",
        "Verse 7's promise to pardon freely, showing God's thoughts soar far above human grudges in shockingly generous forgiveness.",
      ],
      correctIndex: 3,
      explanation:
        
        "Follow the 'For' connecting Isa 55:8 back to verse 7. Yes, God's wisdom is unfathomable—and its brightest shock is how much faster and more abundantly He forgives than cynical human hearts dare believe.",
      kind: "hermeneutics",
      connectionRef: "Isa 55:7–9",
    },
  },

  // ─── Order 105: Isaiah 61: The Spirit-Anointed Jubilee ───
  "adv-isa-61-jubilee": {
    canonicalThread: {
      arcTitle: "Jubilee Liberty & Good News to the Poor",
      nodes: [
        {
          ref: "Lev 25:10",
          stage: "Jubilee Blueprint",
          summary:
            "Every fiftieth year Israel sounded the ram's horn to proclaim *dǝrôr*—debt release, captive liberty, and ancestral land restored.",
        },
        {
          ref: "Isa 61:1–11",
          stage: "Ultimate Jubilee",
          isCurrent: true,
          summary:
            "The Spirit-anointed Herald brings *good news* (*bāśar*), rearranges ashes into beauty crowns, and promises redeemed sufferers will rebuild ancient ruins.",
        },
        {
          ref: "Luke 4:18–21",
          stage: "Nazareth Manifesto",
          summary:
            "Jesus unrolls the scroll to Isa 61:1–2, stops mid-sentence *before* 'day of vengeance', and declares: *'Today this Scripture is fulfilled.'*",
        },
        {
          ref: "1 Pet 2:9",
          stage: "Priestly People",
          summary:
            "Mirroring Isa 61:6 (*'you will be called priests of the LORD'*), Peter announces the whole church serves as a royal priesthood to the nations.",
        },
      ],
    },
    movements: [
      {
        label: "Spirit-Anointed Jubilee & Ashes Turned to Crowns",
        fulfillmentTag: "Fulfilled in Luke 4:18–21 — Hebrew *ʾēp̱er* (ashes) flips into *peʾēr* (crown)",
        tone: "gold",
        bookCode: "ISA",
        chapter: 61,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Ruins Rebuilt, Global Priesthood & Covenant Joy",
        fulfillmentTag: "Broken exiles become oaks of righteousness & priests (cf. 1 Pet 2:9)",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 61,
        startVerse: 4,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Debt-Slavery & One-Time Royal Amnesties",
      cultureView:
        "Occasionally ANE kings proclaimed temporary *mīšarum* debt-edicts upon taking a throne—mostly to stabilize tax revenues without healing trauma or extending dignity across conquered classes.",
      scriptureLabel: "Holistic Restoration & Priestly Honor",
      scriptureSubversion:
        "God's Anointed goes far past ledger-clearing: binding broken hearts, freeing spiritual captives, rearranging mourning letters (*ʾēp̱er* → *peʾēr*), and elevating ruined exiles as **priests of the LORD** (v. 6).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why did Jesus deliberately close the Isaiah scroll in Nazareth **mid-sentence** in Luke 4:19—stopping at 'the year of the LORD's favor' *before* reading 'and the day of vengeance of our God' (Isa 61:2)?",
      options: [
        "He distinguishes two prophetic horizons, opening Jubilee mercy now while holding final judgment open until His glorious return.",
        "He trims the harsher closing phrase temporarily to match the hopeful Sabbath mood expected inside His hometown synagogue.",
        "He treats Isaiah's vengeance clause strictly as an older historical reference already completed during Babylon's earlier fall.",
        "He signals that the new covenant softens divine holiness altogether, setting aside future accountability before God's throne.",
      ],
      correctIndex: 0,
      explanation:
        
        "Prophetic 'mountain peaks' look close together from afar; stepping into history in Luke 4:19, Jesus opens an extended year of Gospel grace (Isa 61:2a) before the single day of final vengeance arrives.",
      kind: "hermeneutics",
      connectionRef: "Luke 4:18–21",
    },
  },

  // ─── Order 106: Isaiah 65–66: New Heavens & New Earth ───
  "adv-w6-isa-65-66-new-earth": {
    canonicalThread: {
      arcTitle: "Genesis 1 Completed in New Creation",
      nodes: [
        {
          ref: "Gen 1:1",
          stage: "First Creation",
          summary:
            "God *creates* (*bārāʾ*) the heavens and the earth—good, fruitful, and designed for joyful human stewardship.",
        },
        {
          ref: "Deut 28:30",
          stage: "Exile Curse",
          summary:
            "Disobedience brings the covenant curse: building houses and planting vineyards only for foreign invaders to consume them.",
        },
        {
          ref: "Isa 65:17–25",
          stage: "Prophetic Blueprint",
          isCurrent: true,
          summary:
            "God *creates* (*bārāʾ*) new heavens and a new earth—reversing every curse, answering before we call, and gathering *all tongues* (66:18–23).",
        },
        {
          ref: "2 Pet 3:13",
          stage: "Apostolic Promise",
          summary:
            "Quoting Isaiah's exact phrase, Peter points believers toward *new heavens and a new earth, where righteousness dwells*.",
        },
        {
          ref: "Rev 21:1–4",
          stage: "Vision Fulfilled",
          summary:
            "John's closing vision literally opens with Isaiah 65:17—heaven and earth fused, weeping abolished, and creation healed forever.",
        },
      ],
    },
    movements: [
      {
        label: "New Creation & Reversal of Covenant Curses",
        fulfillmentTag: "Directly quoted in 2 Pet 3:13 & Rev 21:1 — reverses Deut 28:30 completely",
        tone: "gold",
        bookCode: "ISA",
        chapter: 65,
        startVerse: 17,
        endVerse: 23,
      },
      {
        label: "Unbroken Prayer Intimacy & Healed Creation",
        fulfillmentTag: "Before they call, I answer — wolf and lamb restore Eden's harmony",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 65,
        startVerse: 24,
        endVerse: 25,
      },
      {
        label: "All Nations Gathered — Some Serving as Priests",
        fulfillmentTag: "Shatters every insider barrier (cf. 1 Pet 2:9; Rev 7:9)",
        tone: "navy",
        bookCode: "ISA",
        chapter: 66,
        startVerse: 18,
        endVerse: 23,
      },
    ],
    cultureContrast: {
      cultureLabel: "Platonic Escape-The-Body & Ancient Exile Treaties",
      cultureView:
        "Greek dualism later imagined eternity as disembodied souls escaping material matter onto clouds, while ANE conquest treaties sealed defeated cities under the terror of losing homes and vineyards to strangers.",
      scriptureLabel: "Embodied, Joyful, Multinational New Earth",
      scriptureSubversion:
        "Isaiah promises *embodied redemption*: building houses, harvesting vineyards, joyful labor without futility, wolves grazing with lambs—and **every tongue** invited straight into God's presence, some even serving as *priests and Levites* (66:21).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A puzzled reader notices Isaiah 65:20 mentions people living past a hundred and concludes eternal New Creation must still include aging and physical death.",
      options: [
        "The verse forecasts an intermediate earthly golden age featuring extended lifespans before eternal heaven eventually replaces it.",
        "Accommodated poetic language paints curse-reversal in familiar terms, clarified as fully deathless perfection in Revelation 21.",
        "The prophet uses strict statistical realism to reassure returning families that future cities will resemble thriving ancient empires.",
        "Isaiah reserves bodily immortality exclusively for prophets while picturing ordinary believers enjoying centuries of healthy peace.",
      ],
      correctIndex: 1,
      explanation:
        
        "Prophets paint with earthly paintbrushes so exiled audiences can grasp the reversal of curse (no infant dies early; no work is wasted); progressive revelation (Isa 25:8; Rev 21:4) unveils the full deathless horizon.",
      kind: "hermeneutics",
      connectionRef: "Rev 21:1–4",
    },
  },

  // ─── Order 107: Micah 5: Bethlehem — Eternal Origins & Peace ───
  "adv-mic-5-bethlehem": {
    canonicalThread: {
      arcTitle: "Little Village, Eternal Shepherd-King",
      nodes: [
        {
          ref: "1 Sam 16:1",
          stage: "Davidic Cradle",
          summary:
            "Samuel bypasses proud royal capitals and hikes to obscure *Bethlehem* to anoint Jesse's youngest shepherd boy.",
        },
        {
          ref: "Mic 5:2–5",
          stage: "Pinpoint Prophecy",
          isCurrent: true,
          summary:
            "Seven centuries early, Micah names *Bethlehem Ephrathah* as birthplace of a Ruler with *origins from ancient times*—who *IS* our peace.",
        },
        {
          ref: "Matt 2:4–6",
          stage: "Herod's Inquiry",
          summary:
            "Jerusalem's chief priests answer Herod's question without hesitation—quoting Micah 5:2 directly to point toward Bethlehem.",
        },
        {
          ref: "Eph 2:14",
          stage: "Personified *Šālôm*",
          summary:
            "Echoing Mic 5:5 verbatim, Paul proclaims of Jesus: *'For **He Himself** is our peace.'*",
        },
      ],
    },
    movements: [
      {
        label: "Bethlehem Ephrathah & Eternal Origins",
        fulfillmentTag: "Disambiguates southern village 700 years early — fulfilled in Matt 2:6",
        tone: "navy",
        bookCode: "MIC",
        chapter: 5,
        startVerse: 2,
        endVerse: 3,
      },
      {
        label: "Global Shepherd-King Who *Is* Our Peace",
        fulfillmentTag: "Quoted in Eph 2:14 — peace isn't merely a treaty, but a Person",
        tone: "gold",
        bookCode: "MIC",
        chapter: 5,
        startVerse: 4,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "Monumental Capitals & Military *Pax* Treaties",
      cultureView:
        "In the ancient Near East, world-changing rulers emerged from massive walled metropolises—Nineveh, Memphis, Babylon—enforcing 'peace' through fearsome garrisons and heavy tribute treaties.",
      scriptureLabel: "Overlooked Farming Village & Embodied Peace",
      scriptureSubversion:
        "God snubs every proud skyline for **Bethlehem** (*House of Bread*), a hamlet too small for Joshua's town list—yet from it steps an eternal Ruler whose global security reaches the ends of the earth.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which two textual clues in Micah 5:2 elevate the prophecy far beyond predicting just another ordinary Judean king like Hezekiah?",
      options: [
        "Highlighting Bethlehem's fertile pastures while describing the monarch's distant ancestors tracing back to Judah's earliest clans.",
        "Noting the ruler's humble village upbringing alongside poetic wishes for a stable dynasty outlasting neighboring Assyria.",
        "Pinpointing Ephrathah and declaring His origins reach from ancient eternal times, echoing divine pre-existence beyond history.",
        "Contrasting northern trade centers with southern agriculture while promising generous tax relief for oppressed rural families.",
      ],
      correctIndex: 2,
      explanation:
        
        "Geographical precision (Ephrathah, distinguishing Judean Bethlehem from Galilean Bethlehem) pairs with breathtaking mystery ('from ancient times,' yǝmê ʿōlām, cf. John 1:1–2; 8:58)—marking a Ruler both truly born in Judea and older than time.",
      kind: "hermeneutics",
      connectionRef: "Matt 2:5–6",
    },
  },

  // ─── Order 108: Micah 6–7: Walk Humbly & Sea of Mercy ───
  "adv-w6-mic-6-7-pardoning": {
    canonicalThread: {
      arcTitle: "Covenant Heart & Incomparable Mercy",
      nodes: [
        {
          ref: "Deut 10:12–13",
          stage: "Torah Summary",
          summary:
            "Moses summarizes God's entire request: fear the LORD, walk in His ways, love Him, and serve with all your heart.",
        },
        {
          ref: "Mic 6:1–8",
          stage: "Mountain Lawsuit",
          isCurrent: true,
          summary:
            "Skipping absurdly lavish sacrifices, God distills faithful life to three habits: *act justly, love mercy (ḥesed), walk humbly*.",
        },
        {
          ref: "Mic 7:18–20",
          stage: "Micah's Signature",
          summary:
            "Playing on his own name (*Mî-ḵāh* = 'Who is like Yah?'), Micah celebrates a God who **delights** to hurl sin into the deep sea.",
        },
        {
          ref: "Matt 23:23",
          stage: "Gospel Echo",
          summary:
            "Jesus spotlights the same heartbeat—justice, mercy, and faithfulness—as the weightiest center of God's law.",
        },
      ],
    },
    movements: [
      {
        label: "The Mountain Jury & Remembered Grace",
        fulfillmentTag: "Lawsuit (*rîb*) recalls Exodus redemption *before* asking for response",
        tone: "navy",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Absurd Sacrifices vs. the Three-Part Compass",
        fulfillmentTag: "*Mišpāṭ* + *ḥesed* + humble walk — echoed in Matt 23:23 & Jas 1:27",
        tone: "emerald",
        bookCode: "MIC",
        chapter: 6,
        startVerse: 6,
        endVerse: 8,
      },
      {
        label: "'Who Is a God Like You?' — Sin Cast Into the Deep Sea",
        fulfillmentTag: "Pun on *Mî-ḵāh* — covenant mercy sworn to Abraham & Jacob (Luke 1:72–73)",
        tone: "gold",
        bookCode: "MIC",
        chapter: 7,
        startVerse: 18,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Transaction-Escalation & Child Sacrifice in Canaan",
      cultureView:
        "When ancient Near Eastern societies panicked under crisis, religious logic escalated upward—bigger herds, vats of oil, even offering one's **firstborn child** (6:7, practiced by neighboring Moab and apostate Judah) to appease angry gods.",
      scriptureLabel: "Relationship Over Appeasement, Delight Over Grudge",
      scriptureSubversion:
        "Micah refuses escalated bribery completely: Yahweh doesn't want grotesque bargains—He wants **justice, loyal love, and humble friendship** (6:8). Best of all, He doesn't *grudgingly* forgive; He **delights** to show mercy (7:18).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many quote Micah 6:8 as an egalitarian, self-made checklist proving 'being a decent person replaces God's covenant, sacrifices, and forgiveness.'",
      options: [
        "It summarizes the prophet's preference for simple village charity over ornate temple music during uncertain economic times.",
        "It presents a universal civic ethic achievable through disciplined willpower independent of Israel's earlier deliverance stories.",
        "It echoes wisdom proverbs advising merchants to build trustworthy reputations inside bustling regional markets around Samaria.",
        "It pulls verse 8 from redemptive grace and forgiveness, forgetting humble walking flows out of God's rescue rather than replacing it.",
      ],
      correctIndex: 3,
      explanation:
        
        "Never read Micah 6:8 detached from Micah 6:4–5 ('I redeemed you from slavery') and 7:18–20 (sin forgiven by a God who delights in mercy). God's three-part call is the grateful response of already-redeemed people.",
      kind: "hermeneutics",
      connectionRef: "Mic 7:18–19",
    },
  },

  // ─── Order 109: Nahum 1 & Zephaniah 3: Singing Over Zion ───
  "adv-w6-nah-zep-singing": {
    canonicalThread: {
      arcTitle: "Slow to Anger, Mighty to Save & Sing",
      nodes: [
        {
          ref: "Exod 34:6–7",
          stage: "Balanced Creed",
          summary:
            "God reveals both wings of His character: abounding in steadfast love *and* refusing to leave the guilty unpunished.",
        },
        {
          ref: "Jonah 4:2",
          stage: "First Half Shown",
          summary:
            "A century before Nineveh fell, Jonah proves God gladly spares even brutal enemies when they turn in repentance.",
        },
        {
          ref: "Nah 1:1–8",
          stage: "Second Half Shown",
          isCurrent: true,
          summary:
            "After Nineveh slid back into horrific violence, Nahum applies the second half of Exod 34:7—justice against bullies, *stronghold* for victims (v. 7).",
        },
        {
          ref: "Zeph 3:14–20",
          stage: "Warrior Sings",
          summary:
            "Justice clears the rubble so Zion hears history's tenderest surprise: the *mighty Warrior* quiets His people in love and **rejoices over them with singing**.",
        },
        {
          ref: "Rev 18:2",
          stage: "Tyranny Ended",
          summary:
            "Every brutal empire echoing Nineveh collapses so the Bride may rejoice permanently inside the Lamb's song.",
        },
      ],
    },
    movements: [
      {
        label: "Exodus 34:6–7 Re-Quoted: Justice & Stronghold",
        fulfillmentTag: "Balances Jonah's mercy — Nineveh's 612 BC Tigris flood ends unrepentant terror",
        tone: "terracotta",
        bookCode: "NAM",
        chapter: 1,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Judgment Removed & the Warrior Who Sings",
        fulfillmentTag: "He will rejoice over you with singing — tenderest parental affection in the OT",
        tone: "gold",
        bookCode: "ZEP",
        chapter: 3,
        startVerse: 14,
        endVerse: 17,
      },
      {
        label: "Healing the Lame & Gathering the Scattered",
        fulfillmentTag: "Outcasts receive fame and praise — echoed in Luke 15 & Rev 21:3",
        tone: "emerald",
        bookCode: "ZEP",
        chapter: 3,
        startVerse: 18,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Brutality & Stoic Distant Deities",
      cultureView:
        "Neo-Assyrian reliefs reveled in impaling victims, flaying skins, and terrorizing small states—while ancient high gods were rarely pictured expressing tender musical joy over weak, scattered refugees.",
      scriptureLabel: "Victim-Defender Who Breaks Into Song",
      scriptureSubversion:
        "God's wrath in Nahum isn't irritable tantrum—it is **protective love refusing to ignore victims** (1:7). And once bullies are cleared, Zephaniah unveils a *gibbôr* (Mighty Warrior) who **dances and sings** over His rescued children.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some readers claim Nahum directly contradicts Jonah because Jonah proclaims God spares Nineveh while Nahum announces Nineveh's destruction.",
      options: [
        "Together they echo Exodus 34 because God forgives repentant enemies yet brings justice later when atrocity resumes.",
        "They preserve competing theological voices from rival prophetic schools disagreeing sharply over how to treat foreign empires.",
        "Jonah records a brief fictional parable encouraging mercy, whereas Nahum supplies the sober historical chronicle of Assyria.",
        "Nahum describes earlier border raids before Jonah preached, showing God spared Nineveh only after initial warning losses.",
      ],
      correctIndex: 0,
      explanation:
        
        "Canonical reading holds time and repentance in view: roughly 100–150 years separate Jonah's revival from Nahum's 612 BC verdict—proving mercy never grants tyrants a permanent license to crush the innocent.",
      kind: "hermeneutics",
      connectionRef: "Exod 34:6–7",
    },
  },

  // ─── Order 110: Habakkuk: From 'How Long?' to 'Yet I Will Rejoice' ───
  "adv-habakkuk-faith": {
    canonicalThread: {
      arcTitle: "The Righteous Shall Live by Faith",
      nodes: [
        {
          ref: "Hab 2:1–4",
          stage: "Watchtower Oracle",
          isCurrent: true,
          summary:
            "Amid baffling injustice and approaching Babylon, God contrasts proud self-reliance with steadfast trust (*ʾĕmûnāh*): *the righteous live by faith*.",
        },
        {
          ref: "Hab 3:16–19",
          stage: "Barren-Field Praise",
          summary:
            "Before a single fig buds back, Habakkuk pivots from trembling bones to exulting joy—feet steady like a deer on rocky heights.",
        },
        {
          ref: "Rom 1:17",
          stage: "Gospel Banner",
          summary:
            "Paul anchors Romans' entire thesis on Hab 2:4—righteousness received from first to last *by faith*.",
        },
        {
          ref: "Gal 3:11",
          stage: "Grace Over Law",
          summary:
            "Paul quotes Hab 2:4 to show justification rests on trusting God's promise rather than law-keeping credentials.",
        },
        {
          ref: "Heb 10:38",
          stage: "Enduring Perseverance",
          summary:
            "Hebrews echoes Hab 2:3–4 to steady exhausted believers awaiting the One who is coming and will not delay.",
        },
      ],
    },
    movements: [
      {
        label: "The Watchtower & 'Live by Faithfulness' (*ʾĔmûnāh*)",
        fulfillmentTag: "Golden pillar quoted in Rom 1:17, Gal 3:11 & Heb 10:38",
        tone: "navy",
        bookCode: "HAB",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Empty Fields, Trembling Bones & Unshakeable Joy",
        fulfillmentTag: "Authentic lament blooms into joy grounded in *God*, not harvests (Phil 4:11–13)",
        tone: "emerald",
        bookCode: "HAB",
        chapter: 3,
        startVerse: 16,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Silent Fatalism vs. Prosperity-Proof Religion",
      cultureView:
        "Ancient Near Eastern wisdom traditions either warned mortals never to question divine injustice, or treated booming fig trees, full olive presses, and fat flocks as the indispensable proof that one's god was pleased.",
      scriptureLabel: "Bold Lament & Joy Beyond Visible Harvest",
      scriptureSubversion:
        "Habakkuk takes brutal *'Why?'* questions straight onto the ramparts—and God honors the dialogue instead of striking him down. Even when **every agricultural staple fails** (3:17), covenant joy stands intact.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What rich nuance does Hebrew *ʾĕmûnāh* add to Habakkuk 2:4 ('the righteous will live by faith')—explaining why *Romans*, *Galatians*, *and* *Hebrews* all draw from it?",
      options: [
        "It signifies intellectual certainty about predictive timelines, empowering believers to decode historical crises with ease.",
        "It denotes steadfast, loyal reliance on God's promise, uniting trusting reception with enduring perseverance through darkness.",
        "It points primarily to careful observance of temple fasting customs whenever surrounding armies threaten Judah's security.",
        "It describes stoic emotional calm that minimizes sorrow and waits quietly without voicing honest questions to God.",
      ],
      correctIndex: 1,
      explanation:
        
        "Watch how Rom 1:17, Gal 3:11, and Heb 10:36–39 draw on Hab 2:4: Hebrew ʾĕmûnāh is not fragile wishful thinking, but rock-solid fidelity to the God whose appointed rescue will never lie (Hab 2:3).",
      kind: "hermeneutics",
      connectionRef: "Rom 1:17",
    },
  },

  // ─── Order 111: Jeremiah 1 & 18: Almond Branch & Potter ───
  "adv-w6-jer-1-18-potter": {
    canonicalThread: {
      arcTitle: "Watchful Word & Sovereign Potter",
      nodes: [
        {
          ref: "Exod 3:11–12",
          stage: "Reluctant Call",
          summary:
            "Like Moses protesting inadequacy, young Jeremiah receives God's definitive answer: *'I am with you.'*",
        },
        {
          ref: "Jer 1:4–19",
          stage: "Prophetic Commission",
          isCurrent: true,
          summary:
            "Called before birth, Jeremiah sees the spring almond branch (*šāqēḏ*)—hearing God pun *šōqēḏ*: *'I am **watching** over My word.'*",
        },
        {
          ref: "Jer 18:1–12",
          stage: "Potter's Wheel",
          summary:
            "Marred clay isn't scrapped—the Potter presses and reshapes, proving divine warnings invite repentance and merciful redirection.",
        },
        {
          ref: "Rom 9:20–21",
          stage: "Sovereignty Echo",
          summary:
            "Paul picks up Jeremiah's potter-and-clay metaphor to remind proud humans of the Creator's sovereign freedom and mercy.",
        },
      ],
    },
    movements: [
      {
        label: "Before the Womb & Presence Over Stage-Fright",
        fulfillmentTag: "4 uprooting verbs prepare soil for 2 rebuilding verbs (v. 10)",
        tone: "navy",
        bookCode: "JER",
        chapter: 1,
        startVerse: 4,
        endVerse: 10,
      },
      {
        label: "Almond Branch Pun, Boiling Pot & Iron Pillar",
        fulfillmentTag: "*Šāqēḏ* ↔ *šōqēḏ* — God stays awake watching every promise bloom",
        tone: "gold",
        bookCode: "JER",
        chapter: 1,
        startVerse: 11,
        endVerse: 19,
      },
      {
        label: "The Kick-Wheel Workshop & Reshaped Clay",
        fulfillmentTag: "Marred vessels reshaped, not trashed — mercy answers repentance (2 Pet 3:9)",
        tone: "emerald",
        bookCode: "JER",
        chapter: 18,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Conditional Warnings & Judah's Stubborn Reply",
        fulfillmentTag: "Divine sovereignty interacts genuinely with human response (*vv. 7–10*)",
        tone: "terracotta",
        bookCode: "JER",
        chapter: 18,
        startVerse: 7,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Fixed Fate & Mesopotamian Omen Determinism",
      cultureView:
        "In Babylonian divination systems, reading sheep livers or stars unlocked a supposedly *unchangeable decree* stamped by caprice—leaving terrified nations scrambling for magic counter-spells rather than moral change.",
      scriptureLabel: "Moral Sovereignty That Welcomes Repentance",
      scriptureSubversion:
        "On the Judean kick-wheel, **sovereignty doesn't equal blind fatalism**: Yahweh announces disaster *precisely so a nation might turn* and let the Potter reshape the clay toward mercy (18:7–8)—tragedy strikes only when Judah calls repentance *hopeless* (v. 12).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What crucial truth about biblical prophecy in Jeremiah 18:7–10 prevents us from turning every judgment oracle into robotic fatalism?",
      options: [
        "Prophets occasionally revised earlier announcements whenever changing diplomatic treaties opened calmer paths for Jerusalem.",
        "The clay metaphor stresses human autonomy alone, implying God simply observes national choices without steering history.",
        "Warnings carry an implied moral condition, so repentance draws God's mercy while corruption forfeits promised good.",
        "The potter image teaches that divine patience ends immediately after one generation neglects the annual covenant renewals.",
      ],
      correctIndex: 2,
      explanation:
        
        "The Potter's wheel in Jer 18:7–10 teaches dynamic covenant fidelity: God's moral character stays unchangeable, which means His response consistently adapts to whether people harden their hearts or repent (explaining Nineveh in Jonah 3).",
      kind: "hermeneutics",
      connectionRef: "Jer 18:7–8",
    },
  },

  // ─── Order 112: Jeremiah 7: The Dangerous Temple Sermon ───
  "adv-jer-7-temple": {
    canonicalThread: {
      arcTitle: "Empty Shrines & the Living Temple",
      nodes: [
        {
          ref: "1 Sam 4:10–11",
          stage: "Shiloh's Fall",
          summary:
            "Israel treats the ark as a battlefield lucky charm—losing both the battle and Shiloh's sanctuary to ash.",
        },
        {
          ref: "Jer 7:1–15",
          stage: "Gate Sermon",
          isCurrent: true,
          summary:
            "Challenging crowds chanting *'The temple of the LORD'* three times, Jeremiah points straight at Shiloh's ruins and exposes a *den of robbers*.",
        },
        {
          ref: "Mark 11:17",
          stage: "Cleansing Echo",
          summary:
            "630 years later Jesus quotes Jer 7:11 directly inside the temple—condemning worship treated as a safe cave for corrupt hearts.",
        },
        {
          ref: "John 2:19–21",
          stage: "True Temple",
          summary:
            "Stone shrines fade; Jesus raises up His own resurrected body—and indwelt believers (1 Cor 3:16)—as God's true dwelling place.",
        },
      ],
    },
    movements: [
      {
        label: "The Triple Mantra & Moral Conditions to Stay",
        fulfillmentTag: "Correct your ways — protect foreigner, orphan & widow (cf. Mic 6:8)",
        tone: "navy",
        bookCode: "JER",
        chapter: 7,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "'Den of Robbers' & the Ashy Ruins of Shiloh",
        fulfillmentTag: "Quoted verbatim by Jesus in Mark 11:17 — buildings never shield injustice",
        tone: "terracotta",
        bookCode: "JER",
        chapter: 7,
        startVerse: 8,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Talismanic 'Inviolable Zion' Dogma",
      cultureView:
        "Twisting Isaiah's rescue of Jerusalem in 701 BC into a blanket magical guarantee, Judean elites treated the stone temple like a **talisman**—assuming God could never let His own building burn no matter how violently they broke Torah.",
      scriptureLabel: "No Sacred Building Shields Unrepentance",
      scriptureSubversion:
        "God refuses to be held hostage by His own real estate. Calling the sanctuary a **robber's *hideout*** (where thieves stash stolen loot claiming *We are safe!*, v. 10), Jeremiah points 20 miles north to burned **Shiloh** as Exhibit A.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many assume Jesus' quote 'den of robbers' (from Jer 7:11) only criticized inflated currency-exchange fees charged in the temple courtyard.",
      options: [
        "The metaphor criticizes noisy courtyard crowds generally, urging worshippers to keep quiet reverence inside the outer gates.",
        "The saying protests high transport prices charged to distant pilgrims purchasing sacrificial doves during crowded Passover weeks.",
        "The phrase echoes wartime raids along rural highways without drawing any connection to hypocritical worship inside Jerusalem.",
        "In Jeremiah it names a hideout where unrepentant criminals flee, assuming ritual sanctuary grants automatic moral immunity.",
      ],
      correctIndex: 3,
      explanation:
        
        "Checking Jer 7:9–11 transforms how we read the Gospels: a robbers' den isn't a retail market—it's a hideout where thieves, liars, and idolaters flee after committing crimes, assuming the temple grants immunity ('We are delivered').",
      kind: "hermeneutics",
      connectionRef: "Mark 11:17",
    },
  },

  // ─── Order 113: Jeremiah 23 & 33: 'The LORD Our Righteousness' ───
  "adv-w6-jer-23-33-branch": {
    canonicalThread: {
      arcTitle: "Shepherds, Righteous Branch & Shared Name",
      nodes: [
        {
          ref: "2 Sam 7:16",
          stage: "Unbroken Line",
          summary:
            "God guarantees David's throne will never end permanently, despite centuries of failing monarchs.",
        },
        {
          ref: "Jer 23:1–8",
          stage: "Royal Inversion",
          isCurrent: true,
          summary:
            "Over against spineless puppet-king *Zedekiah* ('YHWH is my righteousness'), God promises a true **Righteous Branch**: *YHWH Our Righteousness*.",
        },
        {
          ref: "Jer 33:14–18",
          stage: "Shared Identity",
          summary:
            "Astonishing leap: not only the *King* wears the name—the **redeemed city/people** share His title *THE LORD OUR RIGHTEOUSNESS*.",
        },
        {
          ref: "John 10:11",
          stage: "Good Shepherd",
          summary:
            "Fulfilling Jer 23:3–4's promise to personally gather scattered sheep, Jesus arrives as the faithful Good Shepherd.",
        },
        {
          ref: "1 Cor 1:30",
          stage: "Imputed Gift",
          summary:
            "Paul crowns Jeremiah's title directly onto Christ: *'Jesus Christ… has become for us wisdom from God—that is, **our righteousness**.'*",
        },
      ],
    },
    movements: [
      {
        label: "Woe to Scattering Shepherds & New-Exodus Promise",
        fulfillmentTag: "God personally gathers the flock — fulfilled in John 10:11 & 1 Pet 5:4",
        tone: "terracotta",
        bookCode: "JER",
        chapter: 23,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "The Righteous Branch & Zedekiah Irony",
        fulfillmentTag: "*YHWH-Ṣiḏqēnû* — applied straight to Jesus in 1 Cor 1:30 & 2 Cor 5:21",
        tone: "gold",
        bookCode: "JER",
        chapter: 23,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Redeemed City Wearing the King's Righteous Name",
        fulfillmentTag: "Eternal King & Priest unite — previewing Christ's church (Heb 7:24–25)",
        tone: "emerald",
        bookCode: "JER",
        chapter: 33,
        startVerse: 14,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Shepherd Titles & Puppet-King Propaganda",
      cultureView:
        "Mesopotamian kings proudly wore the title **'Shepherd of the People'**—and Babylon even renamed Judah's puppet monarch *Zedekiah* ('YHWH is my righteousness'), while royal spin masked collapse and scattered flocks.",
      scriptureLabel: "Imputed Righteousness Shared With the City",
      scriptureSubversion:
        "Jeremiah turns Zedekiah's hollow name inside out: the coming **Branch** doesn't borrow righteousness—He **becomes *our* righteousness** (23:6), and then **clothes Jerusalem itself in His exact righteous name** (33:16).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What breathtaking theological shift occurs when we read Jeremiah 23:6 side-by-side with Jeremiah 33:16?",
      options: [
        "First the coming King bears The Lord Our Righteousness, then redeemed Jerusalem shares that exact name through union.",
        "Jeremiah transfers the royal promise away from a single future monarch onto a democratic council governing restored Judea.",
        "The second occurrence simply repeats a familiar poetic city nickname without echoing the messianic title earlier.",
        "The title shift signals that Jerusalem's rebuilt walls will protect righteous citizens completely from future temptation.",
      ],
      correctIndex: 0,
      explanation:
        
        "Watch how Scripture traces union with the Messiah: first He bears the flawless covenant title (Jer 23:6), and by grace His redeemed Bride/City takes on His righteous name (Jer 33:16; cf. 2 Cor 5:21; 1 Cor 1:30).",
      kind: "hermeneutics",
      connectionRef: "1 Cor 1:30",
    },
  },

  // ─── Order 114: The Promised New Covenant (Jeremiah 31) ───
  "adv-jeremiah-31": {
    canonicalThread: {
      arcTitle: "From Stone Tablets to Transformed Hearts",
      nodes: [
        {
          ref: "Exod 24:7–8",
          stage: "Sinai Blood",
          summary:
            "Israel pledges obedience beside external stone tablets and sprinkled covenant blood—yet soon breaks the covenant.",
        },
        {
          ref: "Jer 31:27–37",
          stage: "New Covenant",
          isCurrent: true,
          summary:
            "The *only* OT occurrence of 'New Covenant'—written on human hearts, sealing permanent forgiveness, guaranteed by sun, moon, and stars.",
        },
        {
          ref: "Ezk 36:26–27",
          stage: "Heart Transplant",
          summary:
            "Contemporary Ezekiel parallels Jeremiah: God removes the heart of stone and puts His own Spirit inside His people.",
        },
        {
          ref: "Luke 22:20",
          stage: "Upper Room Cup",
          summary:
            "Holding the Passover cup, Jesus directly triggers Jer 31:31: *'This cup is the **new covenant in My blood**, poured out for you.'*",
        },
        {
          ref: "Heb 8:8–13",
          stage: "Longest OT Quote",
          summary:
            "Hebrews cites Jeremiah 31:31–34—the longest OT quotation in the entire New Testament—to prove Christ mediates the superior covenant.",
        },
      ],
    },
    movements: [
      {
        label: "Rebuilding Planted Soil & Personal Moral Responsibility",
        fulfillmentTag: "Same God who tore down now *watches* to build and plant (echoing Jer 1:10, 12)",
        tone: "emerald",
        bookCode: "JER",
        chapter: 31,
        startVerse: 27,
        endVerse: 30,
      },
      {
        label: "The New Covenant: Heart-Law & Forgiven Debt",
        fulfillmentTag: "Inaugurated at the Last Supper (Luke 22:20); quoted in full in Heb 8:8–12",
        tone: "gold",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
      },
      {
        label: "Cosmic Guarantee: Fixed Order of Sun, Moon & Stars",
        fulfillmentTag: "Irrevocable faithfulness anchored to creation's architecture (Rom 11:29)",
        tone: "navy",
        bookCode: "JER",
        chapter: 31,
        startVerse: 35,
        endVerse: 37,
      },
    ],
    cultureContrast: {
      cultureLabel: "Suzerain-Vassal Treaties on Clay & Stone",
      cultureView:
        "In the ANE, treaties like Hittite and Assyrian vassal compacts were carved onto stone or clay and deposited in shrines—regulating outward compliance through threat of curses, powerless to change a rebel's desires.",
      scriptureLabel: "Internalized Law & Deliberate Forgiveness",
      scriptureSubversion:
        "God doesn't blame Sinai's law—He diagnoses **human stone hearts** (31:32). So the New Covenant upgrades the *medium* from cold stone to living hearts, sealing intimacy with total amnesty: *'I will remember their sins no more.'*",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader treats Jeremiah 31:32 ('not like the covenant I made with their fathers') as proof that God's moral character changed—moving from a harsh legalistic deity to a gentle God.",
      options: [
        "The new covenant softens God's ethical standards gradually, trading demanding commandments for gentler personal encouragement.",
        "The verse contrasts Israel's strict ancient priesthood against a simpler future era requiring no written teaching at all.",
        "The same God gave His law in both, shifting location and power from external stone to Spirit-renewed hearts and pardon.",
        "Jeremiah speaks purely of diplomatic peace between northern and southern tribes rather than internal moral transformation.",
      ],
      correctIndex: 2,
      explanation:
        
        "Notice the possessive pronoun in Jer 31:33: 'I will put My law in their minds.' God's goodness didn't change; grace solved the real flaw—not bad law, but uncircumcised human hearts (v. 34; cf. Heb 8:8).",
      kind: "hermeneutics",
      connectionRef: "Heb 8:8–12",
    },
  },
};
