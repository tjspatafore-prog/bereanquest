import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 4 (Conquest, Judges, Ruth)
 * & Era 5a (Samuel & Psalms 1–23): 15 cornerstone studies upgraded to the
 * 6-part deep exegesis blueprint: micro-zoom / macro-context framing,
 * word-by-word Hebrew & Aramaic unpacking, inline companion BSB Scriptures,
 * ANE & manuscript depth, Christian faith synthesis, and 3-question assessments.
 */
export const SCHOLAR_DEEP_ERA_4_5A: Record<string, ScholarDeepUpgrade> = {
  "sch-jos-1-chazaq": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside four covenant-charge verses (Joshua 1:6–9) where three paired courage imperatives turn out to run on the quiet vocal engine of Torah meditation.",
    discoveryHook:
      "Standing east of the Jordan in Moses' impossibly large sandals, Joshua hears the paired command 'be strong and courageous' three separate times in four verses—clear evidence that God does not pretend the giant-filled land is easy. Yet the true engine of his resilience hides inside verse 8. Before a single battle plan is sketched, Yahweh commands Joshua to murmur Scripture aloud day and night using the exact Hebrew verb that later opens Psalm 1:2, stitching the Former Prophets directly to the Writings with one unforgettable sound.",
    wordUnpacking: [
      {
        heading: "Ḥăzaq we-ʾĕmāṣ: Grip Strength Meets Agile Resolve",
        originalScript: "חֲזַק וֶאֱמָץ",
        dir: "rtl",
        translit: "ḥăzaq we-ʾĕmāṣ",
        strongs: "H2388",
        lens: "grammar",
        body: "Repeated in verses 6, 7, and 9 (and echoed earlier by Moses in Deuteronomy 31:6–7), these two Qal imperatives refuse to flatten courage into loud bravado. Ḥāzaq (H2388) conveys firm, unyielding structural grip—what a wall or clasping hand does under heavy load. Its partner ʾāmaṣ (H553) stresses nimble, alert stamina—steady knees, active resolve, and refusal to freeze in panic. Notice the emphatic reinforcement in verse 7: 'be strong and very (mǝʾōd) courageous'—not merely to charge Jericho's walls, but to keep from swerving left or right off Moses' Law.",
      },
      {
        heading: "Wǝ-hāgîṯā: Low-Voice Meditation, Not Silent Speed-Reading",
        originalScript: "וְהָגִיתָ",
        dir: "rtl",
        translit: "wǝ-hāgîṯā",
        strongs: "H1897",
        lens: "structure",
        body: "The Qal conjunctive perfect wǝ-hāgîṯā ('and you shall meditate') comes from hāgāh (H1897), an onomatopoeic verb describing low murmuring, humming, or speaking under one's breath (compare Isaiah 31:4's lion growling contentedly over prey). Because ancient manuscripts had no quiet pocket-phone apps and most ears absorbed rhythm orally, God tells Joshua the Book of the Law must not depart from his mouth—keeping Torah literally ringing between palate, ear, and memory day and night. Canonically, this exact verb welds Joshua 1:8 (opening the Prophets) to Psalm 1:2 (opening the Writings).",
      },
      {
        heading: "Taśkîl: Discerning Insight, Not Prosperity Hype",
        originalScript: "תַּשְׂכִּיל",
        dir: "rtl",
        translit: "taśkîl",
        strongs: "H7919",
        lens: "grammar",
        body: "English translations often render the closing promise of verses 7 and 8 as 'prosper and succeed,' tempting readers to misread military vocation as a guarantee of luxury. In Hebrew, the Hiphil verb taśkîl (from śāḵal, H7919) fundamentally means 'to act with wise, discerning insight'—navigating complex reality with clarity rather than reckless improvisation. Verse 8's paired verb ṣālaḥ ('make prosperous/carry through') simply crowns faithful obedience with fruitful completion of God's mission.",
      },
      {
        heading: "ʿImmǝḵā YHWH: Presence as the Real Cure for Fear",
        originalScript: "עִמְּךָ יְהוָה",
        dir: "rtl",
        translit: "ʿimmǝḵā YHWH",
        strongs: "H3068",
        lens: "canonical-echo",
        body: "Verse 9 grounds every preceding command in a verbless nominal clause: 'for the LORD your God is with you wherever you go.' Joshua's fear is neither mocked nor minimized; it is answered by Immanuel-grammar. The same Hebrew covenant guarantee spoken to Moses at the burning bush (Exodus 3:12) and echoed to Gideon (Judges 6:16) stretches straight into Jesus' final commission in Matthew 28:20—where the risen namesake of Joshua (Yehōšūaʿ / Iēsous) pledges, 'I am with you always, to the very end of the age.'",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 31:6–8",
        bookCode: "DEU",
        chapter: 31,
        startVerse: 6,
        endVerse: 8,
        role: "Handover Charge",
        insight:
          "Moses delivers the exact same paired command ('be strong and courageous') publicly before Joshua takes command, grounding it in Yahweh going personally ahead.",
      },
      {
        ref: "Psalm 1:1–3",
        bookCode: "PSA",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Canonical Stitch",
        insight:
          "Opens the Psalter with the exact hāgāh ('meditate day and night') discipline of Joshua 1:8, linking steady Torah savoring to deep roots and fruitful endurance.",
      },
      {
        ref: "Matthew 28:18–20",
        bookCode: "MAT",
        chapter: 28,
        startVerse: 18,
        endVerse: 20,
        role: "Commission Echo",
        insight:
          "The greater Joshua sends disciples into all nations with the identical twofold promise: careful obedience to everything commanded and 'I am with you always.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Royal Succession and Written Treaty Copies in the Late Bronze Age",
      body: "In ancient Near Eastern diplomacy, a new vassal ruler inherited stability only when publicly reciting and swearing loyalty to the suzerain's written treaty tablet (compare Deuteronomy 17:18–20, requiring Israel's kings to hand-copy the Law). Joshua's transition at Shittim follows that solemn succession pattern—yet radically swaps royal propaganda stelae for the living spoken Torah. True national security in Canaan would never depend on chariot counts or bronze metallurgy, but on a leader keeping Yahweh's covenant treaty aloud on his lips.",
    },
    faithSignificance: {
      headline: "Courage Is Not the Absence of Trembling—It Is the Habit of Listening Closer",
      gospelConnection:
        "Even the name Joshua (Yehōšūaʿ, 'Yahweh saves') points directly to Jesus (Iēsous in Greek). Joshua led Israel across the Jordan into an earthly rest that remained unfinished (Hebrews 4:8); Jesus steps into the same presence-promise at the Great Commission, sending fragile followers into every corner of the world under His unbreakable 'I am with you always.'",
      whyItMatters:
        "Modern leadership culture equates strength with loud self-assurance and speed-scrolling certainty. Joshua 1:6–9 exposes how shallow that posture is: three repetitions acknowledge genuine terror, while verse 8 reveals that quiet, unhurried saturation in Scripture produces sturdier courage than adrenaline ever could.",
      livingApplication:
        "Before answering urgent messages tomorrow, choose one single verse—perhaps Joshua 1:9 itself—and practice hāgāh: speak it quietly aloud three times, pausing on the phrase 'with you wherever you go' before stepping into the hardest conversation on your calendar.",
    },
    godCharacterRecap: {
      headline: "The God Who Commands Courage First Promises His Unshakeable Presence.",
      attributes: ["With-Us Everywhere", "Steady Mentor", "Wisdom-Giver", "Covenant-Keeper"],
      summary:
        "God never scolds Joshua for feeling small in Moses' shadow; instead, He anchors a trembling leader in daily murmured Scripture and the unbreakable promise of His accompanying presence.",
    },
    quiz: [
      {
        prompt:
          "How does verse 7 reshape our expectation of what 'be strong and very courageous' chiefly requires of Joshua?",
        options: [
          "Launching surprise midnight raids without consulting Israel's elders",
          "Expanding Israel's chariot corps to rival Egypt's northern border",
          "Replacing Moses' written scrolls with new oral proverbs",
          "Carefully observing the entire Law without turning to the right or to the left",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Josh 1:7",
        explanation:
          "Verse 7 surprisingly links 'very courageous' directly to faithful obedience to Moses' Law—showing that spiritual integrity under pressure takes deeper courage than battlefield aggression.",
      },
      {
        prompt:
          "Why does pairing Joshua 1:8 with Psalm 1:2 reflect a deliberate canonical bridge in the Hebrew Bible?",
        options: [
          "Both passages share the exact verb hāgāh (H1897), linking the opening of the Prophets to the opening of the Writings",
          "Both passages were written exclusively during the Babylonian exile in Aramaic",
          "Psalm 1 explicitly revokes Joshua's command to read Scripture aloud",
          "Joshua 1:8 and Psalm 1:2 both predict the exact date of Solomon's Temple dedication",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Psa 1:2",
        explanation:
          "Jewish and Christian canonical scholars note how hāgāh ('murmur/meditate day and night') ties Joshua 1:8 directly to Psalm 1:2 as twin portals into daily covenant fidelity.",
      },
      {
        prompt:
          "What grammatical caution keeps a scholar from misreading taśkîl (H7919) in Joshua 1:8 as a shallow wealth guarantee?",
        options: [
          "It is an Aramaic loanword referring strictly to silver currency",
          "It appears only in negative warnings about losing battles",
          "Its core Hiphil sense highlights acting with discerning wisdom aligned with God's reality, not luxury",
          "It was added by medieval scribes and is absent from all Hebrew manuscripts",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Josh 1:8",
        explanation:
          "Recognizing śāḵal's emphasis on wise, discerning action protects Joshua 1:8 from prosperity-gospel distortion while preserving its authentic promise of grounded fruitfulness.",
      },
    ],
    reflectionPrompt:
      "Which area of calling currently makes you feel like Joshua standing in sandals too big to fill—and how would murmuring God's 'with you' promise shift the way you walk into it today?",
  },

  "sch-w6-jos-24-abad": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey Joshua's entire Shechem covenant ultimatum (Joshua 24:14–24) to watch one unstoppable Hebrew Leitwort—ʿāḇaḏ—expose the myth of spiritual neutrality.",
    discoveryHook:
      "Count the repetitions as aged Joshua addresses Israel's gathered tribes at Shechem: the Hebrew root ʿ-ḇ-ḏ ('serve, work, worship') hammers the air more than fifteen times across this single chapter. Notice the razor-sharp realism inside Joshua's rhetoric. He never asks whether Israel will serve something; human beings are wired from Eden as worshipping creatures who inevitably mirror their chosen master. The sole open question is whether our daily labor belongs to Egypt's old ghosts, Amorite trends, or the liberating Lord who emptied Pharaoh's house of slavery.",
    wordUnpacking: [
      {
        heading: "ʿĀḇaḏ: Fusing Work, Service, and Worship Into One Verb",
        originalScript: "עָבַד",
        dir: "rtl",
        translit: "ʿāḇaḏ",
        strongs: "H5647",
        lens: "grammar",
        body: "Modern English slices life into separate boxes—job on Monday, religious worship on Sunday. Biblical Hebrew collapses both inside a single root: ʿāḇaḏ (H5647). Used in Genesis 2:15 for humanity's priestly vocation to 'work' (til/tend) Eden and across Exodus for liturgical 'worship' and 'service' to God, ʿāḇaḏ insists that whatever commands your highest time, labor, and devotion IS your real god. Repetition of a Leitwort ('leading word') is Hebrew narrative's loudest megaphone, turning Joshua's farewell speech into a searching audit of Israel's calendar.",
      },
      {
        heading: "Bêṯ ʿăḇāḏîm: Same Root, Opposite Masters",
        originalScript: "בֵּית עֲבָדִים",
        dir: "rtl",
        translit: "bêṯ ʿăḇāḏîm",
        strongs: "H5650",
        lens: "structure",
        body: "In verse 17, the people themselves catch Joshua's devastating wordplay: Yahweh brought them up 'out of Egypt, out of the house of slavery'—literally bêṯ ʿăḇāḏîm (H1004 + H5650, built from the exact same root ʿ-ḇ-ḏ!). Redemption never transfers humans from slavery into aimless, masterless drift. It rescues battered people out of Pharaoh's brick-quota cruelty and ushers them into glad, covenant loyalty beneath a Shepherd who fights their battles and gives them land they did not clear.",
      },
      {
        heading: "ʾĀnōḵî û-ḇêṯî: Leading Without Coercion",
        originalScript: "וְאָנֹכִי וּבֵיתִי",
        dir: "rtl",
        translit: "wǝ-ʾānōḵî û-ḇêṯî",
        strongs: "H1004",
        lens: "grammar",
        body: "In verse 15, Joshua offers the tribes startling moral freedom: 'choose for yourselves this day whom you will serve.' Then he draws his own crisp boundary using the emphatic long pronoun ʾānōḵî ('as for me') paired with bayiṯ (H1004, 'household/family'): 'as for me and my house, we will serve the LORD.' Authentic covenant leadership never bullies consciences into fake outward compliance; it sets a clear, costly, visible example at the head of its own table.",
      },
      {
        heading: "The Shocking Pushback: 'You Cannot Serve the LORD'",
        originalScript: "לֹא תוּכְלוּ לַעֲבֹד",
        dir: "rtl",
        translit: "lōʾ ṯūḵǝlû la-ʿăḇōḏ",
        strongs: "H5647",
        lens: "canonical-echo",
        body: "Most revival preachers stop at verse 18's cheering crowd. Joshua shocks the assembly in verse 19: 'You are not able to serve the LORD, for He is a holy God; He is a jealous God!' Joshua is not discouraging devotion—he is exposing glib, untested vows made while household idols are still tucked inside saddlebags (v. 23). That sober realism foreshadows Israel's failure in Judges and points forward to Jeremiah 31:33 and Ezekiel 36:27, where God Himself supplies a new Spirit-written heart capable of keeping the vow.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:15",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 15,
        endVerse: 15,
        role: "Edenic Root",
        insight:
          "Establishes ʿāḇaḏ ('work/serve') as humanity's joyful sanctuary vocation before sin ever turned labor into drudgery.",
      },
      {
        ref: "Exodus 20:2–5",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 2,
        endVerse: 5,
        role: "Sinai Charter",
        insight:
          "Pairs the identical phrase 'out of the house of slavery' (bêṯ ʿăḇāḏîm) with God's righteous jealousy against rival idols claiming covenant love.",
      },
      {
        ref: "Romans 6:16–18",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 16,
        endVerse: 18,
        role: "Two Masters Echo",
        insight:
          "Paul translates Joshua 24 directly into New Testament theology: nobody is un-mastered; we are either slaves of sin leading to death or slaves of righteousness set free in Christ.",
      },
      {
        ref: "Ezekiel 36:26–27",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 26,
        endVerse: 27,
        role: "Heart Solution",
        insight:
          "Answers Joshua's sober warning ('you cannot serve') by promising God's own Spirit inside His people, empowering glad obedience from the inside out.",
      },
    ],
    ancientWorldDepth: {
      headline: "Shechem as a Suzerain-Vassal Covenant Renewal Stage",
      body: "Joshua 24 mirrors second-millennium BC Hittite suzerain-vassal treaties down to its exact sequence: historical prologue recounting the King's past rescues (vv. 2–13), core stipulation of undivided loyalty (vv. 14–15), witnesses called to testify (v. 22), blessings and warnings (vv. 19–20), and a written record sealed beneath a stone monument (vv. 25–27). Shechem—nestled between Mounts Ebal and Gerizim, where Abraham first built an altar (Gen 12:6–7) and Jacob buried foreign idols (Gen 35:4)—was the sacred crossroads demanding that Israel finish burying old gods before stepping into the Judges era.",
    },
    faithSignificance: {
      headline: "You Never Outgrow Serving—So Choose the Master Who Died to Set You Free",
      gospelConnection:
        "Joshua's blunt warning in verse 19 ('you cannot serve a holy God on sheer willpower') prevents Israel's covenant renewal from degenerating into naive moralism. The gospel answers that exact human inability: Jesus, the true Servant (ʿeḇeḏ YHWH), fulfilled undivided obedience on our behalf and poured out His Spirit so liberated sinners can finally serve the Father in joyful freedom (Romans 6:18; Galatians 5:13).",
      whyItMatters:
        "Secular culture sells autonomy as the pinnacle of freedom—claiming we can sit on a neutral bench answering to no one. Joshua 24 dismantles that illusion gently but firmly: refusing Yahweh simply hands the leash to status, appetite, anxiety, or approval.",
      livingApplication:
        "Run a quiet ʿāḇaḏ audit tonight by glancing at the last seven days of your calendar and spending. Thank God for what already reflects His kingdom, and ask Him to expose one subtle 'Amorite idol' you have politely kept beside your devotion.",
    },
    godCharacterRecap: {
      headline: "The Liberating Master Frees Us From Tyrants and Invites Glad, Wholehearted Loyalty.",
      attributes: ["Liberating Redeemer", "Holy & Jealous", "Choice-Honoring", "Household Anchor"],
      summary:
        "Refusing shallow promises, Yahweh exposes false neutrality at Shechem and invites every generation to trade exhausting slavery for joyful lifelong service to the God who rescued them first.",
    },
    quiz: [
      {
        prompt:
          "How does the repetition of the Hebrew root ʿ-ḇ-ḏ in Joshua 24:17 create deliberate irony around Israel's liberation?",
        options: [
          "It argues that Egypt treated Israel better than Canaan's kings ever did",
          "It proves the Israelites should abolish all forms of physical work in the Promised Land",
          "It uses the exact same root for Egypt's forced 'house of slavery' and Israel's chosen joyful service to Yahweh",
          "It restricts worship exclusively to Levites while leaving tribes uninvolved",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Josh 24:17",
        explanation:
          "Bêṯ ʿăḇāḏîm (forced slavery) and naʿăḇōḏ ʾeṯ-YHWH (glad covenant service) share the root ʿ-ḇ-ḏ—proving redemption transfers loyalty from a cruel tyrant to a loving Redeemer.",
      },
      {
        prompt:
          "Which New Testament passage most directly echoes Joshua 24's insight that human beings are never spiritually neutral?",
        options: [
          "1 Corinthians 15:5 (Christ appearing to Cephas and the Twelve)",
          "Romans 6:16–18 (you are slaves to whatever master you obey—either sin or righteousness)",
          "Acts 17:1 (Paul traveling through Amphipolis to Thessalonica)",
          "Philemon 1:22 (preparing a guest room in Colossae)",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Rom 6:16–18",
        explanation:
          "Paul carries Joshua's exact two-master realism into the gospel: freedom is never serving nothing, but serving the true Lord of grace.",
      },
      {
        prompt:
          "Why does Joshua tell the enthusiastically cheering Israelites in verse 19, 'You are not able to serve the LORD'?",
        options: [
          "Because he wanted the tribes to leave Canaan and return to Ur",
          "Because he forgot that Yahweh forgives penitent sinners",
          "Because only priests could legally speak the covenant name aloud",
          "To shatter glib, superficial vows while hidden idols remained, exposing the need for deeper heart transformation",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Josh 24:19, 23",
        explanation:
          "Joshua refuses emotional lip-service; genuine ʿāḇaḏ requires throwing away rival gods and relying on God's holy grace (ultimately fulfilled by the Spirit in Ezek 36:27).",
      },
    ],
    reflectionPrompt:
      "If someone studied your calendar, screen time, and budget for one month without hearing a word of your beliefs, what would look like your daily ʿāḇaḏ?",
  },

  "sch-w7-jdg-5-archaic": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step across the opening movement of Deborah's victory hymn (Judges 5:1–9) to read archaic Hebrew grammar fossils that anchor Israel's memory straight inside Iron Age I.",
    discoveryHook:
      "Historical skeptics sometimes assume Israel's grand theological poems were invented centuries later by exiles sitting beside Babylon's canals. Judges 5 quietly explodes that shortcut right inside its opening nine verses. Hebraists prize the Song of Deborah as a living linguistic time capsule preserving archaic grammar—a rare prefixed relative marker, a stark Sinai title, and jagged early poetic cadences—long before Solomon laid one stone of the Temple. Standing proudly in the center of that battlefield thunder is Deborah's chosen badge: 'a mother in Israel.'",
    wordUnpacking: [
      {
        heading: "Zēh Sînāy: The Archaic Title 'the One of Sinai'",
        originalScript: "זֶה סִינַי",
        dir: "rtl",
        translit: "zēh Sînāy",
        strongs: "H5514",
        lens: "grammar",
        body: "In verse 5, Hebrew drops the ultra-rare demonstrative epithet zēh Sînāy—literally 'this/the One of Sinai' (echoed almost verbatim in another archaic hymn, Psalm 68:8). Instead of classical prose using ʾăšer ('who'), archaic Northwest Semitic poetry uses zēh (comparable to Arabic dhū, 'possessor/Lord of') to tie a deity to a sacred mountain. Marching from Seir and Edom across quaking earth and pouring clouds (vv. 4–5), the poem remembers Yahweh hiking straight out of the southern wilderness to rescue vulnerable hill-country tribes in the Jezreel Valley.",
      },
      {
        heading: "Šaqqamtî: The Rare Early Relative Prefix ša-",
        originalScript: "שַׁקַּמְתִּי",
        dir: "rtl",
        translit: "šaqqamtî",
        strongs: "H6965",
        lens: "grammar",
        body: "Twice in verse 7, the poet bypasses standard southern biblical Hebrew ʾăšer and attaches the terse archaic prefix ša- (related to Phoenician and northern Israelite dialect, later surfacing in Song of Songs and Ecclesiastes): ʿaḏ šaqqamtî ('until I arose'). Combined with archaic verbal forms and terse two- or three-word poetic lines, linguists recognize Judges 5 as one of the very oldest intact compositions in the Hebrew Bible—composed while the chariot mud along the Kishon River was barely dry.",
      },
      {
        heading: "ʾĒm bǝ-Yiśrāʾēl: Deborah's Protective Covenant Title",
        originalScript: "אֵם בְּיִשְׂרָאֵל",
        dir: "rtl",
        translit: "ʾēm bǝ-Yiśrāʾēl",
        strongs: "H517",
        lens: "structure",
        body: "Notice how verse 6 paints societal collapse—abandoned highways, terrified villagers hiding off-road—followed by Deborah's fierce claim in verse 7: 'until I, Deborah, arose, a mother in Israel' (ʾēm, H517). In Israel's vocabulary, 'mother' carries zero fragility; it mirrors 'father' as a title of public covenant oversight, fierce shelter, and community renewal (compare 2 Samuel 20:19, where a wise woman saves a besieged city called 'a mother in Israel'). True biblical authority protects vulnerable neighbors instead of exploiting them.",
      },
      {
        heading: "Libbî lǝ-ḥôqǝqê: Honoring Willing Volunteers",
        originalScript: "לִבִּי לְחוֹקְקֵי יִשְׂרָאֵל",
        dir: "rtl",
        translit: "libbî lǝ-ḥôqǝqê Yiśrāʾēl",
        strongs: "H5068",
        lens: "canonical-echo",
        body: "Deborah brackets the opening movement with the rare Hitpael verb hiṯnaddēḇ ('willingly offer oneself,' vv. 2 and 9, H5068). While verse 8 traces crisis directly to choosing 'new gods'—leaving forty thousand without a single shield or spear—verse 9 pours affection over ordinary people who showed up without coercion: 'My heart is with the commanders of Israel, the volunteers among the people.' That exact freewill root later characterizes Exodus' Tabernacle donors (Exod 35:29) and the joyful army of Messiah in Psalm 110:3.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 68:7–8",
        bookCode: "PSA",
        chapter: 68,
        startVerse: 7,
        endVerse: 8,
        role: "Verbatim Parallel",
        insight:
          "Echoes Deborah's Sinai march and rare title 'the One of Sinai' almost word for word—demonstrating the deep antiquity and liturgical prestige of Judges 5.",
      },
      {
        ref: "Exodus 15:1–3",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 1,
        endVerse: 3,
        role: "Sibling Victory Hymn",
        insight:
          "Pairs closely with Judges 5 as Israel's two great archaic battlefield songs, both celebrating Yahweh's decisive rescue in vivid early poetic Hebrew.",
      },
      {
        ref: "Deuteronomy 33:2–3",
        bookCode: "DEU",
        chapter: 33,
        startVerse: 2,
        endVerse: 3,
        role: "Sinai-Seir March",
        insight:
          "Moses' blessing shares the exact southern geographic trajectory (Sinai and Seir), portraying the covenant God riding forth to shield His treasured people.",
      },
      {
        ref: "Psalm 110:3",
        bookCode: "PSA",
        chapter: 110,
        startVerse: 3,
        endVerse: 3,
        role: "Willing Volunteers",
        insight:
          "Reuses Deborah's exact freewill offering root (nāḏaḇ) to picture the Messiah's future people offering themselves gladly in the day of His battle.",
      },
    ],
    ancientWorldDepth: {
      headline: "Poetry Travels Faster and Lasts Longer Than Prose",
      body: "Ancient Iron Age societies preserved pivotal battles in rhythmic victory odes before compiling longer prose chronicles (compare the lost Book of Jashar cited in Joshua 10:13 and 2 Samuel 1:18). Judges 4 gives the prose tactical report of Barak and Jael, while Judges 5 preserves the older poetic eyewitness hymn—retaining dialectal markers, tribal roll calls, and rare archaic vocabulary that later scribes faithfully preserved rather than smoothing away. That fidelity to old linguistic texture is a powerful witness to how seriously ancient Israel guarded inherited testimony.",
    },
    faithSignificance: {
      headline: "The God of Sinai Still Steps Into Abandoned Highways and Unarmed Valleys",
      gospelConnection:
        "Just as Israel had neither shield nor spear when they drifted after new gods, humanity stood disarmed before spiritual oppression until the greater Deliverer marched onto our muddy field. In Christ, Yahweh once again brings heaven's storm straight down into human weakness—calling His redeemed people not as conscripted slaves, but as willing volunteers (Psalm 110:3) protected beneath the fierce tenderness of His covenant care.",
      whyItMatters:
        "Knowing the linguistic integrity of Judges 5 strengthens intellectual confidence: biblical faith is not rooted in misty fairy tales invented centuries after the fact, but in preserved eyewitness praise forged inside real geography and real dialect.",
      livingApplication:
        "Look for one forgotten 'highway' in your church, family, or neighborhood where people feel exposed and discouraged. Step into it this week with Deborah's twin heartbeat: courageous protection for the vulnerable and warm honor for every quiet volunteer who shows up.",
    },
    godCharacterRecap: {
      headline: "The Ancient One of Sinai Rides Into Real History to Shield the Vulnerable.",
      attributes: ["Sinai Warrior", "History-Anchored", "Volunteer-Honorer", "Defender of Mothers"],
      summary:
        "Preserved in the unmistakable dialect of early Iron Age Israel, Deborah's hymn reminds every generation that Yahweh leaves His high mountain to rescue unarmed people and delight in willing hearts.",
    },
    quiz: [
      {
        prompt:
          "What do archaic grammatical features such as zēh Sînāy (v. 5) and prefixed ša- (v. 7) indicate to Hebrew linguists?",
        options: [
          "Judges 5 preserves genuinely early Iron Age I poetry composed close to the historical event",
          "Judges 5 was translated into Hebrew from Latin during the Roman occupation",
          "The poem was forged entirely by Persian-era scribes unfamiliar with Sinai",
          "Israel possessed no written or oral poetic traditions prior to the exile",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Jdg 5:5, 7",
        explanation:
          "Archaic northern dialect markers and rare demonstratives like zēh Sînāy mark Deborah's hymn as one of the oldest linguistic strata surviving inside the Hebrew Bible.",
      },
      {
        prompt:
          "Which other Old Testament hymn preserves the nearly identical Sinai march and 'One of Sinai' title found in Judges 5:4–5?",
        options: [
          "Psalm 137 (By the rivers of Babylon)",
          "Psalm 68:7–8 (God marching out of Sinai before His people)",
          "Psalm 1 (The two ways of wisdom)",
          "Psalm 23 (The Lord is my shepherd)",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Psa 68:7–8",
        explanation:
          "Psalm 68 directly echoes Deborah's archaic epithet zēh Sînāy and storm-theophany language, confirming its enduring authority in Israel's worship.",
      },
      {
        prompt:
          "What did Deborah's proud title 'a mother in Israel' (ʾēm bǝ-Yiśrāʾēl, v. 7) signify in ancient Israelite civic life?",
        options: [
          "A ceremonial title strictly limited to women who never entered public courts",
          "A poetic lament over abandoning Israel's tribal villages to Midian",
          "A royal claim asserting her biological descent from Pharaoh's dynasty",
          "Fierce, protective communal leadership restoring safety and order when public roads had collapsed",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Jdg 5:7; 2 Sam 20:19",
        explanation:
          "Far from domestic weakness, 'mother in Israel' denotes authoritative shelter, wisdom, and fierce restoration of vulnerable communities.",
      },
    ],
    reflectionPrompt:
      "When you read Judges 5:2 and 5:9 praising those who 'willingly offered themselves,' what quiet ordinary act of courage can you thank a fellow believer for this week?",
  },

  "sch-jdg-6-shalom": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside two divine renamings—the Angel's winepress greeting (6:12–16) and Gideon's altar of relief (6:24)—to trace how God's presence transforms panic into peace.",
    discoveryHook:
      "Open Judges 6 and smile at the geographical comedy before reading a single theological note. Ancient farmers always threshed grain on exposed windy hilltops so the afternoon breeze could blow chaff away. Gideon was sweating down inside a sunken stone winepress pit hiding from Midianite raiders—the worst winnowing site in Canaan. Right there, the Angel of the Lord steps in with a startlingly generous greeting: 'The LORD is with you, O mighty warrior!' That two-line rescue culminates twelve verses later when terrified Gideon realizes he has survived seeing God's face and stamps the valley with a brand-new altar name: YHWH-Shalom, the Lord Is Peace.",
    wordUnpacking: [
      {
        heading: "Gibbôr He-ḥāyil: Calling Future Identity Into a Pit",
        originalScript: "גִּבּוֹר הֶחָיִל",
        dir: "rtl",
        translit: "gibbôr he-ḥāyil",
        strongs: "H1368",
        lens: "grammar",
        body: "Gibbôr (H1368, 'champion/mighty warrior') joined with definite he-ḥāyil (H2428, 'strength, valor, standing') is elite royal vocabulary normally reserved for noblemen like Boaz (Ruth 2:1) or David's finest generals. Addressing a terrified youngest son from Manasseh's weakest clan with that title is not flattery—it is prophetic humor grounded strictly in the three preceding words: YHWH ʿimmǝḵā ('the LORD is with you'). God names people according to what His accompanying presence makes them, never merely what their shaking hands resemble today.",
      },
      {
        heading: "Bǝ-ḵōḥăḵā zeh: 'In This Strength of Yours'",
        originalScript: "בְּכֹחֲךָ זֶה",
        dir: "rtl",
        translit: "bǝ-ḵōḥăḵā zeh",
        strongs: "H3581",
        lens: "structure",
        body: "Look carefully at verse 14's deceptively simple command: 'Go in this strength of yours (kōaḥ, H3581) and save Israel.' Gideon replies in verse 15 as if God meant his family resume—weakest clan, youngest son—missing the quiet demonstrative zeh ('this'). What 'strength' did Gideon possess at that exact moment? Simply the fact that Yahweh Himself had just turned to him ('the LORD turned to him') and personally commissioned him: 'Am I not sending you?' Verse 16 nails it shut: 'Surely I will be with you'—echoing Exodus 3:12 verbatim.",
      },
      {
        heading: "YHWH Šālôm: Verbless Peace Carved in Stone",
        originalScript: "יְהוָה שָׁלוֹם",
        dir: "rtl",
        translit: "YHWH šālôm",
        strongs: "H7965",
        lens: "grammar",
        body: "When Gideon finally realizes the visitor was the Angel of the LORD (v. 22), panic explodes again: 'Alas, Sovereign LORD! I have seen the Angel of the LORD face to face!' Yahweh answers with the tender assurance, 'Peace! Do not be afraid. You are not going to die' (v. 23). In response, Gideon builds the only altar in Scripture carrying this exact verbless nominal sentence: YHWH šālôm (H7965)—'The LORD Is Peace.' Far deeper than a temporary truce between armies, šālôm signifies restored wholeness, safety, well-being, and unthreatened harmony under God's roof.",
      },
      {
        heading: "Keynote Shift: From Midian's Terror to God's Wholeness",
        originalScript: "כְּאִישׁ אֶחָד",
        dir: "rtl",
        translit: "kǝ-ʾîš ʾeḥāḏ",
        strongs: "H259",
        lens: "canonical-echo",
        body: "Verse 16 concludes with the astonishing military idiom 'you will strike down all the Midianites as one man' (kǝ-ʾîš ʾeḥāḏ)—treating an overwhelming desert coalition as effortlessly as a single opponent once God enters the camp. Later in the canon, Isaiah 9:6 names the promised Davidic Child Śar-Šālôm ('Prince of Peace'), and Ephesians 2:14 lifts Gideon's altar straight onto the cross: 'For He Himself is our peace'—replacing human dread before a holy God with lasting welcome.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 3:11–12",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 11,
        endVerse: 12,
        role: "Mirror Call Scene",
        insight:
          "Moses protested 'Who am I?' and heard 'I will be with you'—proving Gideon's winepress dialogue deliberately replays Israel's classic rescue pattern.",
      },
      {
        ref: "Judges 6:22–24",
        bookCode: "JDG",
        chapter: 6,
        startVerse: 22,
        endVerse: 24,
        role: "Altar Dedication",
        insight:
          "Connects Gideon's fear of dying after seeing God directly to the tender reassurance 'Peace! Do not be afraid,' birthing the unique altar name YHWH-Shalom.",
      },
      {
        ref: "Isaiah 9:6",
        bookCode: "ISA",
        chapter: 9,
        startVerse: 6,
        endVerse: 6,
        role: "Prophetic Echo",
        insight:
          "Casts the coming Messianic King as both 'Mighty God' (ʾĒl Gibbôr) and 'Prince of Peace' (Śar-Šālôm)—fusing both divine titles from Judges 6 into one Person.",
      },
      {
        ref: "Ephesians 2:14–16",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 14,
        endVerse: 16,
        role: "Living Altar",
        insight:
          "Paul declares that Christ Himself 'is our peace' (eirēnē), reconciling trembling sinners to God and turning broken walls into living wholeness.",
      },
    ],
    ancientWorldDepth: {
      headline: "Bedrock Winepresses and the Ancient Terror of Seeing God",
      body: "Archaeological surveys across Israel's central hill country (including Manasseh) reveal sunken limestone winepresses carved roughly a meter deep into bedrock—cool, enclosed troughs ideal for treading grapes away from dust, yet useless for winnowing chaff. Hiding underground to salvage a single sack of wheat vividly illustrates how severely camel-riding Midianite raiders had stripped Canaan's harvest. Equally ingrained in ancient Near Eastern religion was the deadly dread of looking directly upon a holy deity (compare Exodus 33:20; Isaiah 6:5)—making God's gentle 'Peace!' in verse 23 feel astonishingly merciful.",
    },
    faithSignificance: {
      headline: "God Does Not Wait for Your Fear to Vanish Before Naming You His Warrior and Giving You Peace",
      gospelConnection:
        "Notice how both halves of Judges 6 converge cleanly on Jesus: He is the greater Mighty Warrior who defeats our overwhelming oppressor decisively, AND He is our true YHWH-Shalom—standing right beside sinners terrified of holy judgment and whispering 'Peace be with you' (John 20:19, 26) through scarred hands.",
      whyItMatters:
        "We routinely disqualify ourselves from God's calling using Gideon's exact resume—weakest background, anxious temperament, limited resources—assuming bravery must arrive before obedience. Judges 6 reverses the order: God speaks His presence first, lets courage catch up slowly, and plants an altar of peace right over the spot where we panicked.",
      livingApplication:
        "Identify one 'winepress' habit where fear has pushed you into hiding lately. Instead of waiting until you feel fearless, read Judges 6:16 and 6:23 aloud, receive Christ as your YHWH-Shalom, and take one small obedient step today.",
    },
    godCharacterRecap: {
      headline: "The Lord Who Is Peace Greets Hiding Hearts With Future Identity and Gentle Protection.",
      attributes: ["Identity-Caller", "YHWH-Shalom", "Gentle With Fear", "Presence-Promise"],
      summary:
        "Rather than shaming Gideon's terror in the winepress, God anchors the weakest son of the weakest clan inside His unstoppable 'I will be with you'—turning a panic site into a monument of peace.",
    },
    quiz: [
      {
        prompt:
          "Why is the location where Gideon threshed wheat (a sunken stone winepress) essential to understanding the Angel's greeting in Judges 6:12?",
        options: [
          "Winepresses offered stronger wind currents than hilltops for blowing away grain chaff",
          "It was a royal garrison reserved exclusively for Israel's decorated commanders",
          "Threshing underground exposed Gideon's raw terror of Midianite raiders, highlighting the grace inside calling him 'mighty warrior'",
          "Israelite law required wheat harvests to be processed strictly inside grape vats",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Jdg 6:11–12",
        explanation:
          "Winepresses had no breeze; hiding inside one shows Gideon was anything but fearless—making 'mighty warrior' a pure gift of God's accompanying presence.",
      },
      {
        prompt:
          "Which earlier biblical call scene does Gideon's protest ('how can I save Israel?') and God's reply ('Surely I will be with you') deliberately mirror?",
        options: [
          "Noah building the ark in Genesis 6",
          "Solomon praying for wisdom at Gibeon in 1 Kings 3",
          "Jonah fleeing toward Tarshish in Jonah 1:3",
          "Moses protesting at the burning bush in Exodus 3:11–12",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Exod 3:11–12",
        explanation:
          "Both Moses and Gideon plead inadequacy, and God answers both objections not by praising their strength, but by pledging His own presence.",
      },
      {
        prompt:
          "What deeper meaning lives inside Hebrew šālôm (H7965) inside Gideon's altar name YHWH-Shalom (6:24)?",
        options: [
          "Restored wholeness, safety, and harmonious well-being flowing from mercy rather than mere absence of noise",
          "A permanent military non-aggression treaty signed between Manasseh and Midian",
          "Total isolation from every neighboring Israelite tribe",
          "A seasonal harvest tax paid annually to the tabernacle",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Isa 9:6; Eph 2:14",
        explanation:
          "Šālôm signifies comprehensive flourishing and reconciled peace—ultimately embodied in Christ, the Prince of Peace who removes our terror before a holy God.",
      },
    ],
    reflectionPrompt:
      "Where are you currently judging yourself strictly by your 'winepress resume' instead of hearing God's gentle 'I am with you—Peace, do not be afraid'?",
  },

  "sch-w7-rut-2-wings": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over three warm Bethlehem verses (Ruth 2:10–12) to trace one single Hebrew noun—kānāp—as it leaps gracefully from God's sheltering wings to Boaz's own cloak.",
    discoveryHook:
      "English readers almost always miss one of the cleverest, warmest callbacks in all of Hebrew storytelling. Standing in his barley field, Boaz blesses a destitute Moabite widow with pious beauty: 'May you receive a rich reward from the LORD, under whose wings (kǝnāp̄āyw) you have taken refuge.' Turn just one page to the midnight threshing floor of Ruth 3:9, and Ruth quietly tosses the exact same Hebrew word right back into Boaz's lap: 'Spread the corner/wing (kǝnāp̄eḵā) of your garment over me.' With one whispered syllable, she gently invites Boaz to become the answer to his own prayer.",
    wordUnpacking: [
      {
        heading: "Kǝnāp̄āyw: Dual-Range Wordplay ('Wings' ↔ 'Garment Corner')",
        originalScript: "כְּנָפָיו",
        dir: "rtl",
        translit: "kǝnāp̄āyw",
        strongs: "H3671",
        lens: "structure",
        body: "Hebrew kānāp (H3671) holds a wonderfully elastic semantic range: it names a bird's outstretched sheltering 'wing' (here in 2:12, evoking Deuteronomy 32:11's eagle mother) AND the woven hem or 'corner' of a person's outer cloak (Numbers 15:38; Ruth 3:9). By keeping the identical noun across chapters 2 and 3, the narrator transforms theology into tender comedy. Boaz prays for Yahweh's wings; Ruth answers by asking Boaz to stretch his own robe-wing over her as her kinsman-redeemer (gōʾēl, H1350).",
      },
      {
        heading: "Ḥāsîṯ: Classic Psalter Vocabulary of Refuge",
        originalScript: "חָסִית",
        dir: "rtl",
        translit: "ḥāsîṯ",
        strongs: "H2620",
        lens: "grammar",
        body: "The Qal perfect ḥāsîṯ ('you have come to take refuge') comes from ḥāsāh (H2620), a signature trust-verb ringing across the Psalter (Psalms 2:12; 17:7; 36:7; 91:4)—almost exclusively directed toward Yahweh Himself. What elevates Boaz's remark is who receives it: a penniless foreigner from Moab, a nation explicitly restricted in Deuteronomy 23:3! Yet Boaz immediately recognizes that Ruth's fierce loyalty to Naomi was genuine covenant faith seeking refuge beneath Israel's God.",
      },
      {
        heading: "Maśkōreṯ Šǝlēmāh: 'A Full / Complete Reward'",
        originalScript: "מַשְׂכֹּרֶת שְׁלֵמָה",
        dir: "rtl",
        translit: "maśkōreṯ šǝlēmāh",
        strongs: "H4909",
        lens: "grammar",
        body: "BSB renders 'rich reward,' literally maśkōreṯ šǝlēmāh (H4909 + H8003)—'full, unshorted wages.' The root šālēm ('whole, complete') shares bloodline with šālôm. Ruth walked away from Moab empty-handed, carrying neither bride-price nor inheritance, leaving even her ancestral homeland behind (echoing Abraham in Genesis 12:1, as Boaz's phrasing in v. 11 quietly signals!). God refuses to let covenant sacrifice go underpaid; He settles Ruth's account with royal fullness.",
      },
      {
        heading: "From Barley Field to Bethlehem's Royal Genealogy",
        originalScript: "גֹּאֵל",
        dir: "rtl",
        translit: "gōʾēl",
        strongs: "H1350",
        lens: "canonical-echo",
        body: "Notice how Boaz's blessing in 2:12 is immediately followed by Ruth's astonished gratitude in 2:13 ('you have spoken to my heart'), setting the stage for Boaz to step into the legal office of gōʾēl (kinsman-redeemer, H1350) in chapters 3–4. When a Moabite refugee enters Bethlehem under Yahweh's wings, God writes her straight into the ten-generation bridge leading to King David (Ruth 4:18–22) and ultimately Jesus the Messiah (Matthew 1:5).",
      },
    ],
    companionScriptures: [
      {
        ref: "Ruth 3:9",
        bookCode: "RUT",
        chapter: 3,
        startVerse: 9,
        endVerse: 9,
        role: "Exact Word Callback",
        insight:
          "Ruth echoes Boaz's exact noun kānāp—asking him to spread the corner of his garment over her and fulfill his own prayer as kinsman-redeemer.",
      },
      {
        ref: "Ezekiel 16:8",
        bookCode: "EZK",
        chapter: 16,
        startVerse: 8,
        endVerse: 8,
        role: "Marriage Gesture",
        insight:
          "God pictures Himself spreading the corner (kānāp) of His robe over Israel to seal a binding covenant vow—confirming the legal tenderness of Ruth's plea.",
      },
      {
        ref: "Psalm 91:4",
        bookCode: "PSA",
        chapter: 91,
        startVerse: 4,
        endVerse: 4,
        role: "Wing-Refuge Echo",
        insight:
          "Pairs the identical Hebrew words ('under His wings' + 'you will find refuge'), showing Boaz speaks fluently in Israel's richest devotional imagery.",
      },
      {
        ref: "Matthew 23:37",
        bookCode: "MAT",
        chapter: 23,
        startVerse: 37,
        endVerse: 37,
        role: "Messiah's Wings",
        insight:
          "Centuries later, Ruth's own Descendant weeps over Jerusalem longing to gather its children 'as a hen gathers her chicks under her wings.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Gleaning Laws and the Garment-Corner Marriage Covenant",
      body: "Torah's welfare system (Leviticus 19:9–10; Deuteronomy 24:19) required landowners to leave fallen barley stalks and uncut field corners specifically for the widow, orphan, and foreign immigrant—protecting human dignity through honest labor rather than humiliating handouts. Yet Ruth takes the law a step further in Bethlehem's quiet village theater: in ancient Near Eastern legal custom, casting the corner of one's mantle over a woman publicly declared household shelter, lineage obligation, and betrothal—turning a harvest blessing into an enduring family name.",
    },
    faithSignificance: {
      headline: "God Frequently Answers Our Prayers About His Shelter With Our Own Two Hands",
      gospelConnection:
        "Ruth 2:12–3:9 sketches one of Scripture's clearest miniature portraits of the gospel: a penniless outsider leaves everything to shelter under Israel's God, and the kinsman-redeemer spreads his costly robe to cover her shame, pay her full price, and graft her into the King's family tree. Christ is our supreme Boaz—wrapping destitute outsiders beneath the protective hem of His righteousness.",
      whyItMatters:
        "It is remarkably easy to pronounce warm, spiritualized blessings over struggling people while keeping our own cloak folded tightly around our shoulders. Ruth's gentle wordplay holds a loving mirror up to every believer: pious prayers invite embodied action.",
      livingApplication:
        "Think of one person you have recently prayed 'Lord, comfort and provide for them' over. Ask quietly whether God is inviting you to become the corner of His sheltering wing this week through a meal, an introduction, a generous check, or steady presence.",
    },
    godCharacterRecap: {
      headline: "Under Yahweh's Outstretched Wings, No Destitute Outsider Walks Away Empty-Handed.",
      attributes: ["Refuge-Wings", "Full-Wage-Payer", "Outsider-Welcomer", "Prayer-Embodying"],
      summary:
        "Boaz notices Ruth's quiet courage before she even knows who owns the field—reflecting the Father who sees every unseen sacrifice and rewards refugees with full covenant belonging.",
    },
    quiz: [
      {
        prompt:
          "How does Ruth 3:9 playfully turn Boaz's own Hebrew wording from Ruth 2:12 back into a challenge?",
        options: [
          "By quoting the exact noun kānāp (H3671), which means both God's sheltering 'wings' (2:12) and the 'corner' of Boaz's robe (3:9)",
          "By reminding Boaz that Moabite barley harvests belonged to Pharaoh",
          "By replacing Yahweh's covenant name with the Moabite deity Chemosh",
          "By demanding gold coins instead of leaving gleaned stalks in the field",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Ruth 3:9",
        explanation:
          "One shared Hebrew noun welds Boaz's theological blessing straight to his human responsibility—calling him to answer his own prayer as kinsman-redeemer.",
      },
      {
        prompt:
          "What legal covenant meaning did spreading the corner of one's cloak over a woman carry in ancient Israel (confirmed by Ezekiel 16:8)?",
        options: [
          "Dismissing a foreign laborer from the harvest crew",
          "Settling an unpaid grain tax with village elders",
          "Declaring formal commitment to marriage protection, belonging, and redemption",
          "Signing a vow of lifelong silence at the city gate",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Ezek 16:8",
        explanation:
          "Spreading a garment corner over someone functioned as a tender, legally recognized symbol of covenant marriage and protective shelter.",
      },
      {
        prompt:
          "Which earlier patriarchal figure does Boaz subtly echo when praising Ruth in verse 11 for leaving 'father and mother and the land of your birth'?",
        options: [
          "Lot fleeing Sodom under angelic warning",
          "Jacob wrestling by the Jabbok river at night",
          "Noah closing the door of the ark before rain",
          "Abraham departing Haran for an unknown land and people under Yahweh's promise",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Gen 12:1",
        explanation:
          "Boaz recognizes Abraham-sized faith inside a Moabite widow—a Gentile outsider abandoning birthplace and old gods to shelter solely beneath Yahweh.",
      },
    ],
    reflectionPrompt:
      "Is there a blessing you have sincerely prayed for someone else lately where Christ may gently be whispering, 'Spread the corner of your own cloak'?",
  },

  "sch-w6-1sa-2-qeren": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Hannah's entire ten-verse Shiloh hymn (1 Samuel 2:1–10) to watch one weeping mother's lifted 'horn' expand outward into Scripture's first explicit royal Messiah promise.",
    discoveryHook:
      "Before Israel ever crowned Saul, anointed David, or quarried one limestone block for Jerusalem's palace, a formerly barren mother standing at Shiloh sang the very first verse in the Bible connecting 'His Anointed' (mǝšîḥô / Messiah) to a King ruling the ends of the earth. Notice the architectural frame sealing her song shut: it opens in verse 1 with her own lifted 'horn' (qeren) and closes in verse 10 with God exalting the 'horn' of His Anointed. Private tear-soaked gratitude never stays small inside God's economy—it swells into cosmic kingdom prophecy.",
    wordUnpacking: [
      {
        heading: "Qeren Inclusio: Personal Dignity Widened to Global Victory",
        originalScript: "קֶרֶן … קֶרֶן מְשִׁיחוֹ",
        dir: "rtl",
        translit: "qeren … qeren mǝšîḥô",
        strongs: "H7161",
        lens: "structure",
        body: "Across the ancient Near East, the horn (qeren, H7161) of a wild bull symbolized untamable vigor, royal authority, and sanctuary rescue (note the four-horned altars unearthed at Beersheba and Arad where fugitives clutched mercy). Hannah frames her whole poem with a deliberate inclusio: verse 1 rejoices, 'my horn is lifted high in the LORD,' while verse 10 proclaims, 'He will exalt the horn of His anointed.' What begins as God erasing one woman's shame opens out across the entire planet.",
      },
      {
        heading: "Mǝšîḥô: Debut of the Global Royal 'Messiah'",
        originalScript: "מְשִׁיחוֹ",
        dir: "rtl",
        translit: "mǝšîḥô",
        strongs: "H4899",
        lens: "canonical-echo",
        body: "Previously in the Pentateuch, māšîaḥ ('anointed,' H4899) described only consecrated priests (Leviticus 4:3, 5). Here in 1 Samuel 2:10—years before Israel has even asked for a king!—Hannah introduces the title mǝšîḥô ('His Anointed/Messiah') in parallel with 'His king,' reigning as Yahweh judges 'the ends of the earth.' That single prophetic phrase sets the thematic keynote echoing across 1–2 Samuel, Psalm 2, Luke 1:69 ('a horn of salvation'), and the entire New Testament.",
      },
      {
        heading: "Môrîḏ Šǝʾôl wayyaʿal: Early Seed of Resurrection Hope",
        originalScript: "מוֹרִיד שְׁאוֹל וַיָּעַל",
        dir: "rtl",
        translit: "môrîḏ šǝʾôl wayyaʿal",
        strongs: "H7585",
        lens: "grammar",
        body: "Right at the chiastic hinge of the hymn (vv. 6–7), Hannah's participles celebrate the God of breathtaking reversals: 'The LORD brings death and gives life; He brings down to Sheol (H7585) and raises up.' Read alongside the barren-womb miracle that sparked the song, bringing life out of deadness is Yahweh's signature reflex—making humble dust-sitters inherit 'a throne of honor' (v. 8) while confident bows snap in half (v. 4).",
      },
      {
        heading: "Ṣûr & Qādôš: Unshakeable Rock of Holy Fairness",
        originalScript: "צוּר … קָדוֹשׁ",
        dir: "rtl",
        translit: "ṣûr … qādôš",
        strongs: "H6697",
        lens: "grammar",
        body: "In verse 2, Hannah pairs uniqueness ('no one is holy [qādôš] like the LORD') with cliff-like permanence ('no Rock [ṣûr, H6697] like our God'), directly echoing Moses' Song in Deuteronomy 32:4. Immediately in verse 3, she warns arrogant rivals that Yahweh is 'a God who knows' and weighs every hidden action accurately. Holiness in Hannah's praise is never cold aloofness—it is trustworthy bedrock protecting the powerless from bullies.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 32:3–4",
        bookCode: "DEU",
        chapter: 32,
        startVerse: 3,
        endVerse: 4,
        role: "Rock Echo",
        insight:
          "Supplies the foundational 'Rock' (ṣûr) metaphor Hannah lifts straight into Shiloh's sanctuary to celebrate God's flawless, dependable justice.",
      },
      {
        ref: "Luke 1:46–53",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 46,
        endVerse: 53,
        role: "Mary's Magnificat",
        insight:
          "Mary intentionally reprises Hannah's great-reversal theology—bringing down the proud, lifting the humble, and filling the hungry—as the true Messiah arrives.",
      },
      {
        ref: "Luke 1:68–69",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 68,
        endVerse: 69,
        role: "Horn of Salvation",
        insight:
          "Zechariah borrows Hannah's exact rare idiom—'raised up a horn of salvation for us in the house of His servant David'—linking Shiloh straight to Bethlehem.",
      },
    ],
    ancientWorldDepth: {
      headline: "Four-Horned Altars and Royal Anointing in Early Israel",
      body: "Excavations at Tel Beersheba, Megiddo, and Arad have uncovered carved limestone four-horned altars standing roughly one to two meters tall, illustrating why Hebrew ears heard qeren ('horn') as immediate sanctuary strength and refuge (compare 1 Kings 1:50). In ancient Canaan, rival deities like Baal were routinely depicted wearing horned bull helmets symbolizing storm fertility and brute violence. Hannah subverts that visual world effortlessly: real power belongs neither to arrogant archers nor storm idols, but to the Holy Rock who vindicates weeping widows and empowers His Anointed.",
    },
    faithSignificance: {
      headline: "God Writes the Story of His Messiah Out of the Songs of Weeping Mothers",
      gospelConnection:
        "Both Hannah's song (1 Samuel 2) and Mary's Magnificat (Luke 1) reveal the unmistakable upside-down heartbeat of the gospel. Before the mighty Son ever rode into Jerusalem, the God who 'brings down to Sheol and raises up' already pledged to exalt the horn of His Anointed—culminating in the resurrection of Christ, who permanently lifted humanity out of the ash heap and seated us beside His throne.",
      whyItMatters:
        "When we feel small, ridiculed, or overlooked like Hannah at Shiloh, temptation whispers that our prayers barely matter beyond the ceiling. 1 Samuel 2 proves that private tears offered in honesty often become the very rehearsal hall where God unveils His largest kingdom promises.",
      livingApplication:
        "Write down one past humiliation or unanswered-prayer season where God eventually steadied your feet. Turn it into a short two-line Hannah hymn today—moving from your personal 'lifted horn' outward to praise for the reigning Messiah.",
    },
    godCharacterRecap: {
      headline: "The Holy Rock Overturns Every Arrogant Scale to Exalt His Humble Anointed.",
      attributes: ["Horn-Exalter", "Sheol-Raiser", "Unshakeable Rock", "Scale-Weigher"],
      summary:
        "From Shiloh's courtyard straight to Bethlehem's cradle, Yahweh delights in snapping proud bows, lifting people out of dust, and crowning His coming King with global victory.",
    },
    quiz: [
      {
        prompt:
          "What literary inclusio (opening and closing bookend) binds Hannah's personal miracle to global royal prophecy in 1 Samuel 2:1–10?",
        options: [
          "Opening and closing with the Hebrew noun qeren ('horn')—first Hannah's dignity (v. 1), then the Messiah's strength (v. 10)",
          "Repeating the exact names of all twelve tribes in both verses 1 and 10",
          "Listing the sacrifices required for the Day of Atonement in both lines",
          "Warning Israel against traveling back across the Jordan River",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "1 Sam 2:1, 10",
        explanation:
          "Hannah's song deliberately expands qeren from personal vindication in v. 1 to the worldwide triumph of God's Anointed King in v. 10.",
      },
      {
        prompt:
          "Why is the appearance of mǝšîḥô ('His Anointed,' H4899) in 1 Samuel 2:10 historically and canonically remarkable?",
        options: [
          "It is borrowed verbatim from an Egyptian coronation papyrus",
          "It marks Scripture's very first use of 'Anointed/Messiah' for a global royal ruler—before Israel even had a king",
          "It restricts the title exclusively to priests serving at Shiloh",
          "It denies that any future king would ever arise from Judah",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Luke 1:69",
        explanation:
          "Long before Saul or David, Hannah anticipates a global anointed King—the very thread Zechariah picks up in Luke 1:69.",
      },
      {
        prompt:
          "Which New Testament figure directly echoes Hannah's great-reversal song ('bringing down the proud, exalting the humble') when praising the arrival of Christ?",
        options: [
          "Nicodemus speaking by night in John 3",
          "Cornelius welcoming Peter in Acts 10",
          "Stephen addressing the Sanhedrin in Acts 7",
          "Mary singing the Magnificat in Luke 1:46–55",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Luke 1:46–55",
        explanation:
          "Mary's Magnificat intentionally mirrors Hannah's hymn, announcing that God's ultimate reversal has arrived in the incarnate Messiah.",
      },
    ],
    reflectionPrompt:
      "When life feels unfairly tilted toward the proud and loud, which single line of Hannah's great-reversal hymn steadies your trust quickest?",
  },

  "sch-1sa-16-lebab": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Bethlehem's anointing scene (1 Samuel 16:6–13) where four crisp Hebrew words permanently recalibrate how God measures human worth.",
    discoveryHook:
      "Watch seasoned prophet Samuel almost repeat Israel's Saul disaster inside Jesse's courtyard. After towering, handsome Saul collapsed from the inside out, Samuel lays eyes on tall oldest brother Eliab and thinks, 'Surely the LORD's anointed stands here!' God gently stops the ceremony mid-step with one unforgettable contrast: mortals stare at what hits the eyeballs (ʿênāyim), while Yahweh gazes straight into the heart (lēḇāḇ). Moments later, fragrant horn oil crowns the overlooked eighth son—so thoroughly dismissed by his own family he was not even invited to dinner.",
    wordUnpacking: [
      {
        heading: "Rāʾāh: One Shared Verb, Two Completely Different Angles",
        originalScript: "יִרְאֶה … יִרְאֶה",
        dir: "rtl",
        translit: "yirʾeh … yirʾeh",
        strongs: "H7200",
        lens: "grammar",
        body: "Verse 7 repeats rāʾāh (H7200, 'see/look') back to back specifically to isolate the gulf between human sight and divine inspection. Notice that earlier in 1 Samuel 16:1 God told Samuel, 'I have chosen (lit. seen, rāʾîṯî) for Myself a king among his sons.' Human seeing stops at posture, résumé, and first impression; God's seeing searches quietly down in Bethlehem's sheep pasture before a single brother lines up for the audition.",
      },
      {
        heading: "Lā-ʿênayim vs. Lal-lēḇāḇ: Eyeballs vs. Command Center",
        originalScript: "לַעֵינַיִם … לַלֵּבָב",
        dir: "rtl",
        translit: "lā-ʿênayim … lal-lēḇāḇ",
        strongs: "H3824",
        lens: "structure",
        body: "English renders lā-ʿênayim softly as 'outward appearance,' hiding the literal anatomical bluntness: 'for the eyes.' Opposite stands lal-lēḇāḇ (H3824). In modern culture, 'heart' usually implies misty sentimentality; in Hebrew psychology, lēḇāḇ is the unified command center of intellect, conscience, memory, values, and decisive will. God is never against physical beauty (notice David himself is described favorably in v. 12!)—He simply refuses to let outer optics outrank inner loyalty and repentance.",
      },
      {
        heading: "Haqqāṭān: The Uninvited 'Smallest / Youngest'",
        originalScript: "הַקָּטָן",
        dir: "rtl",
        translit: "haqqāṭān",
        strongs: "H6996",
        lens: "grammar",
        body: "When seven impressive sons fail the test, bewildered Samuel asks, 'Are these all the sons you have?' Jesse replies almost sheepishly: 'There is still the youngest (haqqāṭān, H6996)—he is tending the sheep.' Both physically smallest and lowest in birth order, David didn't even merit an invitation to the prophet's sacrificial feast. God routinely passes the shining line-up to pull overlooked servants straight out of quiet fields.",
      },
      {
        heading: "Wattiṣlaḥ: The Spirit Rushing Mightily Onto David",
        originalScript: "וַתִּצְלַח רוּחַ יְהוָה",
        dir: "rtl",
        translit: "wattiṣlaḥ rûaḥ YHWH",
        strongs: "H7307",
        lens: "canonical-echo",
        body: "As Samuel pours oil from the horn right amidst David's stunned brothers, verse 13 declares that the Spirit (rûaḥ, H7307) of the Lord 'rushed powerfully' (ṣālaḥ, H6743) upon David from that day onward—a stark contrast with verse 14, where the Spirit departs from Saul. Notice the crucial sequencing: anointing and Spirit empowerment arrive long before David sees a throne, shaping his character across a decade of wilderness exile. Centuries later, the Spirit descends openly on David's greater Son at the Jordan (Matthew 3:16–17) before His wilderness test.",
      },
    ],
    companionScriptures: [
      {
        ref: "1 Samuel 13:14",
        bookCode: "1SA",
        chapter: 13,
        startVerse: 14,
        endVerse: 14,
        role: "Heart Prerequisite",
        insight:
          "Reveals God had already sought a leader 'after His own heart' (kilḇāḇô)—proving David's selection rests on shared purpose and humility rather than sinlessness.",
      },
      {
        ref: "Jeremiah 17:9–10",
        bookCode: "JER",
        chapter: 17,
        startVerse: 9,
        endVerse: 10,
        role: "Heart Searcher",
        insight:
          "Echoes Samuel's lesson centuries later: while human hearts deceive even their owners, Yahweh alone searches the inner mind and weighs hidden motives.",
      },
      {
        ref: "1 Corinthians 1:26–29",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 26,
        endVerse: 29,
        role: "Reversed Optics",
        insight:
          "Paul unfolds the exact logic of Eliab vs. David across the church: God delights in bypassing worldly credentials so no flesh boasts before Him.",
      },
      {
        ref: "Luke 16:15",
        bookCode: "LUK",
        chapter: 16,
        startVerse: 15,
        endVerse: 15,
        role: "Jesus' Echo",
        insight:
          "Jesus echoes 1 Samuel 16:7 straight to status-obsessed Pharisees: 'God knows your hearts, for what is prized among men is detestable in God's sight.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Birth-Order Prestige and Anointing Oil in Iron Age Israel",
      body: "Ancient Near Eastern families tightly guarded primogeniture—the firstborn son (here Eliab) normally inherited double property, clan honor, and political leadership, while the youngest tended vulnerable flocks along rough limestone hills outside town. Anointing with olive oil from an animal horn publicly marked divine election and empowerment (compare 1 Samuel 10:1). Remarkably, Scripture's stories systematically overturn primogeniture—Abel over Cain, Isaac over Ishmael, Jacob over Esau, Joseph, Ephraim, and now David—reminding Israel that the kingdom belongs strictly to grace, never biological ranking.",
    },
    faithSignificance: {
      headline: "Nobody Needs a Stage or PR Firm for God to Notice Quiet Faithfulness",
      gospelConnection:
        "Bethlehem's uninvited shepherd anticipates Bethlehem's greater King. When Jesus arrived centuries later, human optics saw 'no beauty or majesty to attract us' (Isaiah 53:2)—a carpenter's son overlooked by Jerusalem's elites—yet the Father's Spirit rushed onto Him, crowning the true Man after God's own heart.",
      whyItMatters:
        "Social media and résumé culture train us relentlessly to curate what hits the eyeballs (ʿênayim) while starving our secret inner life (lēḇāḇ). 1 Samuel 16:7 gently interrupts both pride and envy: you do not have to out-perform Eliab to be seen, and you cannot fool Yahweh with clever packaging.",
      livingApplication:
        "Notice one area today where you invest far more energy managing outward impressions than nurturing hidden integrity before God. Trade ten minutes of image-polishing for quiet honest prayer examining your lēḇāḇ.",
    },
    godCharacterRecap: {
      headline: "God Walks Straight Past Impressive Optics to Anoint Quiet, Loyal Hearts.",
      attributes: ["Heart-Searcher", "Overlooked-Lifter", "Spirit-Anointer", "Hype-Immune"],
      summary:
        "While even prophets and fathers default to height and birth order, Yahweh quietly checks the sheep pasture first and pours His empowering Spirit onto the servant nobody invited.",
    },
    quiz: [
      {
        prompt:
          "How does Hebrew lēḇāḇ (H3824, 'heart') in 1 Samuel 16:7 differ from the typical modern English sense of 'heart'?",
        options: [
          "It refers strictly to fleeting romantic feelings and aesthetic taste",
          "It denotes physical courage shown exclusively on the battlefield",
          "It describes the integrated inner command center of mind, intellect, values, and decisive will",
          "It serves purely as a synonym for physical stamina and height",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "1 Sam 16:7",
        explanation:
          "In biblical Hebrew, lēḇāḇ encompasses thought, motive, allegiance, and choice—explaining why God examines the heart beneath outward polish.",
      },
      {
        prompt:
          "What detail in Jesse's household dramatically illustrates how thoroughly human eyes underestimated God's choice?",
        options: [
          "Jesse had not even bothered inviting David in from the sheep pasture for the sacrificial feast",
          "Eliab refused to stand beside Samuel during the anointing",
          "Samuel ran out of olive oil before reaching the youngest brother",
          "David arrived dressed in royal Saul's borrowed bronze armor",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "1 Sam 16:11",
        explanation:
          "David was so invisible to his own family's expectations that Samuel had to halt dinner and send someone out to fetch him.",
      },
      {
        prompt:
          "Which key theological rhythm connects David's anointing (1 Sam 16:13) to Jesus' baptism in Matthew 3:16–17?",
        options: [
          "Both bypassed public ministry completely to reign immediately in marble palaces",
          "Both received the empowering descent of God's Spirit long before entering public royal vindication, passing through testing first",
          "Both rejected the written Scriptures of Moses upon receiving the Spirit",
          "Both inherited Israel's throne automatically by primogeniture as oldest sons",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Matt 3:16–17",
        explanation:
          "God anoints His chosen shepherd-king with the Spirit prior to suffering and wilderness testing, establishing the pattern fulfilled perfectly in Christ.",
      },
    ],
    reflectionPrompt:
      "What hidden habit of your heart—unseen by family, coworkers, or social feeds—do you want the Spirit to shape while you serve in today's 'quiet pasture'?",
  },

  "sch-w7-2sa-7-bayith": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the Davidic Covenant centerpiece (2 Samuel 7:8–16) to watch one brilliant Hebrew pun—bayiṯ ('house')—pivot from cedar architecture to an eternal royal throne.",
    discoveryHook:
      "Second Samuel 7 holds arguably the greatest wordplay in Old Testament history. Across this single chapter, the ordinary Hebrew noun bayiṯ ('house') rings out fifteen times—and swings cleanly on its hinge between David's offer and God's reply. Looking out from his cedar palace, grateful David volunteers to build God a permanent bayiṯ (temple). Yahweh tenderly flips the blueprint upside down: 'You won't build Me a house—I will build YOU a bayiṯ (an eternal royal dynasty)!' Nearly nine centuries after the promises left Nathan's mouth, an Aramaic victor even carved that very phrase into Galilean stone: bytdwd, 'House of David.'",
    wordUnpacking: [
      {
        heading: "Bayiṯ × 15: The Ultimate Architectural-to-Dynastic Pivot",
        originalScript: "בַּיִת",
        dir: "rtl",
        translit: "bayiṯ",
        strongs: "H1004",
        lens: "structure",
        body: "Hebrew bayiṯ (H1004) seamlessly spans physical dwelling ('palace/temple') and living lineage ('household/dynasty'). In verses 2–7, David plans a cedar temple-house while God points out He never once complained about traveling inside a humble tent. Right at verse 11, Yahweh turns the same noun right back toward David: 'The LORD declares to you that the LORD Himself will establish a house (bayiṯ) for you.' Every attempt to put the Creator in our debt collapses happily under God's unstoppable initiative.",
      },
      {
        heading: "ʿAḏ-ʿôlām × 3: Grammar That Outgrows Solomon",
        originalScript: "עַד־עוֹלָם",
        dir: "rtl",
        translit: "ʿaḏ-ʿôlām",
        strongs: "H5769",
        lens: "grammar",
        body: "Notice how verse 13 applies partially to Solomon—'He will build a house for My Name'—yet immediately bursts past Solomon's forty-year reign with the triple eternal stamp ʿaḏ-ʿôlām (H5769, 'forever') across verses 13, 16a, and 16b. Babylon later burned Solomon's Temple and ended Jerusalem's visible monarchy in 586 BC, leaving faithful Jews wrestling with how God's promise could still stand. Those three 'forevers' act like spring-loaded hinges propelling hope straight forward toward a deathless Davidic King.",
      },
      {
        heading: "Neʾĕman: God Stamping 'Amen' on David's Throne",
        originalScript: "וְנֶאְמַן בֵּיתְךָ",
        dir: "rtl",
        translit: "wǝ-neʾĕman bêṯǝḵā",
        strongs: "H539",
        lens: "grammar",
        body: "Verse 16 declares, 'Your house and kingdom will endure (neʾĕman) forever before Me.' The Niphal verb neʾĕman grows straight out of the famous root ʾāman (H539)—'to be firm, reliable, faithful, Amen!' Paired with verse 15's unbreakable oath that God's steadfast love (ḥesed, H2617) will never be revoked even when David's heirs stumble (receiving fatherly discipline rather than Saul-style rejection, v. 14), the dynasty rests squarely on Yahweh's faithfulness rather than flawless royal politics.",
      },
      {
        heading: "Father and Son: From Royal Adoption to Eternal Incarnation",
        originalScript: "אֲנִי אֶהְיֶה־לּוֹ לְאָב",
        dir: "rtl",
        translit: "ʾănî ʾehyeh-lô lǝ-ʾāḇ",
        strongs: "H1",
        lens: "canonical-echo",
        body: "Verse 14 crowns the dynasty with breathtaking intimacy: 'I will be his Father, and he will be My son.' Historically, ancient kings wore royal-sonship language to describe covenant adoption and accountability. Canonically, the promise stretches far higher: when Gabriel greets Mary in Luke 1:32–33 ('His kingdom will never end') and Hebrews 1:5 quotes 'I will be His Father, and He will be My Son,' the New Testament unveils the true Son who fulfills both royal justice and eternal temple presence in His own body (John 2:19–21).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 89:3–4",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 3,
        endVerse: 4,
        role: "Poetic Covenant",
        insight:
          "Summarizes 2 Samuel 7 as a sworn oath establishing David's offspring and throne 'through all generations'—later wrestled with honestly after exile.",
      },
      {
        ref: "Isaiah 9:7",
        bookCode: "ISA",
        chapter: 9,
        startVerse: 7,
        endVerse: 7,
        role: "Prophetic Expansion",
        insight:
          "Watches the Davidic throne expand endlessly with justice and peace 'from that time on and forevermore' through the promised royal Child.",
      },
      {
        ref: "Luke 1:31–33",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 31,
        endVerse: 33,
        role: "Annunciation Fulfillment",
        insight:
          "Gabriel lifts 2 Samuel 7's exact architecture straight onto Jesus: throne of His father David, house of Jacob forever, and a kingdom with zero end.",
      },
      {
        ref: "Hebrews 1:5",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 5,
        endVerse: 5,
        role: "Higher Sonship",
        insight:
          "Applies 'I will be His Father, and He will be My Son' directly to the exalted Christ, proving His royal dignity surpasses every angel.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Tel Dan Stele (bytdwd) and Ancient Royal Dynastic Oaths",
      body: "In 1993, archaeologists excavating Tel Dan in northern Galilee stunned the scholarly world by uncovering fragments of a ninth-century BC Aramaic victory stele (~840 BC, likely erected by King Hazael of Aram-Damascus). Carved cleanly into basalt stands the unmistakable phrase bytdwd—'House (bayiṯ) of David'—providing the earliest undisputed extra-biblical reference to David's royal dynasty only about 150 years after his reign. Notice also the stark contrast with neighboring Mesopotamia, where kings boasted about building temples to put gods in their debt; Yahweh refuses to be housed by human hands until He first builds David an eternal home.",
    },
    faithSignificance: {
      headline: "You Can Never Out-Give God: Bring Him a Cedar Blueprint and He Builds You an Eternal Home",
      gospelConnection:
        "Second Samuel 7 forms the load-bearing spine linking Abraham's seed (Genesis 12) directly to Jesus' cradle (Matthew 1:1; Luke 1:32). David tried to build a stone dwelling for God; God answered by raising David's greater Son—Jesus Christ—who both builds the living Temple of redeemed believers (1 Peter 2:5) and sits upon David's throne forever.",
      whyItMatters:
        "Religious anxiety constantly whispers that our projects, donations, or achievements must somehow keep God happy and housed. David's covenant reversal silences that exhaustion forever: salvation and belonging always flow from God's building, never ours.",
      livingApplication:
        "Notice one exhausting project where you have subtly felt pressure to 'do something impressive for God' to earn His smile. Pause today like David in 2 Samuel 7:18, sit quietly before Him, and thank Him for the eternal house He is faithfully building by grace.",
    },
    godCharacterRecap: {
      headline: "Before We Ever Build One Wall for God, He Swears an Eternal 'Amen' Over Our Home.",
      attributes: ["Grace-Reverser", "Dynasty-Builder", "Father to the Son", "Forever-Throne"],
      summary:
        "Spinning fifteen repetitions of bayiṯ into history's brightest reversal, Yahweh refuses to be contained in cedar boxes and pledges an unbreakable ḥesed-anchored kingdom culminating in Jesus.",
    },
    quiz: [
      {
        prompt:
          "How does the repeated Hebrew noun bayiṯ (H1004) execute a theological reversal in 2 Samuel 7?",
        options: [
          "David intends to sell his cedar palace in order to purchase land beside the Jordan",
          "David offers to build God a stone temple-house, and God responds by promising to build David an eternal royal dynasty-house",
          "Nathan forbids Israel from ever worshipping inside any fixed city after Shiloh",
          "Solomon builds a movable tent replacing Moses' original wilderness Tabernacle",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "2 Sam 7:5, 11",
        explanation:
          "Because bayiṯ means both 'physical building' and 'dynasty/lineage,' God cleanly turns human initiative upside down: grace always initiates first.",
      },
      {
        prompt:
          "What significant archaeological inscription discovered at Tel Dan in 1993 independently echoes the Hebrew idiom of 2 Samuel 7?",
        options: [
          "The Cyrus Cylinder mentioning Jerusalem's rebuilt altar",
          "The Rosetta Stone comparing Egyptian and Greek decrees",
          "The ~840 BC Aramaic Tel Dan Stele bearing the phrase bytdwd ('House of David')",
          "The Gezer Calendar listing Canaanite agricultural months",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "2 Sam 7:11, 16",
        explanation:
          "The Tel Dan Stele confirms that rival kingdoms openly referred to Judah's royal line as the 'House of David' barely a century and a half after David's lifetime.",
      },
      {
        prompt:
          "Why does repeating ʿaḏ-ʿôlām ('forever') three times across 2 Samuel 7:13–16 push the covenant promise decisively beyond Solomon?",
        options: [
          "Solomon's mortal reign ended and Judah's visible monarchy eventually fell, requiring a deathless Davidic King as Luke 1:32–33 proclaims",
          "Ancient Hebrew possessed no number word larger than forty years",
          "Solomon never actually began constructing Jerusalem's Temple",
          "The phrase applied solely to David's private cedar residence on Mount Zion",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Luke 1:32–33",
        explanation:
          "The triple 'forever'—sealed by neʾĕman ('made firm/Amen')—demands an everlasting reign fulfilled finally in Jesus Christ.",
      },
    ],
    reflectionPrompt:
      "Read David's stunned response in 2 Samuel 7:18 ('Who am I, O Lord GOD?'): where do you need to trade frantic building-for-God into grateful receiving from Him today?",
  },

  "sch-psa-1-hagah": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger at the gatehouse of all 150 Psalms (Psalm 1:1–6) where six tightly crafted verses teach us how to chew Scripture aloud until dry duty turns into irrigation-fed delight.",
    discoveryHook:
      "Psalm 1 is not just song number one—it is the reading manual bolted straight onto the front door of the Psalter. Before handing us a single lament, royal coronation, or shout of praise, this anonymous wisdom gatekeeper shows us HOW to absorb the next 149 songs. Its very first syllable explodes with plural joy ('Oh, the multiplied happinesses!'), and its defining discipline verb—hāgāh—never meant silent speed-skimming. It describes contented low-voice murmuring, the exact onomatopoeic sound Hebrew uses for a lion humming happily over its meal.",
    wordUnpacking: [
      {
        heading: "ʾAšrê: Multiplied Happinesses, Never Fleeting Luck",
        originalScript: "אַשְׁרֵי",
        dir: "rtl",
        translit: "ʾašrê",
        strongs: "H835",
        lens: "grammar",
        body: "Always frozen in the Hebrew plural construct, ʾašrê (H835) literally exclaims, 'Oh, the deep, layered happinesses of the one…!' Compare it with Greek makarios in Jesus' Beatitudes (Matthew 5:3–11): it announces an objective, enviable state of flourishing anchored in alignment with God's reality—even in seasons when surface circumstances feel dry. Together with Psalm 2:12's closing ʾašrê, this single exclamation welds Psalms 1 and 2 into one twin doorway over the whole Psalter.",
      },
      {
        heading: "Hāgāh: Murmuring Torah Day and Night",
        originalScript: "יֶהְגֶּה",
        dir: "rtl",
        translit: "yehgeh",
        strongs: "H1897",
        lens: "structure",
        body: "The Qal imperfect yehgeh (from hāgāh, H1897) describes continual, habitual vocal recitation—speaking words softly aloud so ears, lungs, and memory absorb their cadence. In Isaiah 31:4, hāgāh depicts a lion growling steadily over its prey, utterly unbothered by shouting shepherds; in Joshua 1:8, it anchors Israel's first conqueror before entering Canaan. Notice what fuels that daily habit in verse 2: never sheer guilt, but ḥēpeṣ ('delight/desire') in Yahweh's tôrāh (H8451, 'loving instruction/direction').",
      },
      {
        heading: "Walk → Stand → Sit: The Three-Step Drift",
        originalScript: "הָלַךְ · עָמַד · יָשַׁב",
        dir: "rtl",
        translit: "hālaḵ · ʿāmaḏ · yāšaḇ",
        strongs: "H1980",
        lens: "structure",
        body: "Verse 1 traces moral compromise through three decelerating body postures paired with three hardening labels: walking in the counsel of the wicked (rǝšāʿîm), standing on the path of sinners (ḥaṭṭāʾîm), and finally sitting down in the seat of mockers (lēṣîm). Notice the realism of that sequence: nobody wakes up choosing a cynic's armchair. Compromise slows gradually from passing curiosity into settled posture.",
      },
      {
        heading: "Šāṯûl: Intentionally Transplanted Beside Living Canals",
        originalScript: "שָׁתוּל עַל־פַּלְגֵי מָיִם",
        dir: "rtl",
        translit: "šāṯûl ʿal-palgê māyim",
        strongs: "H8362",
        lens: "canonical-echo",
        body: "Hebrew distinguishes wild scrub sprouting accidentally from a tree deliberately transplanted into irrigated soil: the passive participle šāṯûl (H8362) pictures a Master Gardener lifting fragile roots and setting them right beside palgê-mayim—engineered water channels fed constantly even during summer drought. Opposite stands feather-light chaff (mōṣ, v. 4) swept off hilltop threshing floors by one evening gust. Jeremiah 17:7–8 replays this exact image, and Revelation 22:2 unveils its final bloom beside the river flowing from God's throne.",
      },
    ],
    companionScriptures: [
      {
        ref: "Joshua 1:8",
        bookCode: "JOS",
        chapter: 1,
        startVerse: 8,
        endVerse: 8,
        role: "Prophets-Writings Bridge",
        insight:
          "Uses the identical command-verb hāgāh ('meditate day and night') paired with fruitful endurance—binding the Former Prophets directly to the Psalter's portal.",
      },
      {
        ref: "Jeremiah 17:7–8",
        bookCode: "JER",
        chapter: 17,
        startVerse: 7,
        endVerse: 8,
        role: "Expanded Tree Portrait",
        insight:
          "Expands Psalm 1's irrigated tree image to trust in Yahweh directly—unchanged green leaves and uninterrupted fruit even through relentless drought years.",
      },
      {
        ref: "Psalm 2:12",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 12,
        endVerse: 12,
        role: "Inclusio Partner",
        insight:
          "Closes the twin opening gate with the exact same exclamation ʾašrê ('Blessed!'), uniting Torah delight (Ps 1) with taking refuge in the Son (Ps 2).",
      },
      {
        ref: "John 15:4–5",
        bookCode: "JHN",
        chapter: 15,
        startVerse: 4,
        endVerse: 5,
        role: "Living Stream Fulfillment",
        insight:
          "Jesus identifies Himself as the life-giving Vine whose abiding branches bear steady seasonal fruit—revealing the personal source behind Psalm 1's irrigated waters.",
      },
    ],
    ancientWorldDepth: {
      headline: "Irrigated Oasis Canals and Two-Way Wisdom Literature",
      body: "In semi-arid Judah, summer heat bakes wildflowers brown between April and October—only trees deliberately planted beside artificial irrigation channels (palgê-mayim) or perennial springs keep glossy green leaves and heavy fruit year after year. Ancient Near Eastern wisdom collections (like Egypt's Instruction of Amenemope) likewise contrasted two paths—the wise silent one versus the hot-headed fool. Psalm 1 baptizes that genre decisively: wisdom is never clever court survival, but delighting in Yahweh's covenant instruction and being 'known' (yāḏaʿ, v. 6—intimately guarded) by Him.",
    },
    faithSignificance: {
      headline: "Only One Truly Blessed Man Walked Psalm 1 Without Ever Taking the Cynic's Seat",
      gospelConnection:
        "Honest readers feel both beauty and sting in Psalm 1: every one of us has lingered in counsel we shouldn't have trusted or sat briefly with mockers. That is why the gospel lights up Psalm 1: Jesus Christ is the singular Blessed Man who delighted wholly in the Father's Law without one wasted step—and by uniting us to Himself through faith, He transplants barren chaff into His own eternal water channels (John 15:5).",
      whyItMatters:
        "Modern devotional life treats Scripture as information to highlight, consume, and close before breakfast. Psalm 1 gently rescues Bible reading from shallow speed: God's Word changes our emotional gravity only when savored slowly enough to shape what we delight in.",
      livingApplication:
        "Choose one single verse from today's reading and practice true hāgāh: whisper it softly aloud during a morning walk, a commute, or dishwashing until its rhythm settles inside your memory instead of rushing to check off three chapters.",
    },
    godCharacterRecap: {
      headline: "The Master Gardener Transplants Hungry Souls Straight Beside Ever-Flowing Streams.",
      attributes: ["Blessing-Giver", "Living-Stream", "Way-Knower", "Just-Separator"],
      summary:
        "Opening the Psalter with overflowing ʾašrê joy, God invites weary readers out of aimless chaff-drift and plants them deeply in the unshakeable delight of His spoken instruction.",
    },
    quiz: [
      {
        prompt:
          "How does the passive participle šāṯûl (H8362, 'planted') in Psalm 1:3 enrich the picture of the righteous life?",
        options: [
          "It portrays a wild desert shrub surviving accidentally with zero external help",
          "It pictures a tree intentionally transplanted beside irrigated water channels to stay fruitful through drought",
          "It describes dry cut timber reserved for building Jerusalem's gates",
          "It refers specifically to wheat husks tossed upward on breezy hilltops",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Psa 1:3; Jer 17:8",
        explanation:
          "Šāṯûl stresses deliberate transplantation and sustained nourishment beside irrigation canals—flourishing is rooted in God's care, never self-generated grit.",
      },
      {
        prompt:
          "What literary progression shapes the warning inside Psalm 1:1 ('walks… stands… sits')?",
        options: [
          "Rapid movement away from sin toward deeper prayer",
          "Three equal synonyms with zero shift in intensity or posture",
          "A subtle slowing from casual exposure into settled cynicism inside the seat of mockers",
          "A literal pilgrimage itinerary from Shiloh down to Jericho",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Psa 1:1",
        explanation:
          "Both the verbs (walk → stand → sit) and the companions (wicked → sinners → mockers) intensify steadily, illustrating how small compromises harden into settled posture.",
      },
      {
        prompt:
          "How do Psalm 1:1 and Psalm 2:12 work together as a deliberate editorial frame for the entire Book of Psalms?",
        options: [
          "Both use the identical exclamation ʾašrê ('Blessed!'), uniting Torah delight with taking refuge in God's Son",
          "Both strictly forbid non-Israelites from reading David's royal songs",
          "Psalm 2 cancels the wisdom portrait offered in Psalm 1",
          "Both were composed as mourning dirges after Babylon burned the Temple",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Psa 2:12",
        explanation:
          "The twin ʾašrê bookend frames the whole Psalter as one invitation: love God's Word and shelter in His anointed King.",
      },
    ],
    reflectionPrompt:
      "Which single phrase from Scripture could you softly hāgāh today—letting it move from quick glance into living roots beside quiet water?",
  },

  "sch-psa-2-nashaq": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom into the royal climax of Psalm 2 (vv. 7–12), examining an astonishing mid-poem switch from Hebrew to Aramaic and weighing MT against LXX in verse 12.",
    discoveryHook:
      "Halfway through Psalm 2, Yahweh silences raging emperors with a heavenly decree naming His Davidic King using standard Hebrew: 'You are My Son (bēn)' (v. 7). Turn five lines downward to verse 12, where the poet speaks straight to foreign Gentile rulers—and suddenly switches languages into international Aramaic: 'Kiss the Son (bar)!' Why pivot mid-sentence? Because Aramaic was the diplomatic tongue of empires, and kissing a king's hand traded treason for honored mercy right before judgment fell.",
    wordUnpacking: [
      {
        heading: "Bēn (v. 7) → Bar (v. 12): Diplomatic Hebrew-to-Aramaic Code-Switch",
        originalScript: "בְּנִי … בַר",
        dir: "rtl",
        translit: "bǝnî … bar",
        strongs: "H1248",
        lens: "grammar",
        body: "Verse 7 uses classic Hebrew bēn (H1121) inside God's intimate royal coronation formula ('Today I have begotten You,' echoing 2 Samuel 7:14's Father-son covenant). Five verses later, addressing 'kings of the earth' (v. 10), David shifts neatly to Aramaic bar (H1248, compare Proverbs 31:2 and Daniel 7:13). That bilingual pivot accomplishes two brilliant strokes at once: it speaks straight across borders in the nations' lingua franca AND avoids an awkward consonant stutter between Hebrew bēn and the very next word pen ('lest').",
      },
      {
        heading: "Naššǝqû-ḇar: Vassal Homage vs. LXX 'Grasp Discipline'",
        originalScript: "נַשְּׁקוּ־בַר",
        dir: "rtl",
        translit: "naššǝqû-ḇar",
        strongs: "H5401",
        lens: "structure",
        body: "Intellectual honesty welcomes ancient witnesses to the table. Masoretic Hebrew reads naššǝqû-ḇar ('kiss the Son,' Piel imperative of nāšaq, H5401—ancient vassal homage trading rebellion for friendship). Meanwhile, the Greek Septuagint reads draxasthe paideias ('take hold of instruction/discipline'), and Jerome's Vulgate echoes LXX while his own scholarly commentary explicitly translates bar as 'son.' MT's reading preserves the sharpest internal link straight back to verse 7's coronation decree ('You are My Son').",
      },
      {
        heading: "Ḥôsê ḇô: Offering Divine Refuge to the Son",
        originalScript: "חֹסֵי בוֹ",
        dir: "rtl",
        translit: "ḥôsê ḇô",
        strongs: "H2620",
        lens: "canonical-echo",
        body: "The final line delivers a quiet Christological thunderclap: 'Blessed (ʾašrê, H835) are all who take refuge (ḥāsāh, H2620) in Him.' Throughout the entire Psalter, the trust-verb ḥāsāh ('flee for shelter/refuge') is offered exclusively to Yahweh Himself—never to mortal princes! Ending Psalm 2 by inviting rival empires to shelter inside the anointed Son fuses Davidic kingship and divine sovereignty long before Bethlehem.",
      },
      {
        heading: "ʾAšrê Portal: Welding Torah and Messiah Into One Gate",
        originalScript: "אַשְׁרֵי",
        dir: "rtl",
        translit: "ʾašrê",
        strongs: "H835",
        lens: "structure",
        body: "Read Psalm 1:1 and Psalm 2:12 back to back and the seam disappears: Psalm 1 opens with ʾašrê ('Blessed is the one who delights in the Law'), and Psalm 2 closes with ʾašrê ('Blessed are all who take refuge in Him'). Notice early Christian communities actually counted them as one combined introduction (some Acts 13:33 manuscripts even cite 'the first psalm'!). You cannot faithfully embrace God's Law without bowing joyfully before His Son.",
      },
    ],
    companionScriptures: [
      {
        ref: "2 Samuel 7:14",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 14,
        endVerse: 14,
        role: "Coronation Charter",
        insight:
          "Supplies the legal root behind 'You are My Son' in Psalm 2:7—the Davidic covenant adopting the king as Yahweh's chosen royal heir.",
      },
      {
        ref: "Acts 4:25–27",
        bookCode: "ACT",
        chapter: 4,
        startVerse: 25,
        endVerse: 27,
        role: "Apostolic Reading",
        insight:
          "The persecuted early church prays Psalm 2 verbatim—identifying Herod, Pilate, Gentiles, and leaders raging futilely against God's anointed Servant Jesus.",
      },
      {
        ref: "Acts 13:32–33",
        bookCode: "ACT",
        chapter: 13,
        startVerse: 32,
        endVerse: 33,
        role: "Resurrection Coronation",
        insight:
          "Paul quotes 'You are My Son; today I have begotten You' straight onto Jesus' resurrection—the cosmic enthronement proving every rival threat futile.",
      },
      {
        ref: "Revelation 19:15–16",
        bookCode: "REV",
        chapter: 19,
        startVerse: 15,
        endVerse: 16,
        role: "Iron Scepter Echo",
        insight:
          "Reprises Psalm 2:9's iron scepter in the hands of the reigning King of kings, proving the royal decree never lost its teeth or its global scope.",
      },
    ],
    ancientWorldDepth: {
      headline: "Vassal Coronation Revolts and the Royal Kiss of Peace",
      body: "Whenever an ancient Near Eastern emperor died, subject vassal kings instinctively tested the new heir by withholding tribute and plotting rebellion—the exact political backdrop echoing in Psalm 2:1–3 ('Let us break their chains'). A loyal vassal sealed renewed allegiance by kneeling to kiss the sovereign's hand, cheek, or hem (compare 1 Samuel 10:1 and Hosea 13:2's idol-kissing parody). Notice the breathtaking grace inside Psalm 2:10–12: before swinging the iron scepter, heaven dispatches an ambassador urging rebels to trade suicidal defiance for friendship and refuge.",
    },
    faithSignificance: {
      headline: "The Same King Who Shatters Rebellion Swings Wide the Door of Refuge",
      gospelConnection:
        "Psalm 2 refuses to shrink Jesus into either a harmless mascot or a cold tyrant. The risen Son truly possesses every nation as His inheritance (v. 8; Matthew 28:18), and His wrath against stubborn evil is terrifyingly real—yet the very last sentence promises overflowing blessedness to any former rebel who kneels, kisses the Son in glad surrender, and steps inside His shelter.",
      whyItMatters:
        "Watching global empires rage, posture, and plot on evening headlines easily breeds panic or cynicism. Psalm 2:4 gives believers calm perspective: heaven is never holding an emergency crisis meeting. Christ is already enthroned, and every hour of patience is an open diplomatic summons for nations to come home.",
      livingApplication:
        "Name one stubborn corner of your pride—an opinion, grudge, or habit—where you still whisper 'let us throw off His chains.' Turn it into glad surrender today: kiss the Son by stepping beneath His rule as refuge rather than rival.",
    },
    godCharacterRecap: {
      headline: "Before His Wrath Ever Kindles, the Enthroned Father Offers Peace Inside His Son.",
      attributes: ["Unshaken Sovereign", "Mercy Before Wrath", "Global King", "Divine Refuge"],
      summary:
        "Switching deftly into the nations' own Aramaic tongue, Psalm 2 invites every proud empire and anxious heart to trade futile defiance for the unshakeable refuge of the Messianic Son.",
    },
    quiz: [
      {
        prompt:
          "How does the Masoretic Hebrew reading of Psalm 2:12 compare honestly with the ancient Greek Septuagint (LXX)?",
        options: [
          "Both MT and LXX read identically word for word as 'flee toward Babylon'",
          "MT reads 'kiss the Son' (naššǝqû-ḇar, using Aramaic bar), while LXX reads 'take hold of discipline' (draxasthe paideias)",
          "LXX reads 'kiss the Son' while MT omits verse 12 completely",
          "MT quotes classical Latin poetry while LXX follows Aramaic",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Psa 2:7, 12",
        explanation:
          "Weighing MT and LXX transparently confirms why scholars favor MT's bar ('son'): it links seamlessly back to v. 7's 'You are My Son' while explaining the international code-switch.",
      },
      {
        prompt:
          "Why is Psalm 2:12's closing blessing—'take refuge in Him'—such striking royal Christology inside the Psalter?",
        options: [
          "It warns Israel never to trust Davidic kings for protection",
          "It limits God's global inheritance strictly to Judah's desert borders",
          "It borrows Aramaic terms exclusively to honor Persian tax collectors",
          "Throughout the Psalms, the verb ḥāsāh ('take refuge') is directed almost exclusively to Yahweh Himself, now extended to the Son",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Psa 2:12; 91:4",
        explanation:
          "Sharing Yahweh's own refuge language directly with the enthroned Son plants a bold seed later unpacked plainly in the New Testament.",
      },
      {
        prompt:
          "How did the apostolic church in Acts 13:33 apply Yahweh's royal decree from Psalm 2:7 ('today I have begotten You')?",
        options: [
          "To Jesus' triumphal resurrection and enthronement as the true Davidic King",
          "To King Herod expanding Jerusalem's outer limestone walls",
          "To Paul's birth in the Roman province of Cilicia",
          "To Joshua's crossing of the dry Jordan riverbed",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Acts 13:33",
        explanation:
          "Paul connects Psalm 2:7 straight to the empty tomb, declaring that God publicly vindicated and enthroned His Son over every earthly power.",
      },
    ],
    reflectionPrompt:
      "In which area of your life do you feel the tension between resisting Jesus' rule and joyfully stepping inside Him as your safe refuge?",
  },

  "sch-psa-8-elohim": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside three star-drenched verses (Psalm 8:4–6) to watch one crucial Hebrew noun—ʾĕlōhîm—bridge Masoretic text, Greek Septuagint, and Hebrews 2:7.",
    discoveryHook:
      "Here is a masterclass in why reading the Hebrew Bible beside the Greek Septuagint and the New Testament rewards every honest student. Standing beneath blazing Judean stars, David marvels at frail human dust placed 'a little lower than ʾĕlōhîm'—a Hebrew word normally meaning 'God' or 'heavenly council beings.' Two centuries before Jesus, cautious Greek translators rendered it angelous ('angels'), and Hebrews 2:7 quoted that exact Greek phrasing to trace the breathtaking descent—and ultimate coronation—of the incarnate Son.",
    wordUnpacking: [
      {
        heading: "Mē-ʾĕlōhîm: MT 'God/Heavenly Beings' vs. LXX 'Angels'",
        originalScript: "מֵאֱלֹהִים",
        dir: "rtl",
        translit: "mē-ʾĕlōhîm",
        strongs: "H430",
        lens: "grammar",
        body: "Read Psalm 8:5 side by side across witnesses without dodging a single detail. Masoretic Hebrew reads wattǝḥassǝrēhû mǝʿaṭ mē-ʾĕlōhîm ('you made him a little lower than God / divine beings,' H430—compare Psalm 82:1; 97:7 for ʾĕlōhîm referring to heavenly council members). The Greek Septuagint (~200 BC) softened the daring language to par' angelous ('than angels'), which BSB follows in English and Hebrews 2:7 quotes verbatim. Neither witness contradicts Genesis 1:26: both celebrate humanity's staggering proximity to heaven's throne.",
      },
      {
        heading: "ʾĔnôš & Ben-ʾāḏām: Frail Mortal Meets Red Soil",
        originalScript: "אֱנוֹשׁ … בֶּן־אָדָם",
        dir: "rtl",
        translit: "ʾĕnôš … ben-ʾāḏām",
        strongs: "H582",
        lens: "structure",
        body: "Look at the humility stacked intentionally inside verse 4 before verse 5 drops its crown: David chooses ʾĕnôš (H582, emphasizing fragile, dying mortality) parallel with ben-ʾāḏām (H1121 + H120, 'child of soil/dust,' echoing Genesis 2:7). Paired with the verb pāqaḏ (H6485, 'visit with hands-on care and oversight,' never a distant glance), verse 4 turns cosmic insignificance upside down: galaxies are the casual finger-work of God (v. 3), yet He personally stoops down to visit dust.",
      },
      {
        heading: "Tǝʿaṭṭǝrēhû Kāḇôḏ: Wearing God's Own Royal Robe",
        originalScript: "כָּבוֹד וְהָדָר תְּעַטְּרֵהוּ",
        dir: "rtl",
        translit: "kāḇôḏ wǝ-hāḏār tǝʿaṭṭǝrēhû",
        strongs: "H3519",
        lens: "grammar",
        body: "The Piel verb tǝʿaṭṭǝrēhû (from ʿāṭar, H5849, 'crown/encircle') wraps fragile mortals in kāḇôḏ (H3519, 'glory/weighty splendor') and hāḏār (H1926, 'royal majesty'). Check Psalm 21:5 and Psalm 104:1—those are the exact paired coronation nouns Scripture reserves for kings and for Yahweh Himself! Notice how Genesis 1:26–28 ('image… dominion') returns here transformed into sung worship: humans are appointed royal image-stewards over sheep, oxen, birds, and seas.",
      },
      {
        heading: "Brachy ti: How Hebrews 2 Explores 'a Little' vs. 'a Little While'",
        originalScript: "βραχύ τι",
        dir: "ltr",
        translit: "brachy ti",
        strongs: "G1024",
        lens: "canonical-echo",
        body: "Because Greek brachy ti can express both degree ('a little lower') and duration ('for a little while lower'), the author of Hebrews 2:7–9 uses the Septuagint's exact phrase like a golden prism. Look honestly at the broken world around us, Hebrews concedes: 'At present we do not yet see everything subject to humanity.' Then his gaze lifts straight to Calvary and the empty tomb: 'But we DO see Jesus, who was made lower than the angels for a little while, now crowned with glory and honor!'",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 1:26–28",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 26,
        endVerse: 28,
        role: "Creation Blueprint",
        insight:
          "Psalm 8 is essentially Genesis 1 turned into night-sky poetry—celebrating image-bearing humanity crowned as God's caring stewards over earth, sky, and sea.",
      },
      {
        ref: "Psalm 144:3–4",
        bookCode: "PSA",
        chapter: 144,
        startVerse: 3,
        endVerse: 4,
        role: "Humility Counterpart",
        insight:
          "Repeats David's amazed question using 'breath' and 'fleeting shadow,' proving Psalm 8 never invites human arrogance—only stunned gratitude.",
      },
      {
        ref: "Hebrews 2:6–9",
        bookCode: "HEB",
        chapter: 2,
        startVerse: 6,
        endVerse: 9,
        role: "Christological Fulfillment",
        insight:
          "Cites the LXX rendering of Psalm 8 directly onto Jesus, unveiling how the eternal Son wore our fragile dust to reclaim humanity's lost glory and crown.",
      },
      {
        ref: "1 Corinthians 15:27–28",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 27,
        endVerse: 28,
        role: "Cosmic Subjugation",
        insight:
          "Paul invokes Psalm 8:6 ('placed everything under His feet') to celebrate Christ's victorious resurrection rule over even the final enemy, death.",
      },
    ],
    ancientWorldDepth: {
      headline: "Royal Star-Temples vs. Dignifying Ordinary Dust",
      body: "Across ancient Egypt and Mesopotamia, only Pharaoh or the imperial king claimed to bear the 'image of God'—ordinary farmers existed merely as cheap labor built to feed temple statues and relieve weary gods of chores. Psalm 8 quietly detonates that class pyramid beneath the open stars. Without mentioning a single empire or pyramid, David hands kāḇôḏ wǝ-hāḏār ('glory and honor') to ʾĕnôš—every frail human being breathing under heaven. Every neighbor walking past you carries God-loaned royal dignity.",
    },
    faithSignificance: {
      headline: "You Do Not Yet See Everything Restored—Until You Look at the Crowned Son of Man",
      gospelConnection:
        "Modern astronomy shrinks earth into a tiny pale blue dot spinning amidst trillions of galaxies, triggering two opposite despairs: either we are meaningless stardust, or we must invent our own fragile significance. Psalm 8 paired with Hebrews 2 gives the dazzling Christian answer: the Creator of every star literally stepped down into fragile ʾĕnôš flesh, tasted death for everyone, and reclaimed the royal crown of humanity inside His own glorified body.",
      whyItMatters:
        "Comparing MT and LXX teaches intellectual humility rather than anxiety: Scripture's textual history actually deepens our appreciation of how the apostles faithfully preached Christ out of the living Jewish translations of their era.",
      livingApplication:
        "Notice one person today whom society casually overlooks—a weary coworker, a frail elder, or a difficult stranger. Silently honor the Creator's kāḇôḏ wǝ-hāḏār resting upon that 'child of dust,' and treat them like someone crowned by God.",
    },
    godCharacterRecap: {
      headline: "The Star-Shaping Sovereign Stoops Down to Visit Dust and Crown It in Christ.",
      attributes: ["Majestic Name", "Visiting Care", "Dignity-Crowner", "Humble Son"],
      summary:
        "Framed by 'How majestic is Your Name!' at verses 1 and 9, Psalm 8 marries astonishing humility with royal destiny—completed in Jesus, the crowned Son of Man.",
    },
    quiz: [
      {
        prompt:
          "How should a careful student explain why some translations read 'lower than God/heavenly beings' while BSB and Hebrews 2:7 read 'lower than the angels' in Psalm 8:5?",
        options: [
          "Medieval printers accidentally deleted the entire verse from all Hebrew scrolls",
          "Hebrews 2 corrects an error committed by David while copying Babylonian myths",
          "Two unrelated psalms were fused together during the Roman captivity",
          "Hebrew uses ʾĕlōhîm (God or heavenly council beings), while the pre-Christian Greek LXX rendered it angelous ('angels'), which Hebrews 2:7 quotes",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Psa 8:5; Heb 2:7",
        explanation:
          "Transparent witness comparison reveals how both MT ʾĕlōhîm and LXX angelous affirm humanity's exalted dignity right beneath heaven.",
      },
      {
        prompt:
          "How does the author of Hebrews 2:7–9 utilize the double nuance of Greek brachy ti when quoting Psalm 8?",
        options: [
          "To argue that Jesus never possessed a genuine physical human body",
          "To highlight Jesus' temporary Incarnation—made lower than angels 'for a little while'—before being crowned with glory through suffering",
          "To restrict Psalm 8's dominion promise exclusively to Israel's kings",
          "To claim angels created the sun, moon, and stars in place of God",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Heb 2:7–9",
        explanation:
          "Because brachy ti spans both rank ('a little') and time ('a little while'), Hebrews illuminates Christ's temporary descent and permanent exaltation.",
      },
      {
        prompt:
          "What radical social claim did Psalm 8 make compared to neighboring Egyptian and Babylonian royal ideologies?",
        options: [
          "Only kings and priests could look upward at stars during night festivals",
          "Humanity existed merely as exhausted labor created to feed hungry gods",
          "Every frail mortal (ʾĕnôš)—not solely an emperor—bears God-loaned royal glory, honor, and caring stewardship",
          "Animals exercised moral authority above human caretakers",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Psa 8:4–6; Gen 1:26",
        explanation:
          "Psalm 8 democratizes royal image-bearing dignity straight from Genesis 1 across all human beings, grounding universal human worth.",
      },
    ],
    reflectionPrompt:
      "When you feel microscopic beneath life's pressures or modern vastness, what shifts inside your chest hearing that the Creator of galaxies actively 'visits' you (pāqaḏ)?",
  },

  "sch-psa-16-chasid": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside David's resurrection hope (Psalm 16:8–11) to unpack a classic Masoretic Ketiv/Qere spelling treasure and trace how šaḥaṯ fuels Peter's Pentecost sermon.",
    discoveryHook:
      "If you ever wondered how Jewish textual scholars preserve ancient oral reading traditions beside written consonants, Psalm 16:10 hands you a textbook jewel. Printed consonants in many Masoretic codices display an extra yōḏ that makes 'faithful one' look plural ('your faithful ones')—yet the spoken Masoretic Qere, dozens of medieval Hebrew manuscripts, the pre-Christian Septuagint, AND Peter's blazing Pentecost sermon (Acts 2:27) lock squarely onto the singular: 'Your Holy/Faithful One!' Right beside it sits šaḥaṯ ('the Pit'), whose twin echo of 'decay' powered the first Christian sermon ever preached.",
    wordUnpacking: [
      {
        heading: "Ketiv / Qere: Singular 'Holy One' (Ḥăsîḏǝḵā) Across Witnesses",
        originalScript: "חֲסִידְךָ",
        dir: "rtl",
        translit: "ḥăsîḏǝḵā",
        strongs: "H2623",
        lens: "grammar",
        body: "The Masoretic scribes guarded the text with extraordinary honesty: when inherited consonants (Ketiv) differed from traditional reading (Qere), they never erased the consonants—they simply wrote the vowels of the preferred reading right beneath them. Here, removing the extra yōḏ yields singular ḥăsîḏǝḵā (H2623, 'Your faithful/devout one'—root ḥesed!). That singular aligns cleanly with 'my soul' (nap̄šî) in line A, wins overwhelming medieval manuscript support, matches LXX ton hosion sou, and supplies Acts 2:27's unmistakable messianic anchor.",
      },
      {
        heading: "Šaḥaṯ: 'The Pit' and the Semantic Echo of 'Decay'",
        originalScript: "שָׁחַת",
        dir: "rtl",
        translit: "šaḥaṯ",
        strongs: "H7845",
        lens: "structure",
        body: "In strict Hebrew etymology, most modern lexicons derive šaḥaṯ (H7845, 'pit/grave') from šûaḥ ('sink down'), placing it cleanly in synonymous parallel with Šǝʾôl (H7585, 'the realm of the dead'). Yet Hebrew ears also naturally heard its homonymous neighbor šāḥaṯ ('ruin, corrupt, decay'). Centuries before Calvary, the Greek Septuagint translators captured that exact resonance with diaphthora ('corruption/bodily decay'), giving Peter in Acts 2:29–31 an airtight logical wedge right beside David's decaying tomb in Jerusalem.",
      },
      {
        heading: "ʾŌraḥ Ḥayyîm: 'You Make Known to Me the Path of Life'",
        originalScript: "אֹרַח חַיִּים",
        dir: "rtl",
        translit: "ʾōraḥ ḥayyîm",
        strongs: "H734",
        lens: "grammar",
        body: "Notice how verse 11 does not describe a vague floating escape after death—it celebrates a known, mapped pathway: ʾōraḥ ḥayyîm ('path of life'). Notice also the Hebrew phrase 'fullness of joy' (śōḇaʿ śǝmāḥôṯ, literally 'satiation of joys,' plural!) found not merely in a gilded paradise, but specifically ʾeṯ-pāneḵā ('with/in Your face/presence'). Eternal life in Scripture is never bored harp music—it is overflowing communion with the living God.",
      },
      {
        heading: "Nēṣaḥ: Unbroken Victory at Your Right Hand",
        originalScript: "נֶצַח",
        dir: "rtl",
        translit: "nēṣaḥ",
        strongs: "H5331",
        lens: "canonical-echo",
        body: "The closing noun nēṣaḥ (H5331) carries the double luster of 'eternity' and 'enduring victory/splendor.' David writes originally as a loyal king trusting God through immediate danger—yet his words stretch far beyond David's own mortality. Because David eventually died, was buried, and returned to dust, Acts 2:29–31 and Acts 13:35–37 conclude that David spoke prophetically as a witness pointing straight to the resurrected Christ seated forever at the Father's right hand (Acts 2:33).",
      },
    ],
    companionScriptures: [
      {
        ref: "Acts 2:25–31",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 25,
        endVerse: 31,
        role: "Pentecost Argument",
        insight:
          "Peter places Psalm 16:8–11 right beside David's well-known tomb in Jerusalem to prove the psalm awaited a greater Faithful One whose body never saw decay.",
      },
      {
        ref: "Acts 13:35–37",
        bookCode: "ACT",
        chapter: 13,
        startVerse: 35,
        endVerse: 37,
        role: "Paul's Echo",
        insight:
          "Independently confirms Peter's exegesis at Pisidian Antioch: David served his generation and experienced decay, whereas God raised Jesus without corruption.",
      },
      {
        ref: "Psalm 49:15",
        bookCode: "PSA",
        chapter: 49,
        startVerse: 15,
        endVerse: 15,
        role: "Sheol Ransom",
        insight:
          "Replays the identical confidence that God will redeem His servant's life straight out of the power of Sheol and take him home.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Honesty of the Masoretic Ketiv/Qere System",
      body: "Modern skeptics sometimes picture ancient scribes secretly altering scrolls to match theology. The Masoretic Ketiv/Qere apparatus (visible across Aleppo and Leningrad Codices) proves the exact opposite: Jewish guardians treated inherited consonants as untouchable relics, recording preferred spoken readings in the margin rather than silently erasing a single stroke. In Psalm 16:10, comparing MT Ketiv, MT Qere, numerous medieval Hebrew codices, LXX, and early Christian preaching illustrates transparent stewardship spanning over a millennium.",
    },
    faithSignificance: {
      headline: "Because Death Could Not Rot the True Ḥāsîḏ, Your Grave Is Now a Doorway",
      gospelConnection:
        "Stop and notice Acts 2:25: Jesus didn't merely fulfill Psalm 16 objectively on Easter morning—He lived inside its trust on the way to Gethsemane and the cross ('I saw the Lord always before me; because He is at my right hand, I will not be shaken'). By uniting ourselves to the resurrected Faithful One, we inherit His mapped path of life right through our darkest valley.",
      whyItMatters:
        "Modern culture either sanitizes death away behind glossy language or surrenders to bleak dread. Psalm 16 hands believers sturdier joy: bodily security (v. 9), victory over decay (v. 10), and overflowing gladness in God's presence forever (v. 11).",
      livingApplication:
        "Read Psalm 16:8–11 aloud slowly tonight—not merely as a comforting poem, but as the risen Savior's own song shared freely with you. Notice one anxious thought about loss or aging, and answer it with 'Because He is at my right hand, I will not be shaken.'",
    },
    godCharacterRecap: {
      headline: "God Refused to Abandon His Faithful One to Decay—Throwing Open the Path of Life.",
      attributes: ["Unabandoning", "Resurrection Power", "Presence of Joy", "Eternal Victor"],
      summary:
        "Through one preserved singular Qere and the ringing logic of Pentecost, Psalm 16 anchors every trembling heart inside Christ's empty tomb and unending pleasures.",
    },
    quiz: [
      {
        prompt:
          "How do Masoretic Ketiv and Qere illuminate the spelling question inside Psalm 16:10 ('Your Holy/Faithful One')?",
        options: [
          "The Masoretes secretly burned older manuscripts to hide the singular reading",
          "Written consonants (Ketiv) appear plural in some codices, while the traditional spoken Qere, majority MSS, LXX, and Acts 2:27 read singular ḥăsîḏǝḵā",
          "Both Ketiv and Qere read plural 'your enemies'",
          "The verse appears only in the Aramaic Targum and never in Hebrew",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Psa 16:10; Acts 2:27",
        explanation:
          "Masoretic marginal honesty preserves both written consonants and spoken reading, letting students see why singular 'Holy One' stands on rock-solid footing.",
      },
      {
        prompt:
          "What forensic point did Peter highlight in Acts 2:29–31 when preaching Psalm 16:10 at Pentecost?",
        options: [
          "Nobody knew where King David had ever been buried",
          "David composed Psalm 16 exclusively about the fall of Babylon",
          "David's own tomb still stood in Jerusalem proving he saw decay—so his words pointed prophetically to Messiah's resurrection",
          "Peter denied that Psalm 16 carried any historical setting in David's life",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Acts 2:29–31",
        explanation:
          "David's decaying tomb proved the ultimate horizon of 'will not let Your Holy One see decay' could only be fulfilled by the risen Christ.",
      },
      {
        prompt:
          "Which Hebrew noun links Psalm 16:10's 'Pit' (šaḥaṯ, H7845) semantically to the Septuagint's Greek diaphthora ('corruption/decay')?",
        options: [
          "The phonetic/semantic overlap with šāḥaṯ ('ruin, corrupt, decay')",
          "An Egyptian loanword for embalmed cedar coffins",
          "A standard synonym for agricultural irrigation canals",
          "A musical notation indicating lowered trumpet pitch",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Psa 16:10",
        explanation:
          "While etymologically linked to sinking down into the grave-pit, Hebrew šaḥaṯ resonated naturally with ruin and decay—captured cleanly by LXX diaphthora.",
      },
    ],
    reflectionPrompt:
      "Where does fear of losing control, health, or loved ones still shake you—and how does Christ's mapped 'path of life' (v. 11) reshape that fear into expectant hope?",
  },

  "sch-psa-19-raqia": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside the clockwork poetic center of Psalm 19 (vv. 7–11), unpacking six symmetric Torah portraits where tāmîm—sacrificial wholeness—revives exhausted souls.",
    discoveryHook:
      "Turn halfway down Psalm 19 and feel the music change gears abruptly. Verses 1–6 sweep silently across dazzling skies declaring God's glory without a single spoken syllable; then verse 7 snaps into razor-sharp, clockwork Hebrew cadence celebrating God's spoken Word. Six consecutive half-verses march in exact mirror rhythm: Scripture title, sparkling adjective, life-giving result—paced like a human heartbeat. Even its opening adjective, tāmîm ('perfect'), isn't dry legal precision: it is the Torah's own word for an unblemished Passover lamb.",
    wordUnpacking: [
      {
        heading: "Tāmîm: Unblemished Wholeness, Not Cold Perfectionism",
        originalScript: "תְּמִימָה",
        dir: "rtl",
        translit: "tǝmîmāh",
        strongs: "H8549",
        lens: "grammar",
        body: "Derived from tāmîm (H8549, 'complete, sound, unblemished'), the feminine adjective describing Yahweh's tôrāh (H8451) carries zero sterile legalism. In Exodus 12:5 and Leviticus 1:3, tāmîm designates a sacrificial lamb wholly free of fracture or defect—intact, healthy, trustworthy. Scripture does more than pass fact-checks; it is wholly sound, able to mend cracked human lives without leaving toxic residue behind.",
      },
      {
        heading: "Mǝšîḇaṯ Nāp̄eš: Bringing Exhausted Breath Back Home",
        originalScript: "מְשִׁיבַת נָפֶשׁ",
        dir: "rtl",
        translit: "mǝšîḇaṯ nāp̄eš",
        strongs: "H7725",
        lens: "grammar",
        body: "English translates simply 'reviving/refreshing the soul.' Hebrew pairs the Hiphil participle of šûḇ (H7725, 'turn back, return, restore') with nepeš (H5315, 'life, throat, breathing self'): literally 'bringing the whole tired self back home.' That exact idiom reappears in Ruth 4:15 (grandchild restoring Naomi's soul) and Psalm 23:3 ('He restores my soul'). Far from weighing backs down, Yahweh's instruction refills depleted lungs.",
      },
      {
        heading: "Yirʾaṯ YHWH: Reverent Awe Seated Among Scripture Titles",
        originalScript: "יִרְאַת יְהוָה",
        dir: "rtl",
        translit: "yirʾaṯ YHWH",
        strongs: "H3374",
        lens: "structure",
        body: "Count the six titles marching in identical 3 + 2 stress-beat rhythm across verses 7–9: Law (tôrāh), Testimony (ʿēḏûṯ), Precepts (piqqûḏîm), Command (miṣwāh), Judgments (mišpāṭîm)—and stunningly right in slot five, 'the fear of the LORD' (yirʾaṯ YHWH, H3374)! Why place awe alongside written statutes? Because true reverent worship is never whipped up by scary music or blind superstition; it flows naturally from encountering God's pure, enduring self-revelation on these pages.",
      },
      {
        heading: "Nōp̄eṯ Ṣûp̄îm & ʿĒqeḇ Rāḇ: Honeycomb and Built-In Reward",
        originalScript: "נֹפֶת צוּפִים",
        dir: "rtl",
        translit: "nōp̄eṯ ṣûp̄îm",
        strongs: "H5317",
        lens: "canonical-echo",
        body: "No bureaucrat ever compared dry tax regulations to refined gold and nōp̄eṯ ṣûp̄îm ('virgin honey dripping straight out of the comb,' v. 10). Notice the nuance of verse 11's closing pledge: 'in keeping them there is great reward (ʿēqeḇ rāḇ).' The reward sits inside the keeping itself—flourishing embedded straight into the grain of God's universe, never transactional wage-earning. And verse 14 crowns the entire symphony by pivoting Bible study straight into prayer: 'my Rock and my Redeemer' (gōʾălî, H1350).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 19:1–4",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 1,
        endVerse: 4,
        role: "Book One: Silent Skies",
        insight:
          "Pairs general revelation (wordless skies preaching God's glory globally) with special revelation (vv. 7–11), proving creation and Scripture sing in harmony.",
      },
      {
        ref: "Psalm 19:12–14",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 12,
        endVerse: 14,
        role: "Surrender Climax",
        insight:
          "Shows where encounter with flawless Scripture must always lead: honest confession of hidden faults and worship of 'my Rock and my Redeemer.'",
      },
      {
        ref: "Psalm 119:103–105",
        bookCode: "PSA",
        chapter: 119,
        startVerse: 103,
        endVerse: 105,
        role: "Honey & Light Echo",
        insight:
          "Replays both sensory delights from Psalm 19—sweeter than honey on the tongue and radiant light guiding footsteps in darkness.",
      },
      {
        ref: "2 Timothy 3:16–17",
        bookCode: "2TI",
        chapter: 3,
        startVerse: 16,
        endVerse: 17,
        role: "Equipped Wholeness",
        insight:
          "Echoes tāmîm's transforming power: God-breathed Scripture teaches, corrects, and equips believers thoroughly for every good work.",
      },
    ],
    ancientWorldDepth: {
      headline: "De-Deifying the Sun to Honor a Better Radiance",
      body: "In Mesopotamia and Egypt, the sun god (Shamash or Ra) served as the towering patron of cosmic justice and royal law—famously handing Hammurabi his law code at the top of the basalt stele! Psalm 19 quietly strips the sun down to a joyful created runner crossing God's sky tent (vv. 4–6), reserving supreme moral radiance ('commandments… radiant, giving light to the eyes,' v. 8) for Yahweh's own spoken Word. Real illumination comes not from worshiping creation, but from listening to its Author.",
    },
    faithSignificance: {
      headline: "Bible Study That Ends at Information Stops Three Verses Short of Redemption",
      gospelConnection:
        "Ultimately, every single one of Psalm 19's six radiant portraits points past ink and parchment to the Word made flesh (John 1:14). Jesus is the true unblemished tāmîm Lamb, the living Wisdom making the simple wise, the Light brightening blinded eyes, and our own gōʾēl—the Kinsman-Redeemer praying beside us in verse 14.",
      whyItMatters:
        "Whenever Scripture feels stale, heavy, or merely academic, we accidentally treat God's Law like a harsh checklist instead of dripping honeycomb. Psalm 19 resets our posture: we open the Bible expecting God to restore tired breath, brighten clouded eyes, and search hidden corners gently.",
      livingApplication:
        "Read verses 7–11 slowly today and circle whichever single promised fruit—revived soul, steady wisdom, glad heart, bright eyes, enduring awe, or clean justice—you need most. Then turn immediately into verse 14 as a personal one-line prayer.",
    },
    godCharacterRecap: {
      headline: "His Unblemished Word Restores Exhausted Breath and Shines Sweeter Than Pure Honey.",
      attributes: ["Whole & Sound", "Soul-Restorer", "Radiant Light", "Rock & Redeemer"],
      summary:
        "Moving seamlessly from speechless skies to clockwork poetic praise, Psalm 19 unveils a Creator whose living Word mends tired lives and bows straight before our Redeemer.",
    },
    quiz: [
      {
        prompt:
          "What deeper meaning rings inside Hebrew tāmîm (H8549, 'perfect') in Psalm 19:7 beyond mere freedom from factual errors?",
        options: [
          "Brief length suited strictly for hasty morning recitation",
          "Unblemished wholeness and completeness—the exact Torah quality describing spotless sacrificial lambs",
          "Encrypted numerical puzzles hidden beneath every third letter",
          "Exclusive relevance to royal temple musicians rather than ordinary families",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Psa 19:7; Exod 12:5",
        explanation:
          "Tāmîm signifies integral soundness and wholeness—explaining why God's instruction restores tired souls instead of crushing them.",
      },
      {
        prompt:
          "Which surprising phrase sits right inside the six parallel Scripture titles across Psalm 19:7–9?",
        options: [
          "'The throne of Egypt'",
          "'The silver trumpets of Shiloh'",
          "'The clouds of Sinai'",
          "'The fear of the LORD' (yirʾaṯ YHWH, v. 9)",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Psa 19:9",
        explanation:
          "Placing 'the fear of the LORD' right beside Torah, precepts, and judgments reveals that reverent awe flows directly from encountering God's Word.",
      },
      {
        prompt:
          "How does Psalm 19:4–8 subtly contrast Israel's theology with ancient Mesopotamian law codes such as Hammurabi's stele?",
        options: [
          "It instructs Israel to build solar ziggurats facing eastward toward Babylon",
          "It demotes the sun from supreme justice-god into a created servant, giving true moral radiance strictly to Yahweh's spoken Word",
          "It borrows Babylonian names for seven planetary law-givers",
          "It denies that natural creation displays any witness to God's glory",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Psa 19:4–8",
        explanation:
          "Rather than receiving law from the sun god Shamash, Israel honors Yahweh as the Creator commanding both joyful sky and radiant Torah.",
      },
    ],
    reflectionPrompt:
      "Has Bible study quietly felt more like completing an assignment than tasting honeycomb lately? What one pause could help verses 7–11 bend into verse 14's surrender?",
  },

  "sch-w7-psa-22-kaari": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the entire suffering arc of Psalm 22 (vv. 1–18), weighing the famous one-stroke manuscript crux in v. 16 alongside Calvary's liturgy of victory.",
    discoveryHook:
      "Few verses in Scripture test scholarly honesty more vividly than Psalm 22:16 (MT v. 17). Medieval Masoretic Hebrew codices print kāʾărî—'like a lion,' leaving an awkwardly broken phrase without a main verb ('like a lion my hands and my feet'). Yet roughly two centuries before Calvary, the Greek Septuagint translated ōryxan ('they pierced/dug'), backed independently by Syriac, Vulgate, and the first-century Judean Hebrew scroll from Nahal Hever (5/6ḤevPs), which writes kāʾărû ('they pierced'). In square Hebrew ink, the entire debate hinges on lengthening one vertical stroke by two millimeters: short yōḏ (י) versus longer wāw (ו).",
    wordUnpacking: [
      {
        heading: "Kāʾărî vs. Kāʾărû: Weighing Every Ancient Witness Honestly",
        originalScript: "כָּאֲרִי · כארו",
        dir: "rtl",
        translit: "kāʾărî / kāʾărû",
        strongs: "H738",
        lens: "grammar",
        body: "Rigorous scholarship lays every manuscript openly on the table. MT's Leningrad Codex (1008 AD) writes short final yōḏ (כָּאֲרִי, tagged H738 ʾărî, 'lion'), forcing translators to invent an implied verb ('they maul'). By contrast, the 1st-century AD Jewish Hebrew scroll 5/6ḤevPs found at Nahal Hever clearly extends the final stroke into a wāw (כארו, 'they pierced/dug'), harmonizing smoothly with pre-Christian Greek LXX (ōryxan), Syriac Peshitta, and Jerome's Vulgate (foderunt). Because both LXX and 5/6ḤevPs are Jewish witnesses independent of early Christian editing, 'they pierced' cannot be dismissed as late Christian tampering.",
      },
      {
        heading: "ʾĒlî ʾĒlî: Quoting Line One Summons the Entire Song",
        originalScript: "אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי",
        dir: "rtl",
        translit: "ʾĒlî ʾĒlî lāmāh ʿăzaḇtānî",
        strongs: "H5800",
        lens: "structure",
        body: "When Jesus cried aloud from Golgotha in Matthew 27:46 and Mark 15:34, He expressed genuine agony of covenant abandonment—yet remember how ancient Jewish liturgical memory worked. Psalms were identified by their opening lines! Reciting verse 1 invoked the entire sweeping drama of Psalm 22: moving straight from roaring bulls, mocking crowds, and melting wax (vv. 12–15) into the worldwide thanksgiving choir of verses 22–31, where 'all the families of the nations will bow down.'",
      },
      {
        heading: "Bǝḡāḏîm vs. Lǝḇûš: Two Distinct Garment Terms (v. 18)",
        originalScript: "בְגָדַי … לְבוּשִׁי",
        dir: "rtl",
        translit: "ḇǝḡāḏay … lǝḇûšî",
        strongs: "H899",
        lens: "canonical-echo",
        body: "Notice the poetic precision in verse 18: 'They divide my garments (bǝḡāḏîm, H899, plural everyday outer pieces) among them and cast lots for my clothing/robe (lǝḇûš, H3830, singular).' In normal Hebrew poetry, that could simply serve as synonymous parallelism—until Roman soldiers beneath the cross literally split four outer garments while casting dice for one seamless woven tunic (John 19:23–24). Scripture fulfills prophecy both in sweep and in startling minute texture.",
      },
      {
        heading: "Kî ʿāśāh: The Closing Whisper Echoing Tetelestai (v. 31)",
        originalScript: "כִּי עָשָׂה",
        dir: "rtl",
        translit: "kî ʿāśāh",
        strongs: "H6213",
        lens: "canonical-echo",
        body: "Read beyond verse 18 straight to the final two Hebrew words closing Psalm 22:31: 'proclaiming His righteousness to a people yet unborn—for He has done it (kî ʿāśāh, H6213)!' Unspoken ears miss that breathtaking bookend linking Jesus' first cross-quote (Ps 22:1, 'Why have You forsaken Me?') directly to His closing victory cry in John 19:30: tetelestai—'It is finished / accomplished!' What started in thick noon darkness ended in finished global salvation.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 22:27–31",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 27,
        endVerse: 31,
        role: "Triumphant Finale",
        insight:
          "Completes the psalm's journey from abandonment to global worship—closing on kî ʿāśāh ('He has done it!'), anticipating every nation turning to the Lord.",
      },
      {
        ref: "Matthew 27:39–46",
        bookCode: "MAT",
        chapter: 27,
        startVerse: 39,
        endVerse: 46,
        role: "Calvary Witness",
        insight:
          "Weaves together wagging heads and sneering mockers (Ps 22:7–8) straight into Jesus' piercing cry from Psalm 22:1 at the ninth hour.",
      },
      {
        ref: "John 19:23–30",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 23,
        endVerse: 30,
        role: "Garments & 'Finished'",
        insight:
          "Preserves both the seamless tunic cast by lots (Ps 22:18) and Jesus' triumphant closing word tetelestai echoing Psalm 22:31's 'He has done it!'",
      },
      {
        ref: "Hebrews 2:11–12",
        bookCode: "HEB",
        chapter: 2,
        startVerse: 11,
        endVerse: 12,
        role: "Risen Singer",
        insight:
          "Quotes Psalm 22:22 straight off the risen Jesus' lips—unashamed to call redeemed believers brothers and sisters in the midst of the great assembly.",
      },
    ],
    ancientWorldDepth: {
      headline: "Nahal Hever (5/6ḤevPs) and Scribal Paleography in the 1st Century",
      body: "Discovered in a Judean Desert refuge cave near En-Gedi alongside Bar Kokhba era documents, the Nahal Hever Psalms scroll (5/6ḤevPs, dated paleographically to roughly AD 50–100) revolutionized discussion of Psalm 22:16. In Herodian square Hebrew script, yōḏ (י) and wāw (ו) frequently looked nearly indistinguishable except for a hair's-breadth difference in descending leg length—explaining effortlessly how a later copyist could slip between kāʾărû ('they pierced') and kāʾărî ('like a lion'). Crucially, 5/6ḤevPs visibly writes an elongated wāw, placing the verb reading squarely inside Jewish Hebrew circles of Jesus' own century.",
    },
    faithSignificance: {
      headline: "When Prayer Feels Stuck in Verse 1, Remember Christ Already Finished Verse 31",
      gospelConnection:
        "Psalm 22 proves we never have to hide dark honesty from God. Our sinless Savior entered genuine abandonment, endured piercing agony, and swallowed mocking sneers so that every adopted child could step into His triumphant assembly (Hebrews 2:12). The cross is not God losing the story; it is the exact moment 'He has done it!' echoed across history.",
      whyItMatters:
        "When skeptics accuse Christians of manipulating Psalm 22:16, honest familiarity with MT, 5/6ḤevPs, and pre-Christian LXX replaces defensive fear with calm scholarly integrity—and deepens awe at how faithfully God preserves His Word.",
      livingApplication:
        "If a season currently feels stuck inside raw verse-1 silence ('Why do You not answer?'), keep reading all the way to verse 31 today. Pray your honest ache aloud, and close by anchoring yourself inside Jesus' finished 'He has done it.'",
    },
    godCharacterRecap: {
      headline: "The God Who Heard His Pierced Son Still Turns Darkness Into Global Praise.",
      attributes: ["Honest-Lament Welcomer", "Pierced Vindicator", "Global Gatherer", "Done-It God"],
      summary:
        "Across one tiny 2-millimeter stroke and a sweeping arc from dereliction to global worship, Psalm 22 stands as Scripture's unforgettable portrait of finished redemption.",
    },
    quiz: [
      {
        prompt:
          "Which key paleographic and manuscript evidence explains the reading 'they pierced' in Psalm 22:16 alongside MT's 'like a lion'?",
        options: [
          "Greek LXX (~200 BC) and the 1st-century Judean Hebrew scroll 5/6ḤevPs preserve 'they pierced/dug,' differing from MT by a tiny stroke between י (yōḏ) and ו (wāw)",
          "Only Latin translations written after AD 1200 support 'they pierced'",
          "The Dead Sea Scrolls completely omit Psalm 22 from the biblical Psalter",
          "MT explicitly writes a Greek verb inside the middle of the Hebrew sentence",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Psa 22:16",
        explanation:
          "Two independent Jewish witnesses predating or contemporary with the earliest church—LXX and Nahal Hever 5/6ḤevPs—confirm the verb reading without Christian tampering.",
      },
      {
        prompt:
          "Why does remembering Jesus' cross quote of Psalm 22:1 alongside ancient Jewish liturgy unlock the fuller meaning of His cry?",
        options: [
          "It implies Jesus forgot all verses after line two of the psalm",
          "It argues that ancient Israelites rejected praising God after sorrow",
          "Quoting a psalm's opening line invoked the entire composition—spanning agony (vv. 1–18) straight through global victory (vv. 22–31)",
          "It meant Romans recited David's songs before every execution",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Psa 22:1, 22–31",
        explanation:
          "While expressing genuine suffering, opening Psalm 22 sweeps straight toward vindication, resurrection praise, and worldwide worship.",
      },
      {
        prompt:
          "Which closing Hebrew declaration in Psalm 22:31 strongly anticipates Jesus' triumphant final cry (tetelestai) in John 19:30?",
        options: [
          "'Wait until tomorrow'",
          "'Silence has conquered'",
          "'The throne is broken'",
          "'He has done it!' (kî ʿāśāh)",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Psa 22:31; John 19:30",
        explanation:
          "Kî ʿāśāh seals Psalm 22 in accomplished victory—proclaimed directly over 'a people yet unborn,' matching Christ's finished work on Calvary.",
      },
    ],
    reflectionPrompt:
      "When your prayers feel trapped in the silence of Psalm 22:1–2, what changes inside your heart when you read all the way down to 'He has done it!'?",
  },

  "sch-psalm-23-shepherd": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom into the mathematical heart of the Bible's most beloved poem (Psalm 23:1–6), where entering the dark canyon flips grammar from 'He' straight into 'YOU.'",
    discoveryHook:
      "Familiarity can dull the quiet brilliance sitting right inside Psalm 23. Count the Hebrew words of this six-verse masterpiece: twenty-six words stand before the valley pivot, and twenty-six stand after (excluding the title!). Right at that dead center—the exact moment bright pastures vanish into canyon darkness—David stops talking ABOUT God in third person ('He leads… He restores') and speaks straight TO God in second person: 'For YOU are with me!' Even the closing verb 'follow' turns out to be too polite—Hebrew rāḏap̄ literally means goodness and covenant love relentlessly hunting you down.",
    wordUnpacking: [
      {
        heading: "Pronoun Pivot: Third-Person 'He' → Second-Person 'YOU'",
        originalScript: "כִּי־אַתָּה עִמָּדִי",
        dir: "rtl",
        translit: "kî-ʾattāh ʿimmāḏî",
        strongs: "H5978",
        lens: "structure",
        body: "Read verses 1–3 noticing every verb: He makes me lie down, He leads, He restores, He guides. That is calm, third-person testimony—wonderful theology delivered safely from the sunny hillside. Suddenly shadows close overhead in verse 4, and the entire syntax switches instantaneously to prayer: 'For YOU (ʾattāh) are with me (ʿimmāḏî)—YOUR rod and YOUR staff, they comfort me.' Dark valleys perform quiet grammar magic: they upgrade talking about God into looking straight into His face.",
      },
      {
        heading: "Ṣalmāweṯ: Deepest Gloom With the Echo of Death's Shadow",
        originalScript: "צַלְמָוֶת",
        dir: "rtl",
        translit: "ṣalmāweṯ",
        strongs: "H6757",
        lens: "grammar",
        body: "Modern Semitic lexicons trace ṣalmāweṯ (H6757) historically to an abstract root ṣalmûṯ ('deepest pitch-darkness/thick gloom,' parallel to Akkadian ṣalmu, 'black/dark'). Yet Masoretic vocalization intentionally preserves the haunting folk-etymological double sound ṣēl + māweṯ ('shadow of death'). Both senses reinforce each other vividly inside Judea's steep limestone wadis (like Wadi Qelt), where narrow flash-flood cliffs hide wolves, robbers, and sudden sunless cold.",
      },
      {
        heading: "Šēḇeṭ & Mišʿeneṯ: Defense Club Meets Guiding Crook",
        originalScript: "שִׁבְטְךָ וּמִשְׁעַנְתֶּךָ",
        dir: "rtl",
        translit: "šiḇṭǝḵā û-mišʿanteḵā",
        strongs: "H7626",
        lens: "grammar",
        body: "Notice why two separate tools hang from the shepherd's belt: the heavy hardwood šēḇeṭ (H7626, 'rod/club,' often oak-headed) existed strictly to crack wolf skulls and deter raiders, while the slender mišʿeneṯ (H4938, 'staff/crook') reached down rocky ledges to steady stumbling lambs and draw strays close to the shepherd's knees. Together, fierce protection and patient guidance produce active comfort (nāḥam, H5162)—far sturdier than wishful thinking.",
      },
      {
        heading: "Yirḏǝp̄ûnî: Relentlessly Pursued by Goodness & Ḥesed",
        originalScript: "טוֹב וָחֶסֶד יִרְדְּפוּנִי",
        dir: "rtl",
        translit: "ṭôḇ wā-ḥeseḏ yirḏǝp̄ûnî",
        strongs: "H7291",
        lens: "canonical-echo",
        body: "English 'follow' sounds timid, like two shy sheepdogs trailing politely behind. Hebrew rāḏap̄ (H7291) is the intense war-chase verb used when Pharaoh's chariots pursued Israel to the Red Sea (Exodus 14:8–9) or enemies hunted David across desert cliffs (1 Samuel 23:25)! Here David spins terror's favorite verb completely inside out: goodness (ṭôḇ) and covenant love (ḥesed, H2617) relentlessly chase down the sheep every single day until they walk right inside Yahweh's house for good.",
      },
    ],
    companionScriptures: [
      {
        ref: "Ezekiel 34:11–16",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 11,
        endVerse: 16,
        role: "Shepherd Promise",
        insight:
          "After corrupt human leaders abandoned the flock, Yahweh swears He Himself will seek lost sheep, bandage the broken, and pasture them safely on Israel's mountains.",
      },
      {
        ref: "John 10:11–14",
        bookCode: "JHN",
        chapter: 10,
        startVerse: 11,
        endVerse: 14,
        role: "Good Shepherd",
        insight:
          "Jesus steps squarely into Psalm 23 and Ezekiel 34: unlike hired hands who bolt at wolves, the Good Shepherd lays down His own life for His known sheep.",
      },
      {
        ref: "Hebrews 13:20–21",
        bookCode: "HEB",
        chapter: 13,
        startVerse: 20,
        endVerse: 21,
        role: "Great Shepherd",
        insight:
          "Crowns the risen Christ 'that great Shepherd of the sheep,' brought back up out of death's deepest valley through the blood of the eternal covenant.",
      },
      {
        ref: "Revelation 7:16–17",
        bookCode: "REV",
        chapter: 7,
        startVerse: 16,
        endVerse: 17,
        role: "Eternal Springs",
        insight:
          "Unveils Psalm 23's forever-table fulfilled: the Lamb Himself shepherds redeemed saints beside living water springs, wiping away every last tear.",
      },
    ],
    ancientWorldDepth: {
      headline: "Judean Wadis, Table-Host Hospitality, and Oil Anointing",
      body: "In Judea's arid wilderness, pastoral life rotated between scarce winter-spring green shoots, limestone ravines (wadis) dropping rapidly into chilly sunless shade, and evening hospitality inside black goat-hair tents. Verse 5 smoothly shifts metaphor from Shepherd to royal Banquet Host: spreading a feast 'in the presence of my enemies' echoes ancient Near Eastern sanctuary protection—once a guest ate beside a host's table and received soothing olive oil upon dust-cracked skin (šemen, H8081), enemies outside the tent could no longer touch them without answering directly to the Host.",
    },
    faithSignificance: {
      headline: "The Valley Never Means the Shepherd Lost the Trail—It Is Where You Meet Him Face to Face",
      gospelConnection:
        "Psalm 23 reaches its full radiance in John 10:11 and Hebrews 13:20. Our Good Shepherd did not shout directions safely from heaven's hilltop—He stepped physically down into the deepest canyon of ṣalmāweṯ, absorbed death's sting Himself, and walked straight back out carrying His flock home into an overflowing banquet.",
      whyItMatters:
        "We often assume painful valleys prove we wandered outside God's will. Psalm 23's geography calmly corrects that lie: notice verse 3 leads on 'paths of righteousness,' and verse 4 runs right through the dark canyon. Presence—not absence of shadow—defines blessedness.",
      livingApplication:
        "Pray Psalm 23 tonight watching for the exact hinge in verse 4. When you arrive at 'For You are with me,' pause in stillness for thirty seconds—moving your own fear from talking about God into whispering directly to Him.",
    },
    godCharacterRecap: {
      headline: "In Life's Darkest Ravine, Goodness and Ḥesed Hunt You All the Way Home.",
      attributes: ["Good Shepherd", "With-Us in Darkness", "Generous Host", "Relentless Pursuer"],
      summary:
        "Centered on the intimate pronoun shift 'He → YOU,' Psalm 23 reveals a Shepherd whose fierce rod, comforting staff, overflowing table, and chasing ḥesed never drop one sheep.",
    },
    quiz: [
      {
        prompt:
          "What subtle grammatical shift occurs right at the mathematical midpoint of Psalm 23 inside verse 4?",
        options: [
          "Every verb switches into past-tense lament over lost battles",
          "David addresses the sheep directly rather than speaking of Yahweh",
          "The language abruptly shifts from biblical Hebrew into imperial Aramaic",
          "Third-person description ('He leads… He restores') shifts intimately to second-person prayer ('For YOU are with me')",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Psa 23:1–4",
        explanation:
          "Dark canyons move faith from talking *about* God into intimate prayer directly *to* Him—the structural heartbeat of the entire psalm.",
      },
      {
        prompt:
          "How does knowing the forceful range of Hebrew rāḏap̄ (H7291) reshape English 'follow' in Psalm 23:6?",
        options: [
          "It means drifting cautiously far behind at a polite distance",
          "It refers exclusively to sheep retreating back toward dry pastures",
          "It describes active, relentless pursuit—goodness and ḥesed literally chasing the believer down every day",
          "It forbids dwelling near Jerusalem's temple courtyard",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Psa 23:6; Exod 14:8",
        explanation:
          "Using the same pursuit verb applied to armies chasing foes flips fear inside out: God's faithful love tirelessly tracks His children home.",
      },
      {
        prompt:
          "What dual significance lives inside the two ancient shepherd tools named in Psalm 23:4 (šēḇeṭ and mišʿeneṯ)?",
        options: [
          "A heavy defensive club deterring predators paired with a guiding staff steadying and rescuing stumbling sheep",
          "Two identical measuring sticks used for taxing harvested barley",
          "A bronze trumpet and silver bowl carried exclusively by temple priests",
          "Farming sickles borrowed from seasonal wheat reapers",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Psa 23:4; John 10:11",
        explanation:
          "Both fierce protection and tender guidance belong to the Good Shepherd—giving comfort even where shadows drop darkest.",
      },
    ],
    reflectionPrompt:
      "Read Psalm 23:4 and 23:6 aloud slowly: which hits closest to what your soul needs tonight—'YOU are with me' inside a valley, or 'goodness and ḥesed pursue me'?",
  },
};
