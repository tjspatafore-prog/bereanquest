import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_3: Record<string, ScholarStudyGuide> = {
  "sch-deu-10-ger": {
    focalVerse: { bookCode: "DEU", chapter: 10, verse: 16 },
    discoveryHook:
      "Centuries before Paul wrote Romans 2:29, Moses used a startling surgical metaphor to describe genuine covenant loyalty: circumcising the heart. Physical ritual alone can leave a people stubborn and unmoved, so God pairs his cosmic majesty with an inward softening that bends toward outsiders.",
    grammarPoints: [
      {
        tag: "Qal Imperative · û-maltem",
        detail:
          "Deut 10:16 opens with the imperative plural *û-maltem* ('circumcise!') governing *ʿorlaṯ ləḇaḇḵem* ('the foreskin of your heart'), demanding active responsiveness rather than passive heritage.",
      },
      {
        tag: "Prohibition · lōʾ taqšû ʿôḏ",
        detail:
          "The Hiphil verb *qāšāh* ('make hard/stiff') paired with *ʿōrep̄* ('neck', H6203) pictures a stubborn ox refusing the plowman's yoke, directly contrasting with a tender *lēḇāḇ* (H3824).",
      },
      {
        tag: "Social Legal Term · gēr",
        detail:
          "*Gēr* (H1616) designates a vulnerable resident alien living permanently without ancestral land rights, making the command to love the *gēr* concrete economic and legal protection.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "gr", meaning: "protected client, newcomer living under a host's care" },
      { language: "Aramaic", term: "giyyōr", meaning: "proselyte, resident convert joining the community" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Soft Heart vs. Stiff Neck (Deut 10:16)",
      pairs: [
        {
          leftWord: "לְבָבְכֶם",
          leftTranslit: "ləḇaḇḵem",
          leftRoots: "ל־ב־ב",
          leftGloss: "your heart (inner will)",
          rightWord: "עָרְפְּכֶם",
          rightTranslit: "ʿorpəḵem",
          rightRoots: "ע־ר־ף",
          rightGloss: "your neck (stubborn pride)",
          relation: "Anatomical Contrast",
          dir: "rtl",
        },
      ],
      takeaway:
        "Circumcising the *lēḇāḇ* removes resistance so Israel mirrors God's unbribed tenderness toward the vulnerable *gēr*.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Deut 10:16 that represents the seat of mind, will, and covenant devotion that Moses tells Israel to circumcise.",
      targetStrongs: "H3824",
      explanation:
        "Spot on! *Lēḇāḇ* (H3824) means the whole inner person—mind, affections, and choices. Moses insists ritual means nothing without a transformed heart.",
    },
  },

  "sch-w7-deu-10-ger": {
    focalVerse: { bookCode: "DEU", chapter: 10, verse: 18 },
    discoveryHook:
      "Immediately after crowning Yahweh as God of gods and Lord of lords who takes no bribe, Moses reveals what this cosmic emperor actually spends his power doing. Instead of collecting royal tribute, he executes justice for the fatherless, the widow, and the foreigner—literally handing over bread and clothing.",
    grammarPoints: [
      {
        tag: "Participle · ʿōśeh mišpāṭ",
        detail:
          "The active Qal participle *ʿōśeh* ('the One who continuously executes') frames justice (*mišpāṭ*, H4941) not as an occasional courtroom ruling but as God's ongoing habit.",
      },
      {
        tag: "Vulnerable Triad",
        detail:
          "Hebrew law repeatedly groups *yāṯôm* ('fatherless', H3490), *ʾalmānāh* ('widow', H490), and *gēr* ('foreigner', H1616) because none of the three held land inheritance or clan leverage.",
      },
      {
        tag: "Participle · wə-ʾōhēḇ gēr",
        detail:
          "Love (*ʾāhaḇ*, H157) here takes concrete, material shape through *lāṯeṯ lô leḥem wə-śimlāh* ('giving him bread and a garment')—never mere sentiment.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "almattu", meaning: "widow, legally unprotected woman" },
      { language: "Ugaritic", term: "ytm / ʾalmnt", meaning: "orphan and widow—standard royal-justice pairing" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Deut 10:18 to its covenant role.",
      pairs: [
        { left: "yāṯôm (H3490)", right: "Fatherless child lacking a protector" },
        { left: "ʾalmānāh (H490)", right: "Widow without household land rights" },
        { left: "gēr (H1616)", right: "Resident alien needing bread and clothing" },
        { left: "mišpāṭ (H4941)", right: "Restorative justice God continually executes" },
      ],
      explanation:
        "In ancient Israel, the true test of a king's—and God's—greatness was how he treated *yāṯôm*, *ʾalmānāh*, and *gēr*. Deut 10:19 calls Israel to love the foreigner because they once were foreigners in Egypt.",
    },
  },

  "sch-w7-deu-17-king": {
    focalVerse: { bookCode: "DEU", chapter: 17, verse: 18 },
    discoveryHook:
      "Israel's future king was forbidden from standing above written law like a living god. On taking the throne, he had to hand-write his own personal copy of the Torah scroll and read it every day of his life. That single phrase—'copy of this law'—accidentally gave the entire book of Deuteronomy its English name.",
    grammarPoints: [
      {
        tag: "Construct Phrase · mišneh hat-tôrāh",
        detail:
          "*Mišneh* (H4932, from root *šnh*, 'repeat/double') means a duplicate or written copy, while *hat-tôrāh* (H8451) refers to the Deuteronomic instruction itself.",
      },
      {
        tag: "Threefold Prohibition · lōʾ yarbeh",
        detail:
          "Deut 17:16–17 repeats the Hiphil jussive *lōʾ yarbeh* ('he must not multiply') for horses, wives, and silver/gold—the exact three excesses Solomon violated in 1 Ki 10–11.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "tinnəyānāʾ", meaning: "second, duplicate (root tny)" },
      { language: "Greek", term: "deuteronomion", meaning: "second law (lit. 'repeat-law')" },
    ],
    witnessCard: {
      verseRef: "Deu 17:18",
      cruxTitle: "How 'Copy of the Law' Became 'Deuteronomy'",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "מִשְׁנֵה הַתּוֹרָה הַזֹּאת",
          dir: "rtl",
          translation: "a copy of this instruction",
          note: "*Mišneh* denotes a duplicate scroll copied under Levitical supervision, never a competing second code.",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "τὸ δευτερονόμιον τοῦτο",
          dir: "ltr",
          translation: "this second law",
          note: "Translators rendered *mišneh* literally as *deuteron* ('second') + *nomos* ('law'), coining our English title *Deuteronomy*.",
        },
        {
          witness: "Targum Onkelos",
          reading: "פַּתְשֶׁגֶן אוֹרָיְתָא",
          dir: "rtl",
          translation: "a transcript of the Torah",
          note: "Aramaic preserves the accurate legal sense using *paṯšegen* ('official copy'), matching the Hebrew intent.",
        },
      ],
      verdict:
        "Deuteronomy is not a rival 'second law' replacing Sinai, but a faithful written *copy* and renewal placed directly under the king's eyes so he never exalts himself above his fellow Israelites.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Deut 17:18 meaning 'copy' or 'duplicate'—the word whose Greek translation gave Deuteronomy its name.",
      targetStrongs: "H4932",
      explanation:
        "You found it! *Mišneh* (H4932) means 'copy' or 'double.' The king literally had to hand-copy Scripture under Levitical oversight so he ruled beneath God's Word.",
    },
  },

  "sch-w6-deu-18-nabi": {
    focalVerse: { bookCode: "DEU", chapter: 18, verse: 15 },
    discoveryHook:
      "When Moses promises 'a prophet like me,' the singular Hebrew noun works on two brilliant levels at once. It authorizes an ongoing line of faithful prophets to replace pagan divination, yet it also leaves an empty chair that Deut 34:10 admits was still unfilled. Peter and Stephen point straight to Jesus as that promise's climax in Acts 3:22 and 7:37.",
    grammarPoints: [
      {
        tag: "Collective & Singular · nāḇîʾ",
        detail:
          "The singular noun *nāḇîʾ* (H5030, 'spokesperson/prophet') can describe a successive office while inviting expectation for one climactic figure matching Moses' face-to-face intimacy.",
      },
      {
        tag: "Emphatic Word Order · ʾēlāw tišmāʿûn",
        detail:
          "Fronting the prepositional phrase *ʾēlāw* ('to him!') before the verb *tišmāʿûn* ('you must listen', H8085) sharpens the command—echoed verbatim by the Father's voice at the Transfiguration (Mat 17:5).",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "nabû", meaning: "to call, proclaim, announce" },
      { language: "Mari Akkadian", term: "nābiʾum", meaning: "prophetic speaker/announcer (18th c. BC)" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the singular Hebrew noun in Deut 18:15 that describes both Israel's prophetic office and the ultimate promised spokesperson like Moses.",
      targetStrongs: "H5030",
      explanation:
        "Correct! *Nāḇîʾ* (H5030) is singular in Hebrew, allowing both a line of prophets replacing occult divination and a singular Messiah-prophet fulfilled in Jesus.",
    },
  },

  "sch-w7-deu-21-curse": {
    focalVerse: { bookCode: "DEU", chapter: 21, verse: 23 },
    discoveryHook:
      "These two terse Torah lines explain both why Joseph of Arimathea rushed Jesus off the cross before sundown and why a crucified Messiah sounded scandalous to first-century ears. A body left hanging on wood defiled the land because it bore the phrase 'curse of God.' In Galatians 3:13, Paul turns that terror upside down by proclaiming that Christ stepped beneath the curse for us.",
    grammarPoints: [
      {
        tag: "Ambiguous Construct · qiləlaṯ ʾĕlōhîm",
        detail:
          "The Hebrew construct *qiləlaṯ ʾĕlōhîm* (H7045 + H430) can be read as objective ('an insult/blasphemy to God') or subjective ('cursed by God'); the LXX and Paul adopt the latter sense.",
      },
      {
        tag: "Infinitive Absolute · qāḇôr tiqberennû",
        detail:
          "Pairing the infinitive absolute with the imperfect ('burying you shall bury him') emphasizes urgent same-day burial before nightfall.",
      },
      {
        tag: "Defilement Verb · lōʾ təṭammēʾ",
        detail:
          "*Ṭāmēʾ* (H2930) marks ritual and moral pollution—leaving an executed corpse exposed overnight contaminates the covenant inheritance itself.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 21:23",
      cruxTitle: "From Post-Mortem Exposure to Live Crucifixion",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "כִּי־קִלְלַת אֱלֹהִים תָּלוּי",
          dir: "rtl",
          translation: "for a curse of God is one hung",
          note: "In its original law, hanging displayed an already-executed criminal's shame on a post or tree until sunset.",
        },
        {
          witness: "Temple Scroll (11Q19 64:12)",
          reading: "כי מקוללי אלוהים ואנשים תלוי על העץ",
          dir: "rtl",
          translation: "cursed by God and men is one hung on the tree",
          note: "This Dead Sea Scroll explicitly reverses the order—hanging *alive* until dead—proving 1st-c. Jews linked Deut 21:23 directly to crucifixion.",
        },
        {
          witness: "LXX & Galatians 3:13",
          reading: "κεκατηραμένος ὑπὸ θεοῦ",
          dir: "ltr",
          translation: "cursed by God (LXX); on a tree (Gal 3:13)",
          note: "Paul cites the verse using *xylon* ('tree/wood') to show how Jesus bore covenant curse to redeem the cursed.",
        },
      ],
      verdict:
        "11Q19 bridges the gap between ancient Israelite exposure and Roman crucifixion, illuminating the exact shock of Paul's gospel in Gal 3:13 and the urgent burial in John 19:31.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or phrase for Deut 21:23 with its exact legal or interpretive significance.",
      pairs: [
        { left: "MT qiləlaṯ ʾĕlōhîm", right: "Construct phrase meaning 'curse of God' or 'affront to God'" },
        { left: "11Q19 Temple Scroll", right: "Applies Deut 21:22–23 directly to live crucifixion" },
        { left: "LXX / Gal 3:13 (xylon)", right: "Calls the cross a 'tree' cursed by God" },
        { left: "Same-day burial rule", right: "Explains the sunset rush in John 19:31" },
      ],
      explanation:
        "Reading Deut 21:23 alongside the Dead Sea Scrolls (11Q19) and Paul's letters reveals why the cross was simultaneously the deepest Jewish scandal and the heart of substitutionary redemption.",
    },
  },

  "sch-w7-deu-29-secret": {
    focalVerse: { bookCode: "DEU", chapter: 29, verse: 29 },
    discoveryHook:
      "This single sentence is the Bible's sharpest boundary line for humble theology. God divides all reality into two vaults: the hidden things that stay strictly in his jurisdiction, and the revealed things handed directly to us and our children. Ancient Masoretic scribes even stamped tiny dots over the phrase 'to us and to our children' to spotlight our accountability to obey what is clear.",
    grammarPoints: [
      {
        tag: "Niphal Participles · han-nistārōṯ vs. han-niglōṯ",
        detail:
          "Both feminine plural participles sit in Niphal passive stem—*sāṯar* (H5641, 'things kept hidden') paired symmetrically against *gālāh* (H1540, 'things uncovered/revealed').",
      },
      {
        tag: "Purpose Infinitive · laʿăśôṯ",
        detail:
          "The closing infinitive *laʿăśôṯ* ('in order to do/practice', H6213) proves revelation is never trivia collection—it always terminates in lived obedience.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 29:29",
      cruxTitle: "Masoretic Puncta Extraordinaria (Scribal Dots)",
      columns: [
        {
          witness: "Consonantal Text",
          reading: "וְהַנִּגְלֹת לָנוּ וּלְבָנֵינוּ עַד־עוֹלָם",
          dir: "rtl",
          translation: "and the revealed things belong to us and our children forever",
          note: "Standard covenant handover naming Israel and future generations as stewards of revealed Torah.",
        },
        {
          witness: "MT Scribal Dots (15 Places)",
          reading: "לָנוּ וּלְבָנֵינוּ ע׳",
          dir: "rtl",
          translation: "11 extraordinary dots above these letters",
          note: "Ancient scribes placed dots above each letter of *lānû û-ləḇānênû* and the *ʿayin* of *ʿaḏ*—the longest dotted string in the entire Hebrew Bible.",
        },
      ],
      verdict:
        "No witness omits the words; rather, the *puncta extraordinaria* draw emphatic attention to Israel's shared responsibility—both for parents and children—to act on revealed truth instead of prying into God's hidden decrees.",
    },
    diagram: {
      kind: "wordplay",
      title: "Two Realms of Knowledge (Deut 29:29)",
      pairs: [
        {
          leftWord: "הַנִּסְתָּרֹת",
          leftTranslit: "han-nistārōṯ",
          leftRoots: "ס־ת־ר",
          leftGloss: "the hidden things (God's domain)",
          rightWord: "הַנִּגְלֹת",
          rightTranslit: "han-niglōṯ",
          rightRoots: "ג־ל־ה",
          rightGloss: "the revealed things (our duty)",
          relation: "Niphal Antithesis",
          dir: "rtl",
        },
      ],
      takeaway:
        "Mystery belongs to Yahweh (*lā-YHWH*); clear instruction belongs to us (*lānû*) so that we *do* (*laʿăśôṯ*) every word.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew phrase from Deut 29:29 with its theological role.",
      pairs: [
        { left: "han-nistārōṯ (H5641)", right: "Hidden decrees reserved for God alone" },
        { left: "han-niglōṯ (H1540)", right: "Revealed truth entrusted to us and our children" },
        { left: "ʿaḏ-ʿôlām (H5769)", right: "Permanent generational duration" },
        { left: "laʿăśôṯ (H6213)", right: "Purpose of revelation: active obedience" },
      ],
      explanation:
        "Deut 29:29 protects believers from two opposite traps: arrogant speculation about God's secret plans and neglect of the plain commands already uncovered.",
    },
  },

  "sch-w6-deu-30-rom-10": {
    focalVerse: { bookCode: "DEU", chapter: 30, verse: 14 },
    discoveryHook:
      "Ancient hero epics sent warriors across lethal seas to steal immortality, yet Moses demolishes that myth in one phrase: God's command is neither too wondrous nor out of reach. It already sits right inside your mouth and heart. In Romans 10:6–8, Paul boldly reads that same closeness onto Christ and the gospel of faith.",
    grammarPoints: [
      {
        tag: "Adjective · qārôḇ məʾōḏ",
        detail:
          "*Qārôḇ* (H7138, 'near') intensified by *məʾōḏ* ('exceedingly') stresses immediate accessibility, reversing the spatial impossibility of climbing heaven or crossing the sea.",
      },
      {
        tag: "Niphal · lōʾ-niplēʾṯ (v. 11)",
        detail:
          "The root *pālāʾ* (H6381) describes wonders beyond human grasp; negated, it denies that covenant fidelity requires secret mystical access.",
      },
      {
        tag: "Twin Locations · bə-p̄îḵā û-ḇilḇāḇəḵā",
        detail:
          "Mouth (*peh*, H6310) and heart (*lēḇāḇ*, H3824) prepare the exact pairing Paul lifts in Rom 10:9–10 for confession and belief.",
      },
    ],
    witnessCard: {
      verseRef: "Deu 30:13 ↔ Rom 10:7",
      cruxTitle: "Crossing the Sea vs. Descending into the Abyss",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "וְלֹא־מֵעֵבֶר לַיָּם הִוא",
          dir: "rtl",
          translation: "nor is it beyond the sea",
          note: "Standard horizontal barrier paired with ascending into heaven (v. 12).",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "οὐδὲ πέραν τῆς θαλάσσης",
          dir: "ltr",
          translation: "nor beyond the sea",
          note: "Follows the Hebrew closely, referring to crossing the ocean.",
        },
        {
          witness: "Paul in Romans 10:7",
          reading: "τίς καταβήσεται εἰς τὴν ἄβυσσον;",
          dir: "ltr",
          translation: "Who will descend into the abyss?",
          note: "Drawing on a Targum-like idiom linking the sea with the cosmic deep, Paul adapts the line to Christ's resurrection from the dead.",
        },
      ],
      verdict:
        "Paul's inspired midrashic reading does not contradict Deut 30; it extends Moses' core logic—grace brings God's saving word right to your lips instead of sending you on an impossible quest.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew adjective in Deut 30:14 meaning 'near' or 'close at hand'—the centerpiece word Paul echoes in Rom 10:8.",
      targetStrongs: "H7138",
      explanation:
        "Exact match! *Qārôḇ* (H7138) means 'near.' Because God himself promises to circumcise the heart (Deut 30:6), his Word is close enough to confess and live.",
    },
  },

  "sch-w7-deu-32-tsur": {
    focalVerse: { bookCode: "DEU", chapter: 32, verse: 10 },
    discoveryHook:
      "Moses' final song balances raw desert granite with startling tenderness. Six times he titles God 'the Rock,' yet in verse 10 he zooms in on Israel as the fragile pupil of Yahweh's eye—right beside verse 11's picture of a mother eagle catching falling chicks on her wings. Cosmic strength exists solely to guard the helpless.",
    grammarPoints: [
      {
        tag: "Construct Idiom · kə-ʾîšôn ʿênô",
        detail:
          "Literally 'like the little man/pupil of his eye,' *ʾîšôn* (H380) + *ʿayin* (H5869) describes the tiny reflection visible inside the dark center of a loved one's eye—instinctively shielded by every blink.",
      },
      {
        tag: "Echo of Creation · tōhû",
        detail:
          "Verse 10 borrows *tōhû* (H8414, 'wasteland/formless void') straight from Gen 1:2, framing Israel's wilderness rescue as a fresh act of creation.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "nišru", meaning: "eagle or large soaring raptor" },
      { language: "Aramaic", term: "ʾîšôn ʿênāʾ", meaning: "pupil of the eye, most guarded spot" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Deut 32:10 completing the idiom 'apple/pupil of his ___' that expresses God's instinctive protection over Israel.",
      targetStrongs: "H5869",
      explanation:
        "Yes! *ʿAyin* (H5869, 'eye') closes the phrase *kə-ʾîšôn ʿênô*. God guards his wandering people as reflexively as you blink to protect your own pupil.",
    },
  },

  "sch-deu-32-tsur": {
    focalVerse: { bookCode: "DEU", chapter: 32, verse: 4 },
    discoveryHook:
      "Hebrew word order opens Deut 32:4 like a single booming brass chord: 'THE ROCK!' Placed in absolute front position with no introductory verb, the title anchors four balanced moral declarations. Every work is unblemished, every road is just, every pledge is faithful, and verse 18 later adds the astonishing surprise of a Rock who both fathers and births his people.",
    grammarPoints: [
      {
        tag: "Casus Pendens Fronting · haṣ-ṣûr",
        detail:
          "Leading with the definite noun *haṣ-ṣûr* (H6697, 'the Rock') before the clause *tāmîm poʿŏlô* ('perfect is his work') isolates God's bedrock immutability as the theme of the whole stanza.",
      },
      {
        tag: "Sacrificial Adjective · tāmîm",
        detail:
          "*Tāmîm* (H8549) means 'whole, without blemish or defect,' the very standard required for Passover lambs and covenant loyalty.",
      },
      {
        tag: "Root of Amen · ʾĕmûnāh",
        detail:
          "*ʾĔmûnāh* (H530, 'firmness/faithfulness') pairs with *ʾên ʿāwel* ('zero injustice'), guaranteeing God's reliability never fractures under pressure.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Four Moral Pillars of the Rock (Deut 32:4)",
      lines: [
        { tier: "HEAD", indent: 0, ref: "Deu 32:4", text: "**haṣ-ṣûr** — The Rock (fronted absolute anchor)" },
        { tier: "A", indent: 1, ref: "Deu 32:4", text: "His work is *tāmîm* (flawless, unblemished)" },
        { tier: "B", indent: 2, ref: "Deu 32:4", text: "All his ways are *mišpāṭ* (just)" },
        { tier: "B′", indent: 2, ref: "Deu 32:4", text: "A God of *ʾĕmûnāh* (faithfulness, zero wrong)" },
        { tier: "A′", indent: 1, ref: "Deu 32:4", text: "*Ṣaddîq wə-yāšār* — righteous and upright is he", isPivot: true },
      ],
      takeaway:
        "Deut 32:4 stacks four flaw-free attributes under one fronted metaphor—unmovable bedrock with zero moral crack.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Deut 32:4 with its precise lexical nuance.",
      pairs: [
        { left: "haṣ-ṣûr (H6697)", right: "The Rock fronted as an unshakeable anchor" },
        { left: "tāmîm (H8549)", right: "Whole, complete, without defect or blemish" },
        { left: "ʾĕmûnāh (H530)", right: "Rock-solid faithfulness with zero deceit" },
        { left: "yāšār (H3477)", right: "Straight, upright, never crooked" },
      ],
      explanation:
        "Fronting *haṣ-ṣûr* lets every moral attribute flow out of one unforgettable picture: God's character has the permanence of desert granite.",
    },
  },

  "sch-w7-deu-33-arms": {
    focalVerse: { bookCode: "DEU", chapter: 33, verse: 27 },
    discoveryHook:
      "Right before climbing Mount Nebo to die, 120-year-old Moses sketches the most comforting vertical span in Scripture. Verse 26 shows God riding the highest heavens to Israel's aid, and verse 27 drops immediately below our feet to place everlasting arms underneath. There is no altitude above him and no collapse beneath him.",
    grammarPoints: [
      {
        tag: "Spatial Contrast · bā-šāmayim vs. mittaḥaṯ",
        detail:
          "Moses contrasts *rōḵēḇ šāmayim* ('heaven-rider', v. 26) with *mittaḥaṯ* ('underneath', H8478, v. 27), bracketing Israel's safety from zenith to foundation.",
      },
      {
        tag: "Construct Plural · zərōʿōṯ ʿôlām",
        detail:
          "The plural *zərōʿōṯ* (H2220, 'arms') paired with *ʿôlām* (H5769, 'age-enduring/everlasting') conveys enduring physical strength that never fatigues.",
      },
      {
        tag: "Rare Noun · məʿōnāh",
        detail:
          "*Məʿōnāh* (H4585, 'dwelling place/lair') evokes a secure mountain shelter—echoing Moses' own prayer in Ps 90:1 ('Lord, you have been our dwelling place').",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Infinite Height & Infinite Floor (Deut 33:26–27)",
      lines: [
        { tier: "SKY", indent: 0, ref: "Deu 33:26", text: "He rides across the **heavens** to your aid" },
        { tier: "CLOUD", indent: 1, ref: "Deu 33:26", text: "Across the **skies** in his majesty" },
        { tier: "HOME", indent: 2, ref: "Deu 33:27", text: "The eternal God is your **dwelling place** (*məʿōnāh*)", isPivot: true },
        { tier: "FLOOR", indent: 1, ref: "Deu 33:27", text: "And **underneath** are the everlasting **arms** (*zərōʿōṯ ʿôlām*)" },
        { tier: "VICTORY", indent: 0, ref: "Deu 33:29", text: "Shield of help and sword of triumph (*ʾašreḵā Yiśrāʾēl*)" },
      ],
      takeaway:
        "The sky-riding warrior of ancient poetry stoops all the way down to become the unbreakable safety net beneath tired pilgrims.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew plural noun in Deut 33:27 paired with 'everlasting' to depict God holding Israel up from underneath.",
      targetStrongs: "H2220",
      explanation:
        "Right on target! *Zərōʿōṯ* (H2220, 'arms') means outstretched strength. Because they are *ʿôlām* ('everlasting'), they never grow tired or drop us.",
    },
  },

  "sch-jos-1-chazaq": {
    focalVerse: { bookCode: "JOS", chapter: 1, verse: 8 },
    discoveryHook:
      "Stepping into Moses' giant shoes, Joshua hears 'be strong and courageous' three times—yet the real engine of his courage hides in verse 8. God commands him to murmur Scripture aloud day and night using the exact Hebrew verb that opens Psalm 1. True strength grows less from adrenaline than from saturated attention to God's voice.",
    grammarPoints: [
      {
        tag: "Verb Pair · ḥăzaq we-ʾĕmāṣ",
        detail:
          "*Ḥāzaq* (H2388) stresses a firm, unyielding grip, while *ʾāmaṣ* (H553) conveys alert, nimble resolve—together framing holistic courage in vv. 6, 7, and 9.",
      },
      {
        tag: "Qal Conjunctive Perfect · wə-hāḡîṯā",
        detail:
          "*Hāgāh* (H1897) literally means to murmur, hum, or speak in low tones—memorizing Torah through the ear and voice, not silent speed-reading.",
      },
      {
        tag: "Hiphil Verb · taśkîl",
        detail:
          "*Śāḵal* (H7919) denotes acting with wise, discerning insight—its 'success' flows from alignment with reality rather than flashy wealth.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Courage & Wisdom Engine (Josh 1:6–9)",
      pairs: [
        {
          leftWord: "חֲזַק",
          leftTranslit: "ḥăzaq",
          leftRoots: "ח־ז־ק",
          leftGloss: "grip firmly, stand steady",
          rightWord: "אֱמָץ",
          rightTranslit: "ʾĕmāṣ",
          rightRoots: "א־מ־ץ",
          rightGloss: "move boldly, stay alert",
          relation: "Paired Imperatives",
          dir: "rtl",
        },
        {
          leftWord: "וְהָגִיתָ",
          leftTranslit: "wə-hāgîṯā",
          leftRoots: "ה־ג־ה",
          leftGloss: "murmur aloud day & night",
          rightWord: "תַּשְׂכִּיל",
          rightTranslit: "taśkîl",
          rightRoots: "שׂ־כ־ל",
          rightGloss: "walk in discerning wisdom",
          relation: "Cause → Effect",
          dir: "rtl",
        },
      ],
      takeaway:
        "Josh 1:8 bridges straight into Psalm 1:2: steady Scripture meditation (*hāgāh*) births wise discernment (*taśkîl*) and steady courage.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb in Josh 1:8 that means 'murmur/meditate aloud'—the exact word later used for the blessed person in Psalm 1:2.",
      targetStrongs: "H1897",
      explanation:
        "Yes! *Hāgāh* (H1897) describes low, repeated recitation aloud—soaking Joshua's heart in the Book of the Law until fear loses its grip.",
    },
  },

  "sch-w7-jos-4-stones": {
    focalVerse: { bookCode: "JOS", chapter: 4, verse: 7 },
    discoveryHook:
      "Israel's first engineering project inside the Promised Land is not a fortress—it is a conversation starter for kids. Joshua stacks twelve riverbed boulders at Gilgal as a physical 'sign' and 'memorial' designed to trigger future curiosity. When children ask why those rocks sit there, history turns straight into living testimony.",
    grammarPoints: [
      {
        tag: "Liturgical Noun · zikkārôn",
        detail:
          "*Zikkārôn* (H2146, from *zāḵar*, 'remember') describes a tangible object that keeps a past rescue actively present across generations.",
      },
      {
        tag: "Parallel Term · ʾôṯ (v. 6)",
        detail:
          "*ʾÔṯ* (H226, 'sign/pointer') flags God's crossing miracle as an unmistakable public marker, extending to 'all the peoples of the earth' in v. 24.",
      },
      {
        tag: "Niphal Verb · niḵrəṯû",
        detail:
          "Literally 'the waters were cut off' (*kāraṯ*, H3772)—echoing covenant-cutting language as the Jordan parts before the Ark.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "daḵrā", meaning: "memorial record or reminder" },
      { language: "Phoenician", term: "ʾt", meaning: "sign, marker, inscribed token" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew term from Josh 4:6–7 to its storytelling role.",
      pairs: [
        { left: "ʾôṯ (H226)", right: "Visible sign meant to spark children's questions" },
        { left: "zikkārôn (H2146)", right: "Lasting memorial preventing covenant amnesia" },
        { left: "kāraṯ (H3772)", right: "Waters 'cut off' before the Ark of the Covenant" },
        { left: "bānîm (H1121)", right: "Next generation invited to ask 'What do these mean?'" },
      ],
      explanation:
        "Hebrew liturgy trusts physical anchors and honest questions. Twelve river stones kept the Jordan miracle alive long after eyewitnesses passed away.",
    },
  },

  "sch-w7-jos-21-word": {
    focalVerse: { bookCode: "JOS", chapter: 21, verse: 45 },
    discoveryHook:
      "Three short verses wrap up the entire six-book arc from Genesis to Joshua like a golden seal. Using a vivid physical idiom, the writer declares that not one single good word 'fell to the ground'—every promise arrived safely home. Later, Hebrews 4:8 notes that Joshua's rest pointed ahead to a deeper, permanent Sabbath rest still waiting in Christ.",
    grammarPoints: [
      {
        tag: "Idiom · lōʾ-nāpal dāḇār",
        detail:
          "Pairing *nāpal* (H5307, 'fall/drop') with *dāḇār* (H1697, 'word/promise') pictures God's spoken pledges like arrows or seeds—none miscarried or hit the dirt empty.",
      },
      {
        tag: "Threefold Totality · kol",
        detail:
          "Vv. 43–45 hammer *kol* ('all/every') across land, enemies, and promises, closing with *hak-kōl bāʾ* ('all of it came to pass,' H935).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb in Josh 21:45 literally meaning 'fell' or 'dropped'—used as the graphic idiom translated 'had failed.'",
      targetStrongs: "H5307",
      explanation:
        "Nailed it! *Nāpal* (H5307) means 'to fall.' Not one syllable of Yahweh's good word dropped uselessly to the ground; *hak-kōl bāʾ*—every word arrived intact.",
    },
  },

  "sch-w6-jos-24-abad": {
    focalVerse: { bookCode: "JOS", chapter: 24, verse: 17 },
    discoveryHook:
      "At Shechem, Joshua repeats one Hebrew root—*ʿāḇaḏ*—over fifteen times in a single speech because it fuses work, service, and worship into one action. He never asks whether Israel will serve something; humans always do. The only choice is whether to serve Egypt's slavery, Amorite idols, or the rescuing God who brought them out of the 'house of slaves.'",
    grammarPoints: [
      {
        tag: "Leitwort · ʿāḇaḏ / ʿeḇeḏ",
        detail:
          "Hebrew repetition (*Leitwort*) turns *ʿāḇaḏ* (H5647, 'serve/worship') and *ʿeḇeḏ* (H5650, 'slave/servant') into the drumbeat of the covenant renewal—echoing Eden's calling in Gen 2:15.",
      },
      {
        tag: "Exodus Irony · bêṯ ʿăḇāḏîm",
        detail:
          "In v. 17, God liberates Israel from Pharaoh's *bêṯ ʿăḇāḏîm* ('house of slavery') so they can enter glad covenant service with their Redeemer.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Kinds of Service in Joshua 24",
      pairs: [
        {
          leftWord: "בֵּית עֲבָדִים",
          leftTranslit: "bêṯ ʿăḇāḏîm",
          leftRoots: "ע־ב־ד",
          leftGloss: "house of forced slavery (Egypt)",
          rightWord: "נַעֲבֹד אֶת־יְהוָה",
          rightTranslit: "naʿăḇōḏ ʾeṯ-YHWH",
          rightRoots: "ע־ב־ד",
          rightGloss: "chosen worship & service (YHWH)",
          relation: "Same Root, Opposite Masters",
          dir: "rtl",
        },
      ],
      takeaway:
        "Every human being is an *ʿeḇeḏ* to someone; true freedom is trading cruel bondage for joyful loyalty to Yahweh.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each use of the root ʿ-ḇ-ḏ across Scripture and Joshua 24.",
      pairs: [
        { left: "bêṯ ʿăḇāḏîm (Josh 24:17)", right: "Egypt's forced 'house of slavery'" },
        { left: "ʿāḇaḏ (Gen 2:15)", right: "Priestly calling to work and keep Eden" },
        { left: "ʾĕlōhîm ʾăḥērîm + ʿāḇaḏ", right: "Loyalty to ancestral or Amorite idols" },
        { left: "ʾānōḵî û-ḇêṯî naʿăḇōḏ", right: "Joshua's chosen household worship of Yahweh" },
      ],
      explanation:
        "Joshua exposes the illusion of neutrality: we all serve. Covenant renewal asks *who* gets the allegiance of our daily labor and devotion.",
    },
  },

  "sch-w7-jdg-2-shophet": {
    focalVerse: { bookCode: "JDG", chapter: 2, verse: 18 },
    discoveryHook:
      "Forget the image of a powdered courtroom judge banging a gavel. In West Semitic politics, a *šōpēṭ*—cognate with Carthage's famous *suffetes*—was a chief deliverer and rights-restorer. And verse 18 reveals the exact engine restarting Israel's rescue cycle every single time: God was moved to deep, aching pity by the sound of their groaning.",
    grammarPoints: [
      {
        tag: "Niphal Consecutive · wayyinnāḥem",
        detail:
          "*Nāḥam* (H5162) in the Niphal stem expresses gut-level compassion and grief-turned-mercy, never capricious mood swings.",
      },
      {
        tag: "Political Term · šōpēṭ",
        detail:
          "*Šāpaṭ* (H8199) pairs with *yāšaʿ* (H3467, 'save/rescue') in both vv. 16 and 18, proving judges functioned first as military and social deliverers.",
      },
      {
        tag: "Exodus Echo · naʾăqaṯ",
        detail:
          "The noun *nəʾāqāh* (H5009, 'groaning') repeats Exod 2:24 verbatim—showing Yahweh's ear remained open to suffering even when Israel rebelled.",
      },
    ],
    cognates: [
      { language: "Punic / Phoenician", term: "špṭ (suffes)", meaning: "chief executive magistrate of Carthage" },
      { language: "Ugaritic", term: "ṯpṭ", meaning: "ruler, arbiter, champion of justice" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb in Jdg 2:18 expressing God's gut-level pity and compassion triggered by Israel's groaning.",
      targetStrongs: "H5162",
      explanation:
        "Yes! *Nāḥam* (H5162) reveals God's compassionate heart. He never rescues coldly—their *nəʾāqāh* ('groaning') literally moves him to act.",
    },
  },

  "sch-w7-jdg-5-archaic": {
    focalVerse: { bookCode: "JDG", chapter: 5, verse: 7 },
    discoveryHook:
      "Scholars treasure Deborah's victory song as a linguistic time capsule from early Iron Age Israel. Rather than late exilic prose, it preserves archaic Hebrew grammar: a rare Sinai title, an ancient prefixed relative marker, and terse poetic couplets. Right inside that ancient battlefield hymn stands Deborah's proud title—a mother in Israel.",
    grammarPoints: [
      {
        tag: "Archaic Relative Prefix · ša- (v. 7)",
        detail:
          "The short relative prefix *ša-* / *še-* (later standard in Northern Israelite Hebrew and Song of Songs) appears twice in v. 7—*ʿaḏ šaqqamtî* ('until I arose')—marking authentic early dialect.",
      },
      {
        tag: "Archaic Epithet · zēh Sînāy (v. 5)",
        detail:
          "Literally 'the One of Sinai' (parallel to Ps 68:8), this old demonstrative formula recalls ancient South-Palestinian poetic liturgy.",
      },
      {
        tag: "Honorific Title · ʾēm bə-Yiśrāʾēl",
        detail:
          "Calling herself a 'mother in Israel' (*ʾēm*, H517) frames Deborah's leadership as fierce protection and communal renewal, not detached command.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Archaic Linguistic Strata in Deborah's Song (Jdg 5:1–9)",
      rows: [
        { badge: "v. 4–5", script: "זֶה סִינַי", dir: "rtl", text: "Ancient divine title: 'the One of Sinai' (cf. Ps 68:8)", barWeight: 95 },
        { badge: "v. 7", script: "שַׁקַּמְתִּי", dir: "rtl", text: "Archaic northern relative prefix *ša-* ('until I arose')", barWeight: 85 },
        { badge: "v. 7", script: "אֵם בְּיִשְׂרָאֵל", dir: "rtl", text: "Honorific covenant title: 'a mother in Israel'", barWeight: 75 },
        { badge: "v. 9", script: "לִבִּי לְחוֹקְקֵי", dir: "rtl", text: "Heart-song honoring willing volunteers", barWeight: 60 },
      ],
      takeaway:
        "Old grammatical fossils mark Judges 5 as one of the earliest surviving poems inside the Hebrew Bible.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each archaic feature of Judges 5 with its exact meaning or significance.",
      pairs: [
        { left: "zēh Sînāy (v. 5)", right: "Archaic title meaning 'the One of Sinai'" },
        { left: "ša- prefix (v. 7)", right: "Early Hebrew relative marker ('that/until')" },
        { left: "ʾēm bə-Yiśrāʾēl (v. 7)", right: "Deborah's protective title: 'mother in Israel'" },
        { left: "Seir / Edom march (v. 4)", right: "Yahweh coming from Sinai to rescue Canaan's tribes" },
      ],
      explanation:
        "Linguistic fingerprints like *zēh Sînāy* and *ša-* anchor Deborah's song in genuine early Israelite memory, not later fiction.",
    },
  },

  "sch-jdg-6-shalom": {
    focalVerse: { bookCode: "JDG", chapter: 6, verse: 24 },
    discoveryHook:
      "Gideon panicked twice—first hiding in a winepress from Midian, then terrified he would die after seeing the Angel of the Lord face to face. Yahweh answered both fears not by praising Gideon's nerve, but by naming the future with him. When God spoke peace over him, Gideon immortalized the spot with an altar: YHWH-Shalom, the Lord Is Peace.",
    grammarPoints: [
      {
        tag: "Altar Name · YHWH šālôm",
        detail:
          "Combining the covenant name *YHWH* (H3068) with *šālôm* (H7965, 'wholeness, peace, well-being') produces a verbless nominal sentence asserting God's settled nature.",
      },
      {
        tag: "Prophetic Greeting · gibbôr he-ḥāyil (v. 12)",
        detail:
          "Addressing a hiding farmer as *gibbôr* (H1368, 'mighty warrior') names who Gideon will become solely because *YHWH ʿimməḵā* ('the Lord is with you').",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "šulmu", meaning: "well-being, completeness, peace" },
      { language: "Arabic", term: "salām", meaning: "peace, wholeness, safety" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Divine Renamings in Judges 6",
      pairs: [
        {
          leftWord: "גִּבּוֹר הֶחָיִל",
          leftTranslit: "gibbôr he-ḥāyil",
          leftRoots: "ג־ב־ר / ח־י־ל",
          leftGloss: "mighty warrior (winepress hider!)",
          rightWord: "יְהוָה שָׁלוֹם",
          rightTranslit: "YHWH šālôm",
          rightRoots: "שׁ־ל־ם",
          rightGloss: "The LORD Is Peace (altar of relief)",
          relation: "Promise → Worship",
          dir: "rtl",
        },
      ],
      takeaway:
        "God's presence renames both frightened people (*gibbôr*) and frightening ground (*YHWH šālôm*).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Jdg 6:24 that completes Gideon's altar name meaning 'The LORD Is Peace/Wholeness.'",
      targetStrongs: "H7965",
      explanation:
        "Right! *Šālôm* (H7965) means wholeness, harmony, and safety—far richer than mere absence of fighting. After surviving the encounter, Gideon named God himself his peace.",
    },
  },

  "sch-w7-jdg-6-gideon": {
    focalVerse: { bookCode: "JDG", chapter: 6, verse: 12 },
    discoveryHook:
      "Ancient grain belonged on breezy hilltops where wind blew away chaff, yet Gideon was sweating down inside a sunken stone winepress pit. Right there, the Angel of the Lord delivers one of the funniest, most gracious greetings in Scripture: 'Mighty man of valor!' The joke resolves two words earlier—not in Gideon's courage, but in 'The Lord is with you.'",
    grammarPoints: [
      {
        tag: "Construct Title · gibbôr he-ḥāyil",
        detail:
          "*Gibbôr* (H1368, 'champion/hero') paired with definite *he-ḥāyil* (H2428, 'strength, wealth, valor') normally honors elite warriors like Boaz or David's mighty men.",
      },
      {
        tag: "Verbless Anchor · YHWH ʿimməḵā",
        detail:
          "Before naming Gideon, the Angel states the foundation: *YHWH ʿimməḵā* ('the Lord [is] with you')—turning an anxious youngest son into a 300-man victor.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each comedic contrast in Judges 6:12–16 with what it reveals.",
      pairs: [
        { left: "Winepress threshing", right: "Hiding underground out of fear of Midian" },
        { left: "gibbôr he-ḥāyil", right: "Identity spoken by God before bravery exists" },
        { left: "Weakest clan in Manasseh", right: "Gideon's honest resume of inadequacy" },
        { left: "YHWH ʿimməḵā", right: "The sole reason fear gives way to victory" },
      ],
      explanation:
        "God does not wait until fear evaporates to call Gideon a warrior. He anchors identity in his own presence—'I will be with you' (v. 16).",
    },
  },

  "sch-w7-rut-1-dabaq": {
    focalVerse: { bookCode: "RUT", chapter: 1, verse: 16 },
    discoveryHook:
      "Just two verses before Ruth's famous speech, Orpah kisses Naomi goodbye, while Ruth *clung* (*dāḇəqāh*) to her—using the exact Hebrew verb of marriage commitment from Genesis 2:24. Then this Moabite widow cuts off every exit ramp back to Chemosh, binding herself to Naomi's people, Naomi's soil, and Yahweh himself with an Abraham-sized leap of faith.",
    grammarPoints: [
      {
        tag: "Covenant Verb · dāḇaq (v. 14)",
        detail:
          "Used in Gen 2:24 ('hold fast to his wife') and Deut 10:20 ('hold fast to Yahweh'), *dāḇaq* (H1692) signals unbreakable covenant adhesion.",
      },
      {
        tag: "Verbless Pledge · ʿammēḵ ʿammî",
        detail:
          "Four crisp words—*ʿammēḵ ʿammî wē-ʾlōhayiḵ ʾĕlōhāy* ('your people my people, your God my God')—fuse horizontal kinship and vertical faith with zero hedging.",
      },
      {
        tag: "Self-Maledictory Oath (v. 17)",
        detail:
          "Ruth invokes Yahweh's covenant name—not Moab's god Chemosh—calling severe judgment on herself if anything short of death breaks the bond.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Ruth's Unbreakable Covenant Vow (Ruth 1:16–17)",
      lines: [
        { tier: "A", indent: 0, ref: "Rut 1:16", text: "Wherever you **go**, I will go" },
        { tier: "B", indent: 1, ref: "Rut 1:16", text: "Wherever you **lodge**, I will lodge" },
        { tier: "C", indent: 2, ref: "Rut 1:16", text: "**Your people = my people · Your God = my God**", isPivot: true },
        { tier: "B′", indent: 1, ref: "Rut 1:17", text: "Where you **die**, there I will be buried" },
        { tier: "A′", indent: 0, ref: "Rut 1:17", text: "Only death will **separate** you and me (oath in YHWH)" },
      ],
      takeaway:
        "This is not wedding-card fluff—it is a radical conversion vow pledging people, land, burial, and God.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Ruth 1:16 that seals Ruth's new social belonging—echoed verbatim from '___ will be my ___.'",
      targetStrongs: "H5971",
      explanation:
        "Yes! *ʿAm* (H5971, 'people/nation') stands right at the heart of Ruth's conversion. Entering Israel's family meant adopting Israel's God as her own.",
    },
  },

  "sch-w7-rut-2-wings": {
    focalVerse: { bookCode: "RUT", chapter: 2, verse: 12 },
    discoveryHook:
      "One of the warmest callbacks in Hebrew storytelling links Boaz's blessing in chapter 2 to Ruth's bold whisper in chapter 3. Boaz prays that Yahweh will repay Ruth, 'under whose wings (*kənāp̄āyw*) you have taken refuge.' One chapter later, Ruth borrows the very same word—asking Boaz to spread the corner (*kənāp̄eḵā*) of his own robe over her and become the answer to his prayer.",
    grammarPoints: [
      {
        tag: "Dual Meaning · kānāp",
        detail:
          "*Kānāp* (H3671) signifies both a bird's protective *wing* and the hem or *corner* of an outer cloak—allowing Ruth 3:9 to echo Ruth 2:12 with surgical elegance.",
      },
      {
        tag: "Trust Verb · ḥāsāh",
        detail:
          "*Ḥāsāh* (H2620, 'take refuge') is classic Psalter vocabulary normally reserved for fleeing to Yahweh himself (cf. Ps 2:12; 17:7; 91:4).",
      },
      {
        tag: "Legal Wage Noun · maśkōreṯ",
        detail:
          "*Maśkōreṯ* (H4909, 'full reward/wages') turns empty-handed immigration into honored covenant inheritance.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Boaz's Prayer Answered by His Own Cloak",
      pairs: [
        {
          leftWord: "כְּנָפָיו",
          leftTranslit: "kənāp̄āyw (2:12)",
          leftRoots: "כ־נ־ף",
          leftGloss: "under YHWH's protective wings",
          rightWord: "כְנָפֶךָ",
          rightTranslit: "kənāp̄eḵā (3:9)",
          rightRoots: "כ־נ־ף",
          rightGloss: "corner/wing of Boaz's cloak",
          relation: "Exact Word Callback",
          dir: "rtl",
        },
      ],
      takeaway:
        "Ruth gracefully challenges Boaz: 'Don't just pray for Yahweh's wings—spread yours!'",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Ruth 2:12 ↔ 3:9 with its narrative echo.",
      pairs: [
        { left: "kənāp̄āyw (Ruth 2:12)", right: "God's protective wings where Ruth took refuge" },
        { left: "kənāp̄eḵā (Ruth 3:9)", right: "Corner of Boaz's cloak pledged in marriage" },
        { left: "ḥāsāh (H2620)", right: "Psalter trust verb meaning 'take refuge'" },
        { left: "gōʾēl (H1350)", right: "Kinsman-redeemer called to answer his own prayer" },
      ],
      explanation:
        "Tracing *kānāp* across chapters 2 and 3 lets you feel the quiet humor and theological beauty of Ruth's proposal—God frequently answers prayers through the very person praying them.",
    },
  },

  "sch-rut-2-kanaph": {
    focalVerse: { bookCode: "RUT", chapter: 3, verse: 9 },
    discoveryHook:
      "English translations hide the quiet brilliance connecting Boaz's blessing in Ruth 2:12 to Ruth's midnight plea on the threshing floor. Where Boaz praised Ruth for sheltering beneath God's 'wings,' Ruth replies using the exact same noun—'spread your wing/cloak-corner over me.' That single echoed word summons Boaz to embody Yahweh's redeeming kindness.",
    grammarPoints: [
      {
        tag: "Cloak Gesture · ū-p̄āraśtā ḵənāp̄eḵā",
        detail:
          "Spreading a garment corner (*kānāp*, H3671) over a woman symbolized formal covenant betrothal and household protection (cf. Ezek 16:8).",
      },
      {
        tag: "Kinsman Noun · gōʾēl",
        detail:
          "*Gōʾēl* (H1350, active participle of *gāʾal*, 'redeem') names the nearest relative legally and morally obligated to rescue threatened family lineage and land.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "kappu / kanapu", meaning: "wing, edge, extremity" },
      { language: "Arabic", term: "kanaf", meaning: "wing, sheltering side, protection" },
    ],
    diagram: {
      kind: "wordplay",
      title: "One Noun Bridging Protection & Marriage",
      pairs: [
        {
          leftWord: "כְּנָפָיו",
          leftTranslit: "kənāp̄āyw",
          leftRoots: "כ־נ־ף",
          leftGloss: "wings of Yahweh (Ruth 2:12)",
          rightWord: "כְּנָפֶךָ",
          rightTranslit: "kənāp̄eḵā",
          rightRoots: "כ־נ־ף",
          rightGloss: "corner of Boaz's garment (Ruth 3:9)",
          relation: "Homonym Echo",
          dir: "rtl",
        },
      ],
      takeaway:
        "By linking *kānāp* to *gōʾēl*, Ruth anticipates the entire gospel pattern: God's redeeming shelter arrives through a willing Redeemer.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Ruth 3:9 meaning 'wing' or 'garment corner' that deliberately echoes Boaz's own prayer in Ruth 2:12.",
      targetStrongs: "H3671",
      explanation:
        "Bullseye! *Kānāp* (H3671) pulls Boaz's pious blessing right down to earth—calling him to become the human instrument of God's shelter.",
    },
  },

  "sch-w7-rut-4-shem": {
    focalVerse: { bookCode: "RUT", chapter: 4, verse: 14 },
    discoveryHook:
      "Ruth closes with two quiet theological fireworks. First, God steps directly onstage for only the second time in the book by granting conception. Then a ten-generation genealogy mirrors Genesis 5 and 11—putting Boaz in slot #7 for fullness and King David in slot #10 for completion, answering the women's wish: 'May his name become famous in Israel.'",
    grammarPoints: [
      {
        tag: "Niphal Jussive · yiqqārēʾ šəmô",
        detail:
          "Literally 'may his name be called [proclaimed] in Israel' (*qārāʾ* H7121 + *šēm* H8034), projecting humble village kindness onto royal history.",
      },
      {
        tag: "Ten-Slot Genealogy Pattern",
        detail:
          "Counting Perez (#1) through Boaz (#7) to David (#10) mirrors Genesis 5 and 11's ten-name bridges, signaling a brand-new redemptive era.",
      },
      {
        tag: "Superlative Praise · šibʿāh bānîm (v. 15)",
        detail:
          "Calling Ruth 'better than seven sons' employs Israel's ultimate number of completeness—rare public honor for a foreign widow.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Ten-Generation Royal Bridge (Ruth 4:18–22)",
      rows: [
        { badge: "#1", text: "**Perez** — tamar's unexpected twin launches the line", barWeight: 45 },
        { badge: "#7", text: "**Boaz** — seventh slot, symbol of covenant perfection", barWeight: 75 },
        { badge: "#8–9", text: "Obed → Jesse — quiet faithfulness in Bethlehem", barWeight: 60 },
        { badge: "#10", text: "**David** — tenth slot crowning the promised dynasty", barWeight: 100 },
      ],
      takeaway:
        "Just like Genesis 5 and 11, Ruth's ten-name cadence announces that a world-changing chapter is opening.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each milestone in Ruth 4:13–22 with its covenant significance.",
      pairs: [
        { left: "Slot #1: Perez", right: "Opens the ten-name genealogy mirroring Gen 5 & 11" },
        { left: "Slot #7: Boaz", right: "Position of covenant fullness and redemption" },
        { left: "Slot #10: David", right: "Culminating royal name echoing 'famous in Israel'" },
        { left: "yiqqārēʾ šəmô (v. 14)", right: "Women's blessing: 'May his name be proclaimed'" },
      ],
      explanation:
        "Out of famine and widowhood, Yahweh quietly forged the ten-generation bridge to David—and ultimately to Jesus Christ (Mat 1:3–6).",
    },
  },

  "sch-w6-1sa-2-qeren": {
    focalVerse: { bookCode: "1SA", chapter: 2, verse: 10 },
    discoveryHook:
      "Hannah's hymn opens and closes with the exact same image: a *qeren* ('horn') lifted high in strength. In verse 1 it belongs to a rescued barren mother; by verse 10 it crowns Israel's future king—marking the very first appearance of 'his Anointed' (*məšîḥô*) referring to a coming global ruler before Israel even had a monarch.",
    grammarPoints: [
      {
        tag: "First Royal Use · məšîḥô",
        detail:
          "*Māšîaḥ* (H4899, 'anointed one/Messiah') appears here for the first time in Scripture tied to a king ruling 'the ends of the earth,' long before Saul or David.",
      },
      {
        tag: "Inclusio · qeren (v. 1 ↔ v. 10)",
        detail:
          "Repeating *qeren* (H7161, 'horn' of a wild bull or altar corner) frames Hannah's personal miracle inside God's worldwide kingdom reversal.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "qarnu", meaning: "horn, power, royal crown emblem" },
      { language: "Greek", term: "keras sōtērias", meaning: "horn of salvation (Luke 1:69 echoing Hannah!)" },
    ],
    diagram: {
      kind: "chiasm",
      title: "Hannah's Horn Inclusio (1 Sam 2:1–10)",
      lines: [
        { tier: "A", indent: 0, ref: "1Sa 2:1", text: "My **horn** (*qeren*) is lifted high in Yahweh" },
        { tier: "B", indent: 1, ref: "1Sa 2:2", text: "None is holy; no **Rock** (*ṣûr*) like our God" },
        { tier: "C", indent: 2, ref: "1Sa 2:6–7", text: "He brings down to Sheol and raises up; humbles & exalts", isPivot: true },
        { tier: "B′", indent: 1, ref: "1Sa 2:8–9", text: "He guards faithful feet; might fails the arrogant" },
        { tier: "A′", indent: 0, ref: "1Sa 2:10", text: "He will exalt the **horn** (*qeren*) of his **Anointed** (*məšîḥô*)" },
      ],
      takeaway:
        "Mary's Magnificat (Luke 1:46–55) and Zechariah's song (Luke 1:69) both replay Hannah's great-reversal blueprint.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew title in 1 Sam 2:10 that makes its debut for a coming global king—literally 'his Anointed / Messiah.'",
      targetStrongs: "H4899",
      explanation:
        "Spot on! *Māšîaḥ* (H4899, 'his Anointed') closes Hannah's hymn before Israel even has a throne, planting the royal-messianic seed running straight to Christ.",
    },
  },

  "sch-w7-1sa-3-yaqar": {
    focalVerse: { bookCode: "1SA", chapter: 3, verse: 1 },
    discoveryHook:
      "Hebrew storytelling dims the lights on purpose before sunrise. Verse 1 calls Yahweh's word *yāqār* ('rare/precious'), verse 2 dims old Eli's eyesight, and verse 3 notes that the sanctuary oil lamp had not yet gone out. That tiny flickering flame guarantees God has not finished speaking—he is only waiting for a young voice to say, 'Your servant is listening.'",
    grammarPoints: [
      {
        tag: "Adjective · yāqār",
        detail:
          "*Yāqār* (H3368) means both 'scarce/rare' and 'precious/costly'—revelation had become uncommon yet infinitely valuable during Shiloh's decline.",
      },
      {
        tag: "Hitpael Verb · wayyiṯyaṣṣaḇ (v. 10)",
        detail:
          "Literally 'came and took his stand' (*yāṣaḇ*, H3320)—not a distant echo, but personal divine presence beside young Samuel's cot.",
      },
      {
        tag: "Joshua Echo (v. 19)",
        detail:
          "Later the narrator echoes Josh 21:45 verbatim: God let none of Samuel's words *fall to the ground*.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "yəqār", meaning: "honor, glory, preciousness" },
      { language: "Akkadian", term: "waqāru", meaning: "to be rare, scarce, prized" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew adjective in 1 Sam 3:1 meaning 'rare' or 'precious' that sets the hushed nighttime tension before God calls Samuel.",
      targetStrongs: "H3368",
      explanation:
        "Yes! *Yāqār* (H3368) captures both scarcity and immense worth. Even when visions feel scarce, God preserves a lamp waiting to speak again.",
    },
  },

  "sch-w7-1sa-7-ebenezer": {
    focalVerse: { bookCode: "1SA", chapter: 7, verse: 12 },
    discoveryHook:
      "Geography carries the entire sermon of 1 Samuel 7:12. Twenty years earlier at a place named Ebenezer (1 Sam 4:1), Philistine armies crushed Israel and captured the Ark. After wholehearted repentance, God thunders over the enemy at that very same zip code—and Samuel raises a rock transforming shame's address into a milestone of grace: 'Thus far has the Lord helped us.'",
    grammarPoints: [
      {
        tag: "Name · ʾeḇen hā-ʿēzer",
        detail:
          "Literally 'stone of the help' (*ʾeḇen* H68 + *ʿēzer* H5828), renaming the exact battle zone of Israel's former humiliation.",
      },
      {
        tag: "Open-Ended Adverb · ʿaḏ-hēnnāh",
        detail:
          "*ʿAḏ-hēnnāh* ('up to here / thus far') looks backward with gratitude and forward with quiet confidence—the God who carried us this far keeps carrying us.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Redeeming Shame's Zip Code (Ebenezer)",
      pairs: [
        {
          leftWord: "אֶבֶן הָעֵזֶר",
          leftTranslit: "1 Sam 4:1",
          leftRoots: "ע־ז־ר",
          leftGloss: "crushing defeat & lost Ark",
          rightWord: "אֶבֶן הָעֵזֶר",
          rightTranslit: "1 Sam 7:12",
          rightRoots: "ע־ז־ר",
          rightGloss: "thunderous rescue: 'Thus far!'",
          relation: "Same Place, Rewritten Story",
          dir: "rtl",
        },
      ],
      takeaway:
        "Samuel didn't avoid the scene of Israel's worst failure—he erected a monument of *ʿēzer* right on top of it.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each marker in Samuel's Ebenezer story with its redemptive meaning.",
      pairs: [
        { left: "1 Sam 4:1 Ebenezer", right: "Humiliating Philistine defeat and Ark loss" },
        { left: "1 Sam 7:12 Ebenezer", right: "Standing stone proclaiming 'Stone of Help'" },
        { left: "ʿaḏ-hēnnāh", right: "Open-ended phrase meaning 'thus far / until now'" },
        { left: "ʿāzar (H5826)", right: "Active verb: God personally came to our aid" },
      ],
      explanation:
        "That geographical callback explains the classic hymn line 'Here I raise my Ebenezer'—it is not just a rock, it is a redeemed scar turned trophy.",
    },
  },

  "sch-w7-1sa-13-lebab": {
    focalVerse: { bookCode: "1SA", chapter: 13, verse: 14 },
    discoveryHook:
      "Calling David 'a man after God's own heart' never meant he was sinless—Bathsheba proves otherwise. The Hebrew phrase *ʾîš kilḇāḇô* literally means a man 'according to [God's] own heart/mind,' contrasting David directly with Saul, whom Israel chose after their own eyes. God had already sought out a humble shepherd sharing his will and quick to repent.",
    grammarPoints: [
      {
        tag: "Prepositional Idiom · kilḇāḇô",
        detail:
          "The preposition *kə-* ('according to') + *lēḇāḇ* (H3824, 'heart/mind/purpose') highlights divine selection aligned with God's desires—echoed in Acts 13:22 ('who will do all my will').",
      },
      {
        tag: "Piel Perfect · biqqēš",
        detail:
          "*Biqqēš* (H1245, 'has sought out') reveals God already had David on his radar while the youngest son was still tending sheep in Bethlehem.",
      },
      {
        tag: "Humble Title · nāḡîḏ",
        detail:
          "Using *nāḡîḏ* (H5057, 'ruler/designated prince') rather than *meleḵ* ('king') subtly reminds Israel that Yahweh stays supreme King.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in 1 Sam 13:14 inside the phrase 'after his own ___' that points to God's chosen will and character rather than sinless perfection.",
      targetStrongs: "H3824",
      explanation:
        "Right! *Lēḇāḇ* (H3824) means mind, will, and deepest loyalty. Unlike Saul, David shared God's purpose and broke quickly in humble repentance when confronted.",
    },
  },

  "sch-w6-1sa-15-shama": {
    focalVerse: { bookCode: "1SA", chapter: 15, verse: 22 },
    discoveryHook:
      "In Hebrew, hearing and obeying share one inseparable verb: *šāmaʿ*. Samuel turns Saul's ritual excuse inside out with razor-sharp poetic symmetry, ranking attentive listening high above sacrificial fat. Then verse 23 strikes with eerie irony—comparing stubborn rebellion to *qesem* ('divination'), foreshadowing the dark night Saul actually visits a medium at Endor in 1 Samuel 28.",
    grammarPoints: [
      {
        tag: "Poetic Double · šāmaʿ / qāšaḇ",
        detail:
          "Verse 22 pairs *šāmaʿ* (H8085, 'listen/heed') with Hiphil *qāšaḇ* (H7181, 'perk up the ears/pay close attention'), elevating attentive trust above *zeḇaḥ* (H2077, 'sacrifice').",
      },
      {
        tag: "Mirror Justice · māʾastā ↔ yimʾāsəḵā",
        detail:
          "Verse 23 repeats *māʾas* (H3988, 'reject') back-to-back: because Saul rejected God's word, God rejects Saul as king.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Mirror Justice in 1 Samuel 15:23",
      pairs: [
        {
          leftWord: "מָאַסְתָּ",
          leftTranslit: "māʾastā",
          leftRoots: "מ־א־ס",
          leftGloss: "you rejected the LORD's word",
          rightWord: "וַיִּמְאָסְךָ",
          rightTranslit: "wayyimʾāsəḵā",
          rightRoots: "מ־א־ס",
          rightGloss: "so he rejected you as king",
          relation: "Lex Talionis Echo",
          dir: "rtl",
        },
      ],
      takeaway:
        "Samuel uses identical consonants so Saul hears that losing the throne simply mirrors his own refusal to listen.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from 1 Sam 15:22–23 with its sharp nuance.",
      pairs: [
        { left: "šāmaʿ (H8085)", right: "Hearing that naturally becomes obeying" },
        { left: "qāšaḇ (H7181)", right: "Paying sharp, attentive heed" },
        { left: "qesem (H7081)", right: "Divination—foreshadowing Endor (1 Sam 28)" },
        { left: "māʾas (H3988)", right: "Rejecting—applied mutually to Word and king" },
      ],
      explanation:
        "Religion becomes manipulative magic (*qesem*) whenever sacrifices try to substitute for listening to God's actual voice.",
    },
  },

  "sch-1sa-16-lebab": {
    focalVerse: { bookCode: "1SA", chapter: 16, verse: 7 },
    discoveryHook:
      "Even seasoned prophet Samuel nearly got fooled a second time by tall shoulders and commanding optics when he spotted Eliab. God gently interrupts with a crisp four-word Hebrew contrast: mortals look straight at the eyeballs (*ʿênāyim*), while Yahweh gazes directly at the inner heart (*lēḇāḇ*). Moments later, oil crowns the forgotten eighth son who wasn't even invited to dinner.",
    grammarPoints: [
      {
        tag: "Contrast · lā-ʿênayim vs. lal-lēḇāḇ",
        detail:
          "Repeating *rāʾāh* (H7200, 'see/look') across both clauses isolates the exact difference between human sight (*ʿayin*, H5869, surface appearance) and divine perception (*lēḇāḇ*, H3824, inner character).",
      },
      {
        tag: "Dynamic Spirit Verb · wattiṣlaḥ (v. 13)",
        detail:
          "In v. 13, the Spirit (*rûaḥ*, H7307) *ṣālaḥ* ('rushed powerfully/mighty force') onto David from that day forward, equipping his heart for kingship.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Ways of Seeing (1 Sam 16:7)",
      pairs: [
        {
          leftWord: "לַעֵינַיִם",
          leftTranslit: "lā-ʿênayim",
          leftRoots: "ע־י־ן",
          leftGloss: "outward optics (what humans see)",
          rightWord: "לַלֵּבָב",
          rightTranslit: "lal-lēḇāḇ",
          rightRoots: "ל־ב־ב",
          rightGloss: "inner integrity (what YHWH sees)",
          relation: "Prepositional Contrast",
          dir: "rtl",
        },
      ],
      takeaway:
        "God does not despise outer strength—he simply refuses to let surface optics outrank a loyal heart.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun at the end of 1 Sam 16:7 naming the inner core—mind, will, and loyalty—that Yahweh sees beneath appearances.",
      targetStrongs: "H3824",
      explanation:
        "Yes! *Lēḇāḇ* (H3824) stands directly opposite *ʿênāyim* ('eyes'). That verse reshapes every judgment about greatness inside Scripture.",
    },
  },

  "sch-w7-1sa-17-name": {
    focalVerse: { bookCode: "1SA", chapter: 17, verse: 45 },
    discoveryHook:
      "Before a single sling stone flies, teenage David preaches the longest speech in the whole chapter—and none of it is self-help advice about conquering personal giants. He marches out solely 'in the name of Yahweh of Armies' so the entire world will know there is a God in Israel. The humble sling ensures nobody credits bronze steel.",
    grammarPoints: [
      {
        tag: "Divine Title · YHWH ṣəḇāʾôṯ",
        detail:
          "*Ṣāḇāʾ* (H6635, 'army/host') appears in the plural construct *ṣəḇāʾôṯ*, crowning God as Commander over both Israel's ranks and heavenly star-armies.",
      },
      {
        tag: "Mission Clause · wə-yēḏəʿû kol-hā-ʾāreṣ (v. 46)",
        detail:
          "Using *yāḏaʿ* (H3045, 'know experientially') with global scope turns a valley duel into a worldwide proclamation of Yahweh's reality.",
      },
      {
        tag: "Possessive Banner · la-YHWH ham-milḥāmāh (v. 47)",
        detail:
          "Fronting *la-YHWH* ('to the LORD belongs the battle!') echoes later in 2 Chr 20:15—saving by trust, never sword or spear.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase of David's Elah speech (1 Sam 17:45–47) with its theological punch.",
      pairs: [
        { left: "Sword, spear, and javelin", right: "Philistine confidence in visible bronze power" },
        { left: "bə-šēm YHWH ṣəḇāʾôṯ", right: "David's sole armor: the covenant Name of Armies" },
        { left: "kol-hā-ʾāreṣ yēḏəʿû", right: "Global mission: all earth knows God is in Israel" },
        { left: "la-YHWH ham-milḥāmāh", right: "Battle belongs to Yahweh, not human steel" },
      ],
      explanation:
        "David vs. Goliath is fundamentally a revelation story: God strips away human weapons so every eye sees who wins the victory.",
    },
  },

  "sch-w7-2sa-7-bayith": {
    focalVerse: { bookCode: "2SA", chapter: 7, verse: 11 },
    discoveryHook:
      "Second Samuel 7 holds the most brilliant pun in Old Testament history. Across this single chapter, the noun *bayiṯ* ('house') rings out fifteen times—and pivots right on verse 11. David offers to build God a cedar temple, and God flips the blueprint: he will build David an eternal royal dynasty—even memorialized in stone as 'House of David.'",
    grammarPoints: [
      {
        tag: "Semantic Pivot · bayiṯ (H1004)",
        detail:
          "Hebrew *bayiṯ* spans physical building ('temple/palace') and lineage ('household/dynasty'), letting God answer David's construction offer with an eternal bloodline promise.",
      },
      {
        tag: "Archaeological Echo · bytdwd",
        detail:
          "The ~840 BC Aramaic Tel Dan Stele inscribes *bytdwd* ('House of David')—the earliest extra-biblical reference confirming David's dynastic fame.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Greatest Pun in Old Testament History (2 Sam 7)",
      pairs: [
        {
          leftWord: "בַּיִת",
          leftTranslit: "bayiṯ (v. 5–7)",
          leftRoots: "ב־י־ת",
          leftGloss: "cedar temple David wants to build",
          rightWord: "בַּיִת",
          rightTranslit: "bayiṯ (v. 11, 16)",
          rightRoots: "ב־י־ת",
          rightGloss: "eternal dynasty God promises to build",
          relation: "Temple ↔ Dynasty",
          dir: "rtl",
        },
      ],
      takeaway:
        "Fifteen occurrences of *bayiṯ* flip human generosity upside down: God cannot be contained by David's box—instead, God builds David's eternal throne.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each use or witness of bayiṯ ('house') in 2 Samuel 7.",
      pairs: [
        { left: "David's cedar proposal (v. 2–5)", right: "Physical temple built for the Ark" },
        { left: "God's reversal (v. 11)", right: "Promise to build David an enduring dynasty" },
        { left: "Solomon's assignment (v. 13)", right: "He builds a house for Yahweh's Name" },
        { left: "Tel Dan Stele (bytdwd)", right: "9th-c. BC Aramaic stone naming 'House of David'" },
      ],
      explanation:
        "Tracking *bayiṯ* through 2 Samuel 7 uncovers the spine of the Davidic Covenant—culminating in Luke 1:32–33 when Gabriel announces Jesus' never-ending reign.",
    },
  },

  "sch-2sa-7-olam": {
    focalVerse: { bookCode: "2SA", chapter: 7, verse: 16 },
    discoveryHook:
      "Three times across verses 13 and 16, God stamps *ʿaḏ-ʿôlām* ('forever') across David's house, kingdom, and throne. Solomon's earthly reign lasted forty years and eventually cracked, yet the grammar refuses to shrink to one lifetime. Even the passive verb 'will endure' derives from the Hebrew root *ʾāman*—the very word giving us 'Amen.'",
    grammarPoints: [
      {
        tag: "Niphal Verb · neʾĕman",
        detail:
          "From root *ʾāman* (H539, 'be firm/trustworthy/Amen!'), *neʾĕman* guarantees David's house is locked firm by God's oath rather than fragile politics.",
      },
      {
        tag: "Unbroken Love · ḥesed (v. 15)",
        detail:
          "Unlike Saul, royal sin triggers fatherly discipline (*šēḇeṭ ʾănāšîm*, v. 14) while God's steadfast *ḥesed* (H2617) 'will never depart.'",
      },
      {
        tag: "Triple Cadence · ʿaḏ-ʿôlām",
        detail:
          "Repeating *ʿaḏ-ʿôlām* (H5769) across throne (v. 13), house/kingdom (v. 16a), and throne again (v. 16b) forces the promise forward toward a deathless King.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Triple Eternal Stamp (2 Sam 7:13–16)",
      rows: [
        { badge: "v. 13", script: "עַד־עוֹלָם", dir: "rtl", text: "Throne of his kingdom established **forever**", barWeight: 85 },
        { badge: "v. 16a", script: "עַד־עוֹלָם", dir: "rtl", text: "House and kingdom made firm (*neʾĕman*) **forever**", barWeight: 95 },
        { badge: "v. 16b", script: "עַד־עוֹלָם", dir: "rtl", text: "Throne established before Yahweh **forever**", barWeight: 100 },
      ],
      takeaway:
        "Gabriel quotes this exact triple permanence straight onto Jesus in Luke 1:32–33: 'His kingdom will never end.'",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb in 2 Sam 7:16 meaning 'will endure / be made firm'—sharing the exact root behind 'Amen.'",
      targetStrongs: "H539",
      explanation:
        "Yes! *ʾĀman* (H539, here *neʾĕman*) means firmly supported and completely reliable. God himself stamps 'Amen' across David's everlasting house.",
    },
  },

  "sch-w7-2sa-12-heber": {
    focalVerse: { bookCode: "2SA", chapter: 12, verse: 13 },
    discoveryHook:
      "After Nathan's devastating parable, David utters the shortest raw confession imaginable—just two Hebrew words with zero spin, zero blame-shifting, and zero excuses: *ḥāṭāʾtî la-YHWH* ('I have sinned against the Lord'). Without a single moment of probation, Nathan answers with a startling transfer verb: Yahweh has *passed your sin over/away* so you will not die.",
    grammarPoints: [
      {
        tag: "Two-Word Confession · ḥāṭāʾtî la-YHWH",
        detail:
          "Compare Saul's forty-word excuse blaming troops (1 Sam 15:24–30) with David's stark Qal perfect *ḥāṭāʾtî* (H2398, 'I have sinned')—unfiltered ownership.",
      },
      {
        tag: "Hiphil Verb · heʿĕḇîr",
        detail:
          "Derived from *ʿāḇar* (H5674, 'cross over/pass through'), the causative Hiphil *heʿĕḇîr* literally means God caused the guilt to *pass away/transfer off* David's account.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Two Words → Instant Transfer (2 Sam 12:13)",
      pairs: [
        {
          leftWord: "חָטָאתִי",
          leftTranslit: "ḥāṭāʾtî",
          leftRoots: "ח־ט־א",
          leftGloss: "I have sinned (zero excuses)",
          rightWord: "הֶעֱבִיר",
          rightTranslit: "heʿĕḇîr",
          rightRoots: "ע־ב־ר",
          rightGloss: "passed over / lifted away",
          relation: "Confession → Pardon",
          dir: "rtl",
        },
      ],
      takeaway:
        "Both adultery and murder carried death under Torah—grace stepped in immediately with *heʿĕḇîr*, though sober consequences remained.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew causative verb in 2 Sam 12:13 literally meaning 'caused to pass over/transfer'—translated 'has taken away.'",
      targetStrongs: "H5674",
      explanation:
        "Exact hit! *Heʿĕḇîr* (from *ʿāḇar*, H5674) portrays forgiveness as sin literally being lifted off the guilty person's ledger—anticipating Calvary's full transfer.",
    },
  },

  "sch-w6-2sa-23-berith": {
    focalVerse: { bookCode: "2SA", chapter: 23, verse: 5 },
    discoveryHook:
      "In his final poetic oracle, dying King David refuses to pretend his own family tree is spotless. Knowing how badly his household stumbled, he anchors every ounce of peace underneath one unbreakable bedrock phrase: an 'everlasting covenant, ordered in every detail and securely guarded.' Broken families still rest on a watertight God.",
    grammarPoints: [
      {
        tag: "Prophetic Formula · nəʾum (v. 1)",
        detail:
          "*Nəʾum* (H5002, 'utterance/oracle') elevates David beyond royal poet into inspired Messianic prophet speaking by God's *rûaḥ* (v. 2).",
      },
      {
        tag: "Legal Twin Participles · ʿărûḵāh û-šəmurāh",
        detail:
          "The passive participles *ʿărûḵāh* (H6186, 'carefully arranged/drawn up') and *šəmurāh* (H8104, 'kept under guard') describe a notarized, ironclad covenant treaty.",
      },
      {
        tag: "Covenant Anchor · bərîṯ ʿôlām",
        detail:
          "Pairing *bərîṯ* (H1285) with *ʿôlām* (H5769) echoes the eternal covenants with Noah (Gen 9:16), Abraham (Gen 17:7), and later Christ's blood (Heb 13:20).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew phrase from David's last words (2 Sam 23:1–5) with its meaning.",
      pairs: [
        { left: "nəʾum (H5002)", right: "Solemn prophetic oracle spoken by the Spirit" },
        { left: "bərîṯ ʿôlām (H1285/H5769)", right: "Everlasting, unbreakable covenant oath" },
        { left: "ʿărûḵāh (H6186)", right: "Carefully ordered in every legal detail" },
        { left: "šəmurāh (H8104)", right: "Securely guarded so no term can slip away" },
      ],
      explanation:
        "Even with painful scars inside his own house, David died resting wholly on God's meticulously ordered and guarded covenant promise.",
    },
  },

  "sch-w7-1ch-29-mi-ani": {
    focalVerse: { bookCode: "1CH", chapter: 29, verse: 14 },
    discoveryHook:
      "After assembling mountains of gold, silver, and bronze for the Temple, aging David refuses to take even one drop of donor pride. His stunned question—'Who am I?'—opens a masterpiece of Hebrew prepositions: 'Everything comes from you, and out of your very own hand we have simply handed it back.' Generosity begins the moment we remember we are only camp-guests on God's earth.",
    grammarPoints: [
      {
        tag: "Preposition Symmetry · mimməḵā ... miyyāḏəḵā",
        detail:
          "Repeating the *min-* ('from') preposition across *mimməḵā hak-kōl* ('from you all things') and *miyyāḏəḵā* ('from your hand', H3027) kills every trace of self-congratulation.",
      },
      {
        tag: "Hitpael Verb · ləhiṯnaddēḇ",
        detail:
          "*Nāḏaḇ* (H5068) in the reflexive Hitpael means 'offer oneself willingly/freely,' turning giving into joyful privilege rather than tax.",
      },
      {
        tag: "Pilgrim Identity · gērîm wə-ṯôšāḇîm (v. 15)",
        detail:
          "Calling Israel 'foreigners and temporary tenants' (*gēr* H1616) pairs with 'our days are like a shadow'—holding earthly wealth lightly.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each phrase from David's stewardship prayer (1 Chr 29:10–15) to its insight.",
      pairs: [
        { left: "ʾĀḇînû ('our Father', v. 10)", right: "Rare OT address anticipating the Lord's Prayer" },
        { left: "mî ʾănî (v. 14)", right: "Humble astonishment: 'Who am I to give?'" },
        { left: "miyyāḏəḵā nāṯannû lāḵ", right: "Giving back strictly from God's own hand" },
        { left: "gērîm & ṣēl (v. 15)", right: "We are short-staying pilgrims passing like a shadow" },
      ],
      explanation:
        "1 Chr 29:14 dismantles donor arrogance forever: humans never enrich God; they simply return what first came out of his generous hand.",
    },
  },

  "sch-psa-1-hagah": {
    focalVerse: { bookCode: "PSA", chapter: 1, verse: 2 },
    discoveryHook:
      "Psalm 1 stands at the gate of the entire Psalter teaching us how to read the next 149 songs—not skimmed silently, but chewed on aloud. Its opening word *ʾašrê* explodes with 'Oh, the multiplied happinesses!' and its meditation verb *hāgāh* pictures quiet, contented humming—even used of a lion growling happily over its prey.",
    grammarPoints: [
      {
        tag: "Plural Construct · ʾašrê (v. 1)",
        detail:
          "*ʾAšrê* (H835) always occurs in the plural construct—celebrating overflowing, multi-layered flourishing rather than fleeting luck.",
      },
      {
        tag: "Onomatopoeia · yehgeh (v. 2)",
        detail:
          "*Hāgāh* (H1897) sounds like murmuring or muttering aloud—compare Isa 31:4's lion growling contentedly over prey. Delight drives steady chewing on *tôrāh* (H8451).",
      },
      {
        tag: "Transplant Participle · šāṯûl (v. 3)",
        detail:
          "Unlike a wild weed, *šāṯûl* (H8362) denotes a tree intentionally transplanted beside irrigated water channels (*palgê-mayim*).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Two Paths & Three-Step Slide (Psalm 1)",
      rows: [
        { badge: "v. 1a", script: "הָלַךְ", dir: "rtl", text: "Step 1: **walks** in the counsel of the wicked", barWeight: 35 },
        { badge: "v. 1b", script: "עָמַד", dir: "rtl", text: "Step 2: **stands** on the path of sinners", barWeight: 65 },
        { badge: "v. 1c", script: "יָשַׁב", dir: "rtl", text: "Step 3: **sits** in the seat of mockers (settled!)", barWeight: 95 },
        { badge: "v. 2–3", script: "יֶהְגֶּה", dir: "rtl", text: "Contrast: delights & **murmurs** (*hāgāh*) → irrigated tree", barWeight: 100 },
      ],
      takeaway:
        "Drift slows you from walking to standing to sitting—while daily *hāgāh* sinks deep roots right beside living streams.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew verb in Psalm 1:2 that means murmuring or humming God's Torah aloud—literally like a lion happily growling over prey.",
      targetStrongs: "H1897",
      explanation:
        "Yes! *Hāgāh* (H1897) ties Psalm 1:2 straight back to Joshua 1:8. Scripture grows joyful roots when savored slowly aloud, day and night.",
    },
  },

  "sch-psa-2-nashaq": {
    focalVerse: { bookCode: "PSA", chapter: 2, verse: 12 },
    discoveryHook:
      "In verse 7 God names his anointed king with standard Hebrew *bēn* ('Son')—yet five verses later, addressing raging Gentile emperors, David switches abruptly to Aramaic *bar* ('Son') in the startling command 'Kiss the Son!' Why switch languages mid-poem? Because foreign kings spoke international Aramaic, and kissing the royal hand was the ancient diplomatic gesture trading rebellion for friendship.",
    grammarPoints: [
      {
        tag: "Code-Switch · bēn (v. 7) ↔ bar (v. 12)",
        detail:
          "Switching to Aramaic *bar* (H1248) speaks straight to foreign nations while avoiding clunky sound-repetition with Hebrew *bēn* right next to *pen* ('lest').",
      },
      {
        tag: "Piel Imperative · naššəqû",
        detail:
          "*Nāšaq* (H5401, 'kiss') denotes vassal homage—surrendering pride and welcoming royal mercy before wrath kindles.",
      },
      {
        tag: "Twin Doorway · ʾašrê",
        detail:
          "Ps 1:1 opens with *ʾašrê* (H835, 'Blessed!') and Ps 2:12 closes with *ʾašrê*—welding both psalms into one portal: love the Torah, take refuge in the Son.",
      },
    ],
    witnessCard: {
      verseRef: "Psa 2:12",
      cruxTitle: "Aramaic 'Kiss the Son' vs. Greek 'Grasp Discipline'",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "נַשְּׁקוּ־בַר",
          dir: "rtl",
          translation: "Kiss the Son!",
          note: "Preserves Aramaic *bar* ('son'), fitting the global address to foreign kings in vv. 10–11 and echoing v. 7's 'You are my Son.'",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "δράξασθε παιδείας",
          dir: "ltr",
          translation: "Take hold of instruction/discipline",
          note: "Ancient translators read *bar* in light of purity/teaching idioms and linked *nāšaq* loosely to grasping discipline.",
        },
        {
          witness: "Jerome (Vulgate / Commentary)",
          reading: "adorate filium (pure/chosen)",
          dir: "ltr",
          translation: "Worship the Son (commentary) / grasp discipline (Vulgate)",
          note: "Jerome's Psalter follows LXX, yet in his scholarly Hebrew translation he rendered *adorate pure* and explained *bar* as 'son.'",
        },
      ],
      verdict:
        "The Aramaic reading *bar* ('son') in MT cleanly ties verse 12 back to verse 7's royal decree ('You are my Son') while explaining why the poet spoke in the nations' diplomatic tongue.",
    },
    diagram: {
      kind: "wordplay",
      title: "International Code-Switch in Psalm 2",
      pairs: [
        {
          leftWord: "בְּנִי",
          leftTranslit: "bənî (v. 7 · Hebrew)",
          leftRoots: "ב־ן",
          leftGloss: "My Son (YHWH's decree to Israel)",
          rightWord: "בַר",
          rightTranslit: "bar (v. 12 · Aramaic)",
          rightRoots: "ב־ר",
          rightGloss: "the Son (address to Gentile kings)",
          relation: "Hebrew → Aramaic Pivot",
          dir: "rtl",
        },
      ],
      takeaway:
        "Pairing *ʾašrê* in Ps 1:1 with *ʾašrê* in Ps 2:12 frames the entire Psalter: blessed are those who delight in Torah and shelter in the Son.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or term from Psalm 2:7–12 with its exact meaning.",
      pairs: [
        { left: "MT nāšəqû-ḇar (v. 12)", right: "Aramaic-inflected 'Kiss the Son' in vassal homage" },
        { left: "LXX draxasthe paideias", right: "Greek rendering: 'Take hold of discipline'" },
        { left: "bēn (v. 7)", right: "Standard Hebrew 'Son' inside Yahweh's royal decree" },
        { left: "ʾašrê inclusio (1:1 & 2:12)", right: "Frames Torah delight + refuge in the Son as one gate" },
      ],
      explanation:
        "Seeing Hebrew *bēn* pivot into Aramaic *bar*—alongside LXX's interpretive rendering—shows how Psalm 2 calls every nation on earth to submit gladly to the Messianic King.",
    },
  },

  "sch-w7-psa-8-enosh": {
    focalVerse: { bookCode: "PSA", chapter: 8, verse: 4 },
    discoveryHook:
      "Standing under blazing desert stars, David picks the two humblest words in Hebrew to describe humanity: *ʾĕnôš* ('frail mortal') and *ben-ʾāḏām* ('child of red dust'). It feels absurd that the Creator of galaxies stoops to notice specks of dirt—until verse 5 slips God's very own royal robe of glory and splendor straight onto human shoulders.",
    grammarPoints: [
      {
        tag: "Parallel Humility · ʾĕnôš || ben-ʾāḏām",
        detail:
          "*ʾĔnôš* (H582) highlights fragile mortality, while *ben-ʾāḏām* (H1121 + H120) recalls earthy origin from *ʾăḏāmāh* ('ground/soil,' Gen 2:7).",
      },
      {
        tag: "Visiting Care · zāḵar || pāqaḏ",
        detail:
          "*Zāḵar* (H2142, 'remember/be mindful') pairs with *pāqaḏ* (H6485, 'visit with active attention')—hands-on royal care, never passing thought.",
      },
      {
        tag: "Royal Inclusio · vv. 1 & 9",
        detail:
          "Identical framing verses bookend the wonder of crowned humanity inside praise of Yahweh's majestic Name (*šēm*, H8034).",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Cosmic Frame Around Crowned Dust (Psalm 8)",
      lines: [
        { tier: "A", indent: 0, ref: "Psa 8:1", text: "O LORD, our Lord, how majestic is your **Name** in all the earth!" },
        { tier: "B", indent: 1, ref: "Psa 8:2–3", text: "Infants' praise silences foes; moon & stars of your fingers" },
        { tier: "C", indent: 2, ref: "Psa 8:4–5", text: "What is **frail mortal dust** (*ʾĕnôš*)? **Crowned with glory!**", isPivot: true },
        { tier: "B′", indent: 1, ref: "Psa 8:6–8", text: "Ruler over sheep, oxen, birds, and paths of the seas" },
        { tier: "A′", indent: 0, ref: "Psa 8:9", text: "O LORD, our Lord, how majestic is your **Name** in all the earth!" },
      ],
      takeaway:
        "Hebrews 2:6–9 reads this exact dust-to-glory center straight onto Jesus: humanity's lost crown restored in the Son of Man.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew term from Psalm 8:4–5 with its nuance.",
      pairs: [
        { left: "ʾĕnôš (H582)", right: "Fragile, mortal human being beneath vast stars" },
        { left: "ben-ʾāḏām (H1121/H120)", right: "Earthy 'son of red dust/adamah'" },
        { left: "pāqaḏ (H6485)", right: "Active visiting care and oversight" },
        { left: "kāḇôḏ wə-hāḏār", right: "God's own royal glory and splendor clothing mortals" },
      ],
      explanation:
        "Psalm 8 refuses to flatter humanity as gods or shrink us to cosmic accidents—we are fragile dust deliberately crowned by a breathtaking King.",
    },
  },

  "sch-psa-8-elohim": {
    focalVerse: { bookCode: "PSA", chapter: 8, verse: 5 },
    discoveryHook:
      "Here is a textbook glimpse of why scholars read the Hebrew Bible beside the Greek Septuagint and the New Testament. Psalm 8:5 says God made humanity a little lower than *ʾĕlōhîm*—a word meaning 'God' or 'heavenly beings.' Centuries before Christ, the Greek Septuagint cautiously translated it 'angels,' and Hebrews 2:7 quotes that Greek reading directly to trace Jesus' humble descent and glory.",
    grammarPoints: [
      {
        tag: "Comparative Preposition · mē-ʾĕlōhîm",
        detail:
          "*Mē-* attached to *ʾĕlōhîm* (H430) reads 'lower than God' or 'divine/heavenly court beings,' echoing Gen 1:26–27's lofty image-bearer status.",
      },
      {
        tag: "Coronation Verb · təʿaṭṭərēhû",
        detail:
          "The Piel verb *ʿāṭar* (H5849, 'crown/encircle') wraps mortals in *kāḇôḏ wə-hāḏār* (H3519 + H1926, 'glory and honor')—royal vocabulary used of Yahweh himself in Ps 21:5.",
      },
    ],
    witnessCard: {
      verseRef: "Psa 8:5 ↔ Heb 2:7",
      cruxTitle: "Lower Than 'God' (MT) or 'Angels' (LXX / Heb 2:7)?",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "וַתְּחַסְּרֵהוּ מְּעַט מֵאֱלֹהִים",
          dir: "rtl",
          translation: "you made him a little lower than God / divine beings",
          note: "*ʾĔlōhîm* is normally 'God,' though it can refer to heavenly council beings (cf. Ps 82:1; 97:7).",
        },
        {
          witness: "Septuagint (LXX · Ps 8:6)",
          reading: "ἠλάττωσας αὐτὸν βραχύ τι παρʼ ἀγγέλους",
          dir: "ltr",
          translation: "you made him a little lower than angels",
          note: "Greek translators softened the startling phrasing by reading *ʾĕlōhîm* as heavenly messengers (*angeloi*).",
        },
        {
          witness: "Hebrews 2:7 (NT)",
          reading: "βραχύ τι παρʼ ἀγγέλους",
          dir: "ltr",
          translation: "for a little while lower than the angels",
          note: "Quoting LXX, Hebrews exploits Greek *brachy ti* ('a little [while]') to highlight Jesus' temporary Incarnation before coronation.",
        },
      ],
      verdict:
        "Both witnesses agree on humanity's astonishing rank beneath heaven and above creation; the LXX reading gave Hebrews the exact vocabulary to celebrate the incarnate and exalted Christ.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Psalm 8:5 that literally means 'God' or 'heavenly beings'—rendered 'angels' by both the Septuagint and Hebrews 2:7.",
      targetStrongs: "H430",
      explanation:
        "Yes! *ʾĔlōhîm* (H430) sits right behind English 'angels' in BSB. Comparing MT and LXX shows exactly how Heb 2:7 drew from the Greek Old Testament.",
    },
  },

  "sch-psa-16-chasid": {
    focalVerse: { bookCode: "PSA", chapter: 16, verse: 10 },
    discoveryHook:
      "Psalm 16:10 holds one of the most famous spelling treasures in the Masoretic tradition. The written consonants look plural—'your faithful ones'—yet the traditional spoken reading, dozens of Hebrew manuscripts, the Septuagint, and Peter's Pentecost sermon all preserve the singular 'your Holy One.' Right beside it, *šaḥaṯ* ('the Pit') connects to a root meaning 'decay,' fueling Acts 2:27's resurrection argument.",
    grammarPoints: [
      {
        tag: "Ketiv / Qere · ḥăsîḏeḵā",
        detail:
          "The extra consonant *yōḏ* in the printed text (*Ketiv*) looks plural, while the vowel pointing (*Qere*) removes it to read singular *ḥăsîḏəḵā* (H2623, 'your faithful/holy one'), matching 'my soul' in line A.",
      },
      {
        tag: "Dual Root Echo · šaḥaṯ",
        detail:
          "Most lexicographers link *šaḥaṯ* (H7845, 'pit/grave') to *šûaḥ* ('sink down'), while ancient readers also connected it to *šāḥaṯ* ('ruin/decay')—explaining LXX *diaphthora* ('corruption').",
      },
    ],
    witnessCard: {
      verseRef: "Psa 16:10 ↔ Acts 2:27",
      cruxTitle: "Plural vs. Singular 'Holy One' & 'Pit' vs. 'Decay'",
      columns: [
        {
          witness: "MT Ketiv (Written)",
          reading: "חֲסִידֶיךָ ... שָׁחַת",
          dir: "rtl",
          translation: "your faithful ones ... the Pit",
          note: "Printed consonantal *yōḏ* appears plural, though many medieval MSS and early editions write the singular without *yōḏ*.",
        },
        {
          witness: "MT Qere / Majority MSS",
          reading: "חֲסִידְךָ ... שָׁחַת",
          dir: "rtl",
          translation: "your Faithful/Holy One ... the Pit",
          note: "Singular reading matches the Masoretic vowels, parallels 'my soul' (*nap̄šî*), and preserves David's focus on God's anointed.",
        },
        {
          witness: "LXX & Acts 2:27",
          reading: "τὸν ὅσιόν σου ἰδεῖν διαφθοράν",
          dir: "ltr",
          translation: "your Holy One to see decay",
          note: "Greek *hosion* (singular) + *diaphthoran* ('corruption/decay') powers Peter's proof at Pentecost that David foresaw Messiah's empty tomb.",
        },
      ],
      verdict:
        "The singular reading *ḥăsîḏəḵā* enjoys overwhelming manuscript, poetic, and ancient-version support—and linking *šaḥaṯ* to 'decay' gave Acts 2:27 its unstoppable resurrection logic.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each textual witness or Hebrew term in Psalm 16:10 with its exact reading.",
      pairs: [
        { left: "MT Ketiv (חֲסִידֶיךָ)", right: "Written consonants looking plural ('faithful ones')" },
        { left: "MT Qere / MSS (חֲסִידְךָ)", right: "Spoken singular matching 'my soul' ('Holy One')" },
        { left: "šaḥaṯ (H7845)", right: "Hebrew noun meaning 'the Pit' (linked to ruin/decay)" },
        { left: "LXX diaphthoran (Acts 2:27)", right: "Greek 'decay/corruption' proving resurrection" },
      ],
      explanation:
        "Understanding *Ketiv/Qere* and how *šaḥaṯ* connects to LXX *diaphthora* turns Psalm 16:10 into a masterclass in honest Old-to-New Testament exegesis.",
    },
  },

  "sch-psa-19-raqia": {
    focalVerse: { bookCode: "PSA", chapter: 19, verse: 7 },
    discoveryHook:
      "After six verses marveling at speechless skies, Psalm 19:7 snaps into clockwork poetry celebrating God's spoken Word. Six consecutive lines march in identical rhythm: Scripture title, sparkling adjective, and life-giving effect. Even its lead adjective *tāmîm* ('perfect') is the Torah word for an unblemished Passover lamb—whole, complete, and unmaimed.",
    grammarPoints: [
      {
        tag: "Three-Part Formula (vv. 7–9)",
        detail:
          "Each half-verse repeats **[Title of YHWH's Word] + [Moral Quality] + [Restorative Effect]**, paced in balanced *3 + 2* (*qînāh*-like) Hebrew stress beats.",
      },
      {
        tag: "Sacrificial Adjective · tāmîm",
        detail:
          "*Tāmîm* (H8549) describes flawless wholeness—never merely absence of typos, but total integrity capable of restoring an exhausted life.",
      },
      {
        tag: "Hiphil Participle · məšîḇaṯ nāp̄eš",
        detail:
          "From *šûḇ* (H7725, 'return/turn back') + *nepeš* (H5315, 'soul/breath'), literally 'bringing the whole life back home / refreshing exhausted breath.'",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Sixfold Torah Symphony (Psalm 19:7–9 · 3+2 Beat)",
      rows: [
        { badge: "v. 7a", script: "תּוֹרַת", dir: "rtl", text: "**Law** (*tôrāh*) · *tāmîm* (perfect) → revives soul", barWeight: 95 },
        { badge: "v. 7b", script: "עֵדוּת", dir: "rtl", text: "**Testimony** (*ʿēḏûṯ*) · trustworthy → makes simple wise", barWeight: 90 },
        { badge: "v. 8a", script: "פִּקּוּדֵי", dir: "rtl", text: "**Precepts** (*piqqûḏîm*) · right → gladdens heart", barWeight: 85 },
        { badge: "v. 8b", script: "מִצְוַת", dir: "rtl", text: "**Command** (*miṣwāh*) · radiant → enlightens eyes", barWeight: 85 },
        { badge: "v. 9a", script: "יִרְאַת", dir: "rtl", text: "**Fear** (*yirʾāh*) · pure → endures forever", barWeight: 90 },
        { badge: "v. 9b", script: "מִשְׁפְּטֵי", dir: "rtl", text: "**Judgments** (*mišpāṭîm*) · true → wholly righteous", barWeight: 95 },
      ],
      takeaway:
        "Even 'the fear of the Lord' (*yirʾāh*) sits inside the Scripture titles—awe flows straight from encountering God's Word.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew adjective in Psalm 19:7 meaning 'perfect/unblemished'—the exact quality required of a spotless Passover lamb.",
      targetStrongs: "H8549",
      explanation:
        "Yes! *Tāmîm* (H8549) means whole, spotless, and utterly sound—showing why Yahweh's instruction revives tired souls instead of crushing them.",
    },
  },

  "sch-w7-psa-19-tamim": {
    focalVerse: { bookCode: "PSA", chapter: 19, verse: 14 },
    discoveryHook:
      "After calling God's decrees sweeter than raw Judean honeycomb dripping straight from the comb, David finishes Psalm 19 with a personal surrender. He does not treat Scripture as a dry rulebook to master, but as a window straight to 'my Rock and my Redeemer.' Bible study that never bends into prayer stops one verse short.",
    grammarPoints: [
      {
        tag: "Twin Titles · ṣûrî wə-ḡōʾălî",
        detail:
          "Pairing *ṣûr* (H6697, 'my Rock/unshakeable refuge') with participle *gōʾēl* (H1350, 'my Kinsman-Redeemer') anchors obedience in loving rescue.",
      },
      {
        tag: "Noun Form · heḡyôn (v. 14)",
        detail:
          "*Hiḡyôn* (H1902, from *hāgāh*, 'murmur/meditate') ties the psalm's closing prayer right back to Psalm 1:2—asking that quiet inner musings please God.",
      },
      {
        tag: "Reward Nuance · ʿēqeḇ rāḇ (v. 11)",
        detail:
          "*Bə-šomrām ʿēqeḇ rāḇ* means 'in keeping them there is great reward'—built-in flourishing, never transactional wage-earning.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "From Flawless Word to Personal Redeemer (Ps 19:7–14)",
      rows: [
        { badge: "vv. 7–9", text: "Six balanced Torah portraits (revives · wise · joy · light · pure · true)", barWeight: 90 },
        { badge: "v. 10", script: "נֹפֶת צוּפִים", dir: "rtl", text: "More precious than fine gold; sweeter than raw honeycomb", barWeight: 80 },
        { badge: "v. 11", script: "עֵקֶב רָב", dir: "rtl", text: "Built-in *great reward* inside keeping them", barWeight: 70 },
        { badge: "v. 14", script: "צוּרִי וְגֹאֲלִי", dir: "rtl", text: "Climax: **my Rock and my Redeemer**", barWeight: 100 },
      ],
      takeaway:
        "Every syllable of Psalm 19 funnels downward into one intimate altar: pleasing the heart of our Rock and Redeemer.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Torah synonym from Psalm 19:7–8 with its stated life-giving effect.",
      pairs: [
        { left: "tôrāh (Law · v. 7a)", right: "Revives and restores the exhausted soul" },
        { left: "ʿēḏûṯ (Testimony · v. 7b)", right: "Makes the naive and simple genuinely wise" },
        { left: "piqqûḏîm (Precepts · v. 8a)", right: "Brings lasting gladness to the heart" },
        { left: "miṣwāh (Command · v. 8b)", right: "Radiantly enlightens clouded eyes" },
      ],
      explanation:
        "God's Word does not merely inform the intellect—it restores the soul, trains wisdom, fills the heart with joy, and clarifies sight.",
    },
  },

  "sch-w7-psa-22-kaari": {
    focalVerse: { bookCode: "PSA", chapter: 22, verse: 16 },
    discoveryHook:
      "Psalm 22:16 demands fearless textual honesty. Late medieval Masoretic manuscripts print *kāʾărî*, 'like a lion,' leaving an awkward broken phrase—'like a lion my hands and feet.' Yet the pre-Christian Greek Septuagint, Syriac, Vulgate, and the first-century Nahal Hever Hebrew scroll preserve *kāʾărû*, 'they pierced'—differing by only one tiny final letter stroke.",
    grammarPoints: [
      {
        tag: "Paleographic Crux · י (yōḏ) vs. ו (wāw)",
        detail:
          "In late square Hebrew script, short *yōḏ* (`י`, forming *kāʾărî*, 'like a lion') and slightly longer *wāw* (`ו`, forming *kāʾărû*, 'they pierced/gouged') sit barely two millimeters apart—one of the easiest copyist slips in history.",
      },
      {
        tag: "Interlinear Alignment Note",
        detail:
          "BSB's English renders 'they have pierced' following 5/6ḤevPs and LXX, while the automated interlinear tags that word slot with H738 (*ʾărî*, 'lion') reflecting the underlying MT consonantal position.",
      },
      {
        tag: "Liturgical Opening · v. 1",
        detail:
          "When Jesus cried 'My God, my God, why have you forsaken me?' on the cross, Jewish listeners knew opening a psalm summons the whole song—including its triumphant ending in vv. 22–31.",
      },
    ],
    witnessCard: {
      verseRef: "Psa 22:16 (MT v. 17)",
      cruxTitle: "One Millimeter of Ink: 'Like a Lion' vs. 'They Pierced'",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "כָּאֲרִי יָדַי וְרַגְלָי",
          dir: "rtl",
          translation: "like a lion my hands and my feet",
          note: "Lacks an explicit finite verb, leaving commentators to supply an implied 'they maul/pin down'—a notoriously difficult Hebrew sentence.",
        },
        {
          witness: "Nahal Hever Scroll (5/6ḤevPs · ~1st c. AD)",
          reading: "כארו ידי ורגלי",
          dir: "rtl",
          translation: "they pierced / dug my hands and my feet",
          note: "Found near the Dead Sea, this Hebrew scroll clearly writes a long final *wāw* (`ו`), proving the verb reading circulated in Hebrew during Jesus' own era.",
        },
        {
          witness: "Septuagint (LXX · ~200 BC)",
          reading: "ὤρυξαν χεῖράς μου καὶ πόδας",
          dir: "ltr",
          translation: "they pierced / dug my hands and feet",
          note: "Rendered roughly two centuries before Calvary alongside Syriac Peshitta and Jerome's *foderunt* ('they dug/pierced').",
        },
      ],
      verdict:
        "Independent pre-Christian Greek (LXX) and early Jewish Hebrew (5/6ḤevPs) witnesses powerfully corroborate the verb 'they pierced/gouged'—making sense of the syntax without forcing an awkward lion metaphor.",
    },
    diagram: {
      kind: "wordplay",
      title: "The 2-Millimeter Stroke That Changes the Sentence",
      pairs: [
        {
          leftWord: "כָּאֲרִי",
          leftTranslit: "kāʾărî (MT · final י)",
          leftRoots: "א־ר־י",
          leftGloss: "like a lion (verbless crux)",
          rightWord: "כָּארוּ",
          rightTranslit: "kāʾărû (5/6ḤevPs · final ו)",
          rightRoots: "כ־ו־ר / כ־ר־ה",
          rightGloss: "they pierced / dug (verb + object)",
          relation: "yōḏ (י) ↔ wāw (ו)",
          dir: "rtl",
        },
      ],
      takeaway:
        "Honest scholarship lays MT, 5/6ḤevPs, and LXX side by side without hiding a single letter.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the famous disputed slot in Psalm 22:16—translated 'they have pierced' in BSB, yet linked in the interlinear to MT's *kāʾărî* ('like a lion').",
      targetStrongs: "H738",
      explanation:
        "Sharp eye! The interlinear attaches H738 (*ʾărî/ʾaryēh*, 'lion') to the slot of MT *kāʾărî*, while BSB's English translates 'they have pierced' in harmony with Nahal Hever `5/6ḤevPs` (*kāʾărû*) and LXX (*ōryxan*).",
    },
  },

  "sch-psa-22-kaari": {
    focalVerse: { bookCode: "PSA", chapter: 22, verse: 16 },
    discoveryHook:
      "Textual criticism shines brightest when ancient manuscripts talk to each other. In Psalm 22:16, medieval Masoretic Hebrew reads *kāʾărî* ('like a lion'), leaving 'my hands and feet' dangling without a verb. Yet the Greek Septuagint, Syriac, Vulgate, and the Nahal Hever Hebrew scroll (`5/6ḤevPs`) preserve the clean action verb 'they pierced'—separated in ink by nothing more than lengthening a tiny *yōḏ* into a *wāw*.",
    grammarPoints: [
      {
        tag: "Rare Verb Form · kāʾărû",
        detail:
          "Scholars debate whether `כארו` represents an unusual *ʾālep̄*-inserted spelling of *kārû* ('they dug/bored,' cf. H3738 *kārāh*) or a rare cognate verb *kʾr* ('bind/pierce')—either way it supplies a clear plural verb matching 'dogs' and 'band of evil men.'",
      },
      {
        tag: "Double Garment Fulfillment (v. 18)",
        detail:
          "Two lines distinguish dividing *garments* (*bəḡāḏîm*, H899) from casting lots for one seamless *robe/clothing* (*ləḇûš*, H3830)—mirrored precisely in John 19:23–24.",
      },
    ],
    witnessCard: {
      verseRef: "Psa 22:16 (MT v. 17)",
      cruxTitle: "Comparing Every Major Witness of Psalm 22:16",
      columns: [
        {
          witness: "Masoretic Hebrew (MT)",
          reading: "כָּאֲרִי יָדַי וְרַגְלָי",
          dir: "rtl",
          translation: "like a lion my hands and feet",
          note: "Preserved in Leningrad Codex (1008 AD) with a short final *yōḏ* (`י`); a minority of medieval MSS read *kārû*.",
        },
        {
          witness: "Nahal Hever (5/6ḤevPs)",
          reading: "כארו ידי ורגלי",
          dir: "rtl",
          translation: "they pierced / dug my hands and feet",
          note: "First-century AD Judean Desert Hebrew manuscript displaying an unmistakable elongated final *wāw* (`ו`).",
        },
        {
          witness: "Septuagint (LXX) & Versions",
          reading: "ὤρυξαν χεῖράς μου καὶ πόδας",
          dir: "ltr",
          translation: "they dug / pierced my hands and feet",
          note: "Supported independently by Greek LXX (~200 BC), Syriac Peshitta, and Vulgate (*foderunt*).",
        },
      ],
      verdict:
        "Because LXX (~200 BC) predates Christianity and 5/6ḤevPs is a Jewish Hebrew scroll from Jesus' own century, the piercing reading cannot be dismissed as late Christian tampering.",
    },
    diagram: {
      kind: "wordplay",
      title: "Consonant Comparison: כָּאֲרִי vs. כָּארוּ",
      pairs: [
        {
          leftWord: "כָּאֲרִי",
          leftTranslit: "kāʾărî",
          leftRoots: "כ־א־ר־י",
          leftGloss: "like a lion (short final י)",
          rightWord: "כָּארוּ",
          rightTranslit: "kāʾărû",
          rightRoots: "כ־א־ר־ו",
          rightGloss: "they pierced/dug (long final ו)",
          relation: "Single-Letter Shift",
          dir: "rtl",
        },
      ],
      takeaway:
        "Notice how identical the first three consonants (`כ־א־ר`) are—the entire debate hangs on whether the fourth letter is `י` or `ו`.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each ancient witness for Psalm 22:16 with its exact reading and significance.",
      pairs: [
        { left: "MT (כָּאֲרִי)", right: "Short final yōḏ: 'like a lion my hands and feet'" },
        { left: "5/6ḤevPs (כארו)", right: "1st-c. AD Nahal Hever Hebrew scroll with long final wāw" },
        { left: "LXX (ὤρυξαν)", right: "Pre-Christian Greek verb: 'they pierced / dug'" },
        { left: "Peshitta & Vulgate (foderunt)", right: "Ancient versions confirming the piercing verb" },
      ],
      explanation:
        "Great detective work! Comparing MT (*kāʾărî*), Nahal Hever `5/6ḤevPs` (*kāʾărû*), and LXX (*ōryxan*) lets students weigh every manuscript firsthand with scholarly integrity.",
    },
  },

  "sch-psalm-23-shepherd": {
    focalVerse: { bookCode: "PSA", chapter: 23, verse: 4 },
    discoveryHook:
      "Right in the deepest canyon of Psalm 23, the grammar flips a switch from theology to intimacy. In verses 1–3 David talks *about* God in third person ('He leads… He restores'), yet the moment shadows close in at verse 4, he speaks directly *to* God: 'For YOU are with me.' Even the song's closing verb *rādap̄* ('follow') actually means goodness and *ḥesed* relentlessly *hunting* us down.",
    grammarPoints: [
      {
        tag: "Pronoun Pivot · He → You",
        detail:
          "Entering the dark valley shifts the psalm from third-person description (*hûʾ*, vv. 1–3) straight into second-person prayer (*ʾattāh ʿimmāḏî*, 'You are with me,' vv. 4–5).",
      },
      {
        tag: "Compound Resonance · ṣalmāweṯ",
        detail:
          "*Ṣalmāweṯ* (H6757) derives historically from *ṣalmûṯ* ('deepest darkness/gloom'), while Hebrew ears naturally hear the vivid double echo *ṣēl + māweṯ* ('shadow of death').",
      },
      {
        tag: "Pursuit Verb · rāḏap̄ (v. 6)",
        detail:
          "*Yirḏəp̄ûnî* (*rāḏap̄*, H7291) never means shy trailing—it is the intense chase verb used for armies pursuing foes, here flipped into goodness and *ḥesed* (H2617) chasing us home.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Pronoun Pivot of Psalm 23",
      lines: [
        { tier: "3RD PERSON", indent: 0, ref: "Psa 23:1–3", text: "**He** makes me lie down · **He** leads · **He** restores" },
        { tier: "VALLEY", indent: 1, ref: "Psa 23:4a", text: "Even walking the valley of *ṣalmāweṯ* (deepest gloom)" },
        { tier: "PIVOT", indent: 2, ref: "Psa 23:4b", text: "For **YOU** (*ʾattāh*) are with me!", isPivot: true },
        { tier: "2ND PERSON", indent: 1, ref: "Psa 23:4c–5", text: "**Your** rod & staff · **You** prepare a table · **You** anoint" },
        { tier: "PURSUIT", indent: 0, ref: "Psa 23:6", text: "Goodness & *ḥesed* **hunt me down** (*rāḏap̄*) all my days" },
      ],
      takeaway:
        "Dark valleys perform quiet grammar magic—turning third-person lectures about God into first-name intimacy with him.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Hebrew noun in Psalm 23:4 combining the sense of 'deepest gloom' with the unforgettable echo of 'shadow of death.'",
      targetStrongs: "H6757",
      explanation:
        "Yes! *Ṣalmāweṯ* (H6757) holds both dense canyon darkness (*ṣalmûṯ*) and the chilling shadow of death—and right beside it, 'You are with me' kills fear.",
    },
  },

  "sch-w6-psa-24-tebel": {
    focalVerse: { bookCode: "PSA", chapter: 24, verse: 10 },
    discoveryHook:
      "Psalm 24 launches with a sweeping cosmic claim—pairing *ʾereṣ* ('earth') with *tēḇēl* ('inhabited world') to hand every acre and resident to Yahweh. It climbs past moral purity echoes of the Third Commandment into a dramatic double gate liturgy. Only one royal title earns entry through those ancient doors at the climax: *YHWH Ṣəḇāʾôṯ*, the Lord of Armies.",
    grammarPoints: [
      {
        tag: "Divine Title · YHWH ṣəḇāʾôṯ",
        detail:
          "*Ṣāḇāʾ* (H6635, 'host/army') appears 280+ times across the Old Testament, crowning God over heavenly star-forces and earthly history alike.",
      },
      {
        tag: "Double Ownership · hā-ʾāreṣ || tēḇēl (v. 1)",
        detail:
          "Pairing *ʾereṣ* (H776, 'earth/soil') with poetic *tēḇēl* (H8398, 'habitable world') leaves zero corner outside God's deed—later quoted by Paul in 1 Cor 10:26.",
      },
      {
        tag: "Commandment Echo · lə-šāwʾ (v. 4)",
        detail:
          "Refusing to lift one's soul *laš-šāwʾ* ('to falsehood/empty idols') directly echoes Exod 20:7's third commandment ban on *šāwʾ*.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Cosmic Procession of the King (Psalm 24)",
      lines: [
        { tier: "CLAIM", indent: 0, ref: "Psa 24:1–2", text: "The earth (*ʾereṣ*) & world (*tēḇēl*) belong to Yahweh" },
        { tier: "ASCENT", indent: 1, ref: "Psa 24:3–6", text: "Who may ascend? Clean hands, pure heart, free of *šāwʾ*" },
        { tier: "GATES I", indent: 2, ref: "Psa 24:7–8", text: "Ancient doors lift up → Mighty in battle!" },
        { tier: "GATES II", indent: 2, ref: "Psa 24:9–10", text: "Ancient doors lift up → **YHWH Ṣəḇāʾôṯ — King of Glory!**", isPivot: true },
      ],
      takeaway:
        "No earthly door is tall enough—ancient lintels must rise to welcome the Commander of heaven's armies.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Psalm 24 with its liturgical or theological role.",
      pairs: [
        { left: "tēḇēl (H8398)", right: "Poetic twin of ʾereṣ meaning the inhabited globe" },
        { left: "šāwʾ (v. 4)", right: "Empty idols/falsehood echoing Commandment #3" },
        { left: "piṯḥê ʿôlām (v. 7)", right: "Ancient everlasting doors ordered to raise their heads" },
        { left: "YHWH ṣəḇāʾôṯ (v. 10)", right: "Climax title: the LORD of Armies, King of Glory" },
      ],
      explanation:
        "From ownership of every continent to the gatekeepers' refrain, Psalm 24 answers its own fourfold 'Who?' with unstoppable glory: *YHWH Ṣəḇāʾôṯ*.",
    },
  },
};
