import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 3a: Exodus & Sinai Covenant
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew & Greek unpacking,
 * inline companion BSB Scriptures, ANE & textual depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_3A: Record<string, ScholarDeepUpgrade> = {
  "sch-exo-3-ehyeh": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside four tight verses at Mount Horeb because a single dynamic Hebrew verb in Exodus 3:14 unveils the covenant Name echoed nearly 6,800 times across Scripture.",
    passages: [
      { label: "Exodus 3:12–15", bookCode: "EXO", chapter: 3, startVerse: 12, endVerse: 15 },
    ],
    discoveryHook:
      "When Moses asks for God's name at the burning bush, he expects something to carry back to skeptical slaves in Egypt—a credential Pharaoh's priests would recognize. God refuses to hand over a sterile label borrowed from abstract philosophy. Instead, He reaches straight back to His promise in verse 12 ('I will surely be with you') and turns a living, first-person Hebrew imperfect verb into His eternal Name: 'I will faithfully be who I will be.' Two sentences later, that first-person pledge locks into the third-person covenant Name YHWH—welding cosmic self-existence directly to the God of Abraham, Isaac, and Jacob.",
    wordUnpacking: [
      {
        heading: "ʾEhyeh — Dynamic Imperfect Presence, Not Frozen Essence",
        originalScript: "אֶהְיֶה אֲשֶׁר אֶהְיֶה",
        dir: "rtl",
        translit: "ʾehyeh ʾăšer ʾehyeh",
        strongs: "H1961",
        lens: "grammar",
        body: "Moses' clue sits one verse before the famous answer: in Exodus 3:12 God vows, kî-ʾehyeh ʿimmāk ('Certainly I will be with you'). Repeating the exact same first-person singular Qal imperfect form of hāyāh (H1961), Exodus 3:14 reads literally either 'I am who I am' or 'I will be who I will be'—because Hebrew imperfect verbs highlight ongoing, active engagement rather than detached, static being. Strict intellectual honesty matters here: the phrasing does affirm God's absolute independence and self-sufficiency (no creature sustains Him), yet in context it resists reduction to a cold textbook definition. God defines Himself by active covenant faithfulness—'I am the One who shows up and proves Myself faithful right alongside you.'",
      },
      {
        heading: "YHWH — The Shift From 'I Am' to 'He Is'",
        originalScript: "יְהוָה",
        dir: "rtl",
        translit: "YHWH",
        strongs: "H3068",
        lens: "structure",
        body: "Verse 15 executes a quiet, deliberate shift in person. Where God speaks of Himself in first person (ʾehyeh, 'I am / I will be'), Israel confesses Him in third person with the four-letter Tetragrammaton YHWH (H3068, historically vocalized Yahweh)—built from the archaic Northwest Semitic verb root hwy ('to be / to act / to cause to be'). In short, the Name God gives His people is the third-person echo of His own burning-bush vow. Occurring roughly 6,500–6,800 times across the Old Testament (rendered in small caps as LORD in English Bibles following ancient Jewish reading reverence for ʾĂḏōnāy), YHWH stands not as a secret password, but as an unbreakable covenant signature.",
      },
      {
        heading: "ʾĔlōhê ʾĂḇōṯêḵem — High Transcendence Meets Family Memory",
        originalScript: "אֱלֹהֵי אֲבֹתֵיכֶם",
        dir: "rtl",
        translit: "ʾĕlōhê ʾăḇōṯêḵem",
        strongs: "H430",
        lens: "grammar",
        body: "Notice how God refuses to let His self-existent Name float in the clouds away from ordinary human names. Immediately beside YHWH, verse 15 anchors the title in plural ʾĔlōhîm (H430) in construct chain: 'the God of your fathers—the God of Abraham, the God of Isaac, and the God of Jacob.' Three flawed patriarchs who wandered, stumbled, and buried loved ones now sit permanently inside God's eternal introduction. Transcendence and intimacy are never rivals in Hebrew theology; the One who needs nothing chooses to bind His reputation to a rescued family forever.",
      },
      {
        heading: "Zikrî — Remembered Name Across Every Generation",
        originalScript: "זִכְרִי לְדֹר דֹּר",
        dir: "rtl",
        translit: "ziḵrî lǝḏōr dōr",
        strongs: "H2143",
        lens: "canonical-echo",
        body: "God closes verse 15 with the rare noun zēḵer (H2143, 'memorial, remembrance'), paired with the doubled generational idiom lǝḏōr dōr ('for generation upon generation,' cf. H1755). In Hebrew, 'memorial' never means faded nostalgia; it signals active covenant invocation—calling on God's proven character in worship and crisis. Centuries later, the Septuagint rendered ʾehyeh in Exodus 3:14 as egō eimi ho ōn ('I am the One who is'). When Jesus declares in John 8:58, 'Before Abraham was born, I am' (egō eimi, G1473 + G1510), His listeners instantly catch the Horeb resonance—not merely claiming pre-existence, but speaking in the unmistakable voice of the burning bush.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 6:2–3",
        bookCode: "EXO",
        chapter: 6,
        startVerse: 2,
        endVerse: 3,
        role: "Covenant Unfolding",
        insight:
          "Explains why Horeb feels new: the patriarchs knew God as El Shaddai (promise-giver), whereas Exodus unveils the full experiential meaning of YHWH—the God who keeps promised rescue in real time.",
      },
      {
        ref: "Isaiah 43:10–13",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 10,
        endVerse: 13,
        role: "Prophetic Echo",
        insight:
          "God repeats the compact covenant formula 'I am He' (ʾănî hûʾ, LXX egō eimi) to declare unrivalled sovereignty over history and rescue—the bridge connecting Exodus 3 to John's Gospel.",
      },
      {
        ref: "John 8:56–59",
        bookCode: "JHN",
        chapter: 8,
        startVerse: 56,
        endVerse: 59,
        role: "Christological Climax",
        insight:
          "Jesus contrasts Abraham's finite birth ('came into being') with His own timeless 'I am' (egō eimi)—provoking stones because His audience heard the unambiguous Name of YHWH.",
      },
      {
        ref: "Revelation 1:4–8",
        bookCode: "REV",
        chapter: 1,
        startVerse: 4,
        endVerse: 8,
        role: "Dynamic Triad",
        insight:
          "John unpacks the Tetragrammaton's dynamic tense into a living liturgical greeting: 'Him who is, and who was, and who is to come.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Subverting Egyptian Name-Magic at the Bush",
      body: "In New Kingdom Egypt, knowing a deity's hidden secret name granted leverage—a magical handle priests recited to compel gods into protection or vengeance. In the famed myth of Isis and Ra, the aging sun-god guards his true name fiercely because speaking it transfers power to his rival. At Horeb, YHWH flips that entire worldview upside down. He neither hides His Name behind secret spells nor lets Moses manipulate Him. Instead, He discloses a verbal pledge ('I will be who I will be') that safeguards absolute divine freedom while guaranteeing faithful presence. Outside the Bible, the ninth-century BC Mesha Stele from Moab preserves one of the earliest extrabiblical inscriptions of the exact four consonants YHWH—corroborating Israel's covenant Name in real ancient stone.",
    },
    faithSignificance: {
      headline: "The Eternal 'I AM' Still Steps Into Ordinary Wilderness Roads",
      gospelConnection:
        "When Jesus takes the absolute 'I am' (egō eimi) onto His lips in John 8:58—and sends terrified disciples out with 'I am with you always' in Matthew 28:20—He unites Exodus 3:12 and 3:14 in His own person. The burning-bush God who would not be consumed by fire or silenced by empire stepped into human flesh to walk beside us.",
      whyItMatters:
        "In seasons of weakness, we often ask Moses' quiet question in verse 11: 'Who am I to do this?' God never cures anxiety by flattering our résumé; He answers our small 'Who am I?' with His steady 'I will be with you.' Our courage never depends on feeling adequate, only on who walks beside us.",
      livingApplication:
        "Today, trade one anxious 'What if I fail?' for Exodus 3:12's grammar. Write down a specific assignment or conversation that intimidates you, and pray aloud: 'ʾEhyeh—You are not watching from a distance; You will faithfully be right here with me.'",
    },
    godCharacterRecap: {
      headline: "Self-Existent Majesty Bound Tightly to Faithful, Personal Presence.",
      attributes: ["Self-Existent", "Covenant-Faithful", "Generational", "Near-to-Weakness"],
      summary:
        "Exodus 3:12–15 refuses to split God's greatness from His nearness: the eternal YHWH freely binds His Name to broken patriarchs and promises active presence to timid servants.",
    },
    quiz: [
      {
        prompt:
          "How does reading Exodus 3:14 right after Exodus 3:12 refine our understanding of ʾehyeh ʾăšer ʾehyeh (H1961)?",
        options: [
          "It proves the burning bush never spoke about Moses' actual mission",
          "It anchors the imperfect verb in active, ongoing covenant presence ('I will faithfully be with you'), alongside God's absolute self-existence",
          "It limits God's promise strictly to Mount Horeb so He could not enter Egypt",
          "It turns the Hebrew Name into a secret Egyptian incantation used to control nature",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Exod 3:12–14",
        explanation:
          "Verse 12 uses the exact same verb form (ʾehyeh, 'I will be with you'), keeping God's self-disclosure anchored in active covenant fidelity rather than detached abstraction.",
      },
      {
        prompt:
          "Why does Exodus 3:15 transition from first-person ʾehyeh to the third-person Tetragrammaton YHWH (H3068) and immediately name the patriarchs?",
        options: [
          "Because scribes combined two unrelated gods during the monarchy",
          "Because Abraham, Isaac, and Jacob refused to accept any covenant name",
          "Because Moses forgot how to pronounce first-person Hebrew verbs",
          "Because Israel confesses God in third person ('He is / acts') as the transcendent Sovereign who binds Himself personally to their family story",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Exod 3:15",
        explanation:
          "YHWH corresponds morphologically to third-person hāyāh/hwy, linking cosmic self-existence inseparably with the historical God of Abraham, Isaac, and Jacob.",
      },
      {
        prompt:
          "Why did Jesus' listeners pick up stones immediately after His statement in John 8:58 ('Before Abraham was born, I am')?",
        options: [
          "They recognized His absolute egō eimi as echoing God's covenant self-identification from Exodus 3:14 and Isaiah 43",
          "They objected to Him quoting Aramaic proverbs during a Sabbath meal",
          "They thought He claimed to be an angel sent only to Egypt",
          "They misunderstood Him as denying that Abraham had ever lived",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "John 8:56–59",
        explanation:
          "Contrasting Abraham's coming into existence with His own timeless 'I am' aligned Jesus directly with YHWH's self-disclosure in Exodus 3:14 and Isaiah 43:10–13.",
      },
    ],
    reflectionPrompt:
      "Where in your life do you catch yourself repeating Moses' 'Who am I?'—and what changes when you let God's dynamic promise, 'I will faithfully be with you,' have the last word?",
  },

  "sch-w6-exo-6-four-verbs": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Exodus 6:2–9 as one unbroken oracle because its seven 'I will' promises—peaking in four escalating rescue verbs—directly address crushed spirits too exhausted to listen.",
    passages: [
      { label: "Exodus 6:2–9", bookCode: "EXO", chapter: 6, startVerse: 2, endVerse: 9 },
    ],
    discoveryHook:
      "Moses' first meeting with Pharaoh did not spark freedom; it doubled the brick quota and turned Israel's own leaders against him. Into that crushing silence—when Israel is literally too short of breath from exhaustion to hear good news (v. 9)—God unleashes seven unconditional 'I will' promises bracketed by 'I am the LORD.' Standing at the heart are four rising redemption verbs that Jewish Passover liturgy still celebrates as the Four Cups of the Seder—making Cup Three, the Cup of Redemption, the very cup Jesus lifted at the Last Supper.",
    wordUnpacking: [
      {
        heading: "Yāṣāʾ & Nāṣal — Breaking the Grip of the Yoke",
        originalScript: "הוֹצֵאתִי · הִצַּלְתִּי",
        dir: "rtl",
        translit: "hôṣēʾṯî / hiṣṣaltî",
        strongs: "H3318",
        lens: "grammar",
        body: "Verses 6a and 6b open with two forceful Hiphil verbs using prophetic perfects (speaking of future rescue as already accomplished). First comes yāṣāʾ (H3318, 'I will bring you out')—lifting Israel physically out from underneath Egypt's crushing burden (sǝḇālôṯ, forced labor). Second comes nāṣal (H5337, 'I will snatch/deliver you')—a muscular rescue verb used elsewhere for tearing a lamb straight out of a lion's jaws (cf. Amos 3:12). Freedom is never a polite negotiation with Pharaoh; God forcefully pulls His captive family free.",
      },
      {
        heading: "Gāʾal — The Kinsman Who Pays the Ransom",
        originalScript: "וְגָאַלְתִּי",
        dir: "rtl",
        translit: "wǝgāʾaltî",
        strongs: "H1350",
        lens: "canonical-echo",
        body: "Verb three turns the corner from legal liberation to family love. Hebrew gāʾal (H1350) comes straight from Israelite kinship law (Lev 25:25; Ruth 4): a close relative (gōʾēl) who steps in to buy back impoverished kin from debt-slavery and restore their family inheritance. God does not liberate Israel as an impersonal liberator handing out passports; He claims the role of blood-relative Defender acting 'with an outstretched arm and with mighty acts of judgment.' Centuries later, Passover liturgy named Cup Three the Cup of Redemption after this exact verb—the after-dinner cup Jesus lifted in Luke 22:20 to inaugurate the New Covenant.",
      },
      {
        heading: "Lāqaḥ — Relationship as the True Goal of Rescue",
        originalScript: "וְלָקַחְתִּי",
        dir: "rtl",
        translit: "wǝlāqaḥtî",
        strongs: "H3947",
        lens: "structure",
        body: "Rescue never stops at leaving Egypt. Verb four, lāqaḥ (H3947, 'I will take you to Myself as a people'), employs the warm covenant-marriage verb for receiving a bride into one's household. Immediately follows the Bible's signature covenant formula: 'I will be your God.' Notice the architectural movement across all four verbs: extraction from slavery (yāṣāʾ) → deliverance from power (nāṣal) → kinsman redemption (gāʾal) → intimate belonging (lāqaḥ). Ending the sentence at Cup Three would miss the climax—God frees slaves specifically to make them His cherished family.",
      },
      {
        heading: "Qōṣer Rûaḥ — Why Exhausted Souls Struggle to Hear",
        originalScript: "מִקֹּצֶר רוּחַ",
        dir: "rtl",
        translit: "miqqōṣer rûaḥ",
        strongs: "H7115",
        lens: "grammar",
        body: "Right after that soaring oracle, verse 9 drops to earth with startling honesty: the Israelites 'did not listen to Moses on account of their broken spirit and cruel bondage.' The unique phrase qōṣer rûaḥ (appearing only here with H7115 + H7307) means literally 'shortness of spirit' or 'shortness of breath'—the shallow, gasping fatigue of trauma and endless disappointment. Crucially, God never scolds Israel in verse 9 or cancels a single 'I will' promise because their lungs felt too tight to cheer. His covenant oath stands on 'I am the LORD' (vv. 2, 6, 8), never on their emotional stamina.",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 25:47–49",
        bookCode: "LEV",
        chapter: 25,
        startVerse: 47,
        endVerse: 49,
        role: "Kinsman Law",
        insight:
          "Illuminates gāʾal (H1350) in everyday family law: when an Israelite falls into debt-slavery, the nearest relative holds the duty and privilege of buying them free.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "New Covenant Mirror",
        insight:
          "Replays Exodus 6's core promise—'I will be their God, and they will be My people'—now written directly onto healed hearts rather than stone.",
      },
      {
        ref: "Luke 22:19–20",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 19,
        endVerse: 20,
        role: "Cup Three Fulfilled",
        insight:
          "Taking 'the cup after supper'—traditionally Cup Three, linked to Exodus 6:6's gāʾal ('I will redeem you')—Jesus anchors the New Covenant directly inside His own shed blood.",
      },
      {
        ref: "Revelation 21:3–4",
        bookCode: "REV",
        chapter: 21,
        startVerse: 3,
        endVerse: 4,
        role: "Cup Four Horizon",
        insight:
          "The final promise ('I will take you... I will be your God') reaches absolute fulfillment when God wipes away every tear and dwells permanently with His people.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Four Cups of the Seder and Covenant-Treaty Opening",
      body: "In the Mishnah (Pesachim 10:1), first- and second-century Jewish sages formalized the Passover meal around four ritual cups of wine corresponding explicitly to the four rescue verbs of Exodus 6:6–7: Kiddush (bringing out), Maggid (delivering), Birkat HaMazon (redeeming), and Hallel (taking as His people). Although historians debate how uniform every Seder detail was before AD 70, Luke 22:17 and 22:20 explicitly record Jesus lifting distinct cups before and 'after supper'—placing the New Covenant squarely inside the after-dinner Cup of Redemption. Notice also verse 3's literary craft: Abraham, Isaac, and Jacob already knew the letters YHWH in Genesis, yet Exodus 6:3 means they had not yet witnessed its full rescuing meaning unfolded in national deliverance—just as a promise on paper differs from seeing the check clear.",
    },
    faithSignificance: {
      headline: "When Your Breath Is Too Short for Hope, God Still Keeps All Four Cups Full",
      gospelConnection:
        "Every time Christians gather around the Lord's Table, they lift Cup Three from Exodus 6:6—the Cup of Redemption bought not with silver or gold, but with Christ's blood. Even better, Jesus promised He will not drink that fruit of the vine anew until the kingdom comes (Luke 22:18), holding Cup Four open until the marriage supper of the Lamb brings His family home forever.",
      whyItMatters:
        "Disappointment often hits hardest right after a faithful step forward—just as Moses obeyed God and Israel's workload immediately doubled. Verse 9 validates the reality of qōṣer rûaḥ: deep exhaustion makes even glowing promises hard to absorb. Yet God's rescue never waits for us to muster brave emotions first; His 'I am the LORD' holds steady when we are out of breath.",
      livingApplication:
        "If a hard season has left you spiritually short of breath today, resist the guilt of pretending to feel triumphant. Simply read Exodus 6:6–7 slowly once—and borrow Christ's strength for whichever verb you need most: brought out, snatched free, redeemed, or claimed as His own.",
    },
    godCharacterRecap: {
      headline: "Our Kinsman-Redeemer Never Stops at Freedom; He Brings Us All the Way Home.",
      attributes: ["Promise-Keeper", "Outstretched-Arm", "Kinsman-Redeemer", "Patient-With-Grief"],
      summary:
        "Bracketed by 'I am the LORD,' Exodus 6:2–9 reveals a God who hears silent groans, answers trauma with seven unbroken 'I will' vows, and lifts redeemed slaves straight into His own family.",
    },
    quiz: [
      {
        prompt:
          "How do the four escalating rescue verbs of Exodus 6:6–7 clarify the ultimate purpose of God's deliverance?",
        options: [
          "They show God only wanted Israel freed from Egypt so they could become independent wanderers",
          "They prove liberation depended primarily on Israel's own military rebellion inside Goshen",
          "They progress from breaking Egypt's yoke (yāṣāʾ, nāṣal) through kinsman redemption (gāʾal) to intimate covenant belonging (lāqaḥ: 'My own people')",
          "They repeat the exact same synonym four times without adding any relational progression",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Exod 6:6–7",
        explanation:
          "Exodus 6 moves from extraction to deliverance to kinsman ransom and climaxes in belonging—God frees slaves so He can be their God and they can be His people.",
      },
      {
        prompt:
          "Which verb in Exodus 6:6 carries the family-law nuance of a close relative buying back enslaved kin—and echoes into the after-supper cup of Luke 22:20?",
        options: [
          "gāʾal (H1350, 'I will redeem you')",
          "yāṣāʾ (H3318, 'I will bring you out')",
          "nāṣal (H5337, 'I will deliver you')",
          "qāṣar (H7114, 'to be short')",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Lev 25:47–49; Luke 22:20",
        explanation:
          "Passover liturgy identifies Cup Three with gāʾal ('redeem'), making Jesus' 'cup after supper' a dramatic declaration of kinsman redemption in His own blood.",
      },
      {
        prompt:
          "What does the literal meaning of qōṣer rûaḥ (H7115 + H7307) in Exodus 6:9 reveal about God's grace toward exhausted believers?",
        options: [
          "Israel willfully mocked Moses out of comfortable Egyptian luxury",
          "Israel forgot their covenant because Moses refused to share God's name",
          "God suspended His promise permanently until Israel proved joyful faith",
          "Israel's 'shortness of spirit/breath' reflects genuine crushed exhaustion—yet God's seven 'I will' promises remain anchored solely in 'I am the LORD'",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Exod 6:8–9",
        explanation:
          "Far from revoking the oracle when weary slaves cannot yet take it in, Scripture records their breathless fatigue honestly while resting redemption entirely on YHWH's faithfulness.",
      },
    ],
    reflectionPrompt:
      "Notice that God refused to cancel one promise when Israel's lungs felt too tight to cheer. Where in your life are you carrying 'shortness of breath' right now—and how does knowing Cup Three is already paid steady your heart?",
  },

  "sch-w7-exo-12-seh": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Exodus 12:1–13 because three tight verses shift a single Hebrew noun from 'a lamb' to 'the lamb' to 'your unblemished lamb,' preaching personal faith through grammar.",
    discoveryHook:
      "Most readers race past the butcher-shop instructions in Exodus 12 to reach the midnight escape. Slow down and watch Hebrew syntax tighten like a camera lens across verses 3, 4, and 5: first šeh ('a lamb'), then haš-šeh ('the lamb'), and finally šeh tāmîm ('your unblemished lamb'—selected personally for your household). No Israelite survived the night simply because Abraham once trusted God or Moses led the camp; safety arrived only inside a doorway marked by blood—rested entirely on what God saw, never on the moral score inside the house.",
    wordUnpacking: [
      {
        heading: "Šeh → Haš-Šeh → Šeh Tāmîm — Three-Step Grammatical Zoom",
        originalScript: "שֶׂה · הַשֶּׂה · שֶׂה תָמִים",
        dir: "rtl",
        translit: "šeh / haš-šeh / šeh tāmîm",
        strongs: "H7716",
        lens: "grammar",
        body: "Track the noun šeh (H7716, a young lamb or kid from the flock) across three consecutive verses. In verse 3, it enters indefinitely—'a lamb per household.' By verse 4, the Hebrew definite article ha- locks onto it—'the lamb'—centering the family's entire meal around one specific substitute. By verse 5, possessive context and the adjective tāmîm ('unblemished/whole') sharpen it straight onto personal appropriation: 'your lamb must be an unblemished year-old male' (cf. lāḵem in v. 3, 'for yourselves'). Hebrew grammar quietly refuses secondhand religion: the question is never whether a lamb exists in the village, but whether it shelters your home.",
      },
      {
        heading: "Tāmîm — Wholeness Fit for a Holy Substitute",
        originalScript: "תָּמִים",
        dir: "rtl",
        translit: "tāmîm",
        strongs: "H8549",
        lens: "canonical-echo",
        body: "The adjective tāmîm (H8549) means 'complete, whole, sound, without defect'—the exact word God spoke to Abraham ('walk before Me and be blameless,' Gen 17:1) and the standard governing every Levitical offering (Lev 1:3). Because Israel had no spotless righteousness of its own, the substitute had to bear the wholeness the family lacked. Four full days elapsed between selection on Nisan 10 and slaughter at twilight on Nisan 14 (v. 6)—mirroring how Jesus entered Jerusalem on Palm Sunday and underwent relentless public inspection before the Cross, emerging wholly 'unblemished and spotless' (1 Pet 1:19).",
      },
      {
        heading: "Rōʾš Ḥŏḏāšîm — Redemption Resets the Calendar",
        originalScript: "רֹאשׁ חֳדָשִׁים",
        dir: "rtl",
        translit: "rōʾš ḥŏḏāšîm",
        strongs: "H7218",
        lens: "structure",
        body: "Before God mentions blood or bitter herbs, verse 2 drops a chronological shockwave: 'This month is the beginning (rōʾš, H7218, literally head) of months for you; it shall be the first month of your year.' Israel already possessed an autumn agricultural calendar, yet salvation literally re-zeroes time. From that midnight onward, every birthday, planting season, and festival measured history from the lamb's rescue—a fitting prelude to how the risen Christ splits human calendars into before and after grace.",
      },
      {
        heading: "Dām + ʾÔṯ — The Sign God Sees on the Doorframe",
        originalScript: "דָּם · אֹת",
        dir: "rtl",
        translit: "dām / ʾōṯ",
        strongs: "H1818",
        lens: "grammar",
        body: "Verse 13 names the blood (dām, H1818) an ʾōṯ (H226, 'sign' or covenant token—the exact noun used for Genesis 9's rainbow and Genesis 17's circumcision). Look closely at the subject of the verb in that promise: God does not say, 'When you feel deeply moved by the blood' or 'When I inspect how worthy the family inside has been.' He promises, 'When I see the blood, I will pass over you.' Assurance rests on the objective eyes of God looking straight at the accepted sacrifice—a quiet lifeline whenever human conscience trembles.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 22:7–8",
        bookCode: "GEN",
        chapter: 22,
        startVerse: 7,
        endVerse: 8,
        role: "Seed Promise",
        insight:
          "Uses the identical Hebrew noun šeh (H7716) on Mount Moriah: 'Where is the lamb?'—'God Himself will provide the lamb.' Exodus 12 turns Abraham's promise into a household door.",
      },
      {
        ref: "John 1:29",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 29,
        endVerse: 29,
        role: "Baptist's Reveal",
        insight:
          "John scales the Passover lens from one family to the whole cosmos: 'Look, the Lamb (Amnos, G286) of God, who takes away the sin of the world!'",
      },
      {
        ref: "1 Peter 1:18–20",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 18,
        endVerse: 20,
        role: "Spotless Fulfillment",
        insight:
          "Directly transfers tāmîm ('unblemished') to Christ's precious blood—our ransom out of empty heritage into living hope.",
      },
      {
        ref: "1 Corinthians 5:7",
        bookCode: "1CO",
        chapter: 5,
        startVerse: 7,
        endVerse: 7,
        role: "New Exodus Meal",
        insight:
          "Paul explicitly identifies Jesus as 'our Passover lamb' already sacrificed, turning every believer's life into an ongoing Feast of Unleavened Bread.",
      },
    ],
    ancientWorldDepth: {
      headline: "Public Defiance Against Egypt's Sacred Flocks",
      body: "Keeping a live male lamb or goat tethered inside an Israelite courtyard for four straight days (Nisan 10–14) was anything but discreet. Across Egypt, rams were prized sacred emblems tied closely to Amun-Ra and Khnum, and slaughtering sheep publicly risked outrage from Egyptian neighbors (recall Moses' warning in Exod 8:26). Meanwhile, the instruction to eat roasted meat 'fully dressed for travel, with your sandals on your feet' (v. 11) turned dinner into an act of defiant faith: slaves ate in freedom's uniform while still physically inside Pharaoh's borders. Later, in Exodus 12:46, the added stipulation 'do not break any of its bones' finds poignant fulfillment beside the Cross in John 19:33–36.",
    },
    faithSignificance: {
      headline: "God Does Not Inspect Your Worthiness Inside—He Looks Straight at the Blood Outside",
      gospelConnection:
        "Exodus 12:3–13 traces the exact path of saving faith from head knowledge to living trust. Knowing 'a lamb' exists changes nothing; even admiring 'the lamb' at a neighbor's gate leaves a door unmarked. Redemption dawns when Christ becomes 'my unblemished Lamb'—and His blood rests over every failure of my house.",
      whyItMatters:
        "Many sincere believers stay trapped in quiet panic because they assume God's protection hinges on how calm, clean, or brave they feel inside the house. Yet on Passover night, trembling families and confident families slept equally safe under the very same crimson lintel. Your security rests on His verdict over Christ's blood, never on your oscillating mood.",
      livingApplication:
        "When guilt whispers that your household or heart is too flawed to be safe with God, answer back aloud with Exodus 12:13: 'He did not say, When I inspect your record. He said, When I see the blood.' Rest there tonight.",
    },
    godCharacterRecap: {
      headline: "The God Who Resets History Around One Unblemished Substitute.",
      attributes: ["Calendar-Restarter", "Substitute-Provider", "Blood-Seer", "Household-Saver"],
      summary:
        "From Nisan 1's brand-new year to Nisan 14's crimson sign, Exodus 12:1–13 reveals a God whose mercy rests wholly on the flawless Lamb He Himself provides.",
    },
    quiz: [
      {
        prompt:
          "What grammatical progression unfolds across Hebrew šeh (H7716) in Exodus 12:3–5?",
        options: [
          "Indefinite 'a lamb' (v. 3) → definite 'the lamb' (v. 4) → personal 'your unblemished lamb' (v. 5), moving salvation from general to personal",
          "Plural 'herds' → singular 'bull' → abstract 'prayer', showing animal sacrifice disappearing immediately",
          "Past tense → future tense → imperative, signaling a ritual postponed until Solomon's temple",
          "Egyptian loanword → Aramaic idiom → Greek title, proving foreign origin of the feast",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Exod 12:3–5",
        explanation:
          "The three-step zoom underscores personal appropriation: each household had to shelter directly beneath its own unblemished substitute.",
      },
      {
        prompt:
          "How does Exodus 12:13 define the exact ground on which an Israelite household escaped judgment that night?",
        options: [
          "The spotless moral consistency of every family member inside",
          "The Egyptian army's voluntary treaty with Goshen's elders",
          "God's own sight of the covenant blood sign ('When I see the blood, I will pass over you')",
          "Locking wooden doors tightly enough to keep out every messenger",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Exod 12:13",
        explanation:
          "Safety rested solely on God seeing the accepted blood sign (ʾōṯ, H226) on the doorframe—never on human merit inside.",
      },
      {
        prompt:
          "Which earlier Genesis scene uses the exact Hebrew noun šeh (H7716) to plant the seed that blossoms in Exodus 12 and John 1:29?",
        options: [
          "Genesis 11:3 (bricks at Babel)",
          "Genesis 22:7–8 ('Where is the lamb?' — 'God Himself will provide the lamb')",
          "Genesis 4:3 (Cain's grain offering)",
          "Genesis 41:18 (Pharaoh's seven cows)",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Gen 22:7–8; John 1:29",
        explanation:
          "Scripture threads šeh seamlessly from Moriah's single substitute (Gen 22) to Goshen's household lamb (Exod 12) to the cosmic Lamb of God (John 1:29).",
      },
    ],
    reflectionPrompt:
      "Honest heart check: Has Jesus moved in your life from 'a Lamb' people preach about—or 'the Lamb' of theology—to 'my unblemished Lamb' whose blood defines my safety and starts my calendar fresh?",
  },

  "sch-exo-12-pasach": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We compare two surgical Hebrew verbs in Exodus 12:12–14 and 12:23—illuminated by Isaiah 31:5—to replace a cold 'skip past' image with God personally guarding the door.",
    passages: [
      { label: "Exodus 12:12–14", bookCode: "EXO", chapter: 12, startVerse: 12, endVerse: 14 },
      { label: "Exodus 12:21–23", bookCode: "EXO", chapter: 12, startVerse: 21, endVerse: 23 },
    ],
    discoveryHook:
      "Most English readers picture Passover as an angel hurrying down a dark street, glancing at red paint, and lightly skipping over marked doors. Put Exodus 12:23 under a Hebrew lens and a far warmer, fiercer scene leaps off the page. Two completely different verbs drive that verse: God passes through Egypt in judgment (ʿāḇar), yet He personally shields over the blood-marked doorway (pāsaḥ)—blocking the destroyer from stepping across the threshold. Five centuries later, Isaiah 31:5 paints that exact verb with birds hovering protectively over a threatened nest.",
    wordUnpacking: [
      {
        heading: "Pāsaḥ — Protecting Thresholds, Not Merely Skipping Past",
        originalScript: "וּפָסַח יְהוָה עַל־הַפֶּתַח",
        dir: "rtl",
        translit: "ûp̄āsaḥ YHWH ʿal-happetaḥ",
        strongs: "H6452",
        lens: "grammar",
        body: "Hebrew pāsaḥ (H6452) occurs only seven times in the Old Testament—three right here in Exodus 12 (vv. 13, 23, 27), twice for Mephibosheth's limp / limping dance (2 Sam 4:4; 1 Kgs 18:21, 26), and once in the priceless lexical key of Isaiah 31:5. Some lexicographers note the verb can picture 'halting / standing over' or 'shielding protectively' (rather than merely jumping past), a nuance confirmed decisively by what follows in verse 23: 'and He will not allow the destroyer to enter your houses.' Honest exegesis recognizes both senses stay harmonious—God spares the doorway precisely by taking His personal stand over it.",
      },
      {
        heading: "ʿĀḇar vs. Pāsaḥ — Two Distinct Actions on One Midnight",
        originalScript: "וְעָבַרְתִּי · וּפָסַחְתִּי",
        dir: "rtl",
        translit: "wǝʿāḇartî / ûp̄āsaḥtî",
        strongs: "H5674",
        lens: "structure",
        body: "Exodus 12:12–13 and 12:23 deliberately separate two Hebrew verbs that sound almost interchangeable in casual English. For executing judgment against Pharaoh and 'all the gods of Egypt,' Moses uses ʿāḇar (H5674, 'pass through, cross over'). For Israel's blood-marked homes, Moses switches sharply to pāsaḥ (H6452). That lexical contrast keeps grace unmistakably sharp: Egypt meets justice walking through the streets; Israel meets YHWH Himself pausing directly at the doorway (petaḥ, H6607) to hold death at bay.",
      },
      {
        heading: "Hammašḥîṯ — Who Keeps the Destroyer Out?",
        originalScript: "הַמַּשְׁחִית",
        dir: "rtl",
        translit: "hammašḥîṯ",
        strongs: "H7843",
        lens: "grammar",
        body: "The Hiphil participle hammašḥîṯ (H7843, 'the destroyer') derives from the exact root describing creation ruined by violence before the Flood (Gen 6:11–13) and Sodom's overthrow (Gen 19:13). Notice that Israel never has to bar the wooden door with bronze bolts or wave torches to scare death away. The grammatical subject blocking entry is unequivocally YHWH ('He will not allow...'). Every blood-stained doorframe becomes a tiny sanctuary defended personally by the Almighty—a dramatic echo of the flaming threshold protecting Eden, now turned inside out to protect sinners inside.",
      },
      {
        heading: "Pesaḥ & Zikkārôn — A Permanent Feast of Remembering",
        originalScript: "פֶּסַח · זִכָּרוֹן",
        dir: "rtl",
        translit: "pesaḥ / zikkārôn",
        strongs: "H6453",
        lens: "canonical-echo",
        body: "From the verb pāsaḥ grows the timeless noun Pesaḥ (H6453, 'Passover'), which verse 14 establishes as a zikkārôn ('memorial, active remembrance') forever. Notice how Exodus 12:22 brings hyssop—a humble desert herb growing straight out of stone walls—to apply the lamb's blood to lintel and doorposts (forming a quiet cross-like smear across the top and both sides). Centuries later, Psalm 51:7 prays, 'Cleanse me with hyssop,' and John 19:29 lifts a hyssop stalk right beside the dying true Passover Lamb—showing God still welcomes trembling hands drawing near under mercy.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 31:5",
        bookCode: "ISA",
        chapter: 31,
        startVerse: 5,
        endVerse: 5,
        role: "Lexical Key",
        insight:
          "Pairs pāsaḥ (H6452) explicitly with protective mother birds hovering overhead—'shielding, He will deliver; passing over (pāsaḥ), He will rescue.'",
      },
      {
        ref: "Exodus 12:26–27",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 26,
        endVerse: 27,
        role: "Generational Catechism",
        insight:
          "Teaches children to read Pesaḥ as active deliverance: the LORD spared our homes while judging Egypt's idols—turning kitchen tables into classrooms of grace.",
      },
      {
        ref: "Hebrews 11:28",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 28,
        endVerse: 28,
        role: "Faith at the Threshold",
        insight:
          "Interprets Moses keeping Passover and sprinkling blood as bold faith specifically 'so that the destroyer of the firstborn would not touch Israel's firstborn.'",
      },
      {
        ref: "John 10:9–10",
        bookCode: "JHN",
        chapter: 10,
        startVerse: 9,
        endVerse: 10,
        role: "The Living Door",
        insight:
          "Jesus steps straight into the shepherd's doorway metaphor: 'I am the gate'—blocking the thief who comes to destroy while sheltering His flock safely inside.",
      },
    ],
    ancientWorldDepth: {
      headline: "Judgment Against 'All the Gods of Egypt'",
      body: "Verse 12 explicitly reveals the cosmic stakes behind the tenth plague: 'I will execute judgment against all the gods of Egypt.' In Egyptian royal ideology, Pharaoh himself was revered as the living Horus, divine son of Ra whose firstborn heir guaranteed eternal cosmic stability (Maʿat) on the throne. By striking Egypt's firstborn—from palace throne to prison cell (Exod 12:29)—while hovering personally over slave doorways in Goshen, YHWH exposed Pharaoh's total powerlessness to protect even his own house. Archaeological finds of painted doorways and apotropaic protective amulets across Egypt show families routinely sought magic protection over thresholds; Israel used zero spells, relying solely on the blood of a sacrificed lamb and YHWH standing guard.",
    },
    faithSignificance: {
      headline: "Covered by Christ, You Were Never Barely Skipped—You Are Personally Shielded",
      gospelConnection:
        "Too many Christians carry a fragile picture of Calvary—as though justice barely missed them by accident. Exodus 12:23 and Isaiah 31:5 repaint the Cross in blazing warmth: God did not turn His head away from your home. In Christ, our Passover Lamb and Living Door (John 10:9), God Himself steps directly across your threshold, absorbs judgment, and refuses permission to the destroyer.",
      whyItMatters:
        "When spiritual attack, grief, or accusing thoughts rattle the doorknob at midnight, it matters whether you believe God merely 'skipped over' you once long ago or actively hovers over you like a fierce sheltering bird. Protection anchored in Christ's blood is active, personal, and unbreachable.",
      livingApplication:
        "Before sleeping tonight, picture Jesus not merely glancing at your life from a distance, but standing personally at the threshold of your household and mind. Pray Exodus 12:23 in simple trust: 'Lord, You are my doorway guard—nothing You refuse may cross inside.'",
    },
    godCharacterRecap: {
      headline: "YHWH Stands Guard Between Judgment and Every Blood-Marked Door.",
      attributes: ["Shielding-Pāsaḥ", "Idol-Judge", "Door-Guardian", "Active-Mercy"],
      summary:
        "Contrasting ʿāḇar (passing through in justice) with pāsaḥ (hovering protectively over the doorway), Exodus 12 reveals a God who personally defends the fragile homes sheltering under the Lamb.",
    },
    quiz: [
      {
        prompt:
          "How does Isaiah 31:5 decisively illuminate the Hebrew verb pāsaḥ (H6452) in Exodus 12:23?",
        options: [
          "It narrows the verb strictly to marching in a military parade outside city walls",
          "It suggests Israel built high stone towers to escape the plague on their own",
          "It turns Passover into a harvest festival unrelated to divine protection",
          "It pairs pāsaḥ with hovering mother birds shielding their young, revealing active protective guarding—not merely casually skipping past",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Isa 31:5",
        explanation:
          "Isaiah 31:5's hovering-bird parallel matches Exodus 12:23's promise that YHWH stands at the doorway and will not permit the destroyer to enter.",
      },
      {
        prompt:
          "Why does Exodus 12:12–13 and 12:23 deliberately separate the verbs ʿāḇar (H5674) and pāsaḥ (H6452)?",
        options: [
          "To satisfy poetic rhyme with the Egyptian word for river reeds",
          "To distinguish God passing through Egypt in judicial judgment (ʿāḇar) from His protective hovering over blood-marked homes (pāsaḥ)",
          "To show two rival deities divided Egypt between them during the night",
          "To indicate that Israel had already crossed the Red Sea before midnight",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Exod 12:12–13, 23",
        explanation:
          "Separating the two verbs draws a crystal-clear line between judgment sweeping through Egypt and active covenant shelter granted to marked homes.",
      },
      {
        prompt:
          "Who or what actively stops hammašḥîṯ ('the destroyer', H7843) from entering Israelite houses in Exodus 12:23?",
        options: [
          "The elders standing watch all night holding bronze swords",
          "A thick layer of Egyptian magical charms hung beside the lintel",
          "YHWH Himself, who stands at the blood-marked doorway and refuses permission to enter",
          "The smoke billowing up from roasting bitter herbs inside",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Exod 12:23; John 10:9",
        explanation:
          "Israel supplies zero armed defense; YHWH personally guards the threshold, anticipating Jesus declaring 'I am the gate' who blocks the destroyer.",
      },
    ],
    reflectionPrompt:
      "How does trading the cold mental image of God 'skipping past' your house for the Isaiah 31:5 picture of Him hovering protectively over your doorway reshape how you pray when fear knocks?",
  },

  "sch-exo-15-ozzi": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine the opening six verses of Israel's oldest victory hymn (Exodus 15:1–6), where archaic Hebrew poetry coins a line echoed across a thousand years of Scripture.",
    discoveryHook:
      "Barely dry on the eastern shore of the sea, Israel does not write a law code or draft a constitution—they erupt into song. Hebrew linguists treasure the Song of the Sea (ʿĀz Yāšîr) for its unmistakable Late Bronze Age poetic fingerprints: terse compressed lines, archaic pronoun endings, and the Bible's very first appearance of Yāh—the jubilant short Name echoing inside every 'Hallelujah!' Right at verse 2 sits a golden sentence quoted nearly verbatim in Isaiah 12:2 and Psalm 118:14: 'Yāh is my strength and my song, and He has become my yǝšûʿāh—my salvation.'",
    wordUnpacking: [
      {
        heading: "ʿOzzî wǝZimrāṯ — Strength, Song, and Warrior-Protection",
        originalScript: "עָזִּי וְזִמְרָת יָהּ",
        dir: "rtl",
        translit: "ʿozzî wǝzimrāṯ Yāh",
        strongs: "H5797",
        lens: "grammar",
        body: "Hebrew ʿōz (H5797) means 'strength, might, unyielding refuge.' Immediately beside it stands the rare noun zimrāṯ (H2176, occurring only three times in Scripture—here, Isa 12:2, and Ps 118:14), notably missing the expected first-person suffix -î ('my'), a poetic archaism later smoothed by the Samaritan Pentateuch. Intriguingly, comparative Semitic scholars observe a rich double echo: in classical Hebrew zimrāṯ evokes 'song/melody,' while Ugaritic cognate ḏmr means 'strength/protection'—explaining why the Septuagint rendered it 'helper and protector.' Crucially, Israel does not sing 'God gave me a song.' They sing, 'Yāh IS my strength and my song.'",
      },
      {
        heading: "Yāh — The First Joyful Pulse of 'Hallelujah'",
        originalScript: "יָהּ",
        dir: "rtl",
        translit: "Yāh",
        strongs: "H3050",
        lens: "structure",
        body: "Here in Exodus 15:2 rings the very first occurrence of Yāh (H3050) in the entire Bible—the poetic shortened form of the covenant Name YHWH. Appearing 48 times across Scripture (nearly always inside ecstatic hymns and Psalms), Yāh powers the universal cry halǝlû-Yāh ('Praise Yāh!'). Placing this compressed burst of joy inside the opening breath of Israel's national worship shows that liturgy was born at a rescue site—exhaled by astonished ex-slaves staring across calm water.",
      },
      {
        heading: "Yǝšûʿāh — The Root That Names Salvation (and Jesus)",
        originalScript: "לִישׁוּעָה",
        dir: "rtl",
        translit: "lîšûʿāh",
        strongs: "H3444",
        lens: "canonical-echo",
        body: "Hebrew yǝšûʿāh (H3444, 'salvation, deliverance, wide-open rescue') springs from the root y-š-ʿ—the exact consonantal root behind the Hebrew name Yēšûaʿ (Joshua / Jesus, cf. Matt 1:21: 'He will save His people'). Notice the verb paired with it: wayǝhî-lî ('He has become for me salvation'). Salvation is not a detached product handed down from heaven; God Himself becomes our deliverance. Later, when Isaiah 12:2 predicts a New Exodus, it quotes this line verbatim, and Psalm 118:14 carries it onto Passover pilgrims' lips entering Jerusalem during Jesus' final week.",
      },
      {
        heading: "ʾĂnawēhû — From Personal Rescue to Generational Praise",
        originalScript: "זֶה אֵלִי וְאַנְוֵהוּ",
        dir: "rtl",
        translit: "zeh ʾēlî wǝʾanwēhû",
        strongs: "H5115",
        lens: "grammar",
        body: "Watch the intimate two-step ladder closing verse 2: 'This is MY God, and I will praise Him (wǝʾanwēhû, H5115); my FATHER'S God, and I will exalt Him.' Scholars savor the rare verb nāwāh (H5115, occurring only twice in Scripture), which some connect with nāweh ('habitation/beautify')—yielding 'I will make Him a beautiful dwelling / adorn Him in praise,' a subtle preview of the Tabernacle still ten chapters away! And moving from 'my God' to 'my father's God' prevents faith from becoming either purely private or merely borrowed tradition: personal rescue joins hands straight into ancestral covenant memory.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 12:2–3",
        bookCode: "ISA",
        chapter: 12,
        startVerse: 2,
        endVerse: 3,
        role: "New Exodus Chorus",
        insight:
          "Quotes Exodus 15:2 nearly word for word—adding the full double Name 'Yāh YHWH'—as redeemed exiles joyfully draw water from the wells of yǝšûʿāh.",
      },
      {
        ref: "Psalm 118:14–16",
        bookCode: "PSA",
        chapter: 118,
        startVerse: 14,
        endVerse: 16,
        role: "Passover Hallel",
        insight:
          "Part of the Great Hallel sung at every Passover (and on the night of the Last Supper, Matt 26:30), reviving Exodus 15:2 and 15:6's 'right hand of the LORD.'",
      },
      {
        ref: "Habakkuk 3:18–19",
        bookCode: "HAB",
        chapter: 3,
        startVerse: 18,
        endVerse: 19,
        role: "Song in the Drought",
        insight:
          "Even when figs fail and stalls stand empty, the prophet steals Exodus 15's exact faith stance: 'the Sovereign LORD is my strength' and joy.",
      },
      {
        ref: "Revelation 15:2–4",
        bookCode: "REV",
        chapter: 15,
        startVerse: 2,
        endVerse: 4,
        role: "Heaven's Finale",
        insight:
          "Beside a sea of glass mixed with fire, victorious saints sing 'the song of Moses... and of the Lamb'—bringing Israel's earliest beach hymn straight into eternity.",
      },
    ],
    ancientWorldDepth: {
      headline: "Archaic Hebrew Poetry Meets Ancient Sea-Victory Hymns",
      body: "Ever since the pioneering linguistic studies of William F. Albright and Frank Moore Cross, scholars have noted that Exodus 15 preserves remarkably ancient Northwest Semitic poetic features—rare shortened verbal preterites, archaic -mô pronominal endings (later in vv. 5, 7, 9), and staircase parallelism closely resembling Late Bronze Age Ugaritic poetry (14th–13th century BC). Notice, however, the radical theological twist in verse 3: 'The LORD is a warrior; the LORD is His name.' Ancient Near Eastern warrior hymns celebrated bloody kings boasting of their own iron chariots and endless conquests; Israel's first warrior hymn praises a God who fights with His right hand against the most terrifying chariot corps on earth—so freed slaves never have to trust in bronze again.",
    },
    faithSignificance: {
      headline: "God Does Not Merely Hand You a Song—He Becomes Your Strength, Melody, and Salvation",
      gospelConnection:
        "Every time the church sings around Easter or Heaven opens in Revelation 15:3, it revives Moses' dawn chorus—now fused seamlessly with the Lamb. Because yǝšûʿāh echoes straight into the Name of Jesus, saying 'He has become my salvation' turns Exodus 15:2 into a crystal-clear confession of the risen Christ.",
      whyItMatters:
        "When joy disappears, we often treat God like a cosmic vending machine: 'Lord, hand me some strength and hand me a happier song so I can cope.' Exodus 15:2 invites a deeper anchor. Circumstances shift like sea tides, chariots vanish, and our own singing voice cracks—yet when YHWH Himself is your strength, song, and salvation, nothing can confiscate the melody.",
      livingApplication:
        "Memorize the core line of Exodus 15:2 in one breath today: 'The LORD is my strength and my song, and He has become my salvation.' Whisper it first thing tomorrow before opening your newsfeed or inbox—before a single problem writes today's lyrics.",
    },
    godCharacterRecap: {
      headline: "Our Warrior-Deliverer Is Not Just the Giver of Victory—He Is Our Very Song.",
      attributes: ["Strength-&-Song", "Yāh-Deliverer", "Salvation-Yǝšûʿāh", "Generational-God"],
      summary:
        "In archaic poetry echoing from the Red Sea straight to Revelation's crystal sea, Exodus 15:1–6 unveils YHWH as the incomparable warrior whose right hand saves—and becomes His people's everlasting hymn.",
    },
    quiz: [
      {
        prompt:
          "Which textual clue helps explain why the Septuagint renders Hebrew zimrāṯ (H2176) in Exodus 15:2 as 'protector' rather than strictly 'song'?",
        options: [
          "The Greek translators accidentally misread Hebrew water imagery",
          "Comparative Semitic evidence (such as Ugaritic ḏmr) preserves a rich cognate meaning 'strength/protection' alongside Hebrew 'song/melody'",
          "The Masoretic Text omits Exodus 15:2 from all ancient codices",
          "Later prophets banned musical singing inside Israel's Temple",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Exod 15:2",
        explanation:
          "Recognizing the archaic Semitic double nuance reveals both musical joy and warrior protection living together inside zimrāṯ.",
      },
      {
        prompt:
          "Which two Old Testament passages quote Exodus 15:2 ('my strength and song... my salvation') nearly verbatim across later centuries?",
        options: [
          "Isaiah 12:2 and Psalm 118:14",
          "Proverbs 3:5 and Ecclesiastes 1:2",
          "Ruth 1:16 and Esther 4:14",
          "Amos 5:24 and Obadiah 1:15",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Isa 12:2; Ps 118:14",
        explanation:
          "Both Isaiah's New Exodus vision and the Passover Hallel psalm revive the Red Sea hymn verbatim, keeping yǝšûʿāh ringing toward Christ.",
      },
      {
        prompt:
          "What theological significance shines through the pairing 'my God... my father's God' at the close of Exodus 15:2?",
        options: [
          "It implies Abraham's generation worshipped a completely different deity",
          "It argues that private faith requires rejecting ancestral Scripture",
          "It restricts YHWH's salvation solely to Moses' immediate family line",
          "It fuses personal experience of rescue directly with covenant continuity across generations",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Exod 15:2",
        explanation:
          "First-person rescue ('my God') anchors itself immediately inside the faithful legacy of the patriarchs ('my father's God').",
      },
    ],
    reflectionPrompt:
      "What shifts in your worship when you stop merely asking God to give you strength or a joyful mood—and begin trusting that He Himself is your strength, song, and salvation?",
  },

  "sch-exo-19-segullah": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine Exodus 19:3–6 closely because God defines rescued slaves as His royal heirloom treasure before uttering a single syllable of the Ten Commandments.",
    discoveryHook:
      "Open most people's mental map of Mount Sinai and they picture thunder, stone rules, and rigid demands first. Check the chapter numbers: Exodus 20's Ten Commandments never appear until God spends Exodus 19:4–6 showering freed slaves with grace-identity. First, He reminds them how He lifted them on eagles' wings to Himself. Then—borrowing rare royal palace vocabulary—He names them His sǝgullāh, His private heirloom chest, and commissions the entire nation as a kingdom of priests mediating light to the whole earth.",
    wordUnpacking: [
      {
        heading: "Sǝgullāh — A King's Private Heirloom Chest",
        originalScript: "סְגֻלָּה",
        dir: "rtl",
        translit: "sǝgullāh",
        strongs: "H5459",
        lens: "grammar",
        body: "Appearing only eight times in the Old Testament (including Deut 7:6; Mal 3:17; 1 Chr 29:3), sǝgullāh (H5459) does not describe public state wealth managed by bureaucrats. In Akkadian royal letters from Alalakh and Ugaritic diplomacy (sikiltu / sglt), the term designates a monarch's private, personally guarded treasure chest—distinct from ordinary tax revenue. Calling battered ex-slaves His sǝgullāh proves God's covenant affection never rests on military size, wealth, or pedigree, but strictly on the King's choosing delight.",
      },
      {
        heading: "Šāmōaʿ Tišmǝʿû — Wholehearted Covenant Listening",
        originalScript: "שָׁמוֹעַ תִּשְׁמְעוּ",
        dir: "rtl",
        translit: "šāmōaʿ tišmǝʿû",
        strongs: "H8085",
        lens: "structure",
        body: "Notice the emphatic Hebrew infinitive absolute paired with its finite verb in verse 5: šāmōaʿ tišmǝʿû ('if hearing you will truly hear / obey My voice,' H8085). Crucially, it comes after verse 4's indicative grace ('You saw what I did... and brought you to Myself'). Obedience never earns the rescue; obedience is how rescued people live inside a covenant already purchased by eagles'-wing mercy. Notice also the startling 'for' clause closing verse 5: 'for the whole earth is Mine'—God singles Israel out precisely because every nation already belongs to Him.",
      },
      {
        heading: "Mamlekeṯ Kōhănîm — Every Citizen a Mediator",
        originalScript: "מַמְלֶכֶת כֹּהֲנִים",
        dir: "rtl",
        translit: "mamlekeṯ kōhănîm",
        strongs: "H4467",
        lens: "canonical-echo",
        body: "Joining mamlāḵāh ('kingdom/royalty,' H4467) and kōhēn ('priest,' H3548) creates an audacious job description: Israel as a whole nation is called to act as priests standing between God and the watching gôyîm ('nations,' H1471). A priest does not hoard God behind locked curtains; a priest represents God's heart to outsiders and lifts outsiders' needs back to God. Later, 1 Peter 2:9 and Revelation 1:6 transfer this exact Sinai title straight onto the multi-ethnic church—turning Abraham's promise ('all families blessed') into daily mission.",
      },
      {
        heading: "Gôy Qāḏôš — Distinct So the World Can See",
        originalScript: "גּוֹי קָדוֹשׁ",
        dir: "rtl",
        translit: "gôy qāḏôš",
        strongs: "H6918",
        lens: "grammar",
        body: "The phrase gôy qāḏôš ('a holy nation,' H1471 + H6918) defines holiness not as smug isolation, but as radiant distinction in service of God's purpose. Just as qāḏôš means 'set apart for exclusive royal use,' Israel's diet, justice, Sabbath rest, and mercy toward immigrants were meant to spark curiosity across watching empires (cf. Deut 4:6–8). Chosenness never licenses arrogance; being set apart exists solely so the King's unmistakable goodness becomes visible on earth.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 7:6–8",
        bookCode: "DEU",
        chapter: 7,
        startVerse: 6,
        endVerse: 8,
        role: "Grace Guardrail",
        insight:
          "Reuses sǝgullāh (H5459) while stripping away pride: God chose Israel not because they were larger or better than other nations, but purely 'because the LORD loved you.'",
      },
      {
        ref: "Malachi 3:16–18",
        bookCode: "MAL",
        chapter: 3,
        startVerse: 16,
        endVerse: 18,
        role: "Remnant Jewel",
        insight:
          "Even after exile and brokenness, God promises a faithful remnant will still be His sǝgullāh ('treasured possession') on the day He acts.",
      },
      {
        ref: "1 Peter 2:9–10",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 9,
        endVerse: 10,
        role: "Royal Priesthood",
        insight:
          "Quotes Exodus 19:5–6 directly through the Greek Septuagint—calling believers a 'royal priesthood' (basileion hierateuma, cf. G934) and 'a people for God's own possession' so they may proclaim His praises.",
      },
      {
        ref: "Revelation 1:5–6",
        bookCode: "REV",
        chapter: 1,
        startVerse: 5,
        endVerse: 6,
        role: "Christ's Commission",
        insight:
          "Declares that Jesus—who loves us and freed us by His blood—has already made us 'a kingdom, priests to serve His God and Father.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Suzerain-Vassal Treaties Turned Into Royal Adoption",
      body: "Hittite and Late Bronze Age suzerain-vassal treaties excavated at Boghazköy follow a recognizable diplomatic rhythm: historical prologue ('Here is how the Great King rescued you') before covenant stipulations ('Here is how loyal allies live'). Exodus 19 mirrors that exact ancient grammar—with one stunning twist. Imperial treaties used 'my private treasure' (Ugaritic sglt, Akkadian sikiltu) as a lever over loyal tributary kings who paid handsome tribute. YHWH speaks that title over penniless former brick-makers, and adds 'I carried you on eagles' wings and brought you to Myself' (v. 4)—replacing cold palace taxes with tender parental devotion.",
    },
    faithSignificance: {
      headline: "Grace Identity Always Precedes Obedience—and Never Ends in Isolation",
      gospelConnection:
        "Christ fulfills Sinai's sequence perfectly: He does not hand us a ladder of rules and promise treasure once we climb it. First He carries us on Calvary's wings and frees us by His blood (Rev 1:5). Only then does He hand us our royal-priestly vocation in 1 Peter 2:9—cherished sǝgullāh sent straight back into neighborhoods, workplaces, and nations.",
      whyItMatters:
        "Religious exhaustion thrives whenever we reverse Exodus 19 and 20—trying to obey in order to become God's treasure. And spiritual selfishness thrives whenever we claim 'chosen' status while ignoring outsiders. Sinai cures both errors simultaneously: deeply loved first, boldly sent outward second.",
      livingApplication:
        "Name one person in your ordinary week who feels far from God. Because you already wear the badge of a royal priest (1 Pet 2:9), choose one concrete way to represent God's kindness to them—and lift their name to Him in private prayer today.",
    },
    godCharacterRecap: {
      headline: "Before One Stone Rule Is Spoken, God Calls Rescued Slaves His Private Treasure.",
      attributes: ["Eagle-Carrier", "Sǝgullāh-Cherisher", "Mission-Sender", "Earth's-Owner"],
      summary:
        "Exodus 19:3–6 frames the entire Sinai covenant inside grace before duty and mission beyond borders—calling Israel a cherished heirloom built to bless the whole earth.",
    },
    quiz: [
      {
        prompt:
          "How does comparative Akkadian and Ugaritic evidence (sikiltu / sglt) sharpen the meaning of Hebrew sǝgullāh (H5459) in Exodus 19:5?",
        options: [
          "It denoted forced tax grain stored inside public imperial barns",
          "It described sacred idols kept hidden under palace floors",
          "It referred to a monarch's private, personally prized heirloom treasure distinct from common state revenue",
          "It meant enslaved laborers assigned to quarry royal monuments",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Exod 19:5; Deut 7:6",
        explanation:
          "Calling freed slaves His private royal treasure underscores God's personal affection—never utilitarian usefulness or tax value.",
      },
      {
        prompt:
          "Why does Exodus 19:5 insert 'for the whole earth is Mine' right next to naming Israel His treasured possession and a kingdom of priests?",
        options: [
          "To prove Israel owned no legal right to live inside Canaan",
          "To show that God only cares about geographic mountains rather than nations",
          "To encourage Israel to cut off all compassion toward neighboring peoples",
          "To clarify that Israel's distinct calling serves a global missionary purpose—mediating God's light to every nation He already owns",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Exod 19:5–6; 1 Pet 2:9",
        explanation:
          "God singles out a priestly nation precisely because the entire world belongs to Him and awaits blessing through His mediators.",
      },
      {
        prompt:
          "What theological principle shines through the order of Exodus 19:4 ('eagles' wings') coming before Exodus 19:5 ('keep My covenant') and Exodus 20's commands?",
        options: [
          "Indicative grace-identity always precedes imperative obedience—Israel obeys from rescue, never to earn rescue",
          "Commands carry zero relevance once a person leaves Egypt",
          "God forgot to list His laws until after Israel demanded a treaty",
          "Obedience was required only from Moses while the people watched",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Exod 19:4–5; Rev 1:5–6",
        explanation:
          "Just like Rev 1:5–6 ('loves us and freed us... made us priests'), Sinai rests duty firmly on finished mercy.",
      },
    ],
    reflectionPrompt:
      "Have you been secretly reversing Exodus 19 and 20—working hard to earn treasured status instead of obeying from it? And who needs you to act as a humble royal priest on their behalf this week?",
  },

  "sch-w6-exo-24-dam-berith": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Exodus 24:1–11 as one covenant-sealing drama because blood splashed on altar and people opens directly onto a peaceful banquet beneath heaven's sapphire floor.",
    discoveryHook:
      "Most people imagine covenant ceremonies ending in terror at the smoke-ringed base of Sinai. Watch what actually unfolds in Exodus 24. Moses takes sacrificial blood—splashing half on the altar representing God and half on the people—and shouts the exact phrase Jesus will place on His lips at the Last Supper: 'the blood of the covenant.' Immediately afterward, seventy-four imperfect Israelites climb straight up into the cloud, behold a clear lapis-lazuli pavement under God's feet, and eat dinner safely in His presence without being struck down.",
    wordUnpacking: [
      {
        heading: "Dam Hab-Bǝrîṯ — Two Halves Bound in One Blood Pledge",
        originalScript: "דַּם־הַבְּרִית",
        dir: "rtl",
        translit: "dam hab-bǝrîṯ",
        strongs: "H1285",
        lens: "canonical-echo",
        body: "Joining dām (H1818, 'blood') and bǝrîṯ (H1285, 'covenant') in a tight construct chain yields the phrase dam hab-bǝrîṯ—'the blood of the covenant.' Splitting the bull's blood equally between the stone altar (symbolizing YHWH's side) and the assembled tribes (symbolizing Israel's side) dramatizes unbreakable union and mutual obligation. Centuries later in the Upper Room, Jesus lifts the cup and repeats this unmistakable Sinai formula in Greek (to haima mou tēs diathēkēs, Matt 26:28, cf. G1242)—intentionally announcing a new, unbreakable covenant ratified by His own blood.",
      },
      {
        heading: "Rāʾāh vs. Ḥāzāh — Everyday Sight Shifts to Awe-Filled Vision",
        originalScript: "וַיִּרְאוּ · וַיֶּחֱזוּ",
        dir: "rtl",
        translit: "wayyirʾû / wayyeḥĕzû",
        strongs: "H2372",
        lens: "grammar",
        body: "Pay close attention to the subtle Hebrew verb shift between verses 10 and 11. Verse 10 introduces the encounter with the common prose verb rāʾāh (H7200, 'they saw the God of Israel'), while verse 11 switches abruptly to the poetic, prophetic verb ḥāzāh (H2372, 'they beheld in vision'). Both verbs preserve deep reverence—never claiming they mapped God's literal face like a portrait, since verse 10 immediately focuses downward onto the pavement 'under His feet' (cf. Ezek 1:26). Scripture holds awesome holiness and real personal encounter in seamless tension.",
      },
      {
        heading: "Libnaṯ Has-Sappîr — Lapis Lazuli Beneath the Throne",
        originalScript: "לִבְנַת הַסַּפִּיר",
        dir: "rtl",
        translit: "liḇnaṯ has-sappîr",
        strongs: "H5601",
        lens: "structure",
        body: "In the ancient world, Hebrew sappîr (H5601) designated deep indigo lapis lazuli—imported over thousands of miles from Afghanistan and dusted with flecks of golden pyrite that gleamed like midnight stars. Calling God's footstool 'like a pavement made of sapphire, as clear as the sky itself' translates Sinai's mountain cloud directly into heaven's royal floor. That exact color palette returns in Ezekiel 1:26's sapphire throne and Revelation 4:3's jewel-rimmed court—showing Moses and the elders climbed briefly across the threshold of heaven itself.",
      },
      {
        heading: "Wayyōʾḵǝlû Wayyištû — Peace Offerings End Around a Table",
        originalScript: "וַיֹּאכְלוּ וַיִּשְׁתּוּ",
        dir: "rtl",
        translit: "wayyōʾḵǝlû wayyištû",
        strongs: "H1818",
        lens: "structure",
        body: "Verse 11 delivers the chapter's most astonishing line of grace: 'God did not lay His hand on the nobles of Israel; they saw Him, and they ate and drank.' In a culture where uninvited guests entering a mortal king's court risked instant death (cf. Esth 4:11), sinners just beneath blazing holiness sat down to consume the peace offerings (v. 5) in unbroken fellowship. Blood sacrifice was never an end in itself; its true purpose was opening the door straight to the King's dinner table.",
      },
    ],
    companionScriptures: [
      {
        ref: "Zechariah 9:11",
        bookCode: "ZEC",
        chapter: 9,
        startVerse: 11,
        endVerse: 11,
        role: "Prophetic Promise",
        insight:
          "Invokes 'the blood of your covenant' (dam bǝrîṯēḵ) as the very reason God will release prisoners from a waterless pit—linking Exodus 24 to messianic freedom.",
      },
      {
        ref: "Ezekiel 1:26–28",
        bookCode: "EZK",
        chapter: 1,
        startVerse: 26,
        endVerse: 28,
        role: "Sapphire Throne",
        insight:
          "Reprises Exodus 24:10's deep-blue lapis lazuli (sappîr, H5601) directly beneath God's glorious throne—now traveling out into Babylonian exile.",
      },
      {
        ref: "Matthew 26:27–28",
        bookCode: "MAT",
        chapter: 26,
        startVerse: 27,
        endVerse: 28,
        role: "Last Supper Quote",
        insight:
          "Jesus echoes Exodus 24:8's dam hab-bǝrîṯ verbatim—'My blood of the covenant'—transforming Sinai's blood-ratified meal into the global forgiveness banquet.",
      },
      {
        ref: "Hebrews 9:18–22",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 18,
        endVerse: 22,
        role: "Apostolic Exegesis",
        insight:
          "Directly unpacks Moses sprinkling blood on scroll and people at Sinai, proving Christ's better blood inaugurates a permanently cleansed New Covenant.",
      },
    ],
    ancientWorldDepth: {
      headline: "Covenant Meals and Precious Sky-Stone in the Ancient Near East",
      body: "Across ancient Near Eastern diplomacy—from Mari letters to Hittite treaties—ratifying a binding covenant routinely culminated in a shared banquet confirming peace between sovereign and vassal (compare Laban and Jacob's covenant meal in Gen 31:54). Meanwhile, imported lapis lazuli (Akkadian uqnû) ranked among the rarest royal status symbols in Mesopotamia and Egypt, prized specifically because its deep blue body speckled with shimmering pyrite physically mirrored the starry night dome above the gods. By standing over lapis-blue clarity, YHWH quietly declares His throne sits effortlessly above sky, storm, and empire—and invites freed slaves to dine in His shadow.",
    },
    faithSignificance: {
      headline: "Blood Never Ends at a Cold Altar—It Opens the Door to Dinner With the King",
      gospelConnection:
        "Every Communion service re-stages Exodus 24:8–11 upgraded beyond imagination. Jesus Himself provides the flawless blood of the covenant (Matt 26:28), bears the broken vows of Israel and every nation, and invites imperfect disciples straight to the table—not trembling at a distant barrier, but eating and drinking safely in the Father's peace.",
      whyItMatters:
        "Notice Israel vowed in verses 3 and 7, 'All the LORD has spoken we will do'—yet only eight chapters later broke that vow at the golden calf! Human resolve alone cannot sustain a covenant table. What keeps God's hand off us in judgment and pulls a chair out for us instead is the blood of a better Mediator whose covenant cannot fail.",
      livingApplication:
        "Next time you receive bread and cup—or sit down to an ordinary meal—pause for ten seconds remembering Exodus 24:11. Thank Christ that His blood did not merely cancel a debt; it bought you a permanent seat to eat and drink safely in God's presence.",
    },
    godCharacterRecap: {
      headline: "Holy Enough to Stand on Starry Sapphire—Gracious Enough to Share Dinner.",
      attributes: ["Covenant-Sealer", "Table-Host", "Safe-Holiness", "Sapphire-King"],
      summary:
        "Exodus 24:1–11 unites altar blood, prophetic vision, and shared feasting—showing that every sacrifice in Scripture aims toward peaceful communion around God's table.",
    },
    quiz: [
      {
        prompt:
          "Which phrase from Exodus 24:8 does Jesus echo directly when offering the cup in Matthew 26:28?",
        options: [
          "'This is the blood of the covenant' (dam hab-bǝrîṯ, H1818 + H1285)",
          "'You will worship at a distance' (v. 1)",
          "'Chisel out twelve stone pillars' (v. 4)",
          "'A pavement made of sapphire' (v. 10)",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Matt 26:27–28; Heb 9:18–22",
        explanation:
          "Quoting Sinai's exact ratification formula declares the Cross inaugurates the New Covenant promised by Jeremiah and Zechariah.",
      },
      {
        prompt:
          "What theological significance rests in splitting the sacrificial blood between the stone altar and the people in Exodus 24:6–8?",
        options: [
          "It proved Israel possessed insufficient blood for a single vessel",
          "It visibly united both covenant parties—God and Israel—inside one binding blood oath",
          "It signaled that only Moses was permitted to eat the peace offering",
          "It functioned as a magical charm against Egyptian chariots returning",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Exod 24:6–8",
        explanation:
          "Placing half on the altar (representing YHWH) and half on the people dramatized shared covenant union and accountability.",
      },
      {
        prompt:
          "How does verse 11's verb shift to ḥāzāh (H2372) combined with 'they ate and drank' capture the climax of Sinai's blood ratification?",
        options: [
          "It indicates the elders ran away terrified before touching the meal",
          "It proves the stone tablets were swallowed whole during the feast",
          "It highlights an awe-filled prophetic vision ending in safe, joyful table fellowship under God's lapis-blue throne",
          "It limits God's presence strictly to the twelve pillars down in the valley",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Exod 24:10–11; Ezek 1:26",
        explanation:
          "Rather than executing intruders, God hosts a covenant banquet beneath His sapphire-clear footstool—revealing fellowship as atonement's goal.",
      },
    ],
    reflectionPrompt:
      "When you approach worship or the Lord's Table, do you feel more like someone nervously waiting outside a courtroom—or a forgiven guest called up the mountain to eat and drink safely beneath God's sapphire sky?",
  },

  "sch-exo-25-mishkan": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over just two verses—Exodus 25:8–9—because six Hebrew words unlock the entire fifteen-chapter Tabernacle blueprint and echo straight into John 1:14.",
    discoveryHook:
      "Before God utters a single measurement for gold clasps, acacia planks, or crimson curtains across the closing fifteen chapters of Exodus, He sums up the entire Tabernacle in one sweeping heartbeat: 'Make a sanctuary for Me, so that I may dwell among them.' The Hebrew noun for Tabernacle (miškān) and the verb for dwell (šākan) sprout from the exact same three-letter root—Š-K-N—which later births Jewish Shekinah and resonates startlingly across languages in John 1:14's Greek eskēnōsen ('pitched His tent'). God moves His own tent straight into the center of dusty human life.",
    wordUnpacking: [
      {
        heading: "Miškān & Šākan — Same Root, Same Tent",
        originalScript: "מִשְׁכָּן · וְשָׁכַנְתִּי",
        dir: "rtl",
        translit: "miškān / wǝšāḵantî",
        strongs: "H4908",
        lens: "grammar",
        body: "Hebrew miškān (H4908, 'Tabernacle, dwelling place') is formed by adding the locative prefix mi- directly onto the root verb šākan (H7931, 'to settle down, pitch camp, dwell'). Notice the difference from yāšaḇ ('to sit permanently enthroned'): šākan carries the warm, nomadic texture of camping alongside travelers on the move. When God instructs Israel to build His miškān so that wǝšāḵantî ('I may dwell'), He voluntarily becomes a fellow camper sharing Israel's wilderness journey—a root lineage that later gave Jewish theology the beloved word Shekinah for His indwelling glory.",
      },
      {
        heading: "Miqdāš & Bǝṯôḵām — Holy Space Right in the Middle",
        originalScript: "מִקְדָּשׁ · בְּתוֹכָם",
        dir: "rtl",
        translit: "miqdāš / bǝṯôḵām",
        strongs: "H4720",
        lens: "structure",
        body: "Verse 8 names the tent miqdāš (H4720, 'sanctuary'—literally a set-apart holy place) and immediately follows with a breathtaking spatial preposition: bǝṯôḵām (from tāweḵ, H8432, 'in their midst'). God never asks for a gleaming temple perched three miles out beyond the camp to keep sinners at arm's length. Numbers 2 later places the Tabernacle at the geometric bullseye of all twelve tribes. Holiness does not flee messy human tents; holy love pitches camp right among crying children, arguing neighbors, and dusty sheep.",
      },
      {
        heading: "Taḇnîṯ — Heaven's Pattern Touches Desert Sand",
        originalScript: "תַּבְנִית",
        dir: "rtl",
        translit: "taḇnîṯ",
        strongs: "H8403",
        lens: "grammar",
        body: "Verse 9 introduces taḇnîṯ (H8403, 'pattern, model, architectural blueprint')—derived from bānāh ('to build'). Moses is not inventing desert decor; he faithfully reproduces an earthly scale model of heaven's sanctuary shown to him on Sinai (Heb 8:5). Remember the Tabernacle's visual language: cherubim woven into curtains (Gen 3:24), an eastward entrance facing the rising sun, and a golden lampstand shaped like a blossoming almond tree. Exodus 25 quietly reconstructs a portable slice of Eden—heaven and earth overlapping once more.",
      },
      {
        heading: "Eskēnōsen — The Son Who 'Tabernacled' in Flesh",
        originalScript: "ἐσκήνωσεν ἐν ἡμῖν",
        dir: "ltr",
        translit: "eskēnōsen en hēmin",
        strongs: "G4637",
        lens: "canonical-echo",
        body: "Honest lexicography notes Hebrew šākan and Greek skēnoō (G4637, 'to pitch a tent/tabernacle,' from skēnē, G4633) belong to unrelated language families—yet their matching consonantal sound pattern (Š-K-N → S-K-N) made skēnoō an unforgettable Septuagint and New Testament mirror. When John 1:14 announces, 'The Word became flesh and made His dwelling (eskēnōsen) among us,' every Torah-literate ear hears Exodus 25:8 resurrected in a beating human heart—followed straight by 'and we beheld His glory' (cf. Exod 40:34). Across Scripture, G4637 rings only five times, closing gloriously in Revelation 21:3.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 40:34–35",
        bookCode: "EXO",
        chapter: 40,
        startVerse: 34,
        endVerse: 35,
        role: "Glory Arrives",
        insight:
          "Completes Exodus 25:8's promise: once Israel faithfully builds the tent, YHWH's cloud and glory literally fill the miškān so thickly even Moses cannot enter.",
      },
      {
        ref: "John 1:14",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 14,
        role: "Living Tabernacle",
        insight:
          "Uses eskēnōsen (G4637) to proclaim that Jesus Himself is God's true portable sanctuary camping right inside human flesh and history.",
      },
      {
        ref: "Hebrews 8:1–5",
        bookCode: "HEB",
        chapter: 8,
        startVerse: 1,
        endVerse: 5,
        role: "Heavenly Copy",
        insight:
          "Quotes Exodus 25:9's taḇnîṯ ('pattern') verbatim to show the wilderness Tabernacle served as a shadow pointing upward to Christ's heavenly priesthood.",
      },
      {
        ref: "Revelation 21:3",
        bookCode: "REV",
        chapter: 21,
        startVerse: 3,
        endVerse: 3,
        role: "Final Indwelling",
        insight:
          "Pairs both skēnē (G4633) and skēnoō (G4637) in one ringing shout: 'Behold, the dwelling place of God is with man, and He will dwell with them!'",
      },
    ],
    ancientWorldDepth: {
      headline: "Portable Gold Sanctuaries vs. Fixed Stone Ziggurats",
      body: "Across Mesopotamia and Egypt, major deities occupied towering fixed stone temples or stepped ziggurats anchored to one imperial city—meaning armies believed losing your city meant losing your god. In fascinating archaeological parallel, Egypt's New Kingdom pharaohs (notably Ramesses II at Kadesh, carved on Abu Simbel temple reliefs) pitched portable gold-plated military tent-pavilions structured inside a rectangular courtyard right at the heart of their war camp. Yet YHWH flips royal propaganda on its head: His mobile sanctuary carries no idol statue inside, marches ahead of former slaves rather than slave-drivers, and moves with them wherever desert wind blows until permanent peace arrives.",
    },
    faithSignificance: {
      headline: "Scripture's Oldest Romance in Three Verses: God Wants to Live Right Next Door",
      gospelConnection:
        "Trace the golden thread running cleanly from start to finish of your Bible: Eden (God walking in the garden) → Exodus 25:8 (God camping in a tent) → John 1:14 (Jesus pitching His tent in flesh) → 1 Corinthians 6:19 (the Spirit indwelling believers) → Revelation 21:3 (God dwelling visibly with redeemed humanity forever). Every page sings one homesick promise: 'I will dwell bǝṯôḵām—right in their midst.'",
      whyItMatters:
        "Whenever life feels cluttered, fragile, or far from polished, we assume God prefers visiting only after we tidy up the house. Yet Exodus 25:8 shows Him choosing a portable tent pitched amid smoky cooking fires, worn sandals, and desert sand. Holiness does not wait for perfection outside the camp; it moves in to transform the camp from the center outward.",
      livingApplication:
        "Walk through one ordinary room of your home or workspace today and recall John 1:14 alongside 1 Corinthians 6:19. Quietly whisper: 'Lord, You never waited for a marble palace—thank You for pitching Your tent right in the middle of my ordinary Tuesday.'",
    },
    godCharacterRecap: {
      headline: "Not Distant Above the Clouds—Camping Right at the Center of Your Story.",
      attributes: ["Indwelling", "Shekinah-Near", "Eden-Restorer", "Pattern-Architect"],
      summary:
        "Shared root Š-K-N turns Israel's portable sanctuary into a living promise fulfilled in Jesus' flesh and crowned in Revelation's eternal home: God dwells in our midst.",
    },
    quiz: [
      {
        prompt:
          "What theological nuance shines through the shared Hebrew root Š-K-N joining miškān (H4908) and šākan (H7931) in Exodus 25:8?",
        options: [
          "God remained locked far outside Israel's camp behind permanent stone cliffs",
          "Israel copied a Babylonian permanent ziggurat without any portability",
          "God refused to travel with Israel whenever they left Mount Sinai",
          "God voluntarily 'camped / pitched His tent' dynamically right inside the wandering community's daily life",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Exod 25:8; 40:34–35",
        explanation:
          "Unlike permanent fixed pagan temples, miškān/šākan portrays the Holy One pitching camp on the move directly among His people.",
      },
      {
        prompt:
          "How should a disciplined scholar accurately describe the link between Hebrew šākan (H7931) and Greek eskēnōsen (G4637) in John 1:14?",
        options: [
          "Hebrew and Greek are actually dialects of the exact same parent language",
          "They share identical etymology only after the Middle Ages",
          "Although unrelated etymologically, their striking consonant resonance (Š-K-N / S-K-N) and shared 'tent-dwelling' meaning make John 1:14 an unmistakable echo of Exodus 25:8",
          "John used eskēnōsen solely to describe Jesus camping briefly outside Jerusalem during Passover",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "John 1:14; Rev 21:3",
        explanation:
          "Scholarly honesty distinguishes etymology from deliberate canonical echo: John's verb powerfully mirrors both the sound and Tabernacle theology of Exodus 25:8.",
      },
      {
        prompt:
          "Which three-point canonical arc traces the Tabernacle's 'pattern' (taḇnîṯ, H8403) across the whole Bible?",
        options: [
          "Babel → Egypt → Nineveh",
          "Exodus 25:8 (tent among Israel) → John 1:14 (Word in flesh) → Revelation 21:3 (God dwelling with humanity forever)",
          "Genesis 11 → Judges 6 → Malachi 1",
          "Exodus 2 → Acts 12 → Philemon 1",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Exod 25:8–9; Heb 8:5; Rev 21:3",
        explanation:
          "From Sinai's shadow copy to Jesus' incarnation to heaven's final city, Scripture drives steadily toward God dwelling visibly in our midst.",
      },
    ],
    reflectionPrompt:
      "Read Exodus 25:8, John 1:14, and Revelation 21:3 softly in sequence. Which corner of your life still feels too 'messy and desert-dusted' for you to believe God actually wants to camp right in the middle of it?",
  },

  "sch-w7-exo-25-kapporeth": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom onto the pure-gold lid of the Ark in Exodus 25:17–22—where one Hebrew noun, kappōreṯ, becomes Greek hilastērion and lands straight on Jesus in Romans 3:25.",
    discoveryHook:
      "Picture the furniture blueprint inside Israel's most sacred room, the Holy of Holies. Inside a wooden chest overlaid with gold lie the stone tablets of the Ten Commandments—the very law humanity continually breaks. Sitting directly on top of that chest is a solid-gold cover called the kappōreṯ ('atonement cover' or 'mercy seat'). When Jewish scholars in Alexandria translated kappōreṯ into Greek, they chose hilastērion—the exact rare noun Paul later stamps directly onto Jesus in Romans 3:25. Mercy literally stands between God's blazing holiness and the accusing law.",
    wordUnpacking: [
      {
        heading: "Kappōreṯ — Solid-Gold Lid of Atonement",
        originalScript: "כַּפֹּרֶת",
        dir: "rtl",
        translit: "kappōreṯ",
        strongs: "H3727",
        lens: "grammar",
        body: "Derived from the foundational cultic verb kāpar (H3722, 'make atonement / purge / ransom'), the noun kappōreṯ (H3727, appearing 27 times in the Old Testament) names the hammered pure-gold lid fitting precisely atop the Ark (2.5 × 1.5 cubits, matching the box's exact footprint). Luther popularized the warm phrase 'mercy seat' (Gnadenstuhl), while modern scholars rightly emphasize its functional sense 'atonement cover'—highlighting not passive furniture, but the exact spot sprinkled with sacrificial blood on the Day of Atonement (Lev 16:14–15). In comparative Semitics, Akkadian kuppuru ('wipe clean / purify') sits right beside Arabic kafara ('cover over'), enriching atonement's twin sense of cleansing away defilement and shielding sinners from wrath.",
      },
      {
        heading: "Hāʿēḏuṯ — Mercy Sits Above the Law",
        originalScript: "הָעֵדֻת",
        dir: "rtl",
        translit: "hāʿēḏuṯ",
        strongs: "H5715",
        lens: "structure",
        body: "Verse 21 instructs Moses explicitly to place hāʿēḏuṯ (H5715, 'the Testimony'—the covenant stone tablets) inside the Ark, directly beneath the kappōreṯ. Look at the vertical stack inside the Holy of Holies: God's glory dwells above the cover between the cherubim; the broken covenant law sits underneath inside the box; and standing precisely between justice and sin rests the blood-sprinkled gold cover of atonement. God never throws the law away or compromises righteousness—He covers transgressions beneath valid, costly atonement.",
      },
      {
        heading: "Kǝrūḇîm — Eden's Guardians Now Look Down in Awe",
        originalScript: "כְּרֻבִים",
        dir: "rtl",
        translit: "kǝrūḇîm",
        strongs: "H3742",
        lens: "canonical-echo",
        body: "Two winged cherubim (H3742)—hammered from the exact same single piece of pure gold as the cover (v. 19)—spread wings upward forming a throne canopy. First met in Genesis 3:24 waving flaming swords to block exiled humans from returning to Eden, cherubim now stand face-to-face leaning downward over the kappōreṯ (v. 20)—a striking visual portrait Peter playfully echoes when remarking that angels long to look into the gospel's mysteries (1 Pet 1:12). The guardians of justice now gaze continuously at mercy.",
      },
      {
        heading: "Nōʿaḏtî & Hilastērion — Where God Meets Humanity in Christ",
        originalScript: "ἱλαστήριον · וְנוֹעַדְתִּי",
        dir: "ltr",
        translit: "hilastērion / wǝnōʿaḏtî",
        strongs: "G2435",
        lens: "canonical-echo",
        body: "Verse 22 caps the entire blueprint with a promised appointment: wǝnōʿaḏtî lǝḵā šām ('I will meet by appointment with you there,' from yāʿaḏ, H3259—the exact root behind ʾŌhel Môʿēḏ, the Tent of Meeting). Atonement is never a cold transaction; it clears the room so holy God can safely speak with human beings. In the Greek New Testament, hilastērion (G2435) occurs only twice—once literally naming the Ark's golden cover in Hebrews 9:5, and once astonishingly naming Jesus Himself in Romans 3:25, where God publicly presents Christ as the true Mercy Seat where justice and mercy kiss.",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 16:14–16",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 14,
        endVerse: 16,
        role: "Atonement in Action",
        insight:
          "Shows the High Priest sprinkling blood upon and in front of the kappōreṯ once a year to cleanse the sanctuary from Israel's rebellions and sins.",
      },
      {
        ref: "Romans 3:23–26",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 23,
        endVerse: 26,
        role: "Cross as Mercy Seat",
        insight:
          "Uses hilastērion (G2435)—the LXX word for kappōreṯ—to declare that God presented Jesus openly to demonstrate both His righteous justice and His justifying grace.",
      },
      {
        ref: "Hebrews 9:3–5",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 3,
        endVerse: 5,
        role: "Exact Greek Link",
        insight:
          "The only other NT appearance of hilastērion (G2435), explicitly pointing to 'the cherubim of glory overshadowing the mercy seat' before unfolding Christ's superior blood.",
      },
      {
        ref: "Hebrews 4:15–16",
        bookCode: "HEB",
        chapter: 4,
        startVerse: 15,
        endVerse: 16,
        role: "Throne of Grace",
        insight:
          "Transforms the once-a-year restricted gold throne into an open-door invitation: 'Let us then approach the throne of grace with confidence' whenever we need mercy.",
      },
    ],
    ancientWorldDepth: {
      headline: "An Empty Throne Above a Covenant Box",
      body: "Across ancient Near Eastern temples, gods sat visually enthroned above winged hybrid guardians—such as the famed Phoenician Ahiram sarcophagus carved with winged sphinxes flanking a king's seat. Every pagan sanctuary centered on a physical carved statue inside its inner chamber. Israel's Ark of the Covenant stands utterly alone: flanked by hammered golden cherubim serving as the royal footstool/throne canopy, yet bearing no sculpted image between their wings! Instead of an idol, invisible YHWH sits enthroned above His covenant tablets—speaking voice-to-voice over the blood-sprinkled kappōreṯ (cf. 'enthroned between the cherubim,' Ps 80:1).",
    },
    faithSignificance: {
      headline: "You Never Stand Exposed Before Naked Law—Christ Is Your Solid-Gold Mercy Seat",
      gospelConnection:
        "Old Covenant atonement hid behind a heavy veil, accessible only once a year by one trembling High Priest carrying basin blood. Romans 3:25 bursts that curtain wide open: God displayed Jesus publicly outside Jerusalem as the living hilastērion. Both claims stay simultaneously true at the Cross—sin is fully judged without sweeping one command under the rug, and sinners are warmly welcomed into voice-to-voice fellowship.",
      whyItMatters:
        "An accusing conscience loves dragging out the stone tablets of the law to remind us where we have failed. Exodus 25:17–22 shows us God's own architecture: whenever God looks down from His throne toward the accusing tablets, His gaze passes directly through the blood-sprinkled Mercy Seat—Jesus Himself.",
      livingApplication:
        "Today, resist avoiding prayer because you feel unworthy of the 'Holy of Holies.' Remember Hebrews 4:16 and Exodus 25:22 together: the Mercy Seat exists specifically so God can meet you and speak peace. Step straight up with honesty and receive mercy.",
    },
    godCharacterRecap: {
      headline: "A Righteous King Who Places Costly Mercy Directly Between His Law and Our Failures.",
      attributes: ["Mercy-Seat-Maker", "Justice-Keeper", "Meeting-Place-God", "Open-Throne-King"],
      summary:
        "From hammered gold kappōreṯ to public Calvary hilastērion, Exodus 25:17–22 reveals a God who satisfies holiness completely so He can speak to His people face to face.",
    },
    quiz: [
      {
        prompt:
          "Which rare Greek noun occurs only twice in the New Testament—naming the Ark's lid in Hebrews 9:5 and Jesus Himself in Romans 3:25—directly translating Hebrew kappōreṯ (H3727)?",
        options: [
          "skēnē (tent / tabernacle)",
          "hilastērion (G2435, mercy seat / atoning sacrifice)",
          "diathēkē (covenant / testament)",
          "amnos (lamb)",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Rom 3:25; Heb 9:5",
        explanation:
          "The Septuagint translated kappōreṯ with hilastērion, enabling Paul to present Jesus Himself as the true meeting place of divine justice and mercy.",
      },
      {
        prompt:
          "What visual theology emerges from placing the Testimony tablets (hāʿēḏuṯ, H5715) directly underneath the blood-sprinkled kappōreṯ?",
        options: [
          "God discarded the Ten Commandments permanently inside a sealed chest",
          "Moses misplaced the tablets during the descent from Sinai",
          "Atonement stood strictly for political kings rather than moral sins",
          "Costly atoning mercy stands precisely between God's radiant holiness above and humanity's law-breaking beneath",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Exod 25:21–22; Lev 16:14–16",
        explanation:
          "God neither softens His righteous standard nor leaves sinners exposed to naked accusation—He covers covenant failure with blood-bought atonement.",
      },
      {
        prompt:
          "How does Exodus 25:22's verb yāʿaḏ (H3259, 'I will meet with you there') define the ultimate goal of atonement?",
        options: [
          "Restoration of safe, personal voice-to-voice communion between holy God and His people",
          "Keeping Moses permanently silenced behind heavy curtains",
          "Replacing spoken Torah words with silent pagan rituals",
          "Restricting forgiveness exclusively to golden images of angels",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Exod 25:22; Heb 4:15–16",
        explanation:
          "Atonement is never a cold legal receipt; it clears the path for appointed meeting and gracious conversation with the living God.",
      },
    ],
    reflectionPrompt:
      "When your conscience pulls out the accusing tablets of where you fell short this week, how does picturing Christ Himself sitting publicly as your hilastērion—the place where God delights to meet and speak with you—quiet your heart?",
  },

  "sch-exo-34-chesed": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Exodus 34:1–10 right after the golden-calf betrayal, because when Moses begs to see God's glory, YHWH answers by preaching the single most quoted self-portrait in the Old Testament.",
    discoveryHook:
      "Only chapters earlier, Israel shattered its brand-new marriage vows at the golden calf, and Moses smashed the first stone tablets at the mountain's foot. Now God cuts a second chance—two fresh tablets—and steps down in a cloud to answer Moses' daring plea to see His glory. Instead of blind lightning or angry silence, God proclaims His own character credo: compassionate, gracious, slow to anger, abounding in steadfast love and faithfulness. Psalms, prophets, and grieving exiles quote these exact lines over and over—until John 1:14 unveils them walking in human flesh.",
    wordUnpacking: [
      {
        heading: "Raḥûm wǝḤannûn — Womb-Deep Compassion Leading the Name",
        originalScript: "רַחוּם וְחַנּוּן",
        dir: "rtl",
        translit: "raḥûm wǝḥannûn",
        strongs: "H7349",
        lens: "grammar",
        body: "When God defines His deepest nature, He does not start with 'terrifying' or 'suspicious.' First out of His mouth is raḥûm (H7349, 'compassionate')—an intensive adjective rooted directly in reḥem (H7358, 'womb'), cognate with Akkadian rēmu and Ugaritic rḥm. Picture the fierce, instinctive, gut-deep tenderness of a mother protecting a helpless newborn. Pairing it straight with ḥannûn (H2587, 'gracious,' disposed to show unmerited favor) places tender, free-hearted mercy at the very front door of Israel's theology.",
      },
      {
        heading: "ʾEreḵ ʾAppayim — Literally 'Long of Nostrils'",
        originalScript: "אֶרֶךְ אַפַּיִם",
        dir: "rtl",
        translit: "ʾereḵ ʾappayim",
        strongs: "H750",
        lens: "grammar",
        body: "English neatly smooths ʾereḵ ʾappayim (H750 + H639) into 'slow to anger,' yet the raw Hebrew idiom is wonderfully physical: 'long of nostrils / long-breathed.' When human tempers flare, nostrils snort hot and fast; Hebrew reverses the picture to describe deep, unhurried breath—deliberate patience that refuses to explode at the first offense. Immediately after Israel literally worshipped a gold statue, YHWH declares He takes a remarkably long breath before striking.",
      },
      {
        heading: "Raḇ-Ḥeseḏ weʾĔmeṯ — 'Grace and Truth' Walking in Flesh",
        originalScript: "רַב־חֶסֶד וֶאֱמֶת",
        dir: "rtl",
        translit: "raḇ-ḥeseḏ weʾĕmeṯ",
        strongs: "H2617",
        lens: "canonical-echo",
        body: "The phrase raḇ-ḥeseḏ weʾĕmeṯ joins overflowing loyal covenant love (ḥeseḏ, H2617) with unshakable reliability and faithfulness (ʾĕmeṯ, H571)—nearly forming a hendiadys meaning 'abounding in faithful, unbreakable covenant love.' While the Septuagint translated this pair as polyéleos kai alēthinós ('full of mercy and true'), John 1:14 deliberately elevates it to 'full of grace (charis, G5485) and truth (alētheia, G225).' Combined with eskēnōsen ('tabernacled'), John's prologue shouts that Jesus is Exodus 34:6 stepping right out of the Sinai cloud into visible flesh.",
      },
      {
        heading: "Thousands vs. Third & Fourth — Asymmetric Mercy and Real Justice",
        originalScript: "לָאֲלָפִים · נַקֵּה לֹא יְנַקֶּה",
        dir: "rtl",
        translit: "lāʾălāp̄îm / naqqēh lōʾ yǝnaqqeh",
        strongs: "H5352",
        lens: "structure",
        body: "Read verse 7 carefully to avoid flattening God into either a soft pushover or a harsh tyrant. First comes radical asymmetry: steadfast love multiplies to a thousand generations, whereas the ripple of persistent guilt is checked at the third and fourth. Then follows the Bible's full spectrum of brokenness carried away—iniquity (ʿāwōn, H5771), transgression (pešaʿ, H6588), and sin (ḥaṭṭāʾāh, H2403). Yet the emphatic Hebrew warning naqqēh lōʾ yǝnaqqeh ('clearing, He will by no means clear,' H5352) guards moral seriousness: mercy never shrugs at cruelty or unrepentant abuse. Justice stands firm—which is precisely why the Cross is essential.",
      },
    ],
    companionScriptures: [
      {
        ref: "Numbers 14:17–19",
        bookCode: "NUM",
        chapter: 14,
        startVerse: 17,
        endVerse: 19,
        role: "Intercession Weapon",
        insight:
          "After Israel refuses to enter Canaan, Moses prays God's own Exodus 34:6–7 credo right back to Him—and secures pardon once more.",
      },
      {
        ref: "Psalm 103:8–12",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 8,
        endVerse: 12,
        role: "Praised Creed",
        insight:
          "Quotes Exodus 34:6 directly while singing how far God removes forgiven transgressions—as far as the east is from the west.",
      },
      {
        ref: "Jonah 4:1–2",
        bookCode: "JON",
        chapter: 4,
        startVerse: 1,
        endVerse: 2,
        role: "Scandal of Mercy",
        insight:
          "Proves how scandalous Exodus 34:6 truly is: the exact character creed that delighted Moses after Israel's sin infuriated Jonah when God extended it to repentant Nineveh.",
      },
      {
        ref: "John 1:14–17",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 17,
        role: "Glory Unveiled",
        insight:
          "Links Moses receiving the law with Jesus unveiling 'grace and truth' (ḥeseḏ weʾĕmeṯ)—the living face of God's Sinai self-disclosure.",
      },
    ],
    ancientWorldDepth: {
      headline: "Echoing the Old Testament's Most Quoted Self-Portrait",
      body: "No single theological statement in the Hebrew Bible echoes louder than Exodus 34:6–7. Scholars count more than two dozen direct allusions and liturgical quotations spanning the Pentateuch, Psalms (86:15; 103:8; 145:8), Major and Minor Prophets (Joel 2:13; Jonah 4:2; Micah 7:18; Nahum 1:3), and post-exilic prayers (Nehemiah 9:17). Notice its startling uniqueness in the ancient Near East: Babylonian and Assyrian deities often boasted of terrifying wrath, unpredictable moods, and crushing tribute demands. YHWH stakes His eternal reputation on predictable, covenant-bound compassion—paired with moral justice that refuses to excuse unrepentant wickedness forever.",
    },
    faithSignificance: {
      headline: "God's Glory Is Not Cold Power—It Is Compassionate Love That Refuses to Compromise Justice",
      gospelConnection:
        "Exodus 34:6–7 hands the entire Bible a breathtaking tension: how can a God who forgives iniquity, transgression, and sin also 'by no means leave the guilty unpunished'? At the Cross of Jesus, both halves of Sinai's creed collide and harmonize perfectly—grace stretches wider than a thousand generations while sin pays its full real price in Christ, resolving the paradox forever.",
      whyItMatters:
        "Every heart quietly defaults toward a distorted caricature of God—either imagining an angry tyrant watching for one slip, or a permissive grandfather shrugging off evil. Exodus 34:6–7 corrects both mirrors at once: womb-deep compassion sits at the front, yet unwavering justice guards the vulnerable. And like Moses in verse 9, we are bold enough to pray for forgiveness and God's presence precisely because of who He says He is.",
      livingApplication:
        "Memorize Exodus 34:6 this week—and then test your heart against Jonah 4:2. Notice who delights you when God shows them mercy, and ask the Spirit to widen your patience until His 'long breath' matches the tone you speak to both yourself and someone hard to love.",
    },
    godCharacterRecap: {
      headline: "When Asked to Show His Glory, God Preaches Mercy Thousand-Fold.",
      attributes: ["Raḥûm-Womb-Mercy", "Ḥannûn-Gracious", "Long-of-Nostrils", "Ḥeseḏ-and-ʾĔmeṯ"],
      summary:
        "Cutting fresh tablets after Israel's worst betrayal, Exodus 34:1–10 unveils a God whose first instinct is womb-deep compassion, overflowing loyal love, patient breath, and holy justice resolved at the Cross.",
    },
    quiz: [
      {
        prompt:
          "How does John 1:14 deliberately bring Exodus 34:6's Hebrew pair ḥeseḏ weʾĕmeṯ (H2617 + H571) into the New Testament?",
        options: [
          "By arguing that Old Testament mercy expired permanently at Sinai",
          "By quoting only the judgment clause of verse 7 without mercy",
          "By proclaiming the Word pitched His tent 'full of grace and truth'—identifying Jesus as the living embodiment of God's Sinai character credo",
          "By translating Hebrew raḥûm strictly as 'secret wisdom'",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "John 1:14–17",
        explanation:
          "Joining eskēnōsen ('tabernacled') with 'full of grace and truth' explicitly declares Jesus fulfills both the Tabernacle and God's Exodus 34 self-revelation.",
      },
      {
        prompt:
          "What striking contrast emerges when Exodus 34:6 is echoed inside Jonah 4:2?",
        options: [
          "The very credo that rescued guilty Israel and delighted Moses infuriated Jonah when God extended the same compassion to repentant Nineveh",
          "Jonah invented a brand-new list of divine traits unknown to Moses",
          "Jonah quoted the verse specifically to celebrate Israel's harvest",
          "God retracted Exodus 34:6 permanently during Nineveh's repentance",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Jonah 4:1–2",
        explanation:
          "Jonah 4:2 exposes how easily insiders celebrate God's slow anger for themselves while resenting that same mercy toward enemies.",
      },
      {
        prompt:
          "What balanced truth is preserved by verse 7 pairing mercy 'to a thousand generations' with 'by no means leave the guilty unpunished' (H5352)?",
        options: [
          "It proves God changes moods unpredictably between gentle mornings and furious nights",
          "It limits forgiveness solely to Israel's high priests after golden-calf worship",
          "It guarantees automatic pardon for unrepentant cruelty without accountability",
          "It reveals mercy massively outweighs judgment in God's heart while refusing to trivialize real evil—a tension resolved decisively at the Cross",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Exod 34:6–7; Rom 3:25–26",
        explanation:
          "Sinai holds overflowing grace and uncompromising moral seriousness together—preparing the exact theological frame fulfilled in Christ's atonement.",
      },
    ],
    reflectionPrompt:
      "Read Exodus 34:6 alongside Jonah 4:2. Where are you gladly leaning on God's 'long breath' and womb-deep compassion for yourself today—yet secretly wishing He would shorten His patience toward someone else?",
  },
};
