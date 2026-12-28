import type { ScholarStudyGuide } from "./types";

/**
 * Scholar Study Guides — Part 1 (Chronological Orders 1–45)
 * Genesis 1:1 through Exodus 14:21.
 */
export const SCHOLAR_GUIDES_PART_1: Record<string, ScholarStudyGuide> = {
  "sch-deep-gen-1-aleph-tav": {
    focalVerse: { bookCode: "GEN", chapter: 1, verse: 1 },
    discoveryHook:
      "Genesis 1:1 opens with exactly seven Hebrew words, and its untranslated center word is the two-letter marker ʾēṯ. Grammatically, it flags the heavens and the earth as the definite direct objects of God's creating verb. Because ʾēṯ pairs Aleph and Tav, the first and last letters of the Hebrew alphabet, later Jewish and messianic readers also heard a quiet canonical echo fulfilled in the Alpha and Omega of Revelation.",
    grammarPoints: [
      {
        tag: "Direct-object marker (H853)",
        detail:
          "The nota accusativi אֵת (ʾēṯ) marks definite direct objects and carries no English translation. Adding a vav between Aleph and Tav yields אוֹת (ʾôṯ, H226), 'sign' or 'covenant mark.'",
      },
      {
        tag: "Qal perfect bārāʾ (H1254)",
        detail:
          "Singular third-person masculine verb governing plural-form אֱלֹהִים (ʾĔlōhîm, H430), expressing majesty with strict monotheism. In the Qal stem, God alone is its subject.",
      },
      {
        tag: "Canonical echo (H1856 / G1 / G5598)",
        detail:
          "Zechariah 12:10 sets ʾēṯ beside the verb dāqar ('pierce', H1856) with a sudden shift from 'Me' to 'Him.' Revelation 1:8 mirrors the alphabet span in Greek as Alpha (G1) and Omega (G5598).",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Seven Hebrew Words of Genesis 1:1",
      lines: [
        { tier: "1", indent: 0, ref: "Gen 1:1", text: "בְּרֵאשִׁית (Bǝrēʾšîṯ) — In the beginning" },
        { tier: "2", indent: 1, ref: "Gen 1:1", text: "בָּרָא (Bārāʾ) — created" },
        { tier: "3", indent: 2, ref: "Gen 1:1", text: "אֱלֹהִים (ʾĔlōhîm) — God" },
        { tier: "4", indent: 3, ref: "Gen 1:1", text: "אֵת (ʾĒṯ) — Aleph-Tav [direct-object marker]", isPivot: true },
        { tier: "5", indent: 2, ref: "Gen 1:1", text: "הַשָּׁמַיִם (Haš-šāmayim) — the heavens" },
        { tier: "6", indent: 1, ref: "Gen 1:1", text: "וְאֵת (Wǝʾēṯ) — and [direct-object marker]" },
        { tier: "7", indent: 0, ref: "Gen 1:1", text: "הָאָרֶץ (Hā-ʾāreṣ) — the earth" },
      ],
      takeaway:
        "Keeping grammar primary lets the fourth word anchor the sentence syntactically while early readers treasured its first-and-last-letter resonance.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew direct-object marker אֵת (ʾēṯ) in Genesis 1:1.",
      targetStrongs: "H853",
      explanation:
        "In the BSB interlinear, H853 marks the untranslated grammatical particle אֵת (ʾēṯ), composed of Aleph and Tav at the center of the seven-word opening.",
    },
  },

  "sch-deep-gen-1-tohu-bohu": {
    focalVerse: { bookCode: "GEN", chapter: 1, verse: 2 },
    discoveryHook:
      "The rhyming pair tōhû wā-ḇōhû does not describe evil chaos monsters fighting God. It simply names a blank, unformed, and uninhabited canvas ready to be shaped and filled across the six days that follow. Meanwhile, the Spirit hovers over the quiet deep like a mother eagle trembling protectively over her nest.",
    grammarPoints: [
      {
        tag: "Hendiadys rhyme (H8414 + H922)",
        detail:
          "תֹהוּ (tōhû, H8414) means unformed wasteland (cf. Isa 45:18), while בֹהוּ (bōhû, H922, 3× in OT) means empty or unfilled. Together they set the blueprint solved by Days 1–3 and Days 4–6.",
      },
      {
        tag: "Piel participle mǝraḥepeṯ (H7363)",
        detail:
          "Feminine singular participle agreeing with ר֫וּחַ (rûaḥ, H7307). Used only three times in the OT, its closest parallel is Deut 32:11 describing an eagle fluttering over her young.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "Tiāmat",
        meaning: "Sea-dragon deity split open in Enuma Elish; cognate with Hebrew tǝhôm ('the deep', H8415), which Genesis demythologizes as quiet created water.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "How Genesis 1 Solves Tōhû and Bōhû",
      rows: [
        { badge: "Days 1–3", ref: "Gen 1:3–13", script: "תֹהוּ", dir: "rtl", text: "Forming the 3 realms (light/dark, sky/sea, dry land)", barWeight: 100 },
        { badge: "Days 4–6", ref: "Gen 1:14–31", script: "בֹהוּ", dir: "rtl", text: "Filling those exact 3 realms (luminaries, birds/fish, animals/humans)", barWeight: 100 },
        { badge: "Day 7", ref: "Gen 2:1–3", script: "שַׁבָּת", dir: "rtl", text: "Enthroned rest inside the finished cosmic home", barWeight: 65 },
      ],
      takeaway:
        "Verse 2 is not a ruined wreck—it is Stage 1 of an orderly two-triad masterpiece turning blank space into a flourishing sanctuary.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the rare Piel participle meaning 'hovering' or 'fluttering protectively' in Genesis 1:2.",
      targetStrongs: "H7363",
      explanation:
        "H7363 (מְרַחֶפֶת, mǝraḥepeṯ) occurs only three times in the Old Testament and pictures active, nurturing presence rather than a cold wind.",
    },
  },

  "sch-deep-gen-1-days-1-3": {
    focalVerse: { bookCode: "GEN", chapter: 1, verse: 7 },
    discoveryHook:
      "Light arrives on Day 1, three full days before the sun is created on Day 4, ensuring no reader mistakes a star for the true source of light. Moses also repeats the priestly verb 'separate' throughout these opening days, framing the cosmos with the exact holiness vocabulary later used for the Tabernacle veil.",
    grammarPoints: [
      {
        tag: "Hiphil wayyabḏēl (H914)",
        detail:
          "From בָּדַל (bāḏal, 'to divide or distinguish'), appearing 5× in Genesis 1. The same verb separates holy from common in Lev 10:10 and names the veil's function in Exod 26:33.",
      },
      {
        tag: "Cardinal yôm ʾeḥāḏ",
        detail:
          "Day 1 uses the cardinal 'one' rather than ordinal 'first,' marking the unique foundational heartbeat of time. Evening always precedes morning, moving out of darkness into dawn.",
      },
      {
        tag: "Expanse & seed (H7549 / H2233)",
        detail:
          "רָקִיעַ (rāqîaʿ, H7549) describes the hammered-out vault separating upper and lower waters. On Day 3, זֶרַע (zeraʿ, H2233, 'seed') debuts, introducing a keyword that carries forward into Gen 3:15.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Architecture of Days 1–3: Forming the Realms",
      rows: [
        { badge: "Day 1", ref: "Gen 1:3–5", script: "יְהִי אוֹר", dir: "rtl", text: "Light created before the sun; separated from darkness", barWeight: 60 },
        { badge: "Day 2", ref: "Gen 1:6–8", script: "רָקִיעַ", dir: "rtl", text: "Expanse divides upper and lower waters", barWeight: 75 },
        { badge: "Day 3", ref: "Gen 1:9–13", script: "זֶרַע", dir: "rtl", text: "Dry land rises; double 'it was good' with seed-bearing life", barWeight: 100 },
      ],
      takeaway:
        "Day 3 crowns the forming triad with a double blessing, preparing dry ground and seed life before inhabitants arrive on Day 6.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Days 1–3 to its sanctuary or creation role.",
      pairs: [
        { left: "ʾôr (H216)", right: "Light created before the sun on Day 1" },
        { left: "bāḏal (H914)", right: "Priestly verb for sacred separation" },
        { left: "rāqîaʿ (H7549)", right: "Expanse dividing the waters" },
        { left: "zeraʿ (H2233)", right: "Seed debuting on Day 3" },
      ],
      explanation:
        "Together these words turn the opening three days into a liturgical blueprint of ordered, holy space.",
    },
  },

  "sch-deep-gen-1-days-4-6": {
    focalVerse: { bookCode: "GEN", chapter: 1, verse: 14 },
    discoveryHook:
      "On Day 4 Genesis refuses even to name the sun or moon, demoting pagan sky-gods into simple hanging lamps that keep time for Israel's worship festivals. Then on Day 6 it overturns ancient empire hierarchy by crowning every ordinary man and woman—not just the king—as God's living temple image.",
    grammarPoints: [
      {
        tag: "Liturgical noun mōʿăḏîm (H4150)",
        detail:
          "Paired with אוֹתֹת (ʾōṯōṯ, 'signs', H226), מוֹעֲדִים (mōʿăḏîm) is Leviticus 23's exact term for appointed worship feasts such as Passover, Yom Kippur, and Tabernacles.",
      },
      {
        tag: "Image & likeness (H6754 / H1823)",
        detail:
          "צֶלֶם (ṣelem, H6754) and דְּמוּת (dǝmûṯ, H1823) pair inside a three-line poetic stanza repeating bārāʾ three times in v. 27. Humanity (אָדָם, H120) is created male and female in that royal image.",
      },
      {
        tag: "Superlative summary",
        detail:
          "Days 1–5 each close with ṭôḇ ('good'); only once humanity enters the finished cosmos on Day 6 does God pronounce טוֹב מְאֹד (ṭôḇ mǝʾōḏ, 'exceedingly good').",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "ṣalmu",
        meaning: "Carved statue or royal 'image of the god'; applied strictly to kings in Mesopotamia, democratized to every man and woman in Gen 1:27.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Parallel Triads: Forming (Days 1–3) & Filling (Days 4–6)",
      rows: [
        { badge: "1 ↔ 4", ref: "Gen 1:3 / 1:14", script: "מוֹעֲדִים", dir: "rtl", text: "Light & time filled by lamps for appointed festivals", barWeight: 70 },
        { badge: "2 ↔ 5", ref: "Gen 1:6 / 1:20", script: "תַּנִּינִם", dir: "rtl", text: "Sky & sea filled with birds, fish, and sea creatures", barWeight: 82 },
        { badge: "3 ↔ 6", ref: "Gen 1:9 / 1:26", script: "צֶלֶם אֱלֹהִים", dir: "rtl", text: "Dry land filled with animals and royal image-bearers", barWeight: 100 },
      ],
      takeaway:
        "Every habitat sculpted in Days 1–3 receives its matching inhabitants in Days 4–6, climaxing with humanity as living statues in God's temple.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Genesis 1:14 that Leviticus 23 later uses for Israel's appointed worship festivals.",
      targetStrongs: "H4150",
      explanation:
        "H4150 (מוֹעֲדִים, mōʿăḏîm) turns the sky's luminaries into liturgical clocks serving God's redemptive calendar rather than pagan horoscopes.",
    },
  },

  "sch-deep-gen-2-sanctuary": {
    focalVerse: { bookCode: "GEN", chapter: 2, verse: 15 },
    discoveryHook:
      "Genesis 2 quietly frames Eden as Earth's first Holy of Holies and Adam as its guardian priest. The two Hebrew verbs usually translated 'work and keep' never appear together anywhere else in the Torah except for Levites ministering in and guarding the Tabernacle. Meanwhile, Eve receives a warrior title Hebrew routinely reserves for God Himself as Israel's rescuing ally.",
    grammarPoints: [
      {
        tag: "Priestly verb pair (H5647 + H8104)",
        detail:
          "לְעָבְדָהּ וּלְשָׁמְרָהּ (lǝʿāḇdāh ûlǝšāmrāh) combines עָבַד ('serve/minister') and שָׁמַר ('guard'). Together in Num 3:7–8, 8:26, and 18:5–6 they exclusively describe Levitical sanctuary duty.",
      },
      {
        tag: "Unclosed seventh day (H7673)",
        detail:
          "וַיִּשְׁבֹּת (wayyišbōṯ) pictures enthroned cessation, not fatigue. Unlike Days 1–6, Day 7 lacks the closing formula 'evening and morning,' leaving rest open for Heb 4:9.",
      },
      {
        tag: "Rescuing ally (H5828)",
        detail:
          "עֵזֶר כְּנֶגְדּוֹ (ʿēzer kǝneḡdô) means a strong, face-to-face equal counterpart. The noun ʿēzer describes YHWH Himself 16× across the Old Testament (e.g., Ps 121:1–2).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Genesis 2 Hebrew term to its sanctuary or covenant meaning.",
      pairs: [
        { left: "šāḇaṯ (H7673)", right: "Enthroned rest with no closing evening" },
        { left: "ʿāḇaḏ (H5647)", right: "Priestly service inside the sanctuary" },
        { left: "šāmar (H8104)", right: "Guarding sacred space from intrusion" },
        { left: "ʿēzer (H5828)", right: "Strong ally title often used for YHWH" },
      ],
      explanation:
        "Reading Genesis 2 alongside Numbers and the Psalms reveals Eden as a garden-temple entrusted to equal, priestly image-bearers.",
    },
  },

  "sch-gen-2-nephesh": {
    focalVerse: { bookCode: "GEN", chapter: 2, verse: 7 },
    discoveryHook:
      "Genesis 2:7 refuses to split humanity into an immortal ghost trapped inside disposable flesh. When the Master Potter shapes fragile dust and exhales His own breath directly into the nostrils, dust and breath fuse into one whole living person. Humility and royal dignity meet inside a single exhale.",
    grammarPoints: [
      {
        tag: "Potter verb yāṣar (H3335)",
        detail:
          "Describes intimate, hands-on sculpting of clay—the exact verb Isaiah 64:8 draws on when confessing 'we are the clay, You are our Potter.'",
      },
      {
        tag: "Embodied person (H5315 + H2416)",
        detail:
          "נֶפֶשׁ חַיָּה (nepeš ḥayyāh) denotes an animated, whole living being—not a disembodied soul. Paul quotes this clause in 1 Cor 15:45 to contrast Adam with the life-giving Last Adam.",
      },
      {
        tag: "Dust & divine breath (H6083 / H5397)",
        detail:
          "עָפָר (ʿāpār, 'dust', H6083) highlights creaturely dependence, while נְשָׁמָה (nǝšāmāh, 'breath', H5397) marks personal life bestowed directly by God.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew word for 'breath' that God exhaled directly into the dust-formed man.",
      targetStrongs: "H5397",
      explanation:
        "H5397 (נְשָׁמָה, nǝšāmāh) distinguishes God's personal breath of life that transforms dust (H6083) into a living nepeš (H5315).",
    },
  },

  "sch-deep-gen-3-fall": {
    focalVerse: { bookCode: "GEN", chapter: 3, verse: 15 },
    discoveryHook:
      "Because ancient Hebrew had no chapter breaks, Genesis 2:25 flows straight into 3:1 with a razor-sharp sound pun: the couple stands naked and unashamed just as a crafty serpent enters with nearly identical consonants. Yet before God even sentences Adam or Eve, He speaks the first gospel straight over the serpent's head, promising a singular male descendant of the woman who will crush evil at the cost of His own heel.",
    grammarPoints: [
      {
        tag: "Paronomasia across 2:25 → 3:1 (H6175)",
        detail:
          "עֲרוּמִּים (ʿărûmmîm, 'naked') flips directly into עָרוּם (ʿārûm, 'crafty', H6175) modifying נָחָשׁ (nāḥāš, 'serpent', H5175, carrying resonances of divination and shining bronze).",
      },
      {
        tag: "Singular masculine pronoun & seed (H2233)",
        detail:
          "זֶרַע (zeraʿ, 'seed', H2233) normally traces through fathers; calling it the woman's seed paired with singular הוּא (hûʾ, 'he') focuses anticipation on one coming Champion.",
      },
      {
        tag: "Double strike verb šûp (H7779)",
        detail:
          "The same rare verb שׁוּף (šûp, H7779) applies to both antagonists: the serpent strikes His heel, while He crushes the serpent's head—one painful blow delivering a fatal victory.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Hinge Pun Bridging Innocence and Temptation",
      pairs: [
        {
          leftWord: "עֲרוּמִּים",
          leftTranslit: "ʿărûmmîm",
          leftRoots: "ʿ-r-m (plural)",
          leftGloss: "naked & unashamed (Gen 2:25)",
          rightWord: "עָרוּם",
          rightTranslit: "ʿārûm",
          rightRoots: "ʿ-r-m (singular)",
          rightGloss: "crafty / shrewd (Gen 3:1)",
          relation: "Near-identical root",
          dir: "rtl",
        },
        {
          leftWord: "יְשׁוּפְךָ רֹאשׁ",
          leftTranslit: "yǝšûpǝḵā rōʾš",
          leftRoots: "šûp (H7779)",
          leftGloss: "he will crush your head",
          rightWord: "תְּשׁוּפֶנּוּ עָקֵב",
          rightTranslit: "tǝšûpennû ʿāqēḇ",
          rightRoots: "šûp (H7779)",
          rightGloss: "you will strike his heel",
          relation: "Shared verb irony",
          dir: "rtl",
        },
      ],
      takeaway:
        "Without chapter numbers, listeners hear innocence ambushed by cunning—and then hear the exact same strike verb promise the serpent's decisive defeat.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Genesis 3:15 used twice for both crushing the serpent's head and striking the Seed's heel.",
      targetStrongs: "H7779",
      explanation:
        "H7779 (שׁוּף, šûp) links both wounds inside one clause, showing the Messiah's heel-wound brings the serpent's fatal defeat.",
    },
  },

  "sch-deep-gen-3-curse-blood": {
    focalVerse: { bookCode: "GEN", chapter: 3, verse: 24 },
    discoveryHook:
      "After Adam and Eve stitch brittle fig leaves together, God refuses to let them hide behind self-made cover. He personally sheds the first blood and dresses them in priestly tunics of skin before stationing cherubim at the garden's east gate. Centuries later, Israel retraced that exact east-to-west path into the Tabernacle past embroidered cherubim toward the mercy seat.",
    grammarPoints: [
      {
        tag: "Name of faith Ḥawwāh (H2332)",
        detail:
          "Seconds after hearing death's sentence, Adam names his wife חַוָּה (Ḥawwāh, H2332, 'life/living'), clinging to the promised offspring of Gen 3:15.",
      },
      {
        tag: "Priestly garment verb (v. 21)",
        detail:
          "כָּתְנוֹת עוֹר (koṯnôṯ ʿôr, 'tunics of skin') uses the same noun kuttōneṯ later reserved for Aaron's priestly tunics (Exod 28:40). Hiphil וַיַּלְבִּשֵׁם means God personally clothed them.",
      },
      {
        tag: "East-gate guardians (H3742 / H8104)",
        detail:
          "כְּרֻבִים (kǝrûḇîm, H3742) are stationed לִשְׁמֹר ('to guard', H8104)—the very priestly verb Adam failed to perform in 2:15 and the same figures later woven on the Tabernacle veil (Exod 26:31).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each closing image of Genesis 3 to its later Tabernacle or gospel echo.",
      pairs: [
        { left: "Ḥawwāh (H2332)", right: "Named 'Life' in faith right after dust's verdict" },
        { left: "koṯnôṯ ʿôr", right: "Priestly tunic term replacing brittle fig leaves" },
        { left: "kǝrûḇîm (H3742)", right: "Later embroidered on the Holy of Holies veil" },
        { left: "šāmar (H8104)", right: "Guarding the way east of Eden" },
      ],
      explanation:
        "Genesis 3:20–24 plants the seed blueprint of Israel's sacrificial system and the veil torn open at the cross.",
    },
  },

  "sch-gen-4-robets": {
    focalVerse: { bookCode: "GEN", chapter: 4, verse: 7 },
    discoveryHook:
      "Genesis 4:7 hides a startling grammatical clash: the noun 'sin' is feminine, yet the participle 'crouching' right beside it flips abruptly to masculine. That deliberate gender mismatch turns sin from an abstract mistake into a living ambush predator waiting outside Cain's doorway. Even so, God's very first use of the noun 'sin' arrives as patient counsel urging Cain to master it.",
    grammarPoints: [
      {
        tag: "Gender mismatch syntax (H2403 + H7257)",
        detail:
          "חַטָּאת (ḥaṭṭāʾṯ, 'sin', H2403) is grammatically feminine, yet רֹבֵץ (rōḇēṣ, 'crouching', H7257) is a masculine Qal active participle—personifying sin as a lurking beast or demon.",
      },
      {
        tag: "Echo of Gen 3:16",
        detail:
          "The paired clause 'its desire (tǝšûqāṯô) is for you, but you must master (timšāl) it' mirrors Gen 3:16 almost verbatim, marking the escalating battle for dominion after Eden.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "rābiṣu",
        meaning: "Lurking doorway demon or ambush predator; illuminates the sudden masculine participle rōḇēṣ attached to feminine sin.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the masculine Hebrew participle meaning 'crouching' that personifies feminine sin as an ambush predator.",
      targetStrongs: "H7257",
      explanation:
        "H7257 (רֹבֵץ, rōḇēṣ) breaks expected feminine agreement with חַטָּאת to evoke a crouching doorway predator ready to pounce.",
    },
  },

  "sch-deep-gen-5-ten-names": {
    focalVerse: { bookCode: "GEN", chapter: 5, verse: 29 },
    discoveryHook:
      "Eight times Genesis 5 tolls the heavy funeral bell, 'and he died,' until Enoch breaks the rhythm by walking straight into God's presence. Holding six secure Hebrew etymologies distinct from four debated ones keeps scholarship honest—yet the plain Masoretic numbers add a breathtaking surprise: Methuselah's 969 years sum out to end the exact year the Flood arrived, turning the Bible's longest life into a monument to God's patience.",
    grammarPoints: [
      {
        tag: "Lexical precision (H120 / H5146 / H5162)",
        detail:
          "Six names have secure roots—including אָדָם ('man', H120) and נֹחַ ('rest', H5146), explicitly linked by Lamech to נָחַם ('comfort', H5162) in v. 29—while Kenan, Enoch, Methuselah (H4968), and Lamech remain debated.",
      },
      {
        tag: "Iterative Hithpael wayyiṯhallēḵ",
        detail:
          "Used of Enoch in v. 24 ('walked continually with God'), the same stem recalls God walking in Eden (3:8) and breaks the chapter's death refrain.",
      },
      {
        tag: "Masoretic sum (187 + 182 + 600)",
        detail:
          "Methuselah fathered Lamech at 187 (5:25), Lamech fathered Noah at 182 (5:28), and the Flood began in Noah's 600th year (7:6)—totalling 969, Methuselah's exact lifespan.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Methuselah's 969-Year Chronology to the Flood",
      rows: [
        { badge: "187 yrs", ref: "Gen 5:25", text: "Methuselah's age when Lamech is born", barWeight: 32 },
        { badge: "+182 yrs", ref: "Gen 5:28", text: "Lamech's age when Noah is born (369 total)", barWeight: 30 },
        { badge: "+600 yrs", ref: "Gen 7:6", text: "Noah's age when the Flood breaks (969 exact)", barWeight: 100 },
      ],
      takeaway:
        "187 + 182 + 600 = 969: the longest life in Scripture ended the very year judgment finally fell—a vivid portrait of divine long-suffering.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb meaning 'comfort us' that Lamech links directly to Noah's name in Genesis 5:29.",
      targetStrongs: "H5162",
      explanation:
        "H5162 (נָחַם, nāḥam) sounds closely like נֹחַ (Nōaḥ, H5146), casting Noah as a sign of comfort amid the cursed ground.",
    },
  },

  "sch-w6-gen-6-yetser": {
    focalVerse: { bookCode: "GEN", chapter: 6, verse: 6 },
    discoveryHook:
      "Before sending a single drop of rain, Genesis peeks inside God's aching heart. While human hearts shaped every impulse toward evil, God felt piercing, birth-pang grief—never icy indifference. Then verse 8 flips the very two consonants of Noah's name backward to spell grace, proving rescue began with unmerited favor before Noah's righteousness is ever mentioned.",
    grammarPoints: [
      {
        tag: "Potter root yēṣer (H3336)",
        detail:
          "Derived from יָצַר ('shape clay', Gen 2:7), יֵצֶר denotes every sculpted impulse of the לֵב (lēḇ, 'heart/mind', H3820). Later Jewish theology built the yetzer hara/hatov framework from this verse.",
      },
      {
        tag: "Hithpael grief & Niphal regret (H5162 / H6087)",
        detail:
          "וַיִּתְעַצֵּב (wayyiṯʿaṣṣēḇ, H6087) uses the Hithpael stem of the same pain root found in Gen 3:16, paired with נָחַם (nāḥam, H5162) to express deep moral sorrow rather than fickleness.",
      },
      {
        tag: "Grace-first sequence (H2580)",
        detail:
          "Noah finds חֵן (ḥēn, 'grace/favor', H2580) in 6:8—before the narrator calls him righteous in 6:9.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Consonant Reversal: Noah and Grace",
      pairs: [
        {
          leftWord: "נֹחַ",
          leftTranslit: "Nōaḥ",
          leftRoots: "N – Ḥ",
          leftGloss: "Noah ('rest', H5146)",
          rightWord: "חֵן",
          rightTranslit: "Ḥēn",
          rightRoots: "Ḥ – N",
          rightGloss: "grace / favor (H2580)",
          relation: "Exact reversed consonants",
          dir: "rtl",
        },
        {
          leftWord: "יֵצֶר",
          leftTranslit: "yēṣer",
          leftRoots: "y-ṣ-r (H3336)",
          leftGloss: "shaped inclination of heart",
          rightWord: "יָצַר",
          rightTranslit: "yāṣar",
          rightRoots: "y-ṣ-r (H3335)",
          rightGloss: "potter forming clay (Gen 2:7)",
          relation: "Shared root callback",
          dir: "rtl",
        },
      ],
      takeaway:
        "Even before the flood arrives, the storyteller encodes unmerited grace straight into the mirrored consonants of Noah's own name.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Genesis 6:5–8 to its exact nuance.",
      pairs: [
        { left: "yēṣer (H3336)", right: "Shaped impulse from the potter root yāṣar" },
        { left: "wayyiṯʿaṣṣēḇ (H6087)", right: "Deep reflexive heart-grief over violence" },
        { left: "Nōaḥ (נֹחַ)", right: "Consonants N-Ḥ meaning rest" },
        { left: "ḥēn (חֵן, H2580)", right: "Reversed consonants Ḥ-N meaning grace" },
      ],
      explanation:
        "Genesis grounds judgment in God's grieving heart and opens rescue with pure, reversed-name grace.",
    },
  },

  "sch-deep-gen-6-tebah-ark": {
    focalVerse: { bookCode: "GEN", chapter: 6, verse: 14 },
    discoveryHook:
      "God never told Noah to build a sailing ship. He commanded a rudderless chest using a rare Egyptian loanword that appears in only one other story in the entire Old Testament: baby Moses' reed basket floating on the Nile. Both heroes passed through waters of death completely unable to steer themselves, sealed inside a vessel guided strictly by God's hand.",
    grammarPoints: [
      {
        tag: "Rare noun tēḇāh (H8392)",
        detail:
          "תֵּבָה (tēḇāh) replaces the normal Hebrew ship word ʾŏnîyāh. Shared exclusively between Gen 6–9 and Exod 2:3–5, it pictures a floating salvation box or ark-chest.",
      },
      {
        tag: "First covenant noun (H1285)",
        detail:
          "בְּרִית (bǝrîṯ, H1285) debuts in Scripture at Gen 6:18 in Hiphil hăqîmōṯî ('I will establish/confirm My covenant').",
      },
      {
        tag: "Sanctuary proportions",
        detail:
          "Three decks mirror the 3-tier cosmos and Tabernacle; קִנִּים (qinnîm, H7064, lit. 'nests') turns the barge into warm shelter; a single side door anticipates John 10:9.",
      },
    ],
    cognates: [
      {
        language: "Egyptian",
        term: "ḏbt / tb",
        meaning: "Box, chest, or sarcophagus; source of Hebrew tēḇāh ('ark' for Noah and Moses).",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Noah's Consonants & Ark Sanctuary Echo",
      pairs: [
        {
          leftWord: "נֹחַ",
          leftTranslit: "Nōaḥ",
          leftRoots: "N – Ḥ",
          leftGloss: "Noah (rest, 6:9)",
          rightWord: "חֵן",
          rightTranslit: "Ḥēn",
          rightRoots: "Ḥ – N",
          rightGloss: "Grace (favor found, 6:8)",
          relation: "Reversed letters",
          dir: "rtl",
        },
        {
          leftWord: "תֵּבָה",
          leftTranslit: "tēḇāh",
          leftRoots: "H8392",
          leftGloss: "Noah's Flood chest (Gen 6:14)",
          rightWord: "תֵּבָה",
          rightTranslit: "tēḇāh",
          rightRoots: "H8392",
          rightGloss: "Moses' Nile basket (Exod 2:3)",
          relation: "Only 2 OT stories",
          dir: "rtl",
        },
      ],
      takeaway:
        "Both Noah and Moses survived death-waters inside a rudderless tēḇāh, showing deliverance rests entirely on God's grace rather than human steering.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun meaning 'ark/chest' shared only by Noah's Ark and baby Moses' basket.",
      targetStrongs: "H8392",
      explanation:
        "H8392 (תֵּבָה, tēḇāh) is an Egyptian loanword for a box or chest, highlighting total reliance on God's guidance through judgment waters.",
    },
  },

  "sch-deep-gen-6-koper-kippur": {
    focalVerse: { bookCode: "GEN", chapter: 6, verse: 14 },
    discoveryHook:
      "Normally Hebrew calls tar or bitumen ḥēmār, yet only once in the entire Bible God skips that ordinary word and commands Noah to seal the Ark inside and out with kōper—the exact Hebrew root behind Yom Kippur atonement and ransom. Even better, after Exodus shifts the calendar month from seventh to first, the Ark's resting date on Ararat lands on Nisan 17, the exact day of Jesus' resurrection three days after Passover.",
    grammarPoints: [
      {
        tag: "Atonement pitch (H3722 + H3724)",
        detail:
          "וְכָפַרְתָּ … בַּכֹּפֶר (wǝḵāpartā … bakkōper) repeats the k-p-r root shared with כַּפֹּרֶת (kappōreṯ, 'mercy seat') and Yom Kippur. Covering מִבַּיִת וּמִחוּץ ('inside and out') seals both outer life and hidden conscience.",
      },
      {
        tag: "Calendar alignment (Gen 8:4 / Exod 12:2)",
        detail:
          "Month 7, Day 17 (old civil calendar) shifts to Nisan 17 once Exod 12:2 resets Aviv/Nisan as Month 1—falling three days after Passover's Nisan 14 sacrifice.",
      },
      {
        tag: "New-creation wind (Gen 8:1)",
        detail:
          "וַיַּעֲבֵר אֱלֹהִים רוּחַ ('God caused a wind/Spirit to pass over') deliberately replays Gen 1:2's rûaḥ over the waters.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Atonement Pitch & Rest Pun in the Flood Narrative",
      pairs: [
        {
          leftWord: "וְכָפַרְתָּ",
          leftTranslit: "wǝḵāpartā",
          leftRoots: "k-p-r (H3722)",
          leftGloss: "coat / make atonement (Gen 6:14)",
          rightWord: "בַּכֹּפֶר",
          rightTranslit: "bakkōper",
          rightRoots: "k-p-r (H3724)",
          rightGloss: "with pitch / ransom price",
          relation: "Yom Kippur root",
          dir: "rtl",
        },
        {
          leftWord: "נֹחַ",
          leftTranslit: "Nōaḥ",
          leftRoots: "n-ḥ (H5146)",
          leftGloss: "Noah ('rest')",
          rightWord: "וַתָּנַח",
          rightTranslit: "wattānaḥ",
          rightRoots: "n-w-ḥ (Gen 8:4)",
          rightGloss: "the ark rested on Ararat",
          relation: "Resting day pun",
          dir: "rtl",
        },
      ],
      takeaway:
        "What kept Noah dry wasn't sinless planks—it was God-prescribed atonement covering inside and out until rest arrived on Nisan 17.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun for 'pitch/ransom' in Genesis 6:14 that shares its root with Yom Kippur.",
      targetStrongs: "H3724",
      explanation:
        "H3724 (כֹּפֶר, kōper) replaces ordinary bitumen (ḥēmār) to paint the Ark as a vessel sealed inside and out with covering atonement.",
    },
  },

  "sch-w7-gen-9-qeshet": {
    focalVerse: { bookCode: "GEN", chapter: 9, verse: 16 },
    discoveryHook:
      "Biblical Hebrew has no separate soft word for 'rainbow.' The noun qešeṯ simply means a warrior's archery bow. By hanging His bow in the clouds pointed upward away from earth, God signs a unilateral ceasefire with every living creature—and promises He Himself will look at it and remember.",
    grammarPoints: [
      {
        tag: "Martial noun qešeṯ (H7198)",
        detail:
          "Always designates an archer's weapon elsewhere (e.g., Gen 27:3; Ps 7:12). Here it hangs unstrung in the sky as a sign of peace rather than assault.",
      },
      {
        tag: "Sevenfold covenant refrain (H1285 / H5769)",
        detail:
          "בְּרִית (bǝrîṯ, H1285) rings 7× across vv. 9–17, explicitly qualified as עוֹלָם (ʿôlām, 'everlasting', H5769) and extending to every nepeš ḥayyāh on earth.",
      },
      {
        tag: "Divine remembrance (H2142)",
        detail:
          "וּזְכַרְתִּי ('and I will remember', H2142) makes the sign God's own pledge first—later echoed by the rainbow circling His throne in Rev 4:3.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun in Genesis 9:16 that literally means a warrior's 'bow' as well as 'rainbow.'",
      targetStrongs: "H7198",
      explanation:
        "H7198 (קֶשֶׁת, qešeṯ) portrays a divine warrior hanging up His bow after the Flood as a permanent, unconditional ceasefire.",
    },
  },

  "sch-w6-gen-11-balal": {
    focalVerse: { bookCode: "GEN", chapter: 11, verse: 7 },
    discoveryHook:
      "Tower-builders boast in Hebrew, 'Let us brick bricks,' and God answers by flipping their exact three consonants backward into 'Let us confuse.' That wicked wordplay anchors a tightly balanced nine-verse chiasm where the entire lofty empire hinges on one tiny comic sentence in the center: God had to come down just to see their skyscraper.",
    grammarPoints: [
      {
        tag: "Consonant flip L-B-N ↔ N-B-L",
        detail:
          "The builders' boast נִלְבְּנָה לְבֵנִים ('let us make bricks', v. 3) uses root l-b-n, which God flips directly into נָבְלָה ('let us confuse', v. 7, H1101, בָּלַל bālal)—mocking their ambition.",
      },
      {
        tag: "Echoing imperative hāḇāh (H3051)",
        detail:
          "Human arrogance opens twice with הָבָה ('Come on!', vv. 3–4); God hijacks the identical exhortation in v. 7 ('Come on, let Us go down!').",
      },
      {
        tag: "The stolen name motif (H8034)",
        detail:
          "Babel strives to forge a שֵׁם (šēm, 'name/monument', H8034) by control—immediately answered in Gen 12:2 when God freely gives Abram a great name.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "Bāb-ilim",
        meaning: "Prestigious city name meaning 'Gate of the God'; Genesis rejects it via Hebrew satire linking Babel to bālal ('confuse/babble').",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Concentric Chiasm of the Tower of Babel (Gen 11:1–9)",
      lines: [
        { tier: "A", indent: 0, ref: "Gen 11:1", text: "Whole earth has one language and the same words" },
        { tier: "B", indent: 1, ref: "Gen 11:2", text: "They settle together in the plain of Shinar" },
        { tier: "C", indent: 2, ref: "Gen 11:3", text: "'Come, let us make bricks' (L-B-N)" },
        { tier: "D", indent: 3, ref: "Gen 11:4", text: "'Let us build a city & tower' to avoid scattering" },
        { tier: "E", indent: 4, ref: "Gen 11:5", text: "The LORD came down to see the city and tower", isPivot: true },
        { tier: "D'", indent: 3, ref: "Gen 11:7", text: "'Come, let Us go down and confuse' (N-B-L)" },
        { tier: "C'", indent: 2, ref: "Gen 11:8", text: "They stop building the city" },
        { tier: "B'", indent: 1, ref: "Gen 11:9a", text: "It is named Babel ('confusion')" },
        { tier: "A'", indent: 0, ref: "Gen 11:9b", text: "The LORD scatters them over the whole earth" },
      ],
      takeaway:
        "Everything humanity builds upward hinges on the center irony of v. 5: the tower reaching 'the heavens' is so small God must stoop down just to inspect it.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb meaning 'confuse' in Genesis 11:7 that reverses the consonants of 'brick.'",
      targetStrongs: "H1101",
      explanation:
        "H1101 (בָּלַל, bālal / nāḇǝlāh) flips L-B-N into N-B-L and satirically renames Babylon away from 'Gate of God' to 'Confusion.'",
    },
  },

  "sch-gen-12-barak": {
    focalVerse: { bookCode: "GEN", chapter: 12, verse: 3 },
    discoveryHook:
      "Inside just two verses, God speaks the root 'bless' five separate times—deliberately counter-punching the five curses that darkened Genesis 3 through 11. Even the grammatical stem at the climax matters: it promises that every family tied to the cursed soil will find blessing through Abram's line, reversing Eden's ruin on a global scale.",
    grammarPoints: [
      {
        tag: "Ethical dative lek-lǝḵā",
        detail:
          "לֶךְ־לְךָ ('go, for yourself') appears only twice in the OT—opening Abram's journey in Gen 12:1 and crowning his sacrifice test in Gen 22:2.",
      },
      {
        tag: "Niphal/Hithpael debate (H1288)",
        detail:
          "וְנִבְרְכוּ (wǝniḇrǝḵû) is Niphal, conveying passive ('be blessed') or middle ('find blessing for themselves'). Compare the Hithpael parallel in Gen 22:18 ('bless themselves by').",
      },
      {
        tag: "Soil callback hā-ʾădāmāh (H127)",
        detail:
          "Saying 'all families of the ground' rather than merely 'nations' ties Abram's call directly back to the cursed soil of Gen 3:17.",
      },
    ],
    witnessCard: {
      verseRef: "Genesis 12:3",
      cruxTitle: "Niphal Passive vs. Reflexive Blessing",
      columns: [
        {
          witness: "MT (Gen 12:3)",
          reading: "וְנִבְרְכוּ בְךָ",
          dir: "rtl",
          translation: "shall be blessed / find blessing in you",
          note: "Niphal stem supports either passive reception or middle 'obtain blessing.'",
        },
        {
          witness: "LXX (Acts 3:25 / Gal 3:8)",
          reading: "ἐνευλογηθήσονται ἐν σοί",
          dir: "ltr",
          translation: "will be blessed in you",
          note: "Future passive Greek rendering adopted directly in New Testament preaching.",
        },
        {
          witness: "MT Parallel (Gen 22:18)",
          reading: "וְהִתְבָּרְכוּ בְזַרְעֲךָ",
          dir: "rtl",
          translation: "shall bless themselves / be blessed by your seed",
          note: "Hithpael stem highlights nations invoking Abram's seed as their blessing standard.",
        },
      ],
      verdict:
        "Whether passive or middle, God makes Abram's household the worldwide channel through which blessing overtakes curse.",
    },
    diagram: {
      kind: "meter",
      title: "Five Blessings Countering the Five Curses of Genesis 3–11",
      rows: [
        { badge: "Curses 1–5", ref: "Gen 3–11", text: "Serpent, ground, Cain, Canaan, and scattered Babel", barWeight: 100 },
        { badge: "Bārak × 5", ref: "Gen 12:2–3", script: "בָּרַךְ", dir: "rtl", text: "I will bless · be a blessing · bless · bless you · be blessed", barWeight: 100 },
      ],
      takeaway:
        "Abrahamic election is never an exclusive club—it is God's fivefold rescue plan aimed at every cursed family on earth.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew phrase in Genesis 12:1–3 to its grammatical or canonical role.",
      pairs: [
        { left: "lek-lǝḵā", right: "Ethical dative bookending Gen 12:1 and Gen 22:2" },
        { left: "bārak × 5 (H1288)", right: "Counters the five curses of Genesis 3–11" },
        { left: "wǝniḇrǝḵû (Niphal)", right: "Passive/middle 'will be blessed / find blessing'" },
        { left: "hā-ʾădāmāh (H127)", right: "Links blessing directly back to cursed Gen 3 soil" },
      ],
      explanation:
        "Grammar, repetition, and word choice unite Gen 12:1–3 into the hinge turning primeval curse into global mission.",
    },
  },

  "sch-w7-gen-14-elyon": {
    focalVerse: { bookCode: "GEN", chapter: 14, verse: 19 },
    discoveryHook:
      "Suddenly a non-Israelite priest-king steps out of Salem carrying bread and wine, blessing Abram in the name of God Most High, Creator of heaven and earth. Three verses later Abram repeats that exact royal title—yet fuses the covenant name YHWH directly in front of it, declaring that Salem's Most High God is none other than Israel's LORD.",
    grammarPoints: [
      {
        tag: "Epithet fusion (H5945 + H7069)",
        detail:
          "Melchizedek invokes אֵל עֶלְיוֹן קֹנֵה שָׁמַיִם וָאָרֶץ ('God Most High, Maker/Owner of heaven and earth'); Abram answers with יְהוָה אֵל עֶלְיוֹן, equating both titles completely.",
      },
      {
        tag: "Royal priest-king names",
        detail:
          "מַלְכִּי־צֶדֶק ('King of Righteousness', H4442) rules שָׁלֵם ('Peace', H8004)—anticipating Psalm 110:4 and Hebrews 7 centuries before Levi existed.",
      },
    ],
    cognates: [
      {
        language: "Ugaritic / Akkadian",
        term: "qny / Urusalim",
        meaning: "Ugaritic poetry uses qny ('creator/possessor') for the high god El; Amarna Letters (~1350 BC) preserve Urusalim, echoing Salem.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew participle meaning 'Creator' or 'Possessor' used in both Ugaritic poetry and Melchizedek's blessing.",
      targetStrongs: "H7069",
      explanation:
        "H7069 (קֹנֵה, qōnēh) declares absolute ownership and creative sovereignty over both heaven and earth.",
    },
  },

  "sch-gen-15-aman": {
    focalVerse: { bookCode: "GEN", chapter: 15, verse: 6 },
    discoveryHook:
      "Six Hebrew words in Genesis 15:6 power Paul's entire argument in Romans 4 and Galatians 3. The verb translated 'believed' is the causative form of the root behind 'Amen,' describing someone leaning their full weight onto solid bedrock. Then a bookkeeping verb transfers righteousness straight onto Abram's ledger before he accomplishes a single law-keeping feat.",
    grammarPoints: [
      {
        tag: "Hiphil we-heʾĕmîn (H539)",
        detail:
          "From אָמַן (root of 'Amen'), the Hiphil stem conveys settled, ongoing trust—treating God's promise as utterly reliable ground rather than fleeting optimism.",
      },
      {
        tag: "Accounting verb ḥāšaḇ (H2803)",
        detail:
          "Rendered ἐλογίσθη (elogisthē) in the LXX and Rom 4:3, חָשַׁב denotes reckoning or crediting a value to an account, pairing directly with צְדָקָה (ṣǝḏāqāh, 'righteousness', H6666).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew accounting verb meaning 'credited' or 'reckoned' in Genesis 15:6.",
      targetStrongs: "H2803",
      explanation:
        "H2803 (חָשַׁב, ḥāšaḇ) became the cornerstone term for justification by faith when Paul cited the LXX rendering elogisthē.",
    },
  },

  "sch-w7-gen-17-shadday": {
    focalVerse: { bookCode: "GEN", chapter: 17, verse: 1 },
    discoveryHook:
      "After thirteen silent years, God reopens covenant conversation by calling Himself El Shadday and asking Abram to walk 'wholeheartedly,' never 'sinlessly.' Even more remarkably, when God renames both Abram and Sarai, He drops the Hebrew breath-letter 'h' from His own covenant name directly inside both of theirs.",
    grammarPoints: [
      {
        tag: "Divine title ʾĒl Šadday (H7706)",
        detail:
          "Linked by scholars either to Akkadian šadû ('mountain,' unshakeable strength) or Hebrew šādayim ('life-giving nourisher').",
      },
      {
        tag: "Wholeness adjective tāmîm (H8549)",
        detail:
          "תָּמִים means undivided integrity—the same term later qualifying unblemished Passover lambs—rather than impossible sinless perfection.",
      },
      {
        tag: "Shared breath-letter ה",
        detail:
          "Both אַבְרָהָם (Abraham) and שָׂרָה (Sarah) receive the letter hē (ה) from YHWH, sealing covenant belonging before circumcision is commanded.",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "šadû",
        meaning: "Mountain; a major proposed cognate behind Hebrew Šadday ('the Mountain One'—immovable, mighty God).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Genesis 17 covenant marker to its meaning.",
      pairs: [
        { left: "ʾĒl Šadday (H7706)", right: "Almighty / Mountain One or Nourisher" },
        { left: "tāmîm (H8549)", right: "Wholehearted integrity, not sinless perfection" },
        { left: "Letter ה (hē)", right: "Breath-letter from YHWH placed in both new names" },
        { left: "bǝrîṯ (H1285)", right: "Everlasting covenant established before circumcision" },
      ],
      explanation:
        "Grace precedes every covenant sign: God shares His own name-letter with Abraham and Sarah and invites undivided loyalty.",
    },
  },

  "sch-w7-gen-18-shophet": {
    focalVerse: { bookCode: "GEN", chapter: 18, verse: 25 },
    discoveryHook:
      "Standing at the edge of Sodom's judgment, Abraham dares to cross-examine God using God's own standard of justice: 'Far be it from You! Will not the Judge of all the earth do right?' Six straight times Abraham drops the number lower, and God never once says no—He simply keeps granting mercy until Abraham stops asking.",
    grammarPoints: [
      {
        tag: "Strong oath formula ḥālîlāh (H2486)",
        detail:
          "חָלִלָה לְּךָ ('profane/far be it from You!') invokes sacred abhorrence against confusing righteous and wicked.",
      },
      {
        tag: "Participle šōpēṭ (H8199) + mišpāṭ (H4941)",
        detail:
          "Both stem from the same root: the Judge (šōpēṭ) embodies active justice (mišpāṭ), paired in v. 19 with צְדָקָה (ṣǝḏāqāh, 'righteousness', H6666).",
      },
    ],
    witnessCard: {
      verseRef: "Genesis 18:22",
      cruxTitle: "Tiqqun Sopherim: Who Stood Before Whom?",
      columns: [
        {
          witness: "MT (Traditional Reading)",
          reading: "וְאַבְרָהָם עוֹדֶנּוּ עֹמֵד לִפְנֵי יְהוָה",
          dir: "rtl",
          translation: "Abraham remained standing before the LORD",
          note: "Preserved by Masoretic scribes as reverent deference toward God.",
        },
        {
          witness: "Pre-Tiqqun Sopherim Tradition",
          reading: "וַיהוָה עוֹדֶנּוּ עֹמֵד לִפְנֵי אַבְרָהָם",
          dir: "rtl",
          translation: "The LORD remained standing before Abraham",
          note: "Rabbinic lists of scribal emendations record the original wording as startling divine patience.",
        },
      ],
      verdict:
        "Even the scribal note highlights astonishing grace: God lingered in conversation waiting for Abraham's intercession.",
    },
    diagram: {
      kind: "meter",
      title: "Abraham's Six Rounds of Intercession (Gen 18:23–32)",
      rows: [
        { badge: "50", ref: "Gen 18:24", text: "Granted — 'I will spare the whole place'", barWeight: 100 },
        { badge: "45", ref: "Gen 18:28", text: "Granted — 'I will not destroy it'", barWeight: 90 },
        { badge: "40", ref: "Gen 18:29", text: "Granted — 'For the sake of forty'", barWeight: 80 },
        { badge: "30", ref: "Gen 18:30", text: "Granted — 'I will not do it'", barWeight: 60 },
        { badge: "20", ref: "Gen 18:31", text: "Granted — 'I will not destroy it'", barWeight: 40 },
        { badge: "10", ref: "Gen 18:32", text: "Granted — Abraham stopped asking before God said no", barWeight: 20 },
      ],
      takeaway:
        "God never refused a single plea—mercy remained open at every step of Abraham's bold descent.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew participle meaning 'the Judge' in Genesis 18:25.",
      targetStrongs: "H8199",
      explanation:
        "H8199 (שֹׁפֵט, šōpēṭ) shares its root directly with מִשְׁפָּט (mišpāṭ, 'right/justice', H4941), anchoring Abraham's bold appeal in God's own character.",
    },
  },

  "sch-w7-gen-21-tsachaq": {
    focalVerse: { bookCode: "GEN", chapter: 21, verse: 2 },
    discoveryHook:
      "One Hebrew verb for laughter threads four chapters from shock to disbelief to pure delight. When God personally shows up at the exact appointed hour, He turns Sarah's bitter private laugh into a public chorus—stamping miracle joy onto Isaac's name every time his mother called him home for dinner.",
    grammarPoints: [
      {
        tag: "Covenant timing lammôʿēḏ (H4150)",
        detail:
          "At the exact appointed time promised a year earlier, echoing the festival-clock noun of Gen 1:14—never early, never late.",
      },
      {
        tag: "Visitation verb pāqaḏ (21:1)",
        detail:
          "פָּקַד ('attended/visited') signals decisive mercy shattering barren impossibility, echoed by Zechariah in Luke 1:68.",
      },
      {
        tag: "Root chime ṣāḥaq / Yiṣḥāq",
        detail:
          "צָחַק ('laugh') evolves from Abraham's astonishment (17:17) and Sarah's skepticism (18:12) into overflowing joy in 21:6.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Three Chapters of Laughter Resolved in One Name",
      pairs: [
        {
          leftWord: "וַיִּצְחָק",
          leftTranslit: "wayyiṣḥāq",
          leftRoots: "ṣ-ḥ-q (17:17 / 18:12)",
          leftGloss: "shocked / cynical laughter",
          rightWord: "יִצְחָק",
          rightTranslit: "Yiṣḥāq",
          rightRoots: "ṣ-ḥ-q (H3327)",
          rightGloss: "'He Laughs' — miracle joy (21:6)",
          relation: "Same root redeemed",
          dir: "rtl",
        },
      ],
      takeaway:
        "God does not erase human doubt—He transforms the very word that marked disbelief into a lifelong testimony of promise fulfilled.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Genesis 21:1–7 Hebrew word to its narrative function.",
      pairs: [
        { left: "pāqaḏ (21:1)", right: "God personally showing up in rescue" },
        { left: "lammôʿēḏ (H4150)", right: "At the exact appointed time promised" },
        { left: "ṣāḥaq", right: "Verb moving from doubt to ringing joy" },
        { left: "Yiṣḥāq (H3327)", right: "Name turning miracle laughter into memory" },
      ],
      explanation:
        "Every Hebrew key term in Genesis 21:1–7 underscores God's punctual faithfulness.",
    },
  },

  "sch-gen-22-yireh": {
    focalVerse: { bookCode: "GEN", chapter: 22, verse: 14 },
    discoveryHook:
      "The Hebrew verb 'to see' stitches all of Genesis 22 together and bursts open inside one doubled wordplay at the summit of Moriah. Abraham names the ridge with the active verb 'the LORD will see to it,' and Moses adds a passive echo turning the promise toward the future: 'On the mount of the LORD, He will be seen.'",
    grammarPoints: [
      {
        tag: "Qal imperfect yirʾeh (H7200)",
        detail:
          "Active stem in both v. 8 ('God will see for Himself to the lamb') and v. 14a ('the LORD will see/provide').",
      },
      {
        tag: "Niphal imperfect yērāʾeh (H7200)",
        detail:
          "Passive/reflexive stem in v. 14b ('it will be seen / He will appear')—pointing beyond the substitute ram to God revealing Himself on Jerusalem's ridge.",
      },
      {
        tag: "Fivefold motif thread",
        detail:
          "From Abraham seeing the mountain afar off (v. 4) to spotting the ram (v. 13), rāʾāh frames the entire test around God's watchful provision.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Double Vision on Mount Moriah (Gen 22:14)",
      pairs: [
        {
          leftWord: "יִרְאֶה",
          leftTranslit: "yirʾeh",
          leftRoots: "r-ʾ-h (Qal, H7200)",
          leftGloss: "He will see / provide",
          rightWord: "יֵרָאֶה",
          rightTranslit: "yērāʾeh",
          rightRoots: "r-ʾ-h (Niphal, H7200)",
          rightGloss: "it will be seen / He will appear",
          relation: "Active ↔ Passive stem shift",
          dir: "rtl",
        },
      ],
      takeaway:
        "Switching from Qal to Niphal binds divine provision directly to divine appearing on the same mountain ridge.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew verbal stem and phrase from Genesis 22 to its exact meaning.",
      pairs: [
        { left: "Qal יִרְאֶה (yirʾeh)", right: "Active: 'the LORD will see / provide'" },
        { left: "Niphal יֵרָאֶה (yērāʾeh)", right: "Passive: 'it will be seen / He will appear'" },
        { left: "ʾĔlōhîm yirʾeh-lô (v. 8)", right: "'God will see for Himself to the lamb'" },
        { left: "rāʾāh (H7200)", right: "Shared root linking seeing, providing, appearing" },
      ],
      explanation:
        "The shift from Qal yirʾeh to Niphal yērāʾeh turns Abraham's naming of Moriah into a double-layered promise of provision and revelation.",
    },
  },

  "sch-w7-gen-24-chesed": {
    focalVerse: { bookCode: "GEN", chapter: 24, verse: 27 },
    discoveryHook:
      "God's most famous Old Testament description—steadfast love and faithfulness—debuts not on Mount Sinai but inside an unnamed servant's thank-you prayer beside a dusty well. He asked for ordinary observable kindness, and Rebekah responded by hauling roughly 250 to 300 gallons of water for ten parched camels without knowing who was watching.",
    grammarPoints: [
      {
        tag: "Debut of covenant pair (H2617 + H571)",
        detail:
          "חֶסֶד וֶאֱמֶת (ḥesed we-ʾĕmeṯ) appears here for the very first time in Scripture, echoing forward to Exod 34:6 and John 1:14 ('grace and truth').",
      },
      {
        tag: "Guidance verb nāḥāh (H5148)",
        detail:
          "Paired with דֶּרֶךְ ('road/journey', H1870), 'On the road the LORD led me' celebrates quiet providence unfolding inside everyday obedience.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew word for 'kindness/steadfast love' making its debut paired with 'faithfulness' in Genesis 24:27.",
      targetStrongs: "H2617",
      explanation:
        "H2617 (חֶסֶד, ḥesed) joins אֱמֶת (ʾĕmeṯ, H571) here for the first time in the Bible—a covenant trademark echoing all the way to John 1:14.",
    },
  },

  "sch-w6-gen-28-sullam": {
    focalVerse: { bookCode: "GEN", chapter: 28, verse: 12 },
    discoveryHook:
      "Jacob's famous 'ladder' is a one-time Hebrew word pointing not to a shaky wooden rung-ladder, but to a monumental stepped temple ramp linking earth and sky. Even the preposition right beside it sparkles with double grace: it can mean God stood high at the top of the ramp or stooped right beside the sleeping fugitive on the dirt.",
    grammarPoints: [
      {
        tag: "Hapax legomenon sullām (H5551)",
        detail:
          "סֻלָּם (sullām) occurs only here in the entire OT, tied to root sālal ('heap up a highway/ramp', Isa 57:14) and rendered κλίμαξ (klimax) in the LXX and John 1:51.",
      },
      {
        tag: "Anti-Babylon title (v. 17)",
        detail:
          "שַׁעַר הַשָּׁמַיִם (šaʿar haš-šāmayim, 'Gate of Heaven') reclaims Babel's proud title freely as God's own gift at Bethel ('House of God').",
      },
    ],
    cognates: [
      {
        language: "Akkadian",
        term: "simmiltu",
        meaning: "Stepped temple staircase or ramp used in cultic architecture; closest ANE cognate to Hebrew hapax sullām.",
      },
    ],
    witnessCard: {
      verseRef: "Genesis 28:13",
      cruxTitle: "Preposition ʿĀlāyw: 'Above It' or 'Beside Him'?",
      columns: [
        {
          witness: "MT (ʿālāyw)",
          reading: "נִצָּב עָלָיו",
          dir: "rtl",
          translation: "standing above it [the ramp] / beside him [Jacob]",
          note: "3rd-masc. singular suffix refers grammatically to either sullām or sleeping Jacob.",
        },
        {
          witness: "LXX (ἐπ᾽ αὐτῆς)",
          reading: "ἐπεστήρικτο ἐπ᾽ αὐτῆς",
          dir: "ltr",
          translation: "stood fixed upon it [the stairway]",
          note: "Feminine pronoun forces reference to κλίμαξ ('stairway'), emphasizing heavenly authority.",
        },
      ],
      verdict:
        "Hebrew leaves both nuances live at once: YHWH reigns supreme over the stairway while drawing near to a runaway sleeper.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the one-time Hebrew word (hapax legomenon) translated 'ladder' in Genesis 28:12.",
      targetStrongs: "H5551",
      explanation:
        "H5551 (סֻלָּם, sullām) occurs only in Genesis 28:12, evoking a monumental stepped ramp linking heaven and earth—fulfilled in Christ (John 1:51).",
    },
  },

  "sch-w6-gen-32-abaq": {
    focalVerse: { bookCode: "GEN", chapter: 32, verse: 30 },
    discoveryHook:
      "At the Jabbok ford, Hebrew stacks three nearly identical sounding names—Jabbok, Jacob, and 'wrestle'—into a breathless oral pun. The rare verb for wrestling echoes both 'dust' and 'embrace,' while Hosea later explains the bout wasn't won by muscle at all: Jacob prevailed by weeping and clinging for grace.",
    grammarPoints: [
      {
        tag: "Hapax verb ʾāḇaq (vv. 24–25)",
        detail:
          "אָבַק ('wrestle') occurs solely in this scene, chiming with אָבָק ('dust'), חָבַק ('embrace'), יַבֹּק (Jabbok), and יַעֲקֹב (Jacob).",
      },
      {
        tag: "Dual etymology of Yiśrāʾēl",
        detail:
          "יִשְׂרָאֵל joins שָׂרָה ('strive/persevere') and אֵל ('God'), honoring both 'one who strives with God' and 'God prevails.'",
      },
      {
        tag: "Face-to-face wonder (H6440)",
        detail:
          "Jacob names the site פְּנִיאֵל (Pǝnîʾēl, H6439) from פָּנִים ('face', H6440), marveling that seeing God brought survival rather than death.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Fivefold Sound Play at the Jabbok Ford",
      pairs: [
        {
          leftWord: "יַבֹּק / יַעֲקֹב",
          leftTranslit: "Yabbōq / Yaʿăqōḇ",
          leftRoots: "b-q / q-b",
          leftGloss: "Jabbok ford · Jacob the heel-grabber",
          rightWord: "יֵאָבֵק",
          rightTranslit: "yēʾāḇēq",
          rightRoots: "ʾ-b-q (vv. 24–25)",
          rightGloss: "wrestled (only here in OT)",
          relation: "Sound & consonant chime",
          dir: "rtl",
        },
        {
          leftWord: "אָבָק",
          leftTranslit: "ʾāḇāq",
          leftRoots: "ʾ-b-q",
          leftGloss: "dust (rolling in dirt)",
          rightWord: "חָבַק",
          rightTranslit: "ḥāḇaq",
          rightRoots: "ḥ-b-q",
          rightGloss: "embrace (clinging tightly)",
          relation: "Double semantic pun",
          dir: "rtl",
        },
      ],
      takeaway:
        "Jacob walks away limping—losing his hip socket yet winning a new covenant name through clinging tears (Hos 12:3–4).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Genesis 32:24–30 to its sound play or theological insight.",
      pairs: [
        { left: "ʾāḇaq (vv. 24–25)", right: "Rare wrestling verb chiming with dust and embrace" },
        { left: "Yaʿăqōḇ / Yabbōq", right: "Name and river echoed inside the verb yēʾāḇēq" },
        { left: "Yiśrāʾēl", right: "Both 'strives with God' and 'God prevails'" },
        { left: "Pǝnîʾēl (H6439)", right: "'Face of God' — life spared in encounter" },
      ],
      explanation:
        "Genesis 32 turns a dark night in the dust into a masterclass of Hebrew sound play and clinging grace.",
    },
  },

  "sch-w7-gen-37-passim": {
    focalVerse: { bookCode: "GEN", chapter: 37, verse: 3 },
    discoveryHook:
      "Forget the simple striped sweater from childhood pictures: the phrase describing Joseph's special coat appears in only one other verse in the entire Old Testament—on King David's royal daughters. Jacob was not just playing favorites; he handed seventeen-year-old Joseph an ornate, aristocratic robe that exempted him from sweaty fieldwork and signaled management authority over his older brothers.",
    grammarPoints: [
      {
        tag: "Rare phrase kǝṯōneṯ passîm (H3801 + H6446)",
        detail:
          "Shared only with 2 Sam 13:18, כְּתֹנֶת פַּסִּים denotes either a long-sleeved, ankle-length robe of nobility or a richly embroidered tunic—clearly marking status over ordinary shepherds.",
      },
      {
        tag: "Favorite-son idiom (v. 3)",
        detail:
          "בֶּן־זְקֻנִים ('son of his old age') repeats the destructive parental favoritism seen earlier in Gen 25:28.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the rare Hebrew word in Genesis 37:3 that appears with 'robe' only here and for David's royal daughters in 2 Samuel 13:18.",
      targetStrongs: "H6446",
      explanation:
        "H6446 (פַּסִּים, passîm) marks an ornate or long-sleeved aristocratic garment—fueling the brothers' explosive jealousy.",
    },
  },

  "sch-w7-gen-41-egyptian": {
    focalVerse: { bookCode: "GEN", chapter: 41, verse: 38 },
    discoveryHook:
      "Egyptologists smile when they read Joseph's promotion ceremony, because nearly every word smells authentically of the Nile court. From the fine linen robe and the classic gold neck-collar to the shouted herald cry and Joseph's new throne name, the Hebrew narrator accurately embeds real Egyptian vocabulary—even as pagan Pharaoh publicly recognizes God's Spirit inside Joseph.",
    grammarPoints: [
      {
        tag: "Spirit recognition (H7307)",
        detail:
          "Pharaoh himself speaks the phrase ר֫וּחַ אֱלֹהִים (rûaḥ ʾĕlōhîm, 'Spirit of God', H7307), echoing Gen 1:2 as God's wisdom elevates a Hebrew prisoner.",
      },
      {
        tag: "Court loanwords (vv. 42–45)",
        detail:
          "Fine linen (šēš), gold collar (rǝḇîḏ), herald shout (ʾabrēk), and royal name (Ṣāpǝnaṯ Paʿnēaḥ) reflect authentic Egyptian royal investiture.",
      },
    ],
    cognates: [
      {
        language: "Egyptian",
        term: "šś / ib-r-k",
        meaning: "šś = fine royal linen (Hebrew šēš); ib-r-k = 'attention / bow down' behind the herald cry ʾabrēk in Gen 41:43.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Egyptian court element in Genesis 41:42–45 to its historical meaning.",
      pairs: [
        { left: "šēš", right: "Fine Egyptian royal linen (from Egyptian šś)" },
        { left: "rǝḇîḏ", right: "Heavy 'Gold of Honor' neck-collar reward" },
        { left: "ʾabrēk", right: "Herald cry meaning 'Attention / Bow down!'" },
        { left: "Ṣāpǝnaṯ Paʿnēaḥ", right: "Joseph's Egyptian throne name ('God speaks and lives')" },
      ],
      explanation:
        "Even the loanwords in Genesis 41 anchor Joseph's promotion vividly inside authentic Egyptian royal protocol.",
    },
  },

  "sch-w7-gen-45-shalach": {
    focalVerse: { bookCode: "GEN", chapter: 45, verse: 5 },
    discoveryHook:
      "Three times inside four breathless verses, Joseph takes the betrayal that robbed thirteen years of his youth and stamps one surprising Hebrew verb right over it: 'God sent me ahead.' He never pretends his brothers didn't sell him—he names their sin plainly—yet rescues them from self-hatred by showing whose hand held the steering wheel all along.",
    grammarPoints: [
      {
        tag: "Triple emphasis šālaḥ (H7971)",
        detail:
          "שָׁלַח ('sent') repeats in vv. 5, 7, and 8, climaxing in v. 8's emphatic contrast: 'not you sent me here, but God' (lōʾ-ʾattem … kî hāʾĕlōhîm).",
      },
      {
        tag: "Remnant preview (v. 7)",
        detail:
          "שְׁאֵרִית (šǝʾērîṯ, 'remnant', H7611) makes an early covenant debut—preserving a living seed through famine.",
      },
      {
        tag: "Vizier title (v. 8)",
        detail:
          "Calling himself 'father to Pharaoh' mirrors the authentic Egyptian honorary title borne by top royal viziers.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb meaning 'sent' that Joseph repeats three times to reinterpret betrayal as divine mission.",
      targetStrongs: "H7971",
      explanation:
        "H7971 (שָׁלַח, šālaḥ) moves the brothers' guilt into God's saving providence—saving lives (H4241) without denying human responsibility.",
    },
  },

  "sch-w6-gen-49-shiloh": {
    focalVerse: { bookCode: "GEN", chapter: 49, verse: 10 },
    discoveryHook:
      "Genesis 49:10 contains one of the most celebrated consonant puzzles in the entire Torah. Because the original Hebrew lacked vowel points, the three consonants of 'Shiloh' can be divided to read 'He to whom it belongs,' 'tribute to Him,' or the sanctuary-peace title 'Shiloh.' Remarkably, every major textual witness across Judaism and early Christianity converges straight onto a coming messianic King.",
    grammarPoints: [
      {
        tag: "Unpointed consonant cluster š-l-h (H7886)",
        detail:
          "Vowel points (niqqud) arrived roughly a thousand years after Moses, leaving שִׁילֹה open to careful parsing as šellōh ('to whom it belongs'), šay lōh ('tribute to him'), or proper name Šîlōh.",
      },
      {
        tag: "Global royal reach (H7626 / H5971)",
        detail:
          "שֵׁבֶט (šēḇeṭ, 'scepter', H7626) joins rare poetic mǝḥōqēq ('ruler's staff') and יִקְּהַת עַמִּים ('obedience of the peoples', H5971), projecting Judah's rule far beyond Israel.",
      },
    ],
    witnessCard: {
      verseRef: "Genesis 49:10",
      cruxTitle: "Parsing שִׁילֹה (Šîlōh) vs. שֶׁלֹּה (Šellōh)",
      columns: [
        {
          witness: "MT (Masoretic Text)",
          reading: "עַד כִּי־יָבֹא שִׁילֹה",
          dir: "rtl",
          translation: "until Shiloh comes",
          note: "Vocalizes as a single word/title often linked to peace/rest or the shrine at Shiloh.",
        },
        {
          witness: "LXX / SamP / Syriac",
          reading: "ἕως ἂν ἔλθῃ τὰ ἀποκείμενα αὐτῷ",
          dir: "ltr",
          translation: "until the things stored up for him come [to whom it belongs]",
          note: "Divides consonants as šellōh (š-l-h = 'which belongs to him'), echoed verbatim in Ezek 21:27.",
        },
        {
          witness: "Targum Onkelos",
          reading: "עַד דְּיֵיתֵי מְשִׁיחָא דְּדִילֵיהּ הִיא מַלְכוּתָא",
          dir: "rtl",
          translation: "until the Messiah comes, whose is the kingdom",
          note: "Explicitly merges the šellōh syntax with a direct messianic interpretation.",
        },
      ],
      verdict:
        "All ancient witnesses—MT, SamP, LXX, Syriac, and Targums—agree the verse looks forward to the rightful royal ruler from Judah.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the famous messianic crux word translated 'Shiloh' in Genesis 49:10.",
      targetStrongs: "H7886",
      explanation:
        "H7886 (שִׁילֹה, šîlōh) represents the classic unpointed consonant cluster š-l-h read across MT, LXX, and Targums as pointing to Judah's coming King.",
    },
  },

  "sch-gen-50-chashab": {
    focalVerse: { bookCode: "GEN", chapter: 50, verse: 20 },
    discoveryHook:
      "Inside one unforgettable sentence, Joseph uses the exact same Hebrew verb twice to summarize fourteen chapters of drama: 'You wove it for evil; God wove it for good.' Notice he never says God scrambled together a Plan B after the pit. The very same deed simultaneously carried human malice and God's saving sovereignty.",
    grammarPoints: [
      {
        tag: "Twin weaving verb ḥāšaḇ (H2803)",
        detail:
          "חָשַׁב ('plan/intend/weave')—the same artisan verb used for tabernacle weavers in Exod 31—appears twice in v. 20 contrasting רָעָה ('evil', H7451) and טוֹבָה ('good', H2896).",
      },
      {
        tag: "Tender idiom ʿal-libbām (v. 21)",
        detail:
          "Speaking 'straight to their hearts' (same phrase as Isa 40:2) seals complete, ungrudging pardon.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "One Verb, One Deed, Two Opposite Intentions (Gen 50:20)",
      pairs: [
        {
          leftWord: "חֲשַׁבְתֶּם … רָעָה",
          leftTranslit: "ḥăšaḇtem … rāʿāh",
          leftRoots: "ḥ-š-b (H2803)",
          leftGloss: "you intended / wove it for evil",
          rightWord: "חֲשָׁבָהּ לְטֹבָה",
          rightTranslit: "ḥăšāḇāh lǝṭōḇāh",
          rightRoots: "ḥ-š-b (H2803)",
          rightGloss: "God intended / wove IT for good",
          relation: "Identical verb, singular object",
          dir: "rtl",
        },
      ],
      takeaway:
        "The feminine suffix on God's verb points back to the exact same act—making Gen 50:20 the Old Testament twin of Romans 8:28.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew key word from Genesis 50:20–21 to its theological force.",
      pairs: [
        { left: "ḥāšaḇ (H2803)", right: "Artisan verb meaning 'intend / weave' used twice" },
        { left: "rāʿāh (H7451)", right: "Human malice named honestly without excuse" },
        { left: "ṭôḇāh (H2896)", right: "God's saving purpose woven into the same event" },
        { left: "ʿal-libbām (v. 21)", right: "Idiom meaning Joseph spoke tenderly to their hearts" },
      ],
      explanation:
        "Repeating ḥāšaḇ over a single deed crowns the entire Joseph story with concurrent human responsibility and divine sovereignty.",
    },
  },

  "sch-job-1-tam": {
    focalVerse: { bookCode: "JOB", chapter: 1, verse: 1 },
    discoveryHook:
      "Job's opening verse stacks four spotless credentials so no reader can ever blame his collapse on hidden hypocrisy. Yet right beside that moral portrait hides a startling act of scribal reverence: whenever the text means 'curse God,' ancient Hebrew refuses even to print those two words together, writing the exact opposite verb—'bless.'",
    grammarPoints: [
      {
        tag: "Integrity pair (H8535 + H3477)",
        detail:
          "תָּם (tām, 'whole/blameless', H8535) and יָשָׁר (yāšār, 'straight/upright', H3477) establish authentic, unsplit integrity rather than sinless perfection.",
      },
      {
        tag: "Euphemism bēraḵ (H1288)",
        detail:
          "בֵּרַךְ (Piel of bārak, 'bless') stands four times in Job 1–2 (1:5, 11; 2:5, 9) as a reverent substitute for 'curse' before Job turns the verb back into real praise in 1:21.",
      },
    ],
    witnessCard: {
      verseRef: "Job 1:5",
      cruxTitle: "Scribal Euphemism: 'Blessed' vs. 'Cursed' God",
      columns: [
        {
          witness: "MT (Literal Hebrew)",
          reading: "וּבֵרְכוּ אֱלֹהִים בִּלְבָבָם",
          dir: "rtl",
          translation: "and blessed God in their hearts",
          note: "Reverent scribes avoided setting the Hebrew verb 'curse' right beside God's name.",
        },
        {
          witness: "LXX / English Sense",
          reading: "κακὰ ἐνενόησαν πρὸς θεόν",
          dir: "ltr",
          translation: "thought evil against God [cursed God]",
          note: "Preserves the intended meaning behind the Hebrew euphemism.",
        },
      ],
      verdict:
        "Modern translations rightly render 'cursed' in Job 1:5, yet checking the interlinear reveals ancient scribes trembling with reverence over God's name.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Job 1 to its literary or scribal function.",
      pairs: [
        { left: "tām (H8535)", right: "Whole, unsplit integrity without hypocrisy" },
        { left: "yāšār (H3477)", right: "Straight, morally upright conduct" },
        { left: "bēraḵ (H1288, v. 5)", right: "Euphemism written to avoid printing 'curse God'" },
        { left: "bārēḵ (H1288, v. 21)", right: "Reclaimed back into genuine praise after loss" },
      ],
      explanation:
        "Job's narrator flips the euphemism right back into real worship when Job declares, 'Blessed be the name of the LORD.'",
    },
  },

  "sch-w7-job-1-satan": {
    focalVerse: { bookCode: "JOB", chapter: 1, verse: 8 },
    discoveryHook:
      "In Job's heavenly courtroom, 'the satan' carries a definite article—making it a legal job title meaning 'the accuser' rather than a free-ranging rival god. God Himself speaks first, bragging proudly on 'My servant Job' like a sovereign awarding Moses' own badge, while the prosecutor raises the book's haunting question: is God loved only for His perks?",
    grammarPoints: [
      {
        tag: "Titled adversary haś-śāṭān (H7854)",
        detail:
          "The definite article הַ (ha-) frames הַשָּׂטָן as an accusatory courtroom role strictly subordinate to God's permission.",
      },
      {
        tag: "Royal servant badge (H5650)",
        detail:
          "עַבְדִּי (ʿaḇdî, 'My servant') grants an outsider from Uz the prized covenant honor shared with Moses and the coming Messiah.",
      },
      {
        tag: "The core adverb ḥinnām (v. 9)",
        detail:
          "חִנָּם ('for nothing / without payoff') tests whether faith survives when every hedge and blessing disappears.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew noun carrying the definite article 'the accuser / adversary' in Job 1:8.",
      targetStrongs: "H7854",
      explanation:
        "H7854 (הַשָּׂטָן, haś-śāṭān) marks a courtroom prosecutor operating entirely under limits set by God's throne.",
    },
  },

  "sch-w7-job-2-berak": {
    focalVerse: { bookCode: "JOB", chapter: 2, verse: 9 },
    discoveryHook:
      "When Job's shattered wife finally speaks, the literal Hebrew ink reads 'Bless God and die.' Reverent scribes refused to place the harsh word 'curse' right next to God's name, swapping in its opposite while trusting careful readers to catch the euphemism. Just as telling, Job answers her shared grief gently—calling her words foolish rather than labeling her wicked.",
    grammarPoints: [
      {
        tag: "Piel imperative bārēḵ (H1288)",
        detail:
          "בָּרֵךְ אֱלֹהִים וָמֻת literally commands 'bless God and die!'—the fourth instance of the Job 1–2 euphemism (cf. 1 Ki 21:10).",
      },
      {
        tag: "Lip-restraint seal (v. 10)",
        detail:
          "The narrator notes Job did not sin 'with his lips' (biśpāṯāyw), quietly leaving space for honest, aching lament in the chapters ahead.",
      },
    ],
    witnessCard: {
      verseRef: "Job 2:9",
      cruxTitle: "Scribal Euphemism: 'Bless God' Meaning 'Curse God'",
      columns: [
        {
          witness: "MT (Literal)",
          reading: "בָּרֵךְ אֱלֹהִים וָמֻת",
          dir: "rtl",
          translation: "Bless God and die!",
          note: "Standard scribal euphemism replacing qālal ('curse') when paired with ʾĔlōhîm.",
        },
        {
          witness: "LXX",
          reading: "ἀλλὰ εἰπόν τι ῥῆμα εἰς κύριον καὶ τελεύτα",
          dir: "ltr",
          translation: "Say some word against the Lord and die",
          note: "Softens and paraphrases the taboo speech without using a literal blessing verb.",
        },
      ],
      verdict:
        "Translations rightly express the bitter sense 'curse,' while recognizing the Hebrew text's deliberate reverent euphemism.",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb literally meaning 'bless' used here as a scribal euphemism for 'curse.'",
      targetStrongs: "H1288",
      explanation:
        "H1288 (בָּרֵךְ, bārēḵ) proves ancient translators did not misread the text—reverent Hebrew scribes intentionally substituted 'bless' to protect God's name.",
    },
  },

  "sch-w6-job-19-goel": {
    focalVerse: { bookCode: "JOB", chapter: 19, verse: 26 },
    discoveryHook:
      "Inside one tiny Hebrew prefix hides the most famous translation debate in the Book of Job. Prefixed to 'my flesh,' the preposition min can mean either 'in / from within my flesh' or 'apart from / without my flesh.' Whichever way you tilt the footnote, Job's breathtaking climax stands unshaken: his living kinsman-defender will rise over the dust, and Job himself will see God with his own eyes.",
    grammarPoints: [
      {
        tag: "Kinsman-defender gōʾēl (H1350)",
        detail:
          "גֹּאֲלִי ('my Redeemer', v. 25) is legal family language (Lev 25; Ruth 4) naming a blood-relative defender who stands over עָפָר ('dust', H6083). Participle חָי ('lives') marks continuous vitality.",
      },
      {
        tag: "Archaic divine title ʾĔlôah (H433)",
        detail:
          "The rare singular form of ʾĕlōhîm dominates Job (~41×) while scarcely appearing elsewhere in Hebrew prose.",
      },
      {
        tag: "Emphatic personal vision (v. 27)",
        detail:
          "'I myself · my own eyes (H5869) · not a stranger' removes any hint of secondhand rumor—pure personal vindication.",
      },
    ],
    witnessCard: {
      verseRef: "Job 19:26",
      cruxTitle: "Preposition מִן (Min): 'In My Flesh' vs. 'Apart From My Flesh'",
      columns: [
        {
          witness: "MT (Locative/Source)",
          reading: "וּמִבְּשָׂרִי אֶחֱזֶה אֱלוֹהַּ",
          dir: "rtl",
          translation: "yet from/in my flesh I will see God",
          note: "Reads min as viewpoint ('looking out from within my restored body'), echoing bodily resurrection.",
        },
        {
          witness: "MT (Privative)",
          reading: "וּמִבְּשָׂרִי אֶחֱזֶה אֱלוֹהַּ",
          dir: "rtl",
          translation: "yet apart from / without my flesh I will see God",
          note: "Reads min as separation ('even after my skin is stripped away, beyond my flesh').",
        },
        {
          witness: "LXX (paraphrase)",
          reading: "παρὰ γὰρ κυρίου ταῦτά μοι συνετελέσθη",
          dir: "ltr",
          translation: "for from the Lord these things were accomplished for me",
          note: "Differs sharply from MT syntax, highlighting how difficult the archaic Hebrew verse felt even in antiquity.",
        },
      ],
      verdict:
        "Even with honest uncertainty over the prefix min, verse 27 locks Job's hope in place: 'I will see Him for myself; my eyes will behold Him.'",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Job 19:25–27 to its courtroom or textual nuance.",
      pairs: [
        { left: "gōʾēl (H1350)", right: "Kinsman-defender who stands up over dust" },
        { left: "mibbǝśārî (H1320)", right: "Preposition crux: 'in' vs. 'apart from' my flesh" },
        { left: "ʾĔlôah (H433)", right: "Archaic singular divine title prized in Job" },
        { left: "ʿēnay (H5869)", right: "'My own eyes' — unmistakable personal vindication" },
      ],
      explanation:
        "Job 19:25–27 illustrates why careful translators print footnotes without ever weakening the radiant hope of seeing the living Redeemer.",
    },
  },

  "sch-w6-job-38-searah": {
    focalVerse: { bookCode: "JOB", chapter: 38, verse: 7 },
    discoveryHook:
      "When God finally breaks silence out of the storm, He doesn't hand Job a chart explaining Satan's wager—He unleashes seventy-plus cosmic blueprint questions with zero scolding. Where rival myths described bloody wars to chain sea-dragons, Job 38 affectionately shrinks the roaring ocean into a fussy newborn wrapped neatly in cloud-swaddling bands.",
    grammarPoints: [
      {
        tag: "Synonymous parallelism (v. 7)",
        detail:
          "'Morning stars' (kôḵǝḇê ḇōqer) parallels 'sons of God' (bǝnê ʾĕlōhîm, H1121 + H430), portraying angelic hosts singing (רָנַן, rānān, H7442) like a choir at earth's groundbreaking.",
      },
      {
        tag: "Storm theophany (H5591)",
        detail:
          "סְעָרָה (sǝʿārāh, 'whirlwind', v. 1) deliberately answers Job's own anxious metaphor back in 9:17.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Job 38:1–11 image to its poetic or theological role.",
      pairs: [
        { left: "sǝʿārāh (H5591)", right: "Whirlwind voice echoing Job 9:17" },
        { left: "kôḵǝḇê ḇōqer", right: "Morning stars parallel with heavenly hosts" },
        { left: "bǝnê ʾĕlōhîm", right: "Angelic council shouting joy at Creation" },
        { left: "rānān (H7442)", right: "Singing joyfully as earth's cornerstone is laid" },
      ],
      explanation:
        "God answers suffering not by reducing mystery to a formula, but by inviting Job into awe before the Architect who tames every sea.",
    },
  },

  "sch-job-42-nicham": {
    focalVerse: { bookCode: "JOB", chapter: 42, verse: 6 },
    discoveryHook:
      "Most English readers picture Job collapsing in guilty shame at 42:6, 'I despise myself and repent in dust and ashes.' Yet the Hebrew verb carries no direct object for 'myself,' and the Niphal verb paired with 'dust and ashes' very often means finding comfort or releasing grief concerning human frailty. After moving from secondhand rumor to seeing God firsthand, Job can finally breathe in peace.",
    grammarPoints: [
      {
        tag: "Objectless verb ʾemʾas (H3988)",
        detail:
          "אֶמְאַס ('I despise/retract') lacks an explicit object in Hebrew—allowing 'I retract [my hasty words/case]' rather than self-loathing.",
      },
      {
        tag: "Niphal niḥamtî ʿal (H5162)",
        detail:
          "וְנִחַמְתִּי עַל־עָפָר וָאֵפֶר can express either repentance or comfort/relief concerning dust and ashes (H6083 + H665), right after v. 5 shifts from hearing to seeing (rāʾāh, H7200).",
      },
    ],
    witnessCard: {
      verseRef: "Job 42:6",
      cruxTitle: "וְנִחַמְתִּי עַל: 'Repent In' vs. 'Be Comforted Concerning'",
      columns: [
        {
          witness: "MT (Traditional Reading)",
          reading: "וְנִחַמְתִּי עַל־עָפָר וָאֵפֶר",
          dir: "rtl",
          translation: "and I repent in dust and ashes",
          note: "Reads Niphal nāḥam as turning back from impatient demands spoken in ignorance.",
        },
        {
          witness: "MT (Comfort Reading)",
          reading: "וְנִחַמְתִּי עַל־עָפָר וָאֵפֶר",
          dir: "rtl",
          translation: "and I am comforted concerning dust and ashes",
          note: "Matches nāḥam ʿal in comfort idioms—Job ceases mourning mortal frailty once he sees God.",
        },
        {
          witness: "LXX",
          reading: "ἥγημαι δὲ ἐμαυτὸν γῆν καὶ σποδόν",
          dir: "ltr",
          translation: "and I have considered myself earth and ash",
          note: "Emphasizes humble creaturely awe without portraying Job as a exposed sinner.",
        },
      ],
      verdict:
        "Both humble retraction and quiet comfort shine together once v. 5's breakthrough lands: 'now my eyes have seen You.'",
    },
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb in Job 42:6 that can mean either 'repent' or 'find comfort' concerning dust and ashes.",
      targetStrongs: "H5162",
      explanation:
        "H5162 (נִחַמְתִּי, niḥamtî) invites deeper reflection than guilt alone—Job had defended his innocence honestly and now rests in awe before God.",
    },
  },

  "sch-w7-exo-2-four-verbs": {
    focalVerse: { bookCode: "EXO", chapter: 2, verse: 24 },
    discoveryHook:
      "After four centuries of silence in the brickyards, Israel's rescue ignites inside four rapid-fire Hebrew verbs before Moses meets a single burning bush. God heard, remembered His covenant, saw, and simply 'knew'—with no direct object written at all. Leaving that final verb hanging open lets raw, deep empathy fill the air.",
    grammarPoints: [
      {
        tag: "Four stacked action verbs",
        detail:
          "שָׁמַע (H8085, heard) → זָכַר (H2142, remembered covenant) → רָאָה (H7200, saw) → יָדַע (H3045, knew)—igniting the entire Exodus.",
      },
      {
        tag: "Objectless yāḏaʿ (2:25)",
        detail:
          "וַיֵּדַע אֱלֹהִים ('and God knew') omits an object in Hebrew, conveying deep, personal, from-the-inside awareness rather than mere data.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Verbs That Ignited the Exodus (Exod 2:24–25)",
      rows: [
        { badge: "1", ref: "Exod 2:24a", script: "שָׁמַע", dir: "rtl", text: "God heard their groaning", barWeight: 60 },
        { badge: "2", ref: "Exod 2:24b", script: "זָכַר", dir: "rtl", text: "God remembered His covenant with Abraham, Isaac & Jacob", barWeight: 75 },
        { badge: "3", ref: "Exod 2:25a", script: "רָאָה", dir: "rtl", text: "God saw the Israelites", barWeight: 88 },
        { badge: "4", ref: "Exod 2:25b", script: "יָדַע", dir: "rtl", text: "God knew [no object — total empathetic intimacy]", barWeight: 100 },
      ],
      takeaway:
        "Silence was never absence: the moment Egypt's cruel king died, all four covenant verbs fired at once.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each verb from Exodus 2:24–25 to its place in igniting Israel's deliverance.",
      pairs: [
        { left: "šāmaʿ (H8085)", right: "1st — Heard raw brickyard groaning" },
        { left: "zākar (H2142)", right: "2nd — Remembered covenant oath to the patriarchs" },
        { left: "rāʾāh (H7200)", right: "3rd — Saw the afflicted Israelites" },
        { left: "yāḏaʿ (H3045)", right: "4th — Knew deeply, written without a direct object" },
      ],
      explanation:
        "Rescue starts not with Israel's perfection, but with God remembering His covenant and knowing His people's pain.",
    },
  },

  "sch-exo-3-ehyeh": {
    focalVerse: { bookCode: "EXO", chapter: 3, verse: 14 },
    discoveryHook:
      "At the burning bush, God does not hand Moses a detached textbook label from Greek philosophy. His self-disclosure uses an active Hebrew imperfect verb meaning 'I will faithfully be who I will be'—shifting straight into the third-person covenant name YHWH that rings nearly 6,800 times across the Old Testament.",
    grammarPoints: [
      {
        tag: "Dynamic imperfect ʾehyeh (H1961)",
        detail:
          "First-person imperfect of הָיָה (hāyāh, 'to be'), expressing ongoing active presence rather than static abstract existence.",
      },
      {
        tag: "Person shift to YHWH (H3068)",
        detail:
          "First-person אֶהְיֶה ('I AM / will be') corresponds to third-person יְהוָה (YHWH, 'He is / causes to be'), paired immediately with the patriarchs in v. 15.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew 'I AM' verb form of hāyāh revealed to Moses in Exodus 3:14.",
      targetStrongs: "H1961",
      explanation:
        "H1961 (אֶהְיֶה, ʾehyeh) unveils dynamic covenant presence—later invoked dramatically by Jesus' 'Egō eimi' in John 8:58.",
    },
  },

  "sch-w7-exo-4-mouth": {
    focalVerse: { bookCode: "EXO", chapter: 4, verse: 10 },
    discoveryHook:
      "When Moses complains he is 'heavy of mouth and heavy of tongue,' God skips every pep-talk compliment about Moses' hidden talent. Instead He drops an astonishing promise linking His burning-bush name directly onto Moses' stammering lips: 'Go—I will be with your mouth.' Across Exodus, the exact same Hebrew root traces Moses' heavy mouth, Pharaoh's heavy heart, and God's heavyweight glory.",
    grammarPoints: [
      {
        tag: "Idiom kǝḇaḏ-peh (H3515)",
        detail:
          "כְּבַד־פֶּה וּכְבַד לָשׁוֹן literally reads 'heavy of mouth and heavy of tongue'—whether stuttering or rusty speech after forty desert years.",
      },
      {
        tag: "Name hooked to lips (v. 12)",
        detail:
          "אֶהְיֶה עִם־פִּיךָ ('I AM will be with your mouth') binds Exod 3:14 straight onto human weakness.",
      },
      {
        tag: "Role of nāḇîʾ (H5030)",
        detail:
          "Aaron serving as Moses' mouthpiece (cf. Exod 7:1) defines a biblical prophet vividly as someone relaying another's exact words.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Exodus' Irony on the Root K-B-D ('Heavy')",
      pairs: [
        {
          leftWord: "כְּבַד־פֶּה",
          leftTranslit: "kǝḇaḏ-peh",
          leftRoots: "k-b-d (H3515)",
          leftGloss: "heavy / slow mouth (Moses)",
          rightWord: "כָּבֵד לֵב",
          rightTranslit: "kāḇēḏ lēḇ",
          rightRoots: "k-b-d (Exod 7:14)",
          rightGloss: "heavy / stubborn heart (Pharaoh)",
          relation: "Shared root contrast",
          dir: "rtl",
        },
        {
          leftWord: "כְּבַד־פֶּה",
          leftTranslit: "kǝḇaḏ-peh",
          leftRoots: "k-b-d (weakness)",
          leftGloss: "human heaviness",
          rightWord: "כָּבוֹד",
          rightTranslit: "kāḇôḏ",
          rightRoots: "k-b-d (H3519)",
          rightGloss: "heavyweight glory (YHWH)",
          relation: "Weakness meets glory",
          dir: "rtl",
        },
      ],
      takeaway:
        "One Hebrew root unites Moses' stammer, Pharaoh's defiance, and the weight of God's presence that outweighs both.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Exodus word sharing the k-b-d root or prophetic theme to its role.",
      pairs: [
        { left: "kǝḇaḏ-peh (H3515)", right: "Moses' 'heavy/slow mouth' excuse" },
        { left: "kāḇēḏ (heart)", right: "Pharaoh's stubborn, heavy heart" },
        { left: "kāḇôḏ (H3519)", right: "YHWH's heavyweight, radiant glory" },
        { left: "nāḇîʾ (H5030)", right: "Spokesperson relaying another's exact words" },
      ],
      explanation:
        "God never says 'believe in yourself'—He attaches His own ʾEhyeh presence directly to a heavy mouth.",
    },
  },

  "sch-w6-exo-6-four-verbs": {
    focalVerse: { bookCode: "EXO", chapter: 6, verse: 6 },
    discoveryHook:
      "Right when Israel is too short of breath from exhaustion to even listen, God answers with seven 'I will' promises anchored by four rising redemption verbs. Centuries later, Jewish Passover liturgy still celebrates those exact four steps as the four cups of the Seder—making Cup Three, the Cup of Redemption, the very cup Jesus lifted at the Last Supper.",
    grammarPoints: [
      {
        tag: "Four escalating Hiphil/Qal verbs",
        detail:
          "הוֹצֵאתִי (yāṣāʾ, H3318, bring out) → הִצַּלְתִּי (nāṣal, H5337, snatch/deliver) → גָּאַלְתִּי (gāʾal, H1350, redeem as kinsman) → לָקַחְתִּי (lāqaḥ, H3947, take as My people).",
      },
      {
        tag: "Bookend formula",
        detail:
          "אֲנִי יְהוָה ('I am the LORD') brackets the oracle in vv. 2 and 8, grounding every impossible promise purely in God's own faithfulness.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Verbs of Rescue → Four Cups of Passover Seder",
      rows: [
        { badge: "Cup 1", ref: "Exod 6:6a", script: "הוֹצֵאתִי", dir: "rtl", text: "I will bring you out from under Egypt's yoke", barWeight: 60 },
        { badge: "Cup 2", ref: "Exod 6:6b", script: "הִצַּלְתִּי", dir: "rtl", text: "I will rescue / deliver you from bondage", barWeight: 74 },
        { badge: "Cup 3", ref: "Exod 6:6c", script: "גָּאַלְתִּי", dir: "rtl", text: "I will redeem you (Luke 22:20 after-dinner cup)", barWeight: 90 },
        { badge: "Cup 4", ref: "Exod 6:7a", script: "לָקַחְתִּי", dir: "rtl", text: "I will take you as My own people", barWeight: 100 },
      ],
      takeaway:
        "Liberation reaches its true goal in Cup 4: not just escaping Pharaoh, but belonging directly to God.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each of Exodus 6:6–7's four rescue verbs to its Passover cup meaning.",
      pairs: [
        { left: "yāṣāʾ (H3318)", right: "Cup 1 — Bring out from under the yoke" },
        { left: "nāṣal (H5337)", right: "Cup 2 — Deliver / snatch from slavery" },
        { left: "gāʾal (H1350)", right: "Cup 3 — Redeem as kinsman (Luke 22:20)" },
        { left: "lāqaḥ (H3947)", right: "Cup 4 — Take you as My own people" },
      ],
      explanation:
        "The Last Supper's 'cup after supper' plugs straight into Exod 6:6's third verb: kinsman redemption.",
    },
  },

  "sch-w7-exo-7-hardening": {
    focalVerse: { bookCode: "EXO", chapter: 7, verse: 3 },
    discoveryHook:
      "The twenty notices about Pharaoh's hard heart tell a far more nuanced story than puppet-master fatalism. Across the first five plagues, Pharaoh either stiffens his own heart or it simply stays heavy—and God locks in judicial hardening only from plague six onward. In Egypt's own afterlife mythology, a 'heavy' heart meant failing the scales of truth.",
    grammarPoints: [
      {
        tag: "Three distinct hardening verbs",
        detail:
          "חָזַק (ḥāzaq, stiffen/strengthen), כָּבֵד (kāḇēḏ, make heavy/stubborn), and קָשָׁה (qāšāh, make hard, H7185 in Exod 7:3).",
      },
      {
        tag: "Missionary purpose clause (v. 5)",
        detail:
          "'So the Egyptians will know (H3045) that I am the LORD' shows even the plagues aimed to turn outsiders from idols to the living God (cf. Exod 9:20).",
      },
    ],
    cognates: [
      {
        language: "Egyptian",
        term: "Maʿat",
        meaning: "Truth/cosmic balance; in the Book of the Dead a heavy heart failed weighing against Maʿat's feather—explaining the satire of calling Pharaoh's heart kāḇēḏ ('heavy').",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each hardening verb or Egyptian background concept to its exact nuance.",
      pairs: [
        { left: "ḥāzaq", right: "Strengthen / stiffen in resolve" },
        { left: "kāḇēḏ", right: "Make heavy / stubborn (fails judgment scale)" },
        { left: "qāšāh (H7185)", right: "Make hard / unyielding (Exod 7:3)" },
        { left: "Maʿat", right: "Egyptian feather weighing the dead king's heart" },
      ],
      explanation:
        "Pharaoh chose heaviness first across Plagues 1–5; judicial hardening confirmed the stance he refused to surrender.",
    },
  },

  "sch-w7-exo-12-seh": {
    focalVerse: { bookCode: "EXO", chapter: 12, verse: 13 },
    discoveryHook:
      "Inside three crisp verses, Hebrew grammar zooms in like a camera lens on personal faith: first 'a lamb,' then 'the lamb,' and finally 'your spotless lamb.' No household survived simply because Abraham once owned sheep; each family had to shelter inside its own blood-marked doorway, where safety rested solely on what God saw on the lintel.",
    grammarPoints: [
      {
        tag: "Definiteness escalation (vv. 3–5)",
        detail:
          "שֶׂה ('a lamb', H7716) → הַשֶּׂה ('the lamb') → שֶׂה תָמִים ('a spotless lamb', H8549) לָכֶם ('for yourselves'), moving from general to personal.",
      },
      {
        tag: "Four-day inspection & sign (v. 13)",
        detail:
          "Kept Nisan 10–14 to verify zero defect—matching Passion Week's public inspection—and marked with דָּם (dām, 'blood', H1818) as an אוֹת ('sign', H226).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Three-Step Grammatical Zoom on the Passover Lamb (Exod 12:3–5)",
      rows: [
        { badge: "v. 3", ref: "Exod 12:3", script: "שֶׂה", dir: "rtl", text: "'A lamb' — indefinite, one per household", barWeight: 55 },
        { badge: "v. 4", ref: "Exod 12:4", script: "הַשֶּׂה", dir: "rtl", text: "'THE lamb' — definite, shared across households", barWeight: 78 },
        { badge: "v. 5", ref: "Exod 12:5", script: "שֶׂה תָמִים", dir: "rtl", text: "'YOUR spotless lamb' — personal and unblemished", barWeight: 100 },
      ],
      takeaway:
        "Salvation is never inherited at a distance: the zoom lands on 'when I see the blood' on your own door.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Passover term in Exodus 12:1–13 to its grammatical or theological step.",
      pairs: [
        { left: "šeh (v. 3)", right: "'A lamb' — indefinite household provision" },
        { left: "haš-šeh (v. 4)", right: "'THE lamb' — specific, definite focus" },
        { left: "tāmîm (H8549)", right: "Spotless / whole without blemish" },
        { left: "dām (H1818)", right: "Blood sign triggering protection at the door" },
      ],
      explanation:
        "The promise in v. 13 rests not on the family's moral resume, but entirely on the visible blood of the spotless lamb.",
    },
  },

  "sch-exo-12-pasach": {
    focalVerse: { bookCode: "EXO", chapter: 12, verse: 23 },
    discoveryHook:
      "Most of us imagine Passover as an angel quickly skipping past a marked house. Hebrew paints something far warmer: YHWH Himself steps into the blood-marked doorway and refuses to let the destroyer cross inside. Isaiah 31:5 uses the very same verb for birds hovering protectively overhead to shield their nestlings.",
    grammarPoints: [
      {
        tag: "Protective verb pāsaḥ (H6452)",
        detail:
          "וּפָסַח יְהוָה עַל־הַפֶּתַח ('and YHWH will shield over the doorway') refuses permission to הַמַּשְׁחִית ('the destroyer', H7843)—illuminated by Isa 31:5's bird-shielding parallel.",
      },
      {
        tag: "Contrast with ʿāḇar (H5674)",
        detail:
          "Exodus 12:23 carefully separates God's passing through Egypt in judgment (ʿāḇar) from His protective hovering over blood-marked homes (pāsaḥ).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt: "Tap the Hebrew verb meaning 'pass over / shield protectively' in Exodus 12:23.",
      targetStrongs: "H6452",
      explanation:
        "H6452 (פָּסַח, pāsaḥ) gains rich warmth from Isaiah 31:5: God personally shields the doorway like a protective bird over its nest.",
    },
  },

  "sch-w7-exo-13-pillar": {
    focalVerse: { bookCode: "EXO", chapter: 13, verse: 21 },
    discoveryHook:
      "God deliberately bypassed the ten-day coastal highway so terrified ex-slaves would not see Egyptian forts and sprint straight back to chains. Instead, the Creator took the longer wilderness road and stood ahead of them personally in cloud and fire—a guiding presence that never departed camp day or night, even when Israel complained.",
    grammarPoints: [
      {
        tag: "Pastoral verb nāḥāh (H5148)",
        detail:
          "The pillar guides (לַנְחֹתָם, H5148) their way (דֶּרֶךְ, H1870) and illuminates (לְהָאִיר, H215) night travel, replacing fragile human army braziers.",
      },
      {
        tag: "Unbroken promise lōʾ yāmîš (v. 22)",
        detail:
          "Hiphil imperfect 'never departed' guarantees day-and-night fidelity alongside carrying Joseph's 400-year-old bone oath (v. 19).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Exodus 13:17–22 phrase to its pastoral or historical meaning.",
      pairs: [
        { left: "ʿammûḏ ʿānān (H5982)", right: "Cloud pillar providing cooling desert shade by day" },
        { left: "ʿammûḏ ʾēš", right: "Fire pillar giving light and warmth by night" },
        { left: "lōʾ yāmîš (v. 22)", right: "'Never departed' — unbroken forty-year presence" },
        { left: "nāḥāh (H5148)", right: "Guiding verb choosing the merciful longer detour" },
      ],
      explanation:
        "Sometimes God's slower route is pure mercy, sheltered every step by His visible, unfailing presence.",
    },
  },

  "sch-w6-exo-14-yatsab": {
    focalVerse: { bookCode: "EXO", chapter: 14, verse: 13 },
    discoveryHook:
      "Trapped between Pharaoh's chariots and crashing water, Moses gives Israel zero battle orders: plant your feet firm, hush your panic, and watch. Eight verses later, Genesis 1 replays live across the Reed Sea as a strong east wind sweeps over the waters to uncover dry ground—turning liberation into a brand-new act of creation.",
    grammarPoints: [
      {
        tag: "Hithpael stillness hiṯyaṣṣǝḇû (H3320)",
        detail:
          "הִתְיַצְּבוּ ('station yourselves firmly') pairs with v. 14's Hiphil תַּחֲרִשׁוּן (ḥārēš, H2790, 'be silent'), while YHWH alone takes the combat verb לָחַם ('fight').",
      },
      {
        tag: "Creation callback (v. 21)",
        detail:
          "רוּחַ קָדִים (rûaḥ qāḏîm, 'east wind', H7307 + H6921) echoes Gen 1:2's rûaḥ uncovering dry land (Gen 1:9).",
      },
      {
        tag: "Salvation noun yǝšûʿāh (H3444)",
        detail:
          "יְשׁוּעָה ('deliverance/salvation') occurs entirely as God's unilateral gift while Israel simply watches.",
      },
    ],
    cognates: [
      {
        language: "Egyptian",
        term: "twfy",
        meaning: "Papyrus/reeds; source of Hebrew sûp in yam sûp ('Sea of Reeds'), naming the reed-lined lagoon chain north of the Gulf of Suez.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Red Sea Hebrew term in Exodus 14:13–21 to its exact meaning.",
      pairs: [
        { left: "hiṯyaṣṣǝḇû (H3320)", right: "Hithpael command: 'plant yourselves firm'" },
        { left: "ḥārēš (H2790)", right: "'Be still / hush panic' while YHWH fights" },
        { left: "rûaḥ qāḏîm (H7307)", right: "East wind replaying Gen 1's Spirit over water" },
        { left: "yam sûp", right: "'Sea of Reeds' from Egyptian loanword twfy" },
      ],
      explanation:
        "Standing firm and hushed before the sea lets Israel witness salvation (yǝšûʿāh) born as a new-creation miracle.",
    },
  },
};
