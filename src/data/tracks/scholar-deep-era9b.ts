import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 9b: Gospels Part 2 (Kingdom Authority, Cross & Resurrection)
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Greek, Aramaic & Hebrew unpacking,
 * inline companion BSB Scriptures, ancient-world & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_9B: Record<string, ScholarDeepUpgrade> = {
  "sch-w6-mrk-2-exousia": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step across all twelve verses of Mark 2:1–12 to watch Mark nest a courtroom trial over divine authority inside a roof-opening healing, proving heaven's verdict operates on Galilean soil.",
    discoveryHook:
      "Watch how a master storyteller builds suspense. In Mark 2, four friends dig straight through a Capernaum roof, yet before Jesus touches the paralyzed man's legs, He detonates a legal crisis with one quiet sentence: 'Son, your sins are forgiven.' That unexpected detour is Mark's signature 'sandwich' (intercalation)—wrapping an invisible claim of heavenly jurisdiction inside an undeniable physical cure so every skeptic in the crowded room has to face who is really sitting on that dirt floor.",
    wordUnpacking: [
      {
        heading: "Aphientai: A Present Divine Passive & Early Textual Crux",
        originalScript: "ἀφίενται",
        dir: "ltr",
        translit: "aphientai",
        strongs: "G863",
        lens: "grammar",
        body: "When Jesus says 'your sins are forgiven' (v. 5), Greek uses the present passive indicative aphientai (from aphiēmi, 'release, cancel debt, send away'; cf. Aramaic šǝḇaq). In first-century Jewish speech, omitting God's name with a passive verb forms a 'divine passive'—discreetly declaring that God Himself cancels the debt right now. Notice too the early manuscript trail: Alexandrian and Western witnesses (א, B, D, W) preserve dynamic present passive aphientai, while later Byzantine copies harmonize toward Luke 5:20's Doric perfect apheōntai ('have been forgiven'). Mark's earliest form keeps the pardon electrically immediate.",
      },
      {
        heading: "Exousia: Lawful Jurisdiction, Not Raw Force",
        originalScript: "ἐξουσία",
        dir: "ltr",
        translit: "exousia",
        strongs: "G1849",
        lens: "grammar",
        body: "New Testament Greek carefully separates two words English often blends into 'power': dynamis (G1411) describes raw strength or capability, whereas exousia (G1849, 102×) names rightful authority, delegated license, and legal jurisdiction. In v. 10 Jesus does not boast merely of wonder-working energy; He claims courtroom standing to issue binding verdicts of pardon. Behind exousia echoes Daniel 7:14's Aramaic royal term šolṭān ('dominion'), handed to the heavenly Son of Man by the Ancient of Days.",
      },
      {
        heading: "Epi tēs Gēs: Heaven's Courtroom 'On Earth'",
        originalScript: "ἐπὶ τῆς γῆς",
        dir: "ltr",
        translit: "epi tēs gēs",
        strongs: "G1093",
        lens: "canonical-echo",
        body: "Grammatically, the prepositional phrase epi tēs gēs ('on earth') simply locates where the Son of Man acts. Canonically, paired with the title 'Son of Man,' it rings straight off Daniel 7:13–14. Scribes did not deny God forgives sins—they quoted Isaiah 43:25 and Psalm 103:3 daily—they insisted such pardon belonged solely to God's heavenly throne and temple altar. By claiming exousia epi tēs gēs, Jesus pulls heaven's gavel right into a packed village house in Capernaum.",
      },
      {
        heading: "Hamartiai Inside the Markan Sandwich",
        originalScript: "ἁμαρτίαι",
        dir: "ltr",
        translit: "hamartiai",
        strongs: "G266",
        lens: "structure",
        body: "Mark frequently builds an A–B–C–B′–A′ intercalation: two halves of an action frame a theological centerpiece. Here vv. 1–4 (lowered mat) and vv. 11–12 (carried mat) act as the outer crust around vv. 5–10, where hamartiai ('sins', G266) rings three times—in Jesus' pardon (v. 5), the scribes' charge (v. 7), and Jesus' challenge (vv. 9–10). That sharp question in v. 9 hinges on verifiability: saying 'forgiven' is easier to fake because it is invisible, whereas saying 'walk' risks instant public failure. Healing the legs validates the unseen pardon.",
      },
    ],
    companionScriptures: [
      {
        ref: "Daniel 7:13–14",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        role: "Title Background",
        insight:
          "Daniel's vision gives 'one like a son of man' everlasting dominion (Aramaic šolṭān, echoed in exousia) over all peoples—the canonical backbone of Mark 2:10.",
      },
      {
        ref: "Psalm 103:2–3",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 2,
        endVerse: 3,
        role: "Twin Benefits",
        insight:
          "Israel already sang of Yahweh as the One who both 'forgives all your iniquities' and 'heals all your diseases'—the exact pair Jesus reunites under one roof.",
      },
      {
        ref: "Isaiah 43:25",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 25,
        endVerse: 25,
        role: "Scribal Premise",
        insight:
          "The scribes got their monotheism right: 'I, yes I, am He who blots out your transgressions.' Their blind spot was failing to recognize who stood before them.",
      },
      {
        ref: "Luke 5:20–24",
        bookCode: "LUK",
        chapter: 5,
        startVerse: 20,
        endVerse: 24,
        role: "Synoptic Parallel",
        insight:
          "Luke's parallel account records the same authority debate using the perfect passive apheōntai, showing how later scribes occasionally harmonized Mark 2:5 toward Luke.",
      },
    ],
    ancientWorldDepth: {
      headline: "Basalt Walls, Mud Roofs & Temple Expectations",
      body: "Excavations at first-century Capernaum uncover modest black-basalt courtyard homes with flat roofs constructed from timber beams, packed reeds, and dried clay mortar—literally diggable (exoryxantes, v. 4) from an exterior staircase without wrecking stone masonry. More importantly, in Second Temple Judaism, sin-forgiveness was tightly tethered to Jerusalem's sacrificial liturgy and priestly declaration (Leviticus 4–6; though prophets also announced God's direct pardon). Bypassing both priest and altar inside a lakeside house signaled something startling: God's forgiving presence was no longer waiting inside one building—it had walked down Galilee's streets.",
    },
    faithSignificance: {
      headline: "You Do Not Wait Until the Final Verdict to Hear 'Forgiven'",
      gospelConnection:
        "Mark 2:1–12 reveals both the priority and the proof of the gospel. Before fixing tired limbs, Jesus goes straight to humanity's deepest paralysis—unforgiven sin—and validates His right to cancel guilt by overturning death's grip on the body. Later, the empty tomb serves as the cosmic equivalent of the man picking up his mat and walking home.",
      whyItMatters:
        "Many believers live as though forgiveness is a tentative rumor to be confirmed only on Judgment Day. Mark's earliest grammar steadies the conscience: present-tense aphientai announces God's legal pardon already in force on earth for everyone who brings their brokenness to Christ.",
      livingApplication:
        "Notice the faith of the four friends in v. 5 ('when Jesus saw their faith'). Carry one weary friend—in prayer, patience, or practical help—straight past crowded excuses to Jesus today, while resting personally in His present-tense pardon.",
    },
    godCharacterRecap: {
      headline: "Heaven's Courtroom Authority Walked Onto Dirt Floors to Cancel Guilt Today",
      attributes: ["Lawful Judge", "Heart-Reader", "Debt-Canceler", "Miracle-Prover"],
      summary:
        "In Mark's tightly crafted sandwich, Jesus unites Daniel 7's sovereign jurisdiction with visible compassion—proving on earth that God's pardon is real, legal, and immediate.",
    },
    quiz: [
      {
        prompt:
          "How does Mark's structural 'sandwich' (intercalation) in Mark 2:1–12 strengthen the theological point of the miracle?",
        options: [
          "It sidelines the healing so listeners attend mainly to modest Capernaum masonry",
          "It wraps invisible pardon in visible healing, verifying authority",
          "It suggests editorial assembly accidentally interlaced two separate traditions",
          "It highlights the friends' skepticism beside the scribes' initial hospitality",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Mrk 2:5–12",
        explanation:
          "By framing vv. 5–10 between the lowered mat (vv. 1–4) and the carried mat (vv. 11–12), Mark's intercalation uses the verifiable physical cure as the receipt confirming Jesus' unseen authority to forgive.",
      },
      {
        prompt:
          "What precise lexical distinction separates exousia (G1849) in Mark 2:10 from dynamis (G1411)?",
        options: [
          "The first labels heavenly angelic ranks, whereas the second labels human monarchs",
          "The second denotes inscribed Scripture, whereas the first denotes spoken parables",
          "The first stresses physical endurance, whereas the second stresses moral courage",
          "The second marks raw power, whereas the first marks rightful legal jurisdiction",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Dan 7:13–14",
        explanation:
          "Dynamis (G1411) denotes raw power or capability, whereas exousia (G1849) denotes rightful legal authority and courtroom jurisdiction—echoing Daniel 7:13–14's Aramaic šolṭān.",
      },
      {
        prompt:
          "Why did the scribes immediately charge blasphemy when Jesus uttered the present passive verb aphientai ('are forgiven', v. 5)?",
        options: [
          "It acts as a divine passive pronouncing God's present pardon without the temple",
          "It adapts an unauthorized Latin legal idiom borrowed from provincial tax edicts",
          "It carried a harsh aspect warning that the man's guilt remained unpardonable",
          "It implied the God of Israel withheld direct forgiveness prior to that Sabbath",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Isa 43:25",
        explanation:
          "Knowing only God blots out transgressions (Isaiah 43:25), the scribes heard present passive aphientai ('are forgiven', G863) as an unprecedented personal claim to divine prerogative.",
      },
    ],
    reflectionPrompt:
      "When guilt whispers that forgiveness must be delayed until you clean yourself up, how does Jesus' present-tense aphientai—and the mat carried out into the sunlight—re-anchor your peace today?",
  },

  "sch-jhn-8-ego-eimi": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside the colliding verb tenses of John 8:58 within vv. 56–59, where ordinary Greek timeline grammar bends intentionally to voice the timeless self-designation of Israel's covenant God.",
    discoveryHook:
      "Read John 8:58 in Greek and your ear hears an intentional grammatical shock. To say 'I existed before Abraham,' standard Greek expected the past imperfect ēmēn ('I was'). Jesus refuses that word. He sets Abraham's creaturely aorist infinitive genesthai ('came into being') flat against His own timeless present egō eimi ('I am')—and within seconds, devout temple monotheists drop debate and grab lethal stones.",
    wordUnpacking: [
      {
        heading: "Genesthai: Abraham Inside Creaturely Time",
        originalScript: "γενέσθαι",
        dir: "ltr",
        translit: "genesthai",
        strongs: "G1096",
        lens: "grammar",
        body: "The aorist infinitive genesthai (from ginomai, G1096, 669×) translates 'to come into existence' or 'to be born.' Notice how John's vocabulary stays razor-consistent across his entire Gospel: in John 1:3, every created thing egeneto ('came into being'), and in 1:14 the Word egeneto ('became') flesh, yet in 1:1 the eternal Word ēn ('already was'). By assigning ginomai to Abraham, Jesus places Israel's greatest patriarch squarely on the created side of the line—a man whose story began at a point in history.",
      },
      {
        heading: "Egō Eimi: Timeless Present Over Imperfect 'I Was'",
        originalScript: "ἐγώ εἰμι",
        dir: "ltr",
        translit: "egō eimi",
        strongs: "G1510",
        lens: "grammar",
        body: "Grammatically, after a temporal clause ('before Abraham came into being'), Greek writers reaching into the past ordinarily used the imperfect ēmēn ('I was'). Instead, Jesus breaks narrative timeline with emphatic pronoun egō plus timeless present eimi (G1510)—'I am.' Scholarly honesty notes that in everyday Greek dialogue (like the healed beggar in John 9:9), egō eimi can simply mean 'I am the one.' Context always decides—and here, juxtaposed against Abraham two millennia earlier without any predicate, syntax strains beyond mere chronology toward eternal being.",
      },
      {
        heading: "ʾEhyeh & ʾĂnî Hûʾ: Burning Bush Meets Isaiah's Courtroom",
        originalScript: "אֶהְיֶה · אֲנִי הוּא",
        dir: "rtl",
        translit: "ʾehyeh / ʾănî hûʾ",
        strongs: "H1961",
        lens: "canonical-echo",
        body: "Where does that absolute egō eimi echo from? In Exodus 3:14, God answers Moses from the burning bush with ʾehyeh (H1961, 'I AM / I will be'), rendered in the Septuagint as ho ōn ('the One who is'). Even more directly, the Septuagint translators of Deuteronomy 32:39 and Isaiah 41:4; 43:10, 25; 46:4 consistently render Yahweh's emphatic Hebrew refrain ʾănî hûʾ ('I am He') verbatim as egō eimi. Standing in the temple treasury, Jesus speaks the very courtroom formula by which Yahweh distinguishes Himself from every created idol.",
      },
      {
        heading: "Lithous: First-Century Ears Confirmed the Verdict",
        originalScript: "λίθους",
        dir: "ltr",
        translit: "lithous",
        strongs: "G3037",
        lens: "structure",
        body: "Modern skeptics sometimes claim Jesus only meant He existed ahead of Abraham in God's foreknowledge, not as eternal God. Verse 59 settles how first-century Jewish listeners heard Him: they picked up lithous ('stones', G3037)—the statutory penalty for blasphemy under Leviticus 24:16, never for odd poetry or harmless chronology. Within John's Gospel, 8:58 stands as the razor-sharp apex of seven absolute, predicate-less egō eimi sayings (4:26; 6:20; 8:24, 28, 58; 13:19; 18:5), drawing an unmistakable line from Sinai directly to the temple court.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 3:13–15",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 13,
        endVerse: 15,
        role: "Name at Sinai",
        insight:
          "God reveals His covenant self-designation 'I AM' (ʾehyeh, H1961) beside the enduring name YHWH—the theological bedrock beneath eternal present-tense being.",
      },
      {
        ref: "Isaiah 43:10–13",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 10,
        endVerse: 13,
        role: "LXX Exact Formula",
        insight:
          "Three times in the Septuagint of Isaiah 43 (vv. 10, 13, and 25's emphatic ʾānōḵî ʾānōḵî hûʾ), Yahweh's self-declaration renders as exact Greek egō eimi—declaring He alone is God from eternity.",
      },
      {
        ref: "John 1:1–3",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Gospel Framing",
        insight:
          "John's prologue establishes the exact verb divide revisited in 8:58: the uncreated Word already was (ēn), while all things came into being (egeneto) through Him.",
      },
      {
        ref: "Leviticus 24:15–16",
        bookCode: "LEV",
        chapter: 24,
        startVerse: 15,
        endVerse: 16,
        role: "Legal Penalty",
        insight:
          "Torah prescribed stoning for misusing or blaspheming the divine Name—explaining why stones (lithous) immediately filled angry hands in John 8:59.",
      },
    ],
    ancientWorldDepth: {
      headline: "Loose Renovation Stones Inside Herod's Temple Court",
      body: "Why were stones lying right at hand inside a spotless, marble-paved temple sanctuary? Josephus records that massive renovation work on Herod's temple complex continued right through the AD 20s until AD 64, leaving loose dressed rubble and masonry debris stacked around the outer courts. Add the setting of John 8—immediately after the Feast of Tabernacles (7:37; 8:12), a festival packed with Isaiah readings celebrating Yahweh's light and living water—and the clash in the Court of the Treasury becomes historically vivid: builders' rubble turned into improvised weapons against the Cornerstone himself.",
    },
    faithSignificance: {
      headline: "The Voice From the Burning Bush Walked Into Human History",
      gospelConnection:
        "If Jesus were merely an inspiring prophet or ethical reformer, John 8:58–59 would be impossible to explain. Nice moral teachers do not provoke immediate stoning under Leviticus 24:16. The gospel's staggering comfort rests precisely here: the eternal 'I AM' who needs nothing from creation stepped down inside time, stood accused by His own creatures, and later answered 'I am' (18:5) willingly to soldiers coming to arrest Him.",
      whyItMatters:
        "Every human life feels fragile against passing decades—'You are not yet fifty years old!' (v. 57). Anchoring your hope in an eternal Savior who precedes Abraham and outlives every empire frees you from terror over aging, loss, and shifting cultural tides.",
      livingApplication:
        "Re-read one pressing anxiety that feels painfully urgent this week. Pray it directly to the timeless 'I AM' who already inhabits tomorrow before your calendar turns the page.",
    },
    godCharacterRecap: {
      headline: "Uncreated Presence Stood Unflinchingly Inside the Shadow of Creaturely Stones",
      attributes: ["Eternal I AM", "Uncreated Word", "Truth-Speaking", "Fearless Witness"],
      summary:
        "By contrasting Abraham's becoming with His own timeless being, Jesus unveils Himself as the living voice of Exodus 3 and Isaiah 43—yet hides His power until Calvary's appointed hour.",
    },
    quiz: [
      {
        prompt:
          "How does a careful exegete distinguish John 8:58's egō eimi from ordinary uses like the healed man saying 'I am [the one]' in John 9:9?",
        options: [
          "By positing an alternate orthography for the self-identifier used in John 9",
          "By arguing that the Greek Septuagint avoids absolute I am declarations entirely",
          "By weighing context: zero predicate, clash with Abraham, and lethal stones",
          "By attributing the tense dissonance to translation from spoken Roman Latin",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Jhn 8:58–59",
        explanation:
          "Lexical honesty notes egō eimi (G1510) serves as an ordinary self-identifier in John 9:9; context—lack of predicate, clash against Abraham's aorist genesthai, LXX Isaiah parallels, and v. 59's stones—marks 8:58 as a direct deity claim.",
      },
      {
        prompt:
          "Which verb-tense pair in John 1:1–3 mirrors the exact contrast between genesthai and eimi in John 8:58?",
        options: [
          "The Word already was over against created things that came into being",
          "The light kept shining over against darkness failing to comprehend it",
          "John kept baptizing over against temple delegates questioning him",
          "Covenant grace abounded over against fading Mosaic shadow realities",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Jhn 1:1–3",
        explanation:
          "John maintains a disciplined ontological boundary: created realities belong to ginomai (egeneto/genesthai, G1096, 'came into being'), while the eternal Word and 'I AM' belong to eimi (ēn/eimi, G1510, 'was/am').",
      },
      {
        prompt:
          "Which Old Testament book's Septuagint text repeatedly renders Yahweh's absolute Hebrew declaration ʾănî hûʾ ('I am He') as exact Greek egō eimi?",
        options: [
          "Proverbs",
          "Ecclesiastes",
          "Esther",
          "Isaiah",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Isa 43:10–13",
        explanation:
          "Deutero-Isaiah's courtroom refrain ʾănî hûʾ ('I am He')—especially across Isaiah 43:10, 13, and 25—becomes verbatim egō eimi in Greek, echoing loudly beneath Jesus' temple-court claim.",
      },
    ],
    reflectionPrompt:
      "What shifts in your confidence when you remember the Jesus you pray to did not begin in Bethlehem—He is the timeless 'I AM' standing outside every deadline and decline?",
  },

  "sch-mrk-10-lytron": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Mark 10:45—framed by the kingdom leadership inversion of vv. 42–44—where slave-market redemption law fuses straight into Isaiah 53's Suffering Servant song.",
    discoveryHook:
      "Just moments after James and John jostle for VIP seats on Jesus' left and right, Mark hands us his Gospel's single sharpest sentence explaining the cross: 'to give His life as a ransom for many' (10:45). Every word hits like a hammer on ancient ears. Jesus fuses Daniel 7's royal Son of Man—a ruler nations serve—with Isaiah 53's Servant who pays a slave-market freedom price right in place of captives.",
    wordUnpacking: [
      {
        heading: "Lytron: The Legal Price of Emancipation",
        originalScript: "λύτρον",
        dir: "ltr",
        translit: "lytron",
        strongs: "G3083",
        lens: "grammar",
        body: "Occurring only twice in the entire New Testament (Mark 10:45 and parallel Matthew 20:28), lytron (G3083) is concrete commercial-legal vocabulary. First-century Greek speakers met it on manumission contracts—money paid into a sanctuary treasury to release a slave or prisoner of war legally from bondage. Note honestly that Jesus does not build an elaborate courtroom myth about paying Satan; the metaphor simply spotlights the staggering cost required to secure genuine release from captivity to sin and death.",
      },
      {
        heading: "Anti: Substitutionary Exchange ('In Place Of')",
        originalScript: "ἀντί",
        dir: "ltr",
        translit: "anti",
        strongs: "G473",
        lens: "grammar",
        body: "Prepositions carry heavy theology. Elsewhere the New Testament frequently uses hyper ('on behalf of / for the benefit of'), which can describe general aid. Here Mark records anti (G473), whose core spatial-legal force is exchange or direct substitution—'instead of, in place of.' Compare Matthew 2:22, where Archelaus reigned over Judea anti ('in place of') his father Herod, or 1 Corinthians 11:15, hair given anti ('in place of') a veil. Paired with lytron, anti frames Jesus' poured-out life (psychē) as a life-for-life exchange.",
      },
      {
        heading: "Pollōn & Rabbîm: Isaiah 53's Vast Multitude",
        originalScript: "πολλῶν · רַבִּים",
        dir: "ltr",
        translit: "pollōn / rabbîm",
        strongs: "G4183",
        lens: "canonical-echo",
        body: "English readers sometimes worry whether 'for many' (pollōn, G4183) intentionally leaves crowds outside the offer of grace. Hebrew idiom dissolves that misunderstanding immediately. Behind Greek pollōn stands Hebrew rabbîm ('the many') echoing repeatedly across Isaiah 53:11–12, where the Servant justifies 'the many' and bears 'the sin of many.' In Semitic speech, 'the many' does not contrast with 'everyone'—it contrasts with 'the One': one righteous Servant dying on behalf of a vast, countless multitude (cf. 1 Timothy 2:6's antilytron hyper pantōn, 'for all').",
      },
      {
        heading: "Doulos & Diakoneō: Upside-Down Empire Architecture",
        originalScript: "δοῦλος",
        dir: "ltr",
        translit: "doulos",
        strongs: "G1401",
        lens: "structure",
        body: "Verses 42–45 march through an intentional downward staircase. Gentile elites katakyrieuō ('lord it over', v. 42) and flex coercive authority. Inside Christ's community, status flips completely: greatness takes the apron of a diakonos ('table-servant', v. 43), and first place takes the posture of a doulos ('slave of all', G1401, v. 44). Crucially, v. 45 grounds that ethic not in willpower, but in Christology: 'For even the Son of Man...'—ethics flow downstream of the cross, never upstream to earn it.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 53:10–12",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 12,
        role: "Servant Template",
        insight:
          "Repeats 'the many' (rabbîm) alongside the Servant's life offered as a guilt offering (ʾāšām)—the unmistakable Old Testament source for Mark 10:45.",
      },
      {
        ref: "Daniel 7:13–14",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        role: "Royal Contrast",
        insight:
          "In Daniel, 'all peoples, nations, and languages' serve the Son of Man—making Jesus' claim that He came 'not to be served, but to serve' jaw-dropping.",
      },
      {
        ref: "Matthew 2:22",
        bookCode: "MAT",
        chapter: 2,
        startVerse: 22,
        endVerse: 22,
        role: "Lexical Control",
        insight:
          "Archelaus ruling 'in place of' (anti) his father Herod illustrates anti's crisp, everyday substitutionary meaning in Koine Greek.",
      },
      {
        ref: "1 Timothy 2:5–6",
        bookCode: "1TI",
        chapter: 2,
        startVerse: 5,
        endVerse: 6,
        role: "Apostolic Echo",
        insight:
          "Paul fuses Mark's two words into one compound noun—antilytron ('substitutionary ransom')—affirming that 'many' means a gift opened to all.",
      },
    ],
    ancientWorldDepth: {
      headline: "Manumission Walls of Delphi & Roman Patronage",
      body: "On the limestone retaining wall of Apollo's temple at Delphi, archaeologists catalogued over a thousand Greek manumission inscriptions dating from the 2nd century BC to the 1st century AD. In a typical formula, a master received the ransom price (often related to lytron/timē) and recorded the slave's legal liberation—sometimes naming a god as fictional buyer so former owners could never re-enslave the freedman. Meanwhile, Roman patronage culture ran on strict hierarchical deference where honor flowed upward toward dominant benefactors. Against both worlds, Mark 10:45 unveils a King who pays from His own lifeblood and stoops downward so captives walk free.",
    },
    faithSignificance: {
      headline: "A King Who Stoops Beneath You Because He Paid in Place of You",
      gospelConnection:
        "If Jesus came merely as a heroic coach yelling 'Be humbler and try harder!', nobody burdened by ego or sin could survive the standard. Mark 10:45 flips the sequence permanently: first, the Son of Man pours out His spotless life as the lytron anti pollōn—taking your place so you stand legally free; only then does He invite freed people to carry towels rather than thrones.",
      whyItMatters:
        "Modern leadership culture still subtly mimics Gentile emperors—measuring worth by platform size, followers, and who serves whom. The ransom clause breaks both pride and insecurity: you do not need to climb on top of others to matter when the King of heaven traded His life for yours.",
      livingApplication:
        "Choose one quiet, invisible act of service today—something nobody will post, applaud, or repay—and do it specifically as gratitude to the One who stepped into your place.",
    },
    godCharacterRecap: {
      headline: "Heaven's Rightful King Refused Tribute and Paid Our Freedom Price Himself",
      attributes: ["Servant-King", "Ransom-Payer", "Substituting", "Liberating"],
      summary:
        "Fusing Daniel 7's glory with Isaiah 53's wounds, Mark 10:45 reveals a Messiah who defines supreme authority by trading His own life in place of countless captives.",
    },
    quiz: [
      {
        prompt:
          "Why does Paul's compound word antilytron in 1 Timothy 2:6 confirm the meaning of 'ransom for many' (lytron anti pollōn) in Mark 10:45?",
        options: [
          "It reframes Calvary mainly as an inspiring civic example of nonviolent courage",
          "It fuses in-place-of and ransom while clarifying the inclusive scope for all",
          "It narrows covenant emancipation primarily to Roman citizens inside Ephesus",
          "It demonstrates that the Greek preposition anti uniformly denotes opposition",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "1Ti 2:5–6",
        explanation:
          "In 1 Timothy 2:5–6, Paul combines Mark 10:45's anti ('in place of', G473) and lytron ('ransom', G3083) into antilytron ('substitutionary ransom') and confirms 'the many' (rabbîm/pollōn) contrasts with 'the One,' welcoming all people.",
      },
      {
        prompt:
          "What makes Jesus' opening phrase 'Even the Son of Man did not come to be served' so startling against Daniel 7:13–14?",
        options: [
          "Daniel's vision never actually invokes the title or motif of a Son of Man",
          "Daniel casts the Son of Man initially as a forgotten exilic household slave",
          "All nations serve Daniel's figure, yet Jesus joins rule with humble service",
          "Daniel forbids royal figures from receiving reverent honor inside Aramaic",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Dan 7:13–14; Isa 53:10–12",
        explanation:
          "In Daniel 7:13–14 all nations serve the Son of Man; Jesus deliberately fuses royal dominion with Isaiah 53:10–12's Suffering Servant paying the guilt-offering price for many.",
      },
      {
        prompt:
          "How does Matthew 2:22 help pin down the exact force of the Greek preposition anti (G473) in Mark 10:45?",
        options: [
          "Archelaus ruling in place of Herod shows everyday substitution and exchange",
          "Archelaus fleeing alongside Herod shows the preposition denotes nearness",
          "Herod's correspondence regarding Archelaus shows literary thematic focus",
          "Joseph's delayed return after Archelaus shows strict chronological sequence",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Mat 2:22",
        explanation:
          "Comparing non-theological usage in Matthew 2:22 confirms anti (G473) denotes 'instead of / in place of,' sharpening the substitutionary logic of the ransom.",
      },
    ],
    reflectionPrompt:
      "Where in your relationships or ambition are you still quietly grasping for 'best seats'—and what softens inside you when you remember the King paid the ransom price in your place?",
  },

  "sch-luk-15-splagchna": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside the five accelerating verbs of Luke 15:20 and the triple reversal of v. 24, where visceral compassion breaks village honor codes before a rehearsed apology can even finish.",
    discoveryHook:
      "Count the verbs in Luke 15:20 as a shamed runaway shuffles home smelling of pigs. Five rapid-fire strokes explode before the son says a single syllable: his father saw him, felt his guts wrench in compassion, sprinted down the road, fell on his neck, and covered him with repeated kisses. Even more astonishing: notice what is missing in v. 21—grace interrupts the boy's rehearsed 'hired servant' speech before he can ever demote himself.",
    wordUnpacking: [
      {
        heading: "Esplagchnisthē: Visceral Mercy Rooted in the Inward Heart",
        originalScript: "ἐσπλαγχνίσθη",
        dir: "ltr",
        translit: "esplagchnisthē",
        strongs: "G4697",
        lens: "grammar",
        body: "Greek splagchnizomai (G4697, only 12× in the entire NT) grows from splagchna—literally the 'inward organs, bowels, heart,' the physical seat of deep emotion in antiquity. Across the Synoptic Gospels, it never describes casual politeness; writers reserve it almost exclusively for Jesus Himself and God-portraits inside His parables (Matt 18:27; Luke 10:33; 15:20). Beneath it breathes Hebrew raḥămîm (H7356), derived from reḥem ('womb')—naming tender, aching parental compassion that refuses to look away when a child breaks.",
      },
      {
        heading: "Dramōn & Katephilēsen: Five Verbs & Esau's Shadow",
        originalScript: "δραμών · κατεφίλησεν",
        dir: "ltr",
        translit: "dramōn / katephilēsen",
        strongs: "G2705",
        lens: "structure",
        body: "Luke crafts a breathless five-verb cascade in v. 20: eiden ('saw' while still afar) → esplagchnisthē ('felt gut-deep compassion') → dramōn ('having run,' aorist participle) → epepesen ('fell on his neck') → katephilēsen ('kissed fervently'). Compound verb kataphileō (G2705) adds the intensive prefix kata- to phileō ('kiss'), signaling lavish, repeated embrace. Sharp canonical ears recognize LXX Genesis 33:4 verbatim—where Esau runs, falls on Jacob's neck, and kisses him—showing how reconciliation reverses generational alienation.",
      },
      {
        heading: "Stolē, Ring, Sandals & Truncated Apology",
        originalScript: "στολὴν τὴν πρώτην",
        dir: "ltr",
        translit: "stolēn tēn prōtēn",
        strongs: "G4749",
        lens: "structure",
        body: "Read Luke 15:18–19 beside v. 21: the boy rehearsed three sentences ending with 'make me like one of your hired servants.' Yet in v. 21 that third line vanishes! Before self-punishment can speak, the father piles on four status-restoring gifts: stolēn tēn prōtēn (G4749, 'the first/best robe'—ranking highest, likely the father's own festive garment), a signet ring (legal family credit and authority), sandals (servants walked barefoot; sons wore shoes), and the fattened calf (a feast large enough for the entire village).",
      },
      {
        heading: "Nekros & Anezēsen: Resurrection Grammar in a Prodigal Yard",
        originalScript: "νεκρὸς … ἀνέζησεν",
        dir: "ltr",
        translit: "nekros / anezēsen",
        strongs: "G326",
        lens: "canonical-echo",
        body: "Verse 24 closes the welcome with dramatic tense contrast: 'was dead' (imperfect ēn, lingering absence) collides against 'is alive again' (ingressive aorist anezēsen, G326, occurring only twice in the NT—here and Romans 7:9!). Some early manuscripts read simple ezēsen ('lived'), while strong witnesses preserve the intensified compound anezēsen ('came back to life'). Either way, Luke sets the tone for the Gospel's ending: when a lost child steps home, God throws a resurrection celebration.",
      },
    ],
    companionScriptures: [
      {
        ref: "Luke 15:17–19",
        bookCode: "LUK",
        chapter: 15,
        startVerse: 17,
        endVerse: 19,
        role: "Rehearsed Speech",
        insight:
          "Compare the son's planned third line—'make me like one of your hired servants'—with v. 21 to watch the father's mercy literally interrupt self-demotion.",
      },
      {
        ref: "Genesis 33:4",
        bookCode: "GEN",
        chapter: 33,
        startVerse: 4,
        endVerse: 4,
        role: "Old Testament Echo",
        insight:
          "LXX Genesis uses the identical sequence—ran, fell on his neck, kissed him—framing the father's welcome inside Israel's classic portrait of costly reconciliation.",
      },
      {
        ref: "Jeremiah 31:20",
        bookCode: "JER",
        chapter: 31,
        startVerse: 20,
        endVerse: 20,
        role: "Womb-Mercy",
        insight:
          "Yahweh cries over wayward Ephraim, 'My heart yearns for him; I will surely have compassion [raḥămîm] on him'—the emotional heartbeat behind splagchnizomai.",
      },
      {
        ref: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        role: "Sinai Portrait",
        insight:
          "God introduces Himself first as 'compassionate [raḥûm] and gracious'—long before mentioning judgment—turning the parable into Sinai narrated in village sandals.",
      },
    ],
    ancientWorldDepth: {
      headline: "Why a Patriarch Sprinting Was Publicly Shameful",
      body: "In first-century Mediterranean honor–shame culture, dignified elders walked slowly with robes draped cleanly to their ankles; hiking up a long tunic to sprint exposed bare legs and invited village laughter—especially toward a son who had wished his father dead by demanding his inheritance early (Deut 21:18–21 even knew legal recourse against rebellious sons). Notice the shrewd pastoral wisdom in Jesus' telling: by racing past the outer gate to embrace his ragged boy first, the father publicly absorbs the shame gauntlet himself before hostile neighbors can whisper, mock, or cast stones.",
    },
    faithSignificance: {
      headline: "Grace Does Not Assign a Probation Wing—It Throws a Homecoming Feast",
      gospelConnection:
        "Luke 15:20–24 reveals the Father's heart that sent Jesus straight to Calvary. Notice the subtle shadow behind the parable: someone has to absorb the shame, pay the estate's lost value, and walk barefoot outside the village so the runaway can wear the best robe and shoes. That true Elder Brother is Jesus Himself—racing toward prodigals to restore full sonship, never grudging employment.",
      whyItMatters:
        "Guilt-ridden believers often return to God hoping for a quiet back room as 'hired help'—willing to pray cautiously while secretly expecting God to keep His arms folded. Understanding splagchnizomai and the interrupted speech tears up that exhausting bargain.",
      livingApplication:
        "Write down one 'hired-servant' sentence you quietly rehearse toward God ('If I behave better for a month, maybe…'). Cross it out beside Luke 15:22, and receive restored sonship as a gift rather than a wage.",
    },
    godCharacterRecap: {
      headline: "Before a Single Excuse Finishes, God's Gut-Deep Mercy Sprints Down the Road",
      attributes: ["Womb-Compassionate", "Shame-Absorbing", "Full-Restorer", "Joy-Celebrating"],
      summary:
        "Across five rapid-fire verbs and four household gifts, Luke 15:20–24 unveils a Father whose love refuses to downgrade broken children into nervous hired hands.",
    },
    quiz: [
      {
        prompt:
          "What Old Testament narrative shares the exact Greek verb sequence—ran, fell on his neck, and kissed—found in Luke 15:20?",
        options: [
          "Pharaoh pursuing escaping Israelites right up to the Red Sea shoreline",
          "David sheltering from King Saul inside the shadowed cave at En-gedi",
          "Solomon greeting the visiting Queen of Sheba with royal tribute gifts",
          "Esau running to embrace and kiss his estranged brother Jacob",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Gen 33:4",
        explanation:
          "LXX Genesis 33:4 uses the identical emotional choreography—running, falling on the neck, and kissing—recalling reconciliation where revenge was expected.",
      },
      {
        prompt:
          "How does comparing Luke 15:19 with v. 21 reveal the radical nature of the father's grace?",
        options: [
          "The father consents to test the son through an extended unpaid probation",
          "The father interrupts the hired-servant plea and restores full sonship",
          "The son declines the father's robe pending review by village elders",
          "The father instructs servants to audit remaining funds prior to feasting",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Luk 15:17–22",
        explanation:
          "Comparing Luke 15:19 with v. 21 shows grace blocking the son's attempt to downgrade his identity to 'hired servant,' answering shame with robe (stolēn tēn prōtēn), ring, sandals, and feast.",
      },
      {
        prompt:
          "Which Hebrew concept echoes directly behind Greek esplagchnisthē (G4697) in Luke 15:20?",
        options: [
          "Šālôm denoting civic peace and durable treaty stability",
          "Bārāʾ denoting effortless creation formed out of nothing",
          "Raḥămîm denoting tender, gut-deep maternal compassion",
          "Tōhû denoting unformed emptiness prior to ordered light",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Jer 31:20",
        explanation:
          "Greek esplagchnisthē (from splagchnizomai, G4697) captures visceral, stomach-deep mercy mirroring Hebrew raḥămîm (H7356, 'womb-compassion', Jeremiah 31:20).",
      },
    ],
    reflectionPrompt:
      "If God's heart genuinely turns inside out watching the horizon for weary homecomers, what distance inside your soul feels ready to walk back toward His open gate today?",
  },

  "sch-w6-jhn-14-parakletos": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the full sweep of John 14:16–26 to trace how Jesus promises another Advocate of His own heart, moving divine presence from 'beside you' to permanently 'inside you.'",
    discoveryHook:
      "When Jesus announces He is leaving the Upper Room, panic tightens around eleven loyal hearts. His cure sounds baffling until you read it in Greek: He promises not a consolation prize, but allon Paraklēton—'another Advocate' sharing His own presence—who shifts God's address from par' hymin ('beside you') to en hymin ('inside you'). Far from abandoning them as orphans, Jesus multiplies His personal nearness across every room on earth.",
    wordUnpacking: [
      {
        heading: "Allon vs. Heteron: Nuanced Greek Precision",
        originalScript: "ἄλλον",
        dir: "ltr",
        translit: "allon",
        strongs: "G243",
        lens: "grammar",
        body: "First-century Greek provides two adjectives for 'another': allos (G243, often 'another of the same kind') and heteros (G2087, often 'another of a different kind'). Disciplined scholars note honestly that Koine Greek sometimes overlaps the two—context, never a rigid dictionary wall, carries the verdict. Here context speaks thunderously: 1 John 2:1 calls Jesus Himself our Paraklētos ('Advocate'), and John 14:18–23 binds the Spirit's arrival directly to Jesus' and the Father's personal coming. The Spirit is no lesser substitute; He carries Jesus' exact divine heart.",
      },
      {
        heading: "Paraklētos: Legal Defender, Counselor & Friend",
        originalScript: "Παράκλητος",
        dir: "ltr",
        translit: "Paraklētos",
        strongs: "G3875",
        lens: "grammar",
        body: "Formed from para ('alongside') + kaleō ('call'), paraklētos (G3875, appearing just 5× in the NT—four times in John 14–16 and once in 1 John 2:1) defies any single English translation. Latin calqued it as advocatus ('called to one's side'), and rabbinic Hebrew borrowed it straight as pǝraqlîṭ for a courtroom defense witness. Calling the Spirit 'Comforter' warms the heart; 'Advocate' sharpens the spine. In John's gospel He stands beside anxious disciples to steady, defend, counsel, and empower bold witness.",
      },
      {
        heading: "Par' Hymin → En Hymin: Relocation of the Sanctuary",
        originalScript: "παρ᾽ ὑμῖν · ἐν ὑμῖν",
        dir: "ltr",
        translit: "par' hymin / en hymin",
        strongs: "G1722",
        lens: "structure",
        body: "Notice the breathtaking two-word preposition pivot inside v. 17: 'He abides with (par') you, and will be in (en, G1722) you.' For three years the disciples enjoyed physical proximity—sitting next-door to Jesus in boats and courtyard dinners—yet still remained fragile (cf. Matt 26:56). Pentecost upgrades proximity into permanent indwelling, answering the deepest terror of v. 18 (orphanous, G3737, 'orphans'). Verse 23 even turns the singular 'room' motif of 14:2 around: Father and Son arrive to make Their home (monē) inside the believer.",
      },
      {
        heading: "Hypomimnēskō & Alētheia: Guarding Apostolic Memory",
        originalScript: "ὑπομιμνήσκω",
        dir: "ltr",
        translit: "hypomimnēskō",
        strongs: "G5279",
        lens: "canonical-echo",
        body: "Why does Jesus name Him the 'Spirit of truth' (alētheia, G225) in v. 17 and promise in v. 26 that He 'will teach you all things and remind you [hypomimnēskō, G5279, 7×] of everything I have told you'? Because fragile human memory alone cannot safeguard the gospel across decades of persecution. John's own Gospel—composed decades after Easter—is a living exhibit of v. 26: the Spirit bringing Jesus' deeds and words vividly back into focus so the church remembers accurately rather than inventing folklore.",
      },
    ],
    companionScriptures: [
      {
        ref: "1 John 2:1–2",
        bookCode: "1JN",
        chapter: 2,
        startVerse: 1,
        endVerse: 2,
        role: "Paraclete #1",
        insight:
          "The only occurrence of Paraklētos outside John's Gospel identifies Jesus Himself as our Advocate before the Father—confirming the Spirit truly is 'another' of the same kind.",
      },
      {
        ref: "John 16:7–14",
        bookCode: "JHN",
        chapter: 16,
        startVerse: 7,
        endVerse: 14,
        role: "Further Unfolding",
        insight:
          "Jesus doubles down that His departure is 'for your good': the Spirit convicts the world, guides into truth, and spotlights Christ rather than Himself.",
      },
      {
        ref: "Ezekiel 36:26–27",
        bookCode: "EZK",
        chapter: 36,
        startVerse: 26,
        endVerse: 27,
        role: "OT Indwelling Promise",
        insight:
          "John 14:17 brings Ezekiel's prophetic dream—'I will put My Spirit within you'—straight into the hearts of Galilean fishermen.",
      },
      {
        ref: "Romans 8:15–16",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 15,
        endVerse: 16,
        role: "Orphan Cure",
        insight:
          "Answering John 14:18's 'not leave you as orphans,' Paul shows the Spirit bearing inner witness that believers are adopted children crying 'Abba, Father.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Upper Room Farewell Speeches & Imperial Courts",
      body: "Ancient Jewish and Greco-Roman literature prized the 'farewell discourse'—a dying patriarch or teacher blessing successors and passing the torch (compare Moses in Deuteronomy 31–33 and Jacob in Genesis 49). Yet Jesus overturns the genre completely: a departing rabbi normally leaves behind only scrolls and fading memories. Jesus promises a living Advocate who crosses courtroom hostility right beside them. In Roman provincial trials, ordinary citizens faced intimidating rhetoric unless a skilled patron-advocate stood alongside them; Jesus guarantees believers never stand alone before empire, accuser, or inner shame.",
    },
    faithSignificance: {
      headline: "Pentecost Was Not Jesus Stepping Back—It Was God Moving Closer",
      gospelConnection:
        "Almost every Christian secretly wishes they could have walked dusty roads beside Jesus in Galilee. Yet John 14:17 and 16:7 insist that the indwelling Spirit is a profound upgrade: in Galilee, Jesus stood geographically beside one crowd at a time; through the Spirit, the triune God makes His personal dwelling inside every believer simultaneously—without leaving one soul orphaned.",
      whyItMatters:
        "Modern faith easily slips into lonely self-management—treating the Holy Spirit like an impersonal voltage boost or vague inspiration rather than a personal Advocate sharing Jesus' exact tenderness and commitment to truth.",
      livingApplication:
        "Pause before a hard conversation, decision, or temptation today and address the Spirit personally—not as distant fog, but as the living Advocate called right to your side to remind you of Christ's words.",
    },
    godCharacterRecap: {
      headline: "Jesus Refused to Leave Us Orphaned—He Relocated Home Inside His People",
      attributes: ["Same-Kind Advocate", "Truth-Reminder", "Orphan-Rescuer", "Indwelling Guest"],
      summary:
        "Uniting allon Paraklēton with the move from 'with' to 'in,' John 14:16–26 unveils the triune God turning fragile human hearts into His permanent, fearless dwelling place.",
    },
    quiz: [
      {
        prompt:
          "How should a disciplined scholar handle the lexical distinction between allos ('another', G243) and heteros ('different', G2087) in John 14:16?",
        options: [
          "Confirm same-kind advocacy from context, especially calling Jesus Advocate",
          "Treat the lexical boundary as absolute with zero Koine semantic overlap",
          "Read the promise as transferring divine status away from the departing Son",
          "Render the Greek noun strictly as a commemorative witness stone or plaque",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "1Jn 2:1",
        explanation:
          "Sound exegesis pairs lexical nuance (allos, G243 vs. heteros, G2087) with context: 1 John 2:1 calling Jesus Himself Paraklētos (G3875) and John 14:18–23 confirm the Spirit continues Jesus' own divine advocacy.",
      },
      {
        prompt:
          "What promise in Ezekiel 36:26–27 finds direct realization in the preposition shift from par' ('with') to en ('in') in John 14:17?",
        options: [
          "Restored Israel would raise Solomon's cedar house twice its earlier height",
          "The arid coastal basin would bloom into fertile irrigated pastureland",
          "God places His Spirit within believers rather than only beside them",
          "Priestly guilds would discontinue weekly Sabbath readings of the Torah",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Ezk 36:26–27",
        explanation:
          "Moving from external companionship (par' hymin, 'with you') to internal indwelling (en hymin, 'in you', G1722) fulfills Ezekiel 36:26–27's new-covenant promise of God's Spirit placed within human hearts.",
      },
      {
        prompt:
          "How does John 14:26 ('He will remind you of everything I have told you') shape how Christians trust the four Gospels?",
        options: [
          "It implies Jesus withheld verbal teaching prior to His final ascension",
          "It confines spiritual recall mainly to learners trained in Greek verse",
          "It advises communities to retire Old Testament scrolls following Pentecost",
          "It anchors apostolic witness in the Spirit faithfully recalling His words",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Jhn 14:25–26",
        explanation:
          "Jesus specially promises the Spirit's reminding ministry (hypomimnēskō, G5279) to guard and illuminate the disciples' eyewitness testimony decades later.",
      },
    ],
    reflectionPrompt:
      "Where in your week do you feel quietly 'orphaned'—carrying stress as if Jesus stayed behind in ancient Galilee—when John 14:17 declares His Advocate lives even closer right now?",
  },

  "sch-w6-mat-26-touto": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine every loaded syllable of Matthew 26:26–29—where spoken Aramaic echoes beneath Greek syntax to weave Sinai's covenant blood, Jeremiah's forgiveness, and Isaiah's Servant into one cup.",
    discoveryHook:
      "Sit inside a candlelit Jerusalem room listening to Greek text that beats with an Aramaic pulse. Over flat Passover bread and a shared cup, Jesus packs three towering Old Testament streams into a single sentence: Exodus 24's covenant blood, Jeremiah 31's forgiven sins, and Isaiah 53's Servant poured out 'for many.' Then He refuses the final sip—turning the meal forward toward a brand-new creation banquet that still awaits its toast.",
    wordUnpacking: [
      {
        heading: "Touto Estin: Aramaic Idiom & Honest Tradition",
        originalScript: "τοῦτό ἐστιν",
        dir: "ltr",
        translit: "touto estin",
        strongs: "G3778",
        lens: "grammar",
        body: "Read 'this is [estin] My body' in Matthew 26:26 while listening behind Greek ink to Jesus' likely spoken Aramaic: dēn gūpî ('this—My body'). Aramaic omits a present-tense linking verb 'is,' matching familiar Passover Haggadah liturgy ('this is the bread of affliction our ancestors ate'). Scholarly humility owns the historic divide here: Catholic, Orthodox, Lutheran, and Reformed Christians interpret touto estin along differing spectra of sacramental presence and covenant sign—yet virtually all unite on the core truth that bread and cup convey real participation in Christ's self-giving covenant.",
      },
      {
        heading: "Diathēkē: Sinai Blood & Textual Variant Honesty",
        originalScript: "διαθήκης",
        dir: "ltr",
        translit: "diathēkēs",
        strongs: "G1242",
        lens: "canonical-echo",
        body: "Check Matthew 26:28 closely across translations: the earliest Alexandrian witnesses (א, B, L, Z, Θ) read 'My blood of the covenant' (diathēkēs, G1242)—mirroring LXX Exodus 24:8 word for word, which modern translations like BSB follow. Later manuscripts (A, C, D, W, Majority) insert kainēs ('new'), harmonizing Matthew toward Luke 22:20 and 1 Corinthians 11:25. Even without the adjective, Jeremiah 31:31–34 rises straight from the next phrase: 'for the forgiveness [aphesis, G859] of sins,' the signature promise of the new covenant.",
      },
      {
        heading: "Peri Pollōn: Isaiah 53's Inclusive 'Many'",
        originalScript: "περὶ πολλῶν",
        dir: "ltr",
        translit: "peri pollōn",
        strongs: "G4183",
        lens: "canonical-echo",
        body: "Like Mark 10:45, Matthew's phrase peri pollōn ('for many', G4183) translates the Semitic idiom behind Isaiah 53:12 (Hebrew lā-rabbîm). Rather than sketching a cramped rescue reserved for a few insiders, 'the many' stands opposite 'the One'—one righteous Servant pouring out blood on behalf of vast multitudes across every tribe and century. Matthew consciously frames the Last Supper as the exact hour Isaiah's fourth Servant Song moves from scroll to reality.",
      },
      {
        heading: "Kainon: Qualitatively New-Creation Wine",
        originalScript: "καινόν",
        dir: "ltr",
        translit: "kainon",
        strongs: "G2537",
        lens: "grammar",
        body: "Notice Jesus' vow in v. 29: He will not drink 'this fruit of the vine' until He drinks it kainon ('anew / brand-new', G2537) with them in the Father's kingdom. Greek separates neos (new in age—freshly harvested grape juice) from kainos (new in quality and kind—belonging to a transformed era). Matching Paul's 'new creation' (kainē ktisis, 2 Cor 5:17) and Revelation 21:5's 'all things new,' Jesus refuses to treat communion solely as a somber funeral; every cup rehearses a joyous resurrection banquet.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 24:6–8",
        bookCode: "EXO",
        chapter: 24,
        startVerse: 6,
        endVerse: 8,
        role: "Sinai Blood",
        insight:
          "Moses splashes 'the blood of the covenant' to ratify Israel's marriage vow at Sinai—quoted nearly verbatim in Matthew's earliest manuscripts.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "New Covenant Forgiveness",
        insight:
          "Promises a renewed covenant crowned by 'I will forgive their iniquity and remember their sins no more'—echoed directly in Matthew 26:28's final clause.",
      },
      {
        ref: "Isaiah 25:6–9",
        bookCode: "ISA",
        chapter: 25,
        startVerse: 6,
        endVerse: 9,
        role: "Kingdom Banquet",
        insight:
          "Pictures Yahweh throwing a mountain feast of rich food and aged wine where death is swallowed up forever—illuminating v. 29's 'new' kingdom toast.",
      },
      {
        ref: "1 Corinthians 11:23–26",
        bookCode: "1CO",
        chapter: 11,
        startVerse: 23,
        endVerse: 26,
        role: "Early Liturgy",
        insight:
          "Paul preserves 'new covenant' alongside the same twin horizon of Matthew 26: remembering the Lord's death backward 'until He comes' forward.",
      },
    ],
    ancientWorldDepth: {
      headline: "Four Cups of Passover & the Waiting Fourth Cup",
      body: "First-century Passover meals centered on retelling Exodus 12–15 through shared food, Psalms (the Hallel, Ps 113–118; note Matt 26:30!), and typically four cups of wine corresponding to Exodus 6:6–7's four deliverance promises ('bring out,' 'rescue,' 'redeem,' 'take as My people'). Later Jewish liturgy even linked the closing cup with longing for Elijah and the Messianic feast. When Jesus abstains from drinking further until the kingdom comes (v. 29), He leaves His own celebration intentionally open-ended—turning a past liberation meal into the appetizer of history's final wedding supper.",
    },
    faithSignificance: {
      headline: "Every Table Looks Backward to a Cross and Forward to a Feast",
      gospelConnection:
        "Matthew 26:26–29 unites everything Sinai foreshadowed, Jeremiah promised, and Isaiah mourned inside two humble kitchen staples—bread and wine. Because sin broke table fellowship between humanity and God, Jesus offers His own body and covenant blood to buy back our seats, guaranteeing that forgiveness is not an abstract decree but shared hospitality in the Father's Kingdom.",
      whyItMatters:
        "When communion becomes merely a grim guilt-audit, half the room loses its song. Holding Matthew 26:28 and 26:29 together keeps the balance healthy: honest sorrow for the cost of our forgiveness paired with surging anticipation for the day we drink wine anew beside the risen King.",
      livingApplication:
        "Next time you receive bread and cup—or sit down to an ordinary meal—pause for thirty seconds to glance both ways: thank Jesus for blood poured out 'for many' including you, and look forward to the table where every tear is wiped away.",
    },
    godCharacterRecap: {
      headline: "Jesus Signs the New Covenant in Blood—And Saves You a Seat at the Feast",
      attributes: ["Covenant-Maker", "Sin-Forgiver", "Servant-Sacrifice", "Banquet-Host"],
      summary:
        "Uniting Exodus 24, Jeremiah 31, and Isaiah 53 in four measured verses, Matthew 26:26–29 turns a night of betrayal into the promise of an eternal homecoming meal.",
    },
    quiz: [
      {
        prompt:
          "Why do modern critical editions (and BSB) omit the word 'new' before 'covenant' in Matthew 26:28 while keeping it in Luke 22:20 and 1 Corinthians 11:25?",
        options: [
          "Because Matthew stepped back from Jeremiah's pledge of forgiven covenant sins",
          "Because earliest witnesses omit new, matching Exodus, before later harmonizing",
          "Because tight papyrus column widths trimmed optional modifying adjectives",
          "Because the saying addressed a distinct bilateral treaty forged with Rome",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Exo 24:8; Luk 22:20",
        explanation:
          "Earliest Alexandrian witnesses (א, B, L, Z, Θ) read 'blood of the covenant' (diathēkēs, G1242)—echoing LXX Exodus 24:8 verbatim; later scribes likely harmonized Matthew toward Luke 22:20 and 1 Corinthians 11:25 by adding kainēs ('new').",
      },
      {
        prompt:
          "Which three Old Testament streams converge inside Jesus' single sentence in Matthew 26:28?",
        options: [
          "Babel's scattered builders, Deborah's song, and Haman's banquet decree",
          "Levitical dietary boundaries, Ezra's roster, and Proverbs on diligence",
          "Canticles' vineyard poetry, Nebuchadnezzar's statue, and Jonah's shade plant",
          "Sinai covenant blood, Jeremiah's pardon, and Isaiah's Servant for many",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Exo 24:8; Jer 31:34; Isa 53:12",
        explanation:
          "Within one breath, Jesus welds Exodus 24:8 (Sinai's blood oath), Jeremiah 31:34 (new-covenant pardon), and Isaiah 53:12 ('for many', peri pollōn) into His own death.",
      },
      {
        prompt:
          "What theological horizon does Matthew's choice of kainon ('new', G2537) rather than neos unveil in v. 29?",
        options: [
          "A qualitatively renewed creation banquet rather than merely fresh seasonal wine",
          "Concern that the Passover wine had soured during the prolonged evening meal",
          "A temporary pledge restricting shared table fellowship solely to Judea",
          "A delay postponing covenant forgiveness until Elijah's visible arrival",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Isa 25:6–9; Rev 19:9",
        explanation:
          "Greek kainon (G2537) denotes qualitative newness (distinct from neos, 'young in age') belonging to God's renewed creation—pointing the Last Supper ahead to Isaiah 25:6–9's and Revelation 19:9's wedding banquet.",
      },
    ],
    reflectionPrompt:
      "When you approach Jesus' table with heavy conscience, how does hearing both 'for the forgiveness of sins' and 'when I drink it anew with you' reshape your posture?",
  },

  "sch-john-19-tetelestai": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom onto three dense verses (John 19:28–30) where a three-beat tel- word cluster, a Passover hyssop stalk, and one triumphant perfect passive verb stamp Calvary permanently complete.",
    discoveryHook:
      "Hollywood loves turning a dying hero's final breath into a breathless sigh of surrender. John 19:30 shatters that script with a single triumphant Greek verb: Tetelestai! Written in the perfect passive tense, it announces a work accomplished once in history whose legal effect never expires—echoing Egyptian papyrus receipts stamped 'paid in full'—followed not by Jesus losing His spirit to Rome, but deliberately handing it over like a King dismissing the watch.",
    wordUnpacking: [
      {
        heading: "Tetelestai: Perfect Tense Force & Papyri Receipt Resonance",
        originalScript: "τετέλεσται",
        dir: "ltr",
        translit: "tetelestai",
        strongs: "G5055",
        lens: "grammar",
        body: "From teleō (G5055, 28×, 'bring to its goal, fulfill, complete, pay'), tetelestai stands in the perfect passive indicative—combining a decisive completed action in the past with ongoing, unbreakable results in the present: 'it stands finished.' Documentary papyri and ostraca from Roman Egypt occasionally stamped tetelestai (or simply tetel-) on tax receipts and invoices meaning 'paid in full.' Scholarly care holds both layers in balance: John's primary context is mission and Scripture fulfillment (note v. 28!), while the everyday commercial stamp adds a vivid, resonant picture of debt cleared to zero.",
      },
      {
        heading: "Three-Beat Tel- Cluster: Completion Built Into the Rhythm",
        originalScript: "τετέλεσται · τελειωθῇ",
        dir: "ltr",
        translit: "tetelestai / teleiōthē",
        strongs: "G5048",
        lens: "structure",
        body: "Watch English translations hide John's deliberate threefold echo across three tiny verses: v. 28a opens knowing all was already tetelestai ('accomplished'), v. 28b adds 'I am thirsty' so Scripture might be teleiōthē (G5048, 'brought to its full goal'), and v. 30 erupts in the lone final decree Tetelestai! Nothing at Golgotha spun off the rails or caught Jesus surprised. Even the parched cry fulfilling Psalm 69:21 happens inside sovereign intention.",
      },
      {
        heading: "Hyssōpō: Passover Doorposts Outside Jerusalem's Wall",
        originalScript: "ὑσσώπῳ",
        dir: "ltr",
        translit: "hyssōpō",
        strongs: "G5301",
        lens: "canonical-echo",
        body: "Mark and Matthew mention a 'reed' lifting the sour-wine sponge; John uniquely names a stalk of hyssop (hyssōpō, G5301). Pragmatically, a thin twig of Mediterranean marjoram (Origanum syriacum) would barely hold a heavy wet sponge—prompting critics to question the detail—yet Jesus may have hung close to eye level on a low Roman cross, and John prizes theology inside eyewitness memory. Across Scripture, hyssop brushes Passover lamb blood onto Egypt's doorposts (Exodus 12:22) and sprinkles purification in Psalm 51:7. Once again (cf. 1:29; 19:36), John flags Jesus as the true Passover Lamb.",
      },
      {
        heading: "Paredōken to Pneuma: Sovereign Surrender & Spirit Preview",
        originalScript: "παρέδωκεν τὸ πνεῦμα",
        dir: "ltr",
        translit: "paredōken to pneuma",
        strongs: "G3860",
        lens: "grammar",
        body: "Ordinary Greek authors describe dying passively ('he expired' or 'his spirit departed'). John breaks idiom: Jesus paredōken to pneuma ('handed over / yielded up His spirit', from paradidōmi, G3860). First, it fulfills John 10:18—no soldier ripped life from Him; He laid it down by choice. Second, watch John's quiet double meaning: throughout this Gospel, 'the spirit' can also point ahead to the Spirit Himself (7:39; 20:22). At the exact hour Jesus finishes His work, He bows calmly and hands the torch forward to Pentecost.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 12:21–23",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 21,
        endVerse: 23,
        role: "Passover Hyssop",
        insight:
          "Moses instructs elders to dip hyssop in lamb's blood so the destroyer passes over Israel's homes—reappearing quietly right beside Jesus' lips in John 19:29.",
      },
      {
        ref: "Psalm 69:21",
        bookCode: "PSA",
        chapter: 69,
        startVerse: 21,
        endVerse: 21,
        role: "Thirst Fulfillment",
        insight:
          "David's lament—'for my thirst they gave me vinegar to drink'—frames Jesus' intentional 'I am thirsty' (v. 28) inside righteous-sufferer prophecy.",
      },
      {
        ref: "John 10:17–18",
        bookCode: "JHN",
        chapter: 10,
        startVerse: 17,
        endVerse: 18,
        role: "Voluntary Life",
        insight:
          "'No one takes it from Me, but I lay it down of My own accord'—confirming paredōken (19:30) portrays royal sovereignty even in death.",
      },
      {
        ref: "Colossians 2:13–15",
        bookCode: "COL",
        chapter: 2,
        startVerse: 13,
        endVerse: 15,
        role: "Canceled Record",
        insight:
          "Paul echoes the debt-cleared resonance of Calvary: God nailed the written record of charges standing against us squarely to the cross.",
      },
    ],
    ancientWorldDepth: {
      headline: "Roman Sour Wine, Low Crosses & Egyptian Tax Ostraca",
      body: "The oxos ('sour wine', v. 29) sitting by Golgotha was not refined vintage—it was posca, the sharp, vinegar-water ration issued to Roman legions to fight thirst under Judean heat. Meanwhile, archaeology clarifies two famous touches in John 19: Roman crucifixion stakes often stood far lower than Renaissance paintings imagine, bringing a dying victim within arm's reach of a short hyssop branch. And from Oxyrhynchus and Karanis in Roman Egypt, hundreds of clay tax receipts (ostraca) and papyrus bills bear forms of teleō—often tetelestai—proving ordinary first-century merchants heard 'paid in full' whenever the verb echoed across a marketplace.",
    },
    faithSignificance: {
      headline: "Nothing Left for Guilty Hearts to Tack Onto Calvary's Receipt",
      gospelConnection:
        "Every rival religion spells redemption 'DO'—always demanding one more pilgrimage, vow, or anxious penance to balance yesterday's ledger. Christianity anchors its entire soul on one perfect passive verb: 'DONE' (tetelestai). Because the true Passover Lamb fulfilled Scripture's whole goal and handed over His spirit willingly, the debt that stood against sinners stays permanently stamped paid—without repeat sacrifices needed ever again.",
      whyItMatters:
        "Even forgiven Christians secretly try to make 'installment payments' through chronic self-flagellation, over-working for God's approval, or refusing to forgive themselves for confessed sin. Treating Calvary as a down payment subtly denies the grammar of the cross.",
      livingApplication:
        "Write down one recurring failure you keep mentally 'paying off' by replaying regret. Stamp one word over it in prayer—Tetelestai—and let gratitude replace penance as your fuel for obedience.",
    },
    godCharacterRecap: {
      headline: "The Passover Lamb Closes the Debt Ledger With Sovereign Peace",
      attributes: ["Mission-Completing", "Sovereign-in-Death", "Debt-Canceling", "Spirit-Bestowing"],
      summary:
        "Across three crisp verses threaded with tel- roots, hyssop, and willing surrender, John 19:28–30 proves redemption was completed once—standing permanently valid forever.",
    },
    quiz: [
      {
        prompt:
          "How should a disciplined scholar relate first-century Egyptian tax receipts stamped tetelestai to John 19:30?",
        options: [
          "Treat the scene as depicting Roman guards presenting an actual clay tax bill",
          "Dismiss any commercial paid-in-full resonance throughout ancient Koine usage",
          "Center on mission fulfillment first while honoring paid-in-full resonance",
          "Render the perfect passive verb simply as running short of allotted time",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Jhn 19:28–30; Col 2:14",
        explanation:
          "The threefold tel- cluster in John 19:28–30 highlights mission/Scripture fulfillment first, while Egyptian papyrus receipts stamped tetelestai (G5055) confirm the 'paid in full' resonance first-century ears knew well (Colossians 2:14).",
      },
      {
        prompt:
          "What distinct theological signal does John's unusual phrase paredōken to pneuma ('handed over His spirit', v. 30) transmit?",
        options: [
          "Jesus laid down His life voluntarily in full sovereignty, never helplessly",
          "Jesus slipped into deep unconsciousness without experiencing physical death",
          "Imperial soldiers forcibly terminated His breathing before final utterance",
          "John substituted an imprecise verb for ordinary Classical Greek expiration",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Jhn 10:17–18",
        explanation:
          "Paredōken to pneuma (from paradidōmi, G3860, 'hand over') portrays active, deliberate surrender—matching John 10:17–18 and hinting gently at the coming outpouring of the Spirit.",
      },
      {
        prompt:
          "Why does John specifically note a stalk of hyssop (hyssōpō, v. 29) instead of the generic 'reed' mentioned in Mark and Matthew?",
        options: [
          "To note that legionaries cultivated medicinal herb plots near the hillside",
          "To connect the crucified Jesus with Passover lamb blood on Israel's doors",
          "To imply the Synoptic Gospels misdated the execution to a different season",
          "To soften any echoing connection between Golgotha and righteous lament psalms",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Exo 12:21–23",
        explanation:
          "Hyssop (hyssōpō, G5301) brushed Passover blood onto Israel's doorposts in Exodus 12:21–23 and sprinkled purification (Psalm 51:7), reinforcing John's steady portrait of Jesus as the true Passover Lamb.",
      },
    ],
    reflectionPrompt:
      "What silent 'installment payment' are you still trying to add to a salvation Jesus already stamped Tetelestai—and what freedom opens if you take Him at His grammar?",
  },

  "sch-mat-28-matheteuo": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey all three verses of Matthew 28:18–20, where a lone main imperative, three orbit participles, a singular Trinitarian Name, and a fourfold 'all' sandwich define the church's mission.",
    discoveryHook:
      "Read Matthew 28:19–20 in English and it sounds like a four-item checklist: Go. Make disciples. Baptize. Teach. Greek syntax immediately clarifies the heartbeat. One single verb stands in the imperative mood—mathēteusate, 'make disciples!'—while three supporting participles show the launching step, doorway, and lifelong rhythm surrounding it. Better still, Jesus cradles that daring command inside four echoing uses of pas ('all')—guaranteeing His own daily presence until time runs out.",
    wordUnpacking: [
      {
        heading: "Mathēteusate: The Sole Finite Imperative",
        originalScript: "μαθητεύσατε",
        dir: "ltr",
        translit: "mathēteusate",
        strongs: "G3100",
        lens: "grammar",
        body: "From mathēteuō (G3100, only 4× in the NT: Matt 13:52; 27:57; 28:19; Acts 14:21) and cognate mathētēs ('learner, apprentice'), mathēteusate stands in the aorist active imperative—the lone finite command driving vv. 19–20. Notice the mission's target: Jesus never asks merely for quick decisions, ticket-punched converts, or event attendees. He commissions apprentices shaped into His likeness. Note too how Matthew balances honest syntax: an outward call ('all nations') centered firmly on lifelong transformation.",
      },
      {
        heading: "Three Supporting Participles: Going, Baptizing, Teaching",
        originalScript: "πορευθέντες · βαπτίζοντες · διδάσκοντες",
        dir: "ltr",
        translit: "poreuthentes / baptizontes / didaskontes",
        strongs: "G907",
        lens: "structure",
        body: "Around mathēteusate orbit three participles: aorist poreuthentes ('having gone / going'), present baptizontes (from baptizō, G907, 'baptizing'), and present didaskontes ('teaching them to obey'). Careful Greek grammar adds an honest check: 'attendant circumstance' aorist participles like poreuthentes before an imperative do carry genuine thrust to go—not merely passive 'wherever you happen to drift.' Yet structurally, travel launches the task, baptism marks covenant initiation, and obedience-focused teaching sustains the life—all three serving the centerpiece goal of making disciples.",
      },
      {
        heading: "Eis to Onoma: One Singular Triune Name",
        originalScript: "εἰς τὸ ὄνομα",
        dir: "ltr",
        translit: "eis to onoma",
        strongs: "G3686",
        lens: "canonical-echo",
        body: "Count singular versus plural carefully in v. 19: Jesus does not say 'into the names' (plural). He commands baptism eis to onoma—singular 'the Name' (G3686)—followed immediately by three distinct persons, each anchored by its own definite article: tou Patros ('the Father') kai tou Huiou ('the Son') kai tou Hagiou Pneumatos ('the Holy Spirit'). Rooted firmly in Old Testament monotheism (where 'the Name' stands for Yahweh's personal presence, Exod 3:15; Deut 6:4), Matthew closes his Gospel with effortless, radiant Trinitarian grammar.",
      },
      {
        heading: "Fourfold Pas: An Immanuel Inclusio From 1:23 to 28:20",
        originalScript: "πᾶς",
        dir: "ltr",
        translit: "pas",
        strongs: "G3956",
        lens: "structure",
        body: "Listen for the trumpet beat of pas ('all / every', G3956) locking these three verses together: (1) all authority in heaven and earth (v. 18, fulfilling Dan 7:14), (2) all nations (panta ta ethnē, v. 19, fulfilling God's Abrahamic oath in Gen 12:3!), (3) all I commanded (v. 20a), and (4) pasas tas hēmeras—literally 'all the days' ('always,' v. 20b). That closing promise—'I am with you'—snaps shut the golden bookend Matthew opened in 1:23: Immanuel, 'God with us.'",
      },
    ],
    companionScriptures: [
      {
        ref: "Daniel 7:13–14",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        role: "Authority Source",
        insight:
          "The resurrected Son of Man declares Daniel's vision fulfilled—'all authority in heaven and on earth has been given to Me'—launching global mission from a throne already won.",
      },
      {
        ref: "Genesis 12:1–3",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 1,
        endVerse: 3,
        role: "Nations Promise",
        insight:
          "Israel's founding call to bless 'all peoples on earth' reaches its New Testament crescendo in 'all nations' (panta ta ethnē, v. 19).",
      },
      {
        ref: "Matthew 1:22–23",
        bookCode: "MAT",
        chapter: 1,
        startVerse: 22,
        endVerse: 23,
        role: "Immanuel Bookend",
        insight:
          "Matthew opens with 'God with us' (Immanuel) and closes with 'I am with you always'—anchoring the entire Gospel inside Christ's abiding presence.",
      },
      {
        ref: "Matthew 11:28–30",
        bookCode: "MAT",
        chapter: 11,
        startVerse: 28,
        endVerse: 30,
        role: "Apprenticeship Tone",
        insight:
          "What does 'teaching them to obey' look like? Not crushing legalism, but stepping into the gentle, lowly Rabbi's shared yoke ('learn from Me').",
      },
    ],
    ancientWorldDepth: {
      headline: "Galilean Mountain Peaks & Roman World-Order Claims",
      body: "Notice Matthew's geography: the commission happens not on Jerusalem's temple steps, but on an unnamed mountain in 'Galilee of the Gentiles' (Matt 4:15; 28:16)—echoing the Sermon on the Mount (ch. 5), the Transfiguration (ch. 17), and Sinai's covenant mountain. Meanwhile, Roman imperial propaganda hailed Caesar as ruler over the inhabited earth (oikoumenē) bringing enforced peace (Pax Romana). Eleven ordinary fishermen—some still hesitating in doubt (v. 17!)—receive an audacious counter-empire summons: not conquered by legions, but gathered by apprenticeship and baptism into the Name of the triune God.",
    },
    faithSignificance: {
      headline: "Mission Rests on Christ's Authority and Presence—Not Your Charisma",
      gospelConnection:
        "If Matthew 28 began at v. 19, the task would crush every timid disciple flat. Thankfully it starts at v. 18 ('All authority has been given to Me') and finishes at v. 20b ('I am with you all the days'). Even more disarming is v. 17 right before it: 'some doubted'—and Jesus sends them anyway. The risen King sends ordinary, imperfect apprentices into the world carrying His Name and walking right beside them every single day.",
      whyItMatters:
        "Churches often swing between passive navel-gazing (forgetting the real launching force of poreuthentes) and frantic program-building (forgetting the slow, relational core of mathēteusate). Restoring Matthew's syntax keeps urgency and depth married together.",
      livingApplication:
        "Picture one ordinary rhythm in your week—a desk, neighborhood walk, family dinner, or hobby group—and ask Jesus how to invest patiently in one person's steady apprenticeship to Him this month.",
    },
    godCharacterRecap: {
      headline: "The All-Authoritative Triune King Walks Every Single Day Beside His Messengers",
      attributes: ["All-Authoritative", "Triune One", "Nations-Sending", "Immanuel Always"],
      summary:
        "Bracketing one blazing imperative inside four echoes of 'all' and the Immanuel promise, Matthew 28:18–20 sends imperfect learners into every nation under unshakeable presence.",
    },
    quiz: [
      {
        prompt:
          "How should a careful reader describe the grammatical relationship between poreuthentes ('go') and mathēteusate ('make disciples') in Matthew 28:19?",
        options: [
          "Make disciples is the lone imperative; go launches it with real outward thrust",
          "Go is the sole imperative, turning distant relocation into the central mandate",
          "Both verbs stand in future passive voice predicting an unmediated angel harvest",
          "Neither verbal command extends past the initial circle of eleven eyewitnesses",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Mat 28:19–20",
        explanation:
          "Nuanced Greek syntax honors both truths: mathēteusate (G3100) commands the core goal ('make disciples'), while the preceding attendant-circumstance aorist participle poreuthentes ('going') genuinely launches outward movement.",
      },
      {
        prompt:
          "Which Old Testament bookend matches Matthew's opening promise ('Immanuel') and closing phrase ('I am with you all the days', v. 20)?",
        options: [
          "Proverbs 31's acrostic portrait of the capable household matriarch",
          "Ruth's opening departure account traveling westward toward Bethlehem",
          "Daniel's initial exile chapter serving inside Nebuchadnezzar's court",
          "Matthew 1:23 quoting Isaiah's promise of God abiding directly with us",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Mat 1:22–23; 28:20",
        explanation:
          "Matthew frames his entire Gospel with the Immanuel inclusio—Christ's birth (1:22–23, quoting Isaiah 7:14) and Christ's ascension promise (28:20, 'all the days') both unveil God actively abiding with His people.",
      },
      {
        prompt:
          "What classic Trinitarian nuance sits inside Matthew 28:19's Greek phrase eis to onoma ('into the Name')?",
        options: [
          "It appears plural, naming three independent powers acting in harmony",
          "It stands singular, uniting one Name across three articulated Persons",
          "It leaves the Holy Spirit implicit inside the wider liturgical context",
          "It designates Jerusalem's sanctuary rather than God's shared essence",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Mat 28:19",
        explanation:
          "Singular onoma (G3686) guards strict monotheism while the repeated definite articles (tou Patros… tou Huiou… tou Hagiou Pneumatos) distinguish Father, Son, and Holy Spirit co-equally.",
      },
    ],
    reflectionPrompt:
      "Notice Matthew 28:17 says 'some doubted' right before Jesus sent them. What freeing honesty enters your calling when you remember mission rests on His authority and daily presence—not flawless confidence?",
  },

  "sch-luk-24-diermeneuo": {
    scopeKind: "macro-context",
    scopeSummary:
      "We follow the entire Emmaus encounter (Luke 24:25–32) from gentle rebuke through canonical exposition to broken bread, watching Jesus link opened scrolls directly to opened eyes.",
    discoveryHook:
      "Imagine standing on Easter Sunday with unlimited proof to flash—yet withholding your face for two hours just to teach a Bible study! On the seven-mile road to Emmaus, the risen Jesus turns two heart-crushed travelers into history's first graduate seminar in Christ-centered hermeneutics. Only after He opens Moses and every Prophet does He take, bless, break, and give ordinary supper bread—igniting cold despair into hearts that literally burn.",
    wordUnpacking: [
      {
        heading: "Diermēneuō: The Root of 'Hermeneutics'",
        originalScript: "διερμήνευσεν",
        dir: "ltr",
        translit: "diērmēneusen",
        strongs: "G1329",
        lens: "grammar",
        body: "Luke draws a compound verb appearing just 6× in the New Testament: diermēneuō (G1329), fusing dia- ('thoroughly, across') with hermēneuō ('interpret, translate')—the direct Greek ancestor of English 'hermeneutics.' Rather than cherry-picking two isolated proof-texts, Jesus walked systematically 'beginning with Moses and all the Prophets,' translating Israel's sprawling canon into one coherent story. Disciplined Christian reading borrows this exact balance: honor each passage's original voice, yet follow the sweeping highway leading toward Christ.",
      },
      {
        heading: "Diēnoigen & Diēnoichthēsan: Twin 'Opening' Verbs",
        originalScript: "διήνοιγεν · διηνοίχθησαν",
        dir: "ltr",
        translit: "diēnoigen / diēnoichthēsan",
        strongs: "G1272",
        lens: "structure",
        body: "Luke threads the compound verb dianoigō (G1272, 8×—'open wide, unlock') right through the climax of his Gospel: their eyes 'were opened' (aorist passive diēnoichthēsan, v. 31), He 'kept opening' the Scriptures (imperfect diēnoigen, v. 32), and just verses later He 'opened their minds' (v. 45). Notice the passive voice! Recognition is never manufactured by clever eyes alone; the risen Lord Himself unlocks sealed understanding through Word and Table together.",
      },
      {
        heading: "Edei: Divine Necessity of Suffering Before Glory",
        originalScript: "ἔδει",
        dir: "ltr",
        translit: "edei",
        strongs: "G1163",
        lens: "canonical-echo",
        body: "'Was it not necessary [edei, from dei, G1163] for the Christ to suffer these things and then to enter His glory?' (v. 26). That tiny impersonal verb dei signals divine necessity—Scripture's appointed design, not tragic bad luck. First-century travelers expected a conquering Davidic monarch who skipped agony entirely ('we had hoped He was the one to redeem Israel,' v. 21). Jesus rearranges their expectations in the exact order of Isaiah 53 and Psalm 22: cross first, crown second.",
      },
      {
        heading: "Kaiomenē & Table Verbs: Heat + Light Together",
        originalScript: "καιομένη",
        dir: "ltr",
        translit: "kaiomenē",
        strongs: "G2545",
        lens: "grammar",
        body: "Luke pairs crisp theology with radiant affection: 'Were not our hearts burning [kaiomenē, present passive participle of kaiō, G2545] within us?' Cold intellectualism dries the soul; anti-intellectual fervor drifts off the rails. Emmaus marries light and fire. And look at v. 30's four-verb rhythm—took bread, spoke a blessing, broke it, gave it to them—mirroring both the feeding of the 5,000 (Luke 9:16) and the Last Supper (Luke 22:19). Scripture opened the embers; shared hospitality struck the spark.",
      },
    ],
    companionScriptures: [
      {
        ref: "Luke 24:44–47",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 44,
        endVerse: 47,
        role: "Canon Witness",
        insight:
          "Completes the Emmaus class by naming all three divisions of Israel's Hebrew canon—Law, Prophets, and Psalms (Writings)—converging on suffering, resurrection, and global witness.",
      },
      {
        ref: "Luke 22:19",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 19,
        endVerse: 19,
        role: "Four-Verb Meal Echo",
        insight:
          "Took, gave thanks, broke, and gave—the exact eucharistic sequence reappearing at the Emmaus table in v. 30 where unrecognized eyes suddenly open.",
      },
      {
        ref: "John 5:39–40",
        bookCode: "JHN",
        chapter: 5,
        startVerse: 39,
        endVerse: 40,
        role: "Reading Key",
        insight:
          "Jesus challenges diligent scholars who study Scriptures thoroughly yet miss their center: 'these are the very Scriptures that testify about Me.'",
      },
      {
        ref: "Acts 8:30–35",
        bookCode: "ACT",
        chapter: 8,
        startVerse: 30,
        endVerse: 35,
        role: "Emmaus Reproduced",
        insight:
          "Luke's sequel immediately replays Emmaus on a desert chariot road: Philip starts from Isaiah 53 and explains the good news about Jesus.",
      },
    ],
    ancientWorldDepth: {
      headline: "Sixty Stadia, Dusty Sandals & Sacred Hospitality",
      body: "Earlier in v. 13, Luke notes Emmaus lay sixty stadia from Jerusalem—roughly seven miles, a leisurely two-hour uphill-and-downhill afternoon walk ideal for unbroken conversation. Crucially, travel culture across the ancient Levant treated evening hospitality to strangers as a sacred moral duty (compare Abraham in Genesis 18): when Jesus 'seemed to be going farther' (v. 28), urging Him indoors ('Stay with us!') turns a guest into host. Ironically, the stranger whom they invited to shelter promptly presides over the bread—reversing roles just like every gathering of the early church.",
    },
    faithSignificance: {
      headline: "The Risen Lord Refuses Shortcuts—He Meets Disappointed Hearts in the Text",
      gospelConnection:
        "If anyone possessed grounds to prove resurrection solely through spectacle, it was Jesus on Easter afternoon. Yet He deliberately restrains their eyes until He heals their reading of the Bible! Suffering had not invalidated God's promises—it fulfilled them. By grounding the empty tomb in Moses and the Prophets, Jesus ensures faith stands on bedrock truth, not fleeting adrenaline.",
      whyItMatters:
        "When prayers seem delayed or life takes a confusing detour, hearts drift toward Emmaus—walking away from Jerusalem convinced hope lost. Jesus does not shame honest grief; He walks patiently beside it, opening Scripture until perspective returns and disappointment catches fire.",
      livingApplication:
        "Open one Old Testament chapter this week—not hunting for trivia, and not rushing to check a box—and pray aloud with Emmaus travelers: 'Lord, open the Scriptures and open my eyes to see Your heart on this page.'",
    },
    godCharacterRecap: {
      headline: "The Risen Savior Walks Seven Slow Miles to Set Discouraged Hearts Ablaze",
      attributes: ["Master Interpreter", "Patient Companion", "Eye-Opener", "Heart-Igniter"],
      summary:
        "Linking thorough hermeneutics (diermēneuō), opened eyes (dianoigō), and hospitality around broken bread, Luke 24:25–32 turns grief into glowing resurrection certainty.",
    },
    quiz: [
      {
        prompt:
          "How do the twin occurrences of dianoigō ('open wide', G1272) in Luke 24:31–32 work together with diēnoixen in v. 45?",
        options: [
          "They portray disciples unlocking heavy iron temple doors prior to evening",
          "They link opened Scripture, eyes, and minds as the Lord's unlocking work",
          "They hint that the travelers located a hidden scroll archive inside Emmaus",
          "They contrast quiet roadside teaching with bold public preaching in Acts",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Luk 24:31–32, 45",
        explanation:
          "Luke deliberately repeats dianoigō (G1272, 'open wide') across vv. 31, 32, and 45 to unite Christ's opening of the Scriptures with His sovereign opening of human eyes and minds.",
      },
      {
        prompt:
          "Which earlier meal in Luke shares the exact four-verb sequence—took, blessed, broke, and gave—found at Emmaus in Luke 24:30?",
        options: [
          "Martha hurrying to serve evening guests inside the home at Bethany",
          "Tax collectors reclining at a welcoming celebration hosted by Levi",
          "The Passover Last Supper as well as the feeding of the five thousand",
          "Herod's lavish birthday banquet remembered in the Gospel of Mark",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Luk 22:19",
        explanation:
          "Luke's unmistakable four-verb cadence—took, blessed, broke, and gave (echoing Luke 9:16 and 22:19)—turns the humble Emmaus supper into a recognition moment echoing Christ's self-giving table.",
      },
      {
        prompt:
          "What expectation did Jesus gently overturn using the little verb edei ('Was it not necessary…?', v. 26)?",
        options: [
          "Expecting Messiah to conquer without suffering before entering His glory",
          "Assuming Moses personally dictated every canonical prophetic scroll",
          "Hoping Roman garrisons would withdraw peacefully during Passover week",
          "Following the custom of walking seven miles on the opening weekday",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Luk 24:25–27; Isa 53",
        explanation:
          "By stressing divine necessity with edei (from dei, G1163), Jesus re-centered the travelers' expectations around Isaiah 53's pattern: suffering first, glory second.",
      },
    ],
    reflectionPrompt:
      "If Jesus quietly joined your afternoon walk today, what disappointment would He gently reframe through Scripture's pattern of suffering leading to glory?",
  },

  "sch-w6-jhn-20-thomas": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Thomas's articular confession (John 20:28), Jesus' blessing over unseen faith (v. 29), and John's purposeful textual ending (v. 31) that seals the Gospel's opening deity claim.",
    discoveryHook:
      "No devout first-century Jew ever used God's Name as a startled curse word. So when skeptical Thomas looks straight into scarred hands and speaks to Jesus—'My Lord and my God!'—he drops the loudest theological climax in all four Gospels. Wearing double Greek definite articles and personal possessives, his cry echoes Psalm 35 verbatim, confronts Emperor Domitian's arrogant court title, and closes the mighty arch John launched in 1:1: 'the Word was God.'",
    wordUnpacking: [
      {
        heading: "Ho Kyrios Mou: Articular Vocative of Covenant Allegiance",
        originalScript: "ὁ κύριός μου",
        dir: "ltr",
        translit: "ho kyrios mou",
        strongs: "G2962",
        lens: "grammar",
        body: "Read Thomas's Greek syntax closely: ho kyrios mou kai ho theos mou—literally 'the Lord of me, and the God of me.' In Greek, a nominative carrying a definite article routinely functions as an emphatic, direct vocative—and John kills any ambiguity with eipen autō ('said to Him,' v. 28). Across the Septuagint, kyrios (G2962) stood in place of Israel's sacred Name YHWH. Adding the personal pronoun mou ('my') turns abstract orthodoxy into surrendered personal trust.",
      },
      {
        heading: "Ho Theos Mou: Closing John's Inclusio & Echoing Psalm 35",
        originalScript: "ὁ θεός μου",
        dir: "ltr",
        translit: "ho theos mou",
        strongs: "G2316",
        lens: "canonical-echo",
        body: "Pairing ho theos mou (G2316) right beside ho kyrios mou reproduces LXX Psalm 34:23 (35:23 MT, Hebrew ʾĔlōhay waʾăḏōnāy, 'my God and my Lord')—addressed exclusively to Yahweh! Remember too how holy messengers react whenever misdirected worship happens: Paul tears his robes (Acts 14:14–15), and John's own angel says firmly, 'Do not do that! Worship God!' (Rev 22:9). Jesus does the exact opposite: He accepts Thomas's worship warmly—sealing the Gospel's grand inclusio begun in 1:1 ('the Word was God') and 1:18 ('the one and only God').",
      },
      {
        heading: "Sēmeia & Makarioi: Signs Aimed Past the Eyes",
        originalScript: "σημεῖα",
        dir: "ltr",
        translit: "sēmeia",
        strongs: "G4592",
        lens: "structure",
        body: "Verse 30 calls Jesus' miraculous deeds sēmeia (G4592, 77×, 'signs')—never mere circus wonders, always road-signs pointing to who He is. Yet notice the gentle irony crowning vv. 27–29: the text never even states Thomas actually poked the scars! Seeing and hearing the risen Lord sufficed. Immediately Jesus shifts His gaze straight past the locked room to bless every future reader: makarioi ('blessed') are those who never physically touched nail marks and yet trust the faithful eyewitness record.",
      },
      {
        heading: "Pisteuēte vs. Pisteusēte: A Dual-Gift Textual Variant",
        originalScript: "πιστεύητε · πιστεύσητε",
        dir: "ltr",
        translit: "pisteuēte / pisteusēte",
        strongs: "G4100",
        lens: "grammar",
        body: "Open the critical apparatus at John 20:31 and discover a famously balanced textual variant. Half the premier ancient witnesses (including P66vid, א*, B) read present subjunctive pisteuēte ('that you may keep on believing'—encouraging weary believers to persevere). Other weighty witnesses (A, C, D, W, Majority) read aorist subjunctive pisteusēte ('that you may come to believe'—evangelistic invitation to seekers). Either reading centers on the same goal of pisteuō (G4100): not dry agreement, but receiving 'life in His name.'",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 35:22–24",
        bookCode: "PSA",
        chapter: 35,
        startVerse: 22,
        endVerse: 24,
        role: "Exact LXX Echo",
        insight:
          "David cries 'my God and my Lord' directly to Yahweh—the exact articular pair Thomas redirects unmistakably toward the risen Jesus.",
      },
      {
        ref: "John 1:1–2",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 1,
        endVerse: 2,
        role: "Opening Bookend",
        insight:
          "What John's prologue declared to readers ('the Word was God'), Thomas confesses aloud from the center of the story.",
      },
      {
        ref: "John 1:18",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 18,
        endVerse: 18,
        role: "Deity Bridge",
        insight:
          "Earliest papyri read monogenēs theos ('the one and only Son, who is Himself God')—bridging the Prologue straight into John 20:28.",
      },
      {
        ref: "Revelation 22:8–9",
        bookCode: "REV",
        chapter: 22,
        startVerse: 8,
        endVerse: 9,
        role: "Contrast Test",
        insight:
          "When John bows to an angel, heaven refuses the worship immediately—magnifying why Jesus' warm acceptance of Thomas's confession speaks volumes.",
      },
    ],
    ancientWorldDepth: {
      headline: "Reclaiming Emperor Domitian's Title in Ephesus",
      body: "Ancient historians Suetonius and Cassius Dio record that Roman Emperor Domitian (AD 81–96)—reigning right around the decades John's Gospel circulated in Asia Minor—ordered imperial officials and letters to address him as Dominus et Deus noster ('Our Lord and God'). In an empire where declining Caesar's incense meant economic ruin or worse, John 20:28 rings out with fearless political courage: the true 'Lord and God' wears neither purple laurel nor marble palace—He stands inside a locked room bearing nail marks on His wrists.",
    },
    faithSignificance: {
      headline: "Honest Doubt Meets Patient Scars—And Rises Into Worship",
      gospelConnection:
        "Notice how gently Jesus handles Thomas. He never scolds him for missing Sunday evening, never kicks him out of the Twelve, and never hides His wounds. He repeats Thomas's exact demand word for word ('finger… hands… side') with disarming grace, inviting wounded skepticism all the way to the highest confession in the New Testament. Honest questions brought into the room with Jesus never scare Him.",
      whyItMatters:
        "Modern believers inherit two temptations: cynically demanding total scientific proof before trusting, or hiding doubts behind plastic smiles. John 20:24–31 validates a healthier path—bring real questions into gathered fellowship, fix your eyes on credible eyewitness signs, and let 'my Lord and my God' become deeply personal.",
      livingApplication:
        "Name one honest doubt or lingering disappointment before Jesus without polishing it up. Then turn Thomas's confession slowly into a prayer—emphasizing both possessive words: 'MY Lord… and MY God.'",
    },
    godCharacterRecap: {
      headline: "The Scarred King Welcomes Honest Doubt and Accepts Heaven's Highest Praise",
      attributes: ["Lord & God", "Doubt-Welcoming", "Caesar-Outshining", "Life-Giving Name"],
      summary:
        "Sealing the inclusio opened in John 1:1, Thomas's confession unites Israel's monotheism with fearless witness—and passes Jesus' special blessing across twenty centuries to us.",
    },
    quiz: [
      {
        prompt:
          "How does the historical context of Emperor Domitian (AD 81–96) sharpen the impact of Thomas's words in John 20:28?",
        options: [
          "Domitian claimed Lord and God, making Thomas's cry bold exclusive loyalty",
          "Domitian sponsored the copying and circulation of John's Gospel in Rome",
          "Domitian coined the title kyrios specifically for public Ephesian theater",
          "Domitian outlawed Sunday assemblies meeting behind unlocked house doors",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Jhn 20:28",
        explanation:
          "Against imperial propaganda demanding worship of Caesar as Dominus et Deus noster ('Our Lord and God'), John places ho kyrios mou kai ho theos mou exclusively on a disciple's lips before the scarred, risen Christ.",
      },
      {
        prompt:
          "Why does Revelation 22:8–9 provide such a decisive comparison test for Jesus' response to Thomas in John 20:28–29?",
        options: [
          "Because Revelation portrays angels receiving divine honor when addressed in Hebrew",
          "Because early Asian copies trimmed Thomas's confession from the closing chapter",
          "Because holy angels refuse worship, whereas Jesus welcomes and blesses Thomas",
          "Because both episodes unfold upon the same rocky island inside the Aegean Sea",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Rev 22:8–9",
        explanation:
          "Comparing righteous beings who strictly refuse worship ('Do not do that!' in Revelation 22:8–9) with Jesus accepting 'my Lord and my God' confirms Thomas's words were genuine worship rather than a startled exclamation.",
      },
      {
        prompt:
          "What two complementary pastoral purposes emerge from the early textual variant between pisteuēte and pisteusēte in John 20:31?",
        options: [
          "Setting aside written scrolls versus memorizing spoken Aramaic proverbs",
          "Ongoing perseverance in belief alongside initial entry into saving faith",
          "Discounting Thomas's report versus verifying Christ's bodily nail marks",
          "Detaching the prologue hymn from the Gospel's concluding chapter frame",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Jhn 20:30–31",
        explanation:
          "Whether the original read present subjunctive pisteuēte ('keep on believing', P66vid, א*, B) or aorist subjunctive pisteusēte ('come to believe', A, C, D, W), John wrote credible eyewitness signs so both seekers and disciples enjoy enduring life in Jesus' name.",
      },
    ],
    reflectionPrompt:
      "Notice Jesus locked straight onto you in John 20:29—blessing those who have not seen and yet believe. Where does that personal blessing steady your faith this week?",
  },
};
