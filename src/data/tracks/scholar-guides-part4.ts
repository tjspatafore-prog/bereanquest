import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_4: Record<string, ScholarStudyGuide> = {
  "sch-w7-psa-27-achat": {
    focalVerse: { bookCode: "PSA", chapter: 27, verse: 4 },
    discoveryHook:
      "Surrounded by enemies, David narrows every request down to one feminine singular pronoun: *ʾaḥaṯ*, one single thing. He does not ask for larger armies but to linger gazing at the LORD's *nōʿam* beauty and to *bāqar* in His temple. That rare verb evokes peering intently at something until it breaks clear like dawn light.",
    grammarPoints: [
      {
        tag: "Feminine Singular · ʾAḥaṯ",
        detail:
          "Hebrew **`אַחַת` (*ʾaḥaṯ*, H259)** stands emphatically at the head of Ps 27:4 before the verb *šāʾaltî* ('I have asked'), spotlighting David's singular devotion.",
      },
      {
        tag: "Piel Infinitive · Lǝḇaqqēr",
        detail:
          "**`לְבַקֵּר` (*lǝḇaqqēr*, H1239)** occurs only 7× in the Hebrew Bible and carries the sense of examining with awe or lingering in inquiry, sharing consonants with *bōqer* ('morning').",
      },
      {
        tag: "Rare Noun · Nōʿam",
        detail:
          "**`נֹעַם` (*nōʿam*, H5278)** denotes delightfulness, graciousness, or captivating beauty—not grim duty, showing David genuinely enjoys beholding God.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "nʿm", meaning: "pleasant, lovely, gracious" },
      { language: "Akkadian", term: "baqāru", meaning: "to investigate, claim, inspect closely" },
      { language: "Arabic", term: "naʿīma", meaning: "favor, delight, bliss" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 27:4 ribbon, tap the rare Hebrew verb meaning to inquire intently or linger gazing in awe in the LORD's temple.",
      targetStrongs: "H1239",
      explanation:
        "Spot on! **`בָּקַר` (*bāqar*, H1239)** appears only 7× in the OT and shares its three root letters with *bōqer* ('dawn/morning'), painting worship as eager, wide-eyed attention.",
    },
  },

  "sch-w7-psa-32-three-forgiveness": {
    focalVerse: { bookCode: "PSA", chapter: 32, verse: 2 },
    discoveryHook:
      "Psalm 32:1–2 compresses the Bible's richest forgiveness vocabulary into two verses by pairing three nouns for human failure with three rescue verbs. Rebellion is lifted off, straying is covered over, and twisted guilt is not entered into God's ledger. Paul later quotes that third accounting verb in Romans 4:7–8 to define justification by faith.",
    grammarPoints: [
      {
        tag: "Legal Ledger · Lōʾ Yaḥšōḇ",
        detail:
          "**`לֹא יַחְשֹׁב` (*lōʾ yaḥšōḇ*, H2803)** is a Qal imperfect accounting term meaning 'does not reckon or charge to the account'—rendered in LXX Greek as *ou mē logisētai*.",
      },
      {
        tag: "Beatitude Plural · ʾAšrê",
        detail:
          "**`אַשְׁרֵי` (*ʾašrê*, H835)** is a construct plural exclamation ('O the happinesses of…'), celebrating deep joy rooted in pardon rather than moral perfection.",
      },
      {
        tag: "Pual Covering · Kǝsûy",
        detail:
          "Verse 1 pairs *nǝśûy-pešaʿ* ('rebellion lifted off', **H5375**) with *kǝsûy ḥăṭāʾāh* ('sin covered', **H3680**), contrasting God's gracious covering with David's guilty concealment in v. 5.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ḥšb", meaning: "to calculate, reckon, consider" },
      { language: "Akkadian", term: "našû", meaning: "to lift, bear away, forgive debt" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Three Sin Nouns Answered by Three Grace Verbs (Ps 32:1–2)",
      pairs: [
        {
          leftWord: "פֶּשַׁע",
          leftTranslit: "pešaʿ",
          leftRoots: "H6588",
          leftGloss: "deliberate rebellion / breach",
          rightWord: "נָשָׂא",
          rightTranslit: "nāśāʾ",
          rightRoots: "H5375",
          rightGloss: "lifted & carried far away",
          relation: "Rebellion → Lifted",
        },
        {
          leftWord: "חֲטָאָה",
          leftTranslit: "ḥăṭāʾāh",
          leftRoots: "H2401",
          leftGloss: "missing the mark / straying",
          rightWord: "כָּסָה",
          rightTranslit: "kāsāh",
          rightRoots: "H3680",
          rightGloss: "completely covered over",
          relation: "Failure → Covered",
        },
        {
          leftWord: "עָוֹן",
          leftTranslit: "ʿāwōn",
          leftRoots: "H5771",
          leftGloss: "twisted, crooked guilt",
          rightWord: "לֹא יַחְשֹׁב",
          rightTranslit: "lōʾ yaḥšōḇ",
          rightRoots: "H2803",
          rightGloss: "not charged to account",
          relation: "Guilt → Uncounted",
        },
      ],
      takeaway:
        "Verse 5 reverses David's hiding: once he refuses to *cover* (*kāsāh*) his own guilt, God lifts, covers, and refuses to debit every category of sin.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term from Psalm 32:1–2 to its exact lexical nuance.",
      pairs: [
        { left: "פֶּשַׁע (pešaʿ)", right: "Deliberate rebellion or covenant breach" },
        { left: "חֲטָאָה (ḥăṭāʾāh)", right: "Missing the mark or straying off target" },
        { left: "עָוֹן (ʿāwōn)", right: "Twisted, bent guilt that distorts the soul" },
        { left: "חָשַׁב (ḥāšaḇ)", right: "To reckon or charge onto a legal ledger" },
      ],
      explanation:
        "Exact match! Together these three sin nouns cover every angle of human failure—and God's triple pardon removes every single one (Rom 4:7–8).",
    },
  },

  "sch-w7-psa-34-taste": {
    focalVerse: { bookCode: "PSA", chapter: 34, verse: 8 },
    discoveryHook:
      "After escaping Philistine Gath, David writes an alphabetic acrostic anchored on two physical imperatives: taste and see that the LORD is good. Notice the sequence—experience precedes explanation. First Peter 2:3 quotes this exact line to newborn believers learning to savor God's mercy firsthand.",
    grammarPoints: [
      {
        tag: "Twin Imperatives · Ṭaʿămû Ûrʾû",
        detail:
          "**`טַעֲמוּ וּרְאוּ` (*ṭaʿămû ûrʾû*, H2938 + H7200)** places physical tasting before visual perception, inviting personal trust rather than detached debate.",
      },
      {
        tag: "Acrostic Craft · Ṭêṯ Line",
        detail:
          "Psalm 34:8 is the *ṭêṯ* (**`ט`**) verse of David's alphabetical psalm, opening with *ṭaʿămû* and highlighting *ṭôḇ* ('good', **H2896**) as its theological anchor.",
      },
      {
        tag: "Rare Adjective · Dakkeʾê-rûaḥ",
        detail:
          "Later in v. 18, **`דַּכְּאֵי־רוּחַ` (*dakkeʾê-rûaḥ*, H1793)**—literally 'crushed in spirit'—occurs only 3× in the OT, marking those whom the LORD draws closest to save.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ṭʿm", meaning: "taste, sense, flavor, discernment" },
      { language: "Arabic", term: "ṭaʿima", meaning: "to taste, savor food" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 34:8 ribbon, tap the rare sensory imperative that invites readers to test God's goodness directly before seeing.",
      targetStrongs: "H2938",
      explanation:
        "Well spotted! **`טָעַם` (*ṭāʿam*, H2938)** appears only 11× in the Hebrew Bible and literally means 'to taste' or 'sample'—turning theology into lived experience.",
    },
  },

  "sch-w7-psa-42-tehom": {
    focalVerse: { bookCode: "PSA", chapter: 42, verse: 7 },
    discoveryHook:
      "Psalm 42:7 borrows Genesis 1:2's primeval abyss noun *tǝhôm* to describe grief roaring like colliding waterfalls. Yet the psalmist refuses to treat chaos as the final word. Just one verse later, day brings God's commanded *ḥesed* and night brings His comforting song.",
    grammarPoints: [
      {
        tag: "Creation Echo · Tǝhôm ʾEl-Tǝhôm",
        detail:
          "**`תְּהוֹם־אֶל־תְּהוֹם` (*tǝhôm-ʾel-tǝhôm*, H8415)** repeats the cosmic deep of Gen 1:2, portraying waves of sorrow as an unmaking flood calling back and forth.",
      },
      {
        tag: "Rare Verb · Taʿărōg",
        detail:
          "In v. 1, **`תַּעֲרֹג` (*taʿărōg*, H6165)** appears only 3× in the OT (here twice and Joel 1:20), describing a parched animal's desperate gasping cry for water.",
      },
      {
        tag: "24-Hour Grace · Yômām / Ba-llaylāh",
        detail:
          "Verse 8 balances *tǝhôm* with continuous mercy: by day the LORD *commands* His *ḥesed*, and by night His *šîr* ('song') stays right with the sufferer.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "tiāmtu / Tiamat", meaning: "primeval ocean, cosmic sea" },
      { language: "Ugaritic", term: "thm", meaning: "the deep, subterranean waters" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 42:7 ribbon, tap the primeval Genesis 1:2 noun for the roaring deep or abyss.",
      targetStrongs: "H8415",
      explanation:
        "Correct! **`תְּהוֹם` (*tǝhôm*, H8415)** links the psalmist's grief straight back to the watery chaos before creation—echoing the Spirit who hovers over the deep to bring order.",
    },
  },

  "sch-w6-psa-45-elohim": {
    focalVerse: { bookCode: "PSA", chapter: 45, verse: 6 },
    discoveryHook:
      "Psalm 45:6 addresses the Davidic royal bridegroom with one of the boldest vocatives in Hebrew Scripture: Your throne, O God, endures forever. Verse 7 immediately adds that God, your God, has anointed you—placing two divine references side by side inside one sentence. Both the Septuagint and Hebrews 1:8 read this address literally and apply it straight to Jesus.",
    grammarPoints: [
      {
        tag: "Vocative Syntax · Kisʾăḵā ʾĔlōhîm",
        detail:
          "In **`כִּסְאֲךָ אֱלֹהִים` (*kisʾăḵā ʾĕlōhîm*, H3678 + H430)**, standard Hebrew syntax makes *ʾĔlōhîm* a direct vocative ('O God'), because a construct chain cannot split the pronominal suffix on *kisʾăḵā*.",
      },
      {
        tag: "Double Divine Reference · v. 7",
        detail:
          "Verse 7 writes **`אֱלֹהִים אֱלֹהֶיךָ` (*ʾĕlōhîm ʾĕlōheḵā*)**—'God, *your* God, has anointed you'—distinguishing the Anointed King addressed as God from the God who anoints Him.",
      },
      {
        tag: "Eternal Horizon · ʿÔlām Wā-ʿEḏ",
        detail:
          "Pairing *ʿôlām* (**H5769**) with *ʿeḏ* (**H5703**) creates a superlative horizon of unending reign that outgrows every mortal king of Judah.",
      },
    ],
    witnessCard: {
      verseRef: "Ps 45:6",
      cruxTitle: "Addressing the Royal King as 'O God' (Vocative Crux)",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "כִּסְאֲךָ אֱלֹהִים עוֹלָם וָעֶד",
          dir: "rtl",
          translation: "Your throne, O God, is forever and ever.",
          note: "Most natural Hebrew grammar takes *ʾĔlōhîm* as a vocative, though some paraphrase 'Your divine throne.'",
        },
        {
          witness: "Septuagint (LXX, Ps 44:7)",
          reading: "ὁ θρόνος σου ὁ θεός εἰς τὸν αἰῶνα τοῦ αἰῶνος",
          dir: "ltr",
          translation: "Your throne, O God, is forever and ever.",
          note: "Nominative-with-article *ho theos* explicitly serves as a vocative address in Koine Greek.",
        },
        {
          witness: "New Testament (Heb 1:8)",
          reading: "Πρὸς δὲ τὸν υἱόν· ὁ θρόνος σου ὁ θεός…",
          dir: "ltr",
          translation: "But to the Son He says: 'Your throne, O God…'",
          note: "Hebrews cites the LXX verbatim as the Father speaking directly to the divine Son.",
        },
      ],
      verdict:
        "All three ancient witnesses align cleanly: Hebrew syntax, Greek translation, and apostolic exegesis converge on reading *ʾĔlōhîm* as a direct royal vocative fulfilled uniquely in Christ.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each witness or phrase from Psalm 45:6–7 to its exact exegetical significance.",
      pairs: [
        { left: "כִּסְאֲךָ אֱלֹהִים (MT)", right: "Natural Hebrew vocative: 'Your throne, O God'" },
        { left: "ὁ θρόνος σου ὁ θεός (LXX / Heb 1:8)", right: "Greek vocative address spoken directly to the Son" },
        { left: "אֱלֹהִים אֱלֹהֶיךָ (v. 7)", right: "'God, your God'—two divine references in one clause" },
      ],
      explanation:
        "Well reasoned! The poetic hyperbole of a Jerusalem royal wedding psalm finds its literal, unstrained fulfillment when the Father speaks it over the eternal Son in Hebrews 1:8.",
    },
  },

  "sch-psa-46-selah": {
    focalVerse: { bookCode: "PSA", chapter: 46, verse: 10 },
    discoveryHook:
      "Psalm 46 places *selāh* at the close of each of its three stanzas, commanding anxious singers to pause and breathe amid shaking nations. In verse 10, the famous phrase 'Be still' is actually the forceful Hiphil imperative *harpû*: drop your hands, go limp, and let go. It is not a call to quiet meditation, but a command to surrender white-knuckled self-rescue.",
    grammarPoints: [
      {
        tag: "Hiphil Imperative · Harpû",
        detail:
          "**`הַרְפּוּ` (*harpû*, H7503)** is a Hiphil masculine plural imperative of *rāpāh* ('drop, slacken, release')—calling warring nations and anxious believers alike to stop striving.",
      },
      {
        tag: "Liturgical Pause · Selāh",
        detail:
          "**`סֶלָה` (*selāh*, H5542)** appears 71× in Psalms and 3× in Habakkuk, dividing Ps 46 symmetrically after vv. 3, 7, and 11 as a musical interlude or reflective rest.",
      },
      {
        tag: "Refrain Title · Miśgāḇ",
        detail:
          "**`מִשְׂגָּב` (*miśgāḇ*, H4869)** in vv. 7 and 11 denotes an inaccessible high cliff stronghold, paired with *YHWH Ṣǝḇāʾôṯ* ('LORD of Armies').",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "rpʾ", meaning: "to become slack, weak, let drop" },
      { language: "Akkadian", term: "ramû / rapû", meaning: "to loosen, release one's grip" },
    ],
    diagram: {
      kind: "meter",
      title: "Three Stanzas Sealed by Selāh (Ps 46:1–11)",
      rows: [
        {
          badge: "Stanza 1",
          ref: "Ps 46:1–3",
          script: "סֶלָה",
          dir: "rtl",
          text: "Earthquakes & roaring seas—ends with *Selāh* pause",
          barWeight: 3,
        },
        {
          badge: "Stanza 2",
          ref: "Ps 46:4–7",
          script: "סֶלָה",
          dir: "rtl",
          text: "City of God gladdened + refrain + *Selāh* pause",
          barWeight: 4,
        },
        {
          badge: "Stanza 3",
          ref: "Ps 46:8–11",
          script: "סֶלָה",
          dir: "rtl",
          text: "Broken bows + *Harpû!* + final refrain + *Selāh*",
          barWeight: 4,
        },
      ],
      takeaway:
        "Every chaotic roar in Stanza 1 gives way to unshakeable stillness by Stanza 3, sealed identically with *YHWH Ṣǝḇāʾôṯ* as our high fortress.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew term in Psalm 46 to its vivid original-language picture.",
      pairs: [
        { left: "הַרְפּוּ (harpû)", right: "Drop your hands and release your grip" },
        { left: "סֶלָה (selāh)", right: "Musical pause closing each of the 3 stanzas" },
        { left: "מִשְׂגָּב (miśgāḇ)", right: "High cliff stronghold beyond enemy reach" },
      ],
      explanation:
        "Nailed it! Psalm 46 replaces frantic control with surrendered confidence in the LORD of Hosts.",
    },
  },

  "sch-psalm-51-sin": {
    focalVerse: { bookCode: "PSA", chapter: 51, verse: 10 },
    discoveryHook:
      "Echoing Exodus 34:7, David refuses to soften his confession with polite excuses and stacks all three classic Hebrew words for sin—rebellion, twistedness, and missing the mark. Then in verse 10 he asks not for a moral tune-up but for *bārāʾ*, the exclusive creation verb from Genesis 1:1. Only God can forge a clean heart out of nothing.",
    grammarPoints: [
      {
        tag: "Divine-Only Verb · Bārāʾ",
        detail:
          "**`בְּרָא` (*bǝrāʾ*, H1254)** is a Qal imperative of the exact verb opening Gen 1:1. In the Hebrew Bible, *bārāʾ* takes only God as its subject—never a human craftsman.",
      },
      {
        tag: "Echo of Exod 34:6–7",
        detail:
          "Verses 1–5 unite *ḥesed*, plural *raḥămîm* ('compassions'), *pešaʿ* (**H6588**), *ʿāwōn* (**H5771**), and *ḥaṭṭāʾṯ* (**H2398**), praying God's own Sinai character back to Him.",
      },
      {
        tag: "Niphal Participle · Nāḵôn",
        detail:
          "**`נָכוֹן` (*nāḵôn*, H3559)** asks for a 'steadfast, firmly anchored' spirit—reversing the shaky duplicity that marked David's fall.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "David's Three Confession Terms vs. New-Creation Grace (Ps 51)",
      pairs: [
        {
          leftWord: "פֶּשַׁע",
          leftTranslit: "pešaʿ",
          leftRoots: "H6588",
          leftGloss: "wilful rebellion (vv. 1, 3)",
          rightWord: "מָחָה",
          rightTranslit: "māḥāh",
          rightRoots: "H4229",
          rightGloss: "blot out like erased ink",
          relation: "Debt → Erased",
        },
        {
          leftWord: "עָוֹן",
          leftTranslit: "ʿāwōn",
          leftRoots: "H5771",
          leftGloss: "twisted guilt (vv. 2, 5, 9)",
          rightWord: "כָּבַס",
          rightTranslit: "kāḇas",
          rightRoots: "H3526",
          rightGloss: "scrub clean like fuller's laundry",
          relation: "Stain → Washed",
        },
        {
          leftWord: "חֵטְא / לֵב טָמֵא",
          leftTranslit: "ḥēṭʾ",
          leftRoots: "H2398",
          leftGloss: "missing the mark (vv. 2, 4, 7)",
          rightWord: "בָּרָא",
          rightTranslit: "bārāʾ",
          rightRoots: "H1254",
          rightGloss: "create brand-new heart (v. 10)",
          relation: "Ruin → Recreated",
        },
      ],
      takeaway:
        "David does not beg to patch his old heart—he invokes the Creator of Genesis 1:1 to make something brand new within him.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 51:10 ribbon, tap the verb reserved exclusively for God's creative work throughout the Old Testament.",
      targetStrongs: "H1254",
      explanation:
        "Yes! **`בָּרָא` (*bārāʾ*, H1254)** is Genesis 1:1's creation verb—proving forgiveness is not mere behavior repair, but an inward new creation.",
    },
  },

  "sch-w7-psa-63-chesed": {
    focalVerse: { bookCode: "PSA", chapter: 63, verse: 3 },
    discoveryHook:
      "Sung in the blistering wilderness of Judah with no palace or water nearby, Psalm 63:3 makes a staggering value claim: God's *ḥesed* is better than life itself. In Hebrew, the comparative preposition *mē-* turns life's deepest survival instinct into second place. David closes in verse 8 with two interlocking grips—his soul clinging tightly while God's right hand holds him steady.",
    grammarPoints: [
      {
        tag: "Comparative · Ṭôḇ Ḥasdeḵā Mē-Ḥayyîm",
        detail:
          "**`טוֹב חַסְדְּךָ מֵחַיִּים` (*ṭôḇ ḥasdeḵā mē-ḥayyîm*)** uses the preposition *min* ('from/than') to rank covenant loyalty (**H2617**) literally above biological existence (**H2416**).",
      },
      {
        tag: "Hapax Yearning · Kāmah (v. 1)",
        detail:
          "Verse 1 contains the OT's sole occurrence of **`כָּמַהּ` (*kāmah*, H3642)**—'yearns/faints with longing'—capturing bone-dry desert thirst for God's presence.",
      },
      {
        tag: "Covenant Glue · Dāḇaq (v. 8)",
        detail:
          "Verse 8 pairs **`דָּבְקָה` (*dāḇǝqāh*, H1692)**, the marriage-bonding verb of Gen 2:24, with *tāmaḵ* ('upholds'), picturing mutual unbreakable embrace.",
      },
    ],
    cognates: [
      { language: "Arabic", term: "kamiha", meaning: "to grow faint, blinded, exhausted" },
      { language: "Aramaic", term: "dbq", meaning: "to cleave, adhere tightly" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 63:3 ribbon, tap the Hebrew covenant-love noun that David declares is better than life itself.",
      targetStrongs: "H2617",
      explanation:
        "Spot on! **`חֶסֶד` (*ḥesed*, H2617)** names God's steadfast, unbreakable covenant devotion—so precious that David prizes it above breathing.",
    },
  },

  "sch-w7-psa-67-menorah": {
    focalVerse: { bookCode: "PSA", chapter: 67, verse: 2 },
    discoveryHook:
      "Psalm 67 reshapes Aaron's priestly blessing from Numbers 6:24–25 into a global missionary anthem built like the Temple's seven-branch lampstand. Its seven verses fold inward symmetrically—vv. 1 and 7 mirror blessing, vv. 2 and 6 mirror the earth, and vv. 3 and 5 repeat the peoples' praise word for word. Every branch lifts the central pivot in verse 4: all nations gladly singing for joy under God's just rule.",
    grammarPoints: [
      {
        tag: "Priestly Echo · Yǝḇārǝḵēnû",
        detail:
          "Verse 1 echoes Numbers 6:24–25 (*ʾĔlōhîm yǝḥānnēnû wîḇārǝḵēnû*, **H2603 + H1288**), yet replaces Israel-only pronouns with universal light for all nations (**H1471**).",
      },
      {
        tag: "Menorah Word Count · 7 Verses, 49 Words",
        detail:
          "In the Masoretic Text, the body of Ps 67 spans 7 verses and 49 words (7 × 7), inspiring medieval scribes to copy it literally in the shape of a golden menorah.",
      },
      {
        tag: "Root of Jesus · Yǝšûʿāṯeḵā",
        detail:
          "**`יְשׁוּעָתֶךָ` (*yǝšûʿāṯeḵā*, H3444)** in v. 2 means 'Your salvation'—sharing the exact Hebrew root behind the name *Yēšûaʿ* (Jesus).",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The 7-Verse Menorah Symmetry (Psalm 67)",
      lines: [
        { tier: "A", indent: 0, ref: "v. 1", text: "May God be gracious and **bless us**, shining His face upon us" },
        { tier: "B", indent: 1, ref: "v. 2", text: "That Your ways be known on **earth**, salvation among all **nations**" },
        { tier: "C", indent: 2, ref: "v. 3", text: "Let the **peoples praise** You, O God; let all the peoples praise You" },
        { tier: "X", indent: 3, ref: "v. 4", text: "Let the nations be glad and **sing for joy**—You judge justly & lead the earth!", isPivot: true },
        { tier: "C′", indent: 2, ref: "v. 5", text: "Let the **peoples praise** You, O God; let all the peoples praise You" },
        { tier: "B′", indent: 1, ref: "v. 6", text: "The **earth** has yielded its harvest; God, our God, blesses us" },
        { tier: "A′", indent: 0, ref: "v. 7", text: "God **blesses us**, that all the ends of the earth shall fear Him" },
      ],
      takeaway:
        "Just like the center shaft of the golden menorah holds up all six outer branches, v. 4 anchors the whole psalm: Israel is blessed specifically so the nations rejoice.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each outer branch of Psalm 67's 7-verse menorah to its mirroring twin.",
      pairs: [
        { left: "v. 1 — 'God bless us & shine His face'", right: "v. 7 — 'God blesses us; ends of earth fear Him'" },
        { left: "v. 2 — 'Your ways known on earth'", right: "v. 6 — 'The earth has yielded its harvest'" },
        { left: "v. 3 — 'Let all the peoples praise You'", right: "v. 5 — 'Exact verbatim refrain repeated'" },
        { left: "v. 4 — Center Menorah Shaft", right: "Pivot: Nations rejoice under God's just rule" },
      ],
      explanation:
        "Perfect symmetry! Notice how God's blessing flows straight through Israel to spark global praise across all ends of the earth.",
    },
  },

  "sch-w6-psa-68-ephesians": {
    focalVerse: { bookCode: "PSA", chapter: 68, verse: 18 },
    discoveryHook:
      "Psalm 68:18 creates one of the most famous OT-to-NT puzzles in Scripture: the Hebrew Masoretic Text reads that God *received* gifts among men, while Paul in Ephesians 4:8 says Christ *gave* gifts to men. Paul did not accidentally misquote. The ancient Aramaic Targum of Psalms already read this Sinai ascent scene as Moses receiving gifts in order to distribute them—a classic Jewish triumph idiom applied to Christ's ascension.",
    grammarPoints: [
      {
        tag: "Hebrew Verb · Lāqaḥtā",
        detail:
          "**`לָקַחְתָּ` (*lāqaḥtā*, H3947)** is a Qal perfect 2ms of *lāqaḥ* ('take/receive'). In ancient victory hymns, receiving tribute and distributing spoil were two sides of one triumph.",
      },
      {
        tag: "Targum & Shavuot Bridge",
        detail:
          "Jewish tradition sang Ps 68 at Shavuot (Pentecost), picturing Moses ascending Sinai to *take* the Torah and *give* it to Israel—the exact framework Paul expands for the ascended Christ.",
      },
      {
        tag: "Sinai Chariots & Hapax · v. 17",
        detail:
          "Just before v. 18, Ps 68:17 describes myriads of angelic chariots with the hapax **`שִׁנְאָן` (*šinʾān*, H8136)**, framing the ascension as an enthronement parade.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "yhb (Targum)", meaning: "to give, bestow, distribute" },
      { language: "Greek", term: "didōmi (edōken)", meaning: "to give, grant, distribute gifts" },
    ],
    witnessCard: {
      verseRef: "Ps 68:18",
      cruxTitle: "'Received Gifts' (MT) vs. 'Gave Gifts' (Targum & Eph 4:8)",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "לָקַחְתָּ מַתָּנוֹת בָּאָדָם",
          dir: "rtl",
          translation: "You received gifts among humanity.",
          note: "Standard Hebrew verb *lāqaḥ* ('take/receive'), also mirrored literally by the LXX (*elabes domata*).",
        },
        {
          witness: "Targum Psalms (Aramaic)",
          reading: "יהבתא להון מתנן לבני נשא",
          dir: "rtl",
          translation: "You gave gifts to the sons of men.",
          note: "Interprets the ascent as Moses going up to receive Torah gifts so he could give them to Israel (cf. Peshitta).",
        },
        {
          witness: "Ephesians 4:8 (Paul)",
          reading: "ἔδωκεν δόματα τοῖς ἀνθρώποις",
          dir: "ltr",
          translation: "He gave gifts to humanity.",
          note: "Echoes the Targum/Shavuot interpretive stream: Christ ascends in triumph to pour out Spirit-gifted leaders.",
        },
      ],
      verdict:
        "Rather than a careless misquote, Paul consciously echoes an established Jewish interpretive tradition shared by the Targum: the victorious King receives spoil on high precisely in order to lavish gifts upon His people.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each ancient witness of Psalm 68:18 to its exact wording and interpretive angle.",
      pairs: [
        { left: "MT Hebrew (לָקַחְתָּ)", right: "'You received gifts' — victor collecting tribute" },
        { left: "Aramaic Targum Psalms", right: "'You gave gifts' — Moses distributing Torah" },
        { left: "Eph 4:8 (ἔδωκεν)", right: "'He gave gifts' — Christ pouring out church gifts" },
      ],
      explanation:
        "Brilliant textual detective work! The Targum proves Paul was speaking fluent first-century Jewish exegesis, not misreading his Bible.",
    },
  },

  "sch-w7-psa-72-book2": {
    focalVerse: { bookCode: "PSA", chapter: 72, verse: 1 },
    discoveryHook:
      "Psalm 72 closes Book II of the Psalter with a royal portrait too grand for any mortal Solomon. Its king defends the crushed, extends justice from sea to sea, and receives tribute from distant nations—echoing Abrahamic blessing across the entire globe. Verse 19 seals the book with Numbers 14:21's cosmic doxology: may the whole earth be filled with His glory.",
    grammarPoints: [
      {
        tag: "Justice Pair · Mišpāṭ & Ṣǝḏāqāh",
        detail:
          "**`מִשְׁפָּט` (*mišpāṭ*, H4941)** ('right judgment/justice') and **`צְדָקָה` (*ṣǝḏāqāh*, H6666)** ('covenant righteousness') open v. 1 together as the twin pillars of ideal kingship.",
      },
      {
        tag: "Healing Simile · v. 6",
        detail:
          "Unlike brutal empires, this king descends like rain upon *mown grass* (*ʿal-gēz*), turning royal rule into restorative care.",
      },
      {
        tag: "Book II Seal · Double Amen",
        detail:
          "Verse 19 concludes Book II (Ps 42–72) with **`אָמֵן וְאָמֵן` (*ʾāmēn wǝʾāmēn*, H543)**, echoing the solemn double Amen closing Book I (Ps 41:13).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each royal-psalm term closing Book II in Psalm 72 to its exact role.",
      pairs: [
        { left: "מִשְׁפָּט (mišpāṭ, v. 1)", right: "Restorative justice defending the oppressed" },
        { left: "צְדָקָה (ṣǝḏāqāh, v. 1)", right: "Covenant righteousness grounding the king's rule" },
        { left: "אָמֵן וְאָמֵן (v. 19)", right: "Solemn double-Amen seal closing Book II" },
      ],
      explanation:
        "Right on target! Together *mišpāṭ* and *ṣǝḏāqāh* define the Messiah's global reign—echoed straight into Numbers 14:21's glory doxology.",
    },
  },

  "sch-w6-psa-73-tamid": {
    focalVerse: { bookCode: "PSA", chapter: 73, verse: 26 },
    discoveryHook:
      "After nearly slipping into bitter envy over prospering bullies, Asaph steps into God's sanctuary and discovers a deeper treasure than land or wealth. Verse 26 calls God both the *Rock* of his heart and his eternal *ḥēleq*—the exact priestly inheritance word from Numbers 18:20. While other tribes inherited acreage, the Levite singer realizes God Himself is his permanent deed.",
    grammarPoints: [
      {
        tag: "Priestly Term · Ḥēleq",
        detail:
          "**`חֵלֶק` (*ḥēleq*, H2506)** denotes a tribal land allotment in Joshua, yet Numbers 18:20 assigns YHWH Himself as the Levites' *ḥēleq*—making Asaph's confession deeply covenantal.",
      },
      {
        tag: "Cardiac Rock · Ṣûr-Lǝḇāḇî",
        detail:
          "**`צוּר־לְבָבִי` (*ṣûr-lǝḇāḇî*, H6697 + H3824)** literally reads 'Rock of my heart'—standing unshaken even when both flesh (*šǝʾēr*) and heart fail.",
      },
      {
        tag: "Cultic Permanence · Tāmîḏ (v. 23)",
        detail:
          "Verse 23's **`תָּמִיד` (*tāmîḏ*, H8548)** ('continually') echoes the ever-burning altar fire, portraying uninterrupted fellowship held fast by God's hand.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 73:26 ribbon, tap the priestly inheritance noun ('portion') that declares God Himself is Asaph's permanent allotment.",
      targetStrongs: "H2506",
      explanation:
        "Spot on! **`חֵלֶק` (*ḥēleq*, H2506)** is the land-inheritance term turned pure theology: when everything else collapses, God remains the believer's forever portion.",
    },
  },

  "sch-w6-psa-84-kasap": {
    focalVerse: { bookCode: "PSA", chapter: 84, verse: 6 },
    discoveryHook:
      "Psalm 84 opens with a pilgrim longing so fiercely for God's courts that his soul literally turns pale—using *kāsap*, a verb linked to the color of silver. Then verse 6 weaves a dazzling Hebrew pun as travelers cross the dry Valley of Baca. One slight shift in vowels turns balsam shrubs into weeping and rain pools into overflowing blessings.",
    grammarPoints: [
      {
        tag: "Chromatic Verb · Kāsǝpāh (v. 2)",
        detail:
          "In v. 2, **`כָּסְפָה` (*kāsǝpāh*, H3700)** derives from the same consonantal root as *kesep* ('silver'), literally depicting a face or soul grown pale with eager yearning.",
      },
      {
        tag: "Double Pun · Bāḵāʾ & Bǝrāḵôṯ",
        detail:
          "Verse 6 plays on **`בָּכָא` (*bāḵāʾ*, H1056)**—both arid balsam shrub and *weeping* (*bāḵāh*)—and **`בְּרָכוֹת` (*bǝrāḵôṯ*, H1293)**, spelled identically to both 'pools' and 'blessings.'",
      },
      {
        tag: "Threshold Humility · v. 10",
        detail:
          "The pilgrim prefers merely standing on the temple threshold (*histôpēp*, a rare Hithpoel hapax from *sap*, 'doorstep') over dwelling inside tents of wickedness.",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "kaspu", meaning: "silver, pale sheen, money" },
      { language: "Arabic", term: "bakaʾa", meaning: "to weep, drop balsam sap like tears" },
    ],
    witnessCard: {
      verseRef: "Ps 84:6",
      cruxTitle: "Dry 'Valley of Baca' (MT) vs. 'Valley of Weeping' (LXX)",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "עֵמֶק הַבָּכָא … בְּרָכוֹת",
          dir: "rtl",
          translation: "Valley of Baca [balsam] … covered with pools/blessings.",
          note: "Vocalizes *hab-bāḵāʾ* (hapax H1056), likely denoting a dry valley lined with resin-dripping balsam trees.",
        },
        {
          witness: "Septuagint (LXX, Ps 83:7)",
          reading: "κοιλάδα τοῦ κλαυθμῶνος … εὐλογίας",
          dir: "ltr",
          translation: "Valley of weeping … the lawgiver will give blessings.",
          note: "Reads *bāḵāʾ* from *bāḵāh* ('weep') and *bǝrāḵôṯ* as 'blessings'—and reads *môreh* ('early rain') as 'teacher/lawgiver.'",
        },
      ],
      verdict:
        "Both witnesses reveal the poetic brilliance of the unpointed Hebrew consonants: whether dry shrub or tear-soaked grief, pilgrims heading to Zion turn arid valleys into springs of blessing.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew wordplay gem from Psalm 84 to its double meaning or root image.",
      pairs: [
        { left: "כָּסְפָה (kāsǝpāh, v. 2)", right: "Literally pale with longing (root: silver)" },
        { left: "בָּכָא (bāḵāʾ, v. 6)", right: "Arid balsam shrub / pun on 'weeping'" },
        { left: "בְּרָכוֹת (bǝrāḵôṯ, v. 6)", right: "Unpointed consonants: 'pools' or 'blessings'" },
      ],
      explanation:
        "Superb eye for Hebrew wordplay! One dry pilgrim valley becomes a lush metaphor for sorrow transformed into joy.",
    },
  },

  "sch-w7-psa-89-crisis": {
    focalVerse: { bookCode: "PSA", chapter: 89, verse: 39 },
    discoveryHook:
      "Psalm 89 creates the emotional cliffhanger closing Book III of the Psalter. For thirty-seven verses the poet piles up *ḥesed* and *ʾĕmûnāh* celebrating God's unbreakable oath to David—then verse 38 detonates with 'But You have rejected.' Verse 39 drives the anguish home with the rare verb *nēʾartāh*, declaring God has renounced His own covenant and cast the crown into dust.",
    grammarPoints: [
      {
        tag: "Rare Piel Verb · Nēʾartāh",
        detail:
          "**`נֵאַרְתָּה` (*nēʾartāh*, H5010)** appears only twice in the entire Old Testament (here and Lam 2:7), conveying forceful repudiation or abhorrence.",
      },
      {
        tag: "Emphatic Contrast · Wǝʾattāh",
        detail:
          "Verse 38 opens with the disjunctive pronoun **`וְאַתָּה` (*wǝʾattāh*)**—'Yet YOU Yourself!'—sharply pitting the shattered present against vv. 1–37.",
      },
      {
        tag: "Canonical Hinge · Book III → IV",
        detail:
          "Leaving Ps 89 unanswered sets up Book IV (Ps 90–106), where Moses' eternal refuge and the 'LORD Reigns' psalms answer the fallen earthly throne.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Book III's Promise-to-Crisis Pivot (Psalm 89)",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 1–4", text: "7× *ḥesed* & *ʾĕmûnāh* celebrating the eternal Davidic covenant" },
        { tier: "B", indent: 1, ref: "vv. 19–37", text: "God's sworn oath: David's throne stands like sun & moon forever" },
        { tier: "X", indent: 2, ref: "vv. 38–39", text: "**'But YOU!'** (*wǝʾattāh*)—crown cast down into the dust", isPivot: true },
        { tier: "B′", indent: 1, ref: "vv. 46–49", text: "Raw lament: 'How long? Where is Your former *ḥesed*?' " },
        { tier: "A′", indent: 0, ref: "v. 52", text: "Unbroken doxology: 'Blessed be the LORD forever. Amen and Amen!'" },
      ],
      takeaway:
        "Biblical faith never hides dissonance: even when the Davidic crown lies in the dust, Ps 89 clings to God's promise and ends in praise.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 89:39 ribbon, tap the ultra-rare Hebrew verb (used only twice in the OT) meaning 'You have renounced / repudiated.'",
      targetStrongs: "H5010",
      explanation:
        "Sharp eye! **`נָאַר` (*nāʾar*, H5010)** occurs only here and in Lamentations 2:7—both mourning the terrifying day Jerusalem's sanctuary and crown fell.",
    },
  },

  "sch-w7-psa-91-sether": {
    focalVerse: { bookCode: "PSA", chapter: 91, verse: 1 },
    discoveryHook:
      "Psalm 91's first two verses wrap the worshiper in four stacked covenant names: Most High, Almighty, LORD, and My God. Rather than offering sterile magic formulas, the poem balances fierce battle imagery with tender feathered wings. Then at verse 14 God Himself breaks into first-person speech to seal seven personal 'I will' promises.",
    grammarPoints: [
      {
        tag: "Fourfold Name Rampart · vv. 1–2",
        detail:
          "**`עֶלְיוֹן` (*ʿElyôn*, H5945)** ('Most High') and **`שַׁדַּי` (*Šadday*, H7706)** ('Almighty') in v. 1 join *YHWH* and *ʾĔlōhay* ('my God') in v. 2—moving from cosmic majesty to intimate trust.",
      },
      {
        tag: "Secret Place · Sēṯer & Ṣēl",
        detail:
          "**`סֵתֶר` (*sēṯer*, H5643)** ('hiding place/shelter') pairs with **`צֵל` (*ṣēl*, H6738)** ('shade/shadow')—picturing cool desert relief right beside the King's throne.",
      },
      {
        tag: "First-Person Pivot · Ḥāšaq (v. 14)",
        detail:
          "At v. 14 the narrator yields the microphone to God, who answers the believer's *ḥāšaq* ('clinging love', the exact verb of Deut 7:7) with seven emphatic rescue verbs.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "From Human Confession to God's Own Voice (Psalm 91)",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 1–2", text: "Human shelter inside 4 stacked divine names (*ʿElyôn, Šadday, YHWH, ʾĔlōhay*)" },
        { tier: "B", indent: 1, ref: "vv. 3–8", text: "Protection from night terror, arrow, and noon pestilence under wings" },
        { tier: "X", indent: 2, ref: "v. 9", text: "Hinge confession: 'You made **the LORD** your dwelling!'", isPivot: true },
        { tier: "B′", indent: 1, ref: "vv. 10–13", text: "Angelic guard over every path—even lion and cobra underfoot" },
        { tier: "A′", indent: 0, ref: "vv. 14–16", text: "God speaks directly: 7 personal *'I will'* promises sealed in long life" },
      ],
      takeaway:
        "Psalm 91 starts with someone choosing shelter (vv. 1–2) and ends with God personally vouching for that person's future (vv. 14–16).",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew title or refuge noun from Psalm 91:1 to its exact meaning.",
      pairs: [
        { left: "עֶלְיוֹן (ʿElyôn)", right: "Most High — sovereign over all cosmic powers" },
        { left: "שַׁדַּי (Šadday)", right: "Almighty — patriarchal name of fierce protection" },
        { left: "סֵתֶר (sēṯer)", right: "Secret shelter or concealed hiding place" },
        { left: "צֵל (ṣēl)", right: "Protective shade from scorching peril" },
      ],
      explanation:
        "Well matched! Those four words in one single verse build an unshakeable fortress of safety around the believer.",
    },
  },

  "sch-w7-psa-103-racham": {
    focalVerse: { bookCode: "PSA", chapter: 103, verse: 13 },
    discoveryHook:
      "Psalm 103 fuses two dimensions of parental love inside a single Hebrew verb. Verse 13 compares the LORD to a father, yet the verb *riḥēm* comes directly from *reḥem*, the Hebrew noun for a mother's womb. Coupled with God remembering our dust-clay frame in verse 14, this psalm removes every trace of shame over human fragility.",
    grammarPoints: [
      {
        tag: "Piel Verb · Riḥēm",
        detail:
          "**`רִחֵם` (*riḥēm*, H7355)** is repeated twice in v. 13 ('as a father has compassion… so the LORD has compassion'), uniting fatherly care with womb-deep tenderness.",
      },
      {
        tag: "East-to-West Metric · v. 12",
        detail:
          "Unlike north and south (fixed poles you can pass), east (*mizrāḥ*) and west (*maʿărāḇ*) stretch infinitely apart—picturing sin removed without return.",
      },
      {
        tag: "Genesis 2:7 Echo · Yēṣer & ʿĀpār (v. 14)",
        detail:
          "**`יִצְרֵנוּ` (*yiṣrēnû*, H3336)** echoes the potter shaping clay in Gen 2:7 (*yāṣar*), paired with **`עָפָר` (*ʿāpār*, H6083)** ('dust').",
      },
    ],
    cognates: [
      { language: "Arabic", term: "raḥima / raḥim", meaning: "to show mercy; womb, kinship" },
      { language: "Akkadian", term: "rēmu", meaning: "womb, tender mercy, pity" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Womb-Mercy & Potter's Memory (Ps 103:13–14)",
      pairs: [
        {
          leftWord: "רֶחֶם",
          leftTranslit: "reḥem",
          leftRoots: "H7358",
          leftGloss: "a mother's womb",
          rightWord: "רִחֵם",
          rightTranslit: "riḥēm",
          rightRoots: "H7355",
          rightGloss: "deep, visceral fatherly compassion",
          relation: "Same root ר־ח־ם",
        },
        {
          leftWord: "יָצַר (Gen 2:7)",
          leftTranslit: "yāṣar",
          leftRoots: "H3335",
          leftGloss: "God formed humanity from clay",
          rightWord: "יֵצֶר / עָפָר",
          rightTranslit: "yēṣer / ʿāpār",
          rightRoots: "H3336",
          rightGloss: "God knows our fragile dust frame",
          relation: "Creation → Mercy",
        },
      ],
      takeaway:
        "Because God Himself shaped us from dust, our weakness does not shock or disgust Him—it moves His womb-deep compassion.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 103:13 ribbon, tap the compassion verb that shares its exact three-letter root with the Hebrew word for 'womb.'",
      targetStrongs: "H7355",
      explanation:
        "Yes! **`רָחַם` (*rāḥam*, H7355)** springs from *reḥem* ('womb'), painting the LORD's fatherly pity with breathtaking maternal tenderness.",
    },
  },

  "sch-psa-110-neum": {
    focalVerse: { bookCode: "PSA", chapter: 110, verse: 1 },
    discoveryHook:
      "Psalm 110 is the most quoted Old Testament chapter in the entire New Testament, and it opens with a phrase normally reserved for throne-room prophets: *nǝʾum YHWH*, oracle of the LORD. Right beside the divine name sits the unpointed word *l-ʾ-d-n-y*, inviting King David to address a future ruler as 'my Lord'—seated at God's own right hand.",
    grammarPoints: [
      {
        tag: "Oracle Marker · Nǝʾum YHWH",
        detail:
          "**`נְאֻם יְהוָה` (*nǝʾum YHWH*, H5002)** is a solemn prophetic formula found 376× in the OT—signaling David hears a direct heavenly decree rather than crafting ordinary court praise.",
      },
      {
        tag: "Pointing Distinction · Laʾăḏōnî",
        detail:
          "**`לַאדֹנִי` (*laʾăḏōnî*, H113)** carries a short *ḥîreq* suffix ('to my lord/sovereign'), distinct from *ʾĂḏōnāy* ('the Lord'), yet this king shares YHWH's right-hand seat.",
      },
      {
        tag: "Irrevocable Oath · v. 4",
        detail:
          "Verse 4 adds **`לֹא יִנָּחֵם` (*lōʾ yinnāḥēm*, H5162)** ('will not change His mind'), swearing a permanent union of king and priest in Melchizedek's order (Heb 7).",
      },
    ],
    witnessCard: {
      verseRef: "Ps 110:1",
      cruxTitle: "Who Is 'My Lord' (Unpointed `לאדני` vs. MT vs. LXX)?",
      columns: [
        {
          witness: "Unpointed Hebrew",
          reading: "נאם יהוה לאדני",
          dir: "rtl",
          translation: "Oracle of YHWH to my lord / Lord.",
          note: "Without vowel points, *l-ʾ-d-n-y* marks an honored superior distinct from YHWH who speaks the oracle.",
        },
        {
          witness: "Masoretic Text (MT)",
          reading: "נְאֻם יְהוָה לַאדֹנִי",
          dir: "rtl",
          translation: "Declaration of the LORD to my lord.",
          note: "Points *laʾăḏōnî* (1cs suffix, 'my lord'), normally used for human masters—yet seated at YHWH's right hand!",
        },
        {
          witness: "LXX / Matt 22:44",
          reading: "εἶπεν κύριος τῷ κυρίῳ μου",
          dir: "ltr",
          translation: "The Lord said to my Lord…",
          note: "Translates both YHWH and *ʾăḏōnî* as *kyrios*, fueling Jesus' riddle: why does David call his own son 'Lord'?",
        },
      ],
      verdict:
        "Even with MT's careful pointing *laʾăḏōnî*, the tension remains electric: a Davidic descendant is invited onto Yahweh's own right-hand throne—pointing squarely to the divine-human Messiah.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 110:1 ribbon, tap the prophetic oracle formula word that normally marks direct divine declarations.",
      targetStrongs: "H5002",
      explanation:
        "Spot on! **`נְאֻם` (*nǝʾum*, H5002)** marks solemn throne-room speech—showing David is eavesdropping directly on the Father's decree to the Son.",
    },
  },

  "sch-w6-psa-118-pinnah": {
    focalVerse: { bookCode: "PSA", chapter: 118, verse: 25 },
    discoveryHook:
      "Psalm 118 closed the Egyptian Hallel hymn Jesus sang on the night before the cross. Its Hebrew echoes straight through Palm Sunday and Passion Week: *hôšîʿāh nnāʾ* is not polite cheering, but an urgent plea meaning 'Save us now!' Meanwhile, the rejected stone becomes *rōʾš pinnāh*, the crucial cornerstone or archway keystone locking the entire temple together.",
    grammarPoints: [
      {
        tag: "Urgent Plea · Hôšîʿāh Nnāʾ",
        detail:
          "**`הוֹשִׁיעָה נָּא` (*hôšîʿāh nnāʾ*, H3467 + H4994)** is a Hiphil imperative plus pleading particle—literally 'Please save now!'—transliterated into Greek as **Hosanna** (Mark 11:9).",
      },
      {
        tag: "Architectural Crux · Rōʾš Pinnāh",
        detail:
          "Verse 22's **`רֹאשׁ פִּנָּה` (*rōʾš pinnāh*, H7218 + H6438)** ('head of the corner') denotes either the main foundation cornerstone or the crowning keystone uniting an arch.",
      },
      {
        tag: "Feminine Marvel · Niplāʾṯ (v. 23)",
        detail:
          "Verse 23 uses **`נִפְלָאת` (*niplāʾṯ*, H6381)** (Niphal feminine participle of *pālāʾ*)—referring back to the whole reversal of rejection into glory as God's own miracle.",
      },
    ],
    witnessCard: {
      verseRef: "Ps 118:22",
      cruxTitle: "Cornerstone vs. Capstone ('Head of the Corner')",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "הָיְתָה לְרֹאשׁ פִּנָּה",
          dir: "rtl",
          translation: "Has become the head of the corner.",
          note: "*Rōʾš* ('head/chief') + *pinnāh* ('corner/angle') highlights the decisive, load-bearing stone of the entire structure.",
        },
        {
          witness: "Septuagint (LXX, Ps 117:22)",
          reading: "ἐγενήθη εἰς κεφαλὴν γωνίας",
          dir: "ltr",
          translation: "Has become the head of the corner.",
          note: "Literal word-for-word rendering *kephalēn gōnias*, leaving both cornerstone and capstone nuance alive.",
        },
        {
          witness: "NT Citations (Matt 21:42; 1 Pet 2:7)",
          reading: "κεφαλὴν γωνίας / ἀκρογωνιαῖον",
          dir: "ltr",
          translation: "Capstone / chief cornerstone.",
          note: "Jesus quotes Ps 118:22 right in the Temple courts; Peter links it with Isa 28:16's *akrogōniaios* ('cornerstone').",
        },
      ],
      verdict:
        "Whether anchoring the base or crowning the arch, the builders' discarded stone becomes the indispensable stone without which the whole house collapses.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew phrase from Psalm 118:22–25 to its exact meaning and NT echo.",
      pairs: [
        { left: "רֹאשׁ פִּנָּה (rōʾš pinnāh)", right: "Head of the corner (Matt 21:42; 1 Pet 2:7)" },
        { left: "הוֹשִׁיעָה נָּא (hôšîʿāh nnāʾ)", right: "Urgent plea: 'Save us now!' (Hosanna)" },
        { left: "נִפְלָאת (niplāʾṯ)", right: "Marvelous miracle done solely by the LORD" },
      ],
      explanation:
        "Spot on! Every Palm Sunday shout of 'Hosanna' traces straight back to Psalm 118:25's desperate cry for salvation.",
    },
  },

  "sch-psa-119-eight": {
    focalVerse: { bookCode: "PSA", chapter: 119, verse: 1 },
    discoveryHook:
      "Psalm 119 is a masterpiece of disciplined devotion: virtually every single one of its 176 verses weaves in one of eight rotating Hebrew synonyms for God's instruction. Opening with a double *ʾašrê* echo of Psalm 1:1, the poet refuses to treat Scripture as a dry rulebook. Instead, he hides God's *ʾimrāh* inside his heart like gold locked inside a vault.",
    grammarPoints: [
      {
        tag: "Double Beatitude · ʾAšrê (vv. 1–2)",
        detail:
          "Starting both v. 1 and v. 2 with **`אַשְׁרֵי` (*ʾašrê*, H835)** stitches Ps 119 straight back to the gateway of the Psalter (Ps 1:1), grounding joy in God's *tôrāh*.",
      },
      {
        tag: "Vault Verb · Ṣāpantî (v. 11)",
        detail:
          "**`צָפַנְתִּי` (*ṣāpantî*, H6845)** means 'treasured, tucked securely away'—not hiding Scripture from others, but storing it safely inside the *lēḇ* against temptation.",
      },
      {
        tag: "Eight Rotating Torah Nouns",
        detail:
          "Eight synonyms rotate continuously across the stanza: *tôrāh* (instruction), *ʿēḏûṯ* (testimony), *piqqûḏ* (precept), *ḥōq* (statute), *miṣwāh* (command), *mišpāṭ* (judgment), *dāḇār* (word), and *ʾimrāh* (promise).",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Eight Torah Synonyms Across Psalm 119:1–16",
      rows: [
        { badge: "1 · תּוֹרָה", ref: "v. 1", script: "tôrāh", dir: "ltr", text: "Instruction / direction (path of life)", barWeight: 8 },
        { badge: "2 · עֵדוּת", ref: "vv. 2, 14", script: "ʿēḏûṯ", dir: "ltr", text: "Testimony / covenant witness", barWeight: 7 },
        { badge: "3 · פִּקּוּדִים", ref: "vv. 4, 15", script: "piqqûḏîm", dir: "ltr", text: "Precepts / appointed duties", barWeight: 7 },
        { badge: "4 · חֻקִּים", ref: "vv. 5, 8, 12, 16", script: "ḥuqqîm", dir: "ltr", text: "Statutes / engraved decrees", barWeight: 8 },
        { badge: "5 · מִצְוֺת", ref: "vv. 6, 10", script: "miṣwōṯ", dir: "ltr", text: "Commandments / kingly charges", barWeight: 6 },
        { badge: "6 · מִשְׁפָּטִים", ref: "vv. 7, 13", script: "mišpāṭîm", dir: "ltr", text: "Judgments / wise rulings", barWeight: 6 },
        { badge: "7 · דָּבָר", ref: "vv. 9, 16", script: "dāḇār", dir: "ltr", text: "Word / spoken message", barWeight: 7 },
        { badge: "8 · אִמְרָה", ref: "v. 11", script: "ʾimrāh", dir: "ltr", text: "Promise / treasured utterance", barWeight: 5 },
      ],
      takeaway:
        "All eight synonyms shine different facets of one diamond—revealing Scripture as guidance, witness, engraving, decree, and tender promise all at once.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match four of Psalm 119's eight Torah synonyms to their root-level nuance.",
      pairs: [
        { left: "תּוֹרָה (tôrāh)", right: "Instruction or directional teaching" },
        { left: "עֵדוּת (ʿēḏûṯ)", right: "Covenant witness or testimony" },
        { left: "חֻקִּים (ḥuqqîm)", right: "Statutes engraved permanently in stone" },
        { left: "אִמְרָה (ʾimrāh)", right: "Spoken promise treasured inside the heart" },
      ],
      explanation:
        "Outstanding! Recognizing these eight synonyms lets you feel the rich variety pulsing behind every verse of Psalm 119.",
    },
  },

  "sch-w7-psa-119-nun": {
    focalVerse: { bookCode: "PSA", chapter: 119, verse: 105 },
    discoveryHook:
      "Psalm 119 reaches peak alphabetical artistry across its 22 stanzas of 8 lines each—every line in *Mêm* begins with **`מ`**, and every line in *Nûn* begins with **`נ`**. Verse 105 launches the *Nûn* stanza with *nēr*, an ordinary clay foot-lamp rather than a towering beacon. God's word rarely spotlights ten miles down the highway; it illuminates the single next step right in front of your feet.",
    grammarPoints: [
      {
        tag: "Acrostic Opening · Nēr (v. 105)",
        detail:
          "**`נֵר־לְרַגְלִי` (*nēr-lǝraḡlî*, H5216)** opens with the letter *Nûn* (**`נ`**), matching all seven lines that follow (vv. 105–112) in starting with **`נ`**.",
      },
      {
        tag: "Rare Palate Verb · Nimlǝṣû (v. 103)",
        detail:
          "In the *Mêm* stanza, v. 103's **`נִמְלְצוּ` (*nimlǝṣû*, H4452)**—a Niphal hapax legomenon (1×)—pictures God's words gliding sweeter than honey across the palate.",
      },
      {
        tag: "Meditation Hapax · Śîḥāh (v. 97)",
        detail:
          "Verse 97 opens the *Mêm* stanza with *māh-ʾāhaḇtî* and closes with **`שִׂיחָה` (*śîḥāh*, H7881)** (used only 3×), expressing delighted, murmured devotion all day long.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Two 8-Line Acrostic Stanzas: Mêm (מ) & Nûn (נ) (Ps 119:97–112)",
      rows: [
        { badge: "מ · Mêm", ref: "vv. 97–104", script: "מ מ מ מ מ מ מ מ", dir: "rtl", text: "8 consecutive lines beginning with **Mêm**: loving, meditating, tasting honey", barWeight: 8 },
        { badge: "נ · Nûn", ref: "vv. 105–112", script: "נ נ נ נ נ נ נ נ", dir: "rtl", text: "8 consecutive lines beginning with **Nûn**: foot-lamp, oath, life in affliction", barWeight: 8 },
        { badge: "v. 105 Anchor", ref: "Nûn line 1", script: "נֵר־לְרַגְלִי", dir: "rtl", text: "*Nēr* (handheld saucer lamp) lighting 1 step ahead", barWeight: 6 },
      ],
      takeaway:
        "Twenty-two letters × eight lines = 176 verses: the psalmist uses the entire Hebrew alphabet from *ʾĀlep* to *Tāw* to celebrate God's word in every season.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 119:105 ribbon, tap the *Nûn*-initial Hebrew noun meaning a small handheld oil lamp.",
      targetStrongs: "H5216",
      explanation:
        "Spot on! **`נֵר` (*nēr*, H5216)** anchors the *Nûn* stanza—a modest clay saucer lamp that cast warm light barely a few feet ahead, teaching daily trust.",
    },
  },

  "sch-w6-psa-121-shomer": {
    focalVerse: { bookCode: "PSA", chapter: 121, verse: 7 },
    discoveryHook:
      "Most readers misread Psalm 121:1 as comfort from the hills, yet the Hebrew word *mēʾayin* is a nervous question: where does my help come from? The psalm immediately turns away from dangerous ridges toward the Maker of heaven and earth. Then the root *šōmēr*—guard or keep—hammers six times like a sleepless sentry's drumbeat sealing every mile of the pilgrim's road.",
    grammarPoints: [
      {
        tag: "Sixfold Drumbeat · Šōmēr",
        detail:
          "The root **`שָׁמַר` (*šāmar*, H8104)** repeats 6× across vv. 3–8 (three times as the participle *šōmēr*, 'Guardian/Keeper'), giving the entire song an unstoppable cadence of protection.",
      },
      {
        tag: "Sleep Pair · Nûm vs. Yāšēn (v. 4)",
        detail:
          "Verse 4 stacks two distinct verbs: *nûm* (**H5123**, 'nod off/doze lightly') and *yāšēn* (**H3462**, 'fall into deep sleep')—Israel's Watchman does neither.",
      },
      {
        tag: "Merism of Time & Motion · v. 8",
        detail:
          "'Your going out and coming in' plus 'now and forevermore' (*ʿaḏ-ʿôlām*, **H5769**) form a double merism covering every step and every moment.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The 6× Šōmēr ('Keeper / Guard') Drumbeat (Ps 121:3–8)",
      rows: [
        { badge: "1 · v. 3", script: "שֹׁמְרֶךָ", dir: "rtl", text: "Your Keeper will not doze off", barWeight: 6 },
        { badge: "2 · v. 4", script: "שׁוֹמֵר יִשְׂרָאֵל", dir: "rtl", text: "The Keeper of Israel neither slumbers nor sleeps", barWeight: 7 },
        { badge: "3 · v. 5", script: "שֹׁמְרֶךָ", dir: "rtl", text: "The LORD is your Keeper—your shade", barWeight: 7 },
        { badge: "4 · v. 7a", script: "יִשְׁמָרְךָ", dir: "rtl", text: "The LORD will guard you from all evil", barWeight: 8 },
        { badge: "5 · v. 7b", script: "יִשְׁמֹר", dir: "rtl", text: "He will guard your very soul (*nepeš*)", barWeight: 9 },
        { badge: "6 · v. 8", script: "יִשְׁמָר־צֵאתְךָ", dir: "rtl", text: "He will guard your coming & going forevermore", barWeight: 10 },
      ],
      takeaway:
        "This step-parallelism song builds from one foot on a rocky trail (v. 3) all the way to eternal preservation (v. 8).",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 121:7 ribbon, tap the repeating root-verb ('guard/preserve') that pounds six times across this pilgrim psalm.",
      targetStrongs: "H8104",
      explanation:
        "Well done! **`שָׁמַר` (*šāmar*, H8104)**—the exact priestly verb assigned to Adam in Eden (Gen 2:15)—now guarantees the LORD guards your very *nepeš*.",
    },
  },

  "sch-w7-psa-126-shuv": {
    focalVerse: { bookCode: "PSA", chapter: 126, verse: 4 },
    discoveryHook:
      "Psalm 126 hinges on the repeating Hebrew idiom *šûḇ šǝḇûṯ*—turning back the captivity or restoring fortunes. Returning from Babylon left the dream feeling half-finished, so vv. 1–3 celebrate past shock-joy while v. 4 prays urgently for fresh restoration. The psalmist pictures grace arriving like sudden desert flash floods roaring down cracked Negev canyons.",
    grammarPoints: [
      {
        tag: "Cognate Idiom · Šûḇ Šǝḇûṯ",
        detail:
          "**`שׁוּבָה … אֶת־שְׁבִיתֵנוּ`** (**H7725 + H7622**) echoes v. 1's hapax form *šîḇaṯ* (**H7870**), linking past return with ongoing prayer for full renewal.",
      },
      {
        tag: "Desert Wadies · ʾĂpîqîm Ban-Neḡeḇ",
        detail:
          "**`אֲפִיקִים בַּנֶּגֶב` (*ʾăpîqîm ban-neḡeḇ*, H650 + H5045)** names dry limestone gullies in the southern wilderness that suddenly explode with life when winter rain hits uphill.",
      },
      {
        tag: "Infinitive Absolute · v. 6",
        detail:
          "Verse 6 doubles verbs (*hālôḵ yēlēḵ*, *bōʾ-yāḇōʾ*) to guarantee certainty: the one who goes out weeping *will surely, unmistakably* return carrying sheaves.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Double-Hinge Restoration Reversal (Ps 126)",
      pairs: [
        {
          leftWord: "שׁוּב שִׁיבַת",
          leftTranslit: "šûḇ šîḇaṯ (v. 1)",
          leftRoots: "H7725 / H7870",
          leftGloss: "Past return felt like dreaming",
          rightWord: "שׁוּבָה שְׁבִיתֵנוּ",
          rightTranslit: "šûḇāh šǝḇîṯēnû (v. 4)",
          rightRoots: "H7725 / H7622",
          rightGloss: "Present cry: finish what You started!",
          relation: "Already ↔ Not Yet",
        },
        {
          leftWord: "בְּדִמְעָה",
          leftTranslit: "bǝḏimʿāh (v. 5)",
          leftRoots: "H1832",
          leftGloss: "sowing precious seed in tears",
          rightWord: "בְּרִנָּה",
          rightTranslit: "bǝrinnāh (vv. 5–6)",
          rightRoots: "H7440",
          rightGloss: "reaping full sheaves with shouts of joy",
          relation: "Tears → Harvest",
        },
      ],
      takeaway:
        "Just like dry Negev canyons suddenly flood with life, present tears are seed—not the end of the story.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew image from Psalm 126:4 to its geographic or theological role.",
      pairs: [
        { left: "שׁוּבָה (šûḇāh)", right: "Restore / turn back our fortunes again" },
        { left: "אֲפִיקִים (ʾăpîqîm)", right: "Dry wadi channels suddenly roaring with water" },
        { left: "נֶגֶב (neḡeḇ)", right: "Parched southern desert awaiting winter flash floods" },
      ],
      explanation:
        "Exact match! That desert-wadi metaphor captures how swiftly God reverses long seasons of barrenness.",
    },
  },

  "sch-w7-psa-130-depths": {
    focalVerse: { bookCode: "PSA", chapter: 130, verse: 1 },
    discoveryHook:
      "Psalm 130 begins at the bottom of the ocean—*mim-maʿămaqqîm*, out of the deep places where a drowning soul cries straight upward. Then verse 4 unleashes a stunning theological paradox: with You there is forgiveness, *so that* You may be feared. Grace does not breed lazy presumption; mercy awakens deeper reverence and awe than terror ever could.",
    grammarPoints: [
      {
        tag: "Intensive Plural · Mim-Maʿămaqqîm",
        detail:
          "**`מִמַּעֲמַקִּים` (*mim-maʿămaqqîm*, H4615)** occurs only 5× in the OT—always describing deep, overwhelming waters (Ps 69:2, 14; Isa 51:10) rather than a minor setback.",
      },
      {
        tag: "Rare Noun · Sǝlîḥāh (v. 4)",
        detail:
          "Verse 4's **`סְלִיחָה` (*sǝlîḥāh*, H5547)** appears only 3× in the entire Hebrew Bible, grounding reverent fear (*tiwwārēʾ*, Niphal of *yārēʾ*) squarely in God's pardoning grace.",
      },
      {
        tag: "Emphatic Redeemer · v. 8",
        detail:
          "Verse 8 leads with the independent pronoun **`הוּא` (*hû*)**—'*HE Himself* will redeem Israel' (**H6299**, *pāḏāh*)—directly anticipating Matthew 1:21.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Out of the Depths to Abundant Redemption (Psalm 130)",
      lines: [
        { tier: "A", indent: 0, ref: "vv. 1–2", text: "Personal cry from the depths: 'Lord, hear my plea for mercy'" },
        { tier: "B", indent: 1, ref: "v. 3", text: "Ledger question: 'If You kept record of sins, who could stand?'" },
        { tier: "X", indent: 2, ref: "v. 4", text: "Paradox pivot: 'With You is **forgiveness**, so You may be revered!'", isPivot: true },
        { tier: "B′", indent: 1, ref: "vv. 5–6", text: "Waiting soul: more eager than night sentries watching for dawn" },
        { tier: "A′", indent: 0, ref: "vv. 7–8", text: "Communal hope: with the LORD is *ḥesed* & abundant redemption" },
      ],
      takeaway:
        "Just as dawn is guaranteed to every cold watchman on Jerusalem's wall, forgiveness frees the believer from panic into reverent hope.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 130:1 ribbon, tap the rare plural Hebrew noun (only 5× in the OT) meaning 'deep places' or 'depths.'",
      targetStrongs: "H4615",
      explanation:
        "Spot on! **`מַעֲמַקִּים` (*maʿămaqqîm*, H4615)** echoes the deep waters of drowning—yet even from the lowest trench, prayer reaches God's ear immediately.",
    },
  },

  "sch-w7-psa-139-raqam": {
    focalVerse: { bookCode: "PSA", chapter: 139, verse: 15 },
    discoveryHook:
      "In Psalm 139:15, David describes his own formation inside the womb using *ruqqamtî*, the Pual passive of *rāqam*. Elsewhere in Scripture, that rare verb describes artisans embroidering multicolored curtains for the Tabernacle and garments for the high priest. Every human being is woven in hidden darkness with sanctuary-grade artistry.",
    grammarPoints: [
      {
        tag: "Sanctuary Craft · Ruqqamtî",
        detail:
          "**`רֻקַּמְתִּי` (*ruqqamtî*, H7551)** appears only 9× in the Hebrew Bible—almost exclusively for the Tabernacle screen (Exod 26:36), courtyard gate (27:16), and priestly sash (28:39).",
      },
      {
        tag: "Mining Verb · Ḥāqar (v. 1)",
        detail:
          "Opening v. 1, **`חָקַרְתָּ` (*ḥāqartā*, H2713)** evokes tunneling into bedrock to search out ore—capturing God's exhaustive, loving knowledge of David's inner thoughts.",
      },
      {
        tag: "Rare Nouns · ʿŌṣem & Taḥtîyîm",
        detail:
          "**`עָצְמִי` (*ʿōṣmî*, H6108)** ('my frame/bone-structure', only 3×) sits in poetic parallel with *taḥtîyê-ʾāreṣ* ('lowest parts of earth'), a tender metaphor for the hidden womb.",
      },
    ],
    cognates: [
      { language: "Arabic", term: "raqama", meaning: "to embroider, stripe, mark intricately" },
      { language: "Aramaic", term: "rqm", meaning: "variegated cloth, needlework" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Tabernacle Weaver & Unseen Presence (Ps 139)",
      pairs: [
        {
          leftWord: "חָקַר",
          leftTranslit: "ḥāqar (vv. 1, 23)",
          leftRoots: "H2713",
          leftGloss: "search deeply like mining ore",
          rightWord: "יָדַע",
          rightTranslit: "yāḏaʿ (vv. 1–2, 14, 23)",
          rightRoots: "H3045",
          rightGloss: "know intimately, relationally",
          relation: "Omniscient Care",
        },
        {
          leftWord: "רָקַם (Exod 26:36)",
          leftTranslit: "rāqam",
          leftRoots: "H7551",
          leftGloss: "embroider the Tabernacle veil",
          rightWord: "רֻקַּמְתִּי (Ps 139:15)",
          rightTranslit: "ruqqamtî",
          rightRoots: "H7551",
          rightGloss: "intricately woven inside the womb",
          relation: "Temple = Body",
        },
      ],
      takeaway:
        "Psalm 139 frames human life as sacred craftsmanship: the same embroidery verb that dresses God's sanctuary describes how He wove your body.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 139:15 ribbon, tap the rare Tabernacle-weaving verb (only 9× in the OT) meaning 'intricately woven / embroidered.'",
      targetStrongs: "H7551",
      explanation:
        "Bullseye! **`רָקַם` (*rāqam*, H7551)** links human embryonic design straight to the multicolored curtains of the Tabernacle (Exod 26:36).",
    },
  },

  "sch-psa-139-pala": {
    focalVerse: { bookCode: "PSA", chapter: 139, verse: 14 },
    discoveryHook:
      "Psalm 139:14–16 stacks three extraordinary Hebrew words affirming the priceless worth of human life. In verse 14, *pālāʾ*—the exact miracle root for the Red Sea parting—declares God's craftsmanship marvelous. Verse 15 adds *rāqam* embroidery, and verse 16 seals it with the hapax *gōlem*, meaning an unformed embryonic scroll already treasured by God's eyes.",
    grammarPoints: [
      {
        tag: "Miracle Root · Pālāʾ & Pālāh",
        detail:
          "Verse 14 pairs **`נִפְלֵיתִי` (*niplēʾṯî*, H6395)** ('set apart wonderfully', only 7×) with **`נִפְלָאִים` (*niplāʾîm*, H6381)** ('marvelous works'), echoing Judges 13:18's *peliʾî*.",
      },
      {
        tag: "Embryo Hapax · Gōlem (v. 16)",
        detail:
          "In v. 16, **`גָּלְמִי` (*gālmî*, H1564)** is a true OT hapax legomenon (1×) from the root meaning 'roll/fold up', referring to an unformed embryo.",
      },
      {
        tag: "Dual Verbs of Making · v. 13",
        detail:
          "Just before v. 14, *qānîṯā* ('acquired/formed') and *tǝsukkēnî* ('knitted/screened') frame gestation as God's own hands-on creation.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Three Rare Words of Human Worth (Ps 139:14–16)",
      pairs: [
        {
          leftWord: "נִפְלֵיתִי / נִפְלָאִים",
          leftTranslit: "pālāh / pālāʾ (v. 14)",
          leftRoots: "H6395 / H6381",
          leftGloss: "wondrously set apart / miraculous",
          rightWord: "רֻקַּמְתִּי",
          rightTranslit: "rāqam (v. 15)",
          rightRoots: "H7551",
          rightGloss: "embroidered like sanctuary cloth",
          relation: "Miracle + Art",
        },
        {
          leftWord: "גָּלְמִי",
          leftTranslit: "gōlem (v. 16, hapax)",
          leftRoots: "H1564",
          leftGloss: "unformed rolled-up embryo",
          rightWord: "כָּל־יָמַי",
          rightTranslit: "kāl-yāmay (v. 16)",
          rightRoots: "H3117",
          rightGloss: "every day inscribed in God's scroll",
          relation: "Start → Full Story",
        },
      ],
      takeaway:
        "Even at the earliest *gōlem* stage before a single heartbeat is finished, God's eyes see and value the entire unfolding story.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Psalm 139:14 ribbon, tap the classic Hebrew miracle root meaning 'marvelous' or 'extraordinary' (echoing the Red Sea and Judges 13:18).",
      targetStrongs: "H6381",
      explanation:
        "Right on target! **`פָּלָא` (*pālāʾ*, H6381)** labels deeds too astonishing for ordinary explanation—declaring you are one of God's signature marvels.",
    },
  },

  "sch-w7-psa-145-nun": {
    focalVerse: { bookCode: "PSA", chapter: 145, verse: 13 },
    discoveryHook:
      "Psalm 145 is a crisp alphabetic acrostic, yet in standard medieval Masoretic manuscripts the letter *Nûn* (**`נ`**) between verses 13 and 14 mysteriously vanished. In 1956, Qumran Cave 11 yielded the Great Psalms Scroll `11QPsᵃ`, preserving the missing *Nûn* verse line for line—matching the Greek Septuagint and Syriac Peshitta. Fittingly, the restored line begins with *neʾĕmān*: faithful is the LORD in all His words.",
    grammarPoints: [
      {
        tag: "Acrostic Gap · Missing נ (Nûn)",
        detail:
          "Verse 13 starts with **`מ`** (*malḵûṯḵā*, 'Your kingdom'), and v. 14 jumps straight to **`ס`** (*sômēḵ*, 'upholds') in most MT codices—leaving a visible gap where the **`נ`** line belongs.",
      },
      {
        tag: "Restored Root · Neʾĕmān",
        detail:
          "The restored **`נֶאֱמָן` (*neʾĕmān*, H539)** comes from *ʾāman* ('firm, trustworthy, Amen'), celebrating God's unfailing reliability in every word and deed.",
      },
      {
        tag: "Textual Criticism in Action",
        detail:
          "Comparing MT, DSS `11QPsᵃ`, LXX, and Syriac Peshitta illustrates why responsible textual criticism preserves Scripture cleanly—recovering a lost line with full ancient support.",
      },
    ],
    witnessCard: {
      verseRef: "Ps 145:13b",
      cruxTitle: "The Missing `נ` (Nûn) Acrostic Verse Restored",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "מַלְכוּתְךָ … סוֹמֵךְ יְהוָה",
          dir: "rtl",
          translation: "[No Nûn line between v. 13 and v. 14]",
          note: "Likely dropped via scribal eye-skip (*parablepsis*), though one late medieval MS (Kenicott 142) retains it.",
        },
        {
          witness: "Dead Sea Scroll (11QPsᵃ)",
          reading: "נאמן אלוהים בדבריו וחסיד בכל מעשיו",
          dir: "rtl",
          translation: "Faithful is God in His words and gracious in all His works.",
          note: "Excavated in 1956 (Cave 11)—clearly begins with **`נ`** (*neʾĕmān*), seamlessly restoring the alphabetic chain! (Uses *ʾĔlōhîm*.)",
        },
        {
          witness: "LXX (Ps 144:13b) & Peshitta",
          reading: "πιστὸς κύριος ἐν τοῖς λόγοις αὐτοῦ",
          dir: "ltr",
          translation: "The LORD is faithful in all His words and holy/kind in all His works.",
          note: "Both pre-medieval versions testify to the exact *Nûn* line, using the covenant name *YHWH*/*Kyrios* (followed by BSB/ESV/NIV).",
        },
      ],
      verdict:
        "Converging evidence from Qumran (`11QPsᵃ`), the Septuagint, and the Syriac Peshitta confirms the authenticity of Ps 145:13b—restoring the psalm's complete acrostic and celebrating God's faithfulness.",
    },
    diagram: {
      kind: "meter",
      title: "Alphabetic Flow Around the Missing Nûn Line (Ps 145:13–14)",
      rows: [
        { badge: "מ · Mêm", ref: "v. 13a", script: "מַלְכוּתְךָ", dir: "rtl", text: "Your kingdom is an everlasting kingdom", barWeight: 8 },
        { badge: "נ · Nûn ★", ref: "v. 13b (DSS/LXX)", script: "נֶאֱמָן", dir: "rtl", text: "Faithful is the LORD in all His words (restored!)", barWeight: 10 },
        { badge: "ס · Sāmeḵ", ref: "v. 14", script: "סוֹמֵךְ", dir: "rtl", text: "The LORD upholds all who fall", barWeight: 8 },
      ],
      takeaway:
        "Notice how `נֶאֱמָן` (*neʾĕmān*) bridges everlasting kingdom (*Mêm*) and upholding grace (*Sāmeḵ*)—the exact missing letter completing the hymn.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each ancient witness of Psalm 145:13b to its exact contribution to solving the missing *Nûn* puzzle.",
      pairs: [
        { left: "Masoretic Text (MT)", right: "Skips straight from `מ` (v. 13a) to `ס` (v. 14)" },
        { left: "Qumran Scroll 11QPsᵃ (1956)", right: "Preserves Hebrew **`נֶאֱמָן`** line in full" },
        { left: "LXX & Syriac Peshitta", right: "Confirm the line with *Kyrios/LORD* as subject" },
      ],
      explanation:
        "Case closed! Ancient manuscript witnesses do not weaken confidence in Scripture—they lock lost jewels right back into place.",
    },
  },

  "sch-pro-1-yirah": {
    focalVerse: { bookCode: "PRO", chapter: 1, verse: 7 },
    discoveryHook:
      "Proverbs refuses to divide secular intelligence from covenant awe. In verse 7, the book's foundational motto opens with *yirʾaṯ YHWH* and defines it as the *rēʾšîṯ* of knowledge—the exact Hebrew word opening Genesis 1:1. *Rēʾšîṯ* means not merely step one you eventually outgrow, but the supreme governing principle over every truth.",
    grammarPoints: [
      {
        tag: "Genesis 1:1 Echo · Rēʾšîṯ",
        detail:
          "**`רֵאשִׁית` (*rēʾšîṯ*, H7225)** echoes Gen 1:1 (*bǝrēʾšîṯ*), signifying both 'first starting point' and 'choicest/highest controlling principle' (like firstfruits).",
      },
      {
        tag: "Moral Fool · ʾĔwîl",
        detail:
          "**`אֱוִיל` (*ʾĕwîl*, H191)** never denotes low IQ in Proverbs; it labels arrogant refusal to listen, paired here with *bûz* ('despise/treat lightly').",
      },
      {
        tag: "Twin Wisdom Pair · Ḥoḵmāh & Mûsār",
        detail:
          "Skillful living (**`חָכְמָה`**, **H2451**) travels inseparably with willing correction (**`מוּסָר`**, **H4148**, 'discipline/training').",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Proverbs 1:7 ribbon, tap the Hebrew noun echoing Genesis 1:1 that means both 'beginning' and 'highest governing principle.'",
      targetStrongs: "H7225",
      explanation:
        "Exact hit! **`רֵאשִׁית` (*rēʾšîṯ*, H7225)** anchors all wisdom in the same God who began creation—you never graduate past the fear of the LORD.",
    },
  },

  "sch-w7-pro-1-yirat": {
    focalVerse: { bookCode: "PRO", chapter: 1, verse: 7 },
    discoveryHook:
      "Whereas Egyptian wisdom books anchored ethics in *Maʿat*, an impersonal cosmic order, Israel placed a personal covenant God at the center of reality. Proverbs 1:7 frames *yirʾaṯ YHWH* as humble, wide-eyed reverence rather than cowering dread. Cleverness cut off from awe does not produce wisdom—it simply equips smarter fools.",
    grammarPoints: [
      {
        tag: "Construct Motto · Yirʾaṯ YHWH",
        detail:
          "**`יִרְאַת יְהוָה` (*yirʾaṯ YHWH*, H3374 + H3068)** is an objective genitive ('reverence directed toward the LORD'), serving as the bookend framing both Prov 1:7 and 31:30.",
      },
      {
        tag: "Dual Scope · Rēʾšîṯ Daʿaṯ",
        detail:
          "Linking *rēʾšîṯ* ('chief part') to *daʿaṯ* (**H1847**, 'knowledge') teaches that awe is the compass orienting every field of inquiry.",
      },
    ],
    cognates: [
      { language: "Egyptian", term: "Maʿat", meaning: "impersonal cosmic order & balance (contrasted with YHWH)" },
      { language: "Ugaritic", term: "yrʾ", meaning: "to revere, stand in awe, respect" },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew term in Proverbs 1:7 to its proper wisdom-literature definition.",
      pairs: [
        { left: "יִרְאַת יְהוָה (yirʾaṯ YHWH)", right: "Humble awe letting God define reality" },
        { left: "רֵאשִׁית (rēʾšîṯ)", right: "Chief controlling principle (not just step #1)" },
        { left: "אֱוִיל (ʾĕwîl)", right: "Morally arrogant despiser of correction" },
      ],
      explanation:
        "Clear and accurate! In Proverbs, wisdom is fundamentally relational and moral before it is academic.",
    },
  },

  "sch-w6-pro-3-batach": {
    focalVerse: { bookCode: "PRO", chapter: 3, verse: 5 },
    discoveryHook:
      "Proverbs 3:5–6 builds the Bible's most memorized trust call on three tactile Hebrew verbs. First, *bāṭaḥ* casts your entire heart downward in unhedged reliance. Next, *šāʿan* refuses to lean your crutch-weight on your own insight, while v. 6's *yāḏaʿ* invites intimate partnership so God can grade your rocky mountain roads smooth.",
    grammarPoints: [
      {
        tag: "Physical Leaning · Šāʿan",
        detail:
          "**`תִּשָּׁעֵן` (*tiššāʿēn*, H8172)** is a Niphal verb meaning 'support oneself on, lean weight against'—the exact verb used of a wounded king leaning on his spear (2 Sam 1:6).",
      },
      {
        tag: "Whole-Hearted · Bǝḵāl-Libbeḵā",
        detail:
          "**`בָּטַח` (*bāṭaḥ*, H982)** paired with *bǝḵāl-libbeḵā* ('with all your heart') rules out hedged bets and backup idols.",
      },
      {
        tag: "Road-Crew Verb · Yǝyaššēr (v. 6)",
        detail:
          "In v. 6, *yāšar* (**H3474**, Piel) pictures royal engineers clearing boulders and leveling steep trails straight—followed by the OT's sole hapax *ripʾûṯ* ('healing', v. 8).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Proverbs 3:5 ribbon, tap the Niphal verb that literally means 'to lean your body weight like a crutch.'",
      targetStrongs: "H8172",
      explanation:
        "Yes! **`שָׁעַן` (*šāʿan*, H8172)** vividly warns against resting your full weight on human sight instead of leaning completely on the LORD.",
    },
  },

  "sch-pro-8-amon": {
    focalVerse: { bookCode: "PRO", chapter: 8, verse: 30 },
    discoveryHook:
      "Proverbs 8:22–31 ignited the famous fourth-century Arian controversy over whether Lady Wisdom was created out of nothing. Check the Hebrew carefully: verse 22 uses *qānāh*, meaning 'acquired, possessed, or brought forth'—never *bārāʾ*. Then verse 30 crowns the poem with *ʾāmôn*, evoking both a master architect and a delighted child laughing beside the Father's workbench.",
    grammarPoints: [
      {
        tag: "Possess vs. Create · Qānāh (v. 22)",
        detail:
          "**`קָנָה` (*qānāh*, H7069)** means 'possess, acquire, gain' (cf. Gen 4:1; Deut 32:6), distinct from Genesis 1:1's *bārāʾ* ('create').",
      },
      {
        tag: "Rare Noun · ʾĀmôn (v. 30)",
        detail:
          "**`אָמוֹן` (*ʾāmôn*, H525)** appears only twice in the OT (here and Jer 52:15), debated between 'master craftsman' (Akkadian *ummânu*) and 'cherished child/nursling' (from *ʾāman*).",
      },
      {
        tag: "Delightful Climax · v. 31",
        detail:
          "Wisdom's favorite part of creation is not stars or mountains, but *šaʿăšuʿî* ('delighting') specifically in the children of humanity (*bǝnê ʾāḏām*).",
      },
    ],
    cognates: [
      { language: "Akkadian", term: "ummânu", meaning: "master artisan, skilled craftsman, sage" },
      { language: "Hebrew", term: "ʾōmēn (Num 11:12)", meaning: "nurse, guardian raising a child" },
    ],
    witnessCard: {
      verseRef: "Prov 8:22",
      cruxTitle: "Did God 'Possess' or 'Create' Wisdom (4th-Century Debate)?",
      columns: [
        {
          witness: "Masoretic Text (MT)",
          reading: "יְהוָה קָנָנִי רֵאשִׁית דַּרְכּוֹ",
          dir: "rtl",
          translation: "The LORD possessed/acquired me at the beginning of His way.",
          note: "Uses *qānāh* (H7069), not *bārāʾ*—signaling intimate ownership/generation before creation began.",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "κύριος ἔκτισέν με ἀρχὴν ὁδῶν αὐτοῦ",
          dir: "ltr",
          translation: "The Lord created me as the beginning of His ways.",
          note: "Renders *qānāh* with *ektisen* ('created'), later seized on by Arius in the 4th-century Trinity debate.",
        },
        {
          witness: "Aquila / Symmachus / Theodotion",
          reading: "ἐκτήσατό με",
          dir: "ltr",
          translation: "He possessed / acquired me.",
          note: "Three later Greek Jewish revisions explicitly corrected the LXX back to *ektēsato* ('possessed/acquired').",
        },
      ],
      verdict:
        "Hebrew lexical usage (*qānāh*) and the later Greek translators agree: Wisdom is not a creature manufactured after the fact, but the Father's own eternal attribute and joyful delight—echoed in John 1:1–3 and Col 1:15–17.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew verb or rare noun in Proverbs 8 to its exact lexical nuance.",
      pairs: [
        { left: "קָנָה (qānāh, v. 22)", right: "Possessed / acquired (not *bārāʾ* from nothing)" },
        { left: "אָמוֹן (ʾāmôn, v. 30)", right: "Master craftsman OR cherished child at God's side" },
        { left: "בָּרָא (bārāʾ, Gen 1:1)", right: "God's exclusive creation verb—absent in Prov 8:22" },
      ],
      explanation:
        "Sharp exegesis! Separating *qānāh* from *bārāʾ* dissolves the exact LXX translation wrinkle that fueled the Arian dispute.",
    },
  },

  "sch-w7-pro-18-tower": {
    focalVerse: { bookCode: "PRO", chapter: 18, verse: 10 },
    discoveryHook:
      "Iron Age cities survived sieges by retreating into a central stone watchtower when outer mudbrick walls crumbled. Proverbs 18:10 flips that image onto the Name of the LORD: the righteous run straight inside and are *śāḡaḇ*, lifted high beyond enemy arrows. One verse later, Solomon exposes wealth as an imaginary wall existing only inside the rich person's head.",
    grammarPoints: [
      {
        tag: "Niphal Safety · Niśgāḇ",
        detail:
          "**`וְנִשְׂגָּב` (*wǝniśgāḇ*, H7682)** means 'set high, elevated out of reach'—depicting refuge not as hiding underground, but as standing safely above the fray.",
      },
      {
        tag: "Tower Contrast · vv. 10 vs. 11",
        detail:
          "Verse 10 pairs *migdal-ʿōz* (**H4026 + H5797**) with the real covenant Name; v. 11 mocks wealth as a 'high wall' only *bǝmaśkîṯô* ('in his own imagination').",
      },
      {
        tag: "Body Metaphor · v. 21",
        detail:
          "In v. 21, **`בְּיַד־לָשׁוֹן` (*bǝyaḏ-lāšôn*)** literally says death and life sit 'in the *hand* of the tongue,' picturing words as tools or weapons.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew metaphor from Proverbs 18:10 and 18:21 to its exact sense.",
      pairs: [
        { left: "מִגְדַּל־עֹז (migdal-ʿōz)", right: "Strong stone citadel outlasting city walls" },
        { left: "וְנִשְׂגָּב (wǝniśgāḇ)", right: "Lifted high safely beyond enemy arrows" },
        { left: "בְּיַד־לָשׁוֹן (bǝyaḏ-lāšôn)", right: "Literally 'in the hand of the tongue' (life & death)" },
      ],
      explanation:
        "Yes! God's Name sets the righteous safely out of reach while our words wield real creative or destructive power.",
    },
  },

  "sch-pro-31-chayil": {
    focalVerse: { bookCode: "PRO", chapter: 31, verse: 30 },
    discoveryHook:
      "Proverbs closes its thirty-one chapters with a brilliant canonical stitch. Verse 1:7 opened the entire book on *yirʾaṯ YHWH*, and 31:30 lands on the exact same phrase to crown its *ʾĀlep*-to-*Tāw* acrostic hymn of excellence. Notice that charm and outer beauty are called *heḇel*—brief morning vapor—leaving reverence for the LORD as the only beauty that lasts.",
    grammarPoints: [
      {
        tag: "Canonical Inclusio · 1:7 ↔ 31:30",
        detail:
          "Proverbs 1:7 (**`יִרְאַת יְהוָה`**, **H3374**) and 31:30 (*yirʾaṯ-YHWH*, **H3373 + H3068**) lock all 31 chapters inside one unbroken theological frame.",
      },
      {
        tag: "Vapor Noun · Heḇel",
        detail:
          "**`הָבֶל` (*hāḇel*, H1892)** previews Ecclesiastes' signature keyword: outer beauty is not wicked, just brief like cold winter breath fading in seconds.",
      },
      {
        tag: "Acrostic Completeness · א → ת",
        detail:
          "Running across all 22 Hebrew letters (vv. 10–31), the hymn celebrates whole-life wisdom spanning home, market, generosity, and speech.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Whole-Book Inclusio of Proverbs (1:7 ↔ 31:30)",
      lines: [
        { tier: "A", indent: 0, ref: "Prov 1:7", text: "Book opens: **The fear of the LORD** (*yirʾaṯ YHWH*) is wisdom's cornerstone" },
        { tier: "B", indent: 1, ref: "Prov 8–9", text: "Lady Wisdom builds her house and calls all people to her feast" },
        { tier: "X", indent: 2, ref: "Prov 31:10–29", text: "Acrostic **א → ת**: Wisdom incarnated in daily courage, trade, & mercy", isPivot: true },
        { tier: "B′", indent: 1, ref: "Prov 31:26", text: "She opens her mouth with wisdom & *ḥesed* instruction (*tôrāh*)" },
        { tier: "A′", indent: 0, ref: "Prov 31:30", text: "Book closes: A woman **who fears the LORD** is to be praised!" },
      ],
      takeaway:
        "Lady Wisdom (Prov 1–9) does not float as an abstract idea—she walks right off the page in real flesh and blood in Proverbs 31.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Proverbs 31:30 to its accurate nuance.",
      pairs: [
        { left: "חֵן (ḥēn)", right: "Surface charm—explicitly labeled deceptive (*šeqer*)" },
        { left: "הֶבֶל (heḇel)", right: "Fleeting vapor/breath—brief, not evil" },
        { left: "יְרֵאַת־יְהוָה (yǝrēʾaṯ-YHWH)", right: "Enduring praise linking straight back to Prov 1:7" },
      ],
      explanation:
        "Spot on! Calling beauty *heḇel* does not despise it—it simply refuses to build identity on mist instead of lasting awe.",
    },
  },

  "sch-w7-pro-31-hayil": {
    focalVerse: { bookCode: "PRO", chapter: 31, verse: 10 },
    discoveryHook:
      "Rescue Proverbs 31:10 from timid domestic stereotypes by checking its Hebrew noun *ḥayil*. It is the exact battle-strength word used for Gideon the 'mighty warrior' and for Boaz in Ruth 2:1. Remarkably, only one woman in the entire Old Testament receives the exact title *ʾēšeṯ ḥayil*—Ruth in 3:11—and in traditional Hebrew Bible order, her book sits right after Proverbs 31.",
    grammarPoints: [
      {
        tag: "Valor Noun · ʾĒšeṯ Ḥayil",
        detail:
          "**`אֵשֶׁת־חַיִל` (*ʾēšeṯ-ḥayil*, H802 + H2428)** pairs 'woman' with 'valor, strength, military might, competence'—used of warriors, leaders, and Boaz (*gibbôr ḥayil*).",
      },
      {
        tag: "Rare Trade Words · v. 19",
        detail:
          "Verse 19 celebrates skilled textile craft using the OT hapax **`כִּישׁוֹר` (*kîšôr*, H3601)** ('distaff') alongside *pelek* ('spindle').",
      },
      {
        tag: "Fearless Joy · Wattisḥaq (v. 25)",
        detail:
          "Verse 25 declares **`וַתִּשְׂחַק`** ('she *laughs* at the days to come')—courageous confidence rooted in God rather than frantic worry.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Proverbs 31 & the Tanakh's Real-Life Biography (Ruth)",
      pairs: [
        {
          leftWord: "גִּבּוֹר חַיִל",
          leftTranslit: "gibbôr ḥayil (Ruth 2:1)",
          leftRoots: "H1368 / H2428",
          leftGloss: "Boaz: 'man of standing / valor'",
          rightWord: "אֵשֶׁת חַיִל",
          rightTranslit: "ʾēšeṯ ḥayil (Ruth 3:11)",
          rightRoots: "H802 / H2428",
          rightGloss: "Ruth: the only named 'woman of valor' in OT",
          relation: "Exact Match חַיִל",
        },
        {
          leftWord: "אֵשֶׁת־חַיִל",
          leftTranslit: "Prov 31:10–31",
          leftRoots: "H2428",
          leftGloss: "A–Z poetic portrait of valor",
          rightWord: "מְגִלַּת רוּת",
          rightTranslit: "Scroll of Ruth",
          rightRoots: "Tanakh Order",
          rightGloss: "Follows Prov 31 directly in Hebrew Bibles",
          relation: "Poem → Story",
        },
      ],
      takeaway:
        "In Jewish tradition, families chant this warrior-sage hymn at Friday Shabbat tables crying *Eshet Chayil!*—celebrating real-world strength and loyalty.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Proverbs 31:10 ribbon, tap the Hebrew military-valor noun ('noble character') that links this woman directly to Boaz and Ruth.",
      targetStrongs: "H2428",
      explanation:
        "Boom! **`חַיִל` (*ḥayil*, H2428)** transforms Proverbs 31 from a quiet chore list into a triumphant battle-hymn of competence, wisdom, and courage.",
    },
  },

  "sch-ecc-1-hevel": {
    focalVerse: { bookCode: "ECC", chapter: 1, verse: 2 },
    discoveryHook:
      "English translations flatten Ecclesiastes' signature word *heḇel* into gloomy words like 'meaningless' or 'vanity,' making the Teacher sound like a nihilist. Literally, *heḇel* simply means vapor, mist, or winter breath vanishing in cold air. Appearing 38 times in the book—and five times inside verse 2 alone—it warns that earthly life is fleeting and ungraspable, not worthless.",
    grammarPoints: [
      {
        tag: "Superlative Repetition · Hăḇēl Hăḇālîm",
        detail:
          "**`הֲבֵל הֲבָלִים` (*hăḇēl hăḇālîm*, H1892)** is Hebrew's construct superlative ('utmost vapor,' parallel to *Holy of Holies*), stacked twice for dramatic force.",
      },
      {
        tag: "Genesis 4 Name Link · Heḇel / Abel",
        detail:
          "Genesis 4 names Adam's second son **`הֶבֶל` (*Heḇel*, Abel)**—a brief breath of life cut short before its time.",
      },
      {
        tag: "Ledger Question · Yitrôn (v. 3)",
        detail:
          "Verse 3's **`יִתְרוֹן` (*yiṯrôn*, H3504)** asks what *net surplus* stays in your hands after death—not whether work brings joy today.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "hbl", meaning: "vapor, breath, fleeting breeze" },
      { language: "Arabic", term: "habāʾ", meaning: "fine drifting dust or mist in sunlight" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Ecclesiastes 1:2 ribbon, tap the repeating Hebrew noun that literally means 'vapor' or 'cold winter breath' (not 'meaningless').",
      targetStrongs: "H1892",
      explanation:
        "Yes! **`הֶבֶל` (*heḇel*, H1892)** pulses five times right in verse 2—reminding us life is wonderfully real yet fragile as morning mist.",
    },
  },

  "sch-w6-ecc-3-olam": {
    focalVerse: { bookCode: "ECC", chapter: 3, verse: 11 },
    discoveryHook:
      "Ecclesiastes 3:11 delivers one of the deepest Hebrew wordplays in all wisdom literature: God has set *hāʿōlām*—eternity—inside the human heart. Those exact three root consonants (`ʿ-l-m`) also spell *ʿālam*, meaning hidden or veiled. God wired us for endless longing while withholding the full blueprint, drawing mortals into humble trust and joy.",
    grammarPoints: [
      {
        tag: "Root Pun · ʿÔlām vs. ʿĀlam",
        detail:
          "**`הָעֹלָם` (*hāʿōlām*, H5769)** denotes both unending duration ('eternity') and—via homonym root *ʿālam* (**H5956**)—'mystery/obscurity,' explaining the next clause: 'yet they cannot fathom.'",
      },
      {
        tag: "Cosmic Symmetry · 28 Times (vv. 2–8)",
        detail:
          "Fourteen matched pairs equal 28 discrete 'times' (4 × 7), framing the entire span of human experience under God's sovereign clock.",
      },
      {
        tag: "Contrast With Vapor · v. 14",
        detail:
          "While human plans slip away like *heḇel*, v. 14 promises everything God does endures **`לְעוֹלָם` (*lǝʿōlām*)**—unchanged and eternal.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Double Brilliance of ע־ל־ם (Ecc 3:11)",
      pairs: [
        {
          leftWord: "עוֹלָם",
          leftTranslit: "ʿōlām",
          leftRoots: "H5769",
          leftGloss: "eternity, endless time",
          rightWord: "עָלַם",
          rightTranslit: "ʿālam",
          rightRoots: "H5956",
          rightGloss: "hidden, veiled from sight",
          relation: "Same root ע־ל־ם",
        },
        {
          leftWord: "עֵת (vv. 1–8)",
          leftTranslit: "ʿēṯ × 28",
          leftRoots: "H6256",
          leftGloss: "4 × 7 seasons allotted to mortals",
          rightWord: "לְעוֹלָם (v. 14)",
          rightTranslit: "lǝʿōlām",
          rightRoots: "H5769",
          rightGloss: "God's works endure untouched forever",
          relation: "Seasonal ↔ Eternal",
        },
      ],
      takeaway:
        "We crave eternity (*ʿōlām*) yet cannot see the whole timeline (*ʿālam*)—which is precisely why God invites humble awe in v. 14.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew word from Ecclesiastes 3:11 to its exact lexical facet.",
      pairs: [
        { left: "עוֹלָם (ʿōlām)", right: "Eternity / endless horizon planted in the soul" },
        { left: "עָלַם (ʿālam)", right: "Hidden / veiled mystery beyond full grasping" },
        { left: "לֵב (lēḇ)", right: "Heart — seat of mind, longing, and purpose" },
      ],
      explanation:
        "Beautiful insight! Both senses—eternal longing and humble limitation—vibrate right inside `הָעֹלָם`.",
    },
  },

  "sch-w7-ecc-12-creator": {
    focalVerse: { bookCode: "ECC", chapter: 12, verse: 1 },
    discoveryHook:
      "Ecclesiastes 12:1 hides a remarkable plural grammar gem: literally, 'Remember your *Creators*!' Hebrew uses the plural participle *bôrǝʾeḵā* as a plural of majesty—just like *ʾĔlōhîm*—to magnify God's incomparable splendor. What follows is the tenderest aging poem in ancient literature, gently reversing Genesis 2:7 as dust returns to dust and breath returns to God.",
    grammarPoints: [
      {
        tag: "Plural of Majesty · Bôrǝʾeḵā",
        detail:
          "**`בּוֹרְאֶיךָ` (*bôrǝʾeḵā*, H1254)** is a plural Qal participle with 2ms suffix—not polytheism, but majestic Hebrew grammar matching *ʾĔlōhîm* and *ʿōśāy* ('my Maker', Job 35:10).",
      },
      {
        tag: "Hapax Aging Terms · vv. 3–5",
        detail:
          "The aging allegory packs rare hapax legomena—including **`וּבָטְלוּ` (*ûḇāṭǝlû*, H988)** ('cease', v. 3), **`וְחַתְחַתִּים` (*ḥaṯḥattîm*, H2849)** ('dangers', v. 5), and **`הָאֲבִיּוֹנָה` (*ʾăḇîyônāh*, H35)** ('caper berry', v. 5).",
      },
      {
        tag: "Genesis 2:7 Reversed · v. 7",
        detail:
          "Verse 7 splits humanity gently back to its Genesis components: *ʿāpār* ('dust') to earth, and *rûaḥ* (**H7307**, 'spirit/breath') right back to God who gave it.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the Ecclesiastes 12:1 ribbon, tap the creation verb (formed here as a Hebrew plural of majesty) meaning 'your Creator.'",
      targetStrongs: "H1254",
      explanation:
        "Exact match! **`בָּרָא` (*bārāʾ*, H1254)** bookends life just as it opened Genesis 1:1—anchoring youth and old age in one majestic Maker.",
    },
  },

  "sch-w7-sng-2-dodi": {
    focalVerse: { bookCode: "SNG", chapter: 2, verse: 16 },
    discoveryHook:
      "In Song of Songs 2:16, Hebrew poetry seals love with a flawless mutual covenant formula: *dôḏî lî waʾănî lô*—my beloved is mine, and I am his. Notice the order: possession precedes surrender, mirroring God's own pledge to be Israel's God before asking for obedience. Even cooler, *dôḏî* shares its exact three consonants (`d-w-d`) with the royal name David.",
    grammarPoints: [
      {
        tag: "Mutual Covenant Formula · v. 16",
        detail:
          "**`דּוֹדִי לִי וַאֲנִי לוֹ` (*dôḏî lî waʾănî lô*, H1730 + H589)** forms a balanced reciprocal bond, echoing 'I will be your God, and you will be My people' (Exod 6:7; Jer 31:33).",
      },
      {
        tag: "Hapax Springtime Words · vv. 11–13",
        detail:
          "Verses 11–13 burst with rare springtime Hebrew: **`סְתָו` (*sǝṯāw*, H5638)** ('winter rain'), **`נִצָּנִים` (*niṣṣānîm*, H5339)** ('blossoms'), **`זָמִיר` (*zāmîr*, H2159)** ('singing/pruning'), and **`פַּגֶּיהָ` (*paggehā*, H6291)** ('early figs').",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "satwāʾ", meaning: "winter, rainy season" },
      { language: "Hebrew", term: "Dāwiḏ (d-w-d)", meaning: "beloved — shares exact consonants with *dôḏî*" },
    ],
    diagram: {
      kind: "wordplay",
      title: "Consonant Echo & Covenant Symmetry (Song 2:16)",
      pairs: [
        {
          leftWord: "דּוֹדִי",
          leftTranslit: "dôḏî",
          leftRoots: "ד־ו־ד · H1730",
          leftGloss: "my beloved",
          rightWord: "דָּוִד",
          rightTranslit: "Dāwiḏ",
          rightRoots: "ד־ו־ד · H1732",
          rightGloss: "David ('beloved')",
          relation: "Shared root ד־ו־ד",
        },
        {
          leftWord: "דּוֹדִי לִי",
          leftTranslit: "dôḏî lî",
          leftRoots: "v. 16a",
          leftGloss: "My beloved is **mine** (first)",
          rightWord: "וַאֲנִי לוֹ",
          rightTranslit: "waʾănî lô",
          rightRoots: "v. 16b",
          rightGloss: "and I am **his** (response)",
          relation: "Covenant Mirror",
        },
      ],
      takeaway:
        "True devotion always echoes grace in reverse order: first He gives Himself to us, then we gladly give ourselves to Him.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each rare Hebrew word from Song of Songs 2:11–16 to its literal image.",
      pairs: [
        { left: "דּוֹדִי (dôḏî)", right: "'My beloved' — shares root consonants with David" },
        { left: "סְתָו (sǝṯāw, hapax)", right: "Winter rainy season now over and gone" },
        { left: "פַּג (pag, hapax)", right: "Early green figs ripening in springtime" },
      ],
      explanation:
        "Spot on! Song 2 paints restored love as Eden blooming back to life after a long winter.",
    },
  },

  "sch-w6-sng-8-flame": {
    focalVerse: { bookCode: "SNG", chapter: 8, verse: 6 },
    discoveryHook:
      "The entire Song of Songs holds back one explosive divine syllable until its closing climax in 8:6: *šalhēḇeṯ-yāh*, literally a flame of Yah. Whether read as a Hebrew superlative or as fire sparked by God Himself, love steps straight onto the ring opposite Death and Sheol. Not even primeval floodwaters in verse 7 can drown it out.",
    grammarPoints: [
      {
        tag: "Climax Word · Šalhēḇeṯ-Yāh",
        detail:
          "**`שַׁלְהֶבֶתְיָה` (*šalhēḇeṯ-yāh*, H7957 + H3050)** occurs only 3× as *šalhēḇeṯ* (with the poetic ending `-yāh`, shortened form of YHWH, fused directly in Ben Asher's MT).",
      },
      {
        tag: "Ugaritic Myth Overturned",
        detail:
          "Ancient Canaanite poetry pictured *Mot* (Death) swallowing gods alive; here *ʾahăḇāh* ('love') stands equally fierce (**`עַזָּה`**) and refuses to be extinguished.",
      },
      {
        tag: "Chaos Waters · Mayim Rabbîm (v. 7)",
        detail:
          "Verse 7's **`מַיִם רַבִּים` (*mayim rabbîm*, H4325 + H7227)** invokes cosmic floodwaters, promising true covenant love cannot be drowned or bought.",
      },
    ],
    cognates: [
      { language: "Ugaritic", term: "mt (Mot)", meaning: "personified Death, insatiable underworld ruler" },
      { language: "Aramaic", term: "šlhbyt", meaning: "blazing flame (Šaphel-like causative of *lhb*)" },
    ],
    witnessCard: {
      verseRef: "Song 8:6",
      cruxTitle: "One Word ('Fiercest Blaze') vs. Two Words ('Flame of YAH')",
      columns: [
        {
          witness: "Ben Asher MT (Aleppo/Leningrad)",
          reading: "שַׁלְהֶבֶתְיָה",
          dir: "rtl",
          translation: "The flame of YAH / fiercest blaze of all.",
          note: "Writes *šalhēḇeṯ-yāh* as one single fused word—preserving the only explicit Yahwistic element in the whole Song!",
        },
        {
          witness: "Ben Naphtali / Some Heb MSS",
          reading: "שַׁלְהֶבֶת יָהּ",
          dir: "rtl",
          translation: "A flame of the LORD (YAH).",
          note: "Separates the divine short name *Yāh* with *mappîq*, highlighting love's origin in God Himself.",
        },
        {
          witness: "Septuagint (LXX)",
          reading: "φλόγες αὐτῆς",
          dir: "ltr",
          translation: "Its flames (omitting explicit 'YAH').",
          note: "Smooths the rare suffix into a simple possessive/superlative phrasing, losing the vivid divine spark.",
        },
      ],
      verdict:
        "Hebrew manuscripts preserve `-yāh` unmistakably—whether rendered as a divine superlative ('mightiest blaze') or theological source ('a flame lit by YAH Himself'), covenant love outlasts Death.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the Song of Songs 8:6 ribbon, tap the rare Hebrew noun ('fiercest blaze') that carries the divine ending `-yāh` in the Masoretic Text.",
      targetStrongs: "H7957",
      explanation:
        "Yes! **`שַׁלְהֶבֶת` (*šalhēḇeṯ*, H7957)** appears only 3× in the OT—capping the entire Song with love's unquenchable, God-lit blaze.",
    },
  },

  "sch-w6-1ki-8-name-theology": {
    focalVerse: { bookCode: "1KI", chapter: 8, verse: 29 },
    discoveryHook:
      "Ancient temple builders genuinely assumed stone walls could house their deity, yet Solomon demolishes that illusion right at his own dedication service. Using Hebrew's ultimate superlative, he admits the highest heaven of heavens cannot contain God. Instead, God anchors His *Šēm*—His Name—toward Jerusalem, staying utterly transcendent yet intimately attentive to prayer day and night.",
    grammarPoints: [
      {
        tag: "Superlative Construct · Šǝmê Haš-Šāmayim",
        detail:
          "Verse 27's **`שְׁמֵי הַשָּׁמַיִם` (*šǝmê haš-šāmayim*, H8064)** ('heavens of heavens') uses construct repetition to express the highest conceivable realm—still too small to hold God.",
      },
      {
        tag: "Name Theology · Šǝmî Šām",
        detail:
          "Echoing Deuteronomy 12, **`יִהְיֶה שְׁמִי שָׁם` (*yihyeh šǝmî šām*, H8034)** promises God's active reputation and covenant presence without shrinking Him inside masonry.",
      },
      {
        tag: "Divine-Only Verb · Sālaḥ (v. 30)",
        detail:
          "Verse 30's **`סָלַח` (*sālaḥ*, H5545)** ('forgive') never once takes a human subject anywhere in the Hebrew Bible—exclusively God's royal prerogative.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew theological phrase from 1 Kings 8:27–30 to its exact role.",
      pairs: [
        { left: "שְׁמֵי הַשָּׁמַיִם (v. 27)", right: "Superlative: even the highest heaven cannot contain God" },
        { left: "שְׁמִי שָׁם (v. 29)", right: "Name Theology: transcendent God attentively present" },
        { left: "סָלַח (sālaḥ, v. 30)", right: "Forgiveness verb reserved solely for God in the OT" },
      ],
      explanation:
        "Clear theology! Stephen later quotes this exact insight in Acts 7:48—God never gets trapped inside human-built boxes.",
    },
  },

  "sch-w7-1ki-8-foreigner": {
    focalVerse: { bookCode: "1KI", chapter: 8, verse: 41 },
    discoveryHook:
      "At Israel's grandest national holiday, Solomon reserves a striking prayer for *han-nokǝrî*—not a settled immigrant, but a total non-Israelite outsider arriving solely because of God's reputation. Solomon begs the LORD to answer everything that foreigner asks so all peoples of the earth will know His Name. Centuries before Jesus cleansed the Court of the Gentiles, the temple was dedicated as a house of prayer for all nations.",
    grammarPoints: [
      {
        tag: "Total Outsider · Han-Nokǝrî",
        detail:
          "**`הַנָּכְרִי` (*han-nokǝrî*, H5237)** contrasts sharply with *gēr* (resident alien living inside Israel), marking an unassimilated traveler drawn purely by hearing of *YHWH*'s Name (**H8034**).",
      },
      {
        tag: "Purpose Clause · Lǝmaʿan",
        detail:
          "Verse 43's **`לְמַעַן יֵדְעוּן` (*lǝmaʿan yēḏǝʿûn*)** reveals the mission goal: God answers outsider prayer *so that* every people group knows and fears His Name.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the 1 Kings 8:41 ribbon, tap the Hebrew adjective for a total non-Israelite outsider drawn from a distant land by God's Name.",
      targetStrongs: "H5237",
      explanation:
        "Exact hit! **`נָכְרִי` (*nokǝrî*, H5237)** leaves zero room for nationalist gatekeeping—Solomon expressly designed temple prayer to welcome outsiders.",
    },
  },

  "sch-1ki-19-demamah": {
    focalVerse: { bookCode: "1KI", chapter: 19, verse: 12 },
    discoveryHook:
      "Burned out and wishing for death, Elijah expects another dramatic Mount Carmel showdown of fire and thunder. God sends howling wind, earthquake, and blaze—and is absent from all three. Then arrives a haunting three-word Hebrew jewel, *qôl dǝmāmāh daqqāh*: literally a sound of sheer, fragile silence that instantly draws the prophet to the cave mouth.",
    grammarPoints: [
      {
        tag: "Rare Noun · Dǝmāmāh",
        detail:
          "**`דְּמָמָה` (*dǝmāmāh*, H1827)** appears only 3× in the entire Hebrew Bible (here, Job 4:16, and Ps 107:29), depicting hushed stillness or a breathless calm.",
      },
      {
        tag: "Delicate Adjective · Daqqāh",
        detail:
          "**`דַּקָּה` (*daqqāh*, H1851)** literally means 'thin, fine, crushed delicate' (used for powdery manna flakes in Exod 16:14)—far gentler than ordinary booming noise.",
      },
      {
        tag: "Fourfold Escalation",
        detail:
          "Three loud phenomena repeat the identical verdict *lōʾ bā-… YHWH* ('the LORD was not in the…'), clearing the stage for quiet whisper-presence.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Mount Horeb Manifestations (1 Ki 19:11–12)",
      rows: [
        { badge: "1 · Wind", ref: "v. 11", script: "רוּחַ גְּדוֹלָה", dir: "rtl", text: "Shattered rocks — yet *the LORD was NOT in the wind*", barWeight: 10 },
        { badge: "2 · Earthquake", ref: "v. 11", script: "רַעַשׁ", dir: "rtl", text: "Shook the mountain — yet *the LORD was NOT in the quake*", barWeight: 9 },
        { badge: "3 · Fire", ref: "v. 12", script: "אֵשׁ", dir: "rtl", text: "Roaring blaze — yet *the LORD was NOT in the fire*", barWeight: 8 },
        { badge: "4 · Silence ★", ref: "v. 12", script: "קוֹל דְּמָמָה דַקָּה", dir: "rtl", text: "**Sound of sheer silence** — Elijah immediately stepped out!", barWeight: 2 },
      ],
      takeaway:
        "The descending volume bars flip human expectations upside down: God often accomplishes His deepest healing through a fragile, hushed whisper.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "In the 1 Kings 19:12 ribbon, tap the ultra-rare Hebrew noun (only 3× in the OT) meaning 'stillness' or 'sheer silence.'",
      targetStrongs: "H1827",
      explanation:
        "Spot on! **`דְּמָמָה` (*dǝmāmāh*, H1827)** appears only three times in Scripture—teaching exhausted servants not to measure God's presence by decibels.",
    },
  },

  "sch-w7-2ki-2-double": {
    focalVerse: { bookCode: "2KI", chapter: 2, verse: 9 },
    discoveryHook:
      "Many readers assume Elisha greedily asks for twice Elijah's supernatural powers in 2 Kings 2:9. Deuteronomy 21:17 clears up the idiom immediately: *pî-šǝnayim* is Torah's legal term for the firstborn son's double inheritance share. Calling Elijah 'my father' and picking up his fallen mantle, Elisha humbly asks to carry on his mentor's prophetic calling as his legitimate heir.",
    grammarPoints: [
      {
        tag: "Torah Legal Idiom · Pî-Šǝnayim",
        detail:
          "**`פִּי־שְׁנַיִם` (*pî-šǝnayim*, H6310 + H8147)** literally reads 'mouth of two'—the exact inheritance formula of Deut 21:17 guaranteeing the eldest son responsibility over the household.",
      },
      {
        tag: "Mantle Succession · ʾAddereṯ (vv. 13–14)",
        detail:
          "Receiving the fallen hair cloak **`אַדֶּרֶת` (*ʾaddereṯ*, H155)** confirms succession—yet v. 14 asks for 'the LORD, the God of Elijah,' trusting the God rather than the garment.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each succession symbol in 2 Kings 2:9–14 to its true Old Testament meaning.",
      pairs: [
        { left: "פִּי־שְׁנַיִם (pî-šǝnayim)", right: "Firstborn heir's legal share (Deut 21:17)" },
        { left: "אַדֶּרֶת (ʾaddereṯ)", right: "Prophetic cloak symbolizing transferred office" },
        { left: "רוּחֲךָ (rûḥăḵā)", right: "Spirit empowering faithful continuation of ministry" },
      ],
      explanation:
        "Clear as crystal! Knowing Deuteronomy 21:17 turns apparent greed into tender filial devotion.",
    },
  },

  "sch-w7-2ki-6-eyes": {
    focalVerse: { bookCode: "2KI", chapter: 6, verse: 17 },
    discoveryHook:
      "When Aramean cavalry chokes the hills around Dothan, Elisha does not pray for God to dispatch emergency angels. He speaks three calm Hebrew words: *pǝqaḥ-nāʾ ʿēnāyw*, please open his eyes. The horses and chariots of fire were already encircling the ridge—the only deficit was the young servant's spiritual vision.",
    grammarPoints: [
      {
        tag: "Sensory Opening Verb · Pāqaḥ",
        detail:
          "**`פְּקַח` (*pǝqaḥ*, H6491)** occurs only 20× in the OT and almost exclusively describes opening eyes (or ears) to perceive an already-present reality—used twice inside v. 17.",
      },
      {
        tag: "Comparative Assurance · v. 16",
        detail:
          "Elisha's reassurance rests on **`רַבִּים`** ('*more* are with us', H7227)—the invisible heavenly host permanently outnumbers visible intimidation.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Hebrew word from 2 Kings 6:16–17 to its exact dramatic role.",
      pairs: [
        { left: "רַבִּים (rabbîm, v. 16)", right: "'More are with us' — heaven outnumbers foes" },
        { left: "פְּקַח (pǝqaḥ, v. 17)", right: "Open eyes to perceive already-present reality" },
        { left: "רֶכֶב אֵשׁ (reḵeḇ ʾēš, v. 17)", right: "Chariots of fire already encircling Dothan" },
      ],
      explanation:
        "Yes! **`פָּקַח` (*pāqaḥ*, H6491)** echoes Genesis 21:19 (Hagar's well) and Isaiah 35:5—proving rescue is often already standing right beside us.",
    },
  },

  "sch-2ch-7-kana": {
    focalVerse: { bookCode: "2CH", chapter: 7, verse: 14 },
    discoveryHook:
      "Modern slogans often rip 2 Chronicles 7:14 straight out of verse 13, which specifically addresses covenant Israel enduring drought, locusts, or plague. Still, the verse reveals God's timeless pattern for restoration. Four turning verbs—starting with the Niphal *kānaʿ*, bending low in humility—meet three swift divine answers: I will hear, I will forgive, and I will heal.",
    grammarPoints: [
      {
        tag: "Niphal Humility · Yikkānǝʿû",
        detail:
          "**`וְיִכָּנְעוּ` (*wǝyikkānǝʿû*, H3665)** literally means 'bend the knee / bring oneself low'—a favorite Chronicles repentance word (2 Chr 12:7; 33:12).",
      },
      {
        tag: "Divine Trio · Hear, Forgive, Heal",
        detail:
          "God answers with three covenant verbs: *šāmaʿ* (**H8085**, hear), divine-only *sālaḥ* (**H5545**, forgive), and *rāpaʾ* (**H7495**, heal).",
      },
      {
        tag: "Context Guardrail · v. 13 & v. 15",
        detail:
          "Verse 13 names classic covenant curses (Lev 26 / Deut 28), while v. 15 promises open eyes and attentive ears to prayers lifted toward the sanctuary.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Four Human Turning Verbs → Three Divine Answers (2 Chr 7:14)",
      lines: [
        { tier: "1", indent: 0, ref: "v. 14a", text: "**Humble themselves** (*yikkānǝʿû*) — bend the stiff knee low" },
        { tier: "2", indent: 1, ref: "v. 14a", text: "**Pray** (*yiṯpallǝlû*) — plead directly with covenant mercy" },
        { tier: "3", indent: 2, ref: "v. 14a", text: "**Seek My face** (*yǝḇaqšû pānay*) — pursue God, not just relief" },
        { tier: "4", indent: 3, ref: "v. 14a", text: "**Turn from wicked ways** (*yāšuḇû*) — concrete directional shift", isPivot: true },
        { tier: "A", indent: 2, ref: "v. 14b", text: "I will **HEAR** from heaven (*ʾešmaʿ*)" },
        { tier: "B", indent: 1, ref: "v. 14b", text: "I will **FORGIVE** their sin (*ʾeslaḥ* — divine-only verb)" },
        { tier: "C", indent: 0, ref: "v. 14b", text: "I will **HEAL** their land (*ʾerpāʾ*)" },
      ],
      takeaway:
        "Genuine humility is never shallow lip service: the four turning verbs pivot on concrete repentance and open the floodgates to divine healing.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Hebrew verb from 2 Chronicles 7:14 to its precise grammatical sense.",
      pairs: [
        { left: "יִכָּנְעוּ (kānaʿ)", right: "Humble themselves — bend the stiff knee low" },
        { left: "יִתְפַּלְלוּ (pālal)", right: "Pray / intercede (Hithpael stem)" },
        { left: "יָשֻׁבוּ (šûḇ)", right: "Turn back physically from wicked ways" },
        { left: "אֶסְלַח (sālaḥ)", right: "Forgive — reserved exclusively for God in OT" },
      ],
      explanation:
        "Outstanding! Reading 7:14 alongside vv. 13 and 15 honors its Israelite covenant context while spotlighting God's unchanging mercy.",
    },
  },

  "sch-w7-2ch-7-kana": {
    focalVerse: { bookCode: "2CH", chapter: 7, verse: 14 },
    discoveryHook:
      "Chronicles was first read by fragile post-exilic Jews wondering whether past rebellion had slammed God's door shut forever. Right inside the temple dedication answer, God directs His promise straight to *ʿammî*—My people—never to distant unbelieving nations. Starting with Niphal *yikkānǝʿû*, true humility repeatedly reopens the path to forgiveness and healing.",
    grammarPoints: [
      {
        tag: "Covenant Audience · ʿAmmî",
        detail:
          "**`עַמִּי` (*ʿammî*, H5971)** ('My people who are called by My Name') specifies God's own covenant community—guarding against turning this verse into a generic civic slogan.",
      },
      {
        tag: "Hithpael Prayer · Yiṯpallǝlû",
        detail:
          "**`וְיִתְפַּלְלוּ` (*wǝyiṯpallǝlû*, H6419)** appears in the reflexive Hithpael stem, conveying earnest self-examination and intercession before the LORD.",
      },
      {
        tag: "Post-Exilic Hope · Restoration Root",
        detail:
          "Throughout Chronicles, *kānaʿ* (**H3665**) rescues even notorious kings like Rehoboam (12:7) and Manasseh (33:12), proving humility never comes too late.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "In the 2 Chronicles 7:14 ribbon, tap the Niphal Hebrew verb ('humble themselves') that literally pictures bending a stiff knee low.",
      targetStrongs: "H3665",
      explanation:
        "Well spotted! **`כָּנַע` (*kānaʿ*, H3665)** is Chronicles' signature key to restoration—the exact posture that reopened mercy even for Manasseh in 2 Chr 33:12.",
    },
  },
};
