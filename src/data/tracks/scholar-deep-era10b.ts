import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 10b: Pauline Epistles Core
 * (1 Corinthians 15, 2 Corinthians 5, Romans 1–11)
 * 10 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Greek & Hebrew unpacking,
 * inline companion BSB Scriptures, ancient-world & manuscript depth,
 * Christian faith synthesis, and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_10B: Record<string, ScholarDeepUpgrade> = {
  "sch-1co-15-creed": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine six dense verses because they embed the earliest surviving Christian confession—circulating in Jerusalem within two to five years of Calvary.",
    discoveryHook:
      "Before a single Gospel was written, believers in Jerusalem were already reciting a razor-sharp four-line creed: Christ died, was buried, has been raised, and appeared. Paul introduces those lines with formal rabbinic hand-off verbs used to guard sacred tradition without alteration. Even skeptical historians who reject the resurrection concede this confession predates Paul's letter by two decades—meaning Easter proclamation stood at the church's very foundation, far too early for legendary drift.",
    wordUnpacking: [
      {
        heading: "Paredōka & Parelabon: Formal Rabbinic Transmission",
        originalScript: "παρέδωκα · παρέλαβον",
        dir: "ltr",
        translit: "paredōka · parelabon",
        strongs: "G3880",
        lens: "grammar",
        body: "English translations smoothly say 'I passed on' and 'I received,' yet Greek listeners heard the technical vocabulary of disciplined oral preservation. Paradidōmi (G3860) and paralambanō (G3880) mirror the Hebrew rabbinic pair māsar ('hand down intact', H4560) and qibbēl ('officially receive', cf. Pirkei Avot 1:1)—the exact verbs Paul also employs for the Lord's Supper tradition in 1 Corinthians 11:23. Placing them inside vv. 3–5 marks off what follows as fixed, pre-Pauline apostolic testimony rather than private opinion or creative improvisation. Crucially, the phrase en prōtois ('of first importance', G4413) signals rank as well as sequence: lose this core and the entire gospel unravels.",
      },
      {
        heading: "Four Hoti Lines & the Perfect Passive Egēgertai",
        originalScript: "ἐγήγερται",
        dir: "ltr",
        translit: "egēgertai",
        strongs: "G1453",
        lens: "structure",
        body: "Four rhythmic hoti ('that') clauses shape vv. 3–5 like a memorized liturgical confession: 'that Christ died' (apethanen, aorist), 'that He was buried' (etaphē, aorist), 'that He has been raised' (egēgertai, perfect passive), and 'that He appeared' (ōphthē, aorist passive). Watch that deliberate tense shift on line three. Dying and burial are completed past events recorded in the aorist, yet 'has been raised' shifts abruptly into the Greek perfect passive—announcing a past historical event whose living result continues unbroken in the present. Jesus was not merely resuscitated for a week; He stands risen right now.",
      },
      {
        heading: "Kata tas Graphas: Twice Anchored in Israel's Story",
        originalScript: "κατὰ τὰς γραφάς",
        dir: "ltr",
        translit: "kata tas graphas",
        strongs: "G266",
        lens: "canonical-echo",
        body: "Twice in two verses Paul anchors events 'according to the Scriptures'—both Christ's death 'for our sins' (hyper tōn hamartiōn hēmōn, G266) and His third-day rising. Grammatically, the prepositional phrase frames the creed inside covenant promise rather than raw accident. Canonically, it gathers up threads running from Isaiah 53:4–12 (the Servant pierced for transgressions and seeing light after anguish) and Hosea 6:2 (life restored on the third day), while Psalms 16:10 echoes in early preaching (Acts 13:35). Even the earliest creed refuses to treat Calvary as a tragic surprise.",
      },
      {
        heading: "Ōphthē × 4: Living, Checkable Eyewitnesses",
        originalScript: "ὤφθη",
        dir: "ltr",
        translit: "ōphthē",
        strongs: "G3708",
        lens: "grammar",
        body: "The aorist passive ōphthē (from horaō, G3708, 'appeared / was seen') marches across vv. 5–8 like courtroom exhibits: to Cephas (Aramaic name for Peter), to the Twelve, to more than five hundred brothers and sisters at once, to James, to all the apostles, and finally to Paul himself. In Septuagint Greek, ōphthē frequently narrates concrete divine appearances (e.g., Gen 12:7; Exod 3:2), yet here the added parenthetical note—'most of whom are still living'—grounds the encounters in public verifiability. Skeptical Corinthians were invited to cross the Aegean and ask surviving witnesses face-to-face.",
      },
    ],
    companionScriptures: [
      {
        ref: "Galatians 1:18–20",
        bookCode: "GAL",
        chapter: 1,
        startVerse: 18,
        endVerse: 20,
        role: "Historical Anchor",
        insight:
          "Three years after conversion (c. AD 35–36), Paul spent fifteen days in Jerusalem personally interviewing Peter (Cephas) and James—the exact two named individuals in 1 Cor 15:5 and 7.",
      },
      {
        ref: "Isaiah 53:5–6",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 5,
        endVerse: 6,
        role: "Atonement Scripture",
        insight:
          "Behind 'died for our sins according to the Scriptures' stands Isaiah's Servant, pierced for our transgressions and bearing the iniquity laid upon Him by YHWH.",
      },
      {
        ref: "Hosea 6:2",
        bookCode: "HOS",
        chapter: 6,
        startVerse: 2,
        endVerse: 2,
        role: "Third-Day Echo",
        insight:
          "Israel's restoration hope—'on the third day He will raise us up, that we may live in His presence'—supplies canonical resonance for the creed's 'on the third day.'",
      },
      {
        ref: "Acts 13:30–34",
        bookCode: "ACT",
        chapter: 13,
        startVerse: 30,
        endVerse: 34,
        role: "Apostolic Pattern",
        insight:
          "Paul's synagogue sermon mirrors the creed's exact sequence: eyewitness appearances over many days, divine fulfillment of Scripture, and a body raised never to see decay.",
      },
    ],
    ancientWorldDepth: {
      headline: "Aramaic Fingerprints & Public Eyewitness Culture",
      body: "Writing from Ephesus around AD 55, Paul reaches back roughly twenty years to a creedal unit bearing unmistakable Semitic marks: Peter appears under his Aramaic name Cephas (rather than Greek Petros), clauses march in paratactic kai hoti rhythm, and 'the Twelve' functions as a fixed title even before Matthias replaced Judas. Greco-Roman mythmakers routinely tucked golden ages into a misty past beyond living memory; Paul does the opposite, placing two former skeptics (Jesus' brother James and Paul the persecutor) alongside 500+ named-group witnesses—'most of whom are still living'—directly inside the lifespan of the first generation.",
    },
    faithSignificance: {
      headline: "Faith Stands on an Empty Tomb Within Living Memory",
      gospelConnection:
        "Christianity is not a collection of comforting maxims floating above history; it is good news tethered to a dead body, a sealed grave, and a living Lord seen by former enemies. Because Christ died for our sins and egēgertai—remains risen today—forgiveness is grounded in accomplished fact.",
      whyItMatters:
        "Whenever doubt whispers that the resurrection was a late pious myth invented centuries after Jesus, 1 Corinthians 15:3–8 answers calmly with hard chronology. The church's highest claim was already fixed in Jerusalem before the ink dried on the earliest New Testament letter.",
      livingApplication:
        "Memorize the four core lines of vv. 3–5 this week—died, buried, raised, appeared—and notice how anchoring your witness in the historic 'first importance' frees conversations from side debates and points straight to the living Jesus.",
    },
    godCharacterRecap: {
      headline: "The God of Scripture Keeps His Word in Public History.",
      attributes: ["Promise-Fulfiller", "Living-Redeemer", "Witness-Confirmed", "Grace-Revealer"],
      summary:
        "Across rabbinic transmission, perfected resurrection grammar, and checkable eyewitnesses, God anchors our eternal hope inside verifiable history rather than fragile myth.",
    },
    quiz: [
      {
        prompt:
          "Why does Paul's shift from aorist verbs ('died', 'buried') to the Greek perfect passive egēgertai ('has been raised', v. 4) matter?",
        options: [
          "It marks the resurrection as a past historical event whose living effect continues unbroken right now",
          "It signals an eschatological event awaiting the parousia rather than present reality",
          "It characterizes the raising of Jesus as a completed episode parallel to temporary resuscitations recorded in the Gospels",
          "It softens bodily claims into a figurative statement about courage enduring after Calvary",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "1 Cor 15:4",
        explanation:
          "The Greek perfect passive egēgertai (G1453) links a completed past action (third-day rising) with an ongoing present reality: Christ remains risen and reigning today.",
      },
      {
        prompt:
          "What historical significance attaches to the verbs parelabon ('received') and paredōka ('passed on') combined with naming Cephas and James?",
        options: [
          "They mark a personal revelation Paul composed independently in Ephesus before consulting the Jerusalem pillars",
          "They mirror Hellenistic administrative formulas confirming Paul verified his gospel through official imperial archives",
          "They echo initiation phrases borrowed from Corinthian mystery cults promising symbolic rebirth to select devotees",
          "They are formal tradition-preservation verbs echoing Jerusalem testimony Paul received shortly after conversion",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Gal 1:18–19",
        explanation:
          "Paralambanō (G3880) and paradidōmi (G3860) mirror rabbinic hand-off language (māsar/qibbēl), confirming the creed dates back within two to five years of Calvary (cf. Gal 1:18–19) rather than late legend.",
      },
      {
        prompt:
          "Why does the parenthetical comment 'most of whom are still living' (v. 6) strengthen Paul's argument to skeptical Corinthians?",
        options: [
          "It ensures uniformity across every narrative detail in the four Gospel accounts",
          "It frames the resurrection inside testable, living memory, unlike legends set in a distant untraceable past",
          "It suggests surviving delegates traveled to Corinth to oversee doctrinal disputes",
          "It replaces Old Testament prophetic confirmation with majority statistical consensus among Galilean disciples",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "1 Cor 15:6",
        explanation:
          "By pointing to hundreds of surviving contemporaries—alongside former skeptics like James and Paul himself—Paul invites public verification instead of blind credulity.",
      },
    ],
    reflectionPrompt:
      "When modern cynicism makes the gospel feel fragile, how does resting on a confession circulating within five years of Calvary—and a Savior who 'has been raised' and lives today—steady your courage to speak of Him?",
  },

  "sch-w7-1co-15-soma": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read across seventeen soaring verses (1 Cor 15:42–58) to see Paul correct the myth of disembodied afterlife, taunt death through Isaiah and Hosea, and tie cosmic victory straight to everyday labor.",
    discoveryHook:
      "Few English translations have accidentally misled more Christians than the phrase 'spiritual body.' Hearing 'spiritual,' modern readers picture a glowing, weightless ghost floating through clouds. In Koine Greek, adjectives ending in -ikos tell you what animates or powers something, not what substance it is made of. Paul is promising a tangible, redeemed physical body energized forever by God's own Spirit—and ending his grand resurrection crescendo by declaring that not one quiet act of faithful service will ever vanish into dust.",
    wordUnpacking: [
      {
        heading: "Sōma Psychikon vs. Sōma Pneumatikon: Powered-By Grammar",
        originalScript: "σῶμα ψυχικὸν · σῶμα πνευματικόν",
        dir: "ltr",
        translit: "sōma psychikon · sōma pneumatikon",
        strongs: "G4152",
        lens: "grammar",
        body: "English hears 'natural' (psychikon, G5591) versus 'spiritual' (pneumatikon, G4152) as 'physical' versus 'non-physical.' Greek grammar draws a completely different line. A noun describes substance (sōma, G4983, 'body'—in Paul, almost always corporeal), while the -ikos adjective identifies the governing animating principle. Think of a diesel ship: it is not made of diesel; it is made of steel and powered by diesel. Likewise, our present mortal body (sōma psychikon) echoes Genesis 2:7—animated by perishable soul-life (psychē)—whereas the resurrection body (sōma pneumatikon) is a real, touchable body animated forever by God's indestructible Spirit, matching the risen Jesus eating broiled fish in Luke 24:42–43.",
      },
      {
        heading: "Four Seed-to-Harvest Contrasts: Continuity & Transformation",
        originalScript: "φθορά · ἀφθαρσία",
        dir: "ltr",
        translit: "phthora · aphtharsia",
        strongs: "G861",
        lens: "structure",
        body: "Four rapid passive pairs stack across vv. 42–44—'it is sown... it is raised': phthora ('perishable/decaying', G5356) becomes aphtharsia ('imperishable', G861); dishonor becomes glory; weakness becomes power; natural becomes Spirit-animated. Notice the singular continuity across every pair: the same 'it' planted like a bare seed erupts into glory. God does not discard creation as junk and start over with ghosts; He clothes the mortal frame over with athanasia ('deathlessness / immortality', G110) until decay loses all jurisdiction.",
      },
      {
        heading: "En Atomō: Indivisible Blink & Prophetic Taunt",
        originalScript: "ἐν ἀτόμῳ",
        dir: "ltr",
        translit: "en atomō",
        strongs: "G823",
        lens: "canonical-echo",
        body: "Paul's rare NT hapax atomos (G823, literally 'uncuttable / indivisible instant') describes a sudden transformation faster than the blink of an eye at the final trumpet (vv. 51–52). Immediately afterward, vv. 54–55 fuse two Old Testament promises into a victory chant: Isaiah 25:8 ('Death is swallowed up in victory', nikos, G3534) and Hosea 13:14 ('Where, O Death, is your victory? Where, O Death, is your sting?', kentron, G2759). Notice the daring inversion of Hosea: originally Hosea summoned death's plagues in judgment; now Christ's resurrection turns the prophet's words into a taunt mocking a disarmed scorpion whose stinger snapped on Calvary.",
      },
      {
        heading: "Kopos Is Never Kenos: Resurrection Ethics",
        originalScript: "κόπος · κενός",
        dir: "ltr",
        translit: "kopos · kenos",
        strongs: "G2873",
        lens: "grammar",
        body: "The soaring theological summit drops straight to ground level with 'Therefore' (hōste, v. 58). Kopos (G2873) names exhausting, sweat-drenched toil—not breezy hobbies—and Paul sets it opposite kenos ('empty, hollow, futile', G2756). Because death does not get the final word over matter or history, faithful labor 'in the Lord' carries permanent resonance into God's new world. Every quiet mercy, faithful prayer, and honest task done unto Christ is preserved rather than erased.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:7",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 7,
        endVerse: 7,
        role: "First Adam Source",
        insight:
          "Paul cites Genesis 2:7 verbatim in v. 45 ('became a living soul'), contrasting the dust-animated first Adam with the Last Adam who became a life-giving Spirit.",
      },
      {
        ref: "Luke 24:39–43",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 39,
        endVerse: 43,
        role: "Embodied Proof",
        insight:
          "The risen Christ explicitly rejects being a ghost ('a spirit does not have flesh and bones') and eats broiled fish—living portrait of a sōma pneumatikon.",
      },
      {
        ref: "Isaiah 25:8",
        bookCode: "ISA",
        chapter: 25,
        startVerse: 8,
        endVerse: 8,
        role: "Victory Feast",
        insight:
          "Promises YHWH will swallow up death forever and wipe tears from every face on His mountain—fulfilled decisively when the mortal puts on immortality.",
      },
      {
        ref: "Hosea 13:14",
        bookCode: "HOS",
        chapter: 13,
        startVerse: 14,
        endVerse: 14,
        role: "Prophetic Taunt",
        insight:
          "Paul adapts the Septuagint reading of Hosea's dramatic summons to death, turning its sharp stinger into an ironic trophy taunt over a defeated tyrant.",
      },
    ],
    ancientWorldDepth: {
      headline: "Isthmian Wreaths & the Early Manuscript Crux in v. 51",
      body: "Corinthian believers knew fading glory firsthand: every two years, athletes competed at Corinth's Isthmian Games for perishable pine or celery crowns that dried brown within days. Against that Greek backdrop—and Platonist dreams of shedding the 'prison-house of the body'—Paul promises aphtharsia ('imperishable' embodiment). Meanwhile, v. 51 holds a famous textual crux across early witnesses: Vaticanus (B), D2, and the Byzantine line read 'we will not all sleep, but we will all be changed,' whereas ℵ* and C invert the negative ('we will all sleep, but not all will be changed') and P46 negates both clauses. External stability and alignment with 1 Thessalonians 4:15–17 strongly confirm B's reading: whether alive or asleep when Christ returns, every believer receives total transformation.",
    },
    faithSignificance: {
      headline: "God Does Not Discard His Creation—He Upgrades It Forever",
      gospelConnection:
        "Because the Last Adam absorbed the law's sting of sin and crushed death's authority on Calvary (vv. 56–57), resurrection is not an escape from physical life; it is the healing and glorification of God's good creation in Christ.",
      whyItMatters:
        "A ghostly afterlife makes bodily care, justice, grief, and ordinary work feel disposable. A Spirit-powered physical resurrection affirms that our bodies, tears, and daily fidelity matter eternally to the Creator who calls us His own.",
      livingApplication:
        "Choose one demanding, unseen act of kopos today—caring for a tiring neighbor, fixing something broken, praying faithfully for a straying child—and do it gladly beneath v. 58's promise: in the Lord, none of it is empty.",
    },
    godCharacterRecap: {
      headline: "The Creator Who Shaped Dust Refuses to Let Death Keep a Single Piece.",
      attributes: ["New-Creation-Artist", "Death-Swallower", "Victory-Giver", "Labor-Preserver"],
      summary:
        "Paul's resurrection finale proves God redeems physical bodies rather than abandoning them, disarming death permanently and securing every faithful act inside eternity.",
    },
    quiz: [
      {
        prompt:
          "How does Greek -ikos morphology resolve the common misunderstanding of sōma pneumatikon ('spiritual body') in 1 Cor 15:44?",
        options: [
          "It depicts the resurrection state as disembodied light echoing Platonic dualism in Greek thought",
          "It implies believers receive an unrelated substance lacking organic continuity with mortal life",
          "It classifies resurrection alongside angelic beings who never inhabited created physical matter",
          "It describes a real physical body powered and animated forever by God's Spirit rather than mortal soul-life",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Luke 24:39–43",
        explanation:
          "In Greek, -ikos adjectives name the animating power source (analogous to 'diesel ship'), so sōma pneumatikon (G4152) names an embodied life energized eternally by the Spirit, just as the risen Jesus ate fish in Luke 24:39–43.",
      },
      {
        prompt:
          "Which textual reading of 1 Corinthians 15:51 is best supported by Vaticanus (B), Byzantine witnesses, and 1 Thessalonians 4:15–17?",
        options: [
          "We will all die, and none of our mortal frames will undergo transformation",
          "We will not all stay awake, and only a remnant will receive bodily change",
          "We will not all sleep, but we will all be changed at the final trumpet",
          "We will all sleep briefly before living apostles enter the age ahead",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "1 Cor 15:51",
        explanation:
          "Supported by Vaticanus (B), D2, the Byzantine line, and 1 Thessalonians 4:15–17, the reading confirms that some believers remain alive at Christ's return while others have died, yet every single believer shares the instantaneous transformation into imperishable life.",
      },
      {
        prompt:
          "Why does Paul close a soaring doctrinal chapter on Isaiah 25:8 and Hosea 13:14 with the word 'kopos' (exhausting labor) in v. 58?",
        options: [
          "Because physical resurrection guarantees faithful obedience in the Lord is permanently meaningful, never futile",
          "Because sustained ascetical toil prepares the mortal frame to inherit incorruptibility on its own merit",
          "Because Paul limits lasting eternal significance strictly to full-time apostolic proclamation and church planting",
          "Because earthly creation faces total dissolution, making inward contemplation the sole labor preserved forever",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Isa 25:8; Hos 13:14",
        explanation:
          "Defeating death secures history itself—turning quiet, weary acts of service (kopos, G2873) into lasting investments inside God's coming kingdom rather than empty futility (kenos, G2756).",
      },
    ],
    reflectionPrompt:
      "Which tiring, unseen responsibility feels tempted by futility right now—and how does knowing Christ disarmed death's sting turn that labor back into hope?",
  },

  "sch-2co-5-reconcile": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step across eight tight verses (2 Cor 5:14–21) to trace Christ's constraining love from the death of all, through new creation, straight into the Great Exchange of Calvary.",
    discoveryHook:
      "Behind Paul's pastoral defense to a suspicious Corinthian church sits one of the most staggering sentences in human language. Inside a single Greek clause (v. 21), two transfers collide at the cross: the sinless Son steps into our sin-record so that rebels united to Him become God's very own righteousness. Read slowly and notice who makes the first move throughout the paragraph—never humanity bargaining for a truce, but God Himself reconciling the world and dispatching envoys begging us to come home.",
    wordUnpacking: [
      {
        heading: "Katallagē & Mē Logizomenos: God's Unilateral Peace Initiative",
        originalScript: "καταλλαγή · μὴ λογιζόμενος",
        dir: "ltr",
        translit: "katallagē · mē logizomenos",
        strongs: "G2643",
        lens: "grammar",
        body: "Across vv. 18–20, the reconciliation word group (katallassō, G2644; katallagē, G2643) rings five times—and God is always the active subject, never the reluctant bystander waiting to be placated. Watch how v. 19 unpacks what 'reconciling the world to Himself in Christ' looks like in real-time accounting: mē logizomenos autois ta paraptōmata autōn ('not counting / tallying their trespasses against them', G3049). The present participle depicts an ongoing ledger refusal. The debt is not swept casually under a rug; it is redirected onto Christ so peace arrives without compromising holiness.",
      },
      {
        heading: "Kainē Ktisis: Qualitatively New Creation, Not a Fresh Paint Job",
        originalScript: "καινὴ κτίσις",
        dir: "ltr",
        translit: "kainē ktisis",
        strongs: "G2537",
        lens: "canonical-echo",
        body: "Notice Paul deliberately selects kainē (G2537, 'new in kind/quality') over neos ('recently manufactured'). Paired with ktisis ('creation', G2937), the phrase deliberately omits a verb in Greek—literally 'if anyone is in Christ: new creation!' That crisp brevity lets the phrase carry twin dimensions at once: personal rebirth inside the believer and participation in the cosmic renewal promised in Isaiah 43:18–19 and Isaiah 65:17 (cf. Hebrew ḥāḏāš, H2319). In Christ, the old age's verdict has passed and the dawn of the new world has already broken in.",
      },
      {
        heading: "Synechei & Presbeuomen: Constrained Love & Royal Envoys",
        originalScript: "συνέχει · πρεσβεύομεν",
        dir: "ltr",
        translit: "synechei · presbeuomen",
        strongs: "G4243",
        lens: "grammar",
        body: "Opening v. 14, 'Christ's love compels us' translates synechei (G4912)—a forceful verb meaning 'grips, presses tight, leaves no sideways exit.' Once love died on behalf of all (v. 15), self-centered living ceased to make sense. That gripped heart immediately becomes a diplomatic office in v. 20: presbeuomen (G4243, 'we serve as ambassadors'), an official term for the Roman emperor's personal envoy speaking with sovereign authority. Shockingly, this royal envoy does not deliver an ultimatum from a throne; God uses Him to plead (parakalountos, 'implore / beg'): 'Be reconciled to God!'",
      },
      {
        heading: "The Chiasm of v. 21: Hamartian as Sin-Bearer",
        originalScript: "ἁμαρτίαν ἐποίησεν",
        dir: "ltr",
        translit: "hamartian epoiēsen",
        strongs: "G266",
        lens: "structure",
        body: "Verse 21 balances in breathtaking A–B–A′ symmetry: (A) 'the One who knew no sin,' (B) 'He made to be sin on our behalf,' (A′) 'so that in Him we might become the righteousness of God (dikaiosynē Theou, G1343).' Grammatically, Greek adds no extra noun 'offering,' yet in Septuagint usage hamartia translates Hebrew ḥaṭṭāʾṯ (H2403), which routinely denotes both 'sin' and 'sin offering' (Lev 4:29). Crucially, Christ did not become morally corrupt; He was legally treated as sin-bearer so that believers—solely 'in Him'—wear God's righteous standing.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 43:18–19",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 18,
        endVerse: 19,
        role: "New-Creation Promise",
        insight:
          "Paul's 'old has passed, the new has come' echoes Isaiah's call to look beyond the former exodus because God is launching something unmistakably new.",
      },
      {
        ref: "Isaiah 53:10–12",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 12,
        role: "Sin-Offering Servant",
        insight:
          "The righteous Servant is poured out as a guilt offering and numbered with transgressors so His righteousness justifies many—the OT backbone of 2 Cor 5:21.",
      },
      {
        ref: "Leviticus 4:29–31",
        bookCode: "LEV",
        chapter: 4,
        startVerse: 29,
        endVerse: 31,
        role: "LXX Lexical Key",
        insight:
          "In the Greek Old Testament, hamartia renders Hebrew ḥaṭṭāʾṯ ('sin offering'), clarifying how the spotless Substitute bears sin without losing personal purity.",
      },
      {
        ref: "Ephesians 2:14–16",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 14,
        endVerse: 16,
        role: "Horizontal Peace",
        insight:
          "Vertical reconciliation with God immediately spills outward, tearing down dividing walls and creating one reconciled humanity through the cross.",
      },
    ],
    ancientWorldDepth: {
      headline: "Imperial Legates & Second-Century Corinthian Suspicion",
      body: "Corinthians prized slick rhetoric, status credentials, and polished letters of recommendation—traits Paul lacked compared to his flashier rivals. When Paul calls himself an ambassador (presbeutēs), Greek readers thought of the Roman legatus who traveled across provinces carrying Caesar's seal; attacking or ignoring the envoy meant rejecting the sovereign himself. Yet Paul subverts imperial arrogance entirely: in the name of the King of kings, he kneels and pleads for enemies to accept free amnesty. Meanwhile, the phrase 'kainē ktisis' draws directly on Second Temple Jewish longing for God's promised cosmic renewal after exile, now inaugurated inside the risen Messiah.",
    },
    faithSignificance: {
      headline: "The Sovereign King Steps Down to Beg Rebels to Come Home",
      gospelConnection:
        "No human invented this exchange: the offended Creator absorbed our ledger onto His sinless Son at Calvary and gifted His own righteous standing to everyone who trusts Him. We do not walk up to God carrying repairs; we walk into reconciliation carrying empty hands.",
      whyItMatters:
        "Shame constantly whispers that you are merely a patched-up failure waiting for God to bring up old files. Verse 17 answers that you belong to the new creation, and v. 19 pledges that in Christ He is no longer keeping score against you.",
      livingApplication:
        "Identify one strained relationship where you have waited for the other person to move first. As an ambassador of the God who moved first toward you, take one humble step toward honest peace today.",
    },
    godCharacterRecap: {
      headline: "God Initiates Peace, Cancels Our Debt, and Entrusts Us With His Appeal.",
      attributes: ["Reconciler", "Debt-Eraser", "New-Creator", "Humble-Sovereign"],
      summary:
        "At the cross, the God who was wronged bears our sin and credits us His righteousness—turning forgiven enemies into royal envoys of unstoppable mercy.",
    },
    quiz: [
      {
        prompt:
          "Why does Paul choose the adjective kainē (G2537) rather than neos in 'new creation' (2 Cor 5:17)?",
        options: [
          "To emphasize qualitative, transformative newness, marking the dawn of God's promised new world rather than mere recent origin",
          "To indicate a provisional moral renovation that temporarily improves believers while the old cosmos remains fully intact",
          "To contrast classical Hellenic cosmology of cyclic return against chronological progression inside Hebrew agriculture",
          "To postpone every dimension of renewal solely to a distant future cosmos with zero present ethical transformation",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Isa 43:18–19",
        explanation:
          "Kainē (G2537) marks a qualitatively fresh order echoing Isaiah 43:18–19 and 65:17's promised new creation—already begun inside anyone united to Christ.",
      },
      {
        prompt:
          "How does the LXX rendering of Hebrew ḥaṭṭāʾṯ (Lev 4:29) illuminate 'He made Him to be sin' in 2 Corinthians 5:21?",
        options: [
          "It implies the incarnate Son actually absorbed personal moral corruption in order to share fully in human alienation",
          "It suggests human sin functions primarily as an accounting fiction dismissed once God accepts sincere repentance",
          "It shows hamartia can denote a sin offering, so Christ legally bore our guilt without becoming morally corrupt",
          "It narrows the atonement strictly to unintentional ritual impurities while leaving moral rebellion unaddressed",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Lev 4:29–31; Isa 53:10",
        explanation:
          "Just as the unblemished Levitical sacrifice (ḥaṭṭāʾṯ, H2403, rendered hamartia, G266, in LXX) carried the worshiper's guilt, the sinless Son bore our sin-record so we might receive God's righteousness in Him.",
      },
      {
        prompt:
          "What makes Paul's diplomatic metaphor presbeuomen ('we are ambassadors', v. 20) culturally startling?",
        options: [
          "Imperial legates normally avoided provincial cities, whereas Paul asserts permanent jurisdiction over Corinth's courts",
          "The term belonged chiefly to local civic patronage guilds collecting voluntary funds for annual religious banquets",
          "Paul invokes diplomatic immunity primarily to demand financial support and rhetorical deference from skeptical critics",
          "Rather than barking harsh ultimatums from a throne, God's envoy humbly implores former enemies to accept free peace",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "2 Cor 5:19–20",
        explanation:
          "A Roman legate projected intimidating imperial power; God's ambassador (presbeuomen, G4243) brings the sovereign's own heartfelt plea (parakalountos) to be reconciled.",
      },
    ],
    reflectionPrompt:
      "When you speak to someone who opposes your faith or tests your patience, does your tone echo an imperial prosecutor—or an ambassador pleading on behalf of a King who gave everything for peace?",
  },

  "sch-rom-1-dynamis": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside two packed verses (Romans 1:16–17) because four interlocking 'for' clauses launch the theological thesis of Paul's entire masterpiece.",
    discoveryHook:
      "Writing straight toward Rome—capital of marble triumphal arches, iron legions, and emperor worship—Paul calmly steals Caesar's favorite victory word. Euangelion was Roman propaganda celebrating the birth or conquest of a new ruler. By declaring that this crucified Jew's euangelion IS God's unleashed dynamis, Paul announces that Rome does not hold the world's deepest power; heaven's righteousness is breaking open right now from first breath to final home of faith.",
    wordUnpacking: [
      {
        heading: "Ou Gar Epaischynomai: Four Gar Clauses Launching Romans",
        originalScript: "οὐ γὰρ ἐπαισχύνομαι",
        dir: "ltr",
        translit: "ou gar epaischynomai",
        strongs: "G1870",
        lens: "structure",
        body: "Watch the architectural chain of gar ('for') propelling vv. 16–17: eager to preach (v. 15) — FOR I am not ashamed (epaischynomai, G1870) — FOR it is God's power — FOR in it God's righteousness is revealed — just as it is written! Litotes ('not ashamed') understated Paul's fearless pride in a message elite Roman salons mocked as foolishness (1 Cor 1:18). Every single pillar of Romans—sin, justification, Spirit-life, Israel's story, unified mission—hangs directly from these thirty-six Greek words.",
      },
      {
        heading: "Dynamis & Euangelion: Imperial Propaganda Subverted",
        originalScript: "δύναμις · εὐαγγέλιον",
        dir: "ltr",
        translit: "dynamis · euangelion",
        strongs: "G1411",
        lens: "grammar",
        body: "Notice Paul does not write 'the gospel explains God's power'; he writes 'it IS the power (dynamis, G1411) of God for salvation (sōtēria, G4991).' Dynamis names effective, transformative capacity—not fragile advice asking exhausted sinners to climb higher. Immediately beside it sits euangelion (G2098), echoing both Isaiah 52:7's herald of YHWH's royal return (Hebrew bāśar) and Rome's civic announcements of imperial victories. Every time a believer spoke euangelion in Rome, the subtext rang clearly: Jesus, not Caesar, is Lord.",
      },
      {
        heading: "Dikaiosynē Theou & Apokalyptetai: Covenant Gift Unveiled Now",
        originalScript: "δικαιοσύνη θεοῦ ἀποκαλύπτεται",
        dir: "ltr",
        translit: "dikaiosynē theou apokalyptetai",
        strongs: "G1343",
        lens: "grammar",
        body: "Dikaiosynē theou ('righteousness of God', G1343) holds rich breadth in Paul, uniting God's own covenant-keeping faithfulness (echoing Psalm 98:2) with the righteous standing He graciously grants believers (Rom 3:21–24; 5:17). That single insight famously liberated Martin Luther when he realized 'righteousness of God' was not merely a terrifying courtroom standard crushing him, but God's saving gift received by faith. Notice the present tense of apokalyptetai ('is being revealed', G601): God's saving justice actively breaks open every time the gospel is proclaimed.",
      },
      {
        heading: "Ek Pisteōs Eis Pistin & Habakkuk 2:4",
        originalScript: "ἐκ πίστεως εἰς πίστιν",
        dir: "ltr",
        translit: "ek pisteōs eis pistin",
        strongs: "G4102",
        lens: "canonical-echo",
        body: "Grammatically, ek pisteōs eis pistin ('from faith to faith', G4102) intensifies total reliance—like 'from strength to strength' (Ps 84:7)—framing salvation as trust from its opening step to its final horizon (though some scholars also hear 'from God's faithfulness to human faith'). Paul immediately seals the thesis with Habakkuk 2:4 (Hebrew ʾĕmûnāh, H530, 'steadfast trust/faithfulness'): 'The righteous will live by faith.' What sustained a trembling prophet watching Babylon march on Jerusalem now anchors every Jew and Greek trusting Jesus.",
      },
    ],
    companionScriptures: [
      {
        ref: "Habakkuk 2:4",
        bookCode: "HAB",
        chapter: 2,
        startVerse: 4,
        endVerse: 4,
        role: "Anchored Quotation",
        insight:
          "Amid impending Babylonian collapse, God contrasts proud self-reliance with the righteous person who lives by steadfast faith (ʾĕmûnāh)—the heartbeat of Rom 1:17.",
      },
      {
        ref: "Isaiah 52:7–10",
        bookCode: "ISA",
        chapter: 52,
        startVerse: 7,
        endVerse: 10,
        role: "Herald Background",
        insight:
          "Isaiah's messenger announces 'good news' (euangelion in LXX) that 'Your God reigns!' as YHWH bares His holy arm for salvation before all nations.",
      },
      {
        ref: "Psalm 98:1–3",
        bookCode: "PSA",
        chapter: 98,
        startVerse: 1,
        endVerse: 3,
        role: "Saving Righteousness",
        insight:
          "Pairs 'salvation' directly with 'revealed His righteousness to the nations'—showing Paul's dikaiosynē theou grows straight out of Israel's worship.",
      },
      {
        ref: "1 Corinthians 1:18",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 18,
        endVerse: 18,
        role: "Cross Power",
        insight:
          "Reinforces why Rome considered the message scandalous: the word of the cross looks like weakness to the proud yet operates as God's own dynamis to save.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Priene Calendar Inscription & the Earliest Manuscript Reading",
      body: "An excavated decree from Priene (9 BC) hailed Caesar Augustus's birthday as the beginning of 'good news' (euangelia) for a weary world, calling the emperor a 'savior' who ended war and restored order. Preaching euangelion in Rome stepped directly onto Caesar's theological turf—without a single sword. On the textual side, early champions P46, ℵ, A, B, and C read concisely 'the gospel' (to euangelion) in v. 16, whereas later Byzantine copies add 'of Christ' (harmonizing to passages like Rom 15:19). The shorter original keeps full dramatic focus on the unadorned announcement itself.",
    },
    faithSignificance: {
      headline: "Good Advice Asks You to Climb Higher; Good News Pulls You Home",
      gospelConnection:
        "Religious systems offer exhausted people a ladder and tell them to try harder. Paul declares the euangelion is God's own unleashed dynamis—delivering righteousness to empty hands through the death and resurrection of King Jesus, first for the Jew and equally for the Greek.",
      whyItMatters:
        "Modern culture rarely mocks kindness, yet it subtly pressures Christians to soften or apologize for the exclusive claim of a crucified, risen Lord. Romans 1:16 reminds us we never need to be embarrassed of a message that actually raises the dead.",
      livingApplication:
        "Notice one place this week where fear of awkwardness tempts you to stay quiet about Jesus. Pray Romans 1:16 aloud—trusting that the power rests inside the message itself, never in your eloquence.",
    },
    godCharacterRecap: {
      headline: "God's Gospel Is Never Fragile Advice—It Is His Unleashed Power to Save.",
      attributes: ["Mighty-to-Save", "Covenant-Faithful", "Righteousness-Giver", "All-Nations-Lord"],
      summary:
        "Facing down Caesar's empire, Paul defines the gospel as active divine power unveiling God's saving righteousness to every nation strictly by faith.",
    },
    quiz: [
      {
        prompt:
          "How did the Priene Calendar Inscription (9 BC) and Isaiah 52:7 combine to charge Paul's word euangelion ('gospel') in Rome?",
        options: [
          "It drew mainly on private philosophical ethics detached from royal politics or Israel's prophetic hopes",
          "It echoed Isaiah's herald of YHWH's reign while confronting Rome's imperial euangelion celebrating Caesar",
          "It replicated Hellenistic mystery-cult terminology signaling secret spiritual initiation beyond civic life",
          "It functioned as a cautious euphemism designed to avoid announcing a reigning King before Roman authorities",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Isa 52:7–10",
        explanation:
          "Both Jewish Scripture (Isa 52:7) and Roman civic propaganda (Priene, 9 BC) defined euangelion (G2098) as royal victory news—making Jesus' gospel a bold kingdom announcement in Caesar's capital.",
      },
      {
        prompt:
          "Why does external manuscript evidence (P46, ℵ, A, B, C) favor 'the gospel' over 'the gospel of Christ' in Romans 1:16?",
        options: [
          "Byzantine scribes trimmed titles out of reverence, leaving the shorter text later",
          "Paul occasionally omitted references to Christ in introductory theses to emphasize Israel's prior covenant promises alone",
          "Earliest papyrus and uncial witnesses preserve the shorter reading, likely expanded later to match Romans 15:19",
          "The shorter reading reflects a Latin back-translation dropping the qualifier",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Rom 1:16",
        explanation:
          "Scribal expansion from familiar parallel phrases explains 'of Christ,' leaving the crisp earlier phrase 'the gospel' firmly anchored in P46, ℵ, A, B, and C.",
      },
      {
        prompt:
          "What insight from Psalm 98:2 and Habakkuk 2:4 reshapes how we read dikaiosynē theou ('righteousness of God') in Romans 1:17?",
        options: [
          "God's saving, covenant-faithful righteousness freely revealed and received by faith, not solely a crushing demand",
          "God's impartial judicial standard rewarding strictly those whose covenant obedience remains unblemished over time",
          "An abstract moral equilibrium within cosmic order operating independently of Israel's historical deliverance",
          "A temporary boundary distinction marking ceremonial fidelity among first-century diaspora synagogue members",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Ps 98:1–3; Hab 2:4",
        explanation:
          "Reading Romans 1:17 alongside Psalm 98:2 and Habakkuk 2:4 unveils dikaiosynē theou (G1343) as God's saving power entering human life 'from faith to faith.'",
      },
    ],
    reflectionPrompt:
      "Where in your daily world do you feel the subtle pressure to apologize for the gospel—and how does realizing it IS God's dynamis, not mere advice, restore fearless joy?",
  },

  "sch-rom-3-hilasterion": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside six towering verses (Romans 3:21–26) widely hailed as the theological heart of the Bible, where courtroom, slave market, and Holy of Holies collide on one hill.",
    discoveryHook:
      "Read Romans 3:24–25 slowly and watch three completely different first-century buildings stack inside two breathless sentences: a Roman courtroom issuing acquittal, a slave market paying ransom, and Israel's Holy of Holies sprinkled on the Day of Atonement. Every hidden ritual that once happened once a year behind thick woven curtains is suddenly pushed out into broad daylight on Golgotha—and handed over dōrean, completely free of charge.",
    wordUnpacking: [
      {
        heading: "Dikaiōmenoi Dōrean: Courtroom Acquittal Without Hidden Fees",
        originalScript: "δικαιούμενοι δωρεάν",
        dir: "ltr",
        translit: "dikaioumenoi dōrean",
        strongs: "G1432",
        lens: "grammar",
        body: "After declaring 'all have sinned' (v. 23, pivot of the paragraph's A–B–C–B′–A′ chiasm), Paul drops 'justified' (dikaioō, G1344)—a legal verdict declaring a defendant righteous before the bench. Then he hammers home the cost with dōrean (G1432, 'freely / without cause or payment'). Documentary papyri use dōrean for gifts carrying zero invoice, and John 15:25 renders the exact same Greek adverb 'hated without cause'—meaning grace finds zero merit or trigger inside us, flowing purely from God's generous character (charis, G5485).",
      },
      {
        heading: "Apolytrōsis: Ransom Release From the Slave Market",
        originalScript: "ἀπολύτρωσις",
        dir: "ltr",
        translit: "apolytrōsis",
        strongs: "G629",
        lens: "grammar",
        body: "Switching buildings immediately, Paul chooses apolytrōsis ('redemption', G629)—the liberating release of a captive or slave secured through payment of a lytron (ransom price). Notice the prepositional anchor: 'in Christ Jesus.' Freedom is never achieved by negotiating with sin on our own terms or promising better performance; liberty lives inside union with the Redeemer whose own life paid the release price (cf. Mark 10:45).",
      },
      {
        heading: "Hilastērion & Proetheto: The Mercy Seat Displayed in Public",
        originalScript: "ἱλαστήριον · προέθετο",
        dir: "ltr",
        translit: "hilastērion · proetheto",
        strongs: "G2435",
        lens: "canonical-echo",
        body: "Here sits the paragraph's crown jewel. Hilastērion (G2435) occurs only twice in the entire New Testament: here and Hebrews 9:5, where it names the golden cover of the Ark of the Covenant! In the Septuagint, hilastērion renders Hebrew kappōreṯ (H3727)—the Yom Kippur mercy seat sprinkled with sacrificial blood inside pitch darkness (Lev 16:14–16). Notice Paul's stunning verb proetheto (G4388, 'displayed publicly / put forward'): what Aaron hid once a year behind the veil, God publicly exhibited on Calvary as both wrath-satisfying atonement and covenant meeting place.",
      },
      {
        heading: "Paresis & Pistis Christou: Why the Cross Vindicated God's Justice",
        originalScript: "πάρεσιν · πίστις",
        dir: "ltr",
        translit: "paresin · pistis",
        strongs: "G3929",
        lens: "grammar",
        body: "Why was Calvary necessary? Paul uses a razor-sharp NT hapax, paresin (G3929, 'passing over / temporary suspension of penalty'), alongside progegonotōn (G4266, 'previously committed sins', also hapax). Before the cross, God patiently forebore judgment across centuries (Exod 34:6–7), risking the accusation of being soft on evil. At Calvary, justice fell squarely—so God stands simultaneously 'just AND the justifier of the one who has faith in Jesus' (v. 26). Meanwhile, interpreters rightly note the nuance inside v. 22's pistis Iēsou Christou (G4102): whether read objectively ('faith in Jesus Christ') or subjectively ('Jesus' faithfulness'), the immediately following 'to all who believe' ensures human trust remains essential.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 25:17–22",
        bookCode: "EXO",
        chapter: 25,
        startVerse: 17,
        endVerse: 22,
        role: "Golden Mercy Seat",
        insight:
          "Describes the kappōreṯ (LXX hilastērion) resting above the tablets of the Law—the exact spot between the cherubim where YHWH promised to meet Israel.",
      },
      {
        ref: "Leviticus 16:14–16",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 14,
        endVerse: 16,
        role: "Yom Kippur Rite",
        insight:
          "Once each year Aaron entered alone behind the veil to sprinkle blood on the hilastērion for Israel's sins—the hidden shadow unveiled publicly at Calvary.",
      },
      {
        ref: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        role: "Just & Merciful Tension",
        insight:
          "YHWH proclaims He forgives iniquity yet never leaves the guilty unpunished—the covenant tension resolved seamlessly in Romans 3:26.",
      },
      {
        ref: "Hebrews 9:5–12",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 5,
        endVerse: 12,
        role: "Only Other NT Use",
        insight:
          "Uses the exact noun hilastērion for the Ark's mercy seat before unveiling Christ entering once for all with His own blood to secure eternal redemption.",
      },
    ],
    ancientWorldDepth: {
      headline: "Yom Kippur Veils, Roman Law Courts & Votive Honor",
      body: "In first-century Jerusalem, ordinary Israelites never laid eyes on the hilastērion; only one high priest entered the silent inner chamber once each autumn after elaborate washings and incense clouds. Even in wider Greek inscriptions, hilastērion could denote a public votive monument dedicated to avert divine displeasure. Paul harnesses both worlds cleanly: on a dusty hill outside Jerusalem, Rome saw a criminal's gibbet—yet heaven saw the true Mercy Seat set openly before the nations, resolving the apparent tension between Exodus 34's forgiving mercy and unbending justice.",
    },
    faithSignificance: {
      headline: "Mercy Never Bends Justice—Calvary Fulfills Both Together",
      gospelConnection:
        "Human pardon often feels messy: either the judge lets evil slide or crushes the guilty with zero hope. At the cross, Jesus unites courtroom acquittal, marketplace liberation, and the Day of Atonement mercy seat—fully satisfying righteous justice while opening a completely free welcome to every believer.",
      whyItMatters:
        "If you ever wonder whether God forgives you grudgingly or sweeps sin awkwardly under the carpet, Romans 3:26 guarantees He is publicly vindicated in forgiving you. Your peace rests on paid justice, never wishful leniency.",
      livingApplication:
        "Stop checking for a hidden invoice behind God's grace today. Write the Greek word dōrean ('freely, without cause') beside one lingering regret, and worship the God who is both wholly just and wholly your Justifier.",
    },
    godCharacterRecap: {
      headline: "At Calvary, God Proves Himself Wholly Just and Wholly the Justifier.",
      attributes: ["Righteous-Judge", "Ransom-Redeemer", "Public-Mercy-Seat", "Grace-Giver"],
      summary:
        "Stacking court, market, and sanctuary inside two verses, Romans 3:21–26 reveals Christ as the meeting place where God's flawless justice embraces guilty sinners freely.",
    },
    quiz: [
      {
        prompt:
          "How does Hebrews 9:5 and Leviticus 16:14–16 clarify the deep Old Testament image packed into hilastērion (Rom 3:25)?",
        options: [
          "It points to silver trumpets announcing the start of the autumn festival",
          "It names the golden mercy seat atop the Ark sprinkled on Yom Kippur, now displayed publicly in Christ",
          "It refers to a Roman monument appeasing deities after provincial unrest",
          "It designates the carved limestone balustrade restricting uncircumcised foreigners to the outer temple precinct",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Lev 16:14–16; Heb 9:5",
        explanation:
          "In both LXX Leviticus (rendering Hebrew kappōreṯ, H3727) and Hebrews 9:5, hilastērion (G2435) names the Ark's mercy seat—meaning Jesus fulfills both the blood-sprinkled atonement and God's meeting place.",
      },
      {
        prompt:
          "What does the rare NT hapax paresin ('passing over', v. 25) explain about God's actions before the cross?",
        options: [
          "That God permanently erased earlier transgressions from memory without ever requiring covenant satisfaction",
          "That divine wrath remained wholly dormant across Israel's history until the Roman occupation of Judea began",
          "That God patiently suspended final penalty for earlier sins, demonstrating full righteousness decisively at Calvary",
          "That Levitical offerings secured complete, irreversible pardon independently of the Messiah's later self-giving",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Exod 34:6–7",
        explanation:
          "Paresis (G3929, NT hapax) describes patient forbearance awaiting Calvary's payment, resolving the Exodus 34:6–7 tension so God stands both just and justifier.",
      },
      {
        prompt:
          "Which three metaphors combine inside Romans 3:24–25 to announce salvation delivered dōrean ('freely')?",
        options: [
          "Athletic stadium, civic Senate, and royal banquet hall celebrating victorious patronage and civic honor",
          "Maritime harbor, agricultural harvest, and fortified garrison expressing covenant security and steady provision",
          "Domestic household, wedding procession, and scribal academy portraying intimacy, loyalty, and shared wisdom",
          "Law court justification, slave-market redemption, and sanctuary mercy seat answering guilt from every angle",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Rom 3:24–25",
        explanation:
          "Paul layers forensic acquittal (dikaioō, G1344), ransom release (apolytrōsis, G629), and Yom Kippur atonement (hilastērion, G2435) to deliver salvation dōrean ('freely') with zero angle of guilt unaddressed.",
      },
    ],
    reflectionPrompt:
      "When guilt whispers that forgiveness sounds 'too easy' or 'unfair,' how does picturing the courtroom, slave market, and mercy seat meeting at Golgotha settle your heart?",
  },

  "sch-rom-4-logizomai": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Romans 4:3–8 alongside its closing bookend (vv. 22–25) to watch Paul hammer a commercial accounting verb eleven times, contrasting earned paychecks with free imputation.",
    discoveryHook:
      "Watch a skilled rabbi weld two beloved Old Testament texts together with one metallic keyword. Across Romans 4, Paul strikes the Greek accounting verb logizomai ('credit / reckon / post to a ledger') eleven times—linking Genesis 15:6 and Psalm 32:2 through a classic gezerah shavah rule. Inside five verses, Paul strips away every trace of hourly payroll religion and reveals a God who shocks polite society by justifying the ungodly.",
    wordUnpacking: [
      {
        heading: "Logizomai × 11: From Hebrew Active to LXX Divine Passive",
        originalScript: "ἐλογίσθη",
        dir: "ltr",
        translit: "elogisthē (Heb. wayyaḥšǝḇehā)",
        strongs: "G3049",
        lens: "grammar",
        body: "Genesis 15:6 writes in Hebrew Qal active: wayyaḥšǝḇehā (from ḥāšaḇ, H2803, 'He reckoned/credited it to him as righteousness'). Quoting the Septuagint, Paul uses the divine passive elogisthē (from logizomai, G3049)—putting the spotlight squarely on the credited gift while leaving God unmistakably as the acting Accountant. Watch the commercial vocabulary surrounding it: misthos ('earned wages', G3408), opheilēma ('legal obligation/debt owed', G3783), and charis ('unearned gift', G5485). Faith is not a clever substitute coin that buys righteousness; it is the empty hand receiving an asset God freely posts.",
      },
      {
        heading: "Gezerah Shavah: Linking Genesis 15:6 and Psalm 32:2",
        originalScript: "οὐ μὴ λογίσηται ἁμαρτίαν",
        dir: "ltr",
        translit: "ou mē logisētai hamartian",
        strongs: "G3049",
        lens: "canonical-echo",
        body: "In classic Jewish interpretation (gezerah shavah), two passages sharing an identical verb illuminate one another. Because LXX renders Hebrew ḥāšaḇ with logizomai in both Genesis 15:6 (Abraham, before Sinai's Law) and Psalm 32:2 (David, under Sinai's Law), Paul fuses them into a complete double ledger: negatively, God refuses to charge sin (emphatic double negative ou mē logisētai, 'will never, ever credit sin'); positively, God credits righteousness (dikaiosynē, G1343) apart from works. Both Torah and Psalms preach pure grace.",
      },
      {
        heading: "Ton Asebē: The Shocking Scandal of Justifying the Ungodly",
        originalScript: "τὸν ἀσεβῆ",
        dir: "ltr",
        translit: "ton asebē",
        strongs: "G765",
        lens: "grammar",
        body: "Drop everything and stare at v. 5: God 'justifies the ungodly' (ton asebē, G765). In Exodus 23:7 and Proverbs 17:15, declaring the wicked righteous was strictly forbidden to corrupt human judges! How can Paul risk such a breathtaking scandal? Because in Christ (Rom 3:25–26), guilt is actually paid rather than ignored—and grace refuses to wait until sinners polish themselves clean before stepping in. No self-made resume qualifies for v. 5; only broken, empty hands trusting Christ.",
      },
      {
        heading: "Written Also for Us & Easter's Receipt (vv. 22–25)",
        originalScript: "διὰ τὴν δικαίωσιν ἡμῶν",
        dir: "ltr",
        translit: "dia tēn dikaiōsin hēmōn",
        strongs: "G1343",
        lens: "structure",
        body: "Paul refuses to leave Abraham trapped in museum glass. In vv. 23–24 he bridges 2,000 years effortlessly: 'not for him alone, but also for us.' Then v. 25 closes the chapter with symmetric dia clauses summarizing Easter like a cleared ledger receipt: delivered over 'because of our trespasses' and raised to life 'for our justification.' The empty tomb is heaven's stamped confirmation that the debt transferred on Friday cleared completely on Sunday.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 15:5–6",
        bookCode: "GEN",
        chapter: 15,
        startVerse: 5,
        endVerse: 6,
        role: "Torah Witness",
        insight:
          "Before circumcision and centuries before Moses, Abram stared up at uncountable stars, trusted God's impossible promise, and received righteousness credited freely.",
      },
      {
        ref: "Psalm 32:1–2",
        bookCode: "PSA",
        chapter: 32,
        startVerse: 1,
        endVerse: 2,
        role: "Psalms Witness",
        insight:
          "King David—who certainly knew failure under the Law—sings of blessedness belonging to the person whose sin YHWH refuses to enter onto their ledger.",
      },
      {
        ref: "Romans 4:22–25",
        bookCode: "ROM",
        chapter: 4,
        startVerse: 22,
        endVerse: 25,
        role: "Chapter Bookend",
        insight:
          "Closes the chapter by pulling Genesis 15:6 straight onto modern believers and sealing Easter's resurrection as the public receipt of justification.",
      },
      {
        ref: "Galatians 3:6–9",
        bookCode: "GAL",
        chapter: 3,
        startVerse: 6,
        endVerse: 9,
        role: "Pauline Parallel",
        insight:
          "Draws the same global conclusion from Genesis 15:6: Gentiles who share Abraham's trusting faith enter as his true blessed heirs.",
      },
    ],
    ancientWorldDepth: {
      headline: "Commercial Ledgers, Gezerah Shavah & Pious Expectations",
      body: "First-century Greek papyri from Egypt routinely preserve logizomai inside household invoices, grain contracts, and tax receipts—recording exact credits and debits owed. Meanwhile, Second Temple writings (like Jubilees and Sirach) often highlighted Abraham's heroic faithfulness under trials as a model of merit. Paul counters that distortion directly from Genesis's own chronology: Abram stood counted righteous in chapter 15—well before his circumcision in chapter 17 and decades before Mount Moriah in chapter 22. Grace preceded obedience from the very first page.",
    },
    faithSignificance: {
      headline: "God Does Not Pay Grace Like Hourly Wages—He Posts It to Empty Hands",
      gospelConnection:
        "If salvation arrived as misthos (earned paycheck), God would merely be paying an invoice and humanity would boast. Because Christ satisfied the debt and rose as our receipt, God clears the red ink of sin and posts His Son's positive righteousness onto every trusting heart.",
      whyItMatters:
        "Even sincere believers subtly slip back into payroll thinking—assuming God smiles on productive weeks and frowns when we stumble. Romans 4:5 breaks that treadmill completely: He justifies the ungodly, not polished performers.",
      livingApplication:
        "Notice one area where you keep trying to clock 'overtime shifts' to earn God's affection. Renounce the paycheck illusion today and thank Him specifically for both halves of the double ledger: sin not counted, righteousness credited.",
    },
    godCharacterRecap: {
      headline: "The Righteous Accountant Refuses Wage-Religion and Credits Pure Grace.",
      attributes: ["Grace-Crediting", "Debt-Canceler", "Justifier-of-Ungodly", "Resurrection-Receipt"],
      summary:
        "Uniting Abraham's stars and David's confession, Romans 4 reveals a God who wipes out sin's debit and posts Christ's righteousness straight onto empty hands.",
    },
    quiz: [
      {
        prompt:
          "Which rabbinic interpretation method enables Paul to link Genesis 15:6 and Psalm 32:2 inside Romans 4?",
        options: [
          "Gezerah shavah, linking two distinct texts that share the exact same key verb for crediting or reckoning",
          "Pesher reading, replacing historical patriarchs with veiled forecasts of Roman imperial crises",
          "Typological inversion, overturning Moses' earlier verdict through David's later royal kingship",
          "Hellenistic allegory, detaching Abraham and David to illustrate abstract Stoic moral virtues",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Gen 15:6; Ps 32:1–2",
        explanation:
          "Sharing Hebrew ḥāšaḇ (H2803) / LXX logizomai (G3049, 'credit/reckon') ties Genesis 15:6's positive crediting of righteousness to Psalm 32:2's non-crediting of sin into one unified double ledger.",
      },
      {
        prompt:
          "Why does Romans 4:4–5 pit misthos ('wages') directly against charis ('gift')?",
        options: [
          "To counsel early church artisans to decline secular paychecks when serving within local house-church communities",
          "To establish that merit earns an owed paycheck, whereas justification comes as an unmerited gift to the ungodly",
          "To show Abraham earned half his righteous standing through obedience and received the remaining portion by mercy",
          "To restrict free divine pardon exclusively to seekers who maintained blameless fidelity under the Mosaic Law",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Rom 4:4–5",
        explanation:
          "The moment you try to earn approval as an owed wage (misthos, G3408), grace (charis, G5485) ceases to be grace; God freely credits righteousness to empty-handed sinners (ton asebē, G765).",
      },
      {
        prompt:
          "How does Romans 4:25 frame Jesus' resurrection inside the chapter's accounting metaphor?",
        options: [
          "As a secondary confirmation largely separate from the transaction settled on Friday's cross",
          "As a symbolic reversal suggesting Adam's trespass lacked consequence for later nations",
          "As the public divine receipt confirming our justification cleared completely after Christ bore our trespasses",
          "As a covenant sign directed strictly to Abraham's lineage prior to Gentile inclusion",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Rom 4:22–25",
        explanation:
          "Just as a stamped receipt validates a settled bill, raising Jesus (dia tēn dikaiōsin hēmōn, Rom 4:25) declares the cross's payment accepted once for all.",
      },
    ],
    reflectionPrompt:
      "When you wake up feeling unworthy or behind spiritually, do you treat God like an impatient payroll manager checking your hours—or trust the One who literally 'justifies the ungodly'?",
  },

  "sch-w6-rom-5-epho": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey all ten verses of Romans 5:12–21 to trace how two representative heads govern human history—and why Christ's gift crushes any notion of a 50/50 tie with Adam.",
    discoveryHook:
      "Open Romans 5:12 and you step into one of the most debated two-word phrases in Christian history: eph' hō ('because' versus Latin Vulgate 'in whom'). Yet pause and catch Paul's real climax before getting lost in footnotes. Paul refuses to put Adam and Jesus on opposite ends of an evenly balanced seesaw. Deploying rabbinic light-to-heavy logic, he detonates 'how much more!' until super-overflowing grace floods far past every bank sin ever carved.",
    wordUnpacking: [
      {
        heading: "Eph' Hō: Two-Word Syntactic Crux & Solidarity",
        originalScript: "ἐφ᾽ ᾧ πάντες ἥμαρτον",
        dir: "ltr",
        translit: "eph' hō pantes hēmarton",
        strongs: "G264",
        lens: "grammar",
        body: "For centuries Western theology followed Jerome's Latin Vulgate rendering in quo ('in whom [i.e., Adam] all sinned'), popularized by Augustine. Yet in Koine Greek syntax, eph' hō has no nearby masculine noun antecedent and functions overwhelmingly as a causal conjunction meaning 'because' or 'on the basis that.' Notice that honest distinction does not erase human solidarity in Adam: vv. 15–19 explicitly repeat five times that the 'one man's' single trespass (paraptōma, G3900) unleashed death (thanatos, G2288) upon the many. Every human participates both corporately in Adam's fall and personally by sinning (hamartanō, G264).",
      },
      {
        heading: "Typos: Scripture's Own Label for Typology",
        originalScript: "τύπος τοῦ μέλλοντος",
        dir: "ltr",
        translit: "typos tou mellontos",
        strongs: "G5179",
        lens: "canonical-echo",
        body: "In v. 14 Paul calls Adam a typos ('pattern / mold / foreshadowing', G5179) 'of the One to come.' That single noun validates disciplined biblical typology across Scripture: real historical persons cast intentional forward shadows culminating in Christ. Yet notice Adam functions as an inverted antitype—every trait Adam unleashed in catastrophe (trespass, condemnation, death), the Last Adam reverses and multiplies in triumph (free gift, justification, reigning life).",
      },
      {
        heading: "Pollō Mallon: Rabbinic Qal Wa-Ḥōmer Escalation",
        originalScript: "πολλῷ μᾶλλον",
        dir: "ltr",
        translit: "pollō mallon",
        strongs: "G3123",
        lens: "structure",
        body: "Notice Paul breaks his own sentence off after v. 12 to prove the two Adams are never equal opposites. Across vv. 15–21, pollō mallon (G4183 + G3123, 'how much more!') drives the classic rabbinic argument qal wa-ḥōmer ('light-to-heavy'): if one creature's disobedience could wreck humanity, how infinitely stronger is the righteous Son of God's free gift (charisma, G5486)? Even the verbal climax shifts from passive survival to royalty: receivers 'will reign (basileusousin, G936) in life through the one Man, Jesus Christ' (v. 17).",
      },
      {
        heading: "Pleonasē vs. Hypereperisseusen: Grace Floods Past Every Rim",
        originalScript: "ὑπερεπερίσσευσεν",
        dir: "ltr",
        translit: "hypereperisseusen",
        strongs: "G5248",
        lens: "grammar",
        body: "Where sin 'increased / abounded' (pleonasē, G4121), Paul refuses a matching verb. He reaches for the rare compound hypereperisseusen (G5248, occurring only twice in the NT—here and 2 Cor 7:4): grace 'super-abounded / overflowed far beyond measure.' Prefixing hyper- onto perisseuō pictures a flood surging miles past the levee walls. Far from encouraging careless sin (which Paul answers immediately in chapter 6), it guarantees mercy never runs out of water before guilt runs out of ground.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 3:6–7",
        bookCode: "GEN",
        chapter: 3,
        startVerse: 6,
        endVerse: 7,
        role: "First Adam Trespass",
        insight:
          "One disobedience inside Eden's garden fractured innocence and ushered in shame, exile, and death's reign over every generation following.",
      },
      {
        ref: "1 Corinthians 15:21–22",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 21,
        endVerse: 22,
        role: "Parallel Heads",
        insight:
          "Summarizes the same corporate structure in a single line: just as death entered through one man, resurrection life pours outward through one Man.",
      },
      {
        ref: "1 Corinthians 15:45–49",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 45,
        endVerse: 49,
        role: "Dust vs. Heaven",
        insight:
          "Contrasts the first man from dust with the Second Man from heaven, confirming the asymmetrical greatness of Christ's new humanity.",
      },
      {
        ref: "Romans 6:23",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 23,
        endVerse: 23,
        role: "Summary Contrast",
        insight:
          "Packages Romans 5's entire antithesis into fourteen crisp words: death is sin's earned wage, whereas eternal life is God's charisma in Christ.",
      },
    ],
    ancientWorldDepth: {
      headline: "Translating Eph' Hō Across East and West & Second Temple Solidarity",
      body: "Ancient Semitic thought understood corporate solidarity naturally: a king, tribe leader, or patriarch represented the entire household before God (cf. Achan in Josh 7 or David in 2 Sam 24). Second Temple texts like 4 Ezra lamented Adam's tragic legacy ('O Adam, what have you done?'), yet lacked a victorious antidote. Notice too how one translation choice rippled across continents: Jerome's Vulgate rendered eph' hō as in quo ('in whom'), shaping Western debates over inherited guilt, while Greek-speaking fathers read it causally ('because') without ever weakening corporate solidarity inside vv. 15–19.",
    },
    faithSignificance: {
      headline: "Grace Never Plays Defense Against Sin—It Out-Overflows It",
      gospelConnection:
        "You are not trapped in a fragile truce where Adam's failure matches Jesus' cross fifty-fifty. Christ's single act of righteous obedience outweighs Eden's fall infinitely, moving believers from death's prison straight to reigning in life.",
      whyItMatters:
        "Secret despair often whispers that your past choices grew bigger than Jesus' reach. Romans 5:20 answers that lie straight to its face with hypereperisseusen: there is no trench deep enough inside human failure that Calvary's ocean cannot drown.",
      livingApplication:
        "Whenever old shame rehearses your worst chapter today, answer aloud with the two-word trumpet of Romans 5: 'How much more!'—and live like someone invited to reign in life, not merely limp toward survival.",
    },
    godCharacterRecap: {
      headline: "Where Sin Built a Floodwall, Grace Shattered Every Rim.",
      attributes: ["Super-Abounding-Grace", "Last-Adam", "Reign-Giver", "Death-Conqueror"],
      summary:
        "Unfolding rabbinic escalation from Adam's ruin to Christ's reign, Romans 5 proves the cross dwarfs the Fall beyond calculation.",
    },
    quiz: [
      {
        prompt:
          "How do modern Greek lexicons generally distinguish Koine eph' hō (Rom 5:12) from the Latin Vulgate rendering in quo?",
        options: [
          "Koine eph' hō usually works causally as because, whereas Vulgate in quo rendered it as a relative pronoun in whom",
          "Koine eph' hō functions concessively as nevertheless, severing Adam's trespass from the spread of human death",
          "Vulgate in quo mirrors a lost Semitic idiom instructing readers to treat Genesis 3 solely as poetic legend",
          "Both expressions operate strictly as temporal markers locating human sin inside the Sinai covenant era",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Rom 5:12–19",
        explanation:
          "Though 'because' fits Koine syntax best, vv. 15–19 unmistakably uphold corporate solidarity in Adam's single trespass—answered far more powerfully in Christ.",
      },
      {
        prompt:
          "Why does Paul call Adam a typos ('pattern/type', v. 14) yet immediately reject treating him and Jesus as equal 50/50 rivals?",
        options: [
          "Because Paul considers Adam mainly an ahistorical cipher introduced to mirror Hellenistic stories of human origins",
          "Because rabbinic how-much-more escalation proves Christ's free gift overwhelmingly surpasses Adam's trespass",
          "Because Adam's single transgression affects physical mortality alone while Christ redeems immaterial thoughts alone",
          "Because the Mosaic Law temporarily equalized both corporate heads before grace resumed priority at Pentecost",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "1 Cor 15:21–22",
        explanation:
          "Real biblical typology (typos, G5179) moves from lesser shadow to far greater fulfillment via pollō mallon ('how much more,' qal wa-ḥōmer); Adam's ruin is dwarfed by Christ's life-giving reign.",
      },
      {
        prompt:
          "What does Paul's compound verb hypereperisseusen (G5248, v. 20) celebrate—and what future outcome crowns v. 17?",
        options: [
          "Grace cautiously balances the scale of sin, enabling fragile believers to escape condemnation with minimal margin",
          "Law eclipses grace whenever transgressions multiply, preserving Israel alone above the rising flood of judgment",
          "Grace super-overflows past every boundary of sin, lifting receivers to reign in life through Christ",
          "Death retains equal authority alongside grace until perfected human obedience dismantles sin's reign",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Rom 5:17, 20",
        explanation:
          "Hypereperisseusen (G5248) pictures overflowing grace bursting every rim, lifting redeemed sinners from condemnation to reigning in life (basileusousin, v. 17).",
      },
    ],
    reflectionPrompt:
      "Honesty check: deep down, do you believe sin's damage or Christ's grace plays the stronger hand inside your story—and how does pollō mallon rebalance your view today?",
  },

  "sch-rom-8-hypernikao": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read all nine verses of Romans 8:31–39 as the erupting symphony closing the chapter—anchoring unbreakable love squarely between 'no condemnation' (8:1) and 'no separation' (8:39).",
    discoveryHook:
      "Read Romans 8 from start to finish and watch Paul construct an impenetrable fortress. Opening with 'no condemnation' (8:1) and shutting the vault with 'no separation' (8:39), he centers the entire structure on one staggering question in v. 32: if God did not spare His own Son, how could He possibly hold back anything smaller? And when hardship hits—famine, peril, sword—Paul refuses escapist promises; he coins a thrilling NT hapax verb declaring we hyper-conquer right inside the storm.",
    wordUnpacking: [
      {
        heading: "Hypernikōmen: A Thrilling NT Hapax Forged Inside Suffering",
        originalScript: "ὑπερνικῶμεν",
        dir: "ltr",
        translit: "hypernikōmen",
        strongs: "G5245",
        lens: "grammar",
        body: "Appearing only once in the entire New Testament, hypernikōmen (G5245) fuses hyper ('over, beyond, super-') onto nikaō ('conquer, prevail')—literally 'we hyper-conquer' or win a crushing surplus victory. Watch the sphere where that triumph unfolds: not outside suffering, not by bypassing pain, but en toutois pasin ('IN all these things'—distress, persecution, famine, nakedness, danger, sword). And notice the tense powering the victory: dia tou agapēsantos ('through the One who loved us', aorist participle of agapē/agapaō, G26)—pointing straight back to a finished historical demonstration of love on Calvary.",
      },
      {
        heading: "Ouk Epheisato: Abraham & Isaac Echoing Through v. 32",
        originalScript: "οὐκ ἐφείσατο",
        dir: "ltr",
        translit: "ouk epheisato",
        strongs: "G5339",
        lens: "canonical-echo",
        body: "When Paul writes God 'did not spare (ouk epheisato, G5339) His own Son,' Greek-reading ears jumped straight back two thousand years to Genesis 22:12 and 16 in the Septuagint—where the angel stops Abraham on Mount Moriah saying, 'you have not spared (ouk epheisō) your beloved son!' Abraham's knife stopped midair and a substitute ram stepped in; on Golgotha, the Father gave His own beloved Son without sparing Him—guaranteeing by unbreakable logic He will graciously give us all things alongside Him.",
      },
      {
        heading: "The Quadruple Shield & Courtroom Reversal (vv. 33–34)",
        originalScript: "ἐντυγχάνει ὑπὲρ ἡμῶν",
        dir: "ltr",
        translit: "entyngchanei hyper hēmōn",
        strongs: "G1793",
        lens: "structure",
        body: "Echoing Isaiah 50:7–9's courtroom challenge ('Who will contend with me? Who will condemn me?'), Paul sweeps every accuser off the floor with four escalating shields in v. 34: Christ died—more than that, was raised—is at the right hand of God (Psalm 110:1)—and IS interceding (entyngchanei, G1793, continuous present tense!) for us. When condemning voices (katakrinō, G2632) scream inside your conscience, your Advocate is actively speaking on your behalf before the supreme bench.",
      },
      {
        heading: "Chōrizō & Ten Cosmic Forces Defeated (vv. 35, 38–39)",
        originalScript: "χωρίσαι",
        dir: "ltr",
        translit: "chōrisai",
        strongs: "G5563",
        lens: "grammar",
        body: "Opening and closing the crescendo, chōrizō (G5563, 'sever, divorce, tear apart') frames a sweeping inventory of ten forces unable to pry believers out of Christ's grip: death and life, angels and rulers, present and future, powers, height (zenith) and depth (nadir—astrological terms for fate!), and 'anything else in all creation.' Notice the careful double security of v. 39: the love is 'of God' anchored 'in Christ Jesus our Lord.' Neither internal failure nor external cosmic terror holds leverage to break that clasp.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 22:12",
        bookCode: "GEN",
        chapter: 22,
        startVerse: 12,
        endVerse: 12,
        role: "Moriah Echo",
        insight:
          "Uses the exact LXX verb (pheidomai, 'spare') echoed in Rom 8:32—God provided the ram for Abraham, then refused to spare His own Son for us.",
      },
      {
        ref: "Isaiah 50:7–9",
        bookCode: "ISA",
        chapter: 50,
        startVerse: 7,
        endVerse: 9,
        role: "Courtroom Vindication",
        insight:
          "The faithful Servant asks 'Who is there to condemn Me?'—the prophetic template behind Paul's bold courtroom questions in Rom 8:33–34.",
      },
      {
        ref: "Psalm 44:22",
        bookCode: "PSA",
        chapter: 44,
        startVerse: 22,
        endVerse: 22,
        role: "Honest Lament",
        insight:
          "Quoted verbatim in v. 36 ('considered as sheep to be slaughtered'), proving Christian victory never denies real, painful suffering along the road.",
      },
      {
        ref: "Hebrews 7:25",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 25,
        endVerse: 25,
        role: "Living Advocate",
        insight:
          "Shares Paul's exact verb (entyngchanō, 'intercede')—Jesus saves completely because He lives forever to plead for those who draw near through Him.",
      },
    ],
    ancientWorldDepth: {
      headline: "Roman Astrological Fate, Moriah Memory & Real Persecution",
      body: "First-century Mediterranean residents lived terrified of cosmic fate (heimarmenē): horoscopes tracked planetary 'height' (hypsōma) and 'depth' (bathos) as tyrannical forces dictating health, death, and ruin. Paul names those exact astrological poles inside v. 39 and strips them flat beneath God's love in Christ. Equally realistic, reciting Psalm 44:22 honored believers who actually faced hunger, exile, and swords under Nero and provincial mobs—refusing shallow triumphalism while guaranteeing suffering cannot sever union with the risen Shepherd.",
    },
    faithSignificance: {
      headline: "God Already Paid the Greatest Cost—He Will Never Abandon You Over Smaller Ones",
      gospelConnection:
        "If the Father willingly surrendered His beloved Son on Calvary, logic itself forbids imagining He would balk at mercy along the road. Between the courtroom shelter of 8:1 ('no condemnation') and the cosmic shelter of 8:39 ('no separation') stands the interceding Christ holding you fast.",
      whyItMatters:
        "Life regularly delivers losses that tempt believers to think God slipped away or withdrew His love. Romans 8:36–37 insists hardship is never evidence of divine abandonment; it is the exact arena where Christ's unbreakable love turns trials into trophies.",
      livingApplication:
        "Read the ten forces in vv. 38–39 slowly and circle whichever one shouts loudest over your anxiety this week. Then pause for thirty seconds imagining the risen Christ right now—present tense—speaking your name before the Father.",
    },
    godCharacterRecap: {
      headline: "Neither Guilt Inside Nor Cosmic Powers Outside Can Break God's Grip.",
      attributes: ["For-Us-Advocate", "Son-Giving-Father", "Present-Intercessor", "Unseparable-Love"],
      summary:
        "Anchoring Calvary between 'no condemnation' and 'no separation,' Romans 8 turns every storm into ground where Christ's love hyper-conquers.",
    },
    quiz: [
      {
        prompt:
          "How does the sphere phrase en toutois pasin ('in all these things', v. 37) clarify the meaning of hypernikōmen (G5245)?",
        options: [
          "Mature believers bypass famine and distress once faith removes outward peril",
          "Victory unfolds inside real suffering rather than skipping it, anchored in Christ's finished love on the cross",
          "The metaphor primarily characterizes physical military vindication promised to faithful assemblies under imperial rule",
          "Affliction signals a suspension of victory until believers renew devotion",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Ps 44:22; Rom 8:36–37",
        explanation:
          "Quoting Psalm 44:22 alongside hypernikōmen (G5245, NT hapax) proves Christ's triumph shines inside genuine hardship (en toutois pasin) rather than pretending pain disappears.",
      },
      {
        prompt:
          "Which Old Testament moment echoes loudly inside Paul's phrase 'did not spare His own Son' (v. 32)?",
        options: [
          "Hannah dedicating young Samuel to lifelong sanctuary service after God answered her vow at Shiloh",
          "David interceding over the threshing floor of Araunah to turn back the plague afflicting Jerusalem",
          "Israel withholding the tenth portion during Solomon's lavish dedication of the cedar temple sanctuary",
          "Mount Moriah, where LXX uses the exact verb spare for Abraham offering his beloved son Isaac",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Gen 22:12",
        explanation:
          "Using ouk epheisato (from pheidomai, G5339), Paul echoes Genesis 22:12, 16 LXX: where heaven stayed Abraham's hand and supplied a ram, the Father did not withhold His own beloved Son—making every lesser mercy certain.",
      },
      {
        prompt:
          "Which two 'no' bookends lock all of Romans 8 tightly around the cross of v. 32?",
        options: [
          "No condemnation and no separation",
          "No law and no enduring obligation",
          "No sorrow and no earthly affliction",
          "No silence and no unanswered petition",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Rom 8:1, 39",
        explanation:
          "Justified acquittal (Rom 8:1, 'no condemnation') answers every accusation inside, while Christ's interceding love (Rom 8:39, 'no separation') answers every threat outside.",
      },
    ],
    reflectionPrompt:
      "Which of the ten forces in Romans 8:38–39—especially 'the present' or 'the future'—feels loudest against your peace today, and how does hearing Jesus intercede right now quiet that voice?",
  },

  "sch-w7-rom-10-yhwh-jesus": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We trace five tight verses (Romans 10:9–13) where Paul weaves Deuteronomy 30, Isaiah 28, and Joel 2:32 together—applying YHWH's sacred covenant Name directly to Jesus.",
    discoveryHook:
      "Watch a strictly monotheistic Jewish scholar make one of the boldest claims in human history without blinking. In v. 9, Paul names Jesus as Kyrios ('Lord'); in v. 12, he insists this same Kyrios is overflowingly rich to all who call on Him; then in v. 13, he quotes Joel 2:32—'Everyone who calls on the name of YHWH will be saved'—pointing Israel's sacred Tetragrammaton straight at Jesus of Nazareth. Within twenty-five years of the cross, the church was already worshiping Jesus inside the unique identity of God.",
    wordUnpacking: [
      {
        heading: "Kyrios Iēsous: Confessing YHWH Against Caesar",
        originalScript: "Κύριος Ἰησοῦς",
        dir: "ltr",
        translit: "Kyrios Iēsous",
        strongs: "G2962",
        lens: "canonical-echo",
        body: "Before 'Lord' became a polite church honorific, Kyrios (G2962) carried double explosive charge. For Greek-speaking Jews reading the Septuagint, Kyrios substituted over six thousand times for Israel's ineffable divine Name, YHWH (H3068). For Roman citizens, Kyrios Kaisar ('Caesar is Lord') anchored imperial loyalty oaths. Calling Jesus Kyrios (Iēsoun, G2424) and confessing it aloud (homologeō, G3670, 'agree / declare publicly') simultaneously bowed before Jesus as Israel's covenant God and quietly dethroned every earthly emperor.",
      },
      {
        heading: "Mouth & Heart Chiasm: Deuteronomy 30 Brought Near",
        originalScript: "ἐν τῷ στόματί · ἐν τῇ καρδίᾳ",
        dir: "ltr",
        translit: "en tō stomati · en tē kardia",
        strongs: "G3670",
        lens: "structure",
        body: "Paul just cited Deuteronomy 30:11–14 in vv. 6–8: the word is not trapped in unreachable heavens or across impassable seas—it is already near, 'in your mouth and in your heart.' Notice how vv. 9–10 fold those words into an A–B–B′–A′ chiasm: (A) confess with mouth → (B) believe in heart → (B′) heart-faith leads to righteousness → (A′) mouth-confession leads to salvation (sōzō, G4982). Inner trust and outer confession never compete; faith is the root and spoken allegiance is its natural fruit.",
      },
      {
        heading: "Ou Gar Estin Diastolē & Ploutōn: Infinite Treasury",
        originalScript: "πλουτῶν εἰς πάντας",
        dir: "ltr",
        translit: "ploutōn eis pantas",
        strongs: "G4147",
        lens: "grammar",
        body: "Quoting Isaiah 28:16 ('everyone who believes in Him will not be put to shame', v. 11), Paul emphasizes pas ('everyone') with zero asterisk: ou gar estin diastolē ('for there is NO distinction', G1293) between Jew and Greek. Then watch the vibrant present participle ploutōn (G4147, 'being rich / abounding in wealth'): earthly vaults empty when crowds line up, yet the risen Lord grows no poorer no matter how many desperate voices cry out simultaneously.",
      },
      {
        heading: "Epikaleō + Joel 2:32: Explicit YHWH-Christology",
        originalScript: "ἐπικαλέσηται τὸ ὄνομα κυρίου",
        dir: "ltr",
        translit: "epikalesētai to onoma kyriou",
        strongs: "G1941",
        lens: "canonical-echo",
        body: "In Septuagint worship language, epikaleō (G1941, 'call upon the name', onoma, G3686) is never casual yelling for assistance; it is formal prayerful invocation addressed strictly to Israel's one God (e.g., Gen 4:26; Ps 116:4). Trace the unbroken chain across three versions: MT Joel 3:5 (Eng 2:32) writes 'calls on the name of YHWH'; LXX Joel 3:5 renders 'calls on the name of Kyrios'; Paul in Romans 10:13 quotes LXX verbatim while identifying Kyrios unmistakably as Jesus (vv. 9, 12). High Christology was never a late fourth-century council invention—it pulses straight out of Paul's earliest letters.",
      },
    ],
    companionScriptures: [
      {
        ref: "Joel 2:32",
        bookCode: "JOL",
        chapter: 2,
        startVerse: 32,
        endVerse: 32,
        role: "YHWH Promise",
        insight:
          "MT Joel 3:5 / English 2:32 promises deliverance to everyone calling on YHWH's name—applied directly to calling on Jesus in Romans 10:13.",
      },
      {
        ref: "Deuteronomy 30:11–14",
        bookCode: "DEU",
        chapter: 30,
        startVerse: 11,
        endVerse: 14,
        role: "Word Near You",
        insight:
          "Paul frames gospel faith as radically accessible: no heroic climb to heaven or voyage across seas, simply trusting the Word already placed in heart and mouth.",
      },
      {
        ref: "Isaiah 28:16",
        bookCode: "ISA",
        chapter: 28,
        startVerse: 16,
        endVerse: 16,
        role: "Cornerstone Faith",
        insight:
          "Promises those resting on Zion's precious cornerstone 'will never be put to shame'—the bedrock behind v. 11's universal welcome.",
      },
      {
        ref: "Philippians 2:9–11",
        bookCode: "PHP",
        chapter: 2,
        startVerse: 9,
        endVerse: 11,
        role: "Twin YHWH Echo",
        insight:
          "Parallel move by Paul applying Isaiah 45:23 ('every knee bows to YHWH alone') to the exalted name above every name—Jesus Christ as Kyrios.",
      },
    ],
    ancientWorldDepth: {
      headline: "Roman Coins, Covenant Monotheism & Costly Public Baptism",
      body: "Across Roman provinces, silver denarii and civic inscriptions elevated emperors toward divine status under titles culminating in Kyrios Kaisar—demanding pinch-of-incense loyalty oaths from suspicious minorities. Publicly confessing 'Jesus is Lord' at baptism was therefore both a theological earthquake and a social risk that could cost business guilds, family ties, or life itself. Equally striking, Paul never blurs Jewish monotheism into two rival gods: like Philippians 2:9–11 and 1 Corinthians 8:6, he expands the Shema from within so the crucified and risen Jesus shares YHWH's unique saving Name.",
    },
    faithSignificance: {
      headline: "The God Who Promised Deliverance Now Answers Every Caller in Jesus",
      gospelConnection:
        "Salvation is not scaling a spiritual mountain to impress a distant deity; it is calling out to the Lord who already came down, died, rose, and moved right near your mouth and heart. Everyone—regardless of pedigree or past—meets an infinitely wealthy Savior.",
      whyItMatters:
        "Many hesitate to pray honestly, imagining God's mercy is rationed for insiders or exhausted by repeat callers. Romans 10:12 answers plainly: ploutōn—He overflows with riches for every single person who calls.",
      livingApplication:
        "Think of one person in your life who assumes they stand too far outside God's grace to be heard. Pray Romans 10:12–13 by name for them today, and look for a natural moment to remind them there is zero distinction and zero shortage.",
    },
    godCharacterRecap: {
      headline: "The One YHWH of Joel Now Welcomes Every Nation Who Calls Jesus Lord.",
      attributes: ["YHWH-Revealed", "Rich-to-All", "Zero-Distinction", "Near-to-Callers"],
      summary:
        "Joining Deuteronomy's nearness to Joel's covenant Name, Romans 10:9–13 unveils Jesus as the infinitely generous Lord who saves everyone who calls.",
    },
    quiz: [
      {
        prompt:
          "How does tracing the phrase 'calls on the name of the Lord' from MT Joel 3:5 (Eng 2:32) through LXX into Romans 10:13 illuminate early Christology?",
        options: [
          "It portrays Jesus as an angelic vicegerent exercising authority from heaven",
          "It applies the Septuagint title Kyrios directly to Jesus, placing Him within Israel's one divine Name",
          "It indicates Paul distanced Gentile promises from Hebrew Scripture in Rome",
          "It restricts Joel's deliverance oracle to historical Judean monarchs who sought refuge inside Jerusalem's temple",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Joel 2:32; Phil 2:9–11",
        explanation:
          "Quoting a YHWH-salvation text (MT Joel 3:5 / Eng 2:32) directly of Jesus (vv. 9, 12–13) confirms high, explicit YHWH-Christology thrived inside Paul's earliest letters.",
      },
      {
        prompt:
          "What political tension stood directly behind the earliest confession 'Kyrios Iēsous' ('Jesus is Lord') in Romans 10:9?",
        options: [
          "Internal friction among Greek philosophical schools debating whether divine titles suited transcendent intellect",
          "Synagogue disputes concerning whether Gentiles could speak Israel's sacred Name aloud during Sabbath liturgy",
          "A direct clash with Roman imperial allegiance expressed in the loyalty oath proclaiming Caesar as Lord",
          "Civic rivalries between competing trade guilds arguing over honorary inscriptions placed on regional coins",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Rom 10:9",
        explanation:
          "Declaring Jesus as sovereign Kyrios (G2962) carried real civic cost because Rome expected ultimate loyalty under Caesar's divine titles (Kyrios Kaisar).",
      },
      {
        prompt:
          "What does the participle ploutōn ('abounding in wealth', v. 12) guarantee alongside 'no distinction' (diastolē)?",
        options: [
          "Material abundance assured to house churches welcoming traveling apostles",
          "Exclusive privilege reserved for leaders keeping ancestral traditions",
          "Deeper contemplative wisdom granted progressively to Greek-speaking converts over Aramaic-speaking peers",
          "An inexhaustible treasury of saving grace that never runs dry no matter how many callers cry out",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Rom 10:11–13",
        explanation:
          "Unlike limited human funds, the risen Lord (ploutōn, G4147, 'being rich') supplies overflowing mercy simultaneously to every single Jew or Greek who invokes His Name without distinction (diastolē, G1293).",
      },
    ],
    reflectionPrompt:
      "When you say 'Jesus is Lord,' does it stay a quiet religious habit—or does it gently reorder what holds ultimate allegiance in your schedule, speech, and wallet today?",
  },

  "sch-w6-rom-11-doxology": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We pause inside four incandescent verses (Romans 11:33–36) where eleven chapters of rigorous theology drop their pen and erupt into doxology shaped by Isaiah 40, Job 41, and three tiny prepositions.",
    discoveryHook:
      "Watch what happens to genuine theology when you follow it all the way to the bottom. After wrestling through three agonizing chapters over God's mercy to Israel and the nations, Paul does not write a smug Q.E.D. He drops to his knees and sings. Blending Isaiah 40:13 with Job 41:11, he insists nobody ever handed God an advance loan—before crowning all existence with three razor-sharp prepositions that overturn Stoic pantheism forever.",
    wordUnpacking: [
      {
        heading: "Bathos Ploutou: Twin Hapax-Style Words of Humility (v. 33)",
        originalScript: "ἀνεξεραύνητα · ἀνεξιχνίαστοι",
        dir: "ltr",
        translit: "anexeraunēta · anexichniastoi",
        strongs: "G419",
        lens: "grammar",
        body: "Opening with 'Oh, the depth (bathos, G899) of the riches, both of the wisdom (sophia, G4678) and knowledge (gnōsis, G1108) of God!', Paul stacks two majestic alpha-privative adjectives. Anexeraunēta (G419, an NT hapax!) declares His judicial verdicts 'unsearchable'—beyond exhaustive interrogation. Anexichniastoi (G421, appearing only here and Eph 3:8) literally means 'untrackable footprints'—no human detective hunts God down by logic alone. Finite creatures only know God truly because grace chooses to unveil itself.",
      },
      {
        heading: "Proedōken & Job 41:11: Why Paul Tracks the Hebrew MT",
        originalScript: "τίς προέδωκεν αὐτῷ",
        dir: "ltr",
        translit: "tis proedōken autō",
        strongs: "G4272",
        lens: "canonical-echo",
        body: "Look carefully at Paul's Old Testament citations in vv. 34–35. Verse 34 quotes Septuagint Isaiah 40:13 virtually verbatim ('Who has known the mind of the Lord?'). Yet v. 35 departs sharply from LXX Job 41:3 ('Who will withstand Me?') and aligns straight with the Hebrew Masoretic Text of Job 41:3 (Eng 41:11): 'Who has given to Me first, that I should repay him?' Using the crisp NT hapax proedōken (G4272, 'gave in advance'), Paul shows his direct mastery of Hebrew Scripture—and nails shut every human claim of placing God in debt.",
      },
      {
        heading: "Ex · Dia · Eis: Three Prepositions Governing the Universe",
        originalScript: "ἐξ αὐτοῦ · δι᾽ αὐτοῦ · εἰς αὐτόν",
        dir: "ltr",
        translit: "ex autou · di' autou · eis auton",
        strongs: "G1391",
        lens: "structure",
        body: "Twelve Greek syllables shoulder the weight of reality in v. 36: ex autou ('FROM Him'—ultimate Source and Creator), di' autou ('THROUGH Him'—sustaining Means and Mediator), and eis auton ('TO/FOR Him'—final Goal and destiny of all things). While careful exegesis avoids over-forcing explicit names onto every preposition, Christian worship rightly hears canonical harmony with 1 Corinthians 8:6 and Colossians 1:16–17: all things originate in God's design, hold together through His Word, and run home into His glory (doxa, G1391) forever (eis tous aiōnas, G165).",
      },
      {
        heading: "Theology Ending in Doxology: Turning Point of Romans",
        originalScript: "αὐτῷ ἡ δόξα · ἀμήν",
        dir: "ltr",
        translit: "autō hē doxa · amēn",
        strongs: "G1391",
        lens: "structure",
        body: "Romans 11:36 acts as the grand liturgical hinge of the entire epistle. Eleven chapters of doctrine—sin, justification, union with Christ, Spirit-life, Israel's story—do not conclude with an exam; they seal themselves with 'Amen!' Only after worshiping God's unpayable mercy does Paul open chapter 12 with 'Therefore, I urge you, brothers, in view of God's mercy, offer your bodies as a living sacrifice.' Doctrine fuels adoration, and adoration fuels obedience.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 40:13–14",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 13,
        endVerse: 14,
        role: "Wisdom Hymn",
        insight:
          "Quoted in Rom 11:34—reminding exiles that YHWH needs zero tutors or counselors before stretching out galaxies or rescuing His people.",
      },
      {
        ref: "Job 41:11",
        bookCode: "JOB",
        chapter: 41,
        startVerse: 11,
        endVerse: 11,
        role: "Zero-Debtor God",
        insight:
          "Hebrew MT Job 41:3 (Eng 41:11) asks 'Who has given to Me first that I should repay him?'—sealing Paul's case that everything comes as sheer gift.",
      },
      {
        ref: "1 Corinthians 8:6",
        bookCode: "1CO",
        chapter: 8,
        startVerse: 6,
        endVerse: 6,
        role: "Preposition Parallel",
        insight:
          "Splits the exact cosmic prepositions across the Shema: all things 'from' (ex) one God the Father and 'through' (dia) one Lord Jesus Christ.",
      },
      {
        ref: "Colossians 1:16–17",
        bookCode: "COL",
        chapter: 1,
        startVerse: 16,
        endVerse: 17,
        role: "Cosmic Goal",
        insight:
          "Extends 'through Him and for Him' directly to Christ—before all things and actively holding the entire universe together.",
      },
    ],
    ancientWorldDepth: {
      headline: "Hijacking Stoic Pantheism for a Personal Covenant God",
      body: "Hellenistic Stoic philosophers—famous across Rome and well known to Marcus Aurelius a century later—already celebrated a poetic triad: 'from you, through you, unto you' addressed to impersonal cosmic nature (to pan), the rational web uniting matter and divine spirit. Paul lifts their unmistakable rhythm and aims it squarely at Israel's personal, merciful, covenant-keeping God (autou, 'Him,' not 'it'). Creation is neither identical with God nor drifting blindly; every atom rests inside the wise love of a Redeemer who owes no creature an IOU.",
    },
    faithSignificance: {
      headline: "True Study of God Never Ends Arrogant—It Drops Straight to Its Knees",
      gospelConnection:
        "Because nobody ever handed God an advance loan (proedōken), salvation rests forever outside human leverage. Every breath we draw, every forgiveness we receive, and every hope we carry comes from Him, flows through Christ, and ends safely inside His eternal glory.",
      whyItMatters:
        "Knowledge without awe breeds smug pride, icy arguments, and brittle certainty. Romans 11:33–36 sets the gold standard for every student of Scripture: if deeper study ever shrinks your wonder or hardens your kindness, you stopped reading one paragraph too soon.",
      livingApplication:
        "Take one unresolved mystery about God's timing in your life or family today. Instead of demanding an audit from the Creator, turn the three prepositions of v. 36 into a slow, surrendered prayer: 'From You, through You, and to You—Amen.'",
    },
    godCharacterRecap: {
      headline: "Every True Thought About God Runs Out of Words and Ends Singing.",
      attributes: ["Unsearchable-Wisdom", "Zero-Debtor-God", "All-Things-Source", "Eternal-Glory"],
      summary:
        "Crowning eleven chapters of gospel exposition with Isaiah 40, Job 41, and ex/dia/eis, Paul teaches us that deep doctrine rightly flowers into humbled worship.",
    },
    quiz: [
      {
        prompt:
          "How did Paul transform a familiar Stoic triad ('from / through / unto') in Romans 11:36?",
        options: [
          "He endorsed Stoic pantheism by identifying visible nature itself as the self-creating source of human redemption",
          "He redirected source, sustainer, and goal away from impersonal cosmic matter to Israel's personal, merciful God",
          "He adapted the triad to portray enlightened humanity as the ultimate destination guiding cosmic providence",
          "He limited the three prepositions to summarize the chronological stages of his three missionary journeys eastward",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "1 Cor 8:6; Col 1:16–17",
        explanation:
          "Rather than affirming pantheism, Paul honors a personal Creator-Redeemer who precedes (ex), sustains (dia), and crowns (eis) all things.",
      },
      {
        prompt:
          "What textual observation stands out in Romans 11:35 compared to LXX Job 41:3 (Eng 41:11)?",
        options: [
          "Paul closely tracks the Hebrew Masoretic meaning rather than the divergent Septuagint wording of Job 41",
          "Paul blends Job 41 loosely with an unattested Aramaic proverb circulating among diaspora synagogue preachers",
          "Paul reproduces Septuagint Job 41 verbatim while relying exclusively on Greek manuscript authority alone",
          "Paul draws primarily from Isaiah 45's potter-and-clay debate while echoing Job's wisdom tone only indirectly",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Job 41:11",
        explanation:
          "Using the NT hapax proedōken (G4272, 'gave in advance') matches MT Job 41:3 / Eng 41:11 ('Who has given to Me first that I should repay him?') rather than LXX ('Who will withstand Me?'), proving God owes zero unpaid debts to human pride.",
      },
      {
        prompt:
          "What role does Romans 11:33–36 perform inside the overall architecture of Paul's Letter to the Romans?",
        options: [
          "It appends a standalone liturgical hymn likely inserted later by early Roman congregations during public reading",
          "It brings the epistle's formal instruction to a close prior to personal travel plans and household greetings",
          "It redirects readers away from ethical imperatives by arguing mystery alone supersedes practical church discipline",
          "It serves as a liturgical hinge, turning eleven chapters of mercy into doxology that fuels chapter 12's sacrifice",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Rom 11:33–36",
        explanation:
          "Deep theology is never meant to terminate in pride; adoration of God's unsearchable mercy becomes the fuel for surrendered obedience ('Therefore... offer your bodies as a living sacrifice,' Rom 12:1).",
      },
    ],
    reflectionPrompt:
      "Which knot in your life makes you tempted to put God 'in debt' for an explanation—and how does praying Romans 11:36's 'from Him, through Him, to Him' release your grip into awe?",
  },
};
