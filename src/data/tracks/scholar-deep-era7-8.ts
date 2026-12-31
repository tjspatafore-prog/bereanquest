import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 7 (Fall of Jerusalem & Exile)
 * and Era 8 (Return & Persian Era)
 * 13 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew & Aramaic unpacking,
 * inline companion BSB Scriptures, ANE & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_7_8: Record<string, ScholarDeepUpgrade> = {
  "sch-w6-jer-23-tsidqenu": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside two prophetic verses—Jeremiah 23:5–6—where a single royal name inversion flips failed human virtue into the covenant promise of shared divine righteousness.",
    discoveryHook:
      "Standing inside Judah's final, doomed decade, Jeremiah faces a king whose birth-given throne name sounded dazzling: Zedekiah (Ṣiḏqî-yāhû), meaning 'My righteousness is Yah.' Yet Zedekiah vacillated, broke his sworn oath, and watched Jerusalem burn. With surgical Hebrew wordplay, Jeremiah announces a coming Davidic Branch whose throne name reverses both word order and pronoun: YHWH Ṣiḏqēnû—'The LORD is OUR righteousness.' What failed as one king's private credential becomes a banner covering an entire rescued people.",
    wordUnpacking: [
      {
        heading: "Ṣemaḥ Ṣaddîq: The Technical Sprout of David",
        originalScript: "צֶמַח צַדִּיק",
        dir: "rtl",
        translit: "ṣemaḥ ṣaddîq",
        strongs: "H6780",
        lens: "canonical-echo",
        body: "Unlike Isaiah's 'stump and shoot' (ḥōṭer / nēṣer, Isa 11:1), Jeremiah chooses ṣemaḥ ('sprout, shoot, branch', H6780), a word occurring twelve times in the Hebrew Bible and forged into a focused Messianic title across five prophetic oracles (Isa 4:2; Jer 23:5; 33:15; Zec 3:8; 6:12). The verb ṣāmaḥ describes fresh green life pushing stubbornly out of barren soil after fire or drought. Pairing ṣemaḥ with ṣaddîq ('righteous', H6662) promises a king whose character genuinely matches his royal office—executing mišpāṭ û-ṣǝḏāqāh ('justice and righteousness', H6666), the ancient Near Eastern gold standard of protecting widows, orphans, and the vulnerable rather than devouring them.",
      },
      {
        heading: "Ṣiḏqî-yāhû ↔ YHWH Ṣiḏqēnû: The Pronoun Flip That Preaches Grace",
        originalScript: "צִדְקִיָּהוּ · יְהוָה צִדְקֵנוּ",
        dir: "rtl",
        translit: "Ṣiḏqî-yāhû / YHWH Ṣiḏqēnû",
        strongs: "H6666",
        lens: "structure",
        body: "Lay the two Hebrew names side by side and the irony hits instantly. Mattaniah was renamed Zedekiah (Ṣiḏqî-yāhû, H6667) by Nebuchadnezzar in 597 BC (2 Kings 24:17), placing ṣeḏeq ('righteousness') first and ending with the first-person singular suffix -î ('MY righteousness is Yah'). Jeremiah flips the syntax—placing YHWH first—and widens the possessive suffix from singular -î ('my') to plural -ēnû ('OUR'): YHWH Ṣiḏqēnû. Grammatically, the shift marks a move from individual claim to corporate gift. Notice also Jeremiah 33:16 later applies this exact same throne name to restored Jerusalem, showing that the faithful city receives its righteous identity directly from its reigning King.",
      },
      {
        heading: "Yāšaʿ & Lāḇeṭaḥ: Healed Borders and Unanxious Peace",
        originalScript: "תִּוָּשַׁע · לָבֶטַח",
        dir: "rtl",
        translit: "tiwwāšaʿ / lāḇeṭaḥ",
        strongs: "H983",
        lens: "grammar",
        body: "In verse 6, Jeremiah stacks two covenant promises beneath the Branch's reign: Judah tiwwāšaʿ (Niphal imperfect of yāšaʿ, H3467, 'will be saved/delivered'—passive because God Himself acts as Rescuer), and Israel will dwell lāḇeṭaḥ ('in security, carefree trust', H983). Naming both Judah and Israel matters enormously: nearly 130 years after Assyria shattered the northern kingdom, Jeremiah refuses to treat the split as permanent. Under this righteous Sprout, North and South reunite, no longer glancing over their shoulders at approaching siege ramps.",
      },
    ],
    companionScriptures: [
      {
        ref: "2 Kings 24:17–20",
        bookCode: "2KI",
        chapter: 24,
        startVerse: 17,
        endVerse: 20,
        role: "Historical Foil",
        insight:
          "Records Babylon's puppet king renaming Mattaniah to Zedekiah ('My righteousness is Yah')—the exact broken reign Jeremiah 23:5–6 publicly reverses.",
      },
      {
        ref: "Jeremiah 33:14–16",
        bookCode: "JER",
        chapter: 33,
        startVerse: 14,
        endVerse: 16,
        role: "Twin Oracle",
        insight:
          "Replays the righteous Branch promise inside Jerusalem's dark siege—this time placing the name 'The LORD Our Righteousness' onto the redeemed city itself.",
      },
      {
        ref: "Zechariah 6:12–13",
        bookCode: "ZEC",
        chapter: 6,
        startVerse: 12,
        endVerse: 13,
        role: "Branch Expanded",
        insight:
          "Fuses Jeremiah's royal Branch (ṣemaḥ) with priestly mediation—announcing the Branch who builds the temple and sits as priest on his throne.",
      },
      {
        ref: "1 Corinthians 1:30–31",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 30,
        endVerse: 31,
        role: "Gospel Fulfillment",
        insight:
          "Paul declares Jesus Christ became 'our righteousness' (dikaiosynē), echoing Jeremiah 23:6's plural grace so boasting rests exclusively in the Lord.",
      },
    ],
    ancientWorldDepth: {
      headline: "Theophoric Royal Bullae and Failed Coronation Oaths",
      body: "Archaeological excavations in Jerusalem's City of David have uncovered dozens of stamped clay seal impressions (bullae) from Jeremiah's exact generation—bearing royal and scribal names such as Gemaryahu and Yehukal ending in the Judahite suffix -yāhû. In the ancient Near East, throne names functioned as mini-manifestos announcing what kind of reign a monarch pledged to inaugurate. Yet Zedekiah violated his covenant oath before Nebuchadnezzar (Ezek 17:15–19) and left Judah's poor exploited (Jer 34:8–16). Against that hollow royal propaganda, Jeremiah's inverted name struck like a legal indictment: Judah's kings could not supply the righteousness they advertised.",
    },
    faithSignificance: {
      headline: "God Retires 'My Righteousness' and Gifts You 'Our Righteousness' in Christ",
      gospelConnection:
        "Jeremiah 23:6 draws a crisp, luminous line straight to 1 Corinthians 1:30 and 2 Corinthians 5:21. We never climb into God's presence presenting our own shaky résumé titled 'My Righteousness.' God raised up David's true Branch, Jesus—righteous in every step, faithful where every previous king collapsed—so that His obedience becomes OUR righteousness, shared corporately by every believer grafted into His household.",
      whyItMatters:
        "Private moral performance breeds two toxic twins: brittle pride when we succeed and crushing despair when we fail. Switching pronouns from singular 'my' to plural 'OUR' dismantles both. Security (beṭaḥ) no longer hangs on yesterday's spotless track record; it rests inside the unshakeable name of the King who covers His people.",
      livingApplication:
        "Notice one place today where you instinctively reach for self-justifying defensiveness or quiet shame. Consciously trade the Zedekiah badge ('my righteousness') for Jeremiah 23:6's banner: thank Christ aloud that He Himself—not your fluctuating performance—is your standing before the Father.",
    },
    quiz: [
      {
        prompt:
          "How does Jeremiah 23:6 invert the royal throne name of Judah's last king, Zedekiah (Ṣiḏqî-yāhû)?",
        options: [
          "It shifts into Imperial Aramaic syntax to address Nebuchadnezzar's royal bureaucracy directly",
          "It drops the covenant name YHWH from the title to signal future civic and moral renewal",
          "It swaps righteousness for vindication to forecast imminent military relief from Babylon",
          "It reverses word order and widens singular my to plural our, grounding righteousness in YHWH",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Jer 23:5–6",
        explanation:
          "Zedekiah (Ṣiḏqî-yāhû) means 'My righteousness is Yah' (-î); reversing the elements to YHWH Ṣiḏqēnû (-ēnû) shifts focus from a failed monarch's claim to God's corporate gift of righteousness.",
      },
      {
        prompt:
          "Which careful canonical observation explains why Jeremiah 33:16 applies 'The LORD Our Righteousness' to Jerusalem itself?",
        options: [
          "Because later editorial framing shifted royal hope exclusively toward a decentralized civic council",
          "Because Persian-period copyists may have transposed the adjacent nouns describing king and sanctuary",
          "Because the righteous Branch shares His own standing as the shared identity of His redeemed people and city",
          "Because Second-Temple readers began treating Zion's rebuilt limestone walls as inherently consecrated",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Jer 33:14–16",
        explanation:
          "Reading Jeremiah 23:6 beside Jeremiah 33:16 highlights covenant union: the Messiah does not hoard righteousness privately—He clothes His entire community and city in YHWH Ṣiḏqēnû.",
      },
      {
        prompt:
          "How do Paul's words in 1 Corinthians 1:30 echo the plural promise of YHWH Ṣiḏqēnû?",
        options: [
          "Christ Jesus becomes our righteousness, ruling out boasting in personal virtue before God",
          "Paul restricts corporate righteousness primarily to renewed priestly lineages serving the temple",
          "Believers share in royal righteousness only after matching the covenant fidelity of David's house",
          "Shared righteousness depends on preserving the ancient tribal boundaries between Judah and Israel",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "1 Cor 1:30–31",
        explanation:
          "Paul applies Jeremiah 23:6's Messianic title directly to Jesus: Christ Himself is our righteousness (dikaiosynē), anchoring both salvation and humility in Him.",
      },
    ],
    godCharacterRecap: {
      headline: "Where Human Kings Collapse, the Righteous Branch Becomes Our Shared Righteousness.",
      attributes: ["Righteous Branch", "Corporate Justifier", "Uniting King", "Secure Refuge"],
      summary:
        "Jeremiah 23:5–6 turns a weak monarch's broken name upside down to promise a faithful Davidic King whose spotless standing becomes the sheltering banner over His entire people.",
    },
    reflectionPrompt:
      "Where are you still quietly trying to sign life's checks with 'my righteousness' instead of resting inside YHWH Ṣiḏqēnû—the Lord who IS our righteousness?",
  },

  "sch-jeremiah-31-karath": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Jeremiah 31:31–34 as the climax of the Book of Consolation (Jer 30–33), unpacking the blood-cut covenant idiom that forms the longest OT quotation in the New Testament.",
    discoveryHook:
      "Open Hebrews 8:8–12 and you are looking at the longest uninterrupted Old Testament citation anywhere in the New Testament—Jeremiah 31:31–34, spoken while siege fires still smoldered in Judah's horizon. English politely says God will 'make' a new covenant, yet Hebrew reaches for a visceral, blood-stained verb: kāraṯ bǝrîṯ, literally 'CUT a covenant.' And notice the startling twist: God never blames His Torah for Sinai's failure—He relocates it from cold external stone directly onto the living core of the human heart.",
    wordUnpacking: [
      {
        heading: "Kāraṯ Bǝrîṯ: Cutting a Life-and-Death Oath",
        originalScript: "וְכָרַתִּי · בְּרִית חֲדָשָׁה",
        dir: "rtl",
        translit: "wǝḵāraṯtî bǝrîṯ ḥăḏāšāh",
        strongs: "H3772",
        lens: "grammar",
        body: "Biblical Hebrew almost never pairs 'make' (ʿāśāh) with 'covenant' (bǝrîṯ, H1285). Instead it insists on kāraṯ ('to cut', H3772)—recalling ancient ratification ceremonies where sacrificial animals were severed in two and covenant partners walked between the bloodied halves (Gen 15:10; Jer 34:18), silently declaring: 'May I become like this carcass if I shatter this vow.' Calling this bǝrîṯ ḥăḏāšāh ('new covenant') does not discard God's earlier faithfulness; it addresses the fatal asymmetry of Sinai, which was broken not by a flawed lawgiver, but by uncircumcised human hearts ('a covenant they broke').",
      },
      {
        heading: "Tôrāh on Qereḇ & Lēḇ: Same Instruction, New Address",
        originalScript: "בְּקִרְבָּם · עַל־לִבָּם",
        dir: "rtl",
        translit: "bǝqirbām / ʿal-libbām",
        strongs: "H8451",
        lens: "structure",
        body: "Careful reading keeps us from pitting 'Law' against 'Love.' Jeremiah 31:33 does not abolish God's tôrāh ('instruction, teaching', H8451)—it relocates it. Two paired prepositional phrases frame the heart transplant: 'I will put My tôrāh in their inward parts (qereḇ, H7130), and upon their heart (lēḇ, H3820) I will write it (kāṯaḇ, H3789).' Notice the exact verb kāṯaḇ echoes Exodus 31:18, where God's finger inscribed the Ten Words on stone tablets. External stone informs the mind while leaving the will cold; inner divine inscription rewires desire itself so obedience springs organically from intimacy.",
      },
      {
        heading: "Sālaḥ & Lōʾ ʾEzkor-ʿÔḏ: Legal Non-Prosecution, Not Amnesia",
        originalScript: "אֶסְלַח · לֹא אֶזְכָּר־עוֹד",
        dir: "rtl",
        translit: "ʾeslaḥ / lōʾ ʾezkār-ʿôḏ",
        strongs: "H5545",
        lens: "grammar",
        body: "Look closely at the tiny causal word kî ('FOR!') opening the closing sentence of verse 34. Knowing God intimately does not earn forgiveness—forgiveness creates the knowing. First comes sālaḥ ('forgive, pardon', H5545), a verb in the Old Testament whose subject is exclusively God alone. Then follows 'their sin I will remember (zāḵar, H2142) no more.' An omniscient Creator never develops memory loss; in covenant Hebrew, 'remembering' means acting upon a record—bringing a charge back to court (cf. Hos 8:13). 'Remember no more' is a binding royal pledge never to reopen a closed, pardoned docket.",
      },
      {
        heading: "Kullām Yēḏǝʿû ʾÔṯî: Unmediated Covenant Knowing",
        originalScript: "כֻּלָּם יֵדְעוּ אוֹתִי",
        dir: "rtl",
        translit: "kullām yēḏǝʿû ʾôṯî",
        strongs: "H3820",
        lens: "canonical-echo",
        body: "In verse 34, the verb yāḏaʿ ('know') carries deep relational intimacy rather than trivia mastery—every covenant member, 'from the least of them to the greatest,' walks in firsthand communion with Yahweh. That promise anticipates both Pentecost's outpoured Spirit (Joel 2:28–29; Acts 2:17) and the New Testament's affirmation that all believers share one Teacher and direct access to the Father (1 John 2:27; Heb 10:19–22).",
      },
    ],
    companionScriptures: [
      {
        ref: "Jeremiah 34:18–20",
        bookCode: "JER",
        chapter: 34,
        startVerse: 18,
        endVerse: 20,
        role: "Covenant Idiom",
        insight:
          "Explicitly depicts Judah's leaders walking between a calf cut in two—showing why Jeremiah's contemporaries immediately felt the deadly weight of kāraṯ bǝrîṯ.",
      },
      {
        ref: "Exodus 31:18",
        bookCode: "EXO",
        chapter: 31,
        startVerse: 18,
        endVerse: 18,
        role: "Stone Precedent",
        insight:
          "God's finger inscribed (kāṯaḇ) the covenant on tablets of stone—the exact writing verb Jeremiah 31:33 transfers onto the human heart.",
      },
      {
        ref: "Luke 22:19–20",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 19,
        endVerse: 20,
        role: "Cup of Cutting",
        insight:
          "At Passover, Jesus lifts the cup declaring 'This cup is the new covenant in My blood'—ratifying Jeremiah 31's promised kāraṯ bǝrîṯ at Calvary.",
      },
      {
        ref: "Hebrews 8:8–12",
        bookCode: "HEB",
        chapter: 8,
        startVerse: 8,
        endVerse: 12,
        role: "NT Anchor",
        insight:
          "Reproduces Jeremiah 31:31–34 in full—the longest continuous OT quotation in the New Testament—to unveil Christ as the superior Mediator of an unbreakable pact.",
      },
    ],
    ancientWorldDepth: {
      headline: "Hittite Suzerainty Treaties and Broken Marriage Vows",
      body: "Second- and first-millennium BC ancient Near Eastern treaties routinely stored duplicate copies on clay or stone inside temple sanctuaries and listed curses for disloyalty. Even closer to home, Jeremiah 31:32 invokes the metaphor of a faithful husband ('though I was a husband [bāʿal] to them'). Sinai had all the legal clarity of a flawless marriage contract, yet written text on limestone cannot generate affection in a straying heart. Notice that Jeremiah addresses both 'the house of Israel and the house of Judah,' refusing to let imperial deportation shatter God's covenant family.",
    },
    faithSignificance: {
      headline: "Christ Walked Between the Halves So Your Record Stays Permanently Closed",
      gospelConnection:
        "Just as the flaming torch alone passed between Abraham's halved animals in Genesis 15:17, Jesus took the entire blood-curse of kāraṯ bǝrîṯ upon Himself at the Cross. Lifting the Last Supper cup (Luke 22:20), He did not hand us a heavier stone chisel; He bought full legal non-prosecution ('remember their sins no more') and sent the Spirit to write God's joyful wisdom right inside our hearts (2 Cor 3:3).",
      whyItMatters:
        "Many believers live as though forgiven sins sit in a dusty filing cabinet waiting for God to yank them out on a bad week. Jeremiah 31:34 corrects that fear decisively: 'I will remember no more' means God refuses to cross-examine you with debts already settled by His Son's blood.",
      livingApplication:
        "Pick one past failure that still replays silently in your conscience like an unclosed lawsuit. Write down Jeremiah 31:34 beside it, and practice answering that accusing memory with God's own courtroom verdict: 'Forgiven—and legally closed forever.'",
    },
    quiz: [
      {
        prompt:
          "What concrete ancient practice underlies Hebrew's insistence on 'cutting' (kāraṯ, H3772) rather than merely 'making' a covenant?",
        options: [
          "Inscribing royal vassal names directly onto baked Babylonian cylinder seals",
          "Trimming parchment sheet edges before depositing a treaty inside the archive",
          "Severing sacrificial animals and passing between them as a self-binding oath",
          "Breaking unleavened barley bread formally before elders at the city gate",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Jer 34:18–20",
        explanation:
          "Hebrew insists on 'cutting' (kāraṯ, H3772) a covenant; passing between halved sacrifices (Genesis 15:10; Jeremiah 34:18) dramatized the solemn pledge that breaking the covenant invites judgment—an oath Christ bore at Calvary.",
      },
      {
        prompt:
          "How should we interpret 'I will remember their sins no more' (Jer 31:34) with theological precision?",
        options: [
          "God gradually releases historical recall of forgiven transgressions across subsequent eras",
          "It pledges legally never to reopen, prosecute, or hold pardoned sins against His people",
          "It guarantees that forgiven offenses leave zero earthly consequences in human community",
          "It applies mainly to inadvertent ritual lapses rather than deliberate covenant betrayal",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Heb 8:8–12",
        explanation:
          "In Hebrew covenant idiom, zāḵar ('remember', H2142) often denotes taking judicial action; God vows never to revive a pardoned charge (Hebrews 8:8–12).",
      },
      {
        prompt:
          "What stays the SAME and what CHANGES between Sinai and the New Covenant in Jeremiah 31:33?",
        options: [
          "Both the substance of God's instruction and His covenant expectations are wholly replaced",
          "The written tablets remain central while distinct supplementary norms govern restored Judah",
          "God sets aside moral obligation permanently in favor of spontaneous inner religious sentiment",
          "God's holy instruction stays constant while moving inward from external stone onto the living human heart",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Exod 31:18",
        explanation:
          "Using Exodus 31:18's exact verb kāṯaḇ ('write', H3789), Jeremiah 31:33 teaches internalization—not abolition—of God's life-giving tôrāh.",
      },
    ],
    godCharacterRecap: {
      headline: "God Does Not Lower His Standard—He Writes It Inside Our Hearts by Grace.",
      attributes: ["Covenant-Cutter", "Heart-Inscriber", "Sole Forgiver", "Personally Known"],
      summary:
        "Jeremiah 31:31–34 replaces cold stone pressure with a blood-ratified New Covenant anchored in direct knowing, inward transformation, and permanent legal pardon.",
    },
    reflectionPrompt:
      "Which command of God still feels like heavy external stone to you—and how might inviting the Spirit to write it inside your heart change how you meet it today?",
  },

  "sch-w6-lam-3-chasde": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside six tightly woven acrostic verses—Lamentations 3:21–26—at the exact architectural center of grief, where plural mercies rise out of Jerusalem's smoking rubble.",
    discoveryHook:
      "Picture a poet wandering past blackened temple beams and silent city gates in 586 BC. Yet right at the mathematical dead-center of the entire book of Lamentations, he refuses to let despair write unstructured noise. Using a demanding triple-line Hebrew alphabet (three consecutive verses per letter), he hits the letter ḥēṯ (ח)—and grief erupts into plural covenant mercies. Not a rationed eyedropper, not a recycled reserve from yesterday, but wave upon wave dropping fresh with every sunrise like wilderness manna.",
    wordUnpacking: [
      {
        heading: "Ḥasdê & Raḥămîm: Intensive Plurals Against Singular Ruin",
        originalScript: "חַסְדֵי יְהוָה · רַחֲמָיו",
        dir: "rtl",
        translit: "ḥasdê YHWH / raḥămāyw",
        strongs: "H2617",
        lens: "grammar",
        body: "Notice what English translations often flatten: both love-words in verse 22 stand in the intensive plural. Ḥasdê (plural construct of ḥeseḏ, H2617) means 'acts of steadfast, loyal covenant devotion,' paired directly with raḥămîm (H7356), derived from reḥem ('womb')—literally deep, visceral maternal compassions that never dry up. Singular ruin crushed Jerusalem, yet plural mercy outnumbered the ashes. Notice also a subtle textual jewel: the standard Masoretic reading says tāmǝnû ('we are not consumed'), echoing God's covenant preservation in Malachi 3:6, while several manuscripts read tammû ('His mercies never end'), harmonizing smoothly with the parallel verb kālû ('never fail').",
      },
      {
        heading: "Lab-bǝqārîm & ʾĔmûnāṯeḵā: Dawn Manna and Amen-Faithfulness",
        originalScript: "חֲדָשִׁים לַבְּקָרִים · אֱמוּנָתֶךָ",
        dir: "rtl",
        translit: "ḥăḏāšîm lab-bǝqārîm / ʾĕmûnāṯeḵā",
        strongs: "H530",
        lens: "canonical-echo",
        body: "Hebrew says 'new every morning' using the plural noun lab-bǝqārîm ('at the mornings')—highlighting relentless daily regularity. Just like Exodus 16's wilderness manna, which spoiled if hoarded and fell fresh every daybreak, today's mercy arrives exactly when today's sun clears the ridge. Immediately the poet shifts out of third person ('His') into direct second-person prayer: 'Great is YOUR faithfulness!' That noun ʾĕmûnāh (H530) shares the root ʾ-m-n with Hebrew 'Amen!'—firm, reliable rock you can lean your entire weight against without collapsing.",
      },
      {
        heading: "Ḥēṯ × 3 → Ṭêṯ × 3: The Triple Acrostic Pivot",
        originalScript: "חֶלְקִי · טוֹב יְהוָה",
        dir: "rtl",
        translit: "ḥelqî / ṭôḇ YHWH",
        strongs: "H2506",
        lens: "structure",
        body: "Lamentations 3 houses sixty-six verses—three straight lines for every letter of the 22-letter Hebrew alphabet. Verses 22–24 each open with ח (ḥēṯ): ḥasdê (mercies), ḥăḏāšîm (new), and ḥelqî ('my portion', H2506). That third noun steals the vocabulary of Numbers 18:20, where landless Levites learned Yahweh Himself was their inheritance. When Babylonian fire consumed every acre and wall, God remained the one unburned estate. Then verses 25–27 launch a triple ט (ṭêṯ), opening with ṭôḇ ('good!', H2896) three consecutive times—deliberately re-anchoring hope inside God's unchanging goodness.",
      },
      {
        heading: "Yāḥal & Dûmām: Silent Trust That Refuses Panic",
        originalScript: "וְיָחִיל דּוּמָם",
        dir: "rtl",
        translit: "wǝyāḥîl dûmām",
        strongs: "H1748",
        lens: "grammar",
        body: "Verse 21 reveals hope is not naïve optimism; the poet deliberately 'calls this back to mind' (lit. 'returns this to my heart,' hēšîḇ ʾel-lēḇ). Out of that mental discipline flows both yāḥal ('wait expectantly', H3176) and the rare adverb dûmām (H1748, appearing only three times in the Old Testament: here, Isa 47:5, and Hab 2:19), meaning 'in hushed silence.' Waiting quietly is not passive numbness—it is refusing to drown out God's faithfulness with frantic panic while salvation unfolds.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 16:14–21",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 14,
        endVerse: 21,
        role: "Daily Ration Pattern",
        insight:
          "Wilderness manna gathered 'morning by morning' teaches Israel the exact rhythm of Lamentations 3:23—fresh grace delivered precisely for today's step.",
      },
      {
        ref: "Numbers 18:20",
        bookCode: "NUM",
        chapter: 18,
        startVerse: 20,
        endVerse: 20,
        role: "Portion Theology",
        insight:
          "God tells landless Levites 'I am your portion (ḥēleq) and inheritance'—reclaimed by Lamentations 3:24 after every Judean deed burned.",
      },
      {
        ref: "Psalm 73:25–26",
        bookCode: "PSA",
        chapter: 73,
        startVerse: 25,
        endVerse: 26,
        role: "Unburned Estate",
        insight:
          "When flesh and heart fail, Asaph echoes ḥēleq: God stays the strength and portion of the soul forever.",
      },
      {
        ref: "2 Timothy 2:11–13",
        bookCode: "2TI",
        chapter: 2,
        startVerse: 11,
        endVerse: 13,
        role: "Faithful Always",
        insight:
          "Even when human loyalty stumbles, Christ remains faithful (pistos)—the New Testament echo of ʾĕmûnāh, incapable of denying His own covenant character.",
      },
    ],
    ancientWorldDepth: {
      headline: "City Laments and disciplined Grief in the Ancient Near East",
      body: "Mesopotamian scribes also penned mourning poems after fallen cities—most famously the Sumerian Lamentation over the Destruction of Ur—yet those texts blamed fickle, quarreling deities who abandoned their temples out of whim. Lamentations stands apart because Israel refuses either denial or cynicism. By forcing raw trauma into a disciplined alphabetical cage (from Aleph to Tav), the poet gives suffering a complete A-to-Z voice—and discovers inside the very architecture of lament that God's covenant mercies outlast the rubble.",
    },
    faithSignificance: {
      headline: "Hope Is Not Pretending the Smoke Is Gone—It Is Preaching Dawn Inside the Ashes",
      gospelConnection:
        "Notice Lamentations 3 never skips straight past darkness; verses 1–20 bleed honest anguish before verse 21 turns the wheel. That pattern climaxes in Jesus Himself—who quoted Psalm 22 from the Cross, entrusted His spirit quietly into the Father's hands, and emerged on the first morning of a new week carrying fresh, unexhausted resurrection mercies for every dawn that follows.",
      whyItMatters:
        "Most of us try to carry Tuesday's mercy into next Friday's crisis, exhausting ourselves worrying about griefs that have not even arrived. Lamentations 3:23 gently recalibrates our anxiety: God does not issue lifetime bulk reserves; He delivers fresh compassions each morning right where your feet touch the floor.",
      livingApplication:
        "Follow verse 21's verb literally tonight: instead of rehearsing worst-case scenarios, intentionally 'return to your heart' one concrete proof of God's faithfulness from this past week. Go to sleep expecting tomorrow's fresh morning delivery.",
    },
    quiz: [
      {
        prompt:
          "Why does the poet use plural nouns—ḥasdê (H2617) and raḥămîm (H7356)—at the center of Lamentations 3:22?",
        options: [
          "Because Jerusalem's mourners still invoked multiple regional patron titles during the Babylonian siege",
          "Because Classical Hebrew grammar lacked ordinary singular nouns to express faithful covenant love",
          "To counter singular catastrophe with overflowing waves of covenant mercy and deep compassion",
          "To imply that divine mercies accrued chiefly to surviving priestly lineages inside the sanctuary",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Lam 3:22",
        explanation:
          "Intensive plurals—ḥasdê (H2617) and raḥămîm (H7356, rooted in reḥem, 'womb')—turn mercy from a thin trickle into abundant, ceaseless covenant devotion matching Israel's deepest wounds.",
      },
      {
        prompt:
          "What Exodus rhythm shines inside the plural time phrase lab-bǝqārîm ('every morning') in verse 23?",
        options: [
          "Reconstructing sanctuary bronze altars twice each agricultural cycle after exile",
          "Sounding the ceremonial silver trumpets strictly upon consecutive new moon assemblies",
          "Reciting the entire scroll of Deuteronomy publicly during each seventh sabbatical year",
          "Daily wilderness manna arriving fresh every sunrise rather than hoarded from yesterday",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Exod 16:14–21",
        explanation:
          "Like Exodus 16's manna falling at daybreak, lab-bǝqārîm ('at the mornings') affirms mercy is calibrated to today's actual load—always fresh, never stale.",
      },
      {
        prompt:
          "How does ḥelqî ('my portion', H2506) in verse 24 reframe the poet's total loss of land and temple?",
        options: [
          "It adapts Levitical inheritance theology, affirming God Himself remains an unburned covenant estate",
          "It hints that Babylon would restore half of Judah's ancestral estates before long",
          "It seeks to soften the emotional pain of losing Jerusalem through detached stoicism",
          "It urges scattered survivors to turn inward away from visible covenant community",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Num 18:20; Ps 73:26",
        explanation:
          "Borrowing ḥēleq from Numbers 18:20 (and echoed in Psalm 73:26), ḥelqî ('my portion', H2506) declares that when geography and masonry vanish, God Himself remains the soul's indestructible portion.",
      },
    ],
    godCharacterRecap: {
      headline: "Every Sunrise Delivers Fresh, Plural Waves of Mercy That Outlive Every Ash Pile.",
      attributes: ["Abundant Mercy", "Dawn-Faithful", "Unburned Portion", "Quietly Trusted"],
      summary:
        "Right inside the smoke of fallen Jerusalem, Lamentations 3:21–26 teaches grief to breathe by anchoring daily hope in God's unchanging ʾĕmûnāh.",
    },
    reflectionPrompt:
      "What sorrow feels hardest to sit with right now—and what shifts when you deliberately 'return to your heart' tomorrow morning's fresh wave of mercy?",
  },

  "sch-ezk-36-leb": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside three surgical verses—Ezekiel 36:25–27—where five consecutive divine 'I will' promises supply the exact Old Testament script behind Jesus' talk with Nicodemus.",
    discoveryHook:
      "Read John 3:10 and feel the playful sting of Jesus' surprise: 'You are Israel's teacher, and you do not understand these things?' He had just told Nicodemus that entering the kingdom requires being 'born of water and the Spirit.' Why should a first-century Pharisee have instantly recognized that pairing? Because Ezekiel 36:25–27 had been sitting open in Israel's scroll for six centuries—stacking clean water, a removed stone heart, living flesh, and God's indwelling Spirit inside five unbroken 'I will' promises.",
    wordUnpacking: [
      {
        heading: "Zāraq Mayim Ṭǝhôrîm: Priestly Cleansing Before Renewal",
        originalScript: "וְזָרַקְתִּי עֲלֵיכֶם מַיִם טְהוֹרִים",
        dir: "rtl",
        translit: "wǝzāraqtî ʿălêḵem mayim ṭǝhôrîm",
        strongs: "H2236",
        lens: "grammar",
        body: "Ezekiel is a priest writing to exiles who feel hopelessly stained by idolatry and bloodshed. He opens with the exact priestly verb zāraq ('sprinkle, dash', H2236), used throughout Leviticus and Numbers for sacrificial blood and the water of purification (Num 19:18–20). Notice the adjective ṭǝhôrîm ('clean, ritually pure', H2889): exile did not leave Israel merely dusty or discouraged; it left them defiled. God's rescue therefore begins not with moral nagging, but with gracious washing that strips away guilt and idolatry's residue.",
      },
      {
        heading: "Lēḇ hā-ʾEḇen → Lēḇ Bāśār: Transplant, Not Tune-Up",
        originalScript: "לֵב הָאֶבֶן · לֵב בָּשָׂר",
        dir: "rtl",
        translit: "lēḇ hā-ʾeḇen / lēḇ bāśār",
        strongs: "H68",
        lens: "structure",
        body: "Hebrew anthropology treats lēḇ (H3820) not primarily as romantic emotion, but as the control center of thought, conscience, and will. Notice the diagnostic realism of ʾeḇen ('stone', H68): cold, rigid, impenetrable, deaf to command. God never offers to buff, polish, or educate a stone heart into softness. He uses sūr ('remove, rip out', H5493) and replaces it with bāśār ('flesh', H1320)—not Paul's later sinful 'flesh,' but warm, living, responsive tissue capable of feeling awe, grief, and joyful love for God.",
      },
      {
        heading: "Rûḥî Bǝqirbǝḵem: Power Before Command",
        originalScript: "וְאֶת־רוּחִי אֶתֵּן בְּקִרְבְּכֶם",
        dir: "rtl",
        translit: "wǝʾeṯ-rûḥî ʾettēn bǝqirbǝḵem",
        strongs: "H7307",
        lens: "canonical-echo",
        body: "Verse 27 draws the decisive distinction between Sinai and New Creation. Sinai placed God's command outside a stone tablet; Ezekiel places God's own rûaḥ ('Spirit', H7307) inside the rebuilt chest—shifting from 'a new spirit' (v. 26, renewed human disposition) to 'MY Spirit' (v. 27, Yahweh's own personal presence). Only THEN comes ʿāśāh ('I will cause you to walk', H6213). Divine indwelling always precedes human obedience: holiness grows as the fruit of internal life, never as the entry fee to earn it.",
      },
    ],
    companionScriptures: [
      {
        ref: "Numbers 19:17–20",
        bookCode: "NUM",
        chapter: 19,
        startVerse: 17,
        endVerse: 20,
        role: "Cleansing Rite",
        insight:
          "Establishes priestly water sprinkling (zāraq) to remove the deepest impurity of death—background for Ezekiel's 'clean water' promise.",
      },
      {
        ref: "Deuteronomy 30:6",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 6,
        endVerse: 6,
        role: "Torah Seed",
        insight:
          "Already anticipates the heart surgery of Ezekiel 36: God Himself circumcising human hearts so Israel can love Him wholeheartedly.",
      },
      {
        ref: "John 3:3–10",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 3,
        endVerse: 10,
        role: "Direct Fulfillment",
        insight:
          "Jesus joins 'water and the Spirit' directly from Ezekiel 36:25–27—explaining why a learned teacher like Nicodemus should have spotted the promise instantly.",
      },
      {
        ref: "Titus 3:5–6",
        bookCode: "TIT",
        chapter: 3,
        startVerse: 5,
        endVerse: 6,
        role: "Apostolic Echo",
        insight:
          "Paul pairs the 'washing of regeneration' with 'renewal by the Holy Spirit,' distilling Ezekiel 36:25–27 into crisp gospel prose.",
      },
    ],
    ancientWorldDepth: {
      headline: "Why God Cleansed Israel 'For His Own Holy Name'",
      body: "Just three verses earlier (Ezek 36:22–23), God strips away every illusion of earned merit: 'It is not for your sake, O house of Israel, that I am about to act, but for the sake of My holy name.' In ancient Near Eastern geopolitics, a defeated people's exile appeared to prove their patron deity was weak or indifferent. Babylon mocked Yahweh's fallen sanctuary. God answers not by lowering standards, nor by waiting for exiles to earn parole, but by unilaterally cleansing His people and planting His own Spirit inside them so the nations finally see His true glory.",
    },
    faithSignificance: {
      headline: "Stop Trying to Chisel Stone Into Life—Ask the Great Surgeon for Flesh",
      gospelConnection:
        "Every single active verb across Ezekiel 36:25–27 belongs solely to God: I will sprinkle, I will cleanse, I will give, I will remove, I will put, I will cause. That relentless wave of monergistic grace is the bedrock of the New Birth Jesus preached in John 3. At the Cross, Christ provided the cleansing water (cf. John 19:34; 1 John 5:6), and at Pentecost He poured out the promised Spirit to animate stone-cold hearts.",
      whyItMatters:
        "Religious exhaustion happens whenever we quietly rewrite Ezekiel 36 in the second person—'YOU must scrub yourself clean, YOU must soften your stone heart, and THEN God will move in.' Ezekiel frees weary hearts by keeping the surgery completely in God's hands.",
      livingApplication:
        "Identify one area where your heart has quietly hardened into stone—bitterness, numbness toward Scripture, stubborn impatience. Rather than forcing surface politeness, pray Ezekiel 36:26 honestly: ask God to remove the stone and transplant responsive, Spirit-led flesh.",
    },
    quiz: [
      {
        prompt:
          "Why did Jesus gently express surprise that Nicodemus missed 'born of water and the Spirit' in John 3:5–10?",
        options: [
          "Because pairing water with spirit borrowed an unfamiliar idiom from Stoic natural philosophy",
          "Because Ezekiel had already joined cleansing water and indwelling Spirit for covenant renewal",
          "Because Pharisaic teachers focused almost exclusively on oral tradition over written prophecy",
          "Because water and spirit served as shorthand for seasonal autumn rains during the festival",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "John 3:3–10",
        explanation:
          "As 'Israel's teacher,' Nicodemus knew Ezekiel 36:25–27 intimately—water cleansing past defilement and Spirit empowering new inner life.",
      },
      {
        prompt:
          "What sequence in Ezekiel 36:27 guards the gospel against legalism?",
        options: [
          "First Israel softens its stubborn heart, after which Yahweh grants ritual water cleansing",
          "First exiles reconstruct Jerusalem's sanctuary walls, after which inner renewal commences",
          "God cleanses and plants His Spirit first, and obedient walking follows as enabled fruit",
          "Educated moral resolve gradually renders ongoing inner dependence on the Spirit redundant",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Ezek 36:25–27",
        explanation:
          "Every transforming verb across Ezekiel 36:25–27 is God's initiative ('I will sprinkle… cleanse… remove… put…'); obedience is the result of divine indwelling, never its prerequisite.",
      },
      {
        prompt:
          "How does 'heart of flesh' (lēḇ bāśār, H1320) function differently in Ezekiel 36:26 than 'flesh' (sarx) often does in Paul's letters?",
        options: [
          "It signifies a warm, tender, God-responsive heart contrasted with cold stone",
          "It anticipates Paul's diagnostic label for rebellious fallen human desires",
          "It promises physical indestructibility to exiles dwelling inside Babylon",
          "It echoes Moses' injunction to bind carved reminders permanently on the body",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Ezek 36:26",
        explanation:
          "Always read words inside their author's context: in Ezekiel 36:26, lēḇ bāśār (H1320, 'heart of flesh') means alive, tender, and responsive—the exact opposite of dead stone.",
      },
    ],
    godCharacterRecap: {
      headline: "God Does Not Sandpaper Dead Stone—He Performs a Full Heart Transplant.",
      attributes: ["Water-Cleanser", "Stone-Remover", "Spirit-Giver", "Obedience-Maker"],
      summary:
        "Across five sweeping 'I will' promises, Ezekiel 36:25–27 unveils pure sovereign grace: God washes defilement away, removes dead stone, and puts His own living Spirit inside.",
    },
    reflectionPrompt:
      "Where have you been exhausting yourself trying to polish dead stone by sheer willpower instead of letting God transplant soft, living flesh?",
  },

  "sch-w6-ezk-37-ruach": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the entire Valley of Dry Bones vision—Ezekiel 37:1–14—to trace the single Hebrew word rûaḥ ten times across breath, wind, and Spirit in a two-stage replay of Genesis 2:7.",
    discoveryHook:
      "Drop into the center of a silent, sun-bleached battlefield where no grave was ever dug. Across fourteen electric verses, Ezekiel fires a single Hebrew word ten times—רוּחַ (rûaḥ)—seamlessly shifting between three English concepts: physical breath inside lungs, cosmic wind sweeping from the four corners of the sky, and Yahweh's own indwelling Spirit. Watch the choreography in verses 7–9 closely: God intentionally stops halfway after assembling ligaments, flesh, and skin, leaving a valley full of flawless corpses—until the Breath of Genesis 2:7 strikes them upright.",
    wordUnpacking: [
      {
        heading: "Rûaḥ × 10: One Syllable Fusing Breath, Wind, and Spirit",
        originalScript: "רוּחַ · רוּחוֹת · רוּחִי",
        dir: "rtl",
        translit: "rûaḥ / rûḥôṯ / rûḥî",
        strongs: "H7307",
        lens: "structure",
        body: "English translators are forced to pick 'breath,' 'wind,' or 'Spirit' on each line, accidentally breaking Ezekiel's brilliant sonic thread. Hebrew keeps all ten occurrences anchored inside one consonant frame (ר־ו־ח). It moves from God's transporting Spirit (v. 1), to physical breath entering corpses (vv. 5, 6, 8), to the four cosmic winds summoned across heaven (v. 9), and finally to God's own personal covenant Spirit—rûḥî ('My Spirit', v. 14). Hearing them as one unbroken note reveals that physical renewal and spiritual resurrection flow from the exact same divine Source.",
      },
      {
        heading: "Ûpǝḥî (Nāpaḥ): Exact Verb Replay of Eden's First Breath",
        originalScript: "וּפְחִי בַּהֲרוּגִים הָאֵלֶּה",
        dir: "rtl",
        translit: "ûpǝḥî bahărûgîm hāʾēlleh",
        strongs: "H5301",
        lens: "canonical-echo",
        body: "In verse 9, Ezekiel commands the wind: ûpǝḥî ('and breathe!', feminine singular imperative of nāpaḥ, H5301). Nāpaḥ appears only twelve times in the entire Hebrew Bible—most famously in Genesis 2:7, where Yahweh bends over lifeless dust and breathes the breath of life into Adam's nostrils. By summoning that exact verb inside a valley of slain skeletons, Ezekiel reveals that Israel's return from exile is far more than political repatriation: it is a brand-new Genesis, a second creation spoken straight out of dust.",
      },
      {
        heading: "ʿĂṣāmôṯ Yǝḇēšôṯ Mǝʾōḏ: The Horror of Unburied Hopelessness",
        originalScript: "יְבֵשׁוֹת מְאֹד",
        dir: "rtl",
        translit: "yǝḇēšôṯ mǝʾōḏ",
        strongs: "H6106",
        lens: "grammar",
        body: "The phrase 'very dry bones' (ʿăṣāmôṯ yǝḇēšôṯ mǝʾōḏ, H6106) carried visceral horror in the ancient world. Leaving slain bodies unburied beneath desert sun—stripped clean by birds and bleached bone-white—signified the absolute curse of covenant abandonment (Deut 28:26). No wonder verse 11 echoes the exiles' actual street proverb: 'Our bones are dried up, and our hope has perished; we are cut off!' God waits until human despair reaches zero percent before answering with 'I will open your graves' (v. 12).",
      },
      {
        heading: "Two-Stage Assembly: Why Structure Without Spirit Stays Flat",
        originalScript: "וְרוּחַ אֵין בָּהֶם",
        dir: "rtl",
        translit: "wǝrûaḥ ʾên bāhem",
        strongs: "H2416",
        lens: "structure",
        body: "Look at the deliberate pause at the end of verse 8: rattling noise brings bone to bone, tendons lock, muscle swells, skin seals cleanly—'but there was no breath (rûaḥ) in them.' That pause prevents a fatal delusion. You can organize institutions, restore programs, polish doctrine, and reconstruct flawless outward anatomy—and still stand staring at a motionless cemetery. Life (ḥāyāh, H2416) only erupts when prophetic proclamation calls directly on the Spirit Himself.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:7",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 7,
        endVerse: 7,
        role: "Creation Template",
        insight:
          "Uses Ezekiel's exact two-step sequence and rare verb nāpaḥ (H5301): form body from dust first, then breathe living breath inside.",
      },
      {
        ref: "John 3:8",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 8,
        endVerse: 8,
        role: "Greek Pneuma Pun",
        insight:
          "Jesus taps the Greek twin of rûaḥ—pneuma—sliding seamlessly between 'wind' blowing where it wills and 'Spirit' birthing new life.",
      },
      {
        ref: "John 20:21–22",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 21,
        endVerse: 22,
        role: "Live Replay",
        insight:
          "On Easter evening, the risen Jesus literally breathes (emphysaō, the LXX verb for nāpaḥ in Gen 2:7 and Ezk 37:9!) onto His disciples: 'Receive the Holy Spirit.'",
      },
      {
        ref: "Romans 8:10–11",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 10,
        endVerse: 11,
        role: "Resurrection Guarantee",
        insight:
          "Paul turns Ezekiel 37:14's 'I will put My Spirit in you and you will live' into the personal guarantee of our future bodily resurrection.",
      },
    ],
    ancientWorldDepth: {
      headline: "Bone-White Defeat vs. the God Who Preaches to Graves",
      body: "In ancient Israel, gathering a loved one's bones into an ancestral rock tomb (ossuary/burial bench) mattered intensely; 'gathered to his people' was the tender idiom of peace. Battlefield bones left unburied under Babylonian sky meant absolute defeat and severed lineage. Against that brutal reality, Ezekiel's opening vision deliberately steps beyond national revival rhetoric—laying the conceptual stepping-stone for Israel's later full-blown doctrine of bodily resurrection (cf. Dan 12:2; Isa 26:19) culminating in Christ's empty tomb.",
    },
    faithSignificance: {
      headline: "The Risen Jesus Still Breathes Genesis-2 Life Into Motionless Corridors",
      gospelConnection:
        "Ezekiel 37's two-stage miracle reaches breathtaking climax on Resurrection evening in John 20:22. John reaches for the exact Septuagint verb emphysaō—used in both Genesis 2:7 and Ezekiel 37:9—as the risen Christ breathes straight onto trembling disciples. The same Spirit who hovered over dark waters, filled Adam's clay lungs, and raised an army from a sun-bleached valley now fills the Church for mission.",
      whyItMatters:
        "So many seasons whisper Israel's verse 11 despair: 'Too late. Too dry. Cut off.' Ezekiel 37 refuses to grade God's power by how dry the bones look. When asked 'Can these bones live?', Ezekiel models honest faith: 'O Lord GOD, only You know'—and then obeys by speaking the Word and calling on the Spirit.",
      livingApplication:
        "Stop trying to muscle dead situations upright through louder strategy alone. Name one 'assembled-yet-breathless' habit, prayer group, or ministry area—and explicitly invite the rûaḥ of God to blow across it today.",
    },
    quiz: [
      {
        prompt:
          "What rare Hebrew verb links Ezekiel 37:9 directly back to Genesis 2:7—and is echoed by the Greek verb in John 20:22?",
        options: [
          "Bārāʾ describing effortless divine creation spoken out of nothing",
          "Nāpaḥ describing breathing life in, framing revival as new creation",
          "Šāḇaṯ describing sovereign rest following completed creative labor",
          "Kāraṯ describing cutting sacrificial halves to seal a covenant oath",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Gen 2:7; John 20:22",
        explanation:
          "Hebrew nāpaḥ (H5301, rendered emphysaō in the LXX) binds Eden's first breath (Genesis 2:7), Ezekiel 37:9's valley, and the risen Jesus breathing the Spirit onto His disciples in John 20:22.",
      },
      {
        prompt:
          "What spiritual warning sits inside the deliberate pause at the end of Ezekiel 37:8 ('there was no breath in them')?",
        options: [
          "The two-stage sequence reflected limitations in addressing slain bones within a single decree",
          "The dried condition of the battlefield bones delayed immediate bodily reanimation by a day",
          "The prophet's hesitation during the initial oracle temporarily postponed the second command",
          "Structure, doctrine, and outward form without God's indwelling Spirit leave a body lifeless",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Ezek 37:7–10",
        explanation:
          "God purposefully separates assembly (vv. 7–8) from animation (vv. 9–10) to prove true revival requires the living breath (rûaḥ) of the Spirit.",
      },
      {
        prompt:
          "Why does Hebrew's single word rûaḥ create a richer symphony across Ezekiel 37:1–14 than English translations easily capture?",
        options: [
          "It holds breath, wind, and Spirit in one noun, unifying physical and spiritual life",
          "It echoes an acrostic pattern naming twelve scattered exilic settlements in Babylon",
          "It carries solely the meteorological sense of desert storm-wind in poetic visions",
          "It reflects a mid-chapter shift from Classical Hebrew idiom into Imperial Aramaic",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "John 3:8",
        explanation:
          "One Hebrew root (rûaḥ, H7307) unites physical breath (vv. 5–8), four winds (v. 9), and Yahweh's Spirit (v. 14)—a polysemy Jesus later echoed with Greek pneuma in John 3:8.",
      },
    ],
    godCharacterRecap: {
      headline: "No Valley Is Too Sun-Bleached—God's Word Plus Breath Raises Living Armies.",
      attributes: ["Breath-Sender", "Grave-Opener", "Second-Creator", "Spirit-Implanter"],
      summary:
        "Ezekiel 37:1–14 replays Eden inside a graveyard, showing that when outward form meets Yahweh's spoken Word and living rûaḥ, despairing skeletons rise to their feet.",
    },
    reflectionPrompt:
      "Where in your life do you feel like Ezekiel's valley saying 'Our bones are dried up'—and will you echo Ezekiel's humble prayer: 'O Lord GOD, only You know'?",
  },

  "sch-w7-ezk-47-river": {
    scopeKind: "macro-context",
    scopeSummary:
      "We walk four thousand cubits downstream in Ezekiel 47:1–12, watching a tributary-free temple trickle expand until it literally heals the Dead Sea and blossoms into Revelation 22.",
    discoveryHook:
      "Stand at the threshold of Ezekiel's visionary temple and look down: only a modest trickle slips beneath the south edge of the east door. Wait—check the surrounding hills. Not a single tributary, wadi, or mountain spring ever joins this stream. Yet every thousand cubits (~1,500 feet) the angelic surveyor walks out, the current swells geometrically on its own: ankles, knees, waist, and finally deep enough for swimming. And when that fresh current hits earth's deadest salt lake, Hebrew reaches for a doctor's word: the brine is literally healed alive.",
    wordUnpacking: [
      {
        heading: "Mipṯān: Sacred Presence as the Sole Source",
        originalScript: "מִתַּחַת מִפְתַּן הַבַּיִת",
        dir: "rtl",
        translit: "mittaḥaṯ mipṯan hab-bayiṯ",
        strongs: "H4670",
        lens: "structure",
        body: "The stream starts beneath the mipṯān ('threshold, doorstep', H4670) of the temple—facing east toward the exact direction God's glory departed in Ezekiel 11 and returned in Ezekiel 43. Notice the theological genius of omitting tributaries: the river grows solely because its source is God's own radiant presence inside the sanctuary. Just as Eden's single river split to water four corners of the earth (Gen 2:10–14), God's renewed house becomes the unstoppable headwater of new creation.",
      },
      {
        heading: "Mê Śāḥû: The Hapax Swimming River",
        originalScript: "מֵי שָׂחוּ",
        dir: "rtl",
        translit: "mê śāḥû",
        strongs: "H7813",
        lens: "grammar",
        body: "Four exact measurements of one thousand cubits (~1,500 ft / 450 m each) escalate relentlessly: ʾopsayim (ankles), birkayim (knees), moṯnayim (waist), and finally mê śāḥû ('waters of swimming', H7813). Śāḥû is a biblical hapax legomenon—appearing this single time in the entire Old Testament—coined vividly to mark the exact moment human footing runs out. Standing ankle-deep near grace lets you stay in control; swimming requires surrendering completely to a current stronger than your legs.",
      },
      {
        heading: "Yērāpǝʾû (Rāpaʾ): Medical Language for the Dead Sea",
        originalScript: "וְנִרְפְּאוּ הַמָּיִם",
        dir: "rtl",
        translit: "wǝnirpǝʾû ham-māyim",
        strongs: "H7495",
        lens: "grammar",
        body: "Earth's lowest exposed shore—the Dead Sea, roughly 1,412 feet below sea level—holds nearly ten times ocean salinity, killing fish within seconds. Ezekiel watches fresh temple water cascade down the barren Arabah directly into that lifeless basin and uses the Niphal medical verb rāpaʾ ('be healed, cured', H7495) twice (vv. 8–9). What geography calls impossible—fishermen stretching nets from En-gedi to En-eglaim teeming with Mediterranean-style shoals—grace accomplishes effortlessly.",
      },
      {
        heading: "Liṯrûpāh: Eden's Healing Leaves Reclaimed in Revelation 22",
        originalScript: "וַעֲלֵהוּ לִתְרוּפָה",
        dir: "rtl",
        translit: "waʿălēhû liṯrûpāh",
        strongs: "H8644",
        lens: "canonical-echo",
        body: "Verse 12 closes with a second remarkable biblical hapax: tǝrûpāh ('healing, remedy', H8644, linked to rāpaʾ). Fruit trees lining both banks never wither and fruit every single month—twelve cycles a year—echoing the Tree of Life barred by cherubim in Genesis 3:24. The Septuagint translates tǝrûpāh as therapeia ('healing, medicine'), the exact Greek noun John copies verbatim into Revelation 22:2 for the New Jerusalem: 'the leaves of the tree are for the healing (therapeia) of the nations.'",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:10–14",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 10,
        endVerse: 14,
        role: "Eden Headwaters",
        insight:
          "Eden's river flowed out of God's garden sanctuary to irrigate the world—the primordial blueprint Ezekiel 47 revives on a cosmic scale.",
      },
      {
        ref: "Joel 3:18",
        bookCode: "JOL",
        chapter: 3,
        startVerse: 18,
        endVerse: 18,
        role: "Prophetic Echo",
        insight:
          "Promises a fountain springing from the house of the LORD to water the dry Valley of Shittim—sharing Ezekiel's temple-as-Eden vision.",
      },
      {
        ref: "John 7:37–39",
        bookCode: "JHN",
        chapter: 7,
        startVerse: 37,
        endVerse: 39,
        role: "Living Temple",
        insight:
          "During the Feast of Tabernacles water ritual, Jesus stands crying out that rivers of living water flow from within Him—identifying Himself as the true Temple threshold.",
      },
      {
        ref: "Revelation 22:1–2",
        bookCode: "REV",
        chapter: 22,
        startVerse: 1,
        endVerse: 2,
        role: "Final Horizon",
        insight:
          "Lifts Ezekiel 47:12 straight onto the closing page of Scripture: a crystal river from God's throne feeding monthly fruit trees and leaves 'for the healing of the nations.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Water-Throne Iconography and the Barren Arabah",
      body: "Across ancient Mesopotamia and Syria, royal temples portrayed life-giving rivers pouring from the feet of enthroned deities—a visual claim that prosperity flowed from the palace shrine. Ezekiel reclaims that iconography for Yahweh while sharpening it with jagged Judean geography. Anyone who has stood near En-gedi knows the stark contrast: lush freshwater waterfall clinging to cliff rock for a few hundred yards, surrounded by blistered white salt flats dropping into sterile Dead Sea brine. Ezekiel pictures that tiny oasis swelling until the whole basin turns vibrant blue.",
    },
    faithSignificance: {
      headline: "Jesus Is the Threshold Where Tiny Obedience Deepens Into Uncrossable Grace",
      gospelConnection:
        "During the joyful water-pouring ceremony at the Feast of Tabernacles, when crowds recited Zechariah 14 and Ezekiel 47, Jesus stepped forward and spoke John 7:38: 'Whoever believes in Me… rivers of living water will flow from within him.' At Calvary, water poured straight from His pierced side (John 19:34), and by the Spirit that living river now moves across the nations—turning every Dead Sea heart alive until Revelation 22 finishes the restoration.",
      whyItMatters:
        "Human movements often peak at launch and slowly thin out downstream. God's Kingdom works in reverse: mustard seeds become shade trees, tiny ankle-deep trickles turn into swimming rivers, and notice verse 11's grounded honesty—small salt-marshes remain left for seasoning while fresh life transforms everything the stream actually touches.",
      livingApplication:
        "Resist stopping at ankle-deep convenience—sampling just enough faith to stay in control. Ask yourself honestly what 'swimming-depth' surrender looks like right now in generosity, forgiveness, or daily time in Scripture, and take the next thousand-cubit step outward.",
    },
    quiz: [
      {
        prompt:
          "What makes the exponential deepening of Ezekiel's river across 4,000 cubits (~6,000 ft) unmistakably supernatural?",
        options: [
          "Four subterranean mountain springs converge into the channel at successive measuring markers",
          "Seasonal flash floods descending down the Judean Arabah swell the basin during the vision",
          "No tributaries join it; all rising volume springs solely from God's presence beneath the threshold",
          "Engineered aqueduct canals divert fresh irrigation flow westward from the Euphrates valley",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Ezek 47:1–5",
        explanation:
          "Every thousand cubits away from the sanctuary threshold (mipṯān, H4670) grows deeper—not shallower—proving divine presence, not geography, powers the flow.",
      },
      {
        prompt:
          "Which rare Hebrew medical noun in Ezekiel 47:12 passes via Greek therapeia straight into Revelation 22:2?",
        options: [
          "Mipṯān marking the eastern stone threshold beneath the doorway",
          "Tǝrûpāh marking healing leaves restoring the fractured nations",
          "Śāḥû marking swimming waters too deep for grounded human footing",
          "Rāqîaʿ marking the vaulted sky expanse stretched above the earth",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Rev 22:1–2",
        explanation:
          "Hebrew tǝrûpāh ('healing, remedy', H8644) renders via LXX therapeia directly into Revelation 22:2's leaves 'for the healing of the nations.'",
      },
      {
        prompt:
          "How does Jesus interpret the temple-water tradition directly in John 7:37–39?",
        options: [
          "He instructs festival pilgrims to construct a larger subterranean aqueduct beneath Jerusalem",
          "He announces a literal freshwater transformation filling Dead Sea fishing nets within forty days",
          "He restricts renewed temple water privileges strictly to consecrated priests south of the altar",
          "He identifies Himself as the true source releasing rivers of the Spirit to quench thirst",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "John 7:37–39",
        explanation:
          "During the Tabernacles water ritual, Christ gathers Ezekiel 47's visionary sanctuary into His own person—pouring out the Spirit to heal dead hearts worldwide.",
      },
    ],
    godCharacterRecap: {
      headline: "Every Small Trickle From God's Throne Deepens Until It Heals Earth's Deadest Waters.",
      attributes: ["Living Threshold", "Dead-Sea Healer", "Ever-Deepening", "Fruitful Restorer"],
      summary:
        "From Eden through Ezekiel's threshold straight into Revelation 22, God's grace never thins downstream—it deepens until it turns barren brine into paradise.",
    },
    reflectionPrompt:
      "Have you settled for ankle-deep control near God's shoreline—or are you willing to step further out until your feet leave the bottom and grace carries you?",
  },

  "sch-daniel-7-aramaic": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Daniel's heavenly courtroom scene—Daniel 7:9–14—in its original Imperial Aramaic, uncovering how a human figure claims Yahweh's exclusive cloud-chariot and eternal worship.",
    discoveryHook:
      "Few Bible trivia surprises delight careful readers more than this: Daniel 2:4b through 7:28 is NOT written in Hebrew. It pivots smoothly into Imperial Aramaic, the diplomatic lingua franca spoken from Egypt to India—because God wanted every pagan empire to read its expiration date in its own office language. Right inside chapter 7's closing Aramaic scene, four mutated beasts claw up out of a dark chaos sea, while a truly human Figure—kǝḇar ʾĕnāš ('one like a son of man')—arrives from heaven riding the storm clouds reserved across the entire Old Testament exclusively for Almighty God.",
    wordUnpacking: [
      {
        heading: "ʿAttîq Yômîn: The Flaming Throne and Opened Scrolls",
        originalScript: "עַתִּיק יוֹמִין",
        dir: "rtl",
        translit: "ʿattîq yômîn",
        strongs: "H6268",
        lens: "grammar",
        body: "Before the beasts receive sentence, plural thrones (korsāwān) are placed in heaven's courtroom and the ʿattîq yômîn ('Ancient of Days', H6268) takes His seat. Snow-white garments and pure wool hair signify spotless justice and ageless wisdom—never frail decline. Notice His throne's blazing wheels (galgillôhî), echoing Ezekiel 1's mobile sapphire chariot! Even in chaotic imperial exile, God is never deposed or boxed into one burned temple; He convenes court right above the roaring empires and calmly strips the beasts of dominion (v. 12).",
      },
      {
        heading: "Kǝḇar ʾĔnāš: Truly Human Against Bestial Empires",
        originalScript: "כְּבַר אֱנָשׁ",
        dir: "rtl",
        translit: "kǝḇar ʾĕnāš",
        strongs: "H1247",
        lens: "structure",
        body: "Aramaic bar (H1247, Hebrew ben) means 'son,' and ʾĕnāš (H606, Hebrew ʾĕnôš) means 'mortal human being.' Thus kǝḇar ʾĕnāš literally says 'one resembling a human.' That contrast is electric: tyrannical kingdoms built on ego and violence devolve into monstrous hybrid beasts rising from the turbulent sea, whereas God's enduring kingdom wears a truly human face—echoing Adam's unspoiled Genesis 1:26 dominion.",
      },
      {
        heading: "ʿIm-ʿĂnānê Šǝmayyāʾ: Yahweh's Exclusive Storm-Chariot",
        originalScript: "עִם־עֲנָנֵי שְׁמַיָּא",
        dir: "rtl",
        translit: "ʿim-ʿănānê šǝmayyāʾ",
        strongs: "H6050",
        lens: "canonical-echo",
        body: "Here sits the Christological thunderbolt of the entire chapter. Notice the Aramaic noun ʿănān ('cloud', H6050, occurring in this exact Aramaic entry only here in Daniel 7:13). Across the ancient Near East, Canaan's Ugaritic epics reserved the title rkb ʿrpt ('Rider of the Clouds') for the supreme storm deity Baal—a title Israel's prophets reclaimed solely for Yahweh (Ps 68:4; 104:3; Isa 19:1). Never once does an angel, prophet, or human king ride the clouds of heaven. Yet this human Son of Man rides them straight into the Ancient of Days' inner presence.",
      },
      {
        heading: "Šolṭān, Yǝqār, Malḵû & Yiplǝḥûn: Divine Worship Shared",
        originalScript: "שָׁלְטָן וִיקָר וּמַלְכוּ · יִפְלְחוּן",
        dir: "rtl",
        translit: "šolṭān / yǝqār / malḵû / yiplǝḥûn",
        strongs: "H6399",
        lens: "grammar",
        body: "Verse 14 piles up three royal crowns—everlasting dominion (šolṭān, H7985), radiant glory (yǝqār, H3367), and indestructible kingship (malḵû, H4437)—then seals the deal with a single jaw-dropping verb: 'all peoples, nations, and languages should serve (yiplǝḥûn) Him.' Every single time the Aramaic verb pǝlaḥ (H6399) appears across the book of Daniel (3:12, 14, 17, 18, 28; 6:16, 20; 7:14, 27), it denotes religious worship owed strictly to deity. That is precisely why Jesus pairing Daniel 7:13 with Psalm 110:1 at His trial drove the High Priest to tear his robes shouting blasphemy (Mark 14:62–64).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 68:4",
        bookCode: "PSA",
        chapter: 68,
        startVerse: 4,
        endVerse: 4,
        role: "Cloud-Rider Title",
        insight:
          "Declares Yahweh alone 'rides upon the clouds'—the exclusive divine prerogative Daniel 7:13 astonishingly applies to the human Son of Man.",
      },
      {
        ref: "Psalm 104:1–3",
        bookCode: "PSA",
        chapter: 104,
        startVerse: 1,
        endVerse: 3,
        role: "Storm Chariot",
        insight:
          "Depicts Yahweh making the clouds His chariot and riding the wings of the wind—framing Daniel's cloud scene as unmistakable divine royalty.",
      },
      {
        ref: "Mark 14:61–64",
        bookCode: "MRK",
        chapter: 14,
        startVerse: 61,
        endVerse: 64,
        role: "Trial Bombshell",
        insight:
          "Jesus fuses Daniel 7:13 with Psalm 110:1 right before the Sanhedrin; the High Priest's torn robe proves first-century leaders caught the exact claim to deity.",
      },
      {
        ref: "Revelation 1:7",
        bookCode: "REV",
        chapter: 1,
        startVerse: 7,
        endVerse: 7,
        role: "Ascended Horizon",
        insight:
          "Weaves Daniel 7:13's cloud-coming seamlessly with Zechariah 12:10's pierced One—uniting humility and heavenly majesty inside Jesus.",
      },
    ],
    ancientWorldDepth: {
      headline: "Why God Switched to the Empire's Diplomatic Tongue",
      body: "Imperial Aramaic served as the official court, treaty, and tax language across both the Neo-Babylonian and Achaemenid Persian empires—attested by Egypt's Elephantine papyri and royal clay tablets from Persepolis. Switching from Hebrew (1:1–2:4a) to Aramaic (2:4b–7:28) and back to Hebrew (8:1–12:13) was brilliant literary framing: Daniel addresses the Gentile superpower era in its own lingua franca before returning to Hebrew for Israel's internal sanctuary hopes. Notice also how Daniel 7's churning chaos sea deliberately demotes Canaanite dragon myths (cf. Baal vs. Yamm): beasts terrorize history briefly, yet God holds the courtroom gavel.",
    },
    faithSignificance: {
      headline: "Jesus Loved 'Son of Man' Not to Sound Modest—But to Claim Heaven's Throne",
      gospelConnection:
        "More than eighty times across the Gospels, Jesus calls Himself 'the Son of Man'—far more than any other title. Many casual readers assume it merely underlines His fragile humanity. Daniel 7:13–14 reveals the staggering truth: 'Son of Man' gathers both genuine human empathy AND cloud-riding, worship-receiving heavenly authority! Crucially, Daniel 7:27 notes the kingdom is then handed to 'the saints of the Most High'—meaning Jesus brings His followers to share His victorious, beast-defeating reign.",
      whyItMatters:
        "Watching noisy headlines and arrogant regimes can tempt believers to feel small and outgunned. Daniel 7 lifts the ceiling off world history: beasts roar loud for 'a season and a time,' yet the Ancient of Days already holds the books open and has crowned a gentle, human King whose kingdom never passes away.",
      livingApplication:
        "When political noise, cultural anxiety, or prideful power tempts you toward cynicism or fear, read Daniel 7:13–14 aloud slowly. Ask God to train your eyes to evaluate every earthly headline beneath the verdict of heaven's opened court.",
    },
    quiz: [
      {
        prompt:
          "Why does Daniel 2:4b through 7:28 switch seamlessly from Classical Hebrew into Imperial Aramaic?",
        options: [
          "Hebrew scribal stocks became scarce inside Babylon's imperial archival collections",
          "Aramaic served as the empire's court tongue, addressing global kingdoms in their own idiom",
          "Decades serving inside royal administration dulled the prophet's classical Hebrew fluency",
          "Aramaic meter suited apocalyptic animal symbolism more naturally than Hebrew prose",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Dan 7:9–14",
        explanation:
          "Switching to Imperial Aramaic (Daniel 2:4b–7:28) addresses the Gentile superpower era in the diplomatic tongue of Babylon and Persia before returning to Hebrew for Israel's sanctuary hopes.",
      },
      {
        prompt:
          "Why did Jesus quoting Daniel 7:13 at His trial trigger the High Priest to tear his robes shouting blasphemy (Mark 14:62–64)?",
        options: [
          "Because citing Aramaic apocalyptic poetry inside judicial proceedings breached court custom",
          "Because Daniel's visions stood outside the core prophetic canon honored by temple leadership",
          "Because the saying implied imminent Roman intervention to dismantle and rebuild the sanctuary",
          "Because riding heaven's clouds and receiving sacred worship belong solely to Yahweh",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Mark 14:61–64; Ps 68:4",
        explanation:
          "Combining Yahweh's exclusive cloud-chariot (ʿănānê, H6050; Psalm 68:4) and worship (pǝlaḥ, H6399) in Daniel 7:13–14 with Psalm 110:1 was an unmistakable claim to shared divine rule.",
      },
      {
        prompt:
          "How does the Aramaic contrast between churning-sea beasts and kǝḇar ʾĕnāš ('one like a son of man') honor Genesis 1:26?",
        options: [
          "Tyrannical empires turn bestial, while God vests lasting rule in a true human bearer",
          "The final beast secures delegated authority over the earthly kingdoms beneath heaven",
          "Human dominion fades permanently once heaven's courtroom pronounces final judgment",
          "Heavenly angelic councils alone receive the indestructible kingdom promised in closing",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Dan 7:13–14, 27",
        explanation:
          "Whereas fallen power becomes bestial, kǝḇar ʾĕnāš ('one like a son of man', H1247/H606) restores Genesis 1:26's royal humanity—and shares that indestructible kingdom with His saints (v. 27).",
      },
    ],
    godCharacterRecap: {
      headline: "Empires Roar Like Beasts, Yet the Cloud-Riding Son of Man Holds the Eternal Crown.",
      attributes: ["Ancient of Days", "Cloud-Rider", "Worthy of Worship", "Indestructible King"],
      summary:
        "Written in the empire's own Aramaic, Daniel 7:9–14 pulls back heaven's curtain to reveal the truly human King receiving global, everlasting worship before God's flaming throne.",
    },
    reflectionPrompt:
      "Which loud, 'beast-like' fear in our modern world feels intimidating today—and how does knowing Jesus holds heaven's opened books steady your courage?",
  },

  "sch-w6-dan-9-shavuim": {
    scopeKind: "macro-context",
    scopeSummary:
      "We examine Daniel 9:24–27 as a disciplined Jubilee symphony—honoring historical decree humility while tracing six infinitive redemption goals and the stunning 'cut-off' Messiah.",
    discoveryHook:
      "Daniel closes his scroll of Jeremiah expecting an answer about seventy literal years of Babylonian exile—and Gabriel bursts in with a redemption canvas seven times larger: šāḇûʿîm šibʿîm, seventy 'sevens' (490 years, ten complete 49-year Jubilee cycles!). Watch verse 24 stack six rapid-fire infinitives—three clearing away sin, three installing everlasting righteousness—before verse 26 drops one of the starkest lines in prophetic literature: yikkārēṯ māšîaḥ wǝʾên lô, 'an Anointed One will be cut off, and have nothing.'",
    wordUnpacking: [
      {
        heading: "Šāḇûʿîm Šibʿîm: Ten Jubilee Cycles of Ultimate Release",
        originalScript: "שָׁבֻעִים שִׁבְעִים",
        dir: "rtl",
        translit: "šāḇûʿîm šibʿîm",
        strongs: "H7620",
        lens: "structure",
        body: "Notice the grammar quirk first: standard Hebrew plural for 'calendar weeks' is feminine (šāḇūʿôṯ), yet Gabriel chooses the masculine plural šāḇûʿîm ('sevens', H7620)—alerting alert ears to counted units of seven years rather than ordinary seven-day weeks (cf. Gen 29:27; Lev 25:8). Multiply 70 × 7 and you land on 490—precisely ten complete 49-year Jubilee cycles! In Leviticus 25, Jubilee erased crushing debts, freed captives, and returned lost land. Daniel prayed to finish exile from Babylon; God promised an ultimate Jubilee erasing exile from sin itself.",
      },
      {
        heading: "Six Lǝ- Infinitives: Three Undo Guilt, Three Rebuild Eden",
        originalScript: "לְכַפֵּר עָוֺן · צֶדֶק עֹלָמִים",
        dir: "rtl",
        translit: "lǝḵappēr ʿāwōn / ṣeḏeq ʿōlāmîm",
        strongs: "H3722",
        lens: "structure",
        body: "Verse 24 marches forward on two balanced triads of prefixed lǝ- infinitives. Triad A solves the guilt problem: (1) finish (kālāh, H3615) transgression, (2) seal up/end (ḥāṯam, H2856) sin, and (3) atone (kippēr, H3722—Day of Atonement language!) for iniquity. Triad B inaugurates the new creation: (4) bring in everlasting righteousness (ṣeḏeq ʿōlāmîm, H6664), (5) seal vision and prophecy (confirming their fulfillment), and (6) anoint the Most Holy Place (qōḏeš qŏḏāšîm, H6944). Notice how every single verb leaps vastly beyond Ezra's stone temple—demanding the Cross, Resurrection, and New Covenant sanctuary.",
      },
      {
        heading: "Yikkārēṯ Māšîaḥ Wǝʾên Lô: Stripped and Severed",
        originalScript: "יִכָּרֵת מָשִׁיחַ וְאֵין לוֹ",
        dir: "rtl",
        translit: "yikkārēṯ māšîaḥ wǝʾên lô",
        strongs: "H4899",
        lens: "grammar",
        body: "Here sits the piercing crux of verse 26. Māšîaḥ (H4899, 'anointed one') is paired with yikkārēṯ—the Niphal passive of kāraṯ ('be cut off', H3772), used across Torah for covenant execution and echoed in Isaiah 53:8 ('cut off from the land of the living'). Then follows the bleak two-word ellipsis wǝʾên lô—literally 'and there is nothing to him.' Early translators wrestled to smooth its austerity: Theodotion Greek read 'anointing destroyed, and no judgment in him,' while Jerome's Vulgate supplied 'people.' Keeping the stark Hebrew bare leaves us staring at a stripped, forsaken Messiah who dies with nothing left for Himself.",
      },
      {
        heading: "Decree Humility: Cyrus, Darius, and Artaxerxes",
        originalScript: "לְהָשִׁיב וְלִבְנוֹת יְרוּשָׁלַ‍ִם",
        dir: "rtl",
        translit: "lǝhāšîḇ wǝliḇnôṯ yǝrûšālaim",
        strongs: "H3772",
        lens: "canonical-echo",
        body: "Intellectual honesty honors how serious scholars weigh verse 25's starting decree: Cyrus (538 BC), Darius I (520 BC), or Artaxerxes I (457/445 BC—explicitly authorizing Jerusalem's full civic and wall restoration). Rather than forcing dogmatic stopwatch math that ignores textual nuances (note also Masoretic punctuation divides 7 + 62 weeks cleanly), humble exegesis anchors its wonder on the unmistakable trajectory: God turned a 70-year captivity prayer into the first-century messianic horizon—followed shortly after by Jerusalem's AD 70 destruction ('the people of the prince who is to come').",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 25:8–10",
        bookCode: "LEV",
        chapter: 25,
        startVerse: 8,
        endVerse: 10,
        role: "Jubilee Calendar",
        insight:
          "Counts seven 'sevens' of years (49) leading to Jubilee liberation—illuminating Daniel's 70 × 7 (ten Jubilees) as cosmic debt-freedom.",
      },
      {
        ref: "Isaiah 53:8–11",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 8,
        endVerse: 11,
        role: "Suffering Echo",
        insight:
          "Uses the same 'cut off' motif for the Servant stripped of justice yet accomplishing atonement and justifying many—echoing Daniel 9:24 and 26.",
      },
      {
        ref: "Matthew 18:21–22",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 21,
        endVerse: 22,
        role: "Gospel Allusion",
        insight:
          "Jesus turns Daniel's famous number—'seventy-seven times' / 'seventy times seven'—into boundless Jubilee forgiveness flowing from the Cross.",
      },
      {
        ref: "Hebrews 9:24–26",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 24,
        endVerse: 26,
        role: "Atonement Done",
        insight:
          "Declares Christ appeared once at the culmination of the ages 'to put away sin by the sacrifice of Himself'—fulfilling Daniel 9:24's triad directly.",
      },
    ],
    ancientWorldDepth: {
      headline: "Confession First, Apocalyptic Mercy Second",
      body: "Notice Daniel 9:24–27 does not float free from context; it arrives as Gabriel's answer to one of Scripture's deepest penitential prayers (vv. 4–19). Unlike Mesopotamian omen-priests who tried to manipulate future fates with liver-readings and star charts, Daniel humbly confesses Israel's covenant guilt without making excuses. Also note how the 'abomination that causes desolation' (v. 27) reverberates historically across Antiochus IV's 167 BC desecration (cf. 1 Macc 1:54) AND Jesus' warning about Rome's siege in AD 70 (Matt 24:15)—classic prophetic telescoping where near shadows anticipate climactic fulfillment.",
    },
    faithSignificance: {
      headline: "God Answered a 70-Year Prayer With a 490-Year Cross That Ends Sin Forever",
      gospelConnection:
        "Walk down verse 24's checklist beside Calvary: transgression finished, sin sealed up, iniquity atoned (kippēr), everlasting righteousness brought in! And read verse 26 alongside Jesus hanging stripped on Golgotha ('nothing for Himself')—even the robe gambled away at His feet—bearing the covenant curse of kāraṯ so His people inherit an unbreakable Jubilee.",
      whyItMatters:
        "We often pray small, tactical prayers asking God merely to end a hard season or restore comfort. Daniel 9 teaches us that our Father is not a stingy problem-solver; He answers a seventy-year return request with a cosmic salvation plan seven times deeper than Daniel dared ask.",
      livingApplication:
        "Take notice of Matthew 18:22's deliberate echo: because Christ lived through Daniel 9:26's 'cut-off' shame to buy your ultimate Jubilee, practice extending 'seventy times seven' mercy to one person who owes you an overdue apology this week.",
    },
    quiz: [
      {
        prompt:
          "What rich Torah calendar rhythm explains the symbolic resonance of 'seventy sevens' (490 years) in Daniel 9:24?",
        options: [
          "Ten complete Jubilee cycles signaling cosmic debt release and freedom from sin",
          "Egypt's sacred agricultural calendar marking seventy flood cycles along the Nile",
          "Babylon's base-sixty astronomical divisions applied to royal eclipse predictions",
          "Seven back-to-back sabbatical intervals totaling forty-nine ceremonial fast days",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Lev 25:8–10",
        explanation:
          "Ten times 49 years (70 × 7 = 490) uses masculine plural šāḇûʿîm ('sevens', H7620) to expand Jeremiah's 70-year exile into Leviticus 25's ultimate Jubilee ending guilt itself.",
      },
      {
        prompt:
          "Which textual observation shows hermeneutical honesty when reading the 'Anointed One cut off' crux in Daniel 9:26?",
        options: [
          "Early Greek and Latin witnesses unanimously pinpoint a single imperial decree issued in 586 BC",
          "The passive verb cut off carries purely agricultural imagery unrelated to covenant execution",
          "Verse 24 confines all six infinitive goals strictly to reconstructing Jerusalem's stone walls",
          "The stark Hebrew clause mirrors Isaiah 53 while scholars weigh several decree starting points",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Isa 53:8–11",
        explanation:
          "Respecting textual nuances (MT yikkārēṯ māšîaḥ wǝʾên lô vs. Theodotion/Vulgate) and Persian decree options (Cyrus, Darius I, Artaxerxes I) keeps focus cleanly on verse 24's six redemption goals and verse 26's stripped Messiah.",
      },
      {
        prompt:
          "How does Jesus directly repurpose Daniel 9's 'seventy-seven / seventy times seven' math inside the Gospels?",
        options: [
          "He establishes an exact chronological date marking the end of Roman rule over Judea",
          "He sets an annual sacrificial limit of seventy atonement lambs inside the sanctuary",
          "He turns the phrase into boundless Jubilee forgiveness within His disciple community",
          "He revises Jeremiah's earlier seventy-year captivity count to fit exilic chronology",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Matt 18:21–22",
        explanation:
          "In Matthew 18:21–22, Jesus transforms Gabriel's Jubilee calculus ('seventy-seven times' / 'seventy times seven') into the posture of a forgiven community extending limitless grace.",
      },
    ],
    godCharacterRecap: {
      headline: "God Answered One Humble Prayer With a Tenfold Jubilee Ending Sin Forever.",
      attributes: ["Promise-Multiplier", "Sin-Atoner", "Cut-Off Messiah", "Righteousness-Bringer"],
      summary:
        "Daniel 9:24–27 replaces human timetables with sovereign grace: an Anointed One stripped and cut off so iniquity is atoned and everlasting righteousness dawns.",
    },
    reflectionPrompt:
      "Where are you praying only for a '70-year patch' when God wants to perform a deeper '490-year heart Jubilee'—forgiving debt and restoring wholeness from the root?",
  },

  "sch-ezr-7-darash": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine a single ten-word Hebrew sentence—Ezra 7:10—whose irreversible four-verb sequence shaped faithful biblical scholarship for over twenty-four centuries.",
    discoveryHook:
      "Sometimes Scripture speaks with thunder; occasionally it hands you a diamond cut in ten Hebrew words. Ezra 7:10 sums up an entire lifelong ministry inside four verbs arranged in a lockstep order you dare not scramble: first fix the heart, then dig deeply into the text, then obey it personally—and only fourth, teach it to others. Skip step three and scholarship turns into hollow theater; skip step one and study turns into weaponized pride.",
    wordUnpacking: [
      {
        heading: "Hēḵîn Lǝḇāḇô: Fixing the Heart Before Opening the Scroll",
        originalScript: "הֵכִין לְבָבוֹ",
        dir: "rtl",
        translit: "hēḵîn lǝḇāḇô",
        strongs: "H3559",
        lens: "grammar",
        body: "Before a single scroll unrolls, Ezra governs his own posture with the Hiphil perfect hēḵîn ('firmly established, resolved, prepared', from kûn, H3559)—the exact verb used for Yahweh establishing His throne or planting Israel's feet on rock. Its direct object is lǝḇāḇô ('his heart', H3824), the full biblical word for mind, affection, and moral resolve. Note that verse 6 and verse 9 both explain why Ezra prospered: 'the gracious hand of his God was upon him.' Resolved devotion never competes with grace—it leans straight into it.",
      },
      {
        heading: "Liḏrôš (Dāraš): Digging Deeply — The Root of Midrash",
        originalScript: "לִדְרוֹשׁ אֶת־תּוֹרַת יְהוָה",
        dir: "rtl",
        translit: "liḏrôš ʾeṯ-tôraṯ YHWH",
        strongs: "H1875",
        lens: "canonical-echo",
        body: "First of three chained lǝ- infinitives is liḏrôš, from dāraš ('seek, inquire diligently, investigate carefully', H1875). Earlier prophets used dāraš for seeking God Himself in prayer (Amos 5:4; Jer 29:13). Ezra redirects that passionate pursuit straight into the written tôraṯ YHWH ('Law/Instruction of the LORD', H8451): reading Scripture is not detached academic dissection, it is seeking a living Voice. Centuries later, Jewish exegesis literally coined the word Midrash ('careful inquiry, exposition') straight from this exact Hebrew root.",
      },
      {
        heading: "Laʿăśôṯ (ʿĀśāh): Obedience as Exegesis's Lie-Detector",
        originalScript: "וְלַעֲשׂוֹת",
        dir: "rtl",
        translit: "wǝlaʿăśôṯ",
        strongs: "H6213",
        lens: "structure",
        body: "Notice the hinge of the verse is the humblest, everyday Hebrew verb in existence: ʿāśāh ('to do, practice, act out', H6213). Placed squarely between studying and teaching, it acts as a spiritual integrity filter. Ezra refuses to become an unpaid tour guide pointing toward lands he has never walked himself. When James 1:22 warns believers not to remain hearers who deceive themselves—calling instead for doers of the word—he is preaching straight out of Ezra 7:10's third beat.",
      },
      {
        heading: "Ûlǝlammēḏ (Lāmad Piel): Patient Coaching, Not Showing Off",
        originalScript: "וּלְלַמֵּד בְּיִשְׂרָאֵל",
        dir: "rtl",
        translit: "ûlǝlammēḏ bǝyiśrāʾēl",
        strongs: "H3925",
        lens: "grammar",
        body: "The final infinitive stands in the intensive Piel stem: lǝlammēḏ (H3925), meaning 'to train, instruct thoroughly, coach by patient repetition' (echoing the exact verb of Deuteronomy 6:7, 'teach them diligently to your children'). Notice the object of Ezra's teaching: both ḥōq ('statute') and mišpāṭ ('ordinance/justice')—equipping a fragile, newly returned Persian-era province to live honestly with neighbors as well as reverently before God.",
      },
    ],
    companionScriptures: [
      {
        ref: "Ezra 7:6–9",
        bookCode: "EZR",
        chapter: 7,
        startVerse: 6,
        endVerse: 9,
        role: "Grace Frame",
        insight:
          "Frames Ezra 7:10 twice with 'the gracious hand of his God was upon him'—proving diligent heart-work always blossoms inside prior divine kindness.",
      },
      {
        ref: "Deuteronomy 6:6–7",
        bookCode: "DEU",
        chapter: 6,
        startVerse: 6,
        endVerse: 7,
        role: "Torah Rhythm",
        insight:
          "Mirrors Ezra's exact sequence: God's words rest on YOUR heart first, before you diligently train (lāmad / šānan) the next generation.",
      },
      {
        ref: "James 1:22–25",
        bookCode: "JAS",
        chapter: 1,
        startVerse: 22,
        endVerse: 25,
        role: "NT Mirror",
        insight:
          "Calls believers to look intently into the perfect law AND act on it—echoing Ezra's bridge from dāraš straight to ʿāśāh.",
      },
      {
        ref: "2 Timothy 2:15",
        bookCode: "2TI",
        chapter: 2,
        startVerse: 15,
        endVerse: 15,
        role: "Artisan Standard",
        insight:
          "Urges Timothy to 'rightly handle the word of truth' as a workman without shame—carrying Ezra's scribal rigor cleanly into the New Covenant.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Persian-Era 'Scribe of the Law' (Sāpar)",
      body: "In Achaemenid Persia's bureaucracy, a royal sāpar (Aramaic, Ezra 7:12) was no dusty copyist—he was a high-ranking legal scholar, archivist, and imperial advisor authorized to implement regional law codes. Artaxerxes I's letter (Ezr 7:12–26) officially recognizes Israel's Torah as local binding jurisprudence in the province Beyond the River. Yet Ezra refuses to act like a cold civil servant: his Hebrew title in verse 10 reveals he came primarily as a worshipper and pastor, pairing state-level competence with humble covenant obedience.",
    },
    faithSignificance: {
      headline: "Deep Scholarship Only Stays Alive When Study Passes Straight Through Obedience",
      gospelConnection:
        "Jesus Himself embodied Ezra 7:10 without flaw—and unmasked its counterfeit in the hypocrites of Matthew 23:3 ('they preach, but do not practice'). Notice how Acts 1:1 describes the entire Gospel of Luke as 'all that Jesus began to DO and to TEACH.' Exact same order as Ezra: embody first, instruct second! And now His Spirit writes Torah inside our hearts so digging into Scripture feels like hearing a loved Voice, never cramming for a cold exam.",
      whyItMatters:
        "In an information-flooded culture, it is terrifyingly easy to collect brilliant Bible facts, Greek definitions, and theological threads while remaining impatient, prayerless, or stingy at home. Ezra 7:10's four-beat cadence rescues Berean learners from puffy heads and shriveled hearts.",
      livingApplication:
        "Before opening your next chapter of Scripture, pause fifteen seconds and pray Ezra's order verbatim: fix my heart first; help me dig honestly; give me one tiny concrete way to live what I read today; and make me gentle when I share it with someone else.",
    },
    quiz: [
      {
        prompt:
          "Which classic Jewish term for careful biblical inquiry and exposition derives straight from Ezra's Hebrew verb dāraš (H1875)?",
        options: [
          "Menorah",
          "Shabbat",
          "Midrash",
          "Shofar",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Ezra 7:10",
        explanation:
          "Hebrew dāraš (H1875, 'seek, inquire, dig carefully') gave birth to Midrash—honoring Ezra's disciplined, devotional engagement with Scripture.",
      },
      {
        prompt:
          "Why is the order of the three infinitives in Ezra 7:10—dāraš → ʿāśāh → lāmad—so decisive for faithful teachers?",
        options: [
          "Putting practice before teaching guards scholarship from splitting into hypocrisy",
          "Instructing publicly first enables teachers and listeners to uncover insights alike",
          "Diligent textual inquiry secures covenant fidelity even prior to active obedience",
          "The sequence mirrors Persian chancery edict order rather than pedagogical intent",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Matt 23:3; Jas 1:22",
        explanation:
          "Placing ʿāśāh ('do/practice', H6213) between dāraš and lāmad mirrors Acts 1:1 ('to do and to teach') and James 1:22: authentic ministry flows from heart → inquiry → obedience → instruction.",
      },
      {
        prompt:
          "What overarching phrase in Ezra 7:6 and 7:9 anchors Ezra's intense discipline inside pure divine grace?",
        options: [
          "Because the imperial satraps beyond the river trembled before Ezra's armed retinue",
          "For the gracious hand of his God was resting steadily upon him",
          "Because Ezra had copied the entire Pentateuch by memory prior to his departure",
          "For the returning community had already fulfilled every statute without failure",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Ezra 7:6–9",
        explanation:
          "Framed twice in Ezra 7:6 and 7:9, Ezra's firm heart-resolve (hēḵîn lǝḇāḇô) operated inside—never outside—the generous favor of God guiding his journey.",
      },
    ],
    godCharacterRecap: {
      headline: "God's Gracious Hand Backs Hearts Set Firmly to Dig, Obey, and Share Gently.",
      attributes: ["Word-Giver", "Gracious Hand", "Integrity-Lover", "Wise Instructor"],
      summary:
        "Ezra 7:10 keeps deep biblical study vibrant and humble: prepare the heart first, dig faithfully beneath the surface, live it cleanly, and pass it on with patient love.",
    },
    reflectionPrompt:
      "Which of Ezra's four beats—fixed heart, diligent digging, humble doing, or patient teaching—needs the quietest reset in your Scripture rhythm this week?",
  },

  "sch-w7-zec-9-ani": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Zechariah 9:9–10, watching four royal adjectives and a borrowed donkey invert ancient imperial propaganda—right before verse 10 disarms the nations.",
    discoveryHook:
      "Whenever a conquering general rode through a city gate in the ancient Near East, he mounted a snorting war stallion gleaming with bronze trappings. A king entering on a donkey sent the exact opposite broadcast: 'The war is over; I arrive in treaty peace.' Zechariah 9:9 stacks four disarming traits onto Zion's coming monarch—righteous, saved/vindicated, humble, and perched on a colt—and then announces in verse 10 that His disarmament program will run straight from sea to sea using spoken peace instead of iron bows.",
    wordUnpacking: [
      {
        heading: "Ṣaddîq & Nôšāʿ: MT Passive 'Vindicated' vs. LXX Active 'Saving'",
        originalScript: "צַדִּיק וְנוֹשָׁע הוּא",
        dir: "rtl",
        translit: "ṣaddîq wǝnôšāʿ hûʾ",
        strongs: "H3467",
        lens: "grammar",
        body: "Alongside ṣaddîq ('righteous', H6662), Zechariah places nôšāʿ—the Niphal participle of yāšaʿ ('save, deliver', H3467). Note the exquisite nuance revealed by comparing manuscript witnesses: the Hebrew Masoretic Text is passive/reflexive ('saved, vindicated, delivered by God'), picturing a king who triumphs because Yahweh Himself rescues and exalts him! The Septuagint Greek shifts it to active sōzōn ('saving'). Together both truths glow seamlessly: God vindicates His righteous King precisely so He becomes the Savior bringing peace to the world.",
      },
      {
        heading: "ʿĀnî: Gentle Humility Over Imperial Swagger",
        originalScript: "עָנִי וְרֹכֵב עַל־חֲמוֹר",
        dir: "rtl",
        translit: "ʿānî wǝrōḵēḇ ʿal-ḥămôr",
        strongs: "H6041",
        lens: "canonical-echo",
        body: "Hebrew ʿānî (H6041, closely allied with ʿānāw, H6035, 'meek, lowly') literally describes one afflicted, humble, free of arrogant swagger—a stunning shock in a royal coronation hymn! Matthew 21:5 renders it with Greek praus ('gentle, meek'), matching Jesus' own self-description in Matthew 11:29 ('I am gentle and humble in heart'). Notice also the poetic epexegetical wāw in Hebrew: 'on a donkey (ḥămôr, H2543), EVEN on a colt (ʿayir, H5895), the foal of a donkey'—two parallel poetic lines designating one young, royal peace-mount (echoing Solomon's mule in 1 Kings 1:33).",
      },
      {
        heading: "Wǝḏibber Šālôm: Swords Swapped for Spoken Peace",
        originalScript: "וְהִכְרַתִּי · וְדִבֶּר שָׁלוֹם",
        dir: "rtl",
        translit: "wǝhiḵrattî / wǝḏibber šālôm",
        strongs: "H7965",
        lens: "structure",
        body: "In verse 10, God switches to first person: 'I will cut off (kāraṯ) the chariot from Ephraim and the horse from Jerusalem.' Notice Israel's OWN war-gear gets dismantled first! Only after breaking the bow of war does the King 'speak šālôm (peace/wholeness, H7965) to the nations.' And His global footprint—'from sea to sea, and from the River to the ends of the earth'—quotes Psalm 72:8 verbatim, broadening Solomon's unfinished dream to every horizon.",
      },
    ],
    companionScriptures: [
      {
        ref: "1 Kings 1:32–35",
        bookCode: "1KI",
        chapter: 1,
        startVerse: 32,
        endVerse: 35,
        role: "Royal Precedent",
        insight:
          "David specifically mounts Solomon on his own royal mule for coronation procession—anchoring donkey-riding inside peaceable Davidic legitimacy.",
      },
      {
        ref: "Psalm 72:8–11",
        bookCode: "PSA",
        chapter: 72,
        startVerse: 8,
        endVerse: 11,
        role: "Global Blueprint",
        insight:
          "Supplies Zechariah 9:10's exact geographic boundary ('from sea to sea, from the River to the ends of the earth') for the righteous peace-king.",
      },
      {
        ref: "Matthew 21:4–9",
        bookCode: "MAT",
        chapter: 21,
        startVerse: 4,
        endVerse: 9,
        role: "Palm Sunday",
        insight:
          "Jesus deliberately orchestrates street theater beneath Roman garrisons, riding a colt directly into Jerusalem to enact Zechariah 9:9 word for word.",
      },
      {
        ref: "Ephesians 2:14–17",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 14,
        endVerse: 17,
        role: "Peace Spoken",
        insight:
          "Paul quotes Zechariah 9:10's heart: Christ literally came and 'preached peace' (euēngelisato eirēnēn) to far-off nations and near-by Israel alike.",
      },
    ],
    ancientWorldDepth: {
      headline: "Mari Treaty Donkeys vs. Alexander's War-Horses",
      body: "Second-millennium BC royal archives from Mari describe kings confirming peace treaties by sacrificing and riding a donkey—marking a sharp protocol distinction between military conquest and diplomatic reconciliation. Centuries later, Zechariah 9 opens with Alexander the Great-style conquests sweeping Syria, Tyre, and Philistia (vv. 1–8), making Jerusalem tremble behind tiny Persian-era walls. Right into that terrifying military corridor, God promises a radically inverted King: no armored phalanx, no siege engines—just humble majesty speaking disarmament to the nations.",
    },
    faithSignificance: {
      headline: "Rome Conquered With Iron Stallions; Christ Won the World Riding a Borrowed Colt",
      gospelConnection:
        "On Palm Sunday, Pilate entered Jerusalem from the west surrounded by flashing Roman cavalry meant to intimidate pilgrims. Simultaneously, Jesus rode down the Mount of Olives from the east on a borrowed donkey's colt—performing Zechariah 9:9 in broad daylight. Five days later, Rome mocked Him on a Cross; three days after that, Easter Sunday vindicated Him (nôšāʿ!), confirming Him as the King who conquers death and preaches šālôm to every nation (Eph 2:17).",
      whyItMatters:
        "Human instinct constantly reaches back for war-horse weapons—volume, domination, sarcasm, winning arguments by crushing people. Zechariah 9:9–10 reminds the Church we never advance the kingdom of a donkey-riding King by imitating imperial stallions.",
      livingApplication:
        "Notice one tense disagreement or anxious relationship where your instinct is to saddle up a war-horse and strike back. Choose one deliberate gesture of ʿānî (gentle humility) this week—speaking peace rather than sharpening a bow.",
    },
    quiz: [
      {
        prompt:
          "What subtle nuance emerges when comparing the Masoretic Text's Niphal nôšāʿ (H3467) with the Greek Septuagint in Zechariah 9:9?",
        options: [
          "MT casts the King as passive and God-vindicated, while LXX renders it active as saving",
          "MT portrays a Persian-appointed magistrate, while LXX recasts the figure as a prophet",
          "LXX omits the humble colt entirely to align royal imagery with Hellenistic cavalry norms",
          "Both witnesses explicitly contrast two distinct Davidic monarchs entering side by side",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Zech 9:9",
        explanation:
          "MT's Niphal participle nôšāʿ (H3467) highlights God's vindication of His righteous King (shining at Easter), enabling the active salvation stressed by LXX sōzōn.",
      },
      {
        prompt:
          "What royal protocol signal did riding a donkey's colt broadcast to ancient Jerusalem in Zechariah 9:9?",
        options: [
          "Personal destitution indicating the monarch lacked legitimate dynastic backing",
          "An urgent signal of negotiated withdrawal before approaching foreign legions",
          "Lawful Davidic entry offering lasting treaty peace rather than military slaughter or conquest",
          "A solemn fasting custom calling every gatekeeper to ceremonial silence",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "1 Ki 1:32–35; Matt 21:4–9",
        explanation:
          "Warlords entered on stallions; peace-kings rode donkeys or mules (echoing Solomon in 1 Kings 1:33)—making Palm Sunday (Matthew 21:4–9) a bold, unarmed subversion of Roman power.",
      },
      {
        prompt:
          "How does Ephesians 2:17 trace Zechariah 9:10's promise ('He will proclaim peace to the nations') directly into the gospel?",
        options: [
          "By urging restored communities to maintain fortified chariots throughout Ephraim",
          "By restricting messianic peace strictly inside Judea's historical tribal borders",
          "By postponing reconciliation until earthly kingdoms dissolve at the end of time",
          "By proclaiming the risen Christ preached peace to both Gentiles and near-by Jews",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Eph 2:14–17",
        explanation:
          "Breaking down dividing walls through His Cross, Jesus speaks Zechariah 9:10's promised šālôm (H7965) across every ethnic border (Ephesians 2:14–17).",
      },
    ],
    godCharacterRecap: {
      headline: "Empires Ride Stallions; Our Righteous King Enters Unarmed Speaking Peace.",
      attributes: ["Righteous King", "God-Vindicated", "Humble & Gentle", "Nations' Peacemaker"],
      summary:
        "Zechariah 9:9–10 turns ancient power upside down: disarming chariots first in Zion and extending spoken šālôm from sea to sea through a meek, donkey-riding King.",
    },
    reflectionPrompt:
      "Where in your tone, ambitions, or conflicts are you secretly riding a war-horse when Jesus invites you to step forward in donkey-riding humility?",
  },

  "sch-zec-12-daqar": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We freeze-frame one astonishing Hebrew sentence—Zechariah 12:10—where Yahweh shifts from 'Me' to 'Him' around a literal spear-thrust verb, opening a fountain of grace.",
    discoveryHook:
      "Few sentences in the entire Hebrew Bible stop rabbis, textual critics, and Christian theologians in their tracks like Zechariah 12:10. Check who is speaking from verse 1: Yahweh Himself, who stretched out the heavens and formed the human spirit. Suddenly He pledges to pour out a Spirit of grace so Jerusalem looks upon 'ME (ʾēlay) whom they have pierced (dāqārû)'—and within the very same breath switches pronouns seamlessly to 'mourn for HIM (ʿālāyw) as one mourns for an only child.'",
    wordUnpacking: [
      {
        heading: "Wǝšāpaḵtî Rûaḥ Ḥēn: Grace Always Precedes Tears",
        originalScript: "וְשָׁפַכְתִּי · רוּחַ חֵן",
        dir: "rtl",
        translit: "wǝšāpaḵtî rûaḥ ḥēn",
        strongs: "H8210",
        lens: "grammar",
        body: "Before a single eye turns upward or a single tear falls, Yahweh acts with the lavish verb šāpaḵ ('pour out abundantly', H8210—the exact outpouring verb of Joel 2:28 and Pentecost!). Notice what He pours: rûaḥ ḥēn wǝṯaḥănûnîm ('a Spirit of grace [ḥēn, H2580] and pleas for mercy'). Genuine repentance never originates inside proud willpower trying to impress God; divine grace pours out first, thawing hardened eyes so they finally see the wound and soften into healing grief.",
      },
      {
        heading: "ʾĒlay ʾĒṯ ʾĂšer-Dāqārû: First-Person Yahweh & the Spear Verb",
        originalScript: "אֵלַי אֵת אֲשֶׁר־דָּקָרוּ",
        dir: "rtl",
        translit: "ʾēlay ʾēṯ ʾăšer-dāqārû",
        strongs: "H1856",
        lens: "structure",
        body: "Here stand two staggering details side by side. First, notice the literal Hebrew verb dāqar ('pierce, run through with a blade or spear', H1856), used eleven times across the Old Testament and always describing physical stabbing (e.g., Num 25:8; Judg 9:54; 1 Sam 31:4)—never gentle teasing. A famous consonant swap explains why the Septuagint Greek softened it to katōrchēsanto ('mocked/danced against'): a scribe transposed Hebrew d-q-r (דקר, pierce) into r-q-d (רקד, dance)! Notice John 19:37 restores the sharp original Hebrew via exekentēsan ('pierced through'). Second, notice the grammar standing directly before it: ʾēlay ('unto ME', 1st person) paired with the untranslated direct-object marker ʾēṯ (Aleph-Tav, H853)—quietly binding the pierced figure straight to Yahweh Himself.",
      },
      {
        heading: "ʿĀlāyw · Yāḥîḏ · Bǝḵôr: The Pronoun Shift and Covenant Grief",
        originalScript: "עָלָיו · כְּמִסְפֵּד עַל־הַיָּחִיד · הַבְּכוֹר",
        dir: "rtl",
        translit: "ʿālāyw / hay-yāḥîḏ / hab-bǝḵôr",
        strongs: "H3173",
        lens: "canonical-echo",
        body: "Within one sentence, 'look on ME (ʾēlay)' flips smoothly to 'mourn for HIM (ʿālāyw).' Later scribes and readers wrestled with how Yahweh Himself could be pierced—some suggesting a representative prophet, others pondering a mysterious second figure united with God's own identity. Then Zechariah stacks Israel's two sharpest grief words side by side: yāḥîḏ ('only child', H3173—the exact tender word God spoke over Isaac in Gen 22:2!) and bǝḵôr ('firstborn son', H1060). Every covenant loss echoes into one agonizing, redemptive wound.",
      },
    ],
    companionScriptures: [
      {
        ref: "Zechariah 13:1",
        bookCode: "ZEC",
        chapter: 13,
        startVerse: 1,
        endVerse: 1,
        role: "Immediate Sequel",
        insight:
          "Literally the next breath after chapter 12's mourning: 'On that day a fountain will be opened… to cleanse them from sin and impurity.'",
      },
      {
        ref: "Genesis 22:2",
        bookCode: "GEN",
        chapter: 22,
        startVerse: 2,
        endVerse: 2,
        role: "Only-Child Echo",
        insight:
          "First appearance of yāḥîḏ ('only/beloved son'), weaving Abraham's trembling obedience straight into Zechariah's piercing sorrow.",
      },
      {
        ref: "John 19:34–37",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 34,
        endVerse: 37,
        role: "Eyewitness Fulfillment",
        insight:
          "Standing beneath a literal Roman spear drawing blood and water from Jesus' side, John restores MT's exact verb dāqar ('pierced')—seeing Calvary inside Zechariah 12:10.",
      },
      {
        ref: "Revelation 1:7",
        bookCode: "REV",
        chapter: 1,
        startVerse: 7,
        endVerse: 7,
        role: "Global Horizon",
        insight:
          "Widens Jerusalem's mourning to 'every eye' and 'all the tribes of the earth,' fusing the pierced Jesus with Daniel 7's cloud-riding King.",
      },
    ],
    ancientWorldDepth: {
      headline: "One Consonant Swap (דקר ↔ רקד) and Textual Vigilance",
      body: "Comparing MT against LXX in Zechariah 12:10 gives students a masterclass in textual criticism. In square Aramaic/Hebrew script, dalet (ד) and resh (ר) look nearly identical—differing by a tiny right-shoulder corner tick! Transposing two letters turns d-q-r ('pierce') into r-q-d ('dance/mock'). Because the Masoretic reading is older, harder theologically, and echoed by later Greek revisions (Aquila, Symmachus, Theodotion) plus John 19:37 and Rev 1:7, textual scholars overwhelmingly confirm dāqārû ('pierced') as original—demonstrating why rigorous manuscript comparison strengthens rather than weakens biblical confidence.",
    },
    faithSignificance: {
      headline: "The Pierced Side of God Opens the Cleansing Fountain for Sin",
      gospelConnection:
        "Standing beneath the Cross when a Roman soldier jabbed Jesus' ribs and out flowed blood and water (John 19:34), John saw three scriptures converge inside one blinding instant: the untouched Passover lamb bones, Zechariah 12:10's 'ME whom they pierced,' and Zechariah 13:1's cleansing fountain! What looked like human triumph over God turned out to be God absorbing human spears to wash us clean.",
      whyItMatters:
        "We sometimes treat repentance like grim self-loathing designed to bribe a reluctant Judge into mercy. Zechariah 12:10 flips the whole sequence right side up: God pours out His Spirit of grace FIRST, inviting us to look honestly at His love-wound—and discovering that sorrow before the Cross immediately runs into a washing fountain.",
      livingApplication:
        "Let silence slow down your rush past the Cross today. Spend two quiet minutes reading John 19:34–37 beside Zechariah 12:10 and 13:1—receiving the gift of a Spirit that softens stubborn pride into grateful wonder.",
    },
    quiz: [
      {
        prompt:
          "Why does the Septuagint Greek read 'mocked/danced against' instead of 'pierced' in Zechariah 12:10?",
        options: [
          "Koine Greek translators avoided literal wound imagery inside liturgical synagogue hymns",
          "Medieval Masoretic vocalizers reshaped the verb after consulting later Greek revisions",
          "A consonant swap likely turned piercing into dancing, while John retains piercing",
          "Pre-exilic scribes preserved two divergent prophetic endings across Jerusalem and Egypt",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "John 19:34–37",
        explanation:
          "Dalet (ד) and resh (ר) are visually close; swapping them turns d-q-r ('pierce', H1856) into r-q-d ('dance/mock'). MT's harder reading—backed by John 19:37 (exekentēsan) and Revelation 1:7—is confirmed as original.",
      },
      {
        prompt:
          "What extraordinary theological tension sits inside the pronoun shift of Zechariah 12:10?",
        options: [
          "Yahweh speaks of piercing Me, then shifts to mourning Him as an only child",
          "Jerusalem pivots mid-sentence from addressing Egypt to appealing toward Persia",
          "The speaker alternates between heavenly angels and the rebuilt temple altar",
          "The divine pledge of restoration retracts midway through the lament oracle",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Rev 1:7",
        explanation:
          "Uniting first-person Yahweh (ʾēlay, 'Me') with third-person sufferer (ʿālāyw, 'Him', mourned as yāḥîḏ/bǝḵôr) creates one of the Old Testament's highest glimmers of divine-human redemption (Revelation 1:7).",
      },
      {
        prompt:
          "According to Zechariah 12:10 and 13:1, what initiates authentic mourning—and what immediately follows it?",
        options: [
          "Severe judgment warnings provoke grief, followed by an extended season of renewed exile",
          "God pours a Spirit of grace to melt hearts, and a cleansing fountain opens for sin",
          "Sustained human contrition earns tears first, opening access to Jerusalem's outer gate",
          "Consecrated priests perform proxy mourning while ordinary households keep festival joy",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Zech 13:1",
        explanation:
          "Grace precedes repentance (šāpaḵ rûaḥ ḥēn, H8210/H2580) in Zechariah 12:10 and leads straight into Zechariah 13:1's washing fountain.",
      },
    ],
    godCharacterRecap: {
      headline: "The Pierced One Is Yahweh Himself—Pouring Grace Before We Even Shed a Tear.",
      attributes: ["Grace-Pourer", "Pierced Redeemer", "Only-Child Sorrow", "Fountain-Opener"],
      summary:
        "Zechariah 12:10 unites the mystery of a pierced God with the tenderness of a mourning parent, opening a cleansing fountain where hard hearts melt in grace.",
    },
    reflectionPrompt:
      "When you read 'They will look on Me, whom they have pierced' beside John 19:34–37, what softens inside your own view of God's heart toward you?",
  },

  "sch-neh-8-mephorash": {
    scopeKind: "macro-context",
    scopeSummary:
      "We stand at Jerusalem's Water Gate in Nehemiah 8:8–10, watching clear translation awaken conviction—and Ezra and Nehemiah turn heavy tears into a fortress of covenant joy.",
    discoveryHook:
      "Picture a sun-bleached plaza packed shoulder to shoulder with returnees whose everyday kitchen language was now Imperial Aramaic—many barely able to track classical Biblical Hebrew as Ezra unrolled the ancient Torah scroll. So Ezra and thirteen Levites built a wooden platform and pioneered history's first public expositional teaching service: reading the scroll mǝpōrāš—crystal clear, explained, and translated—until the entire crowd understood. Yet the moment conviction hit, the whole square burst into tears. Watch Nehemiah's startling prescription: 'Stop weeping—go feast, share sweet plates, for the JOY of the LORD is your fortress!'",
    wordUnpacking: [
      {
        heading: "Mǝpōrāš: Clarity as an Act of Covenant Love",
        originalScript: "מְפֹרָשׁ",
        dir: "rtl",
        translit: "mǝpōrāš",
        strongs: "H6567",
        lens: "grammar",
        body: "This Pual passive participle of pāraš ('make distinct, separate cleanly, declare plainly', H6567, appearing five times in the Hebrew Bible) carries fascinating Persian-era baggage: its exact Aramaic cousin mǝpāraš appears in Ezra 4:18 where a royal letter is read 'distinctly / translated' for the king! Classical rabbinic tradition (b. Megillah 3a) explicitly reads Nehemiah 8:8 as the birth of the Aramaic Targum—translating Hebrew sentence by sentence so merchants, parents, and children never stood bewildered outside God's voice.",
      },
      {
        heading: "Wǝśôm Śeḵel · Wayyāḇînû: Insight Until Minds Light Up",
        originalScript: "וְשׂוֹם שֶׂכֶל וַיָּבִינוּ",
        dir: "rtl",
        translit: "wǝśôm śeḵel / wayyāḇînû",
        strongs: "H7922",
        lens: "structure",
        body: "Ezra refuses to stop at pronunciation alone. He pairs mǝpōrāš with two pedagogical jewels: wǝśôm śeḵel ('giving insight/sense', H7922) and wayyāḇînû ('so that they understood', from bîn, H995). True exposition bridges raw ancient ink and modern lived comprehension without burying the audience beneath mystifying jargon. Mystery belongs to God's infinite majesty—never to sloppy, inaccessible teaching.",
      },
      {
        heading: "Ḥeḏwaṯ YHWH: An Aramaic-Flavored Joy",
        originalScript: "חֶדְוַת יְהוָה",
        dir: "rtl",
        translit: "ḥeḏwaṯ YHWH",
        strongs: "H2304",
        lens: "grammar",
        body: "Notice the exact word Ezra reaches for when weeping threatens to crush the crowd: not the usual Hebrew śimḥāh, but ḥeḏwāh (H2304)—a rare noun borrowed from everyday Aramaic occurring only TWICE in the entire Hebrew Bible (here and 1 Chr 16:27, plus its Aramaic twin at the temple dedication in Ezra 6:16)! Even in vocabulary choice, God speaks joy in the people's own warm street tongue. And notice its rich double resonance: both the joy Yahweh gives His children AND Yahweh's own radiant delight over His gathered family.",
      },
      {
        heading: "Hîʾ Māʿuzzǝḵem: Joy Is an Armored Mountain Fortress",
        originalScript: "הִיא מָעֻזְּכֶם",
        dir: "rtl",
        translit: "hîʾ māʿuzzǝḵem",
        strongs: "H4581",
        lens: "canonical-echo",
        body: "Hebrew omits 'is' and places the emphatic pronoun hîʾ ('SHE/IT') straight between the nouns: 'The joy of the LORD—that equals your māʿôz!' Māʿôz (H4581, derived from ʿāzaz, 'be mighty') never describes fragile cotton-candy optimism; across the Psalms it names a stone mountain stronghold or armored citadel (Ps 27:1; 31:2). Notice also how this joy immediately overflows horizontally: 'send portions to those who have nothing prepared.' True covenant joy always puts bread onto a neighbor's table.",
      },
    ],
    companionScriptures: [
      {
        ref: "Ezra 4:18",
        bookCode: "EZR",
        chapter: 4,
        startVerse: 18,
        endVerse: 18,
        role: "Aramaic Parallel",
        insight:
          "Uses the exact Aramaic cognate mǝpāraš for a foreign letter read 'distinctly / translated' in the Persian court—illuminating Nehemiah 8:8's clarity.",
      },
      {
        ref: "Deuteronomy 16:13–15",
        bookCode: "DEU",
        chapter: 16,
        startVerse: 13,
        endVerse: 15,
        role: "Feast Mandate",
        insight:
          "Commands Israel's autumn festival cycle to overflow with unhurried rejoicing and shared tables including the widow, foreigner, and poor.",
      },
      {
        ref: "Psalm 27:1",
        bookCode: "PSA",
        chapter: 27,
        startVerse: 1,
        endVerse: 1,
        role: "Fortress Noun",
        insight:
          "Calls Yahweh the māʿôz ('stronghold', H4581) of David's life—showing Nehemiah's joy-strength carries rock-walled, crisis-tested toughness.",
      },
      {
        ref: "John 15:11",
        bookCode: "JHN",
        chapter: 15,
        startVerse: 11,
        endVerse: 11,
        role: "Christ's Joy",
        insight:
          "Jesus echoes Nehemiah 8:10's goal: speaking truth clearly 'so that My joy may be in you, and your joy may be complete.'",
      },
    ],
    ancientWorldDepth: {
      headline: "The First Day of Tishri and the Birth of Synagogue Exposition",
      body: "Notice the date anchored at the chapter's head (Neh 8:2): the first day of the seventh month (Tishri)—the sacred Feast of Trumpets (later Rosh Hashanah), standing ten days ahead of Yom Kippur! Remember also what Nehemiah 8:1 reveals: the newly rebuilt city wall stood fresh just days old, yet the people knew stone ramparts alone could never secure Israel. So they gathered at the broad Water Gate square—men, women, and children old enough to understand—and birthed the liturgy of Scripture-reading, translation, and exposition that shaped Jewish synagogues and Christian churches ever since.",
    },
    faithSignificance: {
      headline: "Faithful Bible Teaching Exposes Tears Honestly—and Refuses to Leave You There",
      gospelConnection:
        "Clear exegesis of God's Word always pierces conscience first—showing us where we wandered, just like Jerusalem's weeping crowd. Yet Nehemiah 8 refuses to let conviction harden into paralyzing shame! In Christ, the true Word made flesh (John 1:14) translates God's heart into unmistakable human language—and turns our Yom Kippur tears straight into an unshakeable feast of grace, sharing portions at His table until joy becomes our armored defense.",
      whyItMatters:
        "Some Bible environments leave people feeling chronically guilty, confused by insider jargon, or drained like defeated prisoners. Nehemiah 8:8–10 sets the gold standard forever: clear understanding leads THROUGH honest conviction straight INTO strengthening, generous joy.",
      livingApplication:
        "Ask yourself plainly: does your weekly Bible habit end in gloomy self-contempt, or in Nehemiah 8:10's sturdy fortress of joy? Practice turning one verse you understood today into tangible generosity—sending encouragement, a meal, or practical kindness to someone 'who has nothing prepared.'",
    },
    quiz: [
      {
        prompt:
          "What practical linguistic reality explains why Ezra and the Levites read the Torah mǝpōrāš (H6567) in Nehemiah 8:8?",
        options: [
          "Returned exiles had lost access to fully vocalized scrolls during the Babylonian crisis",
          "Aramaic-speaking returnees needed Hebrew read distinctly, translated, and explained clearly",
          "Levitical interpreters encoded sensitive statutes behind measured homiletical riddles",
          "Nearby wall construction forced heralds to paraphrase brief portions above the noise",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Ezra 4:18",
        explanation:
          "Hebrew mǝpōrāš (H6567), mirrored by Aramaic mǝpāraš in Ezra 4:18, made God's voice accessible to every ear—inspiring the later Aramaic Targum tradition.",
      },
      {
        prompt:
          "What does pairing the Aramaic-colored noun ḥeḏwāh (joy, H2304) with māʿôz (stronghold, H4581) communicate in verse 10?",
        options: [
          "Joy grounded in God's grace functions as a fortified defense, not flimsy cheer",
          "Emotional gladness serves as a fleeting solace whenever hardship temporarily lifts",
          "Covenant celebration discourages lingering sorrow over personal or communal loss",
          "Seasonal public feasts gradually replace quiet private devotion inside Israel",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Ps 27:1",
        explanation:
          "Hebrew māʿôz (H4581) names a high mountain citadel (cf. Psalm 27:1); delighting in Yahweh's grace (ḥeḏwāh, H2304) supplies far deeper endurance than lingering guilt.",
      },
      {
        prompt:
          "How did Nehemiah ensure the crowd's restored joy did not turn selfish?",
        options: [
          "He instructed families to store surplus loaves inside the rebuilt temple chambers",
          "He urged them to share rich food and sweet drink with those having nothing ready",
          "He restricted public plaza banquets exclusively to Judean landholding families",
          "He shifted the gathering immediately toward a seven-day silent fast of humility",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Deut 16:13–15",
        explanation:
          "True covenant joy always breaks outward in practical hospitality toward the empty-handed, echoing Deuteronomy 16:13–15.",
      },
    ],
    godCharacterRecap: {
      headline: "God Speaks Clearly Enough for Every Ear—and Turns Tears Into a Fortress of Joy.",
      attributes: ["Clear Speaker", "Joy-Fortress", "Grace-Restorer", "Table-Sharer"],
      summary:
        "At Jerusalem's Water Gate, Nehemiah 8:8–10 joins accessible teaching with generous celebration: Scripture understood clearly strengthens weary hearts instead of crushing them.",
    },
    reflectionPrompt:
      "What part of your faith feels heavy with chronic guilt today—and how might stepping into God's shared table turn heaviness back into ḥeḏwāh strength?",
  },

  "sch-w6-mal-3-malak": {
    scopeKind: "macro-context",
    scopeSummary:
      "We close the Old Testament canon in Malachi 3:1–6—untying two distinct messengers, the silversmith's refining crucible, and the astonishing grace hiding inside God's immutability.",
    discoveryHook:
      "On the very final page of the Christian Old Testament, Malachi ('My Messenger') puns straight on his own name to herald TWO distinct visitors arriving at Jerusalem's temple: first a road-clearing forerunner, and immediately afterward THE Lord Himself—the Messenger of the Covenant. Brace for the surprise in verses 2–3: He bursts onto the scene with terrifying heat, yet not to incinerate His people. He arrives as a patient silversmith and launderer scrubbing stubborn stains until the silver shines pure. And verse 6 flips divine immutability from cold marble into our greatest safety net.",
    wordUnpacking: [
      {
        heading: "Malʾāḵî vs. Malʾaḵ Hab-Bǝrîṯ: Two Visitors, One Road",
        originalScript: "מַלְאָכִי · מַלְאַךְ הַבְּרִית",
        dir: "rtl",
        translit: "malʾāḵî / malʾaḵ hab-bǝrîṯ",
        strongs: "H4397",
        lens: "canonical-echo",
        body: "Malachi's own prophetic name (malʾāḵî, H4401) literally means 'My messenger,' echoing Exodus 23:20's guiding angel. In verse 1, Yahweh distinguishes two figures using the exact same root malʾāḵ (H4397): (1) 'My messenger' who clears debris from the highway 'before Me' (lǝpānāy, fulfilled by John the Baptist!), followed suddenly by (2) 'the Lord' (hāʾāḏôn, H113—with the unique definite article marking Yahweh Himself!) walking into His own temple (hêḵāl, H1964), standing in poetic parallel with 'the Messenger of the Covenant.' Watch Mark 1:2 make a breathtaking Christological shift: quoting MT's 'before Me,' Mark alters the pronoun to 'prepare YOUR way'—treating Yahweh's own temple visit as fulfilled in Jesus.",
      },
      {
        heading: "ʾĒš Mǝṣārēp̄ & Bōrîṯ: Refiner's Fire Meets Launderer's Soap",
        originalScript: "אֵשׁ מְצָרֵף · בֹּרִית מְכַבְּסִים",
        dir: "rtl",
        translit: "ʾēš mǝṣārēp̄ / bōrîṯ mǝḵabbǝsîm",
        strongs: "H1287",
        lens: "grammar",
        body: "When skeptical post-exilic priests asked 'Where is the God of justice?' (Mal 2:17), Malachi answers sharply: 'Who can endure the day of His coming?' Yet look at BOTH metaphors he selects in verse 2: a refiner's fire (mǝṣārēp̄, from ṣārap, H6884) and launderer's soap (bōrîṯ, H1287, a strong plant-based alkali lye occurring only twice in the Old Testament: here and Jer 2:22). Neither a silversmith nor a laundry worker tries to destroy the silver or shred the linen! Every bubble and flame targets only dross and grime—using intense Piel verbs (ṭihēr, 'purify,' and ziqqaq, 'refine,' H2212) to salvage what is precious.",
      },
      {
        heading: "Lōʾ Šānîṯî: Why Unchangingness Saves Broken Jacob",
        originalScript: "כִּי אֲנִי יְהוָה לֹא שָׁנִיתִי",
        dir: "rtl",
        translit: "kî ʾănî YHWH lōʾ šānîṯî",
        strongs: "H8138",
        lens: "structure",
        body: "Most people quote Malachi 3:6 half-finished—stopping at 'I the LORD do not change' like a textbook proof of static perfection. Finish the sentence! 'Because I, the LORD, do not change (šānāh, H8138), YOU descendants of Jacob have not been destroyed.' Notice Malachi deliberately calls Israel by the trickster patriarch's flawed name—Jacob, never polished 'Israel.' If God shifted moods like fickle Mesopotamian gods, His covenant children would have been incinerated centuries earlier. Immutability is God's unshakeable, mercy-keeping loyalty.",
      },
      {
        heading: "Social Justice & Authentic Worship (vv. 3–5)",
        originalScript: "בִּצְדָקָה · עֵד מְמַהֵר",
        dir: "rtl",
        translit: "biṣḏāqāh / ʿēḏ mǝmahēr",
        strongs: "H6884",
        lens: "structure",
        body: "Notice Malachi never separates liturgical temple renewal from Tuesday morning ethics. Purified Levites present offerings 'in righteousness' (v. 3), and immediately verse 5 places God as a swift courtroom witness protecting the exact vulnerable quartet ignored by corrupt elites: widows, orphans, defrauded day-laborers, and foreigners. Authentic worship and compassionate justice rise from the same crucible.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 23:20",
        bookCode: "EXO",
        chapter: 23,
        startVerse: 20,
        endVerse: 20,
        role: "Angel Template",
        insight:
          "First pledge of Yahweh sending a messenger (malʾāḵ) ahead of Israel—blended by Mark 1:2 directly with Malachi 3:1.",
      },
      {
        ref: "Isaiah 40:3",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 3,
        endVerse: 3,
        role: "Road-Clearing Echo",
        insight:
          "Pairs directly with Malachi 3:1 across every Gospel opening: prepare the wilderness highway for the LORD's own arrival.",
      },
      {
        ref: "Mark 1:1–4",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 1,
        endVerse: 4,
        role: "Pronoun Shift",
        insight:
          "Cites Malachi 3:1 shifting 'before Me' (Yahweh) straight to 'before you' (Jesus)—announcing the arrival of the Lord inside His temple.",
      },
      {
        ref: "1 Peter 1:6–7",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 6,
        endVerse: 7,
        role: "Refiner's Purpose",
        insight:
          "Reassures suffering believers that fiery trials refine genuine faith like gold—echoing Malachi's careful silversmith watching the crucible.",
      },
    ],
    ancientWorldDepth: {
      headline: "Crucibles, Alkali Soap, and the Post-Exilic Temple Blues",
      body: "By c. 430 BC, Persian-era Yehud was small, taxed, and disillusioned: the Second Temple stood, yet no fiery pillar filled its hall as in Solomon's day, and cynical worshippers tossed blind, lame animals onto the altar (Mal 1:8). Ancient Near Eastern silversmiths melted silver-bearing ore inside clay crucibles over charcoal blasts, patiently skimming floating lead slag (dross) until the molten surface grew mirror-bright—literally clear enough to reflect the artisan's face. Likewise, fullers beat soiled linen with plant-ash lye (bōrîṯ, potash) by running streams to restore blinding white without ruining the cloth.",
    },
    faithSignificance: {
      headline: "Heat in the Silversmith's Workshop Is Love Refusing to Leave You Impure",
      gospelConnection:
        "Malachi 3 closes the Old Testament curtain leaning straight toward Mark 1:1! John the Baptist arrives clearing the road—and then Jesus walks directly into Herod's temple (John 2:13–17; Matt 21:12–13) fulfilling 'suddenly come to His temple,' cleansing worship not to destroy seekers but to restore a house of prayer for all nations. And because Christ absorbed the consuming curse of justice on the Cross, the fire believers meet today is always purifying, never condemning.",
      whyItMatters:
        "When life turns hot—criticism, loss, disciplined conviction—we instinctively fear God has changed His mind about us and decided to throw us away. Malachi 3:3 and 3:6 join hands to steady you: the Refiner sits right beside the flame keeping His eyes glued to the silver, and His unchanging love is the exact reason 'Jacob' survives intact.",
      livingApplication:
        "Identify one fiery pressure or uncomfortable conviction you have been resenting this week. Ask gently: could this heat be the Silversmith skimming off dross—and how does verse 5 remind you to pair genuine worship with fair kindness toward someone overlooked today?",
    },
    quiz: [
      {
        prompt:
          "How does Mark 1:2 handle the Hebrew pronoun inside Malachi 3:1 ('clear the way before Me')?",
        options: [
          "Mark omits the verse because its historical horizon belonged strictly to Persian Yehud",
          "Mark leaves the pronoun directed entirely toward the post-exilic prophet Malachi",
          "Mark shifts before Me to before your way, framing Jesus' arrival as Yahweh's visit",
          "Mark merges both prophetic figures into a single portrait of returning Elijah",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Mark 1:1–4",
        explanation:
          "By shifting Yahweh's first-person 'before Me' (lǝpānāy) in Malachi 3:1 to second-person 'before you' (addressing Jesus), Mark 1:1–4 opens his Gospel identifying Jesus as the returning Lord Himself.",
      },
      {
        prompt:
          "What shared reassuring intent unites 'refiner's fire' and 'launderer's soap' (bōrîṯ, H1287) in Malachi 3:2?",
        options: [
          "Both consume alloyed metal and stained cloth entirely to clear the floor for new material",
          "Both strip away dross and grime intensely while carefully safeguarding what is precious",
          "Both serve mainly as decorative workshop emblems recalling Solomon's sanctuary porch",
          "Both echo ancient siege-craft descriptions portraying Babylon's fiery assault on Judah",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "1 Pet 1:6–7",
        explanation:
          "Neither a silversmith nor a launderer using alkali soap (bōrîṯ, H1287) wants to ruin the treasure; intense purification (cf. 1 Peter 1:6–7) restores value rather than annihilating it.",
      },
      {
        prompt:
          "What comforting covenant conclusion does Malachi 3:6 draw from God declaring 'I, the LORD, do not change'?",
        options: [
          "Past covenant privileges shield leaders from ongoing justice toward widows and laborers",
          "Divine immutability leaves flawed descendants of Jacob outside future restoration hope",
          "Post-exilic priests should suspend ongoing altar sacrifices until further oracle light",
          "Unchanging covenant loyalty preserves flawed descendants of Jacob from destruction",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Mal 3:5–6",
        explanation:
          "Malachi 3:6 presents God's unchangingness (lōʾ šānîṯî, H8138) not as cold detachment, but as unbreakable grace protecting flawed covenant children named 'Jacob.'",
      },
    ],
    godCharacterRecap: {
      headline: "God's Unchanging Character Is the Exact Reason Jacob's Kids Survive and Shine.",
      attributes: ["Temple Visitor", "Patient Silversmith", "Just Witness", "Unchanging Mercy"],
      summary:
        "Closing the Old Testament on a bridge straight to Mark 1, Malachi 3:1–6 unveils a Lord who cleanses tenderly, champions the vulnerable, and never breaks His covenant oath.",
    },
    reflectionPrompt:
      "What hot, uncomfortable season are you walking through right now—and how would trusting the Refiner sitting right beside the flame reshape your posture inside it?",
  },
};
