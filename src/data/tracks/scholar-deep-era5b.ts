import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 5b: Psalms 51–145, Proverbs, Ecclesiastes & Song of Songs
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew & Greek unpacking,
 * inline companion BSB Scriptures, ANE & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_5B: Record<string, ScholarDeepUpgrade> = {
  "sch-psalm-51-sin": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over David's twelve-verse confession after Bathsheba and Uriah because every Hebrew sin noun and forgiveness verb builds straight toward one stunning plea: Genesis 1:1's creation verb bārāʾ.",
    discoveryHook:
      "Most guilty people reach for euphemisms—'a lapse,' 'a poor choice,' 'bad timing.' After Nathan confronts him over adultery and murder, David does the exact opposite: in the opening two verses of Psalm 51 he stacks all three classic Hebrew words for moral failure—rebellion, twistedness, and missing the mark—mirroring Exodus 34:7 almost word for word. Yet the biggest shock lands in verse 10. David does not ask God to patch his old heart with better willpower; he reaches all the way back to Genesis 1:1 and begs for bārāʾ, the verb Scripture reserves solely for God creating out of nothing.",
    wordUnpacking: [
      {
        heading: "Three Sin Words Unmasked: Pešaʿ, ʿĀwōn & Ḥaṭṭāʾṯ",
        originalScript: "פֶּשַׁע · עָוֹן · חַטָּאת",
        dir: "rtl",
        translit: "pešaʿ / ʿāwōn / ḥaṭṭāʾṯ",
        strongs: "H6588",
        lens: "grammar",
        body: "Read verses 1–5 closely and you watch David strip away every defense. Pešaʿ (H6588, 93×) names willful breach of trust—political treaties used the same noun for breaking faith with a king. ʿĀwōn (H5771, 232×) pictures guilt as something bent, warped, or crooked, carrying both the twisted act and its lingering weight. Rounding out the triad, ḥaṭṭāʾṯ (from verb ḥāṭāʾ, H2398, 238×) denotes missing the mark, straying off God's straight path. Together they mirror the exact three nouns Yahweh spoke to Moses at Sinai (Exodus 34:7), confessing not merely one mistake, but a bent nature (v. 5) needing total rescue.",
      },
      {
        heading: "Three Cleansing Verbs: Blot, Scrub & Purify",
        originalScript: "מְחֵה · כַּבְּסֵנִי · טַהֲרֵנִי",
        dir: "rtl",
        translit: "mǝḥēh / kabbǝsēnî / ṭahărēnî",
        strongs: "H4229",
        lens: "structure",
        body: "Notice how each sin noun in verses 1–2 triggers its own tactile Hebrew remedy. Against pešaʿ ('rebellion'), David cries māḥāh (H4229)—'blot out,' like wiping wet ink cleanly off a clay tablet or leather scroll. Against ʿāwōn ('twisted guilt'), he asks for kāḇas (H3526), a Piel verb borrowed from the fuller's workshop, where washermen trod stained wool hard against stone until every fiber ran bright again. Against ḥaṭṭāʾṯ ('sin'), he pleads for ṭāhēr (H2891), the priestly term declaring an unclean worshiper restored to God's sanctuary. Forgiveness in David's vocabulary is ledger-erasing, deep-laundering, and worship-restoring all at once.",
      },
      {
        heading: "Bārāʾ: Genesis 1:1 Inside a Broken Heart",
        originalScript: "לֵב טָהוֹר בְּרָא־לִי",
        dir: "rtl",
        translit: "lēḇ ṭāhôr bǝrāʾ-lî",
        strongs: "H1254",
        lens: "canonical-echo",
        body: "In verse 10, David shifts from cleaning what already exists to begging for what does not yet exist: 'Create in me a clean heart, O God.' His Qal imperative bǝrāʾ (H1254) is the exact root that opens Genesis 1:1—a verb in the Qal stem that takes only God as its subject across the entire Old Testament. Human kings can build palaces, compose songs, and pass decrees, yet not one mortal can bārāʾ a pure heart. Canonically, this cry prepares Ezekiel's promise of a brand-new heart and spirit (Ezekiel 36:26) and Paul's triumphant declaration of new creation in Christ (2 Corinthians 5:17).",
      },
      {
        heading: "Rûaḥ Nāḵôn: Anchoring a Shaky Spirit",
        originalScript: "רוּחַ נָכוֹן",
        dir: "rtl",
        translit: "rûaḥ nāḵôn",
        strongs: "H3559",
        lens: "grammar",
        body: "Paired immediately beside 'clean heart' sits David's second plea: 'renew a right (firm, steadfast) spirit within me.' The Niphal participle nāḵôn (H3559) depicts something bolted down, dependable, and unshakeable—the exact opposite of the double-minded scheming that drove David to spy from a rooftop and falsify a battle report. Notice too that 'renew' (ḥaddēš, H2318) frames repentance not as grim survival, but as returning to unguarded, faithful steadiness sustained by God's Holy Spirit (v. 11).",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        role: "Sinai Template",
        insight:
          "David's opening appeal to loving devotion, compassion, and the exact three nouns—iniquity, transgression, and sin—prays God's own self-revelation on Sinai straight back to Him.",
      },
      {
        ref: "2 Samuel 12:7–13",
        bookCode: "2SA",
        chapter: 12,
        startVerse: 7,
        endVerse: 13,
        role: "Historical Setting",
        insight:
          "Nathan's piercing 'You are that man!' strips away royal denial, yet David's blunt 'I have sinned against the LORD' meets immediate mercy even as painful earthly consequences remain.",
      },
      {
        ref: "Ezekiel 36:25–27",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 25,
        endVerse: 27,
        role: "New-Covenant Echo",
        insight:
          "Centuries later, God turns David's personal prayer into a covenant promise: sprinkling clean water, replacing hearts of stone, and putting His own Spirit within His people.",
      },
      {
        ref: "2 Corinthians 5:17",
        bookCode: "2CO",
        chapter: 5,
        startVerse: 17,
        endVerse: 17,
        role: "New Creation",
        insight:
          "Where David begged God to bārāʾ a clean heart from nothing, Paul announces that anyone in Christ already stands inside a brand-new creation.",
      },
    ],
    ancientWorldDepth: {
      headline: "No Sacrifice Covered High-Handed Betrayal",
      body: "In Israel's sacrificial Torah (Leviticus 4–5; Numbers 15:30–31), blood offerings addressed unintentional sins and negligent mistakes—there was no routine ritual tariff that could erase deliberate murder or calculated adultery. Ancient royal propaganda across Egypt and Mesopotamia routinely boasted of spotless kings who never erred; David's Psalm 51 shatters that imperial myth by putting a monarch's ugliest failure straight into Israel's public hymnal. Without a loophole sacrifice to hide behind (compare v. 16), David casts himself wholly on the merciful character of Exodus 34:6–7, trusting that brokenness before God outlasts every ritual bribe.",
    },
    faithSignificance: {
      headline: "Forgiveness Is Not a Moral Tune-Up—It Is a Resurrection Inside the Heart",
      gospelConnection:
        "Psalm 51 exposes why self-improvement religion always collapses under real guilt. Where Torah offered no easy sacrifice for David's high-handed crimes, the gospel reveals the Lamb whose blood cleanses what hyssop only symbolized (v. 7; Hebrews 9:13–14). Because Christ absorbed our rebellion, twistedness, and failure at the cross, the Father answers David's bārāʾ plea in full—forging a genuinely new heart by the Spirit.",
      whyItMatters:
        "Half-confessions breed half-peace. Naming sin accurately—pešaʿ, ʿāwōn, and ḥaṭṭāʾṯ—looks frightening until you notice that God never asks us to minimize our record in order to earn His mercy; full honesty simply opens the door wide for full recreation.",
      livingApplication:
        "Today, replace one vague apology ('I messed up') with plain-spoken confession before God—no excuses, no blame-shifting—and then pray verse 10 aloud, trusting Creator-power to renew your joy rather than your own anxious promises.",
    },
    godCharacterRecap: {
      headline: "Only Creator-Power Forgives This Deeply—And God Gladly Uses It",
      attributes: ["Mercy-Driven", "Record-Blotter", "Heart-Creator", "Joy-Restorer"],
      summary:
        "When royal guilt outstripped every Levitical ritual, David prayed Exodus 34 and Genesis 1 straight into one confession—discovering a God who erases ink, scrubs deep stains, and creates clean hearts from nothing.",
    },
    quiz: [
      {
        prompt:
          "How does Psalm 51:1–5 draw directly on Exodus 34:6–7 in the way David structures his confession?",
        options: [
          "He quotes Sinai's dietary laws to prove his ceremonial innocence before Nathan.",
          "He pairs God's loving devotion and abundant compassion with the exact triad of transgression, iniquity, and sin from Exodus 34:7.",
          "He argues that royal kings are exempt from the moral boundaries given to Moses.",
          "He demands that Sinai's covenant be replaced by Babylonian royal cleansing rites.",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Exodus 34:6–7",
        explanation:
          "David grounds bold mercy in God's own revealed character at Sinai—stacking pešaʿ, ʿāwōn, and ḥaṭṭāʾṯ right beside ḥesed and raḥămîm without softening his guilt.",
      },
      {
        prompt:
          "Why was David unable to resolve his guilt in Psalm 51 simply by multiplying routine temple sacrifices?",
        options: [
          "The Tabernacle was temporarily locked during the harvest festival.",
          "David did not own enough sheep or bulls to cover the priests' fees.",
          "Psalm 51 was composed during the Babylonian exile after the Temple was gone.",
          "Israel's Torah provided no routine sacrifice for deliberate, high-handed adultery and murder, forcing David to rely wholly on God's mercy.",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Numbers 15:30–31",
        explanation:
          "Levitical offerings covered unintentional sins, not calculated betrayal and bloodshed—so David throws himself entirely on forgiving grace rather than ritual payoff.",
      },
      {
        prompt:
          "What theological weight enters Psalm 51:10 through David's choice of the Hebrew verb bārāʾ (H1254)?",
        options: [
          "It echoes Genesis 1:1's divine-only creation verb, portraying inner renewal as a work of new creation rather than self-repair.",
          "It describes carefully repainting an old structure so outside cracks stay hidden.",
          "It is an Aramaic trade word referring strictly to paying off financial debts.",
          "It limits forgiveness to external behavior while leaving the human heart unchanged.",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "2 Corinthians 5:17",
        explanation:
          "Throughout the Old Testament, Qal bārāʾ takes only God as its subject—framing true forgiveness as miraculous inward recreation fulfilled in Christ.",
      },
    ],
    reflectionPrompt:
      "Where are you still trying to patch an old crack with stronger promises instead of asking the Creator of Genesis 1:1 to bārāʾ something brand new inside you?",
  },

  "sch-w7-psa-67-menorah": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step back to admire all seven verses of Psalm 67 together because its concentric menorah symmetry transforms Aaron's blessing over Israel into a mission anthem for every nation on earth.",
    discoveryHook:
      "Read Psalm 67 straight through and it sounds like a joyful harvest prayer—until you fold it in half like a sheet of parchment. Verse 1 mirrors verse 7 word for word ('God blesses us'); verse 2 mirrors verse 6 (the earth and its fruit); verse 3 mirrors verse 5 (an identical refrain calling all peoples to praise); and standing alone in the glowing center is verse 4, where the nations burst into glad song under God's just leadership. In the Masoretic Hebrew, the body spans seven verses and forty-nine words (7 × 7)—a verbal portrait of the Temple's golden seven-branch menorah lifting Israel's blessing outward to light up the whole world.",
    wordUnpacking: [
      {
        heading: "Aaron's Blessing Universalized: Bāraḵ & Shining Face",
        originalScript: "יְחָנֵּנוּ וִיבָרְכֵנוּ יָאֵר פָּנָיו",
        dir: "rtl",
        translit: "yǝḥānnēnû wîḇārǝḵēnû yāʾēr pānāyw",
        strongs: "H1288",
        lens: "canonical-echo",
        body: "Verse 1 intentionally echoes Aaron's priestly benediction in Numbers 6:24–25—using the exact trio of grace (ḥānan, H2603), blessing (bāraḵ, H1288), and God causing His face to shine (ʾôr, H215). Yet notice two subtle pivots. The psalm swaps the covenant name YHWH for ʾĔlōhîm, widening the stage to all humanity, and changes 'you' (singular) to 'us' (plural). More startling still is verse 2's purpose clause: Israel never asks God's face to shine on them simply for private comfort—they ask to be blessed 'so that' God's ways become visible to every tribe on earth.",
      },
      {
        heading: "Yǝšûʿāṯeḵā: Salvation Carrying the Root of Jesus",
        originalScript: "יְשׁוּעָתֶךָ",
        dir: "rtl",
        translit: "yǝšûʿāṯeḵā",
        strongs: "H3444",
        lens: "grammar",
        body: "In verse 2, Hebrew parallelism pairs God's 'ways' (derek) directly with 'Your salvation' (yǝšûʿāṯeḵā, H3444, 78×). In Scripture, salvation is never a narrow escape hatch from trouble; it is God's comprehensive deliverance rescuing fractured worlds and restoring right order. Etymologically, yǝšûʿāh shares the exact Hebrew root (y-š-ʿ) behind the name Yēšûaʿ—Jesus—who carries God's light beyond Judea straight into 'all nations' (gôyim, H1471). Grammatically, keep the distinction clear: the psalmist speaks of God's saving action generally, yet canonically the New Testament unveils that saving action embodied in a Person.",
      },
      {
        heading: "The Menorah Hinge: Just Rule & Singing Nations (v. 4)",
        originalScript: "תִּשְׁפֹּט עַמִּים מִישׁוֹר",
        dir: "rtl",
        translit: "tišpōṭ ʿammîm mîšôr",
        strongs: "H8199",
        lens: "structure",
        body: "Ancient empires trembled whenever a foreign monarch approached to judge them—judgment meant taxes, spears, and exile. Psalm 67:4 flips that dread upside down: the nations 'be glad and sing for joy' precisely because God judges (šāpaṭ, H8199) with upright fairness (mîšôr) and shepherds/guides (nāḥāh, H5148) every nation across the earth. Like the central shaft holding up all six outer branches of the golden lampstand, verse 4 teaches that true global joy only blossoms when God's impartial justice replaces corrupt human thrones.",
      },
      {
        heading: "Harvest Proof & Global Reverence (vv. 6–7)",
        originalScript: "נָתְנָה יְבוּלָהּ",
        dir: "rtl",
        translit: "nāṯǝnāh yǝḇûlāh",
        strongs: "H2981",
        lens: "structure",
        body: "Notice the verb tense shift in verse 6: 'The earth has yielded its harvest' (yǝḇûl, H2981)—a completed harvest answering the rain-and-blessing prayer of verse 1. Instead of crediting Canaanite Baal for fertile wheat fields, the psalmist points to the crop as living proof that the Creator keeps His covenant. Verse 7 immediately repeats 'God blesses us,' refusing to end on full barns: abundant blessing must always terminate in 'all the ends of the earth' standing in humble awe (yārēʾ, H3372) before Him.",
      },
    ],
    companionScriptures: [
      {
        ref: "Numbers 6:24–27",
        bookCode: "NUM",
        chapter: 6,
        startVerse: 24,
        endVerse: 27,
        role: "Priestly Source",
        insight:
          "Aaron's benediction places God's name and shining face over Israel; Psalm 67 turns that sacred priestly prayer into a lampstand shining straight out to the nations.",
      },
      {
        ref: "Genesis 12:2–3",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 2,
        endVerse: 3,
        role: "Abrahamic Charter",
        insight:
          "From day one, God's covenant promised Abraham blessing explicitly so that 'all the families of the earth' would be blessed—the exact engine humming inside Psalm 67:1–2.",
      },
      {
        ref: "Isaiah 49:6",
        bookCode: "ISA",
        chapter: 49,
        startVerse: 6,
        endVerse: 6,
        role: "Light to the Nations",
        insight:
          "God declares it is 'too small a thing' merely to restore Israel alone—appointing His Servant as a light so His salvation reaches the very ends of the earth.",
      },
      {
        ref: "Revelation 7:9–10",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
        role: "Chiasm Fulfilled",
        insight:
          "A vast multitude from every nation, tribe, people, and tongue shouts praise for salvation—the living climax of Psalm 67:3–5's repeated global refrain.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Temple Lampstand as Cosmic Mission Symbol",
      body: "Inside Israel's sanctuary stood the golden seven-branched menorah—crafted in Exodus 25 like a stylized almond tree blazing with light toward the opposite table of bread. In Jewish liturgy, Psalm 67 became famously associated with Shavuot (Pentecost) and harvest thanksgiving, and medieval Hebrew scribes literally copied its forty-nine words (mirroring the forty-nine days counting toward Pentecost) inside the silhouette of a menorah. In an ancient Near East where rival nations prayed that their own gods would crush foreigners and hoard rainfall, Israel stood on harvest day praying that God's shining face over their fields would lure every empire into joy.",
    },
    faithSignificance: {
      headline: "Every Blessing From God Is Designed as a Conduit, Never a Cul-de-Sac",
      gospelConnection:
        "Psalm 67 quietly solves the mystery of why God chose one small nation in the first place. Just as the menorah did not exist to admire its own gold branches in a dark closet, Israel was blessed to carry the Light of the world—Jesus, the embodied yǝšûʿāh—so that strangers from every continent would trade fear of judgment for glad song before the Shepherd-Judge.",
      whyItMatters:
        "Self-centered prayer stops after verse 1 ('God, bless us'). Mission-shaped prayer never drops the hinge connecting verse 1 to verse 2 ('...so that Your salvation may be known'). Whenever prosperity, peace, or wisdom arrives in a believer's life, Scripture attaches a global purpose tag.",
      livingApplication:
        "This week, practice finishing every personal prayer of petition with the words 'so that...'—asking God to turn answered prayers around your health, work, or home into visible grace for neighbors who have not yet seen His shining face.",
    },
    godCharacterRecap: {
      headline: "God Shines His Face on One People Specifically to Light Up the Entire Earth",
      attributes: ["Shining-Faced", "Just-Judge", "Global-Shepherd", "Harvest-Giver"],
      summary:
        "Shaped like the Temple's golden lampstand, Psalm 67 binds Aaronic blessing to Abrahamic mission—showing a generous God who judges fairly, guides every tribe, and multiplies praise to earth's farthest shore.",
    },
    quiz: [
      {
        prompt:
          "How does Psalm 67 reshape the priestly blessing originally spoken over Israel in Numbers 6:24–25?",
        options: [
          "It replaces praise with lament because the harvest failed during a prolonged drought.",
          "It restricts God's shining face strictly to Levitical priests standing inside the sanctuary.",
          "It turns God's grace and shining face toward Israel into a missionary bridge so His salvation becomes known to all nations.",
          "It eliminates the mention of God's blessing and focuses purely on military conquest.",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Numbers 6:24–25",
        explanation:
          "Psalm 67 borrows Aaron's exact blessing triad (grace, blessing, shining face) and immediately attaches verse 2's 'so that'—channeling blessing outward to every nation.",
      },
      {
        prompt:
          "Why does verse 4 stand as the central shaft of Psalm 67's seven-verse menorah symmetry?",
        options: [
          "Because it anchors the whole psalm in the joy of all nations under God's just judgment and faithful leadership.",
          "Because it contains the longest list of geographic place names anywhere in the Psalter.",
          "Because it warns the nations to hide silently whenever God enters His courtroom.",
          "Because it introduces a brand-new covenant promise unrelated to verses 1–3 and 5–7.",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Psalm 67:4",
        explanation:
          "Outer branches mirror symmetrically (1↔7, 2↔6, 3↔5), lifting the single middle beam: nations singing gladly because God judges uprightly and guides the earth.",
      },
      {
        prompt:
          "What subtle detail distinguishes sound exegesis of yǝšûʿāṯeḵā ('Your salvation', H3444) in Psalm 67:2?",
        options: [
          "Claiming the psalmist originally wrote the verse in Koine Greek rather than Hebrew.",
          "Ignoring the parallel term 'Your ways' and treating salvation purely as agricultural rainfall.",
          "Assuming the word refers exclusively to political independence from Babylon.",
          "Recognizing its immediate meaning as God's saving action while appreciating its shared Hebrew root with the name Yēšûaʿ (Jesus).",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Revelation 7:9–10",
        explanation:
          "Primary grammar keeps the word anchored in YHWH's delivering work; canonical perspective treasures how that exact root (y-š-ʿ) blossoms into the name and mission of Jesus.",
      },
    ],
    reflectionPrompt:
      "If God's blessing in your life is meant to act like a menorah branch rather than a private vault, who around you needs to catch a glimpse of His shining face this week?",
  },

  "sch-w7-psa-89-crisis": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the sweeping hinge of Book III—from Ethan's opening symphony of covenant faithfulness to the devastating collapse of 586 BC—to see how Scripture keeps raw grief and unshakeable promise inside the same hymn.",
    discoveryHook:
      "If you stopped reading Psalm 89 at verse 37, you would call it the most confident worship anthem in the Psalter: Ethan stacks ḥesed ('loving devotion') and ʾĕmûnāh ('faithfulness') seven times apiece, singing God's sworn oath that David's throne will shine forever like the sun and moon. Then verse 38 hits like a battering ram: 'Now, however, You have spurned and rejected him.' Book III of the Psalms intentionally closes in the rubble—a throne sullied in dust, an unanswered cry of 'Where?'—forcing Israel to look beyond fallen earthly kings to the everlasting King of Book IV.",
    wordUnpacking: [
      {
        heading: "Ḥesed & ʾĔmûnāh: Twin Pillars of the Opening Oath",
        originalScript: "חֶסֶד · אֱמוּנָה",
        dir: "rtl",
        translit: "ḥesed / ʾĕmûnāh",
        strongs: "H530",
        lens: "structure",
        body: "Before Ethan ever whispers a word of complaint, he drives two covenant nails deep into the heavens: ḥesed (H2617, loyal covenant love) and ʾĕmûnāh (H530, unwavering reliability). Each noun rings out seven times across the psalm, anchored by God's first-person decree in verses 3–4: 'I have made a covenant (bǝrîṯ, H1285) with My chosen one; I have sworn (šāḇaʿ, H7650) to David My servant.' Notice the deliberate echo of 2 Samuel 7—Ethan does not ground hope in David's military genius, but in a divine promise 'built up forever' in the skies above human tampering.",
      },
      {
        heading: "Wǝʾattāh: The Disjunctive Shockwave (v. 38)",
        originalScript: "וְאַתָּה זָנַחְתָּ",
        dir: "rtl",
        translit: "wǝʾattāh zānaḥtā",
        strongs: "H2186",
        lens: "grammar",
        body: "In Hebrew narrative and poetry, starting a clause with an explicit subject pronoun—wǝʾattāh, 'Now YOU yourself!'—creates jarring contrast. After thirty-seven verses praising what God swore to build, verse 38 points straight at God Himself: 'You have spurned and rejected' (zānaḥ, H2186). Crucially, Ethan refuses to blame random bad luck, stronger Babylonian chariots, or powerless idols. Because he trusts God is genuinely sovereign, he brings the shattered present straight to the only Throne responsible for keeping the oath.",
      },
      {
        heading: "Nēʾartāh: A Brutally Rare Verb of Renunciation (v. 39)",
        originalScript: "נֵאַרְתָּה בְּרִית",
        dir: "rtl",
        translit: "nēʾartāh bǝrîṯ",
        strongs: "H5010",
        lens: "grammar",
        body: "BSB renders verse 39 'You have renounced the covenant with Your servant and sullied his crown in the dust.' The Piel verb nēʾartāh (H5010) occurs only twice in the entire Old Testament—right here and in Lamentations 2:7, where Jeremiah watches Babylon burn the Temple altar and sanctuary to ash. Paired with 'sullied/profaned' (ḥālal, H2490) and 'crown' (nēzer, H5145, denoting consecrated royal dignity), the line sounds almost blasphemous—proving Israel's worship refuses fake optimism when history contradicts God's promises.",
      },
      {
        heading: "The Canonical Hinge & Unbroken Doxology (vv. 49–52)",
        originalScript: "בָּרוּךְ יְהוָה לְעוֹלָם",
        dir: "rtl",
        translit: "bārûḵ YHWH lǝʿôlām",
        strongs: "H1285",
        lens: "canonical-echo",
        body: "Verse 49 dares to ask out loud, 'Where, O Lord, is Your loving devotion of old?'—reusing the exact covenant nouns from verses 1–4. No heavenly voice answers inside Psalm 89. Instead, verse 52 seals both the psalm and all of Book III with a raw, stubborn doxology: 'Blessed be the LORD forever! Amen and amen.' Editors of the Psalter deliberately placed this unanswered cliffhanger right before Book IV (Psalms 90–106), where Moses answers exile ('Lord, You have been our dwelling place') and the 'LORD reigns' hymns (Psalms 93–99) lift eyes above the rubble.",
      },
    ],
    companionScriptures: [
      {
        ref: "2 Samuel 7:12–16",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 12,
        endVerse: 16,
        role: "Original Promise",
        insight:
          "Nathan's oracle promises David an everlasting house, kingdom, and throne—the exact covenant pledge Ethan replays with aching memory in Psalm 89.",
      },
      {
        ref: "Lamentations 2:6–7",
        bookCode: "LAM",
        chapter: 2,
        startVerse: 6,
        endVerse: 7,
        role: "Sole Lexical Twin",
        insight:
          "Contains the only other Old Testament use of nāʾar ('renounced/abhorred', H5010), tying Psalm 89:39 squarely to the terrifying collapse of Jerusalem in 586 BC.",
      },
      {
        ref: "Psalm 90:1–2",
        bookCode: "PSA",
        chapter: 90,
        startVerse: 1,
        endVerse: 2,
        role: "Book IV Answer",
        insight:
          "Turning a single page past the fallen crown opens Moses' prayer: even when temples burn and thrones vanish, the eternal God Himself remains His people's refuge.",
      },
      {
        ref: "Luke 1:32–33",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 32,
        endVerse: 33,
        role: "Promise Fulfilled",
        insight:
          "After six centuries of silence over David's empty throne, Gabriel finally answers Ethan's question: Jesus receives the throne of David, and His kingdom will never end.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Crisis of 586 BC and the Death of a Dynasty",
      body: "In the ancient Near East, the fall of a capital city typically meant one devastating verdict: the local god had been defeated or had divorced his king forever. When Nebuchadnezzar burned Jerusalem's Temple, blinded King Zedekiah, and dragged David's line in chains to Babylon, Judah faced an existential theological earthquake. Other empires wrote dirges blaming fickle gods or abandoning them for the conqueror's pantheon. Israel's Psalter did something radically bolder—preserving Ethan's agonizing accusation inside sacred liturgy while insisting that Yahweh still held sole authority over history, keeping hope alive for an heir no empire could topple.",
    },
    faithSignificance: {
      headline: "God Does Not Edit Honest Lament Out of His Hymnbook",
      gospelConnection:
        "Psalm 89 is Good Friday written six hundred years early. When God's anointed Son hung crowned with thorns outside Jerusalem, every promise of 2 Samuel 7 looked sullied in the dust—yet Easter answered Ethan's 'Where is Your loving devotion?' forever. God never broke His covenant; He kept it at a cost deeper than any mortal king could imagine, raising David's true Son to an unshakeable throne.",
      whyItMatters:
        "Shallow faith pretends tragedy does not hurt, while cynicism walks out the door at the first broken expectation. Psalm 89 trains believers in a third, sturdier posture: hold God fiercely to His own promises, pour out unfiltered grief directly to Him, and still finish with 'Amen and amen' before the rescue arrives.",
      livingApplication:
        "Bring one painful, unanswered 'Where?' into prayer without dressing it up in polite religious clichés—then end that honest conversation by echoing verse 52, affirming that God's covenant remains trustworthy even while the timeline stays hidden.",
    },
    godCharacterRecap: {
      headline: "Unfiltered Protest Meets Unbreakable Covenant Faithfulness",
      attributes: ["Promise-Bound", "Lament-Welcoming", "Forever-Sovereign", "Heir-Raiser"],
      summary:
        "Closing Book III in the dust of 586 BC, Psalm 89 proves biblical faith never hides dissonance—it wrestles openly with God's promises until the risen Son of David crowns the rubble with praise.",
    },
    quiz: [
      {
        prompt:
          "How does Psalm 89's sole Old Testament lexical parallel for nēʾartāh (H5010, v. 39) illuminate its setting?",
        options: [
          "It also appears in Lamentations 2:7, tying verse 39 directly to the devastation of Jerusalem and the sanctuary in 586 BC.",
          "It describes joyful wedding celebrations during Solomon's temple dedication.",
          "It is borrowed from Genesis 1:2 to depict quiet waters before creation week.",
          "It refers exclusively to an agricultural blight that ruined Judah's vineyards.",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Lamentations 2:7",
        explanation:
          "Nāʾar (H5010) occurs only twice in Scripture—Psalm 89:39 and Lamentations 2:7—both grieving the day God's judgment appeared to shatter His own covenant signs.",
      },
      {
        prompt:
          "Why did the editors of the Psalter leave Psalm 89 unanswered at the very end of Book III?",
        options: [
          "Because the concluding scroll fragment containing verse 53 was accidentally lost in medieval Europe.",
          "Because David personally instructed singers to remove all royal promises during the exile.",
          "Because the unanswered Davidic crisis sets up Book IV (Psalms 90–106), shifting hope to Moses' eternal refuge and YHWH's direct kingship.",
          "Because Israel permanently rejected the hope of any future Messianic king after 586 BC.",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Psalm 90:1–2",
        explanation:
          "Macro-structure matters: Book III ends with a fallen human throne so Book IV can anchor faith in the everlasting God who reigns above every empire.",
      },
      {
        prompt:
          "What surprising act closes Psalm 89 in verse 52 despite no earthly reversal of the crisis yet?",
        options: [
          "A solemn curse pronounced over the Davidic tribe for failing to protect Jerusalem.",
          "An unbroken doxology—'Blessed be the LORD forever! Amen and amen'—clinging to God's character before seeing the fulfillment.",
          "A petition asking Egypt's pharaoh to install a rival king on Mount Zion.",
          "A command canceling all future singing of 2 Samuel 7 inside the synagogue.",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Luke 1:32–33",
        explanation:
          "Ethan refuses either fake denial or faithless resignation—praising God straight from the ashes until Christ claims David's eternal throne in Luke 1:32–33.",
      },
    ],
    reflectionPrompt:
      "What promise from God feels dusty or delayed in your life right now, and how can you hold both honest questioning and quiet 'Amen and amen' together tonight?",
  },

  "sch-psa-110-neum": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine every syllable of four dense verses—the most frequently quoted Old Testament passage in the New Testament—where a heavenly oracle fuses royal throne and Melchizedekian altar forever.",
    discoveryHook:
      "Count how often New Testament writers reach for Psalm 110 and the tally leaves every other Old Testament chapter far behind—echoed or quoted more than twenty-five times across Gospels, Acts, Romans, 1 Corinthians, Ephesians, Hebrews, and 1 Peter. Why did this tiny seven-verse psalm electrify the apostles? Look closely at verse 1: King David suddenly steps into the shoes of a throne-room prophet, overhearing YHWH issue a formal oracle to a mysterious figure David himself calls 'my Lord'—inviting him to sit at God's own right hand and serve as an eternal priest.",
    wordUnpacking: [
      {
        heading: "Nǝʾum YHWH: Heavenly Throne-Room Eavesdropping",
        originalScript: "נְאֻם יְהוָה",
        dir: "rtl",
        translit: "nǝʾum YHWH",
        strongs: "H5002",
        lens: "grammar",
        body: "Psalm 110 does not open with 'Sing to the LORD' or 'Give thanks.' It begins with nǝʾum YHWH (H5002, 376×)—the solemn prophetic oracle formula almost exclusively reserved for direct divine speech ('declares the LORD'). By using it here, David indicates he is not inventing patriotic court poetry; he is relaying a heavenly decree spoken directly inside God's council. That single phrase explains why Jesus later says David spoke 'by the Spirit' (Mark 12:36) when uttering these words.",
      },
      {
        heading: "Laʾăḏōnî: Unpointed Text, MT Pointing & Jesus' Riddle",
        originalScript: "לַאדֹנִי",
        dir: "rtl",
        translit: "laʾăḏōnî",
        strongs: "H113",
        lens: "grammar",
        body: "Honest exegesis pays close attention to Hebrew vowels. The Masoretic Text points the second noun as laʾăḏōnî ('to my lord,' from ʾāḏôn, H113), using the standard vowel pattern for a human superior—distinct from ʾĂḏōnāy (reserved solely for God). Yet notice the explosive tension right inside the syntax: even a human-sounding title cannot stay ordinary when this ruler is David's own descendant AND is invited to sit at YHWH's right hand (yāmîn, H3225)—the seat of shared royal authority, never given to angels (Hebrews 1:13). When the Greek Septuagint translated both nouns as kyrios ('Lord'), it sharpened the riddle Jesus pressed on the Pharisees in Matthew 22:41–46.",
      },
      {
        heading: "Šēḇ Lîmînî: Enthroned First, Enemies Subdued Second",
        originalScript: "שֵׁב לִימִינִי",
        dir: "rtl",
        translit: "šēḇ lîmînî",
        strongs: "H3427",
        lens: "structure",
        body: "Verse 1 sketches a deliberate two-stage victory. First comes the imperative šēḇ ('Sit!,' from yāšaḇ, H3427)—signaling finished honor and active rule right now, not passive waiting. Only alongside that seated reign does YHWH steadily turn hostile powers into a footstool (compare Joshua 10:24, where conquering commanders placed feet on defeated kings' necks). Verses 2–3 zoom in on how this scepter (maṭṭēh, H4294) extends out of Zion 'in the midst of Your enemies,' accompanied by willing volunteers dressed in holy splendor—precisely the 'already reigning / not yet fully finished' timeline Paul unpacks in 1 Corinthians 15:25.",
      },
      {
        heading: "An Irrevocable Oath: Melchizedek's Eternal Priest (v. 4)",
        originalScript: "וְלֹא יִנָּחֵם · כֹּהֵן לְעוֹלָם",
        dir: "rtl",
        translit: "wǝlōʾ yinnāḥēm / kōhēn lǝʿôlām",
        strongs: "H5162",
        lens: "canonical-echo",
        body: "Verse 4 delivers a second heavenly bomb: 'The LORD has sworn (šāḇaʿ, H7650) and will not change His mind (lōʾ yinnāḥēm, H5162).' Under Israel's Torah, royalty belonged strictly to Judah while priesthood belonged strictly to Levi—King Uzziah was struck with leprosy just for grabbing an incense censer (2 Chronicles 26:16–21). Yet God locks both offices together in one ruler 'in the order of Melchizedek' (malkî-ṣedeq, H4442)—the mysterious Genesis 14 king-priest of Salem who blessed Abraham centuries before Aaron existed. Because it rests on an unbreakable divine oath, Hebrews 7:20–25 celebrates a priesthood that never retires and never dies.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 14:18–20",
        bookCode: "GEN",
        chapter: 14,
        startVerse: 18,
        endVerse: 20,
        role: "Melchizedek Source",
        insight:
          "Out of nowhere steps the king of Salem and priest of God Most High—offering bread and wine, blessing Abraham, and receiving a tithe long before Levi was born.",
      },
      {
        ref: "Matthew 22:41–46",
        bookCode: "MAT",
        chapter: 22,
        startVerse: 41,
        endVerse: 46,
        role: "Jesus' Question",
        insight:
          "Jesus silences His critics with one surgical observation from Psalm 110:1: if the Messiah is merely David's human son, why does David address him as 'my Lord'?",
      },
      {
        ref: "Acts 2:32–36",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 32,
        endVerse: 36,
        role: "Pentecost Proof",
        insight:
          "Peter uses Psalm 110:1 on Pentecost to explain the outpoured Spirit: David never ascended to heaven, yet the risen Jesus genuinely sat down at God's right hand.",
      },
      {
        ref: "Hebrews 7:20–25",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 20,
        endVerse: 25,
        role: "Eternal Intercessor",
        insight:
          "Unpacks verse 4's sworn oath: unlike dying Levitical priests, Jesus holds a permanent priesthood and always lives to intercede for those drawing near to God.",
      },
    ],
    ancientWorldDepth: {
      headline: "Footstools, Right Hands, and Ancient Royal Coronations",
      body: "Reliefs from Egypt and Assyria literally show enthroned monarchs resting their sandals on carved footstools inscribed with enemy captives—symbolizing total, settled dominance. Standing at a king's right hand belonged exclusively to the co-regent or supreme confidant wielding full royal seal authority. In Israel, strict separation between throne and altar prevented monarchs from acting like pagan god-kings; only outside the Mosaic line—in Jerusalem's pre-Israelite past with Melchizedek—did king and priest unite cleanly. Psalm 110 takes familiar coronation imagery and stretches it far beyond any mortal Davidic successor.",
    },
    faithSignificance: {
      headline: "Your King Sits Unthroned by Nothing—And He Intercedes as Your Priest Forever",
      gospelConnection:
        "Psalm 110:1–4 answers the two deepest crises of human existence inside one oracle. We need a King strong enough to conquer evil, death, and hostility (v. 1), and we need a Priest tender and spotless enough to bring guilty people home to God (v. 4). In Christ's ascension, those two seats become one: the pierced Lamb sits at the Father's right hand right now, ruling while every enemy still resists and interceding without a single pause.",
      whyItMatters:
        "Too many Christians live as though Christ is either pacing nervously waiting to win (forgetting He is already seated) or too lofty to notice weak sinners (forgetting He is a permanent Priest). Psalm 110 cures both anxieties simultaneously.",
      livingApplication:
        "When headlines rattle you or shame whispers that you have finally exhausted God's patience, remember both halves of Psalm 110: your Lord is seated securely above every rival power, and God swore an unbreakable oath that your Advocate will never clock out.",
    },
    godCharacterRecap: {
      headline: "God Swore One Unchangeable Oath: Our Reigning King Serves Forever as Our Priest",
      attributes: ["Oracle-Speaker", "Right-Hand-Enthroner", "Oath-Keeper", "Forever-Priest"],
      summary:
        "Overheard inside heaven's council, Psalm 110 joins Judah's scepter to Melchizedek's altar under an irrevocable divine oath—fulfilled cleanly in the ascended Jesus.",
    },
    quiz: [
      {
        prompt:
          "What does the Masoretic pointing distinction in Psalm 110:1 (laʾăḏōnî vs. ʾĂḏōnāy) teach careful readers?",
        options: [
          "That David accidentally confused two unrelated kings while writing during wartime.",
          "That Psalm 110 contains no messianic implication beyond an ordinary palace celebration.",
          "That the Hebrew text originally read 'Melchizedek' in place of YHWH inside verse 1.",
          "Even though laʾăḏōnî ('my lord', H113) differs from the divine title ʾĂḏōnāy, seating this figure at YHWH's right hand creates a startling tension fulfilled in the divine-human Messiah.",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Matthew 22:41–46",
        explanation:
          "Careful exegesis never blurs laʾăḏōnî and ʾĂḏōnāy; honoring the pointing actually sharpens the awe of seeing David's superior invited onto YHWH's own throne.",
      },
      {
        prompt:
          "Why was the combination of king and priest in Psalm 110:4 so radical inside Israel's Torah framework?",
        options: [
          "Because Israel had eliminated all priests before King David moved the ark to Jerusalem.",
          "Because Israel's Law separated Judah's royal throne from Levi's altar—making Melchizedek's dual office uniquely suited to an oath-sworn Messiah.",
          "Because Levitical priests routinely served as standing military generals in battle.",
          "Because the book of Hebrews abolished Melchizedek's order in favor of Aaron's sons.",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Hebrews 7:20–25",
        explanation:
          "Kings from Judah dared not approach the incense altar (cf. 2 Chr 26); only an oath-sworn priest in Melchizedek's older order permanently unites both offices in Jesus.",
      },
      {
        prompt:
          "How does Paul draw on the two-stage grammar of Psalm 110:1 in 1 Corinthians 15:25?",
        options: [
          "By claiming Christ refuses to begin reigning until the very end of human history.",
          "By treating enemies as an allegorical picture of ancient Israel's harvest seasons.",
          "By showing Christ is already seated and reigning right now, progressively placing every enemy—including death—under His feet.",
          "By replacing Psalm 110's royal scepter entirely with Greek philosophical virtue.",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "1 Corinthians 15:25",
        explanation:
          "The imperative 'Sit at My right hand' establishes present enthronement while the footstool clause unfolds across history until death itself is defeated.",
      },
    ],
    reflectionPrompt:
      "Which half of Psalm 110 do you need to lean on most today—the unshakeable King already seated above every enemy, or the oath-sworn Priest still interceding for you?",
  },

  "sch-w6-psa-118-pinnah": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside five unforgettable lines from the final hymn Jesus sang on Passover night—where a discarded stone crowns the temple and 'Hosanna!' bursts out as a desperate cry for instant rescue.",
    discoveryHook:
      "On the night He was betrayed, Jesus walked out toward the Garden of Gethsemane singing Psalm 118—the grand finale of the Egyptian Hallel (Psalms 113–118). Pause over just five verses and Passion Week snaps into electric focus. Five days earlier, crowds waved palm branches shouting 'Hosanna,' a Hebrew plea that never meant polite applause—it meant 'Please, save us NOW!' And right beside it sits the most-quoted stone in the entire New Testament: the builders' rejected scrap promoted straight to 'head of the corner,' locking God's entire house together.",
    wordUnpacking: [
      {
        heading: "Rōʾš Pinnāh: Cornerstone, Capstone & Rejected Scrap",
        originalScript: "רֹאשׁ פִּנָּה",
        dir: "rtl",
        translit: "rōʾš pinnāh",
        strongs: "H6438",
        lens: "grammar",
        body: "Verse 22's celebrated phrase combines rōʾš (H7218, 'head/chief') with pinnāh (H6438, 'corner/angle,' 29×). Scholars note the Hebrew stays productively open to two towering architectural images: either the massive foundation cornerstone squaring perpendicular temple walls, or the crowning keystone locking an overhead archway in place (compare LXX kephalē gōnias). Notice the verb describing experts' verdict: māʾas (H3988) means 'spurn, treat as worthless refuse.' Ironically, the very stone the masonry inspectors tossed onto the rubble pile becomes the sole load-bearing piece keeping the whole building standing.",
      },
      {
        heading: "Niplāʾṯ: A Feminine Marvel Beyond Human Engineering",
        originalScript: "נִפְלָאת בְּעֵינֵינוּ",
        dir: "rtl",
        translit: "niplāʾṯ bǝʿênênû",
        strongs: "H6381",
        lens: "grammar",
        body: "Read verse 23 right behind the rejected stone: 'This is from the LORD, and it is marvelous (niplāʾṯ) in our eyes.' In Hebrew, the feminine Niphal participle niplāʾṯ (from miracle root pālāʾ, H6381) often behaves like a neuter summary pointing back to the entire astonishing reversal—how God took human rejection and turned it into His crowning triumph. That exact reversal becomes Peter's defense before the Sanhedrin in Acts 4:11: 'This Jesus is the stone you builders rejected, which has become the cornerstone!'",
      },
      {
        heading: "Hôšîʿāh Nnāʾ: Behind 'Hosanna!' Lies Urgent Rescue",
        originalScript: "הוֹשִׁיעָה נָּא",
        dir: "rtl",
        translit: "hôšîʿāh nnāʾ",
        strongs: "H3467",
        lens: "canonical-echo",
        body: "Modern worship songs often treat 'Hosanna!' as a cheerful synonym for 'Hallelujah!' Listen to its raw Hebrew bones in verse 25: hôšîʿāh is the Hiphil imperative of yāšaʿ (H3467, 'save, deliver'—same root as Jesus), intensified by the pleading particle nāʾ (H4994, 'please, we beg you!'). Literally, it cries: 'Please, SAVE us right now!' Over time, joyful pilgrims at the Feast of Tabernacles and on Palm Sunday turned that urgent plea into an acclamation greeting the Messiah (G5614, Mark 11:9)—unknowingly voicing the exact rescue Jesus would accomplish five days later on a cross.",
      },
      {
        heading: "Bārûḵ Habbāʾ: Entering the House in God's Name (v. 26)",
        originalScript: "בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה",
        dir: "rtl",
        translit: "bārûḵ habbāʾ bǝšēm YHWH",
        strongs: "H1288",
        lens: "structure",
        body: "Originally, Temple priests chanted verse 26 from the courtyard to welcome arriving pilgrim processions: 'Blessed is he who comes in the name of the LORD!' (bārûḵ habbāʾ). Notice the striking grammar: singular 'he who comes' answers the collective prayer of verse 25 ('save us')—anticipating a single champion arriving under YHWH's authority. Jesus Himself quotes verse 26 on the eve of the cross (Matthew 23:39), tying Israel's ultimate homecoming directly to welcoming Him by name.",
      },
    ],
    companionScriptures: [
      {
        ref: "Matthew 21:42–44",
        bookCode: "MAT",
        chapter: 21,
        startVerse: 42,
        endVerse: 44,
        role: "Jesus in the Temple",
        insight:
          "Standing inside the very stone courts built by Herod's masons, Jesus cites Psalm 118:22–23 directly against religious leaders plotting to discard Him.",
      },
      {
        ref: "Mark 11:9–10",
        bookCode: "MRK",
        chapter: 11,
        startVerse: 9,
        endVerse: 10,
        role: "Palm Sunday Shout",
        insight:
          "Crowds carpet the road reciting Psalm 118:25–26 verbatim—shouting Hosanna ('Save now!') to the coming King riding on a humble colt.",
      },
      {
        ref: "Acts 4:10–12",
        bookCode: "ACT",
        chapter: 4,
        startVerse: 10,
        endVerse: 12,
        role: "Apostolic Defense",
        insight:
          "Boldly confronting the exact council that condemned Jesus, Peter identifies them as the builders—and declares no other stone under heaven offers salvation.",
      },
      {
        ref: "1 Peter 2:6–7",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 6,
        endVerse: 7,
        role: "Living Temple",
        insight:
          "Peter weaves Isaiah 28:16 together with Psalm 118:22, calling believers 'living stones' aligned tightly onto the chosen, precious cornerstone.",
      },
    ],
    ancientWorldDepth: {
      headline: "Herodian Megaliths and the Egyptian Hallel Liturgy",
      body: "Modern archaeology at Jerusalem's southwest Temple corner reveals Herodian foundation ashlars carved with flawless precision—the largest weighing well over 80 to 100 tons—anchoring massive perpendicular walls without mortar. Every inspector knew how disastrous a crooked cornerstone would be. Meanwhile, during Passover and Tabernacles, pilgrims marched inside those walls singing Psalms 113–118 while waving willow and palm branches (lulavim) specifically during Psalm 118:25's 'Save us now!' Imagine Jesus singing verse 24 ('This is the day that the LORD has made') with His disciples right before stepping across the Kidron Valley toward Gethsemane.",
    },
    faithSignificance: {
      headline: "Human Rejection Never Derailed God's Blueprint—It Became the Foundation",
      gospelConnection:
        "Across all six New Testament citations of Psalm 118:22, one bold conviction pulses unmistakably: the cross was not Plan B scrambled together after Israel's leaders failed. God took the stone expert builders threw away—His mocked, crucified Son—and promoted Him through the resurrection straight into the decisive cornerstone of a global temple filled with living stones.",
      whyItMatters:
        "When you feel overlooked, rejected, or disqualified by credentialed gatekeepers, Psalm 118:22–23 reminds you whose masonry inspection carries the final verdict. God delights in building His greatest marvels from stones the world tossed aside.",
      livingApplication:
        "Next time you sing 'Hosanna,' let it carry the honest urgency of Psalm 118:25—praying 'Lord, save us right now' for one specific broken situation, trusting the Day the LORD has made (v. 24) still belongs wholly to the risen Cornerstone.",
    },
    godCharacterRecap: {
      headline: "The Stone the Experts Threw Away Became Heaven's Load-Bearing Anchor",
      attributes: ["Cornerstone-Chooser", "Marvel-Worker", "Rescue-Now-God", "House-Builder"],
      summary:
        "Sung by Jesus on the walk to Gethsemane, Psalm 118:22–26 turns an urgent pilgrim cry ('Save us now!') into Easter's signature reversal: human rejection crowned as God's marvelous foundation.",
    },
    quiz: [
      {
        prompt:
          "What urgent meaning lies inside the Hebrew imperative behind 'Hosanna' (hôšîʿāh nnāʾ, Ps 118:25)?",
        options: [
          "A formal liturgical command inviting priests to lock the outer temple gates.",
          "A desperate yet hopeful plea meaning 'Please, save us right now!' combining yāšaʿ with the entreaty particle nāʾ.",
          "A victory slogan celebrating King David's defeat of the Philistine garrison.",
          "A Hebrew agricultural blessing asking for calm weather during barley harvest.",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Mark 11:9–10",
        explanation:
          "Far from polite cheering, Palm Sunday's 'Hosanna!' echoed Psalm 118:25's raw cry for immediate rescue—answered supremely five days later at the cross.",
      },
      {
        prompt:
          "How do Matthew 21:42, Acts 4:11, and 1 Peter 2:7 all harness the irony of Psalm 118:22?",
        options: [
          "They show that humanity's rejection of Jesus did not ruin God's plan—instead, God made the rejected One the decisive Cornerstone.",
          "They argue that Herod's massive Jerusalem temple walls needed immediate architectural repairs.",
          "They restrict the stone metaphor exclusively to Old Testament kings prior to the exile.",
          "They treat the builders' rejection as a permanent obstacle ending God's covenant promises.",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Acts 4:10–12",
        explanation:
          "Every New Testament author reading Psalm 118:22 marvels at God's upside-down architecture: the tossed-aside Messiah holds the entire new temple together.",
      },
      {
        prompt:
          "What dual nuance does Hebrew rōʾš pinnāh ('head of the corner', H7218 + H6438) preserve across ancient translations?",
        options: [
          "Either a decorative garden statue or a polished silver plaque above the gate.",
          "A temporary scaffolding beam removed once the outer walls dried.",
          "A simple doorway step worn smooth by generations of entering pilgrims.",
          "Either the load-bearing foundation cornerstone squaring the walls or the crowning keystone locking an arch.",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "1 Peter 2:6–7",
        explanation:
          "Both corner foundation stone and archway capstone highlight the single indispensable stone without which the whole house collapses.",
      },
    ],
    reflectionPrompt:
      "Where in your life do you need to drop polite religious phrasing and pray an unfiltered hôšîʿāh nnāʾ—'Lord, save us right now!'—before the Cornerstone?",
  },

  "sch-w7-psa-139-raqam": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We read verses 1–16 as one seamless portrait of loving omniscience—discovering that David borrows a rare Tabernacle embroidery verb to declare every human body woven like sacred sanctuary art.",
    discoveryHook:
      "People often treat Psalm 139 like a cold philosophy lecture on divine attributes—omniscience, omnipresence, omnipotence—until they inspect David's Hebrew verbs. God does not watch life through a distant security camera; He tunnels down like a miner searching ore (ḥāqar, v. 1), presses His hand affectionately upon David (v. 5), lights up midnight like noon (v. 12), and then in verse 15 reaches for ruqqamtî—a rare embroidery verb almost exclusively reserved in Exodus for weaving the multicolored curtains of the Tabernacle. Before you ever took one breath, God was dressing hidden darkness with sanctuary craftsmanship.",
    wordUnpacking: [
      {
        heading: "Ḥāqar & Yāḏaʿ: Exhaustive Mining Meets Intimate Love (v. 1)",
        originalScript: "חֲקַרְתַּנִי וַתֵּדָע",
        dir: "rtl",
        translit: "ḥăqartanî wattēḏāʿ",
        strongs: "H2713",
        lens: "grammar",
        body: "Psalm 139 opens with two interlocking verbs: 'O LORD, You have searched me (ḥāqar, H2713, 27×) and known me (yāḏaʿ, H3045).' Elsewhere in Scripture, ḥāqar describes explorers tunneling deep into darkness to prospect precious ore (Job 28:3) or investigators probing a hard legal case until nothing stays hidden (Deuteronomy 13:14). Pairing that rigorous verb with covenantal yāḏaʿ ('to know intimately') strips away paranoia: God never digs through David's soul to build a prosecution file—He searches deeply to hold every word before it even reaches the tongue (v. 4).",
      },
      {
        heading: "Light & Darkness Identical to God (vv. 11–12)",
        originalScript: "כַּחֲשֵׁיכָה כָּאוֹרָה",
        dir: "rtl",
        translit: "kaḥăšêḵāh kāʾôrāh",
        strongs: "H2822",
        lens: "structure",
        body: "After tracing heaven, Sheol, and the sea's farthest horizon (vv. 7–10), David tests one last hiding place: midnight itself. Hebrew creates an unforgettable rhyme in verse 12: kaḥăšêḵāh kāʾôrāh—'like darkness, like light' (from ḥōšeḵ, H2822, and ʾôr, H216). Notice how the psalmist reverses Genesis 1:4's separation of light from darkness into a quiet promise of presence: nothing in our gloom blinds the Maker. Even inside sleepless grief or hidden shame, God sees cleanly without squinting.",
      },
      {
        heading: "Niplēʾṯî & Pālāʾ: Signature Miracle Work (v. 14)",
        originalScript: "נִפְלֵיתִי · נִפְלָאִים",
        dir: "rtl",
        translit: "niplēʾṯî / niplāʾîm",
        strongs: "H6381",
        lens: "grammar",
        body: "Verse 14 weaves together two closely linked Hebrew roots evoking extraordinary wonder: niplēʾṯî (from pālāh, H6395, 'set apart wonderfully/marvelously') and niplāʾîm (from pālāʾ, H6381, 'miraculous works'). Pālāʾ is the exact word family Scripture uses for the parting of the Red Sea and the Angel of the LORD's astonishing name in Judges 13:18. David does not compliment himself with shallow self-esteem; he turns awe straight back into worship—'I praise You!'—because human personhood bears God's signature marvel.",
      },
      {
        heading: "Ruqqamtî: The Tabernacle Weaver Verb (v. 15)",
        originalScript: "רֻקַּמְתִּי",
        dir: "rtl",
        translit: "ruqqamtî",
        strongs: "H7551",
        lens: "canonical-echo",
        body: "Here sits the crown jewel of the passage: 'when I was woven together (ruqqamtî, Pual passive of rāqam, H7551) in the depths of the earth.' Across the entire Old Testament, rāqam appears just nine times—and virtually every single other occurrence in Exodus describes master artisans embroidering multicolored linen for the Tabernacle entrance (Exodus 26:36), courtyard gate (27:16), and high priest's sash (28:39). Paired beside 'depths of the earth' (a poetic image for the concealed womb), David silently frames every human body as a living sanctuary hand-stitched by God.",
      },
      {
        heading: "Gōlem: A True Hapax of Unborn Worth (v. 16)",
        originalScript: "גָּלְמִי",
        dir: "rtl",
        translit: "gālmî",
        strongs: "H1564",
        lens: "grammar",
        body: "Verse 16 adds a true Old Testament hapax legomenon—gōlem (H1564, occurring literally once in Scripture). Derived from the verb 'to wrap up or fold together' (compare Elijah folding his cloak in 2 Kings 2:8), gōlem describes an unformed, rolled-up embryonic bundle before eyes, limbs, or speech take shape. Yet even at that invisible starting point, God's eyes already rest affectionately on the whole story—with every allotted day inscribed inside His scroll before a single sunrise begins.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 26:36–37",
        bookCode: "EXO",
        chapter: 26,
        startVerse: 36,
        endVerse: 37,
        role: "Sanctuary Parallel",
        insight:
          "Uses the rare verb rāqam (H7551) for the blue, purple, and scarlet embroidered curtain guarding God's Tabernacle—the exact artisan word David applies to embryonic formation.",
      },
      {
        ref: "Job 10:8–12",
        bookCode: "JOB",
        chapter: 10,
        startVerse: 8,
        endVerse: 12,
        role: "Shared Womb Imagery",
        insight:
          "Long before David, Job marvelled that God's own hands shaped him like clay, clothed him with skin and flesh, and knitted him together with bones and sinews.",
      },
      {
        ref: "Jeremiah 1:5",
        bookCode: "JER",
        chapter: 1,
        startVerse: 5,
        endVerse: 5,
        role: "Known Before Birth",
        insight:
          "God tells young Jeremiah he was known, consecrated, and appointed before ever leaving the womb—echoing Psalm 139:16's scroll of days written in advance.",
      },
      {
        ref: "1 Corinthians 6:19–20",
        bookCode: "1CO",
        chapter: 6,
        startVerse: 19,
        endVerse: 20,
        role: "Living Sanctuary",
        insight:
          "Turns Psalm 139:15's subtle embroidery echo into blazing New Testament reality: every redeemed human body truly serves as a temple of the Holy Spirit.",
      },
    ],
    ancientWorldDepth: {
      headline: "Ancient Textiles, Sacred Dignity, and Unwanted Children",
      body: "In the ancient Mediterranean world, dyed multicolored embroidery (rāqam) stood among the costliest luxuries known—requiring rare purple dyes from Phoenician sea snails and master weavers whose work adorned only palaces and sanctuaries. Meanwhile, in surrounding cultures where infants could be legally discarded or exposed on hillsides if deemed weak or inconvenient, human worth depended entirely on utility, wealth, or status. Psalm 139:13–16 detonates that hierarchy: dignity begins before utility, before strength, and before a single human eye ever lays sight on the child.",
    },
    faithSignificance: {
      headline: "The Same Weaver Who Dressed the Tabernacle Embroidered You in Secret",
      gospelConnection:
        "Psalm 139's sanctuary metaphor reaches its breathtaking climax in the Incarnation—when the eternal Word stepped into a human womb, knit together silently beneath Mary's heart so He could redeem every broken, scarred image-bearer. Because Christ paid the highest price for woven humanity at the cross, Paul can call our very bodies temples of the living Spirit (1 Corinthians 6:19).",
      whyItMatters:
        "Shame thrives on believing you are either unseen ('nobody knows my dark night') or accidental ('I am flawed scrap'). Psalm 139 demolishes both lies in sixteen verses: you are thoroughly mined, safely held even at midnight, and embroidered with miraculous sanctuary dignity.",
      livingApplication:
        "Look in the mirror—and at one person who frustrated you today—and consciously trade criticism for the sanctuary label ruqqamtî: both of you are hand-stitched works of God's own embroidery, worthy of reverence and gentle care.",
    },
    godCharacterRecap: {
      headline: "Thoroughly Known, Never Hidden, and Embroidered Like God's Own Sanctuary",
      attributes: ["Loving-Searcher", "Midnight-Seer", "Miracle-Maker", "Master-Weaver"],
      summary:
        "From bedrock mining (ḥāqar) to Tabernacle needlework (rāqam) to the unformed gōlem, Psalm 139 reveals a God whose exhaustive knowledge wraps fragile lives in fierce, tender craftsmanship.",
    },
    quiz: [
      {
        prompt:
          "Which Old Testament craft illuminates David's choice of the rare verb ruqqamtî (rāqam, H7551) in Psalm 139:15?",
        options: [
          "Carving monumental stone obelisks along royal desert highways.",
          "Forging iron plowshares and bronze spears inside military foundries.",
          "Embroidering multicolored curtains and priestly sashes for the Tabernacle in Exodus 26–28.",
          "Baking daily barley loaves inside village courtyard clay ovens.",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Exodus 26:36–37",
        explanation:
          "Rāqam occurs only 9× in Scripture, predominantly describing ornate Tabernacle textiles—framing human formation in the womb as sacred sanctuary artistry.",
      },
      {
        prompt:
          "What does the Old Testament hapax legomenon gōlem (H1564) literally describe in Psalm 139:16?",
        options: [
          "A finished silver coin stamped with the king's official royal profile.",
          "A heavy leather scroll case protecting Torah manuscripts during travel.",
          "A watchtower bell rung by sentries whenever enemies approach at dusk.",
          "An unformed, rolled-up embryonic form already treasured by God's eyes before one day unfolds.",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Jeremiah 1:5",
        explanation:
          "Appearing only once in the Hebrew Bible (from the root 'to fold/roll up'), gōlem affirms God's intimate attention from the very earliest stage of life.",
      },
      {
        prompt:
          "How does pairing ḥāqar ('searched/mined', H2713) with yāḏaʿ ('known', H3045) shape the tone of Psalm 139:1–12?",
        options: [
          "It portrays God as an angry prosecutor spying only to trap believers in minor errors.",
          "It unites exhaustive knowledge with covenant intimacy, reassuring worshipers that even midnight darkness cannot hide them from God's care.",
          "It limits God's knowledge strictly to spoken words rather than unspoken thoughts.",
          "It teaches that fleeing to Sheol or across the sea temporarily blocks God's presence.",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Psalm 139:12",
        explanation:
          "David's response to God's searching is comfort, not terror—concluding that even darkness shines like daylight under the Weaver's loving gaze.",
      },
    ],
    reflectionPrompt:
      "What hidden corner of shame or sleepless darkness feels beyond God's sight tonight, and how does verse 12 ('even darkness is not dark to You') speak straight into it?",
  },

  "sch-w7-psa-145-nun": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We expand the reading by one vital verse (vv. 8–14) so you can watch the alphabetic acrostic skip from Mêm to Sāmeḵ—and see how Dead Sea Scroll 11QPsᵃ restored the missing Nûn line celebrating God's faithfulness.",
    passages: [{ label: "Psalm 145:8–14", bookCode: "PSA", chapter: 145, startVerse: 8, endVerse: 14 }],
    discoveryHook:
      "Psalm 145 is David's joyous alphabetical symphony—each verse marching crisply from Aleph to Tav across the Hebrew alphabet. Yet open a medieval Masoretic codex right between verses 13 and 14 and something vanishes: verse 13 begins with Mêm ('Your kingdom'), and verse 14 leaps straight to Sāmeḵ ('upholds'), leaving the letter Nûn conspicuously missing. Then in 1956, Cave 11 at Qumran yielded the Great Psalms Scroll (11QPsᵃ), preserving the lost Nûn line intact—matching the ancient Greek Septuagint and Syriac Peshitta. Fittingly, its opening word is neʾĕmān: 'Faithful is the LORD in all His words.'",
    wordUnpacking: [
      {
        heading: "Exodus 34:6 Set to Music: Ḥannûn & Raḥûm (v. 8)",
        originalScript: "חַנּוּן וְרַחוּם יְהוָה",
        dir: "rtl",
        translit: "ḥannûn wǝraḥûm YHWH",
        strongs: "H2587",
        lens: "canonical-echo",
        body: "Right at the letter Ḥēṯ (v. 8), David quotes God's foundational self-portrait from Exodus 34:6 nearly verbatim: gracious (ḥannûn, H2587), compassionate (raḥûm, H7349), slow to anger (ʾerek ʾappayim, H750), and abounding in loving devotion (ḥesed, H2617). Verse 9 immediately stretches that Sinai covenant grace across the entire cosmos: 'His compassion rests on all He has made'—inviting every creature, not only Israel, to join the choir.",
      },
      {
        heading: "The Acrostic Hinge: Mêm → Missing Nûn → Sāmeḵ",
        originalScript: "מַלְכוּתְךָ … נֶאֱמָן … סוֹמֵךְ",
        dir: "rtl",
        translit: "malḵûṯǝḵā / neʾĕmān / sômēḵ",
        strongs: "H539",
        lens: "structure",
        body: "Follow the first letters across verses 13–14: Mêm (מ) launches malḵûṯǝḵā ('Your kingdom is an everlasting kingdom,' v. 13a); Sāmeḵ (ס) launches sômēḵ ('The LORD upholds all who fall,' v. 14). Between them, most medieval Masoretic manuscripts jump straight past Nûn (נ)—probably through an ancient scribe's eye skipping between matching line endings (parablepsis). Modern Bibles like the BSB seamlessly print the restored Nûn line (v. 13b) right beside verse 13a, completing the twenty-two-letter hymn.",
      },
      {
        heading: "Neʾĕmān: Trustworthiness From the Root of 'Amen'",
        originalScript: "נֶאֱמָן יְהוָה בְּכָל־דְּבָרָיו",
        dir: "rtl",
        translit: "neʾĕmān YHWH bǝḵāl-dǝḇārāyw",
        strongs: "H539",
        lens: "grammar",
        body: "The restored Niphal participle neʾĕmān (H539, 105×) springs from the bedrock root ʾāman ('firm, dependable, true')—the exact linguistic ancestor of our prayer word 'Amen!' Paired with ḥāsîḏ (H2623, 'loyal, kind, gracious') in the second half of the line ('and kind in all His actions'), the verse bridges majesty and tenderness. Even a small textual note between 11QPsᵃ (which reads ʾĔlōhîm, 'God') and LXX/Peshitta (which read Kyrios/YHWH, 'LORD') shows transparent, checkable preservation rather than hidden tampering.",
      },
      {
        heading: "Sômēḵ: The Everlasting King Catches the Falling (v. 14)",
        originalScript: "סוֹמֵךְ יְהוָה לְכָל־הַנֹּפְלִים",
        dir: "rtl",
        translit: "sômēḵ YHWH lǝḵāl-hannōpǝlîm",
        strongs: "H5564",
        lens: "structure",
        body: "Read verses 13a, 13b, and 14 together and watch the theology bloom. First, God's kingdom (malḵûṯ, H4438) never collapses across generations (v. 13a). Second, God's word stays utterly faithful (neʾĕmān, v. 13b). Third, how does that unstoppable King flex His royal muscle? He stoops low to uphold (sāmaḵ, H5564) every collapsing pilgrim and straighten up everyone bowed double under grief (v. 14). Infinite sovereignty expresses itself as gentle hands underneath weak knees.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 34:6",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 6,
        role: "Creedal Backbone",
        insight:
          "Psalm 145:8 replays the most frequently quoted creed in the Old Testament—proving God's global kingship is built on slow-to-anger compassion, not brittle tyranny.",
      },
      {
        ref: "Lamentations 3:22–23",
        bookCode: "LAM",
        chapter: 3,
        startVerse: 22,
        endVerse: 23,
        role: "Acrostic Kinship",
        insight:
          "Inside another famous Hebrew acrostic—written amid Jerusalem's ash—the prophet celebrates great faithfulness (ʾĕmûnāh) renewing every morning from the same ʾāman root.",
      },
      {
        ref: "1 Timothy 1:17",
        bookCode: "1TI",
        chapter: 1,
        startVerse: 17,
        endVerse: 17,
        role: "Royal Doxology",
        insight:
          "Paul echoes Psalm 145:13a's 'kingdom of all eternities' (malḵûṯ kol-ʿōlāmîm), bursting into praise to the King eternal, immortal, invisible, the only God.",
      },
      {
        ref: "Hebrews 10:23",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 23,
        endVerse: 23,
        role: "Faithful Promise",
        insight:
          "Replays the restored Nûn confession straight into Christian endurance: hold unswervingly to hope, for 'He who promised is faithful!'",
      },
    ],
    ancientWorldDepth: {
      headline: "How Cave 11 Confirmed Transparent Manuscript History",
      body: "Critics sometimes imagine that any difference between ancient manuscripts shatters confidence in the Bible. Psalm 145:13b demonstrates the exact opposite. When archaeologists unrolled the Dead Sea Scroll 11QPsᵃ from Qumran Cave 11 (copied in the first century AD, roughly nine hundred years older than our oldest complete Masoretic codex), they found the missing Hebrew Nûn verse sitting calmly in place—independently corroborated by the Greek Septuagint (c. 2nd century BC), the Syriac Peshitta, and even one late medieval Hebrew copy (Kennicott 142). Rather than inventing secret doctrines, responsible textual criticism simply compares surviving witnesses to restore a lost jewel cleanly back into its crown.",
    },
    faithSignificance: {
      headline: "Even the Missing Letter Pulled From a Desert Cave Declares God Faithful",
      gospelConnection:
        "Psalm 145 crowns David's final solo hymn in the Psalter and launches the concluding five-psalm Hallelujah crescendo (Psalms 146–150). Its three-beat hinge at verses 13–14 sketches the gospel in miniature: an everlasting King (Jesus) who speaks with unbreakable faithfulness and bends straight down to lift collapsing sinners back onto their feet.",
      whyItMatters:
        "Honest Bible literacy never hides textual footnotes under a rug. Watching Hebrew scrolls, Greek translations, and Syriac manuscripts cooperate to restore 'The LORD is faithful in all His words' deepens both intellectual integrity and quiet devotion.",
      livingApplication:
        "When you read a Bible footnote today, thank God instead of flinching—and memorize verse 13b–14 together so that whenever you feel yourself buckling under weight, you remember which kind of King catches falling people.",
    },
    godCharacterRecap: {
      headline: "A Forever Kingdom Run by a Faithful God Who Catches Every Falling Soul",
      attributes: ["Word-Faithful", "Slow-to-Anger", "Forever-King", "Fallen-Upholder"],
      summary:
        "Spanning Sinai's creed (v. 8) through Qumran's restored Nûn confession (v. 13b), Psalm 145 unites everlasting royal majesty with steady hands beneath the bowed and weary.",
    },
    quiz: [
      {
        prompt:
          "Which converging ancient manuscript witnesses restored the missing Nûn (נ) acrostic line in Psalm 145:13b?",
        options: [
          "Dead Sea Scroll 11QPsᵃ (Cave 11, 1956), supported by the Greek Septuagint and Syriac Peshitta.",
          "The Silver Amulets of Ketef Hinnom paired with the Siloam Tunnel inscription.",
          "A single medieval Latin hymnbook discovered inside Rome with zero Hebrew parallels.",
          "The Tel Dan Stele alongside the Moabite Mesha Stone from the ninth century BC.",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Psalm 145:13",
        explanation:
          "Comparing MT, DSS 11QPsᵃ, LXX, and Peshitta confirms the authentic Nûn verse dropped via probable scribal eye-skip in most medieval Hebrew copies.",
      },
      {
        prompt:
          "Why is the restored opening word neʾĕmān (H539) so meaningful alongside verses 13a and 14?",
        options: [
          "It introduces a sudden shift predicting the permanent end of God's kingdom.",
          "From the root ʾāman ('Amen!'), it bridges God's everlasting kingdom (Mêm) and His upholding grace for all who fall (Sāmeḵ).",
          "It names a geographic valley near Qumran where pilgrims camped for Passover.",
          "It restricts God's kindness exclusively to sinless angels rather than fallen humans.",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Hebrews 10:23",
        explanation:
          "Everlasting kingdom + faithful words + upholding hands form an unbroken three-step promise: the God who reigns forever can be trusted to catch you.",
      },
      {
        prompt:
          "Which foundational Old Testament creed does David place at verse 8 to define the King celebrated across Psalm 145?",
        options: [
          "The Ten Commandments engraved on Mount Sinai regarding Sabbath rest.",
          "Deuteronomy's royal regulations forbidding kings from multiplying horses.",
          "Exodus 34:6—gracious, compassionate, slow to anger, and abounding in loving devotion.",
          "Leviticus's purification checklist for diagnosing skin diseases inside camp.",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Exodus 34:6",
        explanation:
          "By quoting Exodus 34:6 and immediately expanding compassion to 'all He has made' (v. 9), David anchors universal kingship inside mercy.",
      },
    ],
    reflectionPrompt:
      "What does it stir in your heart to know that after 2,000 years inside a desert cave, the one missing verse of Psalm 145 returned carrying the message: 'The LORD is faithful in all His words'?",
  },

  "sch-pro-8-amon": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We read Lady Wisdom's creation poem closely—untangling the verb qānāh from bārāʾ and unpacking the rare noun ʾāmôn—to safeguard Trinitarian clarity while recovering the breathtaking joy of God's workbench.",
    discoveryHook:
      "No single Old Testament verse ignited fiercer fourth-century fireworks than Proverbs 8:22. Quoting the Greek Septuagint ('The Lord created me'), Arius insisted that if Wisdom equals Christ, then the Son must be a created being—sparking the crisis answered at Nicaea. Step straight back into the Hebrew scroll and watch the tension dissolve: verse 22 uses qānāh ('possessed, acquired, brought forth'), never Genesis 1:1's bārāʾ ('created from nothing'). Then verse 30 crowns the poem with ʾāmôn, picturing Wisdom laughing beside the Father's blueprints as either a master architect or a cherished child—whose favorite masterpiece is humanity itself.",
    wordUnpacking: [
      {
        heading: "Qānāh vs. Bārāʾ: Why Translators Differ at Verse 22",
        originalScript: "יְהוָה קָנָנִי רֵאשִׁית דַּרְכּוֹ",
        dir: "rtl",
        translit: "YHWH qānānî rēʾšîṯ darkô",
        strongs: "H7069",
        lens: "grammar",
        body: "Be candid with the text: the Berean Standard Bible (like the NRSV and ancient Greek Septuagint) translates qānānî as 'created me,' reflecting a debated secondary nuance of qānāh (H7069, 84×). Yet overwhelmingly across the Old Testament, qānāh means 'acquire, possess, purchase, or gain' (compare Genesis 4:1; Proverbs 4:5)—sharply distinct from bārāʾ (H1254), God's signature verb for creating the cosmos from nothing. Notably, three later Greek Jewish revisions (Aquila, Symmachus, Theodotion) corrected the Septuagint's ektisen ('created') straight back to ektēsato ('possessed/acquired'). Moreover, Proverbs 8 is poetic personification urging young men to love God's own eternal wisdom—never a metaphysical claim that God ever existed without His wisdom.",
      },
      {
        heading: "Ḥôlālǝtî: Brought Forth Before Oceans and Mountains (vv. 24–25)",
        originalScript: "חוֹלָלְתִּי",
        dir: "rtl",
        translit: "ḥôlālǝtî",
        strongs: "H2342",
        lens: "grammar",
        body: "Twice in rapid succession (vv. 24, 25), Wisdom sings 'I was brought forth' (ḥôlālǝtî, Polal of ḥîl/ḥûl, H2342)—vivid poetic birth imagery underscoring intimacy, never manufacturing. Watch the sweeping negatives framing her presence: before watery depths (tǝhōmôṯ), before springs, before mountain roots settled, before dust existed (vv. 24–26). In other words, creation never unfolds blindly or chaotically; wisdom stands logically and relationally prior to every star, shore, and grain of sand.",
      },
      {
        heading: "ʾĀmôn: Master Craftsman or Cherished Child? (v. 30)",
        originalScript: "וָאֶהְיֶה אֶצְלוֹ אָמוֹן",
        dir: "rtl",
        translit: "wāʾehyeh ʾeṣlô ʾāmôn",
        strongs: "H525",
        lens: "structure",
        body: "Here stands one of Hebrew lexicography's loveliest gems: ʾāmôn (H525) appears only twice in the entire Old Testament (here and Jeremiah 52:15, denoting a skilled artisan/multitude). Scholars track two rich meanings side by side. Linked to Akkadian ummânu ('master craftsman, sage, architect'), it pictures Wisdom drafting creation right beside God's compass (v. 27, 'inscribed a circle'). Linked to Hebrew ʾōmēn ('foster parent/nurse,' Numbers 11:12, from ʾāman, H539), it pictures a nursling or cherished child playing at the Father's side—matching the immediate next line: 'rejoicing always in His presence!'",
      },
      {
        heading: "Šaʿăšuʿî: God's Favorite Part of Creation (vv. 30–31)",
        originalScript: "וָאֶהְיֶה שַׁעֲשֻׁעִים · בִּבְנֵי אָדָם",
        dir: "rtl",
        translit: "šaʿăšuʿîm / biḇnê ʾāḏām",
        strongs: "H8191",
        lens: "canonical-echo",
        body: "Notice the overflowing joy of šaʿăšuʿîm (H8191, 'delight'—the exuberant root used for young children laughing in play) paired with mǝśaḥeqeṯ ('rejoicing/playing,' from śāḥaq, H7832). Creation in Proverbs 8 is not grim factory labor; it rings with laughter. And what earns Wisdom's loudest delight in verse 31? Not swirling galaxies or towering peaks—but bǝnê ʾāḏām, 'the sons of men' (humanity!). Canonically, John 1:1–3 and Colossians 1:15–17 carry that joyful pre-existent role all the way to the eternal Word made flesh.",
      },
    ],
    companionScriptures: [
      {
        ref: "Proverbs 3:19–20",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 19,
        endVerse: 20,
        role: "Wisdom in Creation",
        insight:
          "Establishes Proverbs' baseline claim early: God founded the earth 'by wisdom' and broke open the deeps 'by His knowledge'—making Wisdom His own eternal attribute, never a later creature.",
      },
      {
        ref: "John 1:1–3",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "The Eternal Word",
        insight:
          "John answers any Arian reading forever: the Logos already 'was' in the beginning, with God and fully God, through whom every created thing came into being.",
      },
      {
        ref: "1 Corinthians 1:24",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 24,
        endVerse: 24,
        role: "Christ Our Wisdom",
        insight:
          "Paul openly identifies Christ as 'the power of God and the wisdom of God'—fulfilling Lady Wisdom's call not in abstract philosophy, but in the crucified Lord.",
      },
      {
        ref: "Colossians 1:15–17",
        bookCode: "COL",
        chapter: 1,
        startVerse: 15,
        endVerse: 17,
        role: "Before All Things",
        insight:
          "Echoing Proverbs 8's ancient 'before' refrain, Paul declares the Son Himself precedes all creation and actively holds every atom together.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Fourth-Century Controversy Over One Greek Verb",
      body: "In the early AD 300s, the Alexandrian presbyter Arius argued from the Septuagint translation of Proverbs 8:22 (ektisen, 'created') that 'there was a time when the Son was not.' Orthodox theologian Athanasius responded with surgical biblical discipline: first, Proverbs 8 speaks poetically of God's own personified Wisdom (could the Father ever have existed without Wisdom?); second, Hebrew qānāh normally denotes possession or intimate generation rather than manufacture from nothing; third, John 1:3 puts everything made strictly on the created side of the Creator-creature divide—placing the Word squarely on God's side. Meanwhile, comparing Akkadian ummânu ('master artisan') confirms Israel reimagined Mesopotamian sage-craft without ever rivaling God's sole creative throne.",
    },
    faithSignificance: {
      headline: "Creation Was Never Bored Duty—The Maker Designed It With Delight in You",
      gospelConnection:
        "Reading Proverbs 8 alongside John 1 and Colossians 1 elevates both Christology and wonder. Because Jesus is the eternal Wisdom and Word of God—never a promoted creature—every star, sea boundary, and sunrise carries His personal craftsmanship. Even more astonishing, the One who delighted in humanity before the foundations of the world (v. 31) stepped directly into human skin to rescue us.",
      whyItMatters:
        "Two common errors fade under Proverbs 8:22–31: careless proof-texting that diminishes Christ's deity, and dreary religion that imagines God begrudgingly tolerating humanity. The true God built a joyful cosmos because He genuinely delights in people.",
      livingApplication:
        "Pause during ordinary work today—designing, cooking, coding, teaching, or parenting—and remember that Wisdom herself is pictured as an artist delighting beside God's blueprint. Offer your craft back to Him with gladness rather than joyless perfectionism.",
    },
    godCharacterRecap: {
      headline: "Before One Ocean Roared, God's Wisdom Danced Over Creation With Delight in Us",
      attributes: ["All-Wise", "Joyful-Architect", "Humanity-Delighting", "Eternal-Word"],
      summary:
        "Distinguishing qānāh from bārāʾ safeguards orthodox faith while restoring Proverbs 8's radiant surprise: the universe rests on eternal wisdom rejoicing daily in the children of humanity.",
    },
    quiz: [
      {
        prompt:
          "How did the Greek Septuagint translation of Proverbs 8:22 fuel the fourth-century Arian controversy?",
        options: [
          "It omitted verse 22 completely, causing church leaders to debate whether Proverbs belonged in Scripture.",
          "It inserted the Roman name of Emperor Constantine directly inside Solomon's creation poem.",
          "It replaced the noun 'LORD' with an Egyptian sun-god title borrowed from Heliopolis.",
          "It rendered Hebrew qānāh ('possess/acquire') with Greek ektisen ('created'), which Arius used to argue the Son was a created being.",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "John 1:1–3",
        explanation:
          "Later Greek revisions (Aquila, Symmachus, Theodotion) restored ektēsato ('possessed/acquired'), aligning with Proverbs 8's poetic imagery and John 1's unambiguous eternal Logos.",
      },
      {
        prompt:
          "What two plausible scholarly meanings shine behind the rare noun ʾāmôn (H525, occurring only twice in the OT) in Proverbs 8:30?",
        options: [
          "Either 'master craftsman/architect' (cf. Akkadian ummânu) or 'cherished child/nursling' playing at God's side.",
          "Either 'desert fortress' or 'heavy bronze shield' protecting Zion's temple gate.",
          "Either 'scroll ink' or 'carved ivory pen' used by Solomon's court scribes.",
          "Either 'harvest tithe' or 'grain bin' measured during Israel's autumn feasts.",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Proverbs 3:19–20",
        explanation:
          "Both nuances harmonize remarkably with the surrounding verses—drafting boundaries (vv. 27–29) and rejoicing exuberantly in God's presence (vv. 30–31).",
      },
      {
        prompt:
          "What surprisingly specific target crowns Wisdom's joy at the climax of Proverbs 8:31?",
        options: [
          "Vast emptiness stretching beyond the outermost stars of the night sky.",
          "Humanity ('the sons of men')—the crowning objects of God's delight inside the inhabited world.",
          "Silent mountain peaks untouched forever by human feet or cities.",
          "Golden temple vessels stored safely beneath Solomon's inner sanctuary.",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Colossians 1:15–17",
        explanation:
          "From start to finish, biblical creation aims at relational delight—God's joy centering on people, ultimately fulfilled when the Word becomes flesh.",
      },
    ],
    reflectionPrompt:
      "How does trading the picture of a grim, tired God for the joyful Architect who delighted specifically in humanity (v. 31) reshape how you approach Him today?",
  },

  "sch-ecc-1-hevel": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the entire opening thesis of Ecclesiastes (vv. 1–11) to free its keynote word heḇel from grim nihilism—recovering Qoheleth's sharp warning against trying to fist-grip fleeting morning mist.",
    discoveryHook:
      "Open Ecclesiastes 1:2 in many English Bibles and despair hits you like cold rain: 'Meaningless! Meaningless!' or BSB's 'Futility of futilities!' Yet the Teacher (Qoheleth) never wrote the word 'nihilism.' His Hebrew signature word is heḇel—literally a puff of vapor, smoke, or winter breath vanishing seconds after leaving your lips. Repeating it thirty-eight times across the book (and five times right inside verse 2), Ecclesiastes does not declare life worthless; it exposes the exhaustion of trying to bottle passing breath as permanent profit 'under the sun.'",
    wordUnpacking: [
      {
        heading: "Qoheleth: The Assembler Gathering Honest Reality",
        originalScript: "קֹהֶלֶת",
        dir: "rtl",
        translit: "qōheleṯ",
        strongs: "H6953",
        lens: "grammar",
        body: "The book's narrator introduces himself not by a royal throne name, but as qōheleṯ (H6953)—derived from qāhāl ('assembly, congregation'). Rendered 'Teacher' or 'Preacher,' the term evokes someone convening a circle to speak candidly about life as mortals actually experience it. Notice the carefully bounded lens repeated throughout chapter 1: 'under the sun' (taḥaṯ haš-šemeš, H8121, vv. 3, 9). Qoheleth is conducting a strict thought experiment examining what earthly toil achieves when you measure purely inside the horizon of visible life and death.",
      },
      {
        heading: "Hăḇēl Hăḇālîm: Fivefold Superlative Vapor (v. 2)",
        originalScript: "הֲבֵל הֲבָלִים",
        dir: "rtl",
        translit: "hăḇēl hăḇālîm",
        strongs: "H1892",
        lens: "structure",
        body: "Hebrew has no single suffix like '-est,' so it stacks a singular construct noun beside its plural to express maximum intensity—just like 'Holy of Holies' or 'Song of Songs.' Hăḇēl hăḇālîm ('vapor of vapors!') erupts twice inside verse 2, followed by 'everything is heḇel'—five rapid hits of H1892 in one breath! Across the Old Testament (73× total; 38× in Ecclesiastes), heḇel depicts mist, fleeting breath, and ungraspable breeze. Remarkably, Genesis 4:2 gives that exact same Hebrew name to Adam's second son: Abel (Heḇel)—a real, precious human life gone far too soon.",
      },
      {
        heading: "Yiṯrôn: The Accountant's Question of Net Surplus (v. 3)",
        originalScript: "מַה־יִּתְרוֹן לָאָדָם",
        dir: "rtl",
        translit: "mah-yiṯrôn lāʾāḏām",
        strongs: "H3504",
        lens: "grammar",
        body: "Read verse 3 like a business ledger: 'What does a man gain (yiṯrôn) from all his labor (ʿāmāl, H5999)?' The noun yiṯrôn (H3504) occurs ten times in the entire Old Testament—every single one inside Ecclesiastes! It refers specifically to net profit left standing in your hand after all expenses—and ultimately death—clear the books. Notice the liberating distinction: work can still bring real joy and daily bread (cf. 2:24; 3:12–13; 9:7–9); what vanishes like mist is turning earthly effort into a permanent trophy you can keep forever.",
      },
      {
        heading: "Rûaḥ & Memory: Chasing Breeze Across Spinning Cycles (vv. 4–11)",
        originalScript: "דּוֹר הֹלֵךְ וְדוֹר בָּא",
        dir: "rtl",
        translit: "dôr hōlēḵ wǝdôr bāʾ",
        strongs: "H1755",
        lens: "structure",
        body: "Verses 4–7 widen the camera to four tireless loops: generations (dôr, H1755) coming and going, the sun rising and racing back, wind (rûaḥ, H7307) circling north-to-south, and rivers feeding a sea that never fills. Everything moves constantly—yet nothing settles permanently. Verse 11 adds the quiet sting of zikārôn ('remembrance,' H2146): even towering names vanish swiftly from future memory. Yet far from mocking creation, that stark cycle prepares the closing anchor of 12:13–14—inviting mortals to fear God and enjoy today as gift instead of playing eternal landlord.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 39:5–6",
        bookCode: "PSA",
        chapter: 39,
        startVerse: 5,
        endVerse: 6,
        role: "Shared Vapor Term",
        insight:
          "David uses the exact same noun heḇel twice—declaring every mortal life is a mere handbreadth and breath, urging us to anchor hope beyond piled-up wealth.",
      },
      {
        ref: "James 4:14",
        bookCode: "JAS",
        chapter: 4,
        startVerse: 14,
        endVerse: 14,
        role: "NT Echo",
        insight:
          "James translates Ecclesiastes' core image directly into Greek: human life is a 'mist' (atmis) appearing for a little while and then vanishing away.",
      },
      {
        ref: "Romans 8:20–21",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 20,
        endVerse: 21,
        role: "LXX Keyword Link",
        insight:
          "Paul uses mataiotēs—the exact Greek Septuagint word translating heḇel in Ecclesiastes 1:2—promising that creation's 'futility' will one day be liberated into glory.",
      },
      {
        ref: "Ecclesiastes 12:13–14",
        bookCode: "ECC",
        chapter: 12,
        startVerse: 13,
        endVerse: 14,
        role: "Book's Final Verdict",
        insight:
          "The closing frame steps above 'under the sun': once vapor strips away fake permanence, what genuinely endures is fearing God and keeping His commands.",
      },
    ],
    ancientWorldDepth: {
      headline: "Wisdom Critique Against Empire Legacy Myths",
      body: "Across Egypt, Babylon, and Assyria, kings carved colossal stone monuments and stacked pyramids specifically to outsmart oblivion—insisting their names, conquests, and tombs would endure forever. Even Mesopotamian epics like Gilgamesh watched a hero fail to grasp immortality and settle sadly for thick brick walls around Uruk. Ecclesiastes walks coolly past those imperial vanity projects in eleven tight verses: generations forget, winds loop back, seas never overflow, and no king leaves earth clutching a single coin of net profit (yiṯrôn). Rather than teaching pagan despair, Israel's sage strips away idolatrous illusions so readers finally receive life from the Creator's hand.",
    },
    faithSignificance: {
      headline: "Stop Clutching Smoke—Christ Redeems What 'Under the Sun' Cannot Keep",
      gospelConnection:
        "Notice the stunning bridge Paul builds in Romans 8:20–21. Reaching directly for mataiotēs—the Greek word the Septuagint used for heḇel—Paul confirms Ecclesiastes told the unvarnished truth: creation really is subjected to vapor and frustration after Eden. Yet the gospel inserts two words Qoheleth never got to witness in full: 'in hope.' Through Jesus' bodily resurrection, labor in the Lord stops evaporating like mist (1 Corinthians 15:58) and enters a kingdom nothing can erase.",
      whyItMatters:
        "Translating heḇel strictly as 'meaningless' tricks people into despair; reading it as 'vapor' unlocks freedom. Mist is real, visible, and even sunlit and lovely for a moment—it simply breaks your heart the second you try to lock it in a safe and worship it.",
      livingApplication:
        "Name one 'morning mist' you have been exhausting yourself trying to guarantee forever—status, praise, youth, or spotless plans—and release it with open hands today, thanking God for one simple passing gift right in front of you.",
    },
    godCharacterRecap: {
      headline: "God Clears Away Fake Permanence So We Finally Receive Every Passing Gift",
      attributes: ["Brutally-Honest", "Gift-Giver", "Eternal-Anchor", "Futility-Liberator"],
      summary:
        "Calling fleeting life heḇel ('vapor') does not crush joy—it frees mortals from idolizing smoke, pointing straight toward Romans 8's promise of glory outlasting every spinning sun.",
    },
    quiz: [
      {
        prompt:
          "Why does flattening Hebrew heḇel (H1892) exclusively to 'meaningless' risk distorting Ecclesiastes 1:2?",
        options: [
          "Because heḇel literally denotes 'heavy granite' signifying permanent stability.",
          "Because heḇel originally referred strictly to unpaid royal debts inside Jerusalem.",
          "Because heḇel literally means 'vapor, smoke, or fleeting breath'—warning life is brief and ungraspable, not worthless.",
          "Because the book only uses heḇel one single time before dropping it completely.",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "James 4:14",
        explanation:
          "Breath and morning mist are real and precious—they simply cannot be trapped in a fist or treated as permanent net surplus.",
      },
      {
        prompt:
          "What precise meaning does Ecclesiastes' signature noun yiṯrôn (H3504, appearing 10× solely in this book) carry in verse 3?",
        options: [
          "Secret magical insight unlocked through chanting ancient Babylonian incantations.",
          "Net surplus or lasting profit left standing in your hands after death clears the ledger.",
          "Simple emotional enjoyment felt during an ordinary afternoon meal with friends.",
          "Physical stamina gained from working long hours under the hot Judean sun.",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Ecclesiastes 12:13–14",
        explanation:
          "Qoheleth distinguishes joyful daily gifts from permanent net gain ('yiṯrôn')—exposing why earthly legacies cannot beat death on their own.",
      },
      {
        prompt:
          "How does Paul connect Ecclesiastes 1:2 directly to the gospel's cosmic future in Romans 8:20–21?",
        options: [
          "He tells Christians to abandon physical work entirely because nothing ever improves.",
          "He claims Ecclesiastes was mistaken about creation ever feeling frustration or decay.",
          "He limits resurrection hope strictly to invisible thoughts rather than material earth.",
          "He uses mataiotēs (the Septuagint word for heḇel) to declare creation's futility will be liberated into the glory of God's children.",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Romans 8:20–21",
        explanation:
          "The gospel does not deny Ecclesiastes' honesty about vapor—it answers mataiotēs with resurrection hope liberating the whole cosmos.",
      },
    ],
    reflectionPrompt:
      "What brief, lovely 'morning mist' have you been white-knuckling as if it were permanent, and how can you thank God for it freely with open palms today?",
  },

  "sch-w6-sng-8-flame": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over the Song's two climactic verses where its lone hidden syllable of God's name—šalhēḇeṯ-yāh—erupts inside love's showdown against Death, Sheol, and cosmic floodwaters.",
    discoveryHook:
      "Read 111 verses of the Song of Songs and you will never once bump into the covenant name YHWH—making its quiet theological restraint feel almost like Esther. Then suddenly, at the emotional climax in 8:6, one lightning syllable explodes across the Masoretic Hebrew text: šalhēḇeṯ-yāh, literally 'a flame of Yah' (the shortened poetic name echoing Halleluyah). Whether read as a superlative blaze or fire lit by God Himself, love steps straight onto the stage toe-to-toe with Death and Sheol—and refuses to be drowned by primeval floodwaters or bought off by riches.",
    wordUnpacking: [
      {
        heading: "Ḥôṯām: Sealed Over Heart and Arm (v. 6a)",
        originalScript: "שִׂימֵנִי כַחוֹתָם",
        dir: "rtl",
        translit: "śîmēnî ḵaḥôṯām",
        strongs: "H2368",
        lens: "grammar",
        body: "Before declaring love's cosmic power, the beloved asks for a cylinder seal (ḥôṯām, H2368)—an engraved stone worn on a cord across the chest or clasped around the arm as a person's unmistakable legal signature. Placing the seal over both heart (lēḇ, H3820—seat of inner loyalty and will) and arm (zǝrôaʿ—visible daily strength and action) echoes the Shema's whole-person devotion (Deuteronomy 6:5–8). Covenant love claims both hidden affection and outward faithfulness.",
      },
      {
        heading: "ʿAzzāh ḵa-Māweṯ: Love Confronting Death & Sheol (v. 6b)",
        originalScript: "עַזָּה כַמָּוֶת אַהֲבָה",
        dir: "rtl",
        translit: "ʿazzāh ḵammāweṯ ʾahăḇāh",
        strongs: "H5794",
        lens: "structure",
        body: "Watch the daring poetic symmetry: 'strong (ʿaz, H5794) as Death (māweṯ, H4194) is love (ʾahăḇāh, H157); unrelenting (qāšāh) as Sheol (šǝʾôl, H7585) is jealousy/ardor (qinʾāh, H7068).' In ancient thought, nothing outmuscled the grave—everyone surrendered eventually. Yet the Song sets covenant ardor straight across from Death without blinking. Note that qinʾāh here is not petty insecurity; like God's own covenant zeal (Exodus 20:5), it signifies fierce, exclusive devotion that refuses to share its beloved with rivals.",
      },
      {
        heading: "Šalhēḇeṯ-Yāh: One Word or Flame of YAH? (v. 6c)",
        originalScript: "שַׁלְהֶבֶתְיָה",
        dir: "rtl",
        translit: "šalhēḇeṯ-yāh",
        strongs: "H7957",
        lens: "grammar",
        body: "Here shines the textual jewel of the entire book. The rare feminine noun šalhēḇeṯ (H7957) appears just three times in the Old Testament (Job 15:30; Ezekiel 20:47; and here), fused in the Aleppo and Leningrad Ben Asher codices directly to the divine short name -yāh (H3050, shortened form of YHWH) as one word: šalhēḇeṯ-yāh. Other Hebrew traditions (Ben Naphtali) write two separate words (šalhēḇeṯ yāh), while the Greek Septuagint smooths it to 'its flames,' and BSB renders it cleanly as a superlative ('the fiercest blaze of all'). Whether grammatical superlative or explicit theological origin, both converge: real covenant love burns with a spark drawn from God's own fire.",
      },
      {
        heading: "Mayim Rabbîm: Chaos Floods Cannot Quench It (v. 7)",
        originalScript: "מַיִם רַבִּים לֹא יוּכְלוּ",
        dir: "rtl",
        translit: "mayim rabbîm lōʾ yûḵǝlû",
        strongs: "H4325",
        lens: "canonical-echo",
        body: "Verse 7 escalates the battle by unleashing Israel's classic image for chaotic destruction: mayim rabbîm ('mighty waters,' H4325 + H7227—compare Psalm 29:3; 93:4; Isaiah 43:2). Even roaring rivers cannot extinguish (kāḇāh, H3518) or sweep away (šāṭap, H7857) love ignited by YAH. Closing the verse, commercial bargaining hits a brick wall: anyone offering all the wealth (hôn, H1952) of a palace to purchase true covenant love earns utter scorn (bûz, H936). Authentic love is unquenchable and unbribable.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 6:5–8",
        bookCode: "DEU",
        chapter: 6,
        startVerse: 5,
        endVerse: 8,
        role: "Heart & Arm Echo",
        insight:
          "Whole-hearted love bound upon hand and heart parallels the Song's twin seal placements—showing covenant faithfulness always fuses inner affection with lived action.",
      },
      {
        ref: "Isaiah 43:2",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 2,
        endVerse: 2,
        role: "Waters & Fire",
        insight:
          "YHWH pledges His presence straight through overwhelming rivers and blazing flames—matching the Song's defiant assurance that chaos waters cannot drown covenant love.",
      },
      {
        ref: "Romans 8:38–39",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 38,
        endVerse: 39,
        role: "Love Beats Death",
        insight:
          "Paul echoes Song 8:6's defiant arena across eternity: neither death nor life nor any created force can ever sever believers from God's love in Christ Jesus.",
      },
      {
        ref: "1 Corinthians 13:7–8",
        bookCode: "1CO",
        chapter: 13,
        startVerse: 7,
        endVerse: 8,
        role: "Never-Failing Love",
        insight:
          "Casts the Song's unquenchable blaze directly into everyday community life—real love bears, trusts, endures, and never flickers out.",
      },
    ],
    ancientWorldDepth: {
      headline: "Defying Ugarit's God of Death (Mot) and Ancient Bridal Contracts",
      body: "Poetry excavated from Ugarit (modern Ras Shamra in Syria) portrays Mot—the Canaanite personification of Death (cognate with Hebrew māweṯ)—as an insatiable maw swallowing even rival gods like Baal alive without contest. Song 8:6 boldly steps into that mythological arena and pits ordinary human-yet-God-lit covenant love straight against Death and Sheol. Meanwhile, ancient Near Eastern marriage contracts treated affection partly as negotiated property secured by bride-price wealth. Verse 7 flips that economic ledger upside down: offering an entire estate's wealth to manufacture true love is laughed straight out of the room.",
    },
    faithSignificance: {
      headline: "Only One Love Ever Walked Straight Out of Sheol Still Burning",
      gospelConnection:
        "Even faithful human romance eventually bows beside a graveside—which makes Song 8:6 stretch past mortal couples straight toward Easter morning. While the Song celebrates the sacred beauty of married covenant love on its own plain level first, canonical Scripture reveals where 'strong as Death' becomes literal history: Christ's fierce, unbribable love entered Sheol itself, faced the mighty waters of judgment, and rose blazing with inextinguishable life (Romans 8:38–39).",
      whyItMatters:
        "Honest exegesis protects the Song from two extremes—either erasing its earthy celebration of human love or flattening it into a detached allegory. Keeping both layers crisp lets married love shine as God's own spark while pointing unmistakably to the Bridegroom whose love outlasts the grave.",
      livingApplication:
        "Ask yourself where cynicism or fear suggests your own flickering love—or God's love for you—might finally be drowned by hard seasons. Anchor your heart and hands (v. 6a) in the flame that Death itself failed to put out.",
    },
    godCharacterRecap: {
      headline: "True Covenant Love Is God's Own Blaze—Unquenchable, Unbribable, Unbeaten by Death",
      attributes: ["Flame-Source", "Death-Conqueror", "Zealous-Lover", "Heart-Sealer"],
      summary:
        "Saving the lone syllable -yāh until its closing climax, the Song of Songs traces fierce, faithful love straight to God's own fire—crowned forever by Christ's victory over the grave.",
    },
    quiz: [
      {
        prompt:
          "Why does Song of Songs 8:6 spark intense textual curiosity across the Aleppo Codex, Ben Naphtali manuscripts, and the Septuagint?",
        options: [
          "Because verse 6 preserves šalhēḇeṯ-yāh ('flame of YAH' / 'fiercest blaze'), the sole explicit Yahwistic element inside the Song, which LXX smoothed to 'its flames.'",
          "Because the Septuagint inserted an extra chapter praising Solomon's fleet of ships from Tarshish.",
          "Because medieval scribes deleted the entire closing verses of chapter 8 to shorten synagogue readings.",
          "Because Ben Asher manuscripts translated verse 6 from Aramaic trade documents rather than Hebrew.",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Song of Songs 8:6",
        explanation:
          "Both Hebrew traditions preserve the -yāh ending—whether rendered as a divine superlative ('fiercest blaze') or source ('flame of YAH')—capturing love's God-lit intensity.",
      },
      {
        prompt:
          "What ancient Near Eastern background sharpens the daring claim that love is 'as strong as death (māweṯ)' in Song 8:6?",
        options: [
          "Egyptian farming manuals guaranteeing double grain harvests after every summer flood.",
          "Assyrian siege records celebrating wooden chariots crossing high mountain passes.",
          "Babylonian tax codes charging hefty fines for broken pottery inside royal granaries.",
          "Ugaritic poetry portraying Mot (Death) as an insatiable underworld force swallowing rivals unchallenged.",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Romans 8:38–39",
        explanation:
          "Against a cultural world that treated Death (Mot) as unbeatable, placing covenant love in the ring opposite māweṯ and šǝʾôl is breathtakingly bold.",
      },
      {
        prompt:
          "How should Christians hold both the plain literal meaning and the canonical echo of Song of Songs 8:6–7 together?",
        options: [
          "Erase literal human love completely so the Song becomes only a coded prophecy about temple pillars.",
          "Treat the Song strictly as secular tavern songs completely unrelated to God's faithful covenant character.",
          "Honor its genuine celebration of faithful human love first, while seeing its Death-defying flame ultimately realized in Christ's love (Romans 8:38–39).",
          "Argue that wealthy donors can purchase lasting forgiveness just as verse 7 supposedly recommends.",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Romans 8:38–39",
        explanation:
          "Sound interpretation preserves the beauty of married covenant love on earth while marveling at how Jesus alone literally outlasts Death and mighty waters.",
      },
    ],
    reflectionPrompt:
      "What 'mighty waters' feel poised to drown love or hope in your life right now—and how does knowing Christ's flame survived Sheol steady you today?",
  },
};
