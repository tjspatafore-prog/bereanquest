import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 3b: Leviticus–Deuteronomy
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew & Greek unpacking,
 * inline companion BSB Scriptures, ANE & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_3B: Record<string, ScholarDeepUpgrade> = {
  "sch-w6-lev-16-azazel": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step back across the full two-goat choreography of Yom Kippur—standing at the exact literary heart of the Torah—to see how sanctuary cleansing and wilderness banishment form one indivisible portrait of atonement.",
    discoveryHook:
      "Place the five books of Moses on a table and measure their literary center: right at the bullseye sits Leviticus 16, the Day of Atonement. After Exodus builds the Tabernacle and Leviticus 1–15 names every fracture that keeps mortals outside its veil, God answers one urgent question: how can a holy King keep living among flawed people without consuming them or abandoning them? His reply is a single liturgical drama played out by two identical goats drawn by lot—one whose blood enters the Most Holy Place to scrub the house clean from within, and one marked la-ʿăzāʾzēl that walks alive out of camp carrying every confessed sin into a severed wasteland.",
    wordUnpacking: [
      {
        heading: "Kippēr & Kappōreṯ: Scrubbing the House From the Inside",
        originalScript: "כִּפֶּר · כַּפֹּרֶת",
        dir: "rtl",
        translit: "kippēr / kappōreṯ",
        strongs: "H3722",
        lens: "grammar",
        body: "English often softens kippēr to 'cover over,' picturing sin swept beneath a rug. In Leviticus 16's Piel stem, however, the verb takes the Holy of Holies, tent, and altar as its direct object (vv. 16, 18, 20)—meaning 'purge, decontaminate, wipe clean' (cf. Akkadian kuppuru, wiping a temple cella). Beneath the cherubim sits the gold lid kappōreṯ (H3727, 'mercy seat'), sharing that exact root where heaven meets earth.",
      },
      {
        heading: "ʿĂzāʾzēl: Honest Weighing of Three Ancient Readings",
        originalScript: "לַעֲזָאזֵל",
        dir: "rtl",
        translit: "la-ʿăzāʾzēl",
        strongs: "H5799",
        lens: "grammar",
        body: "Occurring only four times in Scripture—all in Leviticus 16—ʿăzāʾzēl invites three serious readings. First, the Septuagint (apopompaios) and Vulgate (caper emissarius) read ʿēz ('goat') plus ʾāzal ('go away'), yielding 'scapegoat.' Second, Arabic ʿazāz ('rough, barren ground') supports 'remote precipice.' Third, parallel syntax with la-YHWH ('for the LORD') leads many Hebraists—and Qumran 4Q180–181—to envision a wilderness adversary receiving evil back. Under every view, guilt is evicted far from God's people.",
      },
      {
        heading: "Sāmak + Threefold Confession: Total Transfer of Guilt",
        originalScript: "וְסָמַךְ אַהֲרֹן אֶת־שְׁתֵּי יָדָיו",
        dir: "rtl",
        translit: "wǝsāmaḵ šǝtê yāḏāyw",
        strongs: "H5564",
        lens: "structure",
        body: "Ordinary daily sacrifices used one hand resting on the animal's head; here in verse 21 Aaron presses both hands (šǝtê yāḏāyw) down hard—leaning his full priestly weight onto the live goat. Over it he confesses Israel's entire triad of moral ruin: ʿăwōnōṯ ('iniquities / bentness,' H5771), pǝšāʿîm ('rebellions / defiant breaches,' H6588), and ḥaṭṭōʾṯ ('sins / missed marks,' H2403). Nothing is excused, minimized, or hidden in a corner; every layer of human failure is named aloud in daylight and laid squarely onto a substitute.",
      },
      {
        heading: "ʾEreṣ Gǝzērāh: Sin Severed Beyond Return",
        originalScript: "אֶרֶץ גְּזֵרָה",
        dir: "rtl",
        translit: "ʾereṣ gǝzērāh",
        strongs: "H1509",
        lens: "canonical-echo",
        body: "The final destination of the live goat uses a Hebrew hapax legomenon—gǝzērāh (H1509), appearing solely in Leviticus 16:22—from the root gāzar ('to cut off, sever'). It is literally a 'cut-off land,' detached from roads, pastures, and Israel's camp. Grammatically, it names an uninhabited wilderness box canyon; canonically, it launches Scripture's boldest promise of permanent removal: sin cast into the depths of the sea (Mic 7:19), removed as far as east stands from west (Ps 103:12), and borne away by the Lamb of God outside Jerusalem's gate (John 1:29; Heb 13:11–13).",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 16:29–31",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 29,
        endVerse: 31,
        role: "Covenant Posture",
        insight:
          "Israel received atonement not by frantic self-improvement but on a 'Sabbath of solemn rest'—ceasing work and humbling their souls while the high priest entered the veil alone on their behalf.",
      },
      {
        ref: "Psalm 103:10–12",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 10,
        endVerse: 12,
        role: "Exile of Guilt",
        insight:
          "David translates the scapegoat's long trek into poetry: God removes transgression as far as the east is from the west—two horizons that never meet.",
      },
      {
        ref: "Isaiah 53:4–6",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 4,
        endVerse: 6,
        role: "Suffering Substitute",
        insight:
          "Just as Aaron placed Israel's iniquities, rebellions, and sins upon the goat, Isaiah declares the LORD laid the iniquity of us all upon His Servant.",
      },
      {
        ref: "Hebrews 13:11–13",
        bookCode: "HEB",
        chapter: 13,
        startVerse: 11,
        endVerse: 13,
        role: "Outside the Gate",
        insight:
          "Connects Yom Kippur's sin-offering burned outside the camp directly to Jesus suffering outside Jerusalem's gate to sanctify His people with His own blood.",
      },
    ],
    ancientWorldDepth: {
      headline: "Purging the House Where Heaven Touches Earth",
      body: "Ancient Near Eastern temples—from Babylon's New Year Akitu festival (where priests wiped the sanctuary walls with a slaughtered ram's carcass before casting it into the river) to Hittite scapegoat rites sending adorned animals toward enemy borders—shared a vivid conviction that human pollution clings to sacred space. Yet Leviticus 16 quietly subverts pagan fear at every turn: no magic incantation bribes a volatile demon, no priest fights for personal safety, and YHWH Himself institutes the entire cleansing rhythm so sinners may remain welcomed inside His neighborhood. The goat sent away never appeases an evil rival deity; it simply dramatizes God's sovereign verdict that forgiven guilt has no remaining address inside the camp.",
    },
    faithSignificance: {
      headline: "One Savior Completes What Two Goats Could Only Split Apart",
      gospelConnection:
        "No single animal could both die and walk away alive, so Yom Kippur divided the gospel into two acts. Jesus unites both halves in one body: as the slain goat He enters the true heavenly sanctuary once for all with His own blood (Heb 9:11–14), and as the living bearer of sin He steps outside the gate to carry every confessed iniquity, rebellion, and sin into a cut-off land where God remembers it no more.",
      whyItMatters:
        "Shame loves to argue that God merely postpones the verdict—tolerating us while keeping an archived ledger behind the curtain. Leviticus 16 demolishes that lie by placing both purification and permanent exile at the exact center of the Law.",
      livingApplication:
        "Practice honest, two-handed confession today. Instead of hiding vague 'mistakes' behind defensive language, name the real fracture clearly—iniquity, rebellion, or missed mark—and deliberately picture Christ carrying it far outside the camp, refusing to hike back out tomorrow to retrieve what He already severed.",
    },
    godCharacterRecap: {
      headline: "At Torah's Exact Center Stands a God Who Cleanses and Evicts Guilt Forever",
      attributes: ["Sanctuary-Purger", "Guilt-Remover", "Mercy-Seat-Dweller", "Substitute-Provider"],
      summary:
        "Far from trapping sinners behind endless rules, Leviticus 16 reveals a holy God who scrubs His own house clean and sends confessed guilt to a severed land so His family can stay home.",
    },
    quiz: [
      {
        prompt:
          "How does the Piel stem of kippēr (H3722) in Leviticus 16 reshape the common English impression that atonement merely 'covers over' sin?",
        options: [
          "It proves the Tabernacle required yearly structural repairs with timber",
          "It shows atonement actively purges and wipes clean sacred space from accumulated defilement, matching cognate Akkadian kuppuru",
          "It restricts forgiveness strictly to priestly ancestors rather than the nation",
          "It signals that Israel had to negotiate its own price with rival desert spirits",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Lev 16:16",
        explanation:
          "Because Leviticus 16 applies Piel kippēr directly to the Holy of Holies and altar, it emphasizes thorough decontamination and purging—not hiding dirt out of sight.",
      },
      {
        prompt:
          "Which statement most honestly represents the scholarly evidence regarding the rare Hebrew word ʿăzāʾzēl (H5799)?",
        options: [
          "All ancient translations agree unanimously that it refers to a Babylonian river god",
          "It appears more than fifty times in Genesis through Kings describing standard lamb sacrifices",
          "Three serious readings exist—emissary goat, barren precipice, or symbolic wilderness figure—and every reading centers on banishing confessed sin completely away from the camp",
          "It was accidentally inserted by medieval scribes after the Dead Sea Scrolls were copied",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Lev 16:8, 10, 22",
        explanation:
          "Occurring only four times in Leviticus 16, ʿăzāʾzēl sparked varied ancient renderings (LXX, Vulgate, Qumran), yet the ritual's clear covenant message remains unchanged: sin is exiled permanently.",
      },
      {
        prompt:
          "Why did Yom Kippur require two goats instead of one to portray the full reality accomplished by Christ in Hebrews 9 and 13?",
        options: [
          "No single sacrificial animal could both shed its blood behind the veil and carry sin alive outside the camp into a severed land",
          "One goat belonged exclusively to Judah while the second belonged to the Gentiles",
          "Israel lacked enough wood to burn more than one animal on the bronze altar",
          "Moses intended the second goat as a spare in case the first escaped the courtyard",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Heb 13:11–13",
        explanation:
          "Two goats divide one complete atonement: sanctuary cleansing by blood inside and permanent removal of confessed guilt outside—both fulfilled together in Jesus' cross and resurrection.",
      },
    ],
    reflectionPrompt:
      "Which confessed regret do you keep walking back into the wilderness to drag back inside your memory—and what would it look like to leave it in Christ's ʾereṣ gǝzērāh today?",
  },

  "sch-lev-17-kaphar": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over a single sentence—Leviticus 17:11—because three beats of nepeš and one astonishing declaration of divine grace supply the theological engine behind every altar in Israel and Hebrews 9:22.",
    discoveryHook:
      "Read most summaries of Leviticus and you might imagine ancient sacrifice worked like a cosmic vending machine: slide a nervous animal across the altar, twist a reluctant deity's arm, and hope the anger cools down. Leviticus 17:11 detonates that caricature in one breathless Hebrew sentence. Three separate times the verse strikes the noun nepeš—'life, breathing self'—and right at its hinge God steps forward in the first person: 'And I Myself have given it to you upon the altar.' Blood atonement was never humanity's bribe to God; it has always been God's costly gift of life to rescue lives.",
    wordUnpacking: [
      {
        heading: "Triple Nepeš: Not a Disembodied Ghost, But Vital Life",
        originalScript: "נֶפֶשׁ",
        dir: "rtl",
        translit: "nepeš (×3)",
        strongs: "H5315",
        lens: "grammar",
        body: "Cognate with Akkadian napištu ('throat, breath, living soul'), nepeš denotes the animated, breathing self—the whole living creature rather than a detachable spirit trapped inside clay. Moses pounds the word three times inside verse 11: the nepeš of the flesh is in the blood; it is given to make atonement for your nepeš; for blood makes atonement by means of the nepeš. That triple cadence locks together sanctity and substitution: every creature's life belongs strictly to the Creator who breathed it.",
      },
      {
        heading: "Dām: Visible Sign of Life, Never Magic Liquid",
        originalScript: "בַּדָּם",
        dir: "rtl",
        translit: "bad-dām",
        strongs: "H1818",
        lens: "grammar",
        body: "Israelite law strictly prohibited eating blood (vv. 10, 12, 14) not because blood carried superstitious hexes, nor because meat lacked flavor, but for the exact opposite reason: blood is too sacred to consume casually as fuel. When a living body bleeds out, spectators visibly witness life departing. Reserving blood exclusively for God's altar taught generations of families that sin drains real life and forgiveness always carries a real cost—never cheap erasure.",
      },
      {
        heading: "ʾĂnî Nǝṯattîw: Grace Occupies the Exact Pivot",
        originalScript: "וַאֲנִי נְתַתִּיו לָכֶם",
        dir: "rtl",
        translit: "wa-ʾănî nǝṯattîw lāḵem",
        strongs: "H5414",
        lens: "structure",
        body: "Hebrew omits subject pronouns unless it wants to raise its voice. By writing explicit wa-ʾănî ('and I Myself!') before the perfect verb nǝṯattîw ('I have given it,' H5414), God claims sole authorship of the entire atonement system. Sitting right at the structural pivot of verse 11's mini-chiasm, that pronoun destroys any pagan distortion of sacrifice. Humans do not invent blood rituals to soften a furious monarch; God bends low to supply the very ransom His holiness requires.",
      },
      {
        heading: "Bannāpeš: The Beth of Price and the Gospel's Ransom",
        originalScript: "בַּנָּפֶשׁ יְכַפֵּר",
        dir: "rtl",
        translit: "ban-nāpeš yǝḵappēr",
        strongs: "H3722",
        lens: "canonical-echo",
        body: "Grammarians note the preposition bǝ- in bannāpeš functions as a classic beth pretii (beth of price or exchange): 'it is the blood that makes atonement by means of the life.' Paired with Piel yǝḵappēr ('ransoms/purges,' H3722), the sentence explains why Torah never treats guilt with a shrug—life answers for life. Centuries later, Jesus lifts that exact principle straight into His mission statement ('to give His life [psychē] as a ransom [lytron] for many,' Mark 10:45), and Hebrews 9:22 distills Leviticus 17:11 into one unforgettable axiom.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 9:4–6",
        bookCode: "GEN",
        chapter: 9,
        startVerse: 4,
        endVerse: 6,
        role: "Creation Root",
        insight:
          "Long before Sinai, God barred eating blood right after the Flood because lifeblood belongs to the Creator and protects the image of God in humanity.",
      },
      {
        ref: "Exodus 30:11–16",
        bookCode: "EXO",
        chapter: 30,
        startVerse: 11,
        endVerse: 16,
        role: "Ransom Logic",
        insight:
          "Connects the verb kippēr directly to paying a kōper ('ransom') for one's nepeš—confirming that atonement carries real substitutionary weight.",
      },
      {
        ref: "Matthew 26:26–28",
        bookCode: "MAT",
        chapter: 26,
        startVerse: 26,
        endVerse: 28,
        role: "Last Supper Fulfilment",
        insight:
          "At Passover, Jesus hands over the cup declaring His own blood 'poured out for many for the forgiveness of sins'—God once again providing the life-gift Himself.",
      },
      {
        ref: "Hebrews 9:18–22",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 18,
        endVerse: 22,
        role: "NT Distillation",
        insight:
          "Summarizes Leviticus 17:11 cleanly: under the Law nearly everything is cleansed with blood, and without the shedding of blood there is no release from guilt.",
      },
    ],
    ancientWorldDepth: {
      headline: "Why Israel's Altar Refused to Copy Pagan Blood Rites",
      body: "Across ancient Mesopotamia, Canaan, and Egypt, blood carried wildly different associations—sometimes ingested in magical divination, sometimes poured into pits to feed hungry underworld ghosts, and commonly treated as dinner served to appease needy deities who might otherwise starve or lash out. Leviticus 17 draws a razor-sharp boundary around Israel's camp: God never drinks blood, never needs food (Ps 50:12–13), and strictly forbids pouring sacrifices to field 'goat-demons' (śǝʿîrîm, v. 7). Every ounce of blood goes exclusively to God's altar as a moral sign of life graciously substituted for life.",
    },
    faithSignificance: {
      headline: "The Same Mercy That Gave the Altar Gave the Only-Begotten Son",
      gospelConnection:
        "Too many believers silently pit a harsh Old Testament Father against a gentle New Testament Son. Leviticus 17:11 heals that split forever: the exact voice saying 'I Myself have given it to you upon the altar' is the voice of John 3:16 saying 'God so loved the world that He gave His one and only Son.' Calvary does not persuade God to start loving us; Calvary is how God's prior love gives His own priceless nepeš to buy back ours.",
      whyItMatters:
        "Cheap grace pretends sin never really hurts anyone; grim legalism pretends we must bleed to satisfy God. Leviticus 17:11 exposes both counterfeits at once—sin costs real life, and God Himself steps forward to pay it.",
      livingApplication:
        "Pause before treating forgiveness lightly or carrying anxious self-punishment today. Thank the Father out loud that you did not have to invent a rescue plan or earn a seat at the altar—He Himself provided the life that keeps you alive.",
    },
    godCharacterRecap: {
      headline: "Even Beside the Altar, Mercy Always Strikes the First Note",
      attributes: ["Life-Revering", "Grace-Initiating", "Ransom-Giving", "Covenant-Honest"],
      summary:
        "Leviticus 17:11 turns sacrifice inside out: blood belongs to life alone, and God Himself supplies the substitute nepeš so fragile sinners may stand cleansed and unafraid.",
    },
    quiz: [
      {
        prompt:
          "How does the explicit Hebrew pronoun wa-ʾănî ('and I Myself!') in Leviticus 17:11 overturn pagan misunderstandings of sacrifice?",
        options: [
          "It teaches that Israelite priests had to invent fresh rituals every generation",
          "It proves animal blood held independent magical force apart from God's word",
          "It declares that atonement originates in God's gracious gift—He supplies the ransom rather than humans bribing a reluctant deity",
          "It restricts altar forgiveness exclusively to wealthy landowners bringing bulls",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Lev 17:11",
        explanation:
          "Fronting the pronoun emphasises divine initiative: God Himself gives the life-blood on the altar, harmonising Leviticus directly with John 3:16.",
      },
      {
        prompt:
          "Why does Hebrew grammar identify the phrase bannāpeš ('by the life') in Leviticus 17:11c as a classic beth pretii?",
        options: [
          "Because the preposition marks price or exchange—atonement takes place by means of a life given in place of another life",
          "Because the blood had to be sprinkled strictly at noon beside the eastern gate",
          "Because nepeš always means a ghostly shadow leaving the body after burial",
          "Because only bronze basins could legally hold sacrificial water",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Mark 10:45",
        explanation:
          "A beth of price marks the costly medium of exchange, illuminating why Jesus describes His death as giving His life (psychē) as a ransom for many.",
      },
      {
        prompt:
          "Which early covenant text outside Leviticus already grounds the ban on eating blood in the sacredness of life belonging to the Creator?",
        options: [
          "Numbers 13:23",
          "Deuteronomy 25:4",
          "Joshua 6:4",
          "Genesis 9:4–6",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Gen 9:4–6",
        explanation:
          "Right after the Flood, God forbade eating flesh with its lifeblood still in it—anchoring blood sanctity in creation long before Sinai's altar existed.",
      },
    ],
    reflectionPrompt:
      "Where are you still quietly acting as if God needs your penance to soften His heart—instead of resting in the life-gift He Himself placed on the altar?",
  },

  "sch-w7-lev-23-spring": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Israel's four spring appointments together—Passover, Unleavened Bread, Firstfruits, and Weeks—as a choreographed redemptive calendar converging on the Gospels and Acts 2.",
    discoveryHook:
      "Modern readers often skim Leviticus 23 as an antique holiday brochure, yet the Hebrew text names these dates mōʿăḏîm ('appointed appointments') and miqrāʾê qōḏeš ('sacred assemblies' or dress rehearsals). Step back and trace the four spring dates in sequence: Passover on Nisan 14, Unleavened Bread on Nisan 15, Firstfruits waved 'on the day after the Sabbath,' and Weeks (Pentecost) fifty days later. Centuries before Bethlehem, God wrote His gospel weekend and the birth of the Church straight into Israel's farming calendar—and tucked an astonishing law for the poor right inside the final harvest verse.",
    wordUnpacking: [
      {
        heading: "Mōʿăḏîm & Miqrāʾê Qōḏeš: God's Rehearsed Appointment Book",
        originalScript: "מוֹעֲדֵי יְהוָה · מִקְרָאֵי קֹדֶשׁ",
        dir: "rtl",
        translit: "mōʿăḏê YHWH / miqrāʾê qōḏeš",
        strongs: "H4150",
        lens: "grammar",
        body: "Moses opens chapter 23 with the exact noun mōʿăḏîm (H4150) introduced on Day 4 of creation (Gen 1:14), where sun and moon were hung specifically to mark sacred 'appointed times.' Alongside it stands miqrāʾ (H4744), from qārāʾ ('to call, proclaim, read aloud')—a called gathering where Israel repeatedly rehearsed its salvation story in community rhythm rather than treating memory as optional nostalgia.",
      },
      {
        heading: "Nûp̄ & Mimmoḥŏraṯ Haš-Šabbāṯ: Waving the First Barley Sheaf",
        originalScript: "וְהֵנִיף אֶת־הָעֹמֶר",
        dir: "rtl",
        translit: "wǝhēnîp̄ ʾeṯ-hā-ʿōmer",
        strongs: "H5130",
        lens: "structure",
        body: "Verse 11 commands the priest to 'wave' (Hiphil of nûp̄, H5130) the earliest barley sheaf upward before the LORD 'on the day after the Sabbath.' Ancient Jewish interpreters honestly differed on which Sabbath that meant: Pharisees read Nisan 16 (the day after Passover's festival Sabbath), while Sadducees and Qumran's calendar read Sunday—literally the first day of the week falling inside Unleavened Bread. Either way, early Christians marveled that Christ rose on Sunday morning inside that exact festival season, prompting Paul to crown Him 'the firstfruits (aparchē) of those who have fallen asleep' (1 Cor 15:20).",
      },
      {
        heading: "Ḥāmēṣ at Shavuot: Two Surprising Leavened Loaves",
        originalScript: "חָמֵץ תֵּאָפֶינָה",
        dir: "rtl",
        translit: "ḥāmēṣ tēʾāp̄enāh",
        strongs: "H2557",
        lens: "canonical-echo",
        body: "Every careful student catches a jolt in verse 17. Seven weeks earlier, Passover scrubbed every crumb of leaven (ḥāmēṣ, H2557) out of every Israelite home (Exod 12:15; 1 Cor 5:7–8). Yet at the feast of Weeks (Pentecost), God explicitly orders two fresh wheat loaves baked WITH leaven waved before His face. While the primary context celebrates mature, ordinary bread harvest, canonical readers have long treasured the gentle echo: at Acts 2, the Spirit harvests imperfect people—two distinct loaves, Jew and Gentile—still needing grace, yet accepted as one offering before God.",
      },
      {
        heading: "Harvest Corners: Worship Always Feeds the Vulnerable",
        originalScript: "לֹא־תְכַלֶּה פְּאַת שָׂדְךָ",
        dir: "rtl",
        translit: "lōʾ-ṯǝḵalleh pǝʾaṯ śāḏǝḵā",
        strongs: "H7114",
        lens: "structure",
        body: "Right as the joyous Pentecost liturgy peaks, verse 22 interrupts the calendar with a quiet ethical command: do not harvest right to the corners of your field or gather fallen gleanings (qāṣîr, 'harvest,' H7114)—leave them for the poor and the foreigner. Biblical liturgy never floats above lunch tables; gratitude to God for abundant grain always opens the fence toward neighbors who own no land.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 1:14–16",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 14,
        endVerse: 16,
        role: "Cosmic Calendar",
        insight:
          "Uses the exact word mōʿăḏîm ('appointed times')—linking sun and moon in creation directly to Israel's redemptive festivals.",
      },
      {
        ref: "1 Corinthians 5:6–8",
        bookCode: "1CO",
        chapter: 5,
        startVerse: 6,
        endVerse: 8,
        role: "Passover & Unleavened",
        insight:
          "Paul explicitly identifies Christ as our Passover Lamb already sacrificed, calling believers to live the unleavened feast of sincerity and truth.",
      },
      {
        ref: "1 Corinthians 15:20–23",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 20,
        endVerse: 23,
        role: "Firstfruits Fulfilled",
        insight:
          "The risen Christ is the waved barley sheaf guaranteeing the full harvest of resurrection life to follow for all who belong to Him.",
      },
      {
        ref: "Acts 2:1–4",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
        role: "Pentecost Harvest",
        insight:
          "Fifty days after Passover, on the very morning Israel celebrated wheat firstfruits (Shavuot), the Spirit pours out launching the global harvest of the Church.",
      },
    ],
    ancientWorldDepth: {
      headline: "Transforming Farm Cycles Into Redemption History",
      body: "Canaanite agricultural calendars revolved around fertility myths—anxious rituals begging Baal to wake up each spring so barley and rain would return. Leviticus 23 harvests the exact same Mediterranean crop cycle (barley in March/April, wheat in May/June) and re-wires every syllable around historical rescue and covenant trust. Israel did not wave barley to wake a sleeping sky-god; Israel waved barley because the living God had already pulled them out of Egypt and already owned the field.",
    },
    faithSignificance: {
      headline: "Time Itself Moves to the Beat of the Lamb and the Spirit",
      gospelConnection:
        "Across four consecutive spring appointments, Leviticus 23 traces the entire opening act of the gospel: death of the Lamb (Passover), burial without decay (Unleavened Bread), Sunday guarantee of resurrection (Firstfruits), and the Spirit-filled birth of a multi-ethnic harvest (Pentecost). Recognizing the difference between ancient festival timing and apostolic fulfillment deepens awe without resorting to forced guesswork.",
      whyItMatters:
        "When life feels scattered across deadlines and alarms, Leviticus 23 reminds us that time is not an empty conveyor belt. It belongs to a Sovereign Artist who sets appointments—and keeps every single one right on cue.",
      livingApplication:
        "Adopt the rhythm of verse 22 next time you celebrate a win, paycheck, or milestone: deliberately leave a 'corner of the harvest' unkept for yourself so someone overlooked—a struggling coworker, immigrant neighbor, or widow—tastes God's abundance through your hands.",
    },
    godCharacterRecap: {
      headline: "The Author of Time Wrote Redemption Into Every Spring Harvest",
      attributes: ["Calendar-Author", "Resurrection-Firstfruits", "Harvest-Gatherer", "Poor-Rememberer"],
      summary:
        "By transforming agricultural seasons into covenant rehearsals, God teaches His people to expect rescue on schedule and to celebrate abundance by opening their fields to the vulnerable.",
    },
    quiz: [
      {
        prompt:
          "Which earlier Genesis passage shares the exact Hebrew term mōʿăḏîm (H4150, 'appointed times') that frames Israel's festival calendar in Leviticus 23?",
        options: [
          "Genesis 11:4 (Tower of Babel)",
          "Genesis 6:14 (Noah's pitch)",
          "Genesis 19:24 (Sodom's judgment)",
          "Genesis 1:14 (sun and moon created to mark sacred seasons)",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Gen 1:14",
        explanation:
          "From Day 4 of creation onward, the heavenly lights exist to keep God's redemptive appointments—linking cosmos and covenant directly.",
      },
      {
        prompt:
          "What makes the bread offering of Shavuot/Pentecost (Lev 23:17) stand out sharply beside Passover's Unleavened Bread?",
        options: [
          "It required barley flour mixed with olive branches and salt alone",
          "It explicitly instructed two loaves baked WITH leaven (ḥāmēṣ) to be waved before the LORD—evoking ordinary harvest and echoing imperfect people welcomed in Acts 2",
          "It forbade any priest from touching wheat inside the sanctuary",
          "It had to be buried outside the camp rather than presented in worship",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Acts 2:1–4",
        explanation:
          "After strictly removing leaven at Passover, offering two leavened loaves at Pentecost highlights God's generous harvest of imperfect people gathered by the Spirit.",
      },
      {
        prompt:
          "Why does Leviticus 23:22 place gleaning instructions for the poor and foreigner directly inside the Pentecost festival section?",
        options: [
          "Because scribes accidentally merged two unrelated scrolls from Babylon",
          "To prevent priests from eating too much bread during the summer heat",
          "To insist that genuine celebration of God's harvest abundance always overflows in practical generosity toward the vulnerable",
          "Because foreigners were forbidden to buy grain anywhere in Canaan",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Lev 23:22",
        explanation:
          "Torah refuses to divorce liturgy from justice: celebrating God's provision means deliberately leaving field edges for those without land.",
      },
    ],
    reflectionPrompt:
      "Where has your celebration of God's goodness stayed sealed inside your own walls—and what practical 'corner of the field' can you leave open this week?",
  },

  "sch-w7-lev-23-autumn": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey Israel's closing three autumn appointments—Trumpets, Day of Atonement, and Sukkot—tracing an emotional crescendo from solemn awakening through cleansing into seven-day starlit joy.",
    discoveryHook:
      "After the spring harvest ends and summer heat fades, Israel's seventh month (Tishri) packs three towering appointments into just fifteen days. Listen to their emotional melody: first a startling royal blast (Trumpets), then ten days later the hush of humbled hearts and purged sin (Yom Kippur), and finally—right as barns brim with grain and olive oil—God orders wealthy landowners and farmers alike to move outdoors into leafy booths and rejoice for seven straight days. The biblical year never finishes on a sigh; it finishes camping gladly beneath the King's shelter.",
    wordUnpacking: [
      {
        heading: "Ziḵrôn Tǝrûʿāh: Royal Herald Blast, Not Gloomy Alarm",
        originalScript: "זִכְרוֹן תְּרוּעָה",
        dir: "rtl",
        translit: "ziḵrôn tǝrûʿāh",
        strongs: "H8643",
        lens: "grammar",
        body: "Verse 24 names Tishri 1 a 'memorial (ziḵrôn, H2143) of tǝrûʿāh (H8643).' Across the Hebrew Bible, tǝrûʿāh denotes either a thunderous ram's horn fanfare or a jubilant human shout greeting a victorious monarch (cf. Num 23:21; Ps 47:5). Calling it a 'memorial' reminds the nation that God Himself remembers His covenant vows—and wakes sleeping hearts to stand at attention before the returning King.",
      },
      {
        heading: "ʿInnîṯem ʾEṯ-Nap̄šōṯêḵem: Ten Days From Blast to Cleansing",
        originalScript: "וְעִנִּיתֶם אֶת־נַפְשֹׁתֵיכֶם",
        dir: "rtl",
        translit: "wǝʿinnîṯem ʾeṯ-nap̄šōṯêḵem",
        strongs: "H3722",
        lens: "structure",
        body: "Tishri 10 repeats the solemn Day of Atonement (kippûrîm, H3722—plural of intensive fullness, echoing Lev 16). Notice how Israel participates: not by marching into the Holy of Holies to help the priest, but by halting ordinary labor and 'humbling/afflicting yourselves' in fasting and honest dependence. Awakening (Tishri 1) always precedes cleansing (Tishri 10), and cleansing always precedes unbridled joy (Tishri 15).",
      },
      {
        heading: "Sukkōṯ: Starlit Booths and God's Dwelling Tent",
        originalScript: "בַּסֻּכֹּת תֵּשְׁבוּ",
        dir: "rtl",
        translit: "bas-sukkōṯ tēšǝḇû",
        strongs: "H5521",
        lens: "canonical-echo",
        body: "For seven days Israel steps out of stone homes into fragile sukkōṯ (H5521)—temporary shelters roofed with branches thin enough to glimpse stars between leaves—so 'your generations may know that I made the Israelites dwell in booths when I brought them out of Egypt' (v. 43). That fragile-tent motif echoes stunningly into John's Gospel ('the Word became flesh and tabernacled [eskēnōsen] among us,' John 1:14) and climaxes in Revelation 21:3, where God pitches His permanent home directly among redeemed humanity.",
      },
      {
        heading: "Ûśǝmaḥtem: Commanded Joy With Palm Branches",
        originalScript: "וּשְׂמַחְתֶּם לִפְנֵי יְהוָה",
        dir: "rtl",
        translit: "ûśǝmaḥtem lip̄nê YHWH",
        strongs: "H8055",
        lens: "grammar",
        body: "Few English readers realize how startling verse 40 sounds: 'you shall rejoice' (śāmaḥ, H8055) is a direct covenant command! Waving choice fruit and leafy palm fronds (kappōṯ tǝmārîm) for seven full days turned gratitude into embodied choreography. Centuries later, Jesus stood inside Jerusalem's water-pouring Sukkot climax crying, 'If anyone is thirsty, let him come to Me and drink' (John 7:37)—and John's heavenly vision in Revelation 7:9 fills eternity with a palm-waving multitude keeping the ultimate Feast of Booths.",
      },
    ],
    companionScriptures: [
      {
        ref: "1 Thessalonians 4:16–17",
        bookCode: "1TH",
        chapter: 4,
        startVerse: 16,
        endVerse: 17,
        role: "Trumpet Echo",
        insight:
          "The shout of command and the trumpet call of God gathering His people mirror the royal awakening rhythm of Tishri 1.",
      },
      {
        ref: "John 7:37–39",
        bookCode: "JHN",
        chapter: 7,
        startVerse: 37,
        endVerse: 39,
        role: "Living Water at Sukkot",
        insight:
          "On the 'last and greatest day' of the Feast of Booths, Jesus steps into the water-libation liturgy promising rivers of living water—the Spirit.",
      },
      {
        ref: "Revelation 7:9–10",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
        role: "Multitude With Palms",
        insight:
          "Every nation holds palm branches crying salvation before the throne—transposing Sukkot's joyful choreography onto the ingathered redeemed.",
      },
      {
        ref: "Revelation 21:3–4",
        bookCode: "REV",
        chapter: 21,
        startVerse: 3,
        endVerse: 4,
        role: "Forever Dwelling",
        insight:
          "The 'dwelling place (skēnē) of God is with humanity,' turning temporary wilderness booths into our permanent, tearless home.",
      },
    ],
    ancientWorldDepth: {
      headline: "Curing Harvest Amnesia Under Thin Branches",
      body: "In agrarian antiquity, autumn marked the peak moment of wealth—and pride. Threshing floors brimmed, stone cisterns overflowed, and wealthy elites settled snugly into thick mudbrick villas. Requiring every native Israelite (v. 42) to step outside into flimsy branch shelters right during peak prosperity worked as brilliant spiritual medicine: stone walls foster the illusion of self-made permanence, whereas starlight dripping through willow boughs whispers, 'Everything inside those barns came as a gift.'",
    },
    faithSignificance: {
      headline: "Every Christian Pilgrim Walks Between Easter Firstfruits and Forever Booths",
      gospelConnection:
        "While careful interpreters stay humble about exact future timelines, the canonical arc of Leviticus 23 sings with clarity. Christ has already fulfilled the spring festivals of cross, tomb, resurrection, and Spirit—and the autumn trio leans forward into His final return: a royal trumpet call (1 Thess 4:16), final reconciliation and cleansing (Zech 12:10; Rom 11:26), and an unending Feast of Booths where God Himself shelters His joyful family forever.",
      whyItMatters:
        "A faith built only on repentance turns gloomy; a faith built only on victory turns shallow. Leviticus 23's autumn trio holds all three together: wake up (Trumpets), stay humble (Atonement), and rejoice deeply (Booths).",
      livingApplication:
        "Choose one evening this week to step away from screens, solid walls, and comfort routines—even for twenty minutes outdoors under the night sky—and practice commanded śāmaḥ joy, thanking God that your earthly house is only a cheerful camp along the road home.",
    },
    godCharacterRecap: {
      headline: "God Ends the Covenant Year Not in Ashes, But in a Seven-Day Starlit Feast",
      attributes: ["Gathering-King", "Humility-Calling", "Joy-Commander", "Forever-Shelter"],
      summary:
        "Tracing Trumpets, Atonement, and Sukkot reveals a God who wakes sleeping hearts, cleanses humble souls, and invites His whole family to camp joyfully beneath His roof.",
    },
    quiz: [
      {
        prompt:
          "How does the emotional sequence of Israel's three autumn festivals in Leviticus 23:23–44 unfold from Tishri 1 through Tishri 22?",
        options: [
          "Trumpet awakening leads to humble cleansing on the Day of Atonement, culminating in seven days of commanded joy in booths",
          "Seven days of fasting conclude with silent departure back into winter tents",
          "Celebration in stone palaces precedes a final warning of exile",
          "Barley harvesting opens the month followed by unloading unleavened bread",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Lev 23:24–40",
        explanation:
          "The seventh month moves purposefully from awakening (tǝrûʿāh) through repentance/cleansing (kippûrîm) straight into exuberant seven-day rejoicing (śāmaḥ).",
      },
      {
        prompt:
          "What spiritual danger did commanding Israelites to live in temporary leafy sukkōṯ right after peak harvest deliberately cure?",
        options: [
          "Fear that the Levites would run out of olive oil before Passover",
          "Confusion about which lunar cycle governed winter plowing",
          "Lack of shade for travelling Egyptian merchants passing through Shiloh",
          "Smug prosperity amnesia—forgetting their rescue and total dependence on God's shelter after barns filled up",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Lev 23:42–43",
        explanation:
          "Stepping from thick stone walls beneath fragile branches right at harvest peak reminded Israel every year that lasting security lives in God, not stored grain.",
      },
      {
        prompt:
          "Which New Testament scene directly echoes the palm-branch joy and 'dwelling' theme of Sukkot?",
        options: [
          "Paul repairing tents in Corinth during his second journey",
          "Revelation 7:9's palm-waving multitude and 21:3's promise that God's dwelling place is with humanity",
          "Peter finding a coin inside a fish's mouth at Capernaum",
          "Ananias laying down a cloak beside the apostles' feet",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Rev 7:9; 21:3",
        explanation:
          "From John 7:37's living-water cry to Revelation's palm-waving nations and God's forever tent, Sukkot supplies Scripture's signature imagery for the New Creation.",
      },
    ],
    reflectionPrompt:
      "What 'stone wall' of comfort or achievement tempts you to forget you are a pilgrim—and how can you practice commanded śāmaḥ joy tonight?",
  },

  "sch-num-6-aaronic": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside six compact lines—Numbers 6:22–27—whose 3 → 5 → 7 word Hebrew pyramid survives on the oldest biblical artifact ever excavated from earth.",
    discoveryHook:
      "Long before ink dried on a single Dead Sea Scroll, a seventh-century BC Judean engraver scratched miniature Hebrew letters onto two paper-thin strips of pure silver, rolled them into tiny scrolls, and tucked them inside a tomb overlooking Jerusalem's Hinnom Valley. Unrolled by archaeologists in 1979, those Ketef Hinnom amulets preserve the Aaronic Blessing from around 600 BC—four hundred years older than Qumran. Read Numbers 6:24–26 aloud in Hebrew and you feel why it outlived empires: three lines expanding cleanly by two words and five consonants apiece—3, then 5, then 7—rising like morning sunlight until it crowns Israel with šālôm.",
    wordUnpacking: [
      {
        heading: "Line 1 (3 Words, 15 Letters): Bāraḵ & Šāmar",
        originalScript: "יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ",
        dir: "rtl",
        translit: "yǝḇāreḵǝḵā YHWH wǝyišmǝreḵā",
        strongs: "H1288",
        lens: "structure",
        body: "Each line opens with a third-person jussive wish—'May YHWH...'—placed immediately around the covenant Name. Pairing bāraḵ ('bless, bestow flourishing,' H1288) with šāmar ('guard, watch attentively,' H8104) turns Israel's desert camp into a guarded orchard: God never dumps good gifts onto unprotected ground; the same hand that gives also keeps watch all night (echoed across Psalm 121, where šāmar rings six times).",
      },
      {
        heading: "Line 2 (5 Words, 20 Letters): Shining Face & Unmerited Favor",
        originalScript: "יָאֵר יְהוָה פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ",
        dir: "rtl",
        translit: "yāʾēr YHWH pānāyw ʾēleḵā wîḥunnekkā",
        strongs: "H215",
        lens: "grammar",
        body: "In ancient Near Eastern diplomacy, Akkadian letters describe a pleased monarch turning 'a shining face' (būni namrūti) toward a loyal vassal—the exact opposite of the cold, averted face of anger. By using the Hiphil jussive yāʾēr ('cause to shine,' H215), Moses turns awe into warmth: God beams like sunrise toward fragile sinners, completing the thought with ḥānan ('be gracious, show undeserved kindness,' H2603).",
      },
      {
        heading: "Line 3 (7 Words, 25 Letters): Lifted Face & Crowning Šālôm",
        originalScript: "יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם",
        dir: "rtl",
        translit: "yiśśāʾ YHWH pānāyw ʾēleḵā wǝyāśēm lǝḵā šālôm",
        strongs: "H7965",
        lens: "structure",
        body: "Notice the deliberate mathematical architecture: 3 words (15 consonants) → 5 words (20 consonants) → 7 words (25 consonants). Seven completes the biblical number of fullness, and the final word lands on šālôm (H7965). Much broader than merely stopping a war, šālôm describes integrated wholeness—right standing with God, harmony inside communities, health of body and conscience, nothing fractured or missing.",
      },
      {
        heading: "Verse 27: Placing God's Name on the People",
        originalScript: "וְשָׂמוּ אֶת־שְׁמִי עַל־בְּנֵי יִשְׂרָאֵל",
        dir: "rtl",
        translit: "wǝśāmû ʾeṯ-šǝmî",
        strongs: "H6440",
        lens: "canonical-echo",
        body: "Priests never possessed magical authority to manufacture blessing from their own piety. Verse 27 draws the sharpest possible line between speaker and Source: Aaron's sons 'put My Name' (symbolising covenant ownership and royal belonging, alongside pānîm, 'face/presence,' H6440), and immediately God adds the emphatic promise: 'and I Myself will bless them.' That same priestly posture crowns the close of Luke's Gospel, where Jesus lifts scarred hands to bless His disciples (Luke 24:50–51)—culminating in Revelation 22:4, where the redeemed see His face directly with His Name upon their foreheads.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 67:1–2",
        bookCode: "PSA",
        chapter: 67,
        startVerse: 1,
        endVerse: 2,
        role: "Missionary Echo",
        insight:
          "Turns Numbers 6:25 into a global prayer—asking God's shining face to bless Israel specifically so His salvation becomes known across every nation.",
      },
      {
        ref: "Psalm 121:5–8",
        bookCode: "PSA",
        chapter: 121,
        startVerse: 5,
        endVerse: 8,
        role: "Keeper Expansion",
        insight:
          "Unpacks the single verb šāmar ('keep/guard') from Numbers 6:24 into an unbreakable song of watchful protection day and night.",
      },
      {
        ref: "Luke 24:50–53",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 50,
        endVerse: 53,
        role: "Ascension Blessing",
        insight:
          "Echoing Aaron lifting hands over the camp, our Great High Priest ascends while speaking blessing over His joyful Church.",
      },
      {
        ref: "Revelation 22:3–5",
        bookCode: "REV",
        chapter: 22,
        startVerse: 3,
        endVerse: 5,
        role: "Unveiled Face",
        insight:
          "Numbers 6:25–27 comes true literally at history's finish line: His servants see His face unveiled, and His Name rests permanently on their foreheads.",
      },
    ],
    ancientWorldDepth: {
      headline: "Ketef Hinnom: Two Paper-Thin Silver Witnesses From c. 600 BC",
      body: "Excavated in 1979 by Gabriel Barkay inside a burial chamber on the shoulder of Jerusalem's Hinnom Valley, silver plaques KH1 and KH2 bear Paleo-Hebrew script predating the Babylonian destruction of 586 BC. KH2 preserves a streamlined liturgical form omitting the middle 'be gracious to you' petition, proving Israelites actively prayed and wore the blessing inside real domestic grief and devotion centuries before canon closure. Against critics who once dated all priestly Torah texts strictly after the exile, those two silver strips stand quiet and indisputable—proving Judah leaned on YHWH's shining face even in the shadow of exile.",
    },
    faithSignificance: {
      headline: "You Walk Through Every Ordinary Day Wearing the Father's Name and Smile",
      gospelConnection:
        "Numbers 6:24–27 reads like the trinitarian cadence Paul later voices in 2 Corinthians 13:14—blessing and keeping (Father), shining face of grace (Son), lifted presence bringing šālôm (Spirit). Even better, the blessing is never a reward held behind flawless performance; it is placed straight onto sinners by the pierced hands of our ascending High Priest.",
      whyItMatters:
        "Religious anxiety pictures God peering through narrowed eyes looking for an excuse to pull back. The Aaronic Blessing corrects that posture from the inside out: God instructs His priests to announce a beaming, gracious, attentive smile over His people before they take a single step into the wilderness.",
      livingApplication:
        "Look someone you love in the eye today—a child, spouse, friend, or weary neighbor—and speak Numbers 6:24–26 slowly over them by name, trusting verse 27's quiet promise that when you lift the Name, God Himself supplies the blessing.",
    },
    godCharacterRecap: {
      headline: "God Turns His Smiling Face Toward Imperfect Pilgrims With Crowning Šālôm",
      attributes: ["Watchful-Keeper", "Radiant-Face", "Grace-Bestower", "Šālôm-Giver"],
      summary:
        "From Ketef Hinnom's silver scrolls to Revelation's unveiled throne, the Aaronic Blessing reveals a God who loves placing His own Name—and His delighted smile—squarely on His people.",
    },
    quiz: [
      {
        prompt:
          "How does the Hebrew poetic pyramid of Numbers 6:24–26 escalate across its three consecutive lines in the Masoretic Text?",
        options: [
          "Equal four-word lines repeating identical verbs for chanting speed",
          "Progressive expansion of 3 → 5 → 7 words (and 15 → 20 → 25 consonants), culminating in šālôm",
          "Decreasing lines of 7 → 5 → 3 words tapering into silence",
          "Two prose sentences followed by a single Aramaic proverb",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Num 6:24–26",
        explanation:
          "Each line grows by exactly two words and five consonants, building like rising dawn light to crown Israel with fullness and šālôm.",
      },
      {
        prompt:
          "Why were the Ketef Hinnom silver amulets unearthed in 1979 so historically significant for Numbers 6?",
        options: [
          "They preserve the Aaronic Blessing in Paleo-Hebrew from around 600 BC—roughly four centuries older than the Dead Sea Scrolls",
          "They prove the blessing was borrowed verbatim from Babylonian royal tax decrees",
          "They show Jerusalem never heard of Moses until the Roman period",
          "They replace YHWH's covenant Name with Greek philosophical terms",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Num 6:24–26",
        explanation:
          "Dated c. 600 BC prior to Jerusalem's fall, KH1 and KH2 are the oldest surviving biblical text fragments ever recovered.",
      },
      {
        prompt:
          "What vital distinction does Numbers 6:27 draw between the human priests and God Himself?",
        options: [
          "Priests could withhold grace indefinitely whenever harvests disappointed them",
          "Blessing worked automatically like a sound spell regardless of God's will",
          "Only angels were authorised to recite the blessing outside Sinai",
          "Priests simply place God's Name over Israel while God Himself emphatically promises to enact the blessing",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Num 6:27",
        explanation:
          "Humans are vessels speaking the Name; YHWH alone supplies the keeping, smiling grace, and šālôm.",
      },
    ],
    reflectionPrompt:
      "Picture God's face not scowling across a desk but shining like warm morning sun toward you right now—what heaviness eases when you receive that posture?",
  },

  "sch-w6-num-21-nachash": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom into six gripping wilderness verses where three interlocking Hebrew words—śārāp̄, nāḥāš/nǝḥōšeṯ, and nēs—forge the exact picture Jesus pulls onto Himself in John 3:14.",
    discoveryHook:
      "Just before Israel rounds Edom toward the Promised Land, impatience flares into open complaint—and venomous snakes swarm the sand. God's cure sounds almost baffling until you hear the Hebrew ring aloud: lift up a nǝḥaš nǝḥōšeṯ—a 'serpent of bronze'—high onto a military pole. Why display the very likeness of the deadly curse instead of commanding Moses to wave a harmless branch or pour cooling water? Because God teaches a trembling camp to stare straight at the emblem of their judgment lifted high and discover life in one helpless, obedient glance—creating the exact blueprint behind the world's most famous verse, John 3:16.",
    wordUnpacking: [
      {
        heading: "Śǝrāp̄îm: 'Fiery' Venom Sharing a Name With Isaiah 6",
        originalScript: "הַנְּחָשִׁים הַשְּׂרָפִים",
        dir: "rtl",
        translit: "han-nǝḥāšîm haś-śǝrāp̄îm",
        strongs: "H8314",
        lens: "grammar",
        body: "Verse 6 calls the invading snakes śǝrāp̄îm (H8314), from śārap̄ ('burn'), describing either copper-flashing scales or the feverish, burning inflammation of their bite—likely desert carpet vipers or venomous cobras inhabiting the Arabah rift. Notably, the very same noun describes the blazing six-winged throne attendants of Isaiah 6:2! In Scripture's vocabulary, burning creatures often mark the fiery boundary where human rebellion meets divine holiness.",
      },
      {
        heading: "Nāḥāš + Nǝḥōšeṯ: Deliberate Sonic Wordplay",
        originalScript: "נְחַשׁ נְחֹשֶׁת",
        dir: "rtl",
        translit: "nǝḥaš nǝḥōšeṯ",
        strongs: "H5175",
        lens: "structure",
        body: "Hebrew loves paronomasia—bonding meaning through twin sounds. Verse 9 pairs nāḥāš ('serpent,' H5175) directly beside nǝḥōšeṯ ('bronze/copper,' H5178), echoing identical n–ḥ–š consonants with a hissing edge. Notice also that bronze across the Tabernacle courtyard represents judgment endured (the bronze altar and bronze laver). Fashioning a bronze likeness of the serpent literally froze the instrument of judgment into visible form before everyone's eyes.",
      },
      {
        heading: "Nēs: Elevated Military Banner, Not Magic Talisman",
        originalScript: "עַל־נֵס",
        dir: "rtl",
        translit: "ʿal-nēs",
        strongs: "H5251",
        lens: "grammar",
        body: "Moses sets the bronze figure atop a nēs (H5251)—the tall signal standard soldiers raised on ridges to rally scattered troops, carrying the same root as Exodus 17:15's altar name YHWH-Nissî ('the LORD is My Banner'). Healing never radiated from magic copper rays; it flowed strictly from trusting God's spoken promise enough to raise dying eyes toward His appointed rally point. When superstitious descendants later burned incense to the metal itself (nicknaming it Nehushtan—'a piece of bronze!'), righteous King Hezekiah smashed it to powder (2 Ki 18:4).",
      },
      {
        heading: "Wǝrāʾāh ʾŌṯô Wāḥāy: One Look of Faith Anticipating John 3:14",
        originalScript: "וְרָאָה אֹתוֹ וָחָי",
        dir: "rtl",
        translit: "wǝrāʾāh ʾōṯô wāḥāy",
        strongs: "H7200",
        lens: "canonical-echo",
        body: "Notice the disarming simplicity of verse 8's promise: 'everyone bitten who looks at it (rāʾāh, H7200) will live'—and verse 9 confirms with the stronger intensive verb hibbîṭ ('gazed intently/looked up in trust'). No herbal poultice, no heroic pilgrimage, no moral checklist—just helpless victims staring upward at the lifted sign of judgment. In John 3:14–16, Jesus shocks Nicodemus by stepping right into that pole: 'Just as Moses lifted up the serpent in the wilderness, so the Son of Man must be lifted up, that everyone who believes in Him may have eternal life.'",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 17:15–16",
        bookCode: "EXO",
        chapter: 17,
        startVerse: 15,
        endVerse: 16,
        role: "Banner Root",
        insight:
          "Introduces nēs ('banner/standard') in YHWH-Nissî—God lifting His own rallying sign so overwhelmed travelers survive a deadly attack.",
      },
      {
        ref: "2 Kings 18:3–4",
        bookCode: "2KI",
        chapter: 18,
        startVerse: 3,
        endVerse: 4,
        role: "Relic Smashed",
        insight:
          "Seven centuries later, Hezekiah shatters Moses' bronze serpent ('Nehushtan') when Israel confuses a past pointer of grace with an idol.",
      },
      {
        ref: "John 3:14–16",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 14,
        endVerse: 16,
        role: "Cross Unveiled",
        insight:
          "Jesus explicitly anchors the gospel's best-known promise right inside Numbers 21: 'lifted up' on the cross so every bitten sinner who trusts may live.",
      },
      {
        ref: "2 Corinthians 5:21",
        bookCode: "2CO",
        chapter: 5,
        startVerse: 21,
        endVerse: 21,
        role: "Sinless Substitute",
        insight:
          "Explains the startling paradox of a serpent representing rescue: God made the sinless Son to be sin on our behalf so we might become God's righteousness.",
      },
    ],
    ancientWorldDepth: {
      headline: "Copper Country Realism at Timna",
      body: "Numbers 21 unfolds along the Arabah rift valley stretching south of the Dead Sea—one of the richest copper-mining belts in the ancient Levant. Excavations at Timna (modern southern Israel) uncovered a Midianite shrine built inside that exact mining district, and lying right among its offerings was a five-inch gilded bronze serpent figurine with delicate hammering. Bronze metallurgy and serpent imagery belonged authentically to Israel's wilderness geography—yet unlike Egyptian or Midianite magic charms claiming inherent healing power, Numbers 21 credits survival strictly to obeying YHWH's bare word.",
    },
    faithSignificance: {
      headline: "Salvation Begins Not by Fighting Venom, But by Lifting Dying Eyes",
      gospelConnection:
        "Why did God choose a bronze serpent instead of a golden dove? Because sin has to be named and borne publicly, not draped in pretty nostalgia. On Calvary, Jesus took the likeness of our venom upon Himself—'made sin for us' (2 Cor 5:21)—and hung high on a pole for the whole world to see. The gospel still hangs on the exact same verb: stop pretending you can suck out your own poison, look up at the lifted Son, and live.",
      whyItMatters:
        "Human pride would rather swallow twenty bitter home remedies than simply lift empty eyes to a gift outside itself. Numbers 21 strips self-rescue bare—and exposes how even sacred relics (Nehushtan) rot into idols the moment they eclipse the living God.",
      livingApplication:
        "Notice one place where you keep frantically treating symptoms of shame, resentment, or burnout through willpower alone. Turn away from self-fixing for five quiet minutes and consciously 'look up' to the crucified, risen Christ—receiving life as a pure gift rather than a DIY recovery project.",
    },
    godCharacterRecap: {
      headline: "God Lifts the Very Emblem of the Curse So One Look Turns Death Into Life",
      attributes: ["Curse-Bearer", "Word-Healer", "Idolatry-Breaker", "Cross-Foreshadower"],
      summary:
        "Through hissing bronze wordplay on a desert banner pole, God quietly sketches the logic of Calvary—healing comes never from magic metal or human grit, but from looking up in trust.",
    },
    quiz: [
      {
        prompt:
          "What deliberate Hebrew sound-play binds Numbers 21:9 into an unforgettable portrait of judgment borne publicly?",
        options: [
          "Šālôm ʿôlām—peace everlasting echoed from the blessing",
          "Bārāʾ ʾereṣ—creating land out of desert copper",
          "Nǝḥaš nǝḥōšeṯ—'serpent of bronze,' pairing identical n–ḥ–š consonants to unite the deadly emblem and the lifted metal sign",
          "Qōḏeš la-YHWH—inscribed exclusively on the golden turban plate",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Num 21:9",
        explanation:
          "Hebrew paronomasia snaps nāḥāš ('serpent') and nǝḥōšeṯ ('bronze') together, foreshadowing Christ publicly bearing the likeness of sin's curse.",
      },
      {
        prompt:
          "What does King Hezekiah's destruction of the bronze serpent seven centuries later (2 Kings 18:4) prove about its power in Numbers 21?",
        options: [
          "Egypt had secretly substituted an inferior piece of tin during the Exodus",
          "Hezekiah despised Moses' wilderness miracles and rejected Torah laws",
          "Bronze could only heal desert bites south of the Dead Sea",
          "The metal itself possessed zero magical virtue; Israelites healed strictly by obeying God's word, so turning the relic into an idol required smashing it",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "2 Ki 18:4",
        explanation:
          "Calling it merely 'Nehushtan' (a piece of bronze), Hezekiah protected pure worship—pointers to grace must never replace the living God.",
      },
      {
        prompt:
          "How does 2 Corinthians 5:21 clarify Jesus' surprising comparison between Himself and the lifted serpent in John 3:14?",
        options: [
          "The sinless Christ bore the likeness and penalty of our sin publicly on the cross so that trusting sinners might receive God's righteousness and live",
          "Jesus taught that ancient Israel should continue crafting bronze animal images in churches",
          "The serpent represents Satan defeating Roman soldiers in Jerusalem",
          "Only literal snake bites were targeted by Jesus' ministry in Galilee",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "John 3:14; 2 Cor 5:21",
        explanation:
          "Just as the emblem of the venomous curse hung on a rally pole, the sinless Son stepped into sin's curse so one look of faith transfers us from death to life.",
      },
    ],
    reflectionPrompt:
      "Where in your life are you tempted to cling to a 'Nehushtan'—a familiar spiritual habit or past memory—instead of lifting fresh eyes directly to Christ today?",
  },

  "sch-deut-6-shema": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine every syllable of the Shema—Deuteronomy 6:4–9—where six towering Hebrew words unite strict monotheism, undivided heart-love, and ordinary household rhythms.",
    discoveryHook:
      "Twice every day for three thousand years, faithful households have framed dawn and dusk with six Hebrew words: Šǝmaʿ Yiśrāʾēl YHWH ʾĔlōhênû YHWH ʾeḥāḏ. In printed Masoretic Bibles, scribes even enlarged the final letter ʿayin of šǝmaʿ and the final dāleṯ of ʾeḥāḏ—spelling the silent Hebrew word ʿēḏ ('WITNESS!') right inside the creed itself. Standing on the plains of Moab opposite Canaan's crowded pantheon—where one deity owned rain, another grain, and another war—Israel proclaimed one undivided Sovereign who claims not a polite religious sliver, but every corner of heart, life, and mǝʾōḏ.",
    wordUnpacking: [
      {
        heading: "Šǝmaʿ: Hearing That Moves Straight Into Action",
        originalScript: "שְׁמַע יִשְׂרָאֵל",
        dir: "rtl",
        translit: "šǝmaʿ Yiśrāʾēl",
        strongs: "H8085",
        lens: "grammar",
        body: "Hebrew possesses no separate everyday verb for 'obey' apart from šāmaʿ (H8085). Calling Israel to 'Hear!' never invites passive nodding along during a lecture; it summons attentive listening that bends the will and feet. The Shema begins with ears before hands because covenant love always responds to a God who speaks first.",
      },
      {
        heading: "ʾEḥāḏ: Monotheism First, Trinitarian Harmony Second",
        originalScript: "יְהוָה אֶחָד",
        dir: "rtl",
        translit: "YHWH ʾeḥāḏ",
        strongs: "H259",
        lens: "grammar",
        body: "Intellectual honesty keeps our exegesis grounded here. In Deuteronomy 6:4, Moses' primary claim is unambiguous monotheistic uniqueness and undivided loyalty: YHWH—not a committee of rival Canaanite Baals—is Israel's sole God (compare Zech 14:9). At the same time, students carefully observe Hebrew's choice of ʾeḥāḏ (H259, used for composite oneness such as 'one flesh' in Gen 2:24 and 'one cluster' in Num 13:23) rather than yāḥîḏ (H3173, strictly solitary 'only one'). While ʾeḥāḏ by itself does not prove the Trinity from Moses' pen alone, it leaves wide, hospitable room for the New Testament's revelation of Father, Son, and Spirit sharing the one divine identity (1 Cor 8:6).",
      },
      {
        heading: "Lēḇāḇ, Nepeš & Mǝʾōḏ: Turning an Adverb Into 'Muchness'",
        originalScript: "בְּכָל־לְבָבְךָ וּבְכָל־נַפְשְׁךָ וּבְכָל־מְאֹדֶךָ",
        dir: "rtl",
        translit: "bǝḵōl-lǝḇāḇǝḵā … nepeš … mǝʾōḏ",
        strongs: "H3966",
        lens: "structure",
        body: "Because God is undivided, love cannot stay neatly partitioned. Verse 5 deploys a triple totality: all lēḇāḇ (H3824—mind, thought, inner steering wheel), all nepeš (H5315—entire breathing, mortal life), and all mǝʾōḏ (H3966). Grammatically, mǝʾōḏ is almost always an adverb meaning 'very' or 'exceedingly'—used over three hundred times that way across the Old Testament! Only twice in all Scripture (here and 2 Ki 23:25) does Moses promote it to a noun: love the LORD with all your 'very-muchness'—every ounce of energy, margin, income, influence, and capacity you possess.",
      },
      {
        heading: "Wǝšinnantām: Etching Faith Into Kitchen Tables and Roads",
        originalScript: "וְשִׁנַּנְתָּם לְבָנֶיךָ",
        dir: "rtl",
        translit: "wǝšinnantām lǝḇāneḵā",
        strongs: "H8150",
        lens: "canonical-echo",
        body: "The vivid Piel verb šānan (H8150) literally means 'sharpen, whet repeatedly'—like drawing a blade smoothly across a stone—translated 'impress/teach diligently' in verse 7. Notice where that discipleship happens: not locked inside a sterile seminary, but sitting at home, walking the trail, lying down, and rising up. Centuries later, Jesus lifts Deuteronomy 6:4–5 directly onto His lips as the greatest commandment of all (Mark 12:28–31), refusing to isolate God-love from loving neighbors (Lev 19:18).",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:24",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 24,
        endVerse: 24,
        role: "Unified ʾEḥāḏ",
        insight:
          "Illustrates how Hebrew ʾeḥāḏ embraces harmonious oneness of distinct persons becoming 'one flesh' without losing distinction.",
      },
      {
        ref: "Zechariah 14:9",
        bookCode: "ZEC",
        chapter: 14,
        startVerse: 9,
        endVerse: 9,
        role: "Global Shema",
        insight:
          "Prophesies the day the entire earth echoes Deuteronomy 6:4: 'On that day the LORD will be one (ʾeḥāḏ), and His Name one.'",
      },
      {
        ref: "Mark 12:28–31",
        bookCode: "MRK",
        chapter: 12,
        startVerse: 28,
        endVerse: 31,
        role: "Jesus' Summary",
        insight:
          "When asked for the foremost command, Jesus quotes the Shema verbatim and immediately welds it to Leviticus 19:18's neighbor-love.",
      },
      {
        ref: "1 Corinthians 8:5–6",
        bookCode: "1CO",
        chapter: 8,
        startVerse: 5,
        endVerse: 6,
        role: "Christ Inside the Shema",
        insight:
          "In a breathtaking theological move, Paul folds 'one Lord, Jesus Christ' directly inside Deuteronomy 6:4's one-God confession.",
      },
    ],
    ancientWorldDepth: {
      headline: "From Nash Papyrus to Qumran Doorposts",
      body: "Canaanite polytheism carved daily life into competing compartments: bargain with one deity for rainfall, another for childbirth, another for safe travel. The Shema smashed fragmented living in six words—and physical witnesses confirm how fiercely Jews guarded it across millennia. The second-century BC Nash Papyrus (Egypt) pairs the Ten Commandments directly with Deuteronomy 6:4–9, while leather tefillin (phylacteries) and tiny mezuzah scrolls excavated in Qumran's caves show first-century believers literally fastening these verses upon arms, foreheads, and timber doorposts exactly as Moses commanded.",
    },
    faithSignificance: {
      headline: "An Undivided God Frees Us From Divided, Exhausted Hearts",
      gospelConnection:
        "None of us has ever loved God with unbroken mǝʾōḏ for a single afternoon—which is why the Shema drives us straight to Jesus, who kept Deuteronomy 6:5 flawlessly from cradle to cross and then expanded it in Mark 12:30 to include the mind explicitly. In 1 Corinthians 8:6, Paul places the crucified and risen Lord straight inside the Shema itself, revealing that the One God saves us through one Lord.",
      whyItMatters:
        "Modern life quietly rebuilds Canaan's fragmented altar—one compartment for career ambition, one for Sunday habits, one for private screens. Half-hearted devotion never protects peace; it tears the soul in two. Only an undivided King heals a scattered heart.",
      livingApplication:
        "Take one ordinary daily transition—breakfast, commuting, bedtime—and turn it into a sixty-second šinnan moment: ask aloud, 'What would it look like to hand God my very-muchness inside the next hour?'",
    },
    godCharacterRecap: {
      headline: "The One True God Asks for Wholehearted Love Because Rival Idols Fracture Souls",
      attributes: ["Unique-One", "Undivided-King", "Household-Teacher", "Heart-Unifier"],
      summary:
        "From Qumran doorposts to Jesus' lips in Jerusalem, the Shema proclaims that one undivided God liberates scattered humans into wholehearted, everyday devotion.",
    },
    quiz: [
      {
        prompt:
          "How should a disciplined scholar handle the Hebrew adjective ʾeḥāḏ (H259) in Deuteronomy 6:4?",
        options: [
          "Anchor its primary meaning in undivided monotheistic uniqueness against rival gods, while noting its compound-unity usage (e.g., Gen 2:24) leaves hospitable room for later NT Trinitarian revelation",
          "Insist Moses had zero concern about Canaanite polytheism in Moab",
          "Claim Hebrew never uses any separate word like yāḥîḏ for solitary oneness",
          "Argue ʾeḥāḏ originally referred to twelve separate tribal spirits merging into one",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Deu 6:4; 1 Cor 8:6",
        explanation:
          "Good exegesis guards against over-claiming Moses' immediate grammar while appreciating how ʾeḥāḏ harmonises naturally with later Trinitarian unveiling.",
      },
      {
        prompt:
          "What grammatical surprise makes Hebrew mǝʾōḏ (H3966, usually 'strength/might') so unforgettable in Deuteronomy 6:5?",
        options: [
          "It is a loanword borrowed directly from Latin military oaths",
          "It exclusively names physical lifting power required of Levites carrying the Ark",
          "It functions almost always as an adverb ('very/exceedingly'), promoted here to a noun meaning all your 'very-muchness'—resources, margin, and capacity",
          "It forbids Israelites from expressing joy loudly inside city gates",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Deu 6:5",
        explanation:
          "Appearing over 300 times as an adverb, mǝʾōḏ becomes a sweeping noun calling for every ounce of life's capacity and vigor.",
      },
      {
        prompt:
          "What bold theological move does Paul make with Deuteronomy 6:4 in 1 Corinthians 8:5–6?",
        options: [
          "He deletes the Shema from Gentile churches because it sounded too ancient",
          "He folds 'one Lord, Jesus Christ' directly inside Israel's one-God confession",
          "He insists pagan deities actually control half the universe alongside God",
          "He restricts Christian worship strictly to written scrolls without vocal prayer",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "1 Cor 8:5–6",
        explanation:
          "Splitting the Shema's key words—theos (God the Father) and kyrios (Lord Jesus Christ)—Paul weaves Christ squarely inside Israel's monotheistic core.",
      },
    ],
    reflectionPrompt:
      "Which compartment of your weekly schedule still operates like its own small Canaanite shrine—and what changes when you hand that slice of mǝʾōḏ to the One God?",
  },

  "sch-w6-deu-18-nabi": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Deuteronomy 18:15–19 inside Moses' anti-occult covenant speech and across the full canonical arc ending in Deuteronomy 34:10, the Transfiguration, and Acts 3:22.",
    discoveryHook:
      "Surrounded by nations reading sheep livers, casting sticks, and summoning ghosts, Israel asks a deeply human question at Mount Horeb: if the roaring fire of God's voice terrifies us, who will bridge the gap between heaven and our camp? In Deuteronomy 18:15, Moses gives a brilliant, two-tiered promise wrapped inside a single Hebrew noun: God will raise up a nāḇîʾ—'a prophet like me.' On tier one, it launches an unbroken lineage of faithful prophets replacing occult guesswork; on tier two, it leaves an empty chair beside Moses that Deuteronomy 34:10 quietly admits remained unfilled—until Peter and Stephen point straight at Jesus.",
    wordUnpacking: [
      {
        heading: "Nāḇîʾ: Collective Office and Singular Pinnacle",
        originalScript: "נָבִיא מִקִּרְבְּךָ",
        dir: "rtl",
        translit: "nāḇîʾ miqqirbeḵā",
        strongs: "H5030",
        lens: "grammar",
        body: "Cognate with Akkadian nabû ('to call, announce') and Mari nābiʾum ('herald/speaker,' 18th c. BC), singular Hebrew nāḇîʾ (H5030) operates brilliantly as a distributive singular—authorizing an ongoing succession of true prophets (Joshua, Samuel, Elijah, Isaiah, Jeremiah) whose words stand tested by covenant fidelity (vv. 20–22). Yet because the noun stays strictly singular—never switching to plural 'prophets'—it simultaneously nurtures expectation for one climactic Spokesperson whose intimacy with God matches or surpasses Moses.",
      },
      {
        heading: "Qûm + Mēʾaḥêḵā Kāmōnî: Kinship and Likeness",
        originalScript: "יָקִים לְךָ … מֵאַחֶיךָ כָּמֹנִי",
        dir: "rtl",
        translit: "yāqîm … mēʾaḥêḵā kāmōnî",
        strongs: "H6965",
        lens: "structure",
        body: "The Hiphil verb yāqîm ('will raise up,' H6965) marks pure divine appointment—no dynasty, bribe, or school manufactures a true prophet. Crucially, this mediator arises 'from among your brothers' (mēʾaḥêḵā)—fully human, genuinely covenant-born, never an aloof cosmic phantom. And the qualifier kāmōnî ('like me') evokes Moses' unique triad: face-to-face fellowship with God, covenant mediation, and liberating signs (see Deut 34:10–12).",
      },
      {
        heading: "ʾĒlāw Tišmāʿûn: Fronted Emphatic Command",
        originalScript: "אֵלָיו תִּשְׁמָעוּן",
        dir: "rtl",
        translit: "ʾēlāw tišmāʿûn",
        strongs: "H8085",
        lens: "grammar",
        body: "Notice the sharp word-order shift closing verse 15. Standard Hebrew prose puts the verb first ('you shall listen to him'). Here Moses flips the prepositional phrase forward—'To HIM you must listen!' (using archaic paragogic -ûn on šāmaʿ, H8085, for solemn gravity). Centuries later on the Mount of Transfiguration, standing literally beside Moses himself, the Father's cloud thunders that exact emphatic decree over Jesus: 'Listen to Him!' (Matt 17:5; Mark 9:7).",
      },
      {
        heading: "Dǝḇāray Bǝp̄îw: The Father's Own Words in Human Lips",
        originalScript: "וְנָתַתִּי דְבָרַי בְּפִיו",
        dir: "rtl",
        translit: "wǝnāṯattî ḏǝḇāray bǝp̄îw",
        strongs: "H1697",
        lens: "canonical-echo",
        body: "Verse 18 defines prophetic authority cleanly: 'I will put My words (dǝḇāray, H1697) in His mouth.' That covenant test resounds straight through Jesus' earthly ministry: 'I have not spoken on My own, but the Father who sent Me has commanded Me what to say and how to speak' (John 12:49). Acts 3:22–23 and 7:37 complete the loop, declaring the risen Christ the definitive fulfillment of Moses' promise—and Hebrews 1:1–2 sums up both tiers in one sweep: God once spoke through many prophets, but now speaks finally by His Son.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 34:10–12",
        bookCode: "DEU",
        chapter: 34,
        startVerse: 10,
        endVerse: 12,
        role: "Unfilled Chair",
        insight:
          "The Torah's closing epitaph deliberately keeps the promise open: since Moses, no prophet has arisen whom the LORD knew face to face—until Messiah.",
      },
      {
        ref: "Matthew 17:1–5",
        bookCode: "MAT",
        chapter: 17,
        startVerse: 1,
        endVerse: 5,
        role: "Cloud Verdict",
        insight:
          "Moses and Elijah appear beside Jesus, and the Father echoes Deuteronomy 18:15 verbatim: 'This is My beloved Son—listen to Him!'",
      },
      {
        ref: "John 6:14–15",
        bookCode: "JHN",
        chapter: 6,
        startVerse: 14,
        endVerse: 15,
        role: "Crowd Recognition",
        insight:
          "After feeding five thousand in the wilderness like manna from heaven, Galileans instinctively exclaim: 'Truly this is the Prophet who is to come!'",
      },
      {
        ref: "Acts 3:22–24",
        bookCode: "ACT",
        chapter: 3,
        startVerse: 22,
        endVerse: 24,
        role: "Apostolic Fulfillment",
        insight:
          "Peter explicitly cites Deuteronomy 18:15 and 19 over the risen Jesus, tying Israel's entire prophetic lineage straight to the Son.",
      },
    ],
    ancientWorldDepth: {
      headline: "Relational Speech Against Liver Omens and Necromancy",
      body: "Clay liver models unearthed at Mari, Hattusa, and Babylon reveal how desperately ancient empires tried to pry secrets from silent skies—slicing entrails, tracking bird flights, casting lots, and paying mediums to disturb the dead. Deuteronomy 18:9–14 explicitly bans that entire industry right before verse 15 promises the prophet. Why? Because occultism treats the divine as an impersonal force to manipulate for leverage, whereas Israel's God speaks personally, morally, and truthfully in covenant relationship.",
    },
    faithSignificance: {
      headline: "God Did Not Hand You a Riddle or an Omen—He Sent His Speaking Son",
      gospelConnection:
        "Moses mediated the old covenant from Mount Sinai; Jesus incarnates the new covenant as our brother who knows the Father face to face (Heb 2:17; John 1:18). Notice the beauty of both tiers remaining intact: God truly honored Israel with Elijah, Isaiah, and Jeremiah for centuries—and then stepped inside human flesh as the final Word so we never again wander in spiritual fog.",
      whyItMatters:
        "Modern anxiety still chases subtle occult cousins—obsession with secret signs, predictive feeds, superstition, and control hacks—whenever the future feels dark. Deuteronomy 18 offers a liberating swap: trade frantic guessing for clear, loving words spoken straight from the mouth of Christ.",
      livingApplication:
        "Notice one decision weighing heavily on your heart this week. Set aside the urge to demand cryptic circumstances as 'omens,' open a Gospel chapter instead, and practice the emphatic rhythm of ʾēlāw tišmāʿûn: 'To Him—Jesus—I will actually listen.'",
    },
    godCharacterRecap: {
      headline: "Instead of Leaving Us With Omens, God Sends a Brother Who Speaks His Exact Heart",
      attributes: ["Clear-Communicator", "Occult-Liberator", "Covenant-Mediator", "Son-Sending"],
      summary:
        "From Horeb's trembling camp to the Transfiguration cloud, God answers human fear with personal speech—replacing superstition with the trustworthy voice of Christ.",
    },
    quiz: [
      {
        prompt:
          "How does the singular Hebrew noun nāḇîʾ (H5030) successfully operate on two complementary tiers inside Deuteronomy 18 and the wider canon?",
        options: [
          "It forbids any human prophet from speaking after Joshua dies at Shechem",
          "It names solely pagan Mesopotamian astrologers barred from entering Canaan",
          "It refers only to written ink scrolls rather than living human voices",
          "It authorizes a faithful prophetic lineage replacing occult divination while inviting expectation for one climactic Prophet like Moses fulfilled in Jesus",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Deu 34:10; Acts 3:22",
        explanation:
          "A distributive singular seamlessly covers both Israel's successive prophets and the singular messianic climax proclaimed by Peter and Stephen.",
      },
      {
        prompt:
          "Which Gospel event visually and audibly echoes Deuteronomy 18:15's fronted emphatic command ʾēlāw tišmāʿûn ('To Him you must listen!')?",
        options: [
          "The Transfiguration on the mountain, where Moses himself stands beside Jesus as the Father commands: 'Listen to Him!'",
          "The miraculous catch of one hundred and fifty-three fish in Galilee",
          "Paul arguing with philosophers at the Areopagus in Athens",
          "Tax collectors gathering tribute money beside the Sea of Galilee",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Matt 17:5",
        explanation:
          "Flanked by Moses and Elijah, Jesus receives the cloud-voice confirmation directly echoing Deuteronomy 18:15's solemn charge.",
      },
      {
        prompt:
          "What core theological contrast separates Israel's prophetic office from the banned divination practices of Deuteronomy 18:9–14?",
        options: [
          "Prophets received higher silver wages from Israel's palace treasury",
          "Diviners predicted only weather while prophets managed agricultural tax audits",
          "Occult techniques try to manipulate impersonal secrets, whereas God speaks personally, truthfully, and morally through His appointed messenger",
          "Only prophets born outside Israel were permitted to consult dream symbols",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Deu 18:9–18",
        explanation:
          "Instead of chasing levers to force the future, Israel hears relational moral truth from the living God.",
      },
    ],
    reflectionPrompt:
      "What modern form of 'certainty hunting' competes for your peace—and how would simply sitting at Jesus' feet with an open Gospel reshape that fear today?",
  },

  "sch-w7-deu-21-curse": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine two stark legal verses—Deuteronomy 21:22–23—alongside Qumran's Temple Scroll (11Q19) to unlock both Good Friday's sunset burial rush and the staggering shock of Galatians 3:13.",
    discoveryHook:
      "Only two terse sentences long, Deuteronomy 21:22–23 sits quietly in a chapter about family and civil law—yet it explains two of the most dramatic moments in the entire New Testament. First, it reveals why Joseph of Arimathea sprinted to Pilate begging for Jesus' body before sundown on Friday evening (John 19:31). Second, it exposes why first-century Jews recoiled at the very phrase 'crucified Messiah' as a blistering contradiction: Torah declared anyone left hanging on wood qilǝlaṯ ʾĕlōhîm—a curse of God. In Galatians 3:13, Paul stares straight into that scandal and flips it into the brightest door in human history.",
    wordUnpacking: [
      {
        heading: "Qilǝlaṯ ʾĔlōhîm: Objective vs. Subjective Construct",
        originalScript: "קִלְלַת אֱלֹהִים תָּלוּי",
        dir: "rtl",
        translit: "qilǝlaṯ ʾĕlōhîm tālûy",
        strongs: "H7045",
        lens: "grammar",
        body: "The feminine construct phrase qilǝlaṯ ʾĕlōhîm (H7045 + H430) carries genuine grammatical ambiguity prized by Hebraists. Taken as an objective genitive, it describes 'an affront/blasphemy toward God' (why leaving a rebel exposed insults the Creator). Taken as a subjective genitive, it means 'cursed by God'—the precise reading adopted by both the Greek Septuagint (kekatēramenos hypo theou) and Paul in Galatians 3:13. Rather than choosing cynically, notice both shades hang together: covenant crime insults God and therefore falls squarely beneath His covenant curse.",
      },
      {
        heading: "Tālûy & 11Q19: From Post-Mortem Display to Crucifixion",
        originalScript: "וְתָלִיתָ אֹתוֹ עַל־עֵץ",
        dir: "rtl",
        translit: "wǝṯālîṯā ʾōṯô ʿal-ʿēṣ",
        strongs: "H8518",
        lens: "structure",
        body: "In Deuteronomy's original Bronze/Iron Age procedure, hanging (tālāh, H8518) occurred AFTER execution—a brief public display of shame on a post or tree (compare Joshua 8:29; 10:26). Centuries later, Qumran's Temple Scroll (11Q19 64:12) explicitly reversed the verbs, prescribing hanging a traitor alive upon wood until death—proving first-century Jewish readers directly linked Deuteronomy 21:22–23 to Roman-era crucifixion.",
      },
      {
        heading: "Qāḇôr Tiqberennû & Lōʾ Ṯǝṭammēʾ: Urgent Sunset Burial",
        originalScript: "קָבוֹר תִּקְבְּרֶנּוּ … וְלֹא תְטַמֵּא",
        dir: "rtl",
        translit: "qāḇôr tiqberennû / lōʾ ṯǝṭammēʾ",
        strongs: "H2930",
        lens: "grammar",
        body: "Pairing the Hebrew infinitive absolute directly before its imperfect verb (qāḇôr tiqberennû, from H6912, 'bury') injects ironclad urgency: 'without fail, bury him that very day!' Overnight exposure triggered ṭāmēʾ (H2930)—defilement polluting the covenant inheritance land itself. Even a condemned criminal still bore a shred of God's image (cf. Gen 9:6), so dignity and land-purity required rapid sunset burial—the exact law governing John 19:31.",
      },
      {
        heading: "Xylon: Why Apostles Called the Cross 'a Tree'",
        originalScript: "ἐπὶ ξύλου",
        dir: "ltr",
        translit: "epi xylou",
        strongs: "G3586",
        lens: "canonical-echo",
        body: "Ordinary Greek possessed a blunt word for crucifixion stake (stauros, G4716). Yet Peter and Paul repeatedly detour to the word xylon (G3586, 'tree, timber, wood'—Acts 5:30; 10:39; 13:29; Gal 3:13; 1 Pet 2:24). Why? To tug every Jewish reader's sleeve back straight to Deuteronomy 21:23! Rather than concealing the curse behind polite vocabulary, the apostles march straight into Torah's darkest line and proclaim: Christ Himself stepped beneath it to redeem us from it.",
      },
    ],
    companionScriptures: [
      {
        ref: "Joshua 8:29",
        bookCode: "JOS",
        chapter: 8,
        startVerse: 29,
        endVerse: 29,
        role: "Early Compliance",
        insight:
          "Joshua rigorously obeys Deuteronomy 21:23 after Ai's defeat, removing the king's body from the tree immediately as the sun went down.",
      },
      {
        ref: "John 19:31–33",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 31,
        endVerse: 33,
        role: "Friday Rush",
        insight:
          "Explains the urgency at Golgotha: Jewish leaders asked Pilate to take down the bodies before the high Sabbath began at sundown.",
      },
      {
        ref: "Galatians 3:13–14",
        bookCode: "GAL",
        chapter: 3,
        startVerse: 13,
        endVerse: 14,
        role: "Curse Absorbed",
        insight:
          "Paul turns the scandal upside down: Christ redeemed us from the Law's curse by becoming a curse for us—opening Abraham's blessing to every nation.",
      },
      {
        ref: "1 Peter 2:24",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 24,
        endVerse: 24,
        role: "Sin Borne on Wood",
        insight:
          "Deliberately adopts xylon ('tree') to declare Jesus bore our sins in His own body on the timber so we might die to sin and live for righteousness.",
      },
    ],
    ancientWorldDepth: {
      headline: "Bridging Iron Age Shame and Roman Horror via 11Q19",
      body: "Assyrian palace reliefs routinely boasted of impaled enemies rotting for weeks outside city walls as psychological terror. Israel's law placed a radical mercy-brake on public disgrace: sunset ended the display, restoring burial dignity before nightfall. Meanwhile, Qumran's Temple Scroll (11Q19, dated c. 2nd–1st c. BC) demonstrates how Torah interpretation evolved to confront live crucifixion—making Paul's bold proclamation in Galatians 3:13 utterly electric to any synagogue listener who knew the text.",
    },
    faithSignificance: {
      headline: "Torah's Darkest Sentence Becomes the Brightest Doorway Into Grace",
      gospelConnection:
        "If Paul had tried to gloss over the cross as a heroic tragedy, the gospel would have lost its heartbeat. Instead he grabs Deuteronomy 21:23 with both hands: yes, hanging on a tree truly meant stepping under God's covenant curse—and that is precisely why the sinless Son chose it. He stood in the lightning strike of Deuteronomy 28's curse so that Abraham's fivefold blessing (Gen 12:3; Gal 3:14) could pour straight onto guilty Gentiles and Jews alike.",
      whyItMatters:
        "Whenever life goes painfully sideways, fearful hearts still wonder, 'Is God holding a lingering curse over me?' Galatians 3:13 answers straight out of Moses' own scroll: the curse has already landed in full on the tree at Golgotha—there is zero double billing left for those in Christ.",
      livingApplication:
        "When guilt whispers that God's blessing stops at your last failure, read Galatians 3:13–14 aloud right beside Deuteronomy 21:23. Receive the exchanged verdict with quiet astonishment: He took the curse so the blessing might carry your name.",
    },
    godCharacterRecap: {
      headline: "Christ Stepped Beneath Torah's Darkest Curse to Unlock Abraham's Blessing",
      attributes: ["Curse-Bearer", "Dignity-Preserver", "Substitute-Redeemer", "Blessing-Unlocker"],
      summary:
        "Linking Qumran's Temple Scroll, Friday's sunset burial, and Galatians 3:13 turns two sober lines of Moses into one of Scripture's deepest windows onto substitutionary love.",
    },
    quiz: [
      {
        prompt:
          "How does Qumran's Temple Scroll (11Q19 64:12) clarify the historical shock of Galatians 3:13 for first-century Jewish listeners?",
        options: [
          "It argues that Deuteronomy 21 applied solely to Egyptian pharaohs",
          "It applies Deuteronomy 21:22–23 directly to live execution by hanging on a tree until dead—showing Jews explicitly linked the curse verse to crucifixion",
          "It completely removes the word 'curse' from the scroll to soften the text",
          "It instructs believers to leave executed bodies exposed for forty days",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Deu 21:23; Gal 3:13",
        explanation:
          "11Q19 bridges Iron Age post-mortem exposure and Roman crucifixion, illuminating why proclaiming a crucified Messiah stunned synagogue ears.",
      },
      {
        prompt:
          "Why does Deuteronomy 21:23 emphasize the urgent infinitive absolute qāḇôr tiqberennû ('you must surely bury him that same day')?",
        options: [
          "Because digging graves at night violated Sabbath candle rules",
          "To prevent wild animals from entering Israel's barley barns",
          "Because leaving a corpse hanging overnight defiled the covenant inheritance land (ṭāmēʾ)—explaining John 19:31's Friday sunset rush",
          "Because wood could not legally stay upright past twilight in Judea",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "John 19:31",
        explanation:
          "Both Joshua 8:29 and John 19:31 faithfully honor same-day sunset burial to guard the purity of God's promised land.",
      },
      {
        prompt:
          "Why did early apostles like Peter and Paul deliberately refer to the cross as xylon ('tree/wood', G3586) instead of always using stauros?",
        options: [
          "Greek had not yet invented a distinct word for Roman crucifixion stakes",
          "They feared Roman censors would ban letters mentioning crosses",
          "Because olive trees grew thicker outside Jerusalem than cypress beams",
          "To echo Deuteronomy 21:23 intentionally—proclaiming Christ openly bore the tree-curse to redeem us",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Acts 5:30; 1 Pet 2:24",
        explanation:
          "Choosing xylon deliberately recalls the curse-on-a-tree passage so readers grasp the breathtaking depth of substitutionary redemption.",
      },
    ],
    reflectionPrompt:
      "What lingering fear whispers that you still stand under a cloud of curse—and how does watching Christ step deliberately onto Deuteronomy 21's tree silence that accusation?",
  },

  "sch-w6-deu-30-rom-10": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over Deuteronomy 30:11–14 alongside its upstream grace promise (v. 6) and Paul's daring Romans 10:6–10 adaptation—ending the myth that God hides salvation out of reach.",
    discoveryHook:
      "Ancient Mesopotamian epics like Gilgamesh sent bruised heroes across lethal oceans and dark mountains hunting a secret plant of immortality—only to watch a serpent steal it at the finish line. Moses steps onto the plains of Moab and tears that script in half. God's word is not impossibly mysterious (lōʾ-niplēʾṯ), locked above the clouds, or stranded across the sea: it sits astonishingly close—right inside your mouth and heart. Then centuries later, Paul reads Deuteronomy 30:11–14 with gospel eyes in Romans 10:6–8, declaring that Christ already climbed down from heaven and rose up from the abyss so faith never has to launch an impossible quest.",
    wordUnpacking: [
      {
        heading: "Lōʾ-Niplēʾṯ: Not Too Wondrous or Locked Out of Reach",
        originalScript: "לֹא־נִפְלֵאת הִוא מִמְּךָ",
        dir: "rtl",
        translit: "lōʾ-niplēʾṯ hîʾ mimmǝḵā",
        strongs: "H6381",
        lens: "grammar",
        body: "The Niphal participle stems from pālāʾ (H6381)—the exact root describing God's extraordinary, beyond-human 'wonders' (as in Gen 18:14, 'Is anything too hard for the LORD?'). Negated here, it refutes spiritual elitism: God's covenant word is never an esoteric riddle reserved for mystics who climb forbidden ladders or pay secret guild fees. It sits transparently close enough for farmers, mothers, and children to grasp.",
      },
      {
        heading: "Verse 6 First: Heart Circumcision Unlocks Verse 11",
        originalScript: "וּמָל יְהוָה אֱלֹהֶיךָ אֶת־לְבָבְךָ",
        dir: "rtl",
        translit: "ûmāl YHWH ʾeṯ-lǝḇāḇǝḵā",
        strongs: "H4135",
        lens: "structure",
        body: "Skip five verses backward to catch Moses' secret engine. Deuteronomy 30:11–14 never flatters human willpower as effortlessly righteous; instead, verse 6 supplies the astonishing miracle first: after exile breaks Israel's pride, 'the LORD your God will circumcise (mûl, H4135) your heart and the hearts of your descendants, so that you will love Him with all your heart and soul.' Grace supplies the new heart before verse 14 calls the command near—precisely preparing Jeremiah 31:33's New Covenant.",
      },
      {
        heading: "Qārôḇ Mǝʾōḏ: Seated in Mouth and Heart",
        originalScript: "קָרוֹב אֵלֶיךָ הַדָּבָר מְאֹד בְּפִיךָ וּבִלְבָבְךָ",
        dir: "rtl",
        translit: "qārôḇ … bǝp̄îḵā ûḇilḇāḇǝḵā",
        strongs: "H7138",
        lens: "grammar",
        body: "Intensified by mǝʾōḏ ('exceedingly'), the adjective qārôḇ (H7138, 'near') collapses every spatial excuse between heaven above and ocean beyond. And notice the twin physical organs Moses names: peh ('mouth,' H6310) and lēḇāḇ ('heart,' H3824). Paul lifts that exact mouth-and-heart pairing verbatim in Romans 10:9–10—confessing with the mouth and believing in the heart—proving his gospel grows straight out of Torah's soil.",
      },
      {
        heading: "Abyssos: Paul's Daring Gospel Twist in Romans 10:7",
        originalScript: "τίς καταβήσεται εἰς τὴν ἄβυσσον;",
        dir: "ltr",
        translit: "tis katabēsetai eis tēn abysson?",
        strongs: "G12",
        lens: "canonical-echo",
        body: "Compare witnesses carefully: both MT ('beyond the sea') and LXX (peran tēs thalassēs) picture horizontal ocean travel. Yet Paul switches seamlessly in Romans 10:7 to 'Who will descend into the abyss (abyssos, G12)?'—drawing on Second Temple Jewish associations linking the deep sea with the cosmic realm of the dead (cf. Targum Neofiti). That inspired midrashic reading does not contradict Moses; it crowns Moses' core logic. Stop trying to ascend heaven to bring Christ down (Incarnation) or plunge into the abyss to raise Him up (Resurrection)—Christ already completed both trips, leaving the living word right on your lips.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 30:6–8",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 6,
        endVerse: 8,
        role: "Upstream Grace",
        insight:
          "Reveals why obedience becomes joyful and near in verse 14: God Himself removes hard callus from the human heart first.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "Word Written Inside",
        insight:
          "Echoes Deuteronomy 30:6–14 directly: the New Covenant writes God's instruction straight onto the human heart rather than leaving it solely on cold stone.",
      },
      {
        ref: "Romans 10:6–10",
        bookCode: "ROM",
        chapter: 10,
        startVerse: 6,
        endVerse: 10,
        role: "Gospel Fulfillment",
        insight:
          "Paul pairs Moses' 'mouth and heart' directly with confessing Jesus is Lord and believing God raised Him from the dead.",
      },
      {
        ref: "John 1:14",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 14,
        role: "Word Come Down",
        insight:
          "Answers 'who will ascend to heaven?' once for all: the eternal Word Himself descended and pitched His tent right in our neighborhood.",
      },
    ],
    ancientWorldDepth: {
      headline: "Reversing Gilgamesh's Impossible Quest",
      body: "In Mesopotamia's famed Epic of Gilgamesh, the king crosses deadly cosmic waters chasing the secret of eternal life—and comes home empty-handed. Greek myth echoed the same tragic arc, locking fire and wisdom high on Olympus. Deuteronomy 30 stands antiquity completely on its head: you do not have to be a demigod, philosopher, or mystic voyager to reach God's life. In Scripture, the God of heaven crosses the gap downward—moving His living word into our own mouths and hearts.",
    },
    faithSignificance: {
      headline: "Faith Stops Climbing Ladders and Confesses the Word Already Here",
      gospelConnection:
        "Paul's quotation in Romans 10 exposes how cleanly Torah and Gospel harmonize when read in context. Deuteronomy 30:6 promised God Himself would transform our hearts; John 1:14 brought the Word down from heaven; Easter raised Him up from the abyss. Salvation never waits on the far side of an exhausting spiritual obstacle course—it sits near enough to breathe out in honest confession and heart-trust.",
      whyItMatters:
        "Two quiet traps exhaust believers: pretending God's will is a cryptic puzzle locked behind secret codes, or silently trying to earn closeness by climbing taller moral ladders. Deuteronomy 30 and Romans 10 dismantle both lies at once.",
      livingApplication:
        "Notice one place where you treat obedience or faith like an impossible ocean voyage today. Pause, breathe out simple gratitude that Christ already crossed both heaven and the grave, and speak Romans 10:9 aloud—anchoring the Word gently inside mouth and heart.",
    },
    godCharacterRecap: {
      headline: "God Never Locks Life Behind Impossible Quests—He Brings It Right to Your Lips",
      attributes: ["Heart-Circumciser", "Accessible-Truth", "Quest-Ender", "Near-Word"],
      summary:
        "From Deuteronomy's circumcised heart to Romans 10's near gospel, God refuses to remain aloof—coming down, rising up, and placing living salvation straight in mouth and heart.",
    },
    quiz: [
      {
        prompt:
          "Which earlier promise in Deuteronomy 30 directly supplies the grace explaining why verse 11–14 can call obedience 'not too hard' and 'very near'?",
        options: [
          "Verse 1's guarantee of richer copper mines across Edom's ridge",
          "Verse 20's command to avoid ever sailing across the Mediterranean",
          "Verse 6—God Himself promises to circumcise Israel's heart so they can love Him wholeheartedly",
          "Verse 10's promise that future kings would abolish every festival Sabbath",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Deu 30:6",
        explanation:
          "Deuteronomy 30:11–14 never boasts in unaided willpower; verse 6 anchors nearness squarely in God's own heart-renewing grace.",
      },
      {
        prompt:
          "How does Paul's substitution of 'abyss' (abyssos, G12) for 'beyond the sea' in Romans 10:7 honour the core logic of Deuteronomy 30?",
        options: [
          "He deletes Moses' authority because Greek readers disliked ocean metaphors",
          "Drawing on Second Temple sea/deep associations, he declares Christ has already descended and risen from the dead—so faith never launches an impossible quest to fetch salvation",
          "He teaches that salvation requires travelling physically down into subterranean caves",
          "He argues Moses originally composed Deuteronomy in Koine Greek rather than Hebrew",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Rom 10:6–8",
        explanation:
          "Paul performs classic Jewish interpretive application, extending Moses' anti-quest argument directly onto Christ's Incarnation and Resurrection.",
      },
      {
        prompt:
          "Which twin human locations from Deuteronomy 30:14 does Paul lift directly into his gospel summary in Romans 10:9–10?",
        options: [
          "Mouth (confession) and heart (belief)",
          "Right hand and stone lintel",
          "Feet and golden altar horns",
          "Ears and silver trumpet mouthpiece",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Deu 30:14; Rom 10:9–10",
        explanation:
          "Moses places the word 'in your mouth and in your heart,' preparing the exact twin rhythm of confessing Jesus as Lord and believing in your heart.",
      },
    ],
    reflectionPrompt:
      "What 'climbing into heaven' or 'crossing the sea' effort are you finally ready to drop—resting in the risen Word already seated on your lips?",
  },
};
