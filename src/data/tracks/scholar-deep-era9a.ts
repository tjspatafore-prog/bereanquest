import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 9a: Gospels Part 1
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew, Aramaic & Greek unpacking,
 * inline companion BSB Scriptures, ancient-world & manuscript depth, Christian faith
 * synthesis, and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_9A: Record<string, ScholarDeepUpgrade> = {
  "sch-jhn-1-logos": {
    scopeKind: "macro-context",
    scopeSummary:
      "We trace the full eighteen-verse arc of John's Prologue because its concentric chiastic design carries Genesis 1:1's eternal Word step by step into fragile human flesh and Tabernacle glory.",
    discoveryHook:
      "Read John 1:1–18 in Greek and you hear three worlds harmonizing inside a single hymn: Moses opening Genesis 1:1, Jewish Wisdom stepping beside God at creation, and Greek listeners recognizing Logos as the rational order holding reality together. John quietly fuses all three, then detonates every philosophical expectation in verse 14. In Stoic thought, Logos never bled, wept, or got tired; John insists that the eternal Word—who existed continuously before time—pitched a real human tent right down the street from us.",
    wordUnpacking: [
      {
        heading: "En Archē Ēn vs. Egeneto: The Ontological Line",
        originalScript: "ἐν ἀρχῇ ἦν … ἐγένετο",
        dir: "ltr",
        translit: "en archē ēn … egeneto",
        strongs: "G1510",
        lens: "grammar",
        body: "John builds his opening ontology on two sharp verb choices. Across verses 1–2, the Logos simply ēn (imperfect of eimi, G1510)—continuous, unbounded existence already in progress before Genesis 1:1's archē ('beginning', G746) even ticked its first second. The moment creation enters in verse 3, John flips straight to egeneto (aorist of ginomai, G1096)—'came into being.' Nothing created crosses that line, and the Word never falls onto the created side. Then verse 14 creates a deliberate theological shockwave by attaching egeneto to the Logos Himself: 'the Word became (egeneto) flesh'—entering history cleanly without ceasing to be who He always was.",
      },
      {
        heading: "Pros Ton Theon & Theos Ēn Ho Logos: Word Order Guards the Trinity",
        originalScript: "πρὸς τὸν θεόν … θεὸς ἦν ὁ λόγος",
        dir: "ltr",
        translit: "pros ton theon … theos ēn ho logos",
        strongs: "G2316",
        lens: "grammar",
        body: "Greek word order carries precision English easily blurs. In verse 1b, pros ton theon places the Word face-to-face in eternal relational communion with the Father (distinguished by the definite article ton). In verse 1c, John writes theos ēn ho logos: ho logos carries the article, marking it as the grammatical subject, while predicate nominative theos (G2316) stands fronted before the verb without an article. Far from saying 'a god' (which would misread anarthrous pre-verbal predicate syntax, often called Colwell's/qualitative usage), John asserts that everything essential to being God belongs fully to the Word—without collapsing the Word into the Father.",
      },
      {
        heading: "Logos: Genesis Speech Meets Jewish Wisdom",
        originalScript: "ὁ λόγος",
        dir: "ltr",
        translit: "ho logos",
        strongs: "G3056",
        lens: "canonical-echo",
        body: "Greek philosophers used logos (G3056) for impersonal cosmic reason, yet John's primary roots run straight through Hebrew Scripture. Genesis 1 repeatedly creates by spoken dāḇār ('word'); Psalm 33:6 declares 'By the word of the LORD the heavens were made'; Proverbs 8:22–31 pictures Wisdom delighting beside God before earth's foundations; and Aramaic targums frequently spoke of the Memra ('Word') performing God's personal rescue. John hands both Jewish and Gentile readers one unmistakable bridge: the creative Mind and spoken Voice of Israel's God has a face and a heartbeat.",
      },
      {
        heading: "Sarx, Eskēnōsen & Charis Kai Alētheia: Living Tabernacle",
        originalScript: "σὰρξ ἐγένετο καὶ ἐσκήνωσεν",
        dir: "ltr",
        translit: "sarx egeneto kai eskēnōsen",
        strongs: "G4637",
        lens: "canonical-echo",
        body: "Instead of polite sōma ('body'), John drops the blunt noun sarx ('flesh', G4561)—insisting on real, fragile, mortal humanity. Immediately afterward, eskēnōsen (G4637, 'pitched His tent / tabernacled') echoes the exact Hebrew consonant triad š-k-n behind miškān (Tabernacle) and Shekinah dwelling glory. Watch Exodus 34:6 arrive right behind it: 'full of grace (charis, G5485) and truth (alētheia, G225)' translates Yahweh's covenant pairing ḥeseḏ wǝʾĕmeṯ ('steadfast love and faithfulness'), while doxa ('glory', G1391) replaces Sinai's cloud with the radiant face of Jesus.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 1:1–5",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 1,
        endVerse: 5,
        role: "Creation Template",
        insight:
          "John mirrors Genesis 1's opening words, spoken creative power, and light overcoming darkness—framing the Incarnation as the inauguration of God's new creation.",
      },
      {
        ref: "Exodus 33:18–22",
        bookCode: "EXO",
        chapter: 33,
        startVerse: 18,
        endVerse: 22,
        role: "Hidden Glory",
        insight:
          "Moses begs to see God's glory yet can only stand sheltered in the cleft of the rock—setting up John 1:14 and 1:18 where unveiled glory finally steps into human view.",
      },
      {
        ref: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        role: "Covenant Pairing",
        insight:
          "Yahweh's self-declaration 'abounding in loving devotion and faithfulness' stands directly behind John's 'full of grace and truth'—with the Son embodying what Moses only heard.",
      },
      {
        ref: "Proverbs 8:22–31",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 22,
        endVerse: 31,
        role: "Wisdom Echo",
        insight:
          "Personified Wisdom delights beside the Creator before the seas were formed, anticipating John's portrait of the eternal Word actively shaping all things and rejoicing with humanity.",
      },
    ],
    ancientWorldDepth: {
      headline: "Speaking Across Synagogue and Hellenistic Agora",
      body: "Writing from Ephesus—a cosmopolitan crossroads crowned by the Temple of Artemis and steeped in Stoic, Platonist, and Philonic thought—John engages both audiences without surrendering Hebrew monotheism. Philo of Alexandria had already spoken of a mediating Logos, yet Hellenistic philosophy treated matter as inferior and flesh as a prison to escape. John refuses that split completely. By declaring 'the Word became flesh and tabernacled among us,' the Prologue honors the goodness of Genesis creation, answers Second Temple longing for God's returning glory (cf. Ezekiel 43:1–7), and places the entire sanctuary of Israel inside one Galilean carpenter.",
    },
    faithSignificance: {
      headline: "The Invisible God Never Sent a Memo—He Moved Into the Neighborhood",
      gospelConnection:
        "John's chiastic Prologue folds directly onto verses 12–13 as its pastoral heart: the eternal Word became vulnerable flesh so that anyone receiving Him might be born of God—not through bloodline, grit, or religious pedigree, but through free adoption overflowing with 'grace upon grace' (v. 16).",
      whyItMatters:
        "When suffering hits, abstract theories about a distant deity evaporate. John 1:14 anchors Christian hope in history and flesh: the Maker of galaxies actually wore human skin, knew hunger and tears, and bore the light that no darkness—personal, political, or cosmic—can ever switch off.",
      livingApplication:
        "Read John 1:1–18 aloud slowly this week and pause at 'tabernacled among us.' Bring one ordinary, unpolished piece of your week—fatigue, grief, or a messy conversation—directly into Christ's presence, trusting He never flinches at real human flesh.",
    },
    quiz: [
      {
        prompt:
          "How does the verb shift between ēn (G1510) and egeneto (G1096) in John 1:1–3 and 1:14 shape Johannine Christology?",
        options: [
          "It positions the Logos as the first-born heavenly mediator preceding physical creation",
          "It contrasts eternal being with coming into being, marking real entry into flesh",
          "It reflects loose narrative tense alternation common in spoken Galilean Aramaic",
          "It implies the eternal Word suspended divine nature throughout His earthly sojourn",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "John 1:1–3, 14",
        explanation:
          "Imperfect ēn (G1510) expresses eternal, uncreated existence, while aorist egeneto (G1096) marks created origin—making 'the Word became (egeneto) flesh' in v. 14 a deliberate miracle of deity entering history.",
      },
      {
        prompt:
          "Which Old Testament pairing stands directly behind John 1:14's phrase 'full of grace and truth' (charis kai alētheia)?",
        options: [
          "Jacob's nighttime ladder vision and consecrated stone pillar recorded at Bethel",
          "The twin hammered silver trumpets guiding Israel's desert camp through Numbers",
          "Yahweh's Sinai self-declaration of loving devotion and enduring faithfulness",
          "Elijah's fire-answering covenant contest atop Mount Carmel recorded in Kings",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Exod 34:6–7",
        explanation:
          "Right after 'tabernacled' (eskēnōsen) echoes the wilderness sanctuary, John 1:14 invokes Moses' Sinai revelation in Exodus 34:6–7 where Yahweh proclaimed ḥeseḏ wǝʾĕmeṯ ('loving devotion and faithfulness').",
      },
      {
        prompt:
          "Why does Greek word order in John 1:1c (theos ēn ho logos) guard both full deity and distinct personhood?",
        options: [
          "Fronted anarthrous theos marks qualitative deity without collapsing distinct Persons",
          "Omitting the definite article classifies the Word as a secondary divine envoy",
          "Fronting theos implies the Father later assumed the title Word after Easter",
          "Flexible word order in Koine Greek serves purely stylistic rhythm in prologues",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "John 1:1",
        explanation:
          "In John 1:1c (theos ēn ho logos), the article marks ho logos as subject while pre-verbal anarthrous theos identifies qualitative divine essence—distinguishing the Word from ton theon (v. 1b) while affirming full shared deity.",
      },
    ],
    godCharacterRecap: {
      headline: "The Eternal Creator Pitched His Tent Right Beside Fragile Humans.",
      attributes: ["Uncreated Word", "Face-to-Face", "Tabernacling Glory", "Grace-&-Truth"],
      summary:
        "From Genesis 1's opening breath to a flesh-and-blood life in Galilee, John's Prologue unveils the unquenchable Light who stepped into our neighborhood to make us God's own children.",
    },
    reflectionPrompt:
      "Where in your own thinking do you subtly treat God as distant theory rather than the Word who gladly moved into fragile human flesh?",
  },

  "sch-jhn-1-monogenes": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside John 1:14 and 1:18 because one startling textual variant in our earliest papyri—and the Greek ancestor of 'exegesis'—seal the entire Prologue as a direct unveiling of the Father.",
    discoveryHook:
      "At the closing breath of John's Prologue sits a sentence so bold that later copyists instinctively softened it. Turn to our earliest surviving Greek papyri—P66 and P75, copied around AD 175–225—alongside Codex Sinaiticus and Codex Vaticanus, and John 1:18 does not stop at 'the only Son.' It reads monogenēs theos: 'the one-and-only God, who is at the Father's side.' Then John lands his final verb, exēgēsato—the exact Greek root of English 'exegesis'—declaring that Jesus has literally unfolded, interpreted, and narrated the invisible Father right in front of our eyes.",
    wordUnpacking: [
      {
        heading: "Monogenēs: 'Unique / One-of-a-Kind,' Not 'Created'",
        originalScript: "μονογενὴς θεός",
        dir: "ltr",
        translit: "monogenēs theos",
        strongs: "G3439",
        lens: "grammar",
        body: "Centuries of English ears heard 'only begotten' and wrongly assumed monogenēs (G3439) taught a biological or temporal starting point. Actually, the suffix derives from genos ('kind, class'), not gennaō ('beget'), yielding 'unique, one-and-only, peerless in kind.' In the Septuagint, monogenēs translates Hebrew yāḥîḏ—used for Jephthah's lone daughter (Judges 11:34) and echoed when God calls Isaac Abraham's 'only' (beloved, cherished) son in Genesis 22:2, even though Ishmael was already alive. Hebrews 11:17 explicitly calls Isaac Abraham's monogenēs. John applies that uniqueness straight to deity itself in 1:18.",
      },
      {
        heading: "Textual Crux: Earliest Papyri vs. Later Harmonization",
        originalScript: "θεός vs. ὁ υἱός",
        dir: "ltr",
        translit: "theos vs. ho huios",
        strongs: "G5207",
        lens: "structure",
        body: "Most textual critics apply two core principles here: earlier diverse witnesses and lectio difficilior ('the harder reading is more likely original'). Monogenēs theos stands in P66, P75, Sinaiticus, Vaticanus, and early Syriac, whereas ho monogenēs huios ('the one-and-only Son', G5207) dominates later Byzantine manuscripts. Scribes deeply familiar with John 3:16 and 3:18 had an obvious reason to conform an unusual phrase ('only-unique God') toward 'only Son,' whereas no scribe would accidentally turn clear 'Son' into startling 'God.' That harder reading also snaps a majestic bookend onto John 1:1c's theos ēn ho logos.",
      },
      {
        heading: "Eis Ton Kolpon: Dining-Table Intimacy",
        originalScript: "εἰς τὸν κόλπον τοῦ πατρός",
        dir: "ltr",
        translit: "eis ton kolpon tou patros",
        strongs: "G2859",
        lens: "canonical-echo",
        body: "Notice John's warm spatial picture: eis ton kolpon ('into the bosom/lap/side', G2859) of the Father (patēr, G3962). In the first-century Mediterranean world, reclining banquet guests rested near their host's chest as the place of highest honor and unguarded confidence—the exact posture John himself holds beside Jesus at the Last Supper in John 13:23. Notice too the dynamic preposition eis ('into, toward'), hinting at eternal movement of love between Son and Father rather than cold static distance.",
      },
      {
        heading: "Exēgēsato: Jesus as the Father's Living Exegesis",
        originalScript: "ἐκεῖνος ἐξηγήσατο",
        dir: "ltr",
        translit: "ekeinos exēgēsato",
        strongs: "G1834",
        lens: "grammar",
        body: "The final two words pack electric precision. Emphatic pronoun ekeinos ('that very One—He Himself') governs aorist middle verb exēgēsato (from exēgeomai, G1834), literally 'to lead out, recount in full, unfold, interpret.' Classical Greek used it for priests interpreting sacred oracles or historians laying out complex events cleanly. Remarkably, John omits a stated direct object—leaving the verb hanging wide open like a canvas: 'No one has ever seen God; the one-and-only God has exegeted Him completely.'",
      },
    ],
    companionScriptures: [
      {
        ref: "John 1:14–18",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 18,
        role: "Prologue Climax",
        insight:
          "Read uninterrupted, v. 14's 'glory as of the one and only' leads directly into v. 16's overflowing grace and v. 18's final unveiling of the unseen Father.",
      },
      {
        ref: "John 13:23–25",
        bookCode: "JHN",
        chapter: 13,
        startVerse: 23,
        endVerse: 25,
        role: "Shared Idiom",
        insight:
          "The beloved disciple reclines 'at Jesus' side' (en tō kolpō)—replaying the exact bosom-intimacy noun from 1:18 so readers grasp closeness before asking tough questions.",
      },
      {
        ref: "John 14:8–9",
        bookCode: "JHN",
        chapter: 14,
        startVerse: 8,
        endVerse: 9,
        role: "Living Answer",
        insight:
          "When Philip begs 'Show us the Father,' Jesus answers directly out of 1:18: 'Anyone who has seen Me has seen the Father.'",
      },
      {
        ref: "Hebrews 1:1–3",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Canonical Witness",
        insight:
          "Hebrews independently echoes John's verdict: fragments spoke through prophets, yet the Son is the exact imprint (charaktēr) of God's very nature.",
      },
    ],
    ancientWorldDepth: {
      headline: "Second-Century Papyri in the Dry Sands of Egypt",
      body: "Until the mid-twentieth century, skeptics routinely dated John's Gospel well into the late second century and questioned whether early Christians confessed Christ's full deity. Discoveries from Egypt's Bodmer collection—especially P66 (c. AD 200) and P75 (c. AD 175–225)—transformed textual criticism overnight. Both codices preserve John 1:18's monogenēs theos decades before Constantine or the Council of Nicaea (AD 325). High Christology was not invented by imperial bishops; it already glowed inside fragile papyrus sheets copied quietly by persecuted believers along the Nile.",
    },
    faithSignificance: {
      headline: "There Is No Un-Christlike God Hiding Behind Jesus' Back",
      gospelConnection:
        "If Jesus is literally the Father's living exegesis, then Calvary, compassion toward outcasts, and relentless pursuit of lost sinners are not exceptions to God's stern character—they are the clearest translation of God's heart ever rendered in human history.",
      whyItMatters:
        "Every distorted caricature of God—as capricious tyrant, absent landlord, or grumpy accountant waiting to catch mistakes—collapses against John 1:18. You never need to guess what the invisible Father thinks of you when His one-and-only Son stepped close enough to narrate Him in full.",
      livingApplication:
        "Next time anxious thoughts paint God as cold or impatient, pause and do 'Christ-centered exegesis': read one short scene of Jesus healing, listening, or forgiving, and let that moment interpret the unseen Father's disposition toward you today.",
    },
    quiz: [
      {
        prompt:
          "Why do most textual critics prefer monogenēs theos ('one-and-only God') over ho monogenēs huios ('one-and-only Son') in John 1:18?",
        options: [
          "Only late medieval minuscule copies preserve the noun Son anywhere inside John",
          "Early diverse papyri back it, and the harder reading bookends John's opening line",
          "Standard Koine usage avoids pairing the noun Son with spatial directional phrases",
          "Early Alexandrian scribes regularly replaced Son with God in miracle narratives",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "John 1:1, 18",
        explanation:
          "Monogenēs theos stands in early diverse witnesses (P66, P75, Sinaiticus, Vaticanus, early Syriac) and is the harder reading (lectio difficilior) forming a majestic bookend with John 1:1c; scribes tended to harmonize unusual wording toward familiar 'only Son' (John 3:16).",
      },
      {
        prompt:
          "How does Hebrews 11:17's use of monogenēs for Isaac clarify its meaning in John 1:14 and 1:18?",
        options: [
          "It confirms the adjective strictly denotes an only biological descendant ever born",
          "It implies Isaac held seniority over Ishmael within the earlier Genesis narrative",
          "It marks unique, peerless covenant status rather than temporal origin or creation",
          "It confines the term's legitimate theological range to patriarchal narrative prose",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Gen 22:2; Heb 11:17",
        explanation:
          "Because Abraham also fathered Ishmael, calling Isaac monogenēs (Hebrews 11:17, reflecting Hebrew yāḥîḏ in Genesis 22:2) confirms the word signifies peerless uniqueness and beloved status rather than 'created first.'",
      },
      {
        prompt:
          "What image links John 1:18's phrase eis ton kolpon ('at the Father's side') to John 13:23?",
        options: [
          "An armed imperial sentinel posted silently outside a marble throne chamber",
          "A dedicated temple scribe transcribing Torah scrolls beside an oil lamp",
          "A Galilean fisherman repairing torn linen nets along the lakeside shore",
          "An honored guest reclining close beside the host's chest at a shared meal",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "John 13:23–25",
        explanation:
          "John intentionally echoes the banquet-table posture eis ton kolpon / en tō kolpō ('into/at the bosom', G2859, John 13:23–25) to convey closest trust and unguarded fellowship between Son and Father.",
      },
    ],
    godCharacterRecap: {
      headline: "Jesus Is the Living Exegesis of the Invisible Father's Heart.",
      attributes: ["Peerless God", "Intimately Close", "Truthful Narrator", "Fully Revealed"],
      summary:
        "Pinned cleanly in our earliest papyri, John 1:18 closes the Prologue with an unshakeable anchor: no one has ever seen God, yet the unique One in the Father's embrace has unfolded Him in full.",
    },
    reflectionPrompt:
      "What outdated or fearful picture of God needs to be corrected today by letting Jesus serve as the Father's true exegesis?",
  },

  "sch-w6-luk-1-prologue": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside Luke's four-verse opening because all 42 Greek words form one classical periodic sentence modeled on top Mediterranean historians—anchoring Christian faith in checked eyewitness history.",
    discoveryHook:
      "Open the Gospel of Luke in Greek and the register shifts immediately. Whereas Mark sprints in punchy street Koine, Luke greets his reader with a single, meticulously balanced 42-word classical periodic sentence worthy of Thucydides, Herodotus, or Josephus. Then, right at verse 5, Luke smoothly drops into Septuagint-flavored Biblical Greek like a symphony moving from polished chamber prelude straight into an ancient Israelite psalm. That deliberate craftsmanship sends an unmistakable message before a single angel appears: this story is neither myth nor pious rumor—it is investigated history.",
    wordUnpacking: [
      {
        heading: "Diēgēsis & Peplērophorēmenōn: Ordered Account of Fulfilled Events",
        originalScript: "διήγησιν … πεπληροφορημένων",
        dir: "ltr",
        translit: "diēgēsin … peplērophorēmenōn",
        strongs: "G1335",
        lens: "grammar",
        body: "Luke opens by noting that many had already undertaken to draw up a diēgēsis (G1335)—not a loose anthology of sayings, but a structured, literary historical narrative. Next sits a loaded perfect passive participle: peplērophorēmenōn (from plērophoreō, G4135). The word carries two rich, harmonious nuances: events 'fully accomplished / fulfilled' inside God's scriptural plan (echoing Luke's recurring theme of prophecy reaching completion), and matters 'fully assured / firmly established' among the believing community. Right from line one, history and fulfillment interlock.",
      },
      {
        heading: "Autoptai: The Greek Ancestor of 'Autopsy'",
        originalScript: "οἱ ἀπʼ ἀρχῆς αὐτόπται",
        dir: "ltr",
        translit: "hoi ap’ archēs autoptai",
        strongs: "G845",
        lens: "grammar",
        body: "Ancient historians like Polybius prized living eyewitnesses above secondhand chronicles. Luke chooses the exact professional credential: autoptai (G845)—compounded from autos ('self') and optomai ('see'), giving English its investigative term 'autopsy,' literally 'seeing with one's own eyes.' Notice these witnesses were not distant ivory-tower theorists; they stood present ap’ archēs ('from the beginning') and became hypēretai tou logou ('servants/stewards of the word'). That pairing guards eyewitness testimony against both invented legend and reckless exaggeration.",
      },
      {
        heading: "Parēkolouthēkoti Akribōs: Tracking Sources Closely",
        originalScript: "παρηκολουθηκότι ἄνωθεν πᾶσιν ἀκριβῶς",
        dir: "ltr",
        translit: "parēkolouthēkoti anōthen pasin akribōs",
        strongs: "G199",
        lens: "structure",
        body: "Luke steps forward briefly using the modest dative participle parēkolouthēkoti (G3877)—picturing a careful investigator walking closely beside events and checking every source thoroughly. He modifies it with three stacked adverbs/modifiers: anōthen ('from the very top/beginning'), pasin ('all of them'), and akribōs ('accurately, painstakingly', G199). Rather than merely copying hearsay, Luke promises to write kathexēs—'in orderly sequence' (whether chronological or thematic), crafting a dependable narrative across both Luke and Acts.",
      },
      {
        heading: "Kratiste Theophile & Asphaleia: Standing on Unshakeable Footing",
        originalScript: "κράτιστε Θεόφιλε … τὴν ἀσφάλειαν",
        dir: "ltr",
        translit: "kratiste Theophile … tēn asphaleian",
        strongs: "G803",
        lens: "canonical-echo",
        body: "Luke dedicates his two-volume work to kratiste Theophile ('most excellent Theophilus', G2903)—the exact formal honorific Luke later uses for Roman governors Felix and Festus (Acts 23:26; 26:25), suggesting a real high-ranking patron (though his name also warmly means 'lover of God'). Then Luke places his grand purpose right on the final word of the period: asphaleia (G803, from a- 'not' + sphallō 'trip/fall'). Epignōs (G1921, 'come to know deeply') plus asphaleia means Luke's painstaking scholarship exists so believers can stand without stumbling.",
      },
    ],
    companionScriptures: [
      {
        ref: "Acts 1:1–3",
        bookCode: "ACT",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Volume Two Link",
        insight:
          "Luke re-addresses Theophilus in Acts 1:1, binding Jesus' earthly ministry and the Spirit-led mission of the church into one seamless historical record anchored in 'many convincing proofs.'",
      },
      {
        ref: "Acts 26:24–26",
        bookCode: "ACT",
        chapter: 26,
        startVerse: 24,
        endVerse: 26,
        role: "Public History",
        insight:
          "Addressing Governor Festus with the exact honorific kratiste, Paul appeals to publicly verifiable events: 'none of this was done in a corner.'",
      },
      {
        ref: "1 Corinthians 15:3–8",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 3,
        endVerse: 8,
        role: "Living Witnesses",
        insight:
          "Paul likewise invites skeptical readers to double-check living eyewitnesses—most of the five hundred were still alive when he penned the letter.",
      },
      {
        ref: "2 Peter 1:16",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 16,
        endVerse: 16,
        role: "No Myths",
        insight:
          "Peter draws the same razor line against fabricated fables: 'we did not follow cleverly devised stories… we were eyewitnesses of His majesty.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Classical Historiography Meets Second-Temple Publishing",
      body: "Prefaces like Luke 1:1–4 followed crisp Greco-Roman literary conventions found in Polybius' Histories, Josephus' Against Apion, and medical treatises (notably Dioscorides' De Materia Medica, written around the exact same decades by a Greek physician using strikingly similar vocabulary like akribōs and diēgēsis). Ancient book rolls rarely carried author bios on the cover; instead, a polished preface to an influential patron—who often financed copying and circulation—established intellectual credibility immediately. Yet notice Luke's quiet humility: unlike Josephus boasting of his own pedigree, Luke never even prints his own name, keeping the spotlight strictly on the eyewitnesses and the Word.",
    },
    faithSignificance: {
      headline: "Christian Faith Never Asks You to Park Your Mind at the Door",
      gospelConnection:
        "Luke honors truth as part of worship. God did not float a mystical myth safely above human geography; He entered Caesar's census, Pilate's courtyard, and Jerusalem's streets—so the Gospel invites honest cross-examination and points every question toward the risen Christ.",
      whyItMatters:
        "Many thoughtful learners quietly absorb the caricature that faith means shutting your eyes and hoping hard. Luke 1:4 demolishes that false choice: careful historical inquiry (akribōs) and deep spiritual assurance (asphaleia) are partners, not enemies.",
      livingApplication:
        "Write down one honest question you have carried about Scripture, history, or the Gospels instead of pushing it underground. Study it like Luke—checking primary text, context, and eyewitness testimony—and ask God to build sturdy asphaleia right where doubt felt shaky.",
    },
    quiz: [
      {
        prompt:
          "What does Luke's placement of asphaleia (G803) as the emphatic final word of his 42-word prologue reveal about his goal?",
        options: [
          "He aimed chiefly to rival contemporary Greco-Roman epic poets in rhetorical flourish",
          "He wanted Theophilus to stand on sturdy certainty regarding what he had learned",
          "He intended to veil sensitive political details beneath literary periodic elegance",
          "He implied mature devotion should rise above historical cross-checking of sources",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Luke 1:4",
        explanation:
          "Literally meaning 'un-trippable footing' (from a- + sphallō), asphaleia (G803) shows that rigorous historical research serves sturdy, confident Christian discipleship.",
      },
      {
        prompt:
          "Why does Luke's honorific kratiste ('most excellent') for Theophilus matter historically?",
        options: [
          "It identifies Theophilus as an unnamed presiding High Priest inside Jerusalem",
          "It borrows an honorific reserved solely for Israel's classical prophetic guilds",
          "It mirrors formal Roman titles in Acts, pointing to an actual respected patron",
          "It indicates Luke translated an earlier administrative treatise from spoken Latin",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Acts 23:26; 26:25",
        explanation:
          "Luke uses the exact same aristocratic honorific kratiste ('most excellent', G2903) for Roman governors Felix (Acts 23:26) and Festus (Acts 26:25), matching Greco-Roman patronage conventions for historical works.",
      },
      {
        prompt:
          "How does Luke's style in verses 1–4 differ from verse 5 onward—and what does that shift accomplish?",
        options: [
          "It shifts from classical historiography into Septuagint-style sacred continuation",
          "It signals two independent authors whose opening fragments were later stitched",
          "It abandons historical anchors and civic dates once the opening prelude ends",
          "It transitions smoothly from Hebrew poetic parallelism into Roman legal prose",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Luke 1:1–5",
        explanation:
          "Luke addresses both audiences effortlessly: classical historiographical rigor in vv. 1–4 (42-word periodic sentence), then Septuagint-flavored Biblical Greek continuing Old Testament promise starting with Zechariah and Elizabeth.",
      },
    ],
    godCharacterRecap: {
      headline: "God Writes Redemption Straight Into Public, Checkable History.",
      attributes: ["Truth-Anchored", "Inquiry-Welcoming", "Promise-Fulfilling", "Assurance-Giving"],
      summary:
        "Luke's opening sentence holds scholarly precision and warm devotion in one breath—inviting honest minds to verify the eyewitness facts so trembling hearts can stand on unshakeable footing.",
    },
    reflectionPrompt:
      "How does remembering that Luke welcomes careful questions (akribōs) reshape the way you approach doubts—your own or a friend's?",
  },

  "sch-luk-2-eudokia": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We focus tightly on Luke 2:10–14 because one single final Greek letter—a tiny sigma (-ς)—plus three bold imperial titles turn a familiar Christmas verse into a radical manifesto of God's free grace.",
    discoveryHook:
      "Hum the classic carol line—'Peace on earth, and mercy mild; goodwill toward men'—then open our oldest Greek manuscripts of Luke 2:14. Codex Sinaiticus, Alexandrinus, Vaticanus, and Bezae all agree on one tiny, earth-shaking extra letter at the end of the final word: sigma (ς). Instead of nominative eudokia ('goodwill' floating vaguely in the air), the angelic choir sings genitive eudokias: 'peace on earth among people of [God's] gracious favor.' One single stroke flips Christmas from wishing humans would act nicer into announcing God's unearned delight resting on outsiders.",
    wordUnpacking: [
      {
        heading: "Eudokias vs. Eudokia: One Letter Reshapes the Carol",
        originalScript: "εὐδοκίας vs. εὐδοκία",
        dir: "ltr",
        translit: "eudokias vs. eudokia",
        strongs: "G2107",
        lens: "structure",
        body: "Textual evidence decides this cleanly. Dropping final sigma creates a neat three-line rhythm ('glory… peace… goodwill') that later Byzantine scribes naturally favored. Keeping sigma (eudokias, genitive singular of eudokia, G2107) turns the verse into a razor-sharp two-line Hebrew parallelism: 'Glory' balances 'peace' (eirēnē, G1515); 'to God' balances 'among people of His favor'; 'in the highest' balances 'on earth.' Even better, eudokia throughout the New Testament (e.g., Matt 11:26; Eph 1:5, 9) consistently names God's sovereign good pleasure, never human friendliness.",
      },
      {
        heading: "Dead Sea Scrolls Confirmation: Bǝnê Rǝṣônô",
        originalScript: "בְּנֵי רְצוֹנוֹ",
        dir: "rtl",
        translit: "bǝnê rǝṣônô",
        lens: "canonical-echo",
        body: "Before the Qumran caves opened in 1947, a few commentators wondered whether 'men of good pleasure' sounded awkward in Greek. Then the Thanksgiving Hymns (1QH 12:32–33) and related Qumran texts revealed an exact Semitic twin: bǝnê rǝṣônô—'sons/people of His favor / good pleasure' (Aramaic rǝʿûṯāʾ). That discovery confirmed Luke was translating a living first-century Jewish idiom describing those whom God freely chooses to bless with His redeeming covenant peace.",
      },
      {
        heading: "Sōtēr, Christos, Kyrios: Hijacking Caesar's Propaganda",
        originalScript: "σωτήρ · χριστός · κύριος",
        dir: "ltr",
        translit: "Sōtēr · Christos · Kyrios",
        strongs: "G4990",
        lens: "grammar",
        body: "Read verse 11 right beside Luke 2:1's mention of Caesar Augustus. In the famous Priene Calendar Inscription (9 BC), Roman officials hailed Augustus' birthday as 'good news' (euangelion) announcing a 'savior' (sōtēr) who brought the Pax Romana ('Roman peace'). Luke intentionally borrows that exact political vocabulary—euangelizomai (G2097), Sōtēr (G4990), and Kyrios ('Lord', G2962)—and stamps every single imperial headline onto a wrapped newborn lying in an animal feeding trough (phatnē, G5336).",
      },
      {
        heading: "Eirēnē: Not Merely Ceasefire, But Covenant Šālôm",
        originalScript: "ἐπὶ γῆς εἰρήνη",
        dir: "ltr",
        translit: "epi gēs eirēnē",
        strongs: "G1515",
        lens: "canonical-echo",
        body: "Rome maintained eirēnē (G1515) through iron legions, crucifixions, and taxation—a fragile pause between uprisings. Filtered through Hebrew šālôm and Isaiah 9:6's 'Prince of Peace,' the angels announce comprehensive wholeness: reconciliation between holy God and fractured humanity, healing reaching from heaven's highest throne down to Bethlehem's dusty hill country. And notice who receives the royal herald first: night-shift shepherds—the exact overlooked class least likely to impress Jerusalem's elite.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 9:6–7",
        bookCode: "ISA",
        chapter: 9,
        startVerse: 6,
        endVerse: 7,
        role: "Peace Promise",
        insight:
          "Long before Rome boasted of the Pax Romana, Isaiah promised a newborn Child whose reign would bear 'no end' of peace resting on David's throne.",
      },
      {
        ref: "Micah 5:2–4",
        bookCode: "MIC",
        chapter: 5,
        startVerse: 2,
        endVerse: 4,
        role: "Bethlehem Setting",
        insight:
          "From Judah's smallest town rises the Shepherd-King who stands in Yahweh's strength—literally becoming His people's peace.",
      },
      {
        ref: "Ephesians 1:3–6",
        bookCode: "EPH",
        chapter: 1,
        startVerse: 3,
        endVerse: 6,
        role: "Eudokia Echo",
        insight:
          "Paul uses the exact same noun eudokia ('good pleasure') to trace adoption and grace straight back to the Father's free, joyful delight in Christ.",
      },
      {
        ref: "Romans 5:1",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 1,
        endVerse: 1,
        role: "Grounded Peace",
        insight:
          "Peace with God never starts as a human truce negotiated by good behavior; it flows down freely as a justified gift through our Lord Jesus Christ.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Priene Inscription and the Quiet Subversion of Empire",
      body: "Carved into marble across Roman Asia Minor around 9 BC, the Priene Inscription praised Augustus as 'a savior… who ended war and arranged everything,' calling his birth 'the beginning of the good tidings (euangelia) for the world.' Luke deliberately opens Chapter 2 inside Augustus' taxation decree so every first-century reader spots the breathtaking irony. Rome's empire needed armies to enforce order; God's heavenly host (stratias, literally 'army') announces an unarmed infant in a manger—claiming the true throne of history without spilling a drop of innocent blood.",
    },
    faithSignificance: {
      headline: "Peace on Earth Rests on God's Favor, Never Human Performance",
      gospelConnection:
        "One tiny Greek sigma anchors Christmas securely inside the Gospel of pure grace. The angels do not congratulate humanity for generating enough goodwill to earn a truce; they proclaim that God's own eudokia—His joyful, unmerited favor—has arrived in Jesus to make lasting peace real.",
      whyItMatters:
        "When global news feels loud with division and personal failure whispers that you are disqualified from God's peace, Luke 2:14 lifts the burden off your shoulders. Just as the announcement found rough shepherds watching flocks at midnight, God's favor lands first on those who know they cannot climb to heaven on their own.",
      livingApplication:
        "Next time you feel pressure to 'earn' calm by fixing everyone around you, pause and trace Luke 2:14's exact order: God's glory first, His free favor second, then steady peace on earth flowing out of both.",
    },
    quiz: [
      {
        prompt:
          "How does reading genitive eudokias (with final sigma) rather than nominative eudokia transform Luke 2:14?",
        options: [
          "It restricts the angelic peace announcement primarily to Roman civic provinces",
          "It relocates the nativity narrative squarely inside Jerusalem's outer sanctuary",
          "It grounds peace in God's gracious favor rather than vague human goodwill",
          "It weakens the poetic balance linking heaven's highest glory with earthly peace",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Eph 1:5; Rom 5:1",
        explanation:
          "Oldest uncial manuscripts (Sinaiticus, Alexandrinus, Vaticanus, Bezae) and the Qumran parallel bǝnê rǝṣônô unite behind genitive eudokias (G2107)—forming a crisp two-line parallelism grounding peace in God's sovereign favor.",
      },
      {
        prompt:
          "Which Roman imperial parallel sharpens Luke 2:10–11's proclamation of 'good news' and 'Savior'?",
        options: [
          "The Priene Inscription hailing Caesar Augustus' birth as good news and savior",
          "Classical Latin chronicles recounting Hannibal's military crossing of the Alps",
          "Civic constitutional sketches drawn from Plato's philosophical dialogues",
          "New Kingdom temple reliefs celebrating the campaigns of Pharaoh Ramses",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Luke 2:1, 10–11",
        explanation:
          "By framing the birth against Augustus' census (Luke 2:1), Luke echoes the 9 BC Priene Inscription's royal titles—euangelion ('good news'), sōtēr ('savior'), and peace—and transfers them onto a feeding-trough child.",
      },
      {
        prompt:
          "What discovery from the Dead Sea Scrolls silenced doubts about the Greek idiom 'people of His favor' in Luke 2:14?",
        options: [
          "A Hellenistic papyrus fragment preserving an early nativity liturgical hymn",
          "A struck Judean bronze coin displaying the acclamation glory in the highest",
          "A Latin translation of Isaiah's servant songs citing Bethlehem's night shepherds",
          "A Hebrew parallel naming sons of God's good pleasure in Qumran Thanksgiving Hymns",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Luke 2:14",
        explanation:
          "Qumran Thanksgiving Hymns (1QH 12:32–33) preserved the exact Semitic idiom bǝnê rǝṣônô ('sons/people of His favor / good pleasure'), confirming Luke's phrase reflects natural first-century Jewish theology of sovereign grace.",
      },
    ],
    godCharacterRecap: {
      headline: "The True Savior Brings Peace Through Unmerited Delight.",
      attributes: ["Gracious Favor", "True Lord", "Peace-Maker", "Shepherd-Seeker"],
      summary:
        "One tiny Greek letter turns a sentimental carol back into roaring Gospel news: glory belongs to God alone, and peace rests firmly on people held inside His free eudokia.",
    },
    reflectionPrompt:
      "Where are you still treating God's peace like a reward for good behavior rather than a gift descending from His gracious favor?",
  },

  "sch-w6-luk-4-aphesis": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step back across Leviticus 25, Isaiah 58, and Isaiah 61 to watch Jesus perform a classic first-century rabbinic catchword splice inside His hometown synagogue—launching whole-person Jubilee.",
    discoveryHook:
      "Sit on a stone bench inside Nazareth's village synagogue and listen closely as Jesus reads Isaiah 61:1–2. If you know the Hebrew scroll by heart, your head snaps up midway through verse 18—because Jesus inserts a line that does not exist in Isaiah 61. He reaches back three chapters to Isaiah 58:6 ('to set the oppressed free'), then stops abruptly just before Isaiah 61:2's 'day of vengeance.' That edit is not sloppy memory. It is master-level Jewish exegesis called gezerah shavah, fusing two passages linked by one electric Greek catchword: aphesis—Jubilee release.",
    wordUnpacking: [
      {
        heading: "Gezerah Shavah: Two Scrolls Linked by Aphesis",
        originalScript: "ἄφεσις · גְּזֵרָה שָׁוָה",
        dir: "ltr",
        translit: "aphesis / gezerah shavah",
        strongs: "G859",
        lens: "structure",
        body: "Second-Temple rabbis used gezerah shavah ('equal decree') to interpret two Scripture texts together whenever they shared an exact identical word. In the Septuagint, both Isaiah 61:1 ('liberty to captives') and Isaiah 58:6 ('send out the broken in release') hinge on aphesis (G859)—the exact Greek noun LXX Leviticus 25:10 uses for the Year of Jubilee, when debts vanished, land returned home, and slaves walked free. Luke alone across the New Testament loves aphesis both for Jubilee liberation and for forgiveness of sins (Luke 1:77; 24:47), fusing spiritual pardon and tangible restoration inside one unbroken rescue.",
      },
      {
        heading: "Echrisen & Euangelisasthai: Anointed Herald of Good News",
        originalScript: "ἔχρισέν με εὐαγγελίσασθαι",
        dir: "ltr",
        translit: "echrisen me euangelisasthai",
        strongs: "G5548",
        lens: "canonical-echo",
        body: "Isaiah 61 opens with the Spirit's anointing—echrisen (G5548), from the exact root yielding Christos ('Anointed One / Messiah'). Immediately behind it follows euangelisasthai (G2097, 'proclaim good news'), pointing straight back to the 'poor' (ptōchois, Luke 4:18). Notice the sequence of Luke's opening chapters: Isaiah's promise does not drift vaguely into spiritual clouds; Jesus announces Himself as the Spirit-empowered Messiah stepping down onto earth to turn poverty, blindness, and exile inside out.",
      },
      {
        heading: "Dekton: The Year of Favor—Pausing Before Vengeance",
        originalScript: "ἐνιαυτὸν κυρίου δεκτόν",
        dir: "ltr",
        translit: "eniauton kyriou dekton",
        strongs: "G1184",
        lens: "grammar",
        body: "Watch exactly where Jesus rolls the leather scroll shut in verse 19: right after eniauton kyriou dekton ('the year of the LORD's favor', G1184)—stopping dead in the middle of a Hebrew sentence, leaving out 'and the day of vengeance of our God.' That surgical pause splits the Messiah's mission into two ages: first comes the prolonged era of Jubilee grace welcoming every captive home; final judgment waits until His return. Even a punctuation pause becomes Christological revelation.",
      },
      {
        heading: "Sēmeron Peplērōtai: Perfect Tense Turning Promise Into Now",
        originalScript: "σήμερον πεπλήρωται ἡ γραφὴ αὕτη",
        dir: "ltr",
        translit: "sēmeron peplērōtai hē graphē hautē",
        strongs: "G4137",
        lens: "grammar",
        body: "Sitting down in the teacher's posture while every eye locks onto Him (v. 20), Jesus delivers a nine-word sermon that splits the room: 'Today (sēmeron) this Scripture stands fulfilled (peplērōtai) in your hearing.' Luke uses the perfect passive indicative of plēroō (G4137)—signaling a prophecy accomplished right now whose open-ended effects remain permanently in force. Every healing, exorcism, table meal, and pardon across the rest of Luke-Acts unpacks that single word: Today.",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 25:8–13",
        bookCode: "LEV",
        chapter: 25,
        startVerse: 8,
        endVerse: 13,
        role: "Jubilee Root",
        insight:
          "Every fiftieth year, Israel's trumpet sounded dǝrôr ('liberty', LXX aphesis)—canceling debts, freeing indentured servants, and restoring every family's inheritance.",
      },
      {
        ref: "Isaiah 58:6–7",
        bookCode: "ISA",
        chapter: 58,
        startVerse: 6,
        endVerse: 7,
        role: "Spliced Line",
        insight:
          "True fasting means unleashing injustice and letting the oppressed walk free (aphesis)—the exact clause Jesus splices directly inside Isaiah 61.",
      },
      {
        ref: "Isaiah 61:1–2",
        bookCode: "ISA",
        chapter: 61,
        startVerse: 1,
        endVerse: 2,
        role: "Primary Scroll",
        insight:
          "Reading straight up to 'year of the LORD's favor,' Jesus deliberately omits 'day of vengeance' to inaugurate the present epoch of merciful release.",
      },
      {
        ref: "Luke 7:20–23",
        bookCode: "LUK",
        chapter: 7,
        startVerse: 20,
        endVerse: 23,
        role: "Proof in Action",
        insight:
          "When imprisoned John asks if He is really the One, Jesus points straight back to Isaiah 61's checklist coming true—blind seeing, lame walking, poor hearing good news.",
      },
    ],
    ancientWorldDepth: {
      headline: "Excavated Galilean Synagogues and the Electric Silence of Verse 20",
      body: "Archaeological excavations at first-century Galilean synagogues—especially Magdala (with its carved stone Torah table depicting the Temple menorah) and Gamla—reveal compact limestone rooms lined with tiered stone benches wrapping tightly around an open center floor. When a reader stood to unroll the parchment, returned it to the attendant, and sat down to teach, zero pulpit distance buffered the speaker from his neighbors. Every pair of eyes in Nazareth literally stared across a few short feet straight at the hometown carpenter's son claiming Isaiah's anointing rested on Him.",
    },
    faithSignificance: {
      headline: "Forgiveness and Liberation Ride Inside One Word: Aphesis",
      gospelConnection:
        "Too many Christians split the Gospel in half—treating salvation either as private guilt relief with zero concern for the crushed, or as social reform with zero call to repent of sin. Jesus refuses both reductions. Aphesis holds forgiveness of sins and liberation from crushing captivity inside one seamless Jubilee banner.",
      whyItMatters:
        "Notice the shockwave that follows in Nazareth (vv. 24–29): hometown pride applauded gracious words until Jesus reminded them Jubilee reached outside Israel to a Phoenician widow and a Syrian general. True grace always explodes petty borders—and comforts anyone trapped in shame, addiction, or despair today.",
      livingApplication:
        "Read Luke 4:18–19 slowly as a two-way mirror: ask first where your own life needs Christ's aphesis spoken over lingering guilt or captivity, then ask who around you needs tangible Jubilee mercy through your hands and calendar this week.",
    },
    quiz: [
      {
        prompt:
          "Which rabbinic interpretive technique explains why Jesus inserted a clause from Isaiah 58:6 straight into Isaiah 61:1–2?",
        options: [
          "Allegorical replacement detaching prophecy from its original Israelite setting",
          "Gezerah shavah linking two scrolls sharing the identical release catchword",
          "Haphazard conflation reflecting a missing column in Nazareth's scroll copy",
          "Later Syriac harmonization introduced during early Byzantine liturgical editing",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Isa 58:6; 61:1–2",
        explanation:
          "Both LXX Isaiah 58:6 and 61:1 hinge on aphesis (G859, 'release/liberty'), reflecting Leviticus 25:10's Jubilee and allowing Jesus to fuse them via rabbinic gezerah shavah ('equal decree').",
      },
      {
        prompt:
          "Why did Jesus stop reading mid-sentence right before Isaiah 61:2's 'day of vengeance of our God'?",
        options: [
          "Liturgical village customs limited synagogue readings prior to the Sabbath meal",
          "The local Nazareth scroll lacked the closing clause preserved in Judean copies",
          "He intentionally paused to open the present era of Jubilee favor before judgment",
          "He sought to soften prophetic expectations of future divine justice in Israel",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Isa 61:2; Luke 4:19",
        explanation:
          "Closing the scroll before 'the day of vengeance' reveals the two-stage unfolding of God's Kingdom: first the extended season of gracious Jubilee favor (eniauton kyriou dekton, G1184), then final vindication at Christ's return.",
      },
      {
        prompt:
          "What dual meaning does Luke preserve in Greek aphesis (G859) across his Gospel and Acts?",
        options: [
          "Armed civic renewal coupled with reformed provincial Roman taxation policy",
          "Seasonal sacrificial atonement paired with renewed Jerusalem sanctuary walls",
          "Faithful scribal preservation paired with standardized synagogue liturgy",
          "Whole-person Jubilee liberation alongside full forgiveness of human sins",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Luke 1:77; 24:47",
        explanation:
          "Holding Luke 4:18 alongside Luke 1:77 and 24:47 shows aphesis (G859) heals the entire person—releasing captives from oppression and lifting guilt before God.",
      },
    ],
    godCharacterRecap: {
      headline: "The Anointed One Proclaims Unstoppable Jubilee Today.",
      attributes: ["Spirit-Anointed", "Debt-Canceling", "Captive-Releasing", "Scripture-Master"],
      summary:
        "Blending Leviticus, Isaiah 58, and Isaiah 61 with surgical mastery, Jesus announces that God's long-awaited season of aphesis—pardon, restoration, and liberty—has opened wide.",
    },
    reflectionPrompt:
      "What hidden prison—guilt, resentment, or anxious striving—needs to hear Jesus' word 'Today, aphesis stands fulfilled' spoken over it?",
  },

  "sch-john-3-anothen": {
    scopeKind: "macro-context",
    scopeSummary:
      "We follow the entire eight-verse nighttime exchange between Jesus and Nicodemus because John builds his theology through two intentional Greek double-meanings rooted straight in Ezekiel 36–37.",
    discoveryHook:
      "In John's Gospel, misunderstanding is never an accident—it is a spotlight. When Nicodemus, a top member of Jerusalem's Sanhedrin, slips up under cover of night, Jesus answers him using two Greek words that deliberately carry twin layers of meaning. Anōthen means both 'again' and 'from above.' Pneuma means both 'wind' and 'Spirit.' Nicodemus keeps grabbing the earthly definition—and Jesus refuses to rescue his comfort until Israel's premier teacher finally remembers Ezekiel's valley of dry bones.",
    wordUnpacking: [
      {
        heading: "Anōthen: 'Again' vs. 'From Above'",
        originalScript: "γεννηθῇ ἄνωθεν",
        dir: "ltr",
        translit: "gennēthē anōthen",
        strongs: "G509",
        lens: "grammar",
        body: "When Jesus says no one can see God's Kingdom without being born anōthen (G509), Nicodemus catches the temporal layer—'again, a second time'—and wonders aloud about climbing back inside a mother's womb. Yet elsewhere in John (3:31; 19:11), anōthen unambiguously means 'from above'—originating in heaven itself. Notice too the verb tense and voice: gennēthē (aorist passive subjunctive of gennaō, G1080). Spiritual birth is never an active self-improvement ladder you climb; it is a passive miracle delivered to you from heaven's side.",
      },
      {
        heading: "Pneuma: Wind Outside, Spirit Inside",
        originalScript: "τὸ πνεῦμα ὅπου θέλει πνεῖ",
        dir: "ltr",
        translit: "to pneuma hopou thelei pnei",
        strongs: "G4151",
        lens: "grammar",
        body: "Verse 8 turns a master poet loose on Koine Greek. The sentence opens with pneuma (G4151) meaning 'wind' blowing wherever it wills, paired with cognate verb pnei ('blows')—then closes with the exact same noun pneuma meaning the sovereign Holy Spirit. That double play mirrors Hebrew rûaḥ (wind, breath, Spirit) in Genesis 1:2 and Ezekiel 37:9. You cannot cage wind in a jar or summon it on schedule, yet the swaying treetops leave zero doubt it passed right through.",
      },
      {
        heading: "Hydōr Kai Pneuma: Not Baptism Debate Alone—Ezekiel 36!",
        originalScript: "ἐξ ὕδατος καὶ πνεύματος",
        dir: "ltr",
        translit: "ex hydatos kai pneumatos",
        strongs: "G5204",
        lens: "canonical-echo",
        body: "Later debates often isolate 'water' (hydōr, G5204) strictly as physical birth or strictly as water baptism, yet Jesus immediately rebukes Nicodemus in verse 10: 'You are Israel's teacher—and you do not understand these things?' That clue points straight back to Ezekiel 36:25–27, where God promises to sprinkle 'clean water' to wash away filth and place a brand-new 'Spirit' inside hearts of stone, followed instantly by Ezekiel 37's wind-breathing resurrection of dry bones. New birth is New-Covenant creation arriving right now.",
      },
      {
        heading: "Basileia Tou Theou: Seeing Before Entering",
        originalScript: "τὴν βασιλείαν τοῦ θεοῦ",
        dir: "ltr",
        translit: "tēn basileian tou theou",
        strongs: "G932",
        lens: "structure",
        body: "Notice John's only two uses of the Synoptic flagship phrase 'kingdom of God' (basileia tou theou, G932) land side by side in verses 3 and 5: you cannot even 'see' (idein) it in verse 3 or 'enter' (eiselthein) it in verse 5 apart from heavenly rebirth. That gently punctures Pharisaic confidence that meticulous pedigree and Torah mastery earn front-row seats. Even the most moral scholar in Israel needs a brand-new origin from above—not a patch job on Adam's dusty résumé.",
      },
    ],
    companionScriptures: [
      {
        ref: "Ezekiel 36:25–27",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 25,
        endVerse: 27,
        role: "Water & Spirit",
        insight:
          "Pairs cleansing water and a new indwelling Spirit to replace stony hearts—the exact Old Testament scripture Jesus expected Israel's master teacher to recognize.",
      },
      {
        ref: "Ezekiel 37:9–10",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 9,
        endVerse: 10,
        role: "Breath/Wind Echo",
        insight:
          "Calls the four-winds rûaḥ to breathe resurrection life into dry corpses—illuminating John 3:8's wind-and-Spirit wordplay.",
      },
      {
        ref: "John 1:12–13",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 12,
        endVerse: 13,
        role: "Prologue Link",
        insight:
          "Prepares Nicodemus' conversation two chapters early: becoming God's child never springs from bloodline, human will, or flesh—it is born directly of God.",
      },
      {
        ref: "John 19:38–40",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 38,
        endVerse: 40,
        role: "Nicodemus' Arc",
        insight:
          "The Pharisee who crept through shadows in Chapter 3 steps boldly into daylight carrying seventy-five pounds of burial spices for the crucified King.",
      },
    ],
    ancientWorldDepth: {
      headline: "Nighttime Scholarship in First-Century Judea",
      body: "Rabbis prized late-evening Torah study—often seated in cool rooftop rooms or quiet courtyards after crowded daytime duties ended. Nicodemus approaches respectfully ('Rabbi, we know You are a teacher from God'), assuming Jesus can simply offer sharper insights to refine an already admirable religious life. In Jewish lore, Gentile converts entering Israel were sometimes compared to 'newborn children,' which makes Jesus' line doubly jarring: He places a celebrated Pharisee—a descendant of Abraham on the ruling council—on the exact same starting line as an outsider.",
    },
    faithSignificance: {
      headline: "God Refuses to Patch Broken Wood—He Births Fresh Life From Heaven",
      gospelConnection:
        "Just eight verses after our passage, John connects heavenly rebirth directly to the cross: like Moses' bronze serpent lifted in the wilderness (vv. 14–15), the Son of Man must be lifted up so anyone looking in trust receives eternal life. The Spirit blows where He wills because grace is never bought—only received.",
      whyItMatters:
        "Exhausted Christians often treat sanctification like repainting an old car: try harder, polish flaws, hide dents. John 3 offers radical relief. New life is not self-repair; it is passive rebirth from above (gennēthē anōthen), proving God's own Spirit initiates and sustains real change.",
      livingApplication:
        "Pause before turning today's spiritual goals into another willpower checklist. Pray honestly with open hands: 'Spirit of God, do what my effort cannot—breathe fresh life from above into dry places, and let the unmistakable wind of Your fruit show in how I love.'",
    },
    quiz: [
      {
        prompt:
          "Why does Ezekiel 36:25–27 best explain Jesus' phrase 'born of water and the Spirit' in John 3:5?",
        options: [
          "Ezekiel legislates ceremonial hand-washing preceding shared synagogue meals",
          "Jesus expects Israel's teacher to recognize promised cleansing water and Spirit",
          "The phrase echoes Joshua's historic crossing through the parted Jordan River",
          "It anticipates seasonal autumn rains arriving during the Tabernacles feast",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Ezek 36:25–27; John 3:10",
        explanation:
          "Holding John 3:5 beside v. 10 ('Are you Israel's teacher?') shows Jesus expects a master of Hebrew Scripture to recognize Ezekiel 36:25–27's promise of washing water plus Spirit-powered heart transformation.",
      },
      {
        prompt:
          "What grammatical voice in gennēthē anōthen (John 3:3) underscores that new birth is pure divine gift?",
        options: [
          "Passive voice, presenting new birth as a gift wrought upon us from above",
          "Active imperative, summoning hearers to initiate their own spiritual renewal",
          "Future middle, signaling steady moral cultivation unfolding across decades",
          "Perfect active, crediting ancestral Torah heritage as sufficient standing",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "John 1:12–13; 3:3",
        explanation:
          "Aorist passive subjunctive gennēthē (with anōthen, G509, 'again / from above') reinforces John 1:12–13: believers are born not of human will or descent, but sovereignly of God.",
      },
      {
        prompt:
          "Which Hebrew word lies behind John 3:8's deliberate double-meaning linking blowing wind and the Holy Spirit?",
        options: [
          "Dāḇār spanning spoken decree and creative action",
          "Ḥeseḏ spanning steadfast mercy and covenant bond",
          "Šālôm spanning civic harmony and inner wholeness",
          "Rûaḥ spanning blowing wind, breath, and Spirit",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Ezek 37:9–10",
        explanation:
          "Both Hebrew rûaḥ (H7307, Ezekiel 37:9–10) and Greek pneuma (G4151) hold wind, breath, and Spirit inside one noun, turning an unseen breeze into a vivid portrait of the Spirit's sovereign work.",
      },
    ],
    godCharacterRecap: {
      headline: "God Does Not Tune Up Old Lives—He Breathes Fresh Ones From Above.",
      attributes: ["Life-Birthing", "Sovereign Spirit", "Patient Teacher", "Covenant Renewer"],
      summary:
        "Through playful double-meanings rooted in Ezekiel's promises, Jesus lovingly dismantles religious self-reliance and invites even the smartest seekers into wind-free, heaven-born life.",
    },
    reflectionPrompt:
      "Where in your walk with God are you subtly relying on religious pedigree or willpower rather than crying out for wind-like birth from above?",
  },

  "sch-mat-5-makarioi": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read all eight Beatitudes together as one architectural unit because two identical present-tense bookends wrap six future promises—turning ethics into royal grace announcements.",
    discoveryHook:
      "Picture Jesus climbing a Galilean hillside like a new Moses—only instead of thunderbolts and warning fences, He opens with eight verbless exclamations ringing out like Psalm 1: 'Makarioi!' Notice first what is missing: there is no Greek verb 'are,' and there is no 'you must try harder.' Better still, look at the verb tenses closing each line. Six middle promises point toward the future—comforted, satisfied, inheriting, seeing God. Yet Beatitude #1 (v. 3) and Beatitude #8 (v. 10) slam shut in the present tense: 'theirs IS—right now—the kingdom of heaven.'",
    wordUnpacking: [
      {
        heading: "Makarioi: Hebrew ʾAšrê Exclamation, Not Mere 'Happy'",
        originalScript: "μακάριοι · אַשְׁרֵי",
        dir: "ltr",
        translit: "makarioi / ʾašrê",
        strongs: "G3107",
        lens: "canonical-echo",
        body: "Translating makarioi (G3107) as breezy 'happy' flattens its thunder. In the Septuagint, makarios consistently translates Hebrew ʾašrê (Psalm 1:1; 32:1)—an ecstatic congratulatory declaration describing objective flourishing inside God's covenant favor regardless of temporary weather. Jesus is not handing out eight impossible chores to earn a crown; He is declaring blessedness straight onto people the Roman world and religious elites routinely wrote off as broken losers.",
      },
      {
        heading: "Ptōchoi vs. Penēs: Empty-Handed Beggars",
        originalScript: "οἱ πτωχοὶ τῷ πνεύματι",
        dir: "ltr",
        translit: "hoi ptōchoi tō pneumati",
        strongs: "G4434",
        lens: "grammar",
        body: "Classical and Koine Greek kept two distinct words for poverty: penēs named the modest day-laborer earning just enough bread to scrape by, whereas ptōchos (G4434) named the destitute beggar crouching beside the gate with empty hands and zero leverage. Adding the dative of respect tō pneumati ('in spirit') refuses both romanticized poverty and fake modesty; it marks total honest dependence on God—echoing Isaiah 61:1's good news to the crushed ʿănāwîm.",
      },
      {
        heading: "Present-Tense Envelope: Estin Framing Six Futures",
        originalScript: "αὐτῶν ἐστιν ἡ βασιλεία",
        dir: "ltr",
        translit: "autōn estin hē basileia",
        lens: "structure",
        body: "Matthew constructs a textbook inclusio across verses 3–10. Only the first (v. 3) and eighth (v. 10) Beatitudes end with emphatic present-tense estin ('theirs IS the kingdom of heaven'), while the six interior lines (vv. 4–9) shift into future passives—paraklēthēsontai ('will be comforted'), chortasthēsontai ('will be filled'), eleēthēsontai ('will receive mercy'). Notice too the passive voice: those verbs act as 'divine passives,' discreetly honoring God Himself as the One who comforts, satisfies, shows mercy, and adopts.",
      },
      {
        heading: "Praus, Eleēmōn, Katharos & Eirēnopoios: Whole-Heart Flourishing",
        originalScript: "πραεῖς · ἐλεήμονες · καθαροί · εἰρηνοποιοί",
        dir: "ltr",
        translit: "praeis · eleēmones · katharoi · eirēnopoioi",
        strongs: "G4239",
        lens: "grammar",
        body: "Watch how Jesus braids inner posture and outward courage: praeis ('meek/gentle', G4239—echoing Psalm 37:11, strength surrendered under God's bridle rather than spineless passivity); eleēmones ('merciful', G1655—active compassion stooping low); katharoi tē kardia ('pure/undivided in heart', G2513—echoing Psalm 24:3–4's single-minded worshiper); and eirēnopoioi ('peacemakers', G1518—not conflict-avoiders, but brave builders of shalom wearing the family likeness of God's own children).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 1:1–3",
        bookCode: "PSA",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "ʾAšrê Pattern",
        insight:
          "Opens Israel's Psalter with the exact same congratulatory blessing (LXX makarios) pronounced over the deeply rooted righteous person.",
      },
      {
        ref: "Psalm 37:7–11",
        bookCode: "PSA",
        chapter: 37,
        startVerse: 7,
        endVerse: 11,
        role: "Meek Heritage",
        insight:
          "Jesus quotes verse 11 almost verbatim in Matthew 5:5—promising that humble trusters, not scheming tyrants, inherit the restored earth.",
      },
      {
        ref: "Isaiah 61:1–3",
        bookCode: "ISA",
        chapter: 61,
        startVerse: 1,
        endVerse: 3,
        role: "Prophetic Echo",
        insight:
          "Good news to the poor and comfort for those who mourn set the exact opening sequence of Beatitudes #1 and #2.",
      },
      {
        ref: "Luke 6:20–23",
        bookCode: "LUK",
        chapter: 6,
        startVerse: 20,
        endVerse: 23,
        role: "Synoptic Counterpart",
        insight:
          "Luke's punchy second-person 'Blessed are you who are poor' sharpens how concrete and present God's upside-down Kingdom reversal truly feels.",
      },
    ],
    ancientWorldDepth: {
      headline: "Subverting Rome's Honor-Shame Pyramid",
      body: "Greco-Roman moralists and civic inscriptions celebrated the exact opposite virtues: wealth, rhetorical dominance, noble pedigree, fierce retaliation, and visible public honor. Even first-century Jewish crowds expecting a conquering Davidic warlord assumed the Messiah would crown warriors and vindicate the strong. Sitting calmly on a Galilean slope, Jesus turns the ancient honor ladder upside down—granting immediate royal status to empty-handed beggars, mourners, gentle waiters, and persecuted peacemakers.",
    },
    faithSignificance: {
      headline: "Empty Hands Are the Single Requirement to Hold the Kingdom",
      gospelConnection:
        "If you read the Beatitudes as an exam you must pass to enter heaven, they will crush you inside five minutes. Read them as Jesus actually preached them—royal announcements ringing straight over Christ's own life—and they overflow with Gospel freedom: He became poor, mourned, hungered for justice, and bled as our peacemaker so present Kingdom joy belongs to us right now.",
      whyItMatters:
        "Every anxious attempt to impress God or outshine peers collapses inside ptōchoi tō pneumati. Spiritual honesty—admitting 'I bring nothing to bargain with'—is not the end of discipleship; it is the exact front door of the Sermon on the Mount.",
      livingApplication:
        "Pick the one Beatitude that feels hardest in your current season (mourning, gentleness, active peacemaking, or hunger for justice). Notice that it stands safely inside the present-tense bracket of v. 3 and v. 10—live it today as a gift already received, never a wage you are scrambling to earn.",
    },
    quiz: [
      {
        prompt:
          "What critical lexical distinction separates ptōchos (G4434) in Matthew 5:3 from the ordinary Greek word penēs?",
        options: [
          "The chosen word marks destitute empty-handed reliance rather than modest labor",
          "The contrasting term applied specifically to Levitical personnel at the temple",
          "The chosen word portrayed wealthy citizens displaying outward ascetic humility",
          "Both terms functioned as interchangeable poetic loans adapted from Latin prose",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Matt 5:3; Isa 61:1",
        explanation:
          "Greek ptōchos (G4434) names the beggar with zero leverage—contrasting with penēs (working poor)—stripping away self-reliance so Kingdom flourishing starts in honest need of grace (echoing Isaiah 61:1).",
      },
      {
        prompt:
          "What literary function do the twin present-tense verbs estin ('is') serve in Matthew 5:3 and 5:10?",
        options: [
          "They qualify the intervening six future verbs as conditional ethical aspirations",
          "They postpone every promised blessing exclusively toward the end of history",
          "They frame the six future promises inside present-tense Kingdom ownership now",
          "They hint that Matthew joined two originally separate Galilean sermon sources",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Matt 5:3–10",
        explanation:
          "Wrapping six future divine passives between two present-tense estin ('is') declarations forms an inclusio teaching the classic 'already and not yet' rhythm of God's Kingdom.",
      },
      {
        prompt:
          "How does Matthew 5:5 ('the meek will inherit the earth') draw directly from Psalm 37:11?",
        options: [
          "It hints at quiet territorial gains overtaking neighboring Hellenistic realms",
          "It echoes wisdom hope that humble trusters inherit God's restored creation",
          "It commends silent withdrawal from civic mercy, advocacy, and public justice",
          "It spiritualizes land promises solely into an abstract inward serenity state",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Ps 37:7–11",
        explanation:
          "Meekness (praus, G4239) in both Psalm 37:7–11 and Matthew 5:5 means strength entrusted to God's justice rather than seized through ruthless retaliation.",
      },
    ],
    godCharacterRecap: {
      headline: "The King Crowns Bankrupt Hands With Present Kingdom Joy.",
      attributes: ["Upside-Down King", "Comforter", "Mercy-Giver", "Family-Maker"],
      summary:
        "Before issuing a single moral demand, Jesus pours eight royal blessings across the vulnerable—anchoring future hope inside present-tense ownership of His Kingdom.",
    },
    reflectionPrompt:
      "Where are you subtly trying to show God a full résumé instead of arriving with the joyful, empty hands of Matthew 5:3?",
  },

  "sch-matt-5-pleroo": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom onto Matthew 5:17–20 because two sharply opposed Greek verbs—demolishing a house versus filling it to the brim—govern how every Christian reads the entire Old Testament.",
    discoveryHook:
      "Every thoughtful reader eventually wonders: 'What did Jesus actually do to the Old Testament law?' Before launching His six soaring 'You have heard… but I say to you' teachings, Jesus answers that exact question with two vivid architectural Greek verbs. Katalyō means ripping mortar loose stone from stone—the very word Matthew later uses when Jesus predicts the Temple's ruin. Plēroō means filling a vessel overflowing to its designed goal. Jesus never tossed Moses' blueprint into the trash; He grew the acorn into its intended oak tree.",
    wordUnpacking: [
      {
        heading: "Katalysai vs. Plērōsai: Demolish vs. Bring to Intended Goal",
        originalScript: "καταλῦσαι … πληρῶσαι",
        dir: "ltr",
        translit: "katalysai … plērōsai",
        strongs: "G4137",
        lens: "grammar",
        body: "Watch the sharp lexical clash in verse 17. Katalyō (G2647, 'loosen down') pictures dismantling masonry or tearing up a binding covenant (cf. Matt 24:2, 'not one stone left on another'). Right beside it stands plēroō (G4137)—'fill full, complete, bring to intended destination'—Matthew's signature fulfillment verb throughout his Gospel (e.g., 1:22; 2:15; 3:15). Neither 'merely obey' nor 'scrap completely' captures its weight; Jesus fulfills nomon (G3551, the Law) and the Prophets by hitting their prophetic bullseye in His own obedience, cross, and heart-transforming Kingdom ethic.",
      },
      {
        heading: "Iōta Hen & Mia Keraia: Tiny Letter, Tiny Ink Horn",
        originalScript: "ἰῶτα ἓν ἢ μία κεραία",
        dir: "ltr",
        translit: "iōta hen ē mia keraia",
        strongs: "G2503",
        lens: "grammar",
        body: "Jesus borrows vivid scribal imagery in verse 18 to underscore Scripture's precision. Greek iota (G2503) stands in for Hebrew yod (י), the tiniest letter of the square Aramaic script—hardly bigger than an apostrophe. Keraia (G2762, literally 'little horn') denotes the minuscule pen-stroke or serif separating nearly identical Hebrew letters such as dāleṯ (ד) and rēš (ר), or bēṯ (ב) and kāp (כ). Swap one microscopic keraia in Deuteronomy 6:4's ʾeḥāḏ ('One', ending in ד) and you spell ʾaḥēr ('another' god, ending in ר)! Jesus stakes His authority on every syllable.",
      },
      {
        heading: "Heōs An Panta Genētai: Permanent Until Accomplished",
        originalScript: "ἕως ἂν πάντα γένηται",
        dir: "ltr",
        translit: "heōs an panta genētai",
        strongs: "G3551",
        lens: "structure",
        body: "Verse 18 balances two parallel 'until' (heōs) clauses: 'until heaven and earth pass away' and 'until all things are accomplished (genētai).' That twin horizon forbids treating any corner of Israel's story as irrelevant debris—while simultaneously explaining why Christ's finished work transforms how sacrificial shadows are lived out. Shadows do not fail when sunrise arrives; they reach their intended goal and glow brighter inside the reality they always signaled.",
      },
      {
        heading: "Perisseusē Hē Dikaiosynē: Heart-Deep Surplus",
        originalScript: "περισσεύσῃ ὑμῶν ἡ δικαιοσύνη",
        dir: "ltr",
        translit: "perisseusē hymōn hē dikaiosynē",
        strongs: "G1343",
        lens: "canonical-echo",
        body: "Listeners gasped at verse 20: 'unless your righteousness (dikaiosynē, G1343) surpasses (perisseusē, G4052, 'abounds beyond') that of the scribes and Pharisees…' How could ordinary fishermen beat Israel's strictest rule-keepers? Because 'surpassing' does not mean stacking 614 external hedges atop 613 commands. Verses 21–48 immediately reveal the qualitative leap: Jeremiah 31's internal Torah written right onto human hearts—rooting out murderous anger, lust, deceit, and hatred rather than merely polishing outside conduct.",
      },
    ],
    companionScriptures: [
      {
        ref: "Matthew 24:1–2",
        bookCode: "MAT",
        chapter: 24,
        startVerse: 1,
        endVerse: 2,
        role: "Shared Verb",
        insight:
          "Matthew reuses katalyō for tearing down the Temple stones—sharpening exactly what Jesus refused to do to the Law and Prophets in 5:17.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "Heart-Torah",
        insight:
          "The Old Testament itself foretold a New Covenant where God writes His law inside minds and hearts rather than leaving it solely on stone tablets.",
      },
      {
        ref: "Romans 10:4",
        bookCode: "ROM",
        chapter: 10,
        startVerse: 4,
        endVerse: 4,
        role: "Telos Echo",
        insight:
          "Paul calls Christ the telos ('goal, destination, fulfillment') of the Law—echoing plēroō as organic arrival rather than angry cancellation.",
      },
      {
        ref: "Luke 24:44",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 44,
        endVerse: 44,
        role: "Canonical Key",
        insight:
          "After rising from the dead, Jesus repeats His exact claim using the same verb plēroō: everything in Moses, the Prophets, and the Psalms had to be fulfilled in Him.",
      },
    ],
    ancientWorldDepth: {
      headline: "Square Aramaic Script and Scribal Precision at Qumran",
      body: "During the Second Temple period, Hebrew manuscripts transitioned from angular Paleo-Hebrew into the refined square script preserved across Qumran's Dead Sea Scrolls (such as the Great Isaiah Scroll, 1QIsaᵃ). That elegant calligraphy made tiny letters like yod (י) and subtle corner serifs (keraia / Hebrew tag) decisive for reading words accurately. First-century rabbis prized preserving those minute strokes faithfully—warning that changing one letter could invert an entire commandment's theology. Jesus speaks directly inside that revered scribal world.",
    },
    faithSignificance: {
      headline: "Jesus Completes Every Syllable of God's Story—Never Canceling a Drop",
      gospelConnection:
        "Christ never discarded the Old Testament as a failed rough draft. He obeyed its righteous demand without sin, absorbed its curse at Calvary, unveiled its sacrificial shadows as realities, and poured out His Spirit so believers could love God and neighbor from the inside out.",
      whyItMatters:
        "Whenever Christians swing between legalistic checklist religion (ignoring grace) and careless disregard for Old Testament wisdom (treating half the Bible as obsolete), Matthew 5:17 restores equilibrium: read every Torah command, psalm, and prophet as an arrow flying straight into Jesus' heart.",
      livingApplication:
        "Choose one Old Testament chapter that has felt distant or thorny lately. Read it holding Matthew 5:17 open beside it and ask two questions: 'What heart-truth did God plant inside this law?' and 'How does Jesus grow that acorn into a full oak?'",
    },
    quiz: [
      {
        prompt:
          "How does Matthew 24:2 illuminate the meaning of katalyō (G2647) when contrasted with plēroō (G4137) in Matthew 5:17?",
        options: [
          "Both verbs evoke the chiseling of renewed stone covenant tablets at Mount Sinai",
          "Demolishing stone from stone sharpens how Jesus brings Scripture to completion",
          "The first means rote recitation while the second means depositing scrolls safely",
          "The pairing signals plans to rebuild Herod's sanctuary complex out of white marble",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Matt 5:17; 24:2",
        explanation:
          "Seeing katalyō (G2647) describe Temple demolition in Matthew 24:2 removes any soft reading: with plēroō (G4137), Jesus brings Law and Prophets to full blossom rather than smashing them.",
      },
      {
        prompt:
          "Which Old Testament letter and scribal detail lie behind Greek iōta (G2503) and keraia (G2762) in Matthew 5:18?",
        options: [
          "Oversized opening alephs alongside heavy decorative margin flourishes",
          "Greek vowel markers gilded atop major liturgical chapter divisions",
          "Standard Aramaic paragraph markers dividing prophetic poetic stanzas",
          "Tiny Hebrew yod and the minute corner stroke distinguishing similar letters",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Matt 5:18",
        explanation:
          "Greek iōta (G2503) represents Hebrew yod (י), and keraia (G2762, 'little horn') marks the serif separating dāleṯ (ד) from rēš (ר)—where one stroke turns 'One God' (ʾeḥāḏ) into 'another' (ʾaḥēr).",
      },
      {
        prompt:
          "In light of Matthew 5:21–48 and Jeremiah 31:33, what does 'surpassing righteousness' (v. 20) actually describe?",
        options: [
          "Multiplying protective oral fences beyond existing Pharisaic boundary rules",
          "Relaxing concrete ethical obedience once inner verbal belief is affirmed",
          "Spirit-rooted heart righteousness fulfilling the Law's inner goal of love",
          "Practicing conspicuous fasting and almsgiving to inspire civic devotion",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Jer 31:31–34; Matt 5:20",
        explanation:
          "Jesus deepens righteousness (dikaiosynē, G1343) from external compliance to transformed motives—echoing Jeremiah 31:31–34 across anger, desire, truthfulness, and enemy-love.",
      },
    ],
    godCharacterRecap: {
      headline: "Every Syllable of God's Promise Reaches Full Blossom in Christ.",
      attributes: ["Promise-Keeper", "Truth-Guard", "Heart-Transformer", "Law-Fulfiller"],
      summary:
        "Refusing both legalism and sloppy neglect, Matthew 5:17–20 presents Jesus as the trustworthy Builder who brings every jot and serif of Israel's story to heart-deep fulfillment.",
    },
    reflectionPrompt:
      "Where does your obedience still focus on looking right from the outside while neglecting the heart-deep fullness Jesus came to birth inside you?",
  },

  "sch-mat-6-epiousios": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over the Lord's Prayer because Greek's most famous mystery adjective (epiousios) and one shared Aramaic noun (ḥôḇāʾ) turn five short petitions into a school of daily trust and Jubilee mercy.",
    discoveryHook:
      "Third-century scholar Origen stared hard at Matthew 6:11 and admitted something remarkable: the Greek adjective epiousios—translated 'daily' in millions of whispered prayers—appeared nowhere in Homer, Plato, Aristotle, or any earlier surviving Greek book on earth. Only Matthew and Luke preserve it. Slip one line down to verse 12 and another linguistic gem surfaces: Matthew writes 'debts' while Luke 11:4 writes 'sins,' because Jesus likely spoke one Aramaic word—ḥôḇāʾ—that naturally holds both inside a single breath.",
    wordUnpacking: [
      {
        heading: "Epiousios: The Ultimate New Testament Hapax Mystery",
        originalScript: "τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον",
        dir: "ltr",
        translit: "ton arton hēmōn ton epiousion",
        strongs: "G1967",
        lens: "grammar",
        body: "Found nowhere in pre-Gospel literature—and only once afterward on an enigmatic 5th-century Egyptian shopping papyrus whose exact context remains disputed—epiousios (G1967) invites two respectful etymologies. Derived from epi + ousia ('substance/being'), it means 'bread necessary for existence' (inspiring Jerome's bold Vulgate rendering supersubstantialem in Matt 6:11). Derived from epi + ienai ('coming'), it means 'bread for the coming day'—echoing both today's portion of wilderness manna (Exod 16:4) and a foretaste of tomorrow's Kingdom feast. Both derivations train calm dependence instead of frantic hoarding.",
      },
      {
        heading: "Opheilēmata & Aramaic Ḥôḇāʾ: Why Matthew Says 'Debts' and Luke Says 'Sins'",
        originalScript: "τὰ ὀφειλήματα · חוֹבָא",
        dir: "ltr",
        translit: "ta opheilēmata / ḥôḇāʾ",
        strongs: "G3783",
        lens: "canonical-echo",
        body: "Skeptics sometimes flag Matthew 6:12 ('debts', opheilēmata, G3783) beside Luke 11:4 ('sins', hamartias) as a contradiction. Actually, it is an unmistakable fingerprint of Jesus' authentic Aramaic speech. Underlying both Greek translations sits Aramaic ḥôḇāʾ, a standard noun spanning financial debt and moral guilt simultaneously. Paired with aorist aphiēmi (G863, 'cancel/remit/forgive'—related to Luke 4's Jubilee aphesis), forgiving others links straight back to Torah debt-release rather than airy sentiment.",
      },
      {
        heading: "Inverted Pyramid: Three 'Your' Petitions Before Three 'Us' Petitions",
        originalScript: "ἁγιασθήτω … ἐλθέτω … γενηθήτω",
        dir: "ltr",
        translit: "hagiasthētō … elthetō … genēthētō",
        strongs: "G37",
        lens: "structure",
        body: "Watch the architecture of verses 9–13. First come three razor-sharp third-person imperatives targeting God's glory—hagiasthētō ('let Your Name be hallowed', G37), elthetō ('let Your Kingdom come'), genēthētō ('let Your will be done'). Only after orienting the worshiper beneath heaven's throne does Jesus pivot toward three 'us' petitions: provision (bread), pardon (debts), and protection (rescue). Anxiety flips that pyramid upside down; prayer restores its center of gravity.",
      },
      {
        heading: "Peirasmos & Ponēros: Honest Humility Facing Real Evil",
        originalScript: "εἰς πειρασμόν … ἀπὸ τοῦ πονηροῦ",
        dir: "ltr",
        translit: "eis peirasmon … apo tou ponērou",
        strongs: "G3986",
        lens: "grammar",
        body: "Verse 13 ends without religious bravado. Peirasmos (G3986) spans both testing and seductive temptation—meaning the disciple never boasts 'Put me in the ring; I can handle anything!' (echoing James 1:13, God never tempts with evil, yet humbly asking protection keeps pride in check). Tou ponērou (G4190) carries a definite article and can read neuter ('evil') or masculine ('the Evil One')—acknowledging a real, sharp spiritual adversary whose grip is smaller than the Father's authority.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 16:4–5",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 4,
        endVerse: 5,
        role: "Manna Rhythm",
        insight:
          "Israel gathered one day's bread at a time; hoarding overnight turned it spoiled—the exact spiritual school powering Jesus' epiousios petition.",
      },
      {
        ref: "Proverbs 30:7–9",
        bookCode: "PRO",
        chapter: 30,
        startVerse: 7,
        endVerse: 9,
        role: "Daily Portion",
        insight:
          "Agur prays 'give me neither poverty nor riches, feed me my allotted portion'—guarding the heart against both anxious theft and smug amnesia.",
      },
      {
        ref: "Luke 11:1–4",
        bookCode: "LUK",
        chapter: 11,
        startVerse: 1,
        endVerse: 4,
        role: "Aramaic Witness",
        insight:
          "Preserving epiousios identically while rendering ḥôḇāʾ as 'sins' confirms both Gospels echo Jesus' real Aramaic teaching without mechanical copying.",
      },
      {
        ref: "Ezekiel 36:22–23",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 22,
        endVerse: 23,
        role: "Hallowed Name",
        insight:
          "Yahweh promises to display the holiness of His great Name among the nations—directly framing the Lord's Prayer's opening petition.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Qaddish Echo and Day-Laborer Wages",
      body: "First-century Galilean day-laborers typically earned one denarius at sunset—buying enough barley or wheat bread to feed a family for a single coming day, not a stocked pantry lasting twelve months. Alongside that precarious reality, synagogue prayer already featured early forms of the Aramaic Qaddish: 'Magnified and sanctified be His great Name… may He establish His kingdom.' Jesus weaves that reverence into startling intimacy—opening with the household word 'Father' (Aramaic ʾabbāʾ) so cosmic majesty meets childlike trust.",
    },
    faithSignificance: {
      headline: "The King of Galaxies Invites Anxious Hearts to Ask for One Loaf at a Time",
      gospelConnection:
        "Right inside the Lord's Prayer pulses the Gospel's deepest rhythm: forgiven people become forgiving people (vv. 12, 14–15). Not because forgiving earns God's love, but because refusing to release others slams the very door through which free grace was handed to us.",
      whyItMatters:
        "Modern worry demands ten-year financial guarantees before letting your pulse slow down. Epiousios trains sane, courageous peace: trust the Father for today's loaf—and a foretaste of His coming feast—without drowning inside tomorrow's imagined crises.",
      livingApplication:
        "Pray Matthew 6:9–13 aloud once today with deliberate pauses. Lingering at each 'Your' petition before naming your own needs, specifically release one old 'debt' someone owes you—trusting the Father who already canceled your far heavier ledger.",
    },
    quiz: [
      {
        prompt:
          "What two scholarly etymologies frame the rare Greek adjective epiousios (G1967) in Matthew 6:11?",
        options: [
          "Compounds meaning necessary for existence and for the coming day",
          "Compounds meaning self-kneaded grain and contemplative soul food",
          "Compounds meaning ancient harvest wheat and imperial citizen ration",
          "Latin loanwords denoting Passover loaf and weekly Sabbath bread",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Exod 16:4; Matt 6:11",
        explanation:
          "Rare adjective epiousios (G1967) invites two honest derivations—epi + ousia ('necessary for existence') and epi + ienai ('for the coming day')—both teaching daily reliance like Exodus 16:4's manna.",
      },
      {
        prompt:
          "Why does Matthew 6:12 translate 'debts' (opheilēmata) where Luke 11:4 translates 'sins' (hamartias)?",
        options: [
          "Luke likely omitted the financial forgiveness parable recorded later in Matthew",
          "Matthew tailored the model prayer primarily toward Judean tax administrators",
          "Both render one underlying Aramaic noun covering debt and moral guilt alike",
          "Each evangelist preserves a distinct prayer aimed at separate synagogue settings",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Luke 11:4; Matt 6:12",
        explanation:
          "Aramaic ḥôḇāʾ naturally spans financial debt (opheilēmata, G3783) and moral guilt (hamartias), giving linguistic confirmation of Jesus' authentic spoken prayer behind both Greek texts.",
      },
      {
        prompt:
          "What spiritual discipline does the structural order of Matthew 6:9–13 build into a praying heart?",
        options: [
          "Prioritizing pressing personal crises immediately to express earnest urgency",
          "Invoking deliverance from trials as confirmation of prior covenant merit",
          "Exchanging communal petition pronouns for focused individual confession",
          "Honoring God's Name, Kingdom, and will first before voicing daily needs",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Ezek 36:22–23; Matt 6:9–13",
        explanation:
          "Aligning with God's glory (echoing Ezekiel 36:22–23) before bringing petitions for bread, pardon, and rescue re-anchors anxious hearts inside the Father's wider sovereign care.",
      },
    ],
    godCharacterRecap: {
      headline: "Our Holy Father Measures Out Daily Manna and Cancels Crushing Debt.",
      attributes: ["Heavenly Father", "Hallowed King", "Daily Provider", "Merciful Forgiver"],
      summary:
        "Even the rarest adjective in the Greek New Testament guards human sanity—teaching forgiven children to ask for today's loaf and live inside the Father's unfolding Kingdom.",
    },
    reflectionPrompt:
      "What 'ten-year stockpile' anxiety are you gripping tightly today instead of asking the Father for just enough epiousios bread for the coming day?",
  },

  "sch-mat-16-petra": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine Matthew 16:16–19 alongside Greek gender grammar, spoken Aramaic Kēpāʾ, and Isaiah 22's royal keys—holding honest linguistic precision above partisan caricatures.",
    discoveryHook:
      "Few verses in church history spark louder shouting than Matthew 16:18, yet calm reading of both Greek and Aramaic clears the smoke fast. In Greek, Jesus calls Simon Petros (masculine) and points to petra (feminine)—because no Greek author slaps a feminine first name onto a Galilean fisherman. Slip underneath Greek to the Aramaic Jesus actually spoke—preserved verbatim in Paul's letters as Cephas and in the Syriac Peshitta—and one single word rings twice: 'You are Kēpāʾ, and on this kēpāʾ!' Then watch who holds the hammer: 'I will build MY church.'",
    wordUnpacking: [
      {
        heading: "Petros vs. Petra: Greek Gender Grammar vs. Popular 'Pebble' Myth",
        originalScript: "Πέτρος … ταύτῃ τῇ πέτρᾳ",
        dir: "ltr",
        translit: "Petros … tautē tē petra",
        strongs: "G4074",
        lens: "grammar",
        body: "Honest scholarship gently corrects an old sermon oversimplification. In Classical Attic Greek, petros could occasionally mean a small stone while petra meant bedrock cliff—yet by Koine Greek (and especially in translation from Aramaic), that rigid size contrast had largely faded (lithos was the normal word for 'pebble'). Matthew shifts from masculine Petros (G4074) to feminine petra (G4073) primarily because natural Greek grammar requires a masculine personal name for a man. Speaking Aramaic, Jesus almost certainly repeated Kēpāʾ (Greek Kēphas, G2786)—'rock' in both slots.",
      },
      {
        heading: "Oikodomēsō Mou Tēn Ekklēsian: Unshakeable Builder",
        originalScript: "οἰκοδομήσω μου τὴν ἐκκλησίαν",
        dir: "ltr",
        translit: "oikodomēsō mou tēn ekklēsian",
        strongs: "G3618",
        lens: "structure",
        body: "Whether interpreters focus on Peter as foundational apostolic witness (cf. Eph 2:20; Rev 21:14) or on the Father-revealed confession he just spoke (vv. 16–17), the load-bearing beam of verse 18 belongs solely to Jesus: future active verb oikodomēsō ('I will build', G3618) paired with possessive mou ('MY ekklēsia', G1577). In the Septuagint, ekklēsia routinely translates Hebrew qāhāl ('assembly/congregation of Israel'). Jesus does not form a side club; He gathers the renewed covenant assembly of God under His own hand.",
      },
      {
        heading: "Pylai Hadou: Storming Death's Fortress, Not Hiding Behind Sandbags",
        originalScript: "πύλαι ᾅδου οὐ κατισχύσουσιν",
        dir: "ltr",
        translit: "pylai hadou ou katischysousin",
        strongs: "G86",
        lens: "grammar",
        body: "Picture 'gates' (pylai)—gates are defensive fortifications, not battering rams marching across fields. In Greek hadēs (G86, mirroring Hebrew šǝʾôl) names the realm of the dead. Far from imagining a nervous church cowering inside a bunker while demons rattle the lock, Jesus promises death's own locked gates cannot withstand (ou katischysousin) the advancing, resurrection-powered advance of His church. Calvary and Easter smash those bars from the inside out (cf. Rev 1:18).",
      },
      {
        heading: "Kleidas & Dēsē / Lysē: Isaiah 22's Royal Steward Keys",
        originalScript: "τὰς κλεῖδας … δήσῃς … λύσῃς",
        dir: "ltr",
        translit: "tas kleidas … dēsēs … lysēs",
        strongs: "G2807",
        lens: "canonical-echo",
        body: "Notice the exact scriptural echo in verse 19: 'the keys (kleidas, G2807) of the kingdom' draws directly from Isaiah 22:22, where God transfers the royal palace key (Hebrew maptēaḥ) to faithful steward Eliakim—'what he opens no one will shut.' Paired with standard rabbinic verbs 'bind' (deō, G1210, forbid/lock) and 'loose' (lyō, G3089, permit/release), Jesus entrusts Peter (and soon the wider apostolic circle in Matt 18:18) with authoritative stewardship proclaiming who enters the Kingdom—opened dramatically to Jews (Acts 2), Samaritans (Acts 8), and Gentiles (Acts 10).",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 22:20–22",
        bookCode: "ISA",
        chapter: 22,
        startVerse: 20,
        endVerse: 22,
        role: "Steward Key Echo",
        insight:
          "Yahweh places the royal key of David's house upon Eliakim's shoulder—the exact background explaining keys, opening, and shutting in Matthew 16:19.",
      },
      {
        ref: "Matthew 18:18–20",
        bookCode: "MAT",
        chapter: 18,
        startVerse: 18,
        endVerse: 20,
        role: "Shared Authority",
        insight:
          "Just two chapters later, Jesus extends the identical binding-and-loosing phrase to the entire gathered community acting in His name.",
      },
      {
        ref: "Ephesians 2:19–22",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 19,
        endVerse: 22,
        role: "Apostolic Foundation",
        insight:
          "Balances Matthew 16 harmoniously: the household stands built on apostles and prophets as foundation stones—with Christ Jesus Himself as cornerstone.",
      },
      {
        ref: "Revelation 1:17–18",
        bookCode: "REV",
        chapter: 1,
        startVerse: 17,
        endVerse: 18,
        role: "True Key-Holder",
        insight:
          "The risen Christ declares He holds the ultimate keys of Death and Hades—guaranteeing the gates in Matthew 16:18 stay permanently broken.",
      },
    ],
    ancientWorldDepth: {
      headline: "Caesarea Philippi: Confessing Messiah Beside a Pagan Cliff",
      body: "Jesus intentionally walks His disciples twenty-five miles north of Galilee to Caesarea Philippi—built at the foot of a towering 100-foot limestone cliff face pouring out one of the Jordan River's headwaters. Carved straight into that rock stood shrines honoring Pan, the Greco-Roman goat-god, alongside a white marble temple Herod built for Caesar Augustus; locals literally dubbed a yawning cave inside the cliff 'the Gates of Hades.' Standing directly beneath imperial and pagan bedrock, a penniless Galilean carpenter asks, 'Who do you say I am?'—and declares the true Kingdom rises right over that illusion.",
    },
    faithSignificance: {
      headline: "Ten Seconds Before Peter Stumbled, Christ Guaranteed His Church Cannot Fall",
      gospelConnection:
        "Read just five verses past verse 18 and Peter tries to stop the cross—earning 'Get behind Me, Satan!' (v. 23). Thank God the church rests on Christ the Architect, never on Peter's faultless strength. Revealed confession of Jesus as Messiah and Son of the living God—spoken straight from the Father (v. 17)—draws fragile stones into one unshakeable house.",
      whyItMatters:
        "Church scandals, cultural decline, and personal weakness easily make believers feel Christianity is hanging by a thread. Matthew 16:18 refuses despair: it is Jesus' church, built by Jesus' hands, storming right past death's locked doors.",
      livingApplication:
        "Release anxious ownership over fixing the whole church—or pretending you never wobble like Peter. Anchor your confidence in Christ's promise 'I will build My church,' and gladly confess 'You are the Christ' in one concrete conversation or act of courageous loyalty this week.",
    },
    quiz: [
      {
        prompt:
          "What is the most linguistically honest explanation for Matthew pairing masculine Petros (G4074) with feminine petra (G4073) in Matthew 16:18?",
        options: [
          "Greek gender assigns masculine Petros to a man beside feminine petra for rock",
          "Koine Greek consistently reserved Petros for small pebbles and petra for cliffs",
          "Editorial assembly likely combined two independent Galilean rock sayings here",
          "The feminine noun shifts Jesus' focus away from Simon toward a female disciple",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Matt 16:18; 1 Cor 1:12",
        explanation:
          "Holding both Koine Greek gender rules (Petros, G4074 / petra, G4073) and the underlying repeated Aramaic word Kēpāʾ (Cephas, G2786) avoids partisan oversimplification while honoring Jesus' natural speech.",
      },
      {
        prompt:
          "Which Old Testament image explains Jesus handing Peter 'the keys of the kingdom' in Matthew 16:19?",
        options: [
          "The golden latch sealing Noah's Ark until the receding floodwaters cleared",
          "The twin silver trumpets assembling Israel's tribes throughout the camp",
          "Eliakim receiving the royal steward's key over David's palace household",
          "The engraved gemstone breastplate borne annually by Aaron inside the veil",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Isa 22:20–22; Matt 16:19",
        explanation:
          "Just as Eliakim received the royal key (Hebrew maptēaḥ, LXX kleidas, G2807) in Isaiah 22:20–22—opening and shutting under the King—Jesus entrusts authorized Gospel stewardship to His apostles.",
      },
      {
        prompt:
          "Why does the military image 'the gates of Hades will not prevail' (Matthew 16:18) cast the church on offense rather than defense?",
        options: [
          "Gates are defensive locks, so death cannot stop the advancing risen church",
          "Early believers anticipated fortifying literal stone ramparts in Jerusalem",
          "Ancient fortified gates served primarily as mobile assault lines in siege",
          "Hades alluded metaphorically to a border province threatening northern Galilee",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Matt 16:18; Rev 1:18",
        explanation:
          "Gates (pylai) stay bolted in place; Jesus guarantees His risen authority storms right past death's locked doors (cf. Revelation 1:18) rather than merely surviving behind walls.",
      },
    ],
    godCharacterRecap: {
      headline: "The Father Reveals the Son, and the Son Builds an Unbreakable Church.",
      attributes: ["Living Messiah", "Church-Builder", "Death-Conqueror", "Key-Holder"],
      summary:
        "Standing beneath the limestone cliff and pagan shrines of Caesarea Philippi, Jesus unveils Himself as the true Architect whose advancing assembly death itself cannot hold shut.",
    },
    reflectionPrompt:
      "How does remembering 'I will build My church'—and watching Peter wobble just five verses later—bring relief to your own imperfect faithfulness?",
  },
};
