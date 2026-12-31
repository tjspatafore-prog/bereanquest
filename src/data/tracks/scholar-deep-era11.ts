import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 11: Prison, Pastoral & General Epistles
 * 14 cornerstone studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Greek, Hebrew & Aramaic unpacking,
 * inline companion BSB Scriptures, ancient-world & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_11: Record<string, ScholarDeepUpgrade> = {
  "sch-w6-eph-1-eulogy": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Ephesians 1:3–14 as one unbroken 202-word Greek benediction so we can trace its three Trinitarian movements—Father, Son, and Spirit—each closing on the same refrain of glory.",
    discoveryHook:
      "Open Ephesians 1:3–14 in Greek and search for a period. You will not find a single one across twelve verses. Written from Roman confinement, Paul launches a breathless 202-word symphony patterned after the Jewish berakah blessing, refusing to lift his fingers from the keys. Three cascading stanzas roll from eternity past into eternity future—the Father choosing and adopting (vv. 3–6), the Son redeeming and summing up the cosmos (vv. 7–12), and the Spirit sealing believers with a legally binding down payment (vv. 13–14)—each resolving on the identical cadence: 'to the praise of His glory.'",
    wordUnpacking: [
      {
        heading: "Eulogētos: The Triple Blessing & Jewish Berakah Pattern",
        originalScript: "εὐλογητὸς ... εὐλογήσας ... εὐλογίᾳ",
        dir: "ltr",
        translit: "eulogētos ... eulogēsas ... eulogia",
        strongs: "G2129",
        lens: "structure",
        body: "Verse 3 stacks three cognates of one Greek root inside a single breath: 'Blessed (eulogētos, G2127) be God ... who has blessed (eulogēsas) us ... with every spiritual blessing (eulogia, G2129).' That cadence echoes the synagogue berakah formula ('Blessed are You, O Lord'), which normally celebrates historical deliverance like the Exodus. Here Paul sets 'every spiritual blessing in the heavenly realms' (en tois epouraniois)—not merely immaterial feelings, but the concrete blessings belonging to the risen Christ's Spirit-realm. Crucially, the phrase 'in Him / in Christ' rings roughly eleven times across these twelve verses, turning union with Christ into the sole vault where every promise lives.",
      },
      {
        heading: "Proorisas & Huiothesia: Chosen for Roman-Legal Sonship",
        originalScript: "προορίσας ... υἱοθεσίαν",
        dir: "ltr",
        translit: "proorisas ... huiothesian",
        strongs: "G4309",
        lens: "grammar",
        body: "Paul pairs the aorist participle proorisas ('having predestined / marked out beforehand,' G4309, from pro + horizō, 'set a boundary') with the noun huiothesia ('adoption as sons,' G5206). First-century readers knew huiothesia from Roman family law, where adopting an heir—even an adult—permanently canceled old family debts and conferred equal inheritance rights and the adopter's name. Paul carefully frames election inside love (en agapē, attaching either to 'holy and blameless' in v. 4 or to 'predestined' in v. 5). In either punctuation, God's sovereign purpose aims toward relational family belonging—not cold fatalism—flowing out to 'the praise of His glorious grace' (v. 6).",
      },
      {
        heading: "Anakephalaiōsasthai: Re-Heading a Fractured Cosmos",
        originalScript: "ἀνακεφαλαιώσασθαι",
        dir: "ltr",
        translit: "anakephalaiōsasthai",
        strongs: "G340",
        lens: "canonical-echo",
        body: "At the center of the Son's stanza (v. 10) sits a rare Greek compound: anakephalaiōsasthai (G340), built from ana ('again/up') and kephalē ('head,' or kephalaion, 'summary heading'). Appearing only twice in the New Testament (here and Rom 13:9), it describes both summing up scattered columns of figures under one grand total and bringing fractured realms back beneath one legitimate Head. Paul uses it to unveil the 'mystery' (mystērion) of God's will: sin shattered heaven and earth apart, but the risen Christ gathers every fragment—spiritual and material, Jew and Gentile—into one coherent household at the fullness of the times.",
      },
      {
        heading: "Arrabōn: The Legally Binding Engagement Pledge",
        originalScript: "ἀρραβών",
        dir: "ltr",
        translit: "arrabōn",
        strongs: "G728",
        lens: "canonical-echo",
        body: "The Spirit's stanza seals the entire eulogy with a Semitic loanword carried into Greek commerce from Phoenician traders: arrabōn (G728), corresponding directly to Hebrew ʿērābôn (H6162, 'pledge' in Genesis 38:17–18). An arrabōn is never a refundable token you abandon if your mind changes; it is a first installment of the actual purchase price obligating the buyer to pay the rest in full. Fittingly, modern Greek still uses the descended word arravōnas for an engagement ring. Having the indwelling Spirit is not a consolation prize while we wait for heaven—it is the first genuine installment of the inheritance arriving in full.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 38:17–18",
        bookCode: "GEN",
        chapter: 38,
        startVerse: 17,
        endVerse: 18,
        role: "Semitic Root",
        insight:
          "Tamar demands Judah's signet, cord, and staff as a pledge (Hebrew ʿērābôn, rendered arrabōn in the LXX)—the exact commercial loanword Paul applies to the Spirit in Eph 1:14.",
      },
      {
        ref: "Deuteronomy 7:6–8",
        bookCode: "DEU",
        chapter: 7,
        startVerse: 6,
        endVerse: 8,
        role: "Electing Love",
        insight:
          "Moses anchors Israel's election not in impressive size or merit but simply in Yahweh's loyal love and sworn oath—the Old Testament bedrock behind Eph 1:4–5.",
      },
      {
        ref: "Romans 8:15–17",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 15,
        endVerse: 17,
        role: "Adoption Echo",
        insight:
          "Pairs the same huiothesia adoption language with the Spirit bearing witness that believers are co-heirs with Christ, uniting status and inward assurance.",
      },
      {
        ref: "2 Corinthians 1:21–22",
        bookCode: "2CO",
        chapter: 1,
        startVerse: 21,
        endVerse: 22,
        role: "Twin Seal",
        insight:
          "Paul couples the exact same two verbs/nouns—sealing (sphragisamenos) and arrabōn deposit—confirming that God Himself guarantees the harvest of every promise in Christ.",
      },
    ],
    ancientWorldDepth: {
      headline: "Wax Seals, Imperial Chains & Synagogue Benedictions",
      body: "Paul dictated Ephesians while tethered to Roman imperial security, yet his opening prose out-soars Caesar's court proclamations. Official decrees along the Aegean coast celebrated emperors as cosmic 'saviors' bringing peace to fragmented provinces. By combining Jewish berakah liturgical praise with commercial vocabulary like apolytrōsis ('ransom-release,' v. 7), sphragis ('wax ownership seal,' v. 13), and arrabōn ('earnest deposit,' v. 14), Paul announces a rival kingdom whose documents are sealed not with Caesar's ring but with the living Spirit of God. Even Ephesian believers living in the shadow of Artemis's gleaming marble temple discovered their identity already secured inside a grander architecture—the eternal household of Father, Son, and Spirit.",
    },
    faithSignificance: {
      headline: "Every Person of the Trinity Works Together to Secure Your Future",
      gospelConnection:
        "Ephesians 1:3–14 leaves no room for a divided Trinity where a reluctant Father is talked into mercy by a kinder Son. The Father initiates adoption before the world's foundation, the Son pays the apolytrōsis ransom in His own blood, and the Spirit permanently seals believers with the arrabōn of the coming inheritance—one seamless salvation aimed entirely at God's glory.",
      whyItMatters:
        "Believers often oscillate between pride ('I earned my place') and dread ('what if God revokes His pledge?'). Paul's 202-word sentence dismantles both anxieties: our worth rests securely 'in Him,' and the Spirit inside us is God's legally binding guarantee that redemption will finish what it began.",
      livingApplication:
        "Read Ephesians 1:3–14 aloud without rushing, underlining every 'in Him' or 'in Christ.' Then turn one lingering insecurity—about belonging, forgiveness, or the future—into a short berakah blessing thanking Father, Son, and Spirit for their distinct role in keeping you.",
    },
    godCharacterRecap: {
      headline: "Father Plans, Son Pays, Spirit Seals—One Unbroken Symphony of Grace.",
      attributes: ["Adopting Father", "Redeeming Son", "Sealing Spirit", "Cosmic Uniter"],
      summary:
        "Across 202 breathless Greek words, Paul unveils salvation as a Trinitarian masterpiece anchored in Christ and guaranteed by the Spirit's legally binding arrabōn.",
    },
    quiz: [
      {
        prompt:
          "How does the ancient commercial meaning of arrabōn (G728, Heb. ʿērābôn) shape the assurance of Ephesians 1:13–14?",
        options: [
          "It represents a provisional fee believers remit to preserve standing",
          "It denotes a legally binding first installment guaranteeing that the full inheritance will certainly follow",
          "It characterizes a revocable pledge that expires automatically whenever struggling believers waver in temporary doubt",
          "It serves as a figurative promise of prosperity in the Roman Empire",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Gen 38:17–18; 2 Cor 1:21–22",
        explanation:
          "Both Hebrew ʿērābôn (H6162, Gen 38:17–18) and Greek arrabōn (G728) designate an earnest-money pledge committing the giver to complete the full transfer—still echoed in modern Greek's word for an engagement ring.",
      },
      {
        prompt:
          "What unifying theological structure binds all three movements of Paul's 202-word Greek sentence in Ephesians 1:3–14?",
        options: [
          "Three exhortations warning Gentile churches against adopting Roman civic loyalties under pressure",
          "A disguised chronological summary of Paul's three circuits stretching from Antioch toward Rome",
          "Three Trinitarian stanzas for Father, Son, and Spirit, each closing with praise of God's glory",
          "Three festival hymns adapted specifically for Sabbath use among Jewish believers in Ephesus",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Eph 1:6, 12, 14",
        explanation:
          "Recognizing the refrains in vv. 6, 12, and 14 ('to the praise of His glory') reveals the Trinitarian architecture beneath Paul's continuous 202-word Greek syntax: Father (vv. 3–6), Son (vv. 7–12), and Spirit (vv. 13–14).",
      },
      {
        prompt:
          "Which twin ideas combine in the rare compound anakephalaiōsasthai (G340) in Ephesians 1:10?",
        options: [
          "Summing up scattered elements and bringing heaven and earth back under Christ as one legitimate Head",
          "Separating immortal human souls permanently from the corruptible material universe at resurrection",
          "Delegating cosmic reconciliation across angelic powers governing the Gentile provinces",
          "Focusing restoration strictly on earthly Jerusalem under David's restored political dynasty",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Rom 13:9; Col 1:20",
        explanation:
          "Built from ana + kephalē/kephalaion, anakephalaiōsasthai (G340) depicts both summing up all totals and uniting fractured creation under one living Head, Jesus Christ.",
      },
    ],
    reflectionPrompt:
      "If the indwelling Spirit is already Heaven's legally binding engagement ring (arrabōn), what worry about tomorrow can you hand back to the Father, Son, and Spirit today?",
  },

  "sch-eph-2-poiema": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside just three surgical verses (Ephesians 2:8–10) where tiny Greek prepositions, a neuter pronoun, and the rare noun poiēma balance free grace with purposeful good works.",
    discoveryHook:
      "After describing humanity as spiritually dead corpses (vv. 1–3) rescued solely by God's mercy (vv. 4–7), Paul condenses the entire architecture of Christian salvation into three compact verses. Notice how much doctrinal weight rests on words only two or three letters long: by grace (dative), through faith (dia), not from yourselves (ouk ex), not by works (ouk ex ergōn)—so that believers emerge not as self-made moralists, but as God's own handcrafted poiēma ('poem / masterpiece'), created inside Christ for good works prepared beforehand.",
    wordUnpacking: [
      {
        heading: "Este Sesōsmenoi: A Rescue That Stays Rescued",
        originalScript: "ἐστὲ σεσωσμένοι",
        dir: "ltr",
        translit: "este sesōsmenoi",
        strongs: "G4982",
        lens: "grammar",
        body: "Most English Bibles simply print 'you have been saved,' yet Paul actually crafts a striking periphrastic perfect passive: present verb este ('you are') joined with perfect passive participle sesōsmenoi ('having been rescued,' from sōzō, G4982). Why build the heavier two-word phrase? Standard Greek uses the periphrastic construction to spotlight enduring state. The passive voice confirms God acted while you were helpless; the perfect aspect anchors the rescue in a completed past event; and the present auxiliary insists that safe standing remains continuously in force today. Already raised in vv. 5–6, believers walk in accomplished deliverance.",
      },
      {
        heading: "Chariti · Dia Pisteōs · Touto: Reading the Neuter Pronoun Honestly",
        originalScript: "χάριτι ... διὰ πίστεως ... καὶ τοῦτο",
        dir: "ltr",
        translit: "chariti ... dia pisteōs ... kai touto",
        strongs: "G5485",
        lens: "grammar",
        body: "Three crisp syntactic markers guard the gospel's purity. Instrumental dative chariti ('by grace,' G5485) names the fountainhead; dia pisteōs ('through faith,' G4102) marks the open hand that receives without contributing merit; and ouk ex ergōn ('not from works') shuts out boasting altogether. Then comes a famous Greek grammar nuance in kai touto ('and this not from yourselves'). Both charis ('grace') and pistis ('faith') are grammatically feminine, whereas touto ('this') is neuter singular. Careful grammarians therefore caution against claiming touto points strictly to 'faith' alone as an isolated antecedent. Rather, Greek routinely uses neuter touto to sweep up the entire preceding clause: the whole package of salvation-by-grace-through-faith is God's sheer gift—with faith itself resting inside that gracious provision.",
      },
      {
        heading: "Poiēma: God's Handcrafted Masterpiece (Only 2× NT)",
        originalScript: "ποίημα",
        dir: "ltr",
        translit: "poiēma",
        strongs: "G4161",
        lens: "canonical-echo",
        body: "From poieō ('make, craft') springs poiēma (G4161)—the direct ancestor of English 'poem.' In the entire New Testament, poiēma appears only twice: once for the awe-inspiring architecture of the physical cosmos in Romans 1:20 ('what has been made'), and once right here in Ephesians 2:10 for redeemed believers ('His workmanship'). Notice the breathtaking new-creation parallel: Paul immediately adds ktisthentes ('having been created,' aorist passive of ktizō, G2936—the Septuagint's Genesis 1 verb for divine creation). The same Artisan who shaped galaxies by speaking now crafts shattered sinners into living poetry in Christ Jesus.",
      },
      {
        heading: "Proētoimasen: A Custom Path Prepared Beforehand",
        originalScript: "προητοίμασεν",
        dir: "ltr",
        translit: "proētoimasen",
        strongs: "G4282",
        lens: "structure",
        body: "Verse 9 slams the door on works as the price of salvation (ouk ex ergōn), yet verse 10 flings the door wide open to works as salvation's joyful horizon (epi ergois agathois, 'for good works'). Paul seals that purpose clause with the rare verb proētoimasen ('prepared in advance,' G4282—used only here and Romans 9:23). Like a master host laying out a feast table or a builder drafting blueprints before foundation stones arrive, God has already arranged good works for His crafted children 'to walk in' (peripatēsōmen). The exact same verb 'walk' contrasted rebellious living in v. 2 with redeemed purpose in v. 10.",
      },
    ],
    companionScriptures: [
      {
        ref: "Romans 1:20",
        bookCode: "ROM",
        chapter: 1,
        startVerse: 20,
        endVerse: 20,
        role: "Sole NT Parallel",
        insight:
          "The only other New Testament occurrence of poiēma—applying the word for God's artistic handiwork to the entire visible cosmos, illuminating the grandeur of Eph 2:10.",
      },
      {
        ref: "Titus 3:4–7",
        bookCode: "TIT",
        chapter: 3,
        startVerse: 4,
        endVerse: 7,
        role: "Twin Grace Formula",
        insight:
          "Echoes Eph 2:8–9 almost line for line: saved 'not by works of righteousness we had done, but according to His mercy,' proving grace is Paul's consistent pillar.",
      },
      {
        ref: "Romans 9:22–23",
        bookCode: "ROM",
        chapter: 9,
        startVerse: 22,
        endVerse: 23,
        role: "Shared Verb",
        insight:
          "Contains the only other NT use of proētoimasen ('prepared in advance'), pairing God's artisan pottery metaphor directly with His mercy toward vessels of glory.",
      },
      {
        ref: "James 2:17–18",
        bookCode: "JAS",
        chapter: 2,
        startVerse: 17,
        endVerse: 18,
        role: "Harmonizing Voice",
        insight:
          "Confirms Eph 2:10's balance from a different angle: dead faith refuses to walk in prepared good works, whereas living faith naturally displays grace's fruit.",
      },
    ],
    ancientWorldDepth: {
      headline: "Patronage Culture & The Scandal of a Gift Without Strings",
      body: "In first-century Greco-Roman cities like Ephesus, 'grace' (charis) rarely meant unconditional generosity. Elite patronage operated as an unspoken ledger of mutual obligation: a wealthy benefactor gave a public gift, and recipients owed lifelong political loyalty, praise inscriptions, and counter-favors. Paul explodes that reciprocity economy with ouk ex ergōn ('not from works') and hina mē tis kauchēsētai ('so that no one may boast,' v. 9). God steps outside the patronage treadmill entirely, lifting dead debtors with zero leverage to repay—and then transforms their obedience from an invoice payment into the free artistic expression of gratitude.",
    },
    faithSignificance: {
      headline: "Grace Is Always the Root; Good Works Are Always the Fruit",
      gospelConnection:
        "Ephesians 2:8–10 preserves both poles of the gospel without letting either collapse. We contribute nothing to the rescue achieved by Christ (vv. 8–9), yet Christ never saves us to stay idle—He recreates us in Himself so our ordinary days become the gallery where His goodness walks on two feet (v. 10).",
      whyItMatters:
        "Two twin distortions plague sensitive Christians: legalism treats good works as an entrance exam to earn God's smile, while cheap passivity treats grace as permission to stay unchanged. Holding the prepositions clean—not from (ek) works, yet for (epi) works—sets the soul free to work hard without working for acceptance.",
      livingApplication:
        "Before tackling today's tasks, consciously trade anxiety for craftsmanship. Remind yourself you are already saved (este sesōsmenoi) and ask the Master Artist: 'Which prepared good work (proētoimasen) is already sitting on my path today waiting for me to step into it?'",
    },
    godCharacterRecap: {
      headline: "The Master Artisan Rescues Freely—Then Shapes Us Into Living Poetry.",
      attributes: ["Grace-Giver", "Master Artisan", "Boast-Silencer", "Path-Preparer"],
      summary:
        "Paul's prepositions and periphrastic grammar strip away every frantic claim to self-salvation while dignifying redeemed believers as God's bespoke poiēma crafted for prepared good works.",
    },
    quiz: [
      {
        prompt:
          "Why does rigorous Greek grammar caution against claiming the neuter pronoun touto ('this') in Ephesians 2:8 refers strictly to feminine 'faith' alone?",
        options: [
          "Because touto functions as a plural relative pronoun referring solely to the Gentile converts welcomed in Ephesus",
          "Because early Alexandrian manuscripts omit both grace and faith from the opening clause of verse 8",
          "Because Greek syntax strictly prohibits neuter demonstrative pronouns from ever referencing feminine nouns nearby",
          "Because charis and pistis are feminine, so neuter touto naturally sweeps up the whole clause of salvation as God's gift",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Eph 2:8",
        explanation:
          "Checking gender agreement protects exegetical accuracy: touto sweeps up the whole package of grace-through-faith salvation as God's free gift rather than isolating a single feminine noun.",
      },
      {
        prompt:
          "How does Romans 1:20 deepen our appreciation of Paul calling believers God's poiēma (G4161) in Ephesians 2:10?",
        options: [
          "It is the sole other NT use of poiēma, linking physical creation artistry to God's new-creation work in believers",
          "It restricts poiēma to formal legal documents and civic charters inscribed by Roman provincial magistrates",
          "It implies the physical cosmos represents a provisional draft discarded once redeemed souls depart earth",
          "It limits God's artistic craftsmanship specifically to the carved stonework of Solomon's historic temple",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Rom 1:20",
        explanation:
          "Seeing poiēma (G4161) paired with the Genesis-echoing verb ktizō ('create,' G2936) highlights that saving sinners is an act of divine artistry matching the creation of the universe.",
      },
      {
        prompt:
          "What exact shift occurs between the prepositions describing 'works' in Ephesians 2:9 and 2:10?",
        options: [
          "Works shift from Gentile idol-rites in v. 9 to Mosaic purity statutes in v. 10",
          "Works shift from excluded causal basis in v. 9 to embraced gracious goal prepared beforehand in v. 10",
          "Works shift from earthly merit claims toward angelic intercession in heaven",
          "Works retain identical condemnation in both verses, contrasting human striving against passive contemplation",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Tit 3:4–7; Jas 2:17–18",
        explanation:
          "Grace removes works as the payment ticket (ouk ex ergōn, 'not from works') while establishing them as the joyful destination (epi ergois agathois, 'for good works') prepared ahead of time (proētoimasen, G4282) by God.",
      },
    ],
    reflectionPrompt:
      "Where are you still acting like a debtor paying off patronage instead of God's handcrafted poem (poiēma) stepping freely into works He already prepared?",
  },

  "sch-w6-eph-2-mesotoichon": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey all twelve verses of Ephesians 2:11–22 to watch Paul demolish Herod's literal dividing wall and rebuild former enemies together into God's innermost sanctuary (naos).",
    discoveryHook:
      "Walk past the outer Court of the Gentiles in first-century Jerusalem and you hit a chest-high limestone balustrade called the soreg, studded with carved Greek and Latin warnings promising instant death to any foreigner who stepped across. In Ephesians 2:11–22, Paul picks up that dreaded barrier inside a single NT hapax noun—mesotoichon—and watches Christ shatter it in His own crucified flesh, fusing two historically alienated peoples into one living Holy of Holies.",
    wordUnpacking: [
      {
        heading: "Mesotoichon: The Only Occurrence of the Shattered Dividing Wall",
        originalScript: "τὸ μεσότοιχον τοῦ φραγμοῦ",
        dir: "ltr",
        translit: "to mesotoichon tou phragmou",
        strongs: "G3320",
        lens: "grammar",
        body: "Appearing nowhere else in the entire New Testament, mesotoichon (G3320, 'middle dividing wall') pairs with phragmos ('fence/barrier') to denote the boundary enforcing 'the hostility' (tēn echthran). Whether Paul visualizes the physical temple soreg balustrade (which Gentiles at Ephesus knew firsthand from Paul's own arrest rumor in Acts 21:27–29!), the Torah's boundary statutes ('commandments expressed in decrees,' v. 15), or the cosmic wall separating estranged humanity from God, the participle lysas ('having broken down / loosed,' G3089) leaves the barrier lying in dust. Crucially, the instrument of demolition is not gentle diplomacy—it is 'in His flesh' (en tē sarki autou), Christ absorbing the curse of hostility directly on the cross.",
      },
      {
        heading: "Ktisē: New-Creation Humanity, Not a Polite Patch-Job",
        originalScript: "κτίσῃ ... ἕνα καινὸν ἄνθρωπον",
        dir: "ltr",
        translit: "ktisē ... hena kainon anthrōpon",
        strongs: "G2936",
        lens: "canonical-echo",
        body: "God never asked Gentiles simply to erase their backgrounds and pretend to be Jews, nor did He downgrade Israel's covenant story. Instead, Paul reaches back to the creation verb ktizō ('create,' G2936) in v. 15: Christ died 'that He might create (ktisē) in Himself one new humanity (hena kainon anthrōpon) out of the two.' Notice the adjective is kainos ('new in kind/quality,' echoing Isaiah's new creation), not neos ('merely young'). Reconciliation in Christ does not average two rivals into a lukewarm compromise; it births a brand-new covenant family where both 'those far away' (Gentiles) and 'those near' (Jews) hear Isaiah 57:19's single sermon of peace.",
      },
      {
        heading: "Akrogōniaios: Cornerstone or Crowning Capstone?",
        originalScript: "ἀκρογωνιαίου",
        dir: "ltr",
        translit: "akrogōniaiou",
        strongs: "G204",
        lens: "structure",
        body: "Building on the apostles and prophets as foundation (themelion, v. 20), Paul names Christ Jesus Himself the akrogōniaios (G204)—a rare compound echoing Isaiah 28:16 LXX. Scholars carefully note two viable ancient masonry senses: either the primary foundation cornerstone laid at the building's base corner to keep two intersecting walls perfectly square, or the crowning capstone/keystone locking an archway tight at its apex (cf. Ps 118:22). Notice the architectural point stays decisive under either model: two once-separate walls—Jew and Gentile—stay plumb, joined, and structurally upright exclusively because both rest against Christ.",
      },
      {
        heading: "Naos vs. Hieron: Moving Gentiles Into the Holy of Holies",
        originalScript: "ναὸν ἅγιον",
        dir: "ltr",
        translit: "naon hagion",
        strongs: "G3485",
        lens: "grammar",
        body: "Greek carefully separates hieron (the sprawling temple complex including outer courtyards) from naos (G3485, the inner sanctuary housing the Holy Place and Holy of Holies). Where ancient signs stopped foreigners outside the hieron precinct, Paul declares the multi-ethnic church is being fitted together into a holy naos (v. 21) and a permanent 'dwelling place (katoikētērion) for God in the Spirit' (v. 22). Present passive verbs synarmologoumenē ('being joined together') and synoikodomeisthe ('being built together') show this temple is not frozen marble—it is still rising stone by stone wherever reconciled believers gather.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 57:18–19",
        bookCode: "ISA",
        chapter: 57,
        startVerse: 18,
        endVerse: 19,
        role: "Peace Proclamation",
        insight:
          "Paul explicitly quotes 'peace to those far off and to those near' in Eph 2:17—turning Isaiah's return-from-exile promise into Christ's gospel for both Gentiles and Jews.",
      },
      {
        ref: "Isaiah 28:16",
        bookCode: "ISA",
        chapter: 28,
        startVerse: 16,
        endVerse: 16,
        role: "Cornerstone Oracle",
        insight:
          "Source of LXX akrogōniaios ('precious cornerstone'): Yahweh Himself lays a tested stone in Zion so those who rely on it will never crumble in panic.",
      },
      {
        ref: "Psalm 118:22–23",
        bookCode: "PSA",
        chapter: 118,
        startVerse: 22,
        endVerse: 23,
        role: "Capstone Echo",
        insight:
          "Celebrates the rejected stone becoming 'head of the corner' (roʾš pinnâ), reminding readers that the despised cross became the architectural anchor of God's new house.",
      },
      {
        ref: "Acts 21:27–29",
        bookCode: "ACT",
        chapter: 21,
        startVerse: 27,
        endVerse: 29,
        role: "Historical Trigger",
        insight:
          "The riot that landed Paul in Roman chains literally started when Asian Jews accused him of bringing Trophimus—an Ephesian Gentile!—past the temple's dividing wall.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Discovered Limestone Warning That Cost Paul His Freedom",
      body: "In 1871 archaeologist Charles Clermont-Ganneau unearthed an intact Greek inscription from Herod's Jerusalem Temple (now in Istanbul, with a second fragment found in 1935). Carved in stark capital letters and originally highlighted in red paint, it read: 'No foreigner is to enter within the balustrade and enclosure around the temple area; whoever is caught will have himself to blame for his ensuing death.' Amazingly, Acts 21:29 reveals that the very rumor landing Paul in the Roman custody from which he wrote Ephesians involved Trophimus—a Gentile from Ephesus! When Paul announces Christ smashed the mesotoichon, Ephesian believers remembered their own neighbor whose alleged step across that wall sparked a riot.",
    },
    faithSignificance: {
      headline: "Ethnic, Social, and Cultural Hostility Rebuilds a Wall Christ Bled to Break",
      gospelConnection:
        "Peace (eirēnē, G1515) in Ephesians 2:14 is not a treaty signed between estranged groups; 'He Himself is our peace.' Reconciling humanity to God (vertical, v. 16) and reconciling former enemies to each other (horizontal, v. 14) happen through the exact same cross—making multi-ethnic unity an essential mark of the gospel itself, not an optional program.",
      whyItMatters:
        "Whenever Christians retreat into tribal suspicion, cultural elitism, or generational disdain, we quietly haul stones back onto the rubble of the soreg. Paul reminds us that every believer—regardless of pedigree or history—shares equal footing inside the inner sanctuary (naos) and identical access to the Father through one Spirit (v. 18).",
      livingApplication:
        "Examine your table, small group, and social circles for invisible dividing walls. Take one concrete step this week to honor, listen to, or invite someone from a very different cultural or life background—visually testifying that Christ's cross still holds the corner true.",
    },
    godCharacterRecap: {
      headline: "No More Outer Courtyards—Christ Built Former Outsiders Into the Inner Sanctuary.",
      attributes: ["Wall-Demolisher", "Peace Himself", "True Cornerstone", "Sanctuary-Builder"],
      summary:
        "Through His crucified flesh, Jesus shattered the soreg of hostility, birthed one new humanity out of two, and gathered former strangers directly into God's Spirit-filled naos.",
    },
    quiz: [
      {
        prompt:
          "Why is Paul's choice of the Greek noun naos (G3485) instead of hieron in Ephesians 2:21 so startling to first-century readers?",
        options: [
          "Because hieron meant the inner shrine while naos meant the outer court",
          "Because naos functioned purely as a civic term avoiding temple imagery",
          "Because Paul reserved naos solely for the eschatological heavenly shrine inhabited by angels rather than earthly churches",
          "Because hieron included outer Gentile-stopping courts, while naos named the inner sanctuary formed by both peoples",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Acts 21:27–29",
        explanation:
          "Using naos (G3485) declares that former outsiders no longer stand behind a warning fence; they are built directly into God's innermost indwelling sanctuary (Holy of Holies).",
      },
      {
        prompt:
          "What historical connection links Paul's Roman imprisonment and his Ephesian readers directly to the mesotoichon (G3320) of Ephesians 2:14?",
        options: [
          "Paul's arrest began with an accusation he led Trophimus of Ephesus past Herod's stone temple barrier",
          "Ephesian benefactors funded marble warning inscriptions modeled on the soreg near local synagogues",
          "Provincial magistrates ordered stone walls separating Jewish and Greek members in regional churches",
          "Paul wrote Ephesians from Jerusalem after inspecting the reconstructed balustrade wall in person",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Acts 21:27–29",
        explanation:
          "Trophimus the Ephesian (Acts 21:29) stood at the center of the very Jerusalem riot that triggered Paul's chains, making Eph 2:14's shattered mesotoichon (G3320) piercingly personal for the church in Ephesus.",
      },
      {
        prompt:
          "How does Isaiah 57:19 function inside Paul's argument in Ephesians 2:17?",
        options: [
          "It promises political security strictly within Judea following exile",
          "It names those far off and those near as dual recipients of one peace proclamation through Christ",
          "It outlines staged proselyte conversion before nations join Israel's table",
          "It anticipates renewed stone separation walls distinguishing priestly lineage during the coming messianic kingdom",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Isa 57:18–19",
        explanation:
          "Paul reads Isaiah 57:19's return-from-exile oracle canonically: Christ Himself arrives as the peace preached equally to covenant insiders ('those near') and once-distant nations ('those far off').",
      },
    ],
    reflectionPrompt:
      "What quiet assumption, resentment, or comfort boundary in your community resembles an un-demolished dividing wall—and how does v. 14 invite you to let Christ lay it flat?",
  },

  "sch-php-2-kenosis": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside one of the earliest surviving Christian hymns (Philippians 2:5–11) to trace its downward V-curve from divine form to slave's cross before soaring to Yahweh's own Name.",
    discoveryHook:
      "Barely twenty-five to thirty years after Roman soldiers hammered nails through Jesus of Nazareth, churches across the Mediterranean were already singing poetry that places Him on Yahweh's solitary throne from Isaiah 45:23. Notice the shock inside Paul's pastoral framing: he does not introduce this towering Christ-hymn to win a seminar debate on metaphysics—he quotes it to heal petty rivalry between friends in Philippi. Every clause of its descending V-curve answers one question: what does real divine greatness look like when it puts on skin?",
    wordUnpacking: [
      {
        heading: "Morphē vs. Schēma: Essential Nature Inside Servant Form",
        originalScript: "μορφῇ θεοῦ ... μορφὴν δούλου",
        dir: "ltr",
        translit: "morphē theou ... morphēn doulou",
        strongs: "G3444",
        lens: "grammar",
        body: "Pay close attention to Paul's symmetry between v. 6 and v. 7: Christ existed (hyparchōn, continuous present participle denoting pre-existent reality) 'in the form (morphē, G3444) of God,' yet took 'the form (morphē) of a servant/slave (doulos, G1401).' Classical and Koine Greek generally distinguish morphē (the authentic outward expression inseparable from essential nature) from schēma (G4976, v. 8: changeable outward silhouette or recognizable human fashion). Using the exact same noun morphē twice guards full Incarnation orthodoxy: Jesus was not merely disguised as God before Bethlehem, nor merely pretending to be human afterward—He truly bore the essence of God and truly assumed the reality of a slave.",
      },
      {
        heading: "Harpagmon Hēgeomai: Solving the Most Famous Crux in Christology",
        originalScript: "οὐχ ἁρπαγμὸν ἡγήσατο",
        dir: "ltr",
        translit: "ouch harpagmon hēgēsato",
        strongs: "G725",
        lens: "grammar",
        body: "Harpagmos (G725) appears nowhere else in the entire New Testament, sparking centuries of translation wrestling. Earlier readers sometimes mistook it for res rapienda ('a prize to be snatched/stolen'), as if Christ didn't yet possess equality with God—which clashes with 'in the form of God.' Groundbreaking idiomatic research (notably Roy Hoover, echoed by N.T. Wright and Gordon Fee) examined every surviving Greek use of harpagmon hēgeomai alongside similar double-accusative idioms and confirmed it consistently means 'treat something already possessed as a selfish advantage to exploit.' Unlike Adam grasping upward at likeness to God (Gen 3:5), the Son already held divine equality—and refused to weaponize it for comfort or status.",
      },
      {
        heading: "Ekenōsen: Self-Emptying by Addition, Not Subtraction",
        originalScript: "ἑαυτὸν ἐκένωσεν",
        dir: "ltr",
        translit: "heauton ekenōsen",
        strongs: "G2758",
        lens: "structure",
        body: "The vivid metaphor 'emptied Himself' (ekenōsen, G2758, from which 'kenosis' theology derives) never says what Jesus emptied Himself of—leaving later speculative theories free to imagine He subtracted divine attributes like omniscience. Look instead at the tight Greek grammar right after the verb: two modal aorist participles define how He poured Himself out—'by taking (labōn) the form of a servant' and 'by being born (genomenos) in human likeness.' Remarkably, the Incarnation empties privilege not by subtracting deity, but by adding humble human frailty all the way down to 'death on a cross' (v. 8)—the absolute nadir of Roman civic shame.",
      },
      {
        heading: "Hyperypsōsen & Kyrios: Isaiah 45:23 Placed Directly on Jesus",
        originalScript: "ὑπερύψωσεν ... κύριος",
        dir: "ltr",
        translit: "hyperypsōsen ... kyrios",
        strongs: "G5251",
        lens: "canonical-echo",
        body: "At the bottom of the V-curve, the Father answers with another NT hapax: hyperypsōsen ('super-exalted,' G5251), echoing the Servant's exaltation in Isaiah 52:13. Then comes the thunderclap: God grants Him 'the Name that is above every name,' so every knee bows and every tongue confesses Jesus Christ is 'Lord' (Kyrios, G2962). In the Greek Septuagint, Kyrios translates the sacred divine name YHWH—and vv. 10–11 lift Isaiah 45:23 verbatim, a verse where Yahweh thunderously swears He shares His glory with no other god. First-century monotheistic Jews applied that exclusive oath directly to the crucified Jesus.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 45:22–23",
        bookCode: "ISA",
        chapter: 45,
        startVerse: 22,
        endVerse: 23,
        role: "Exclusive Oath",
        insight:
          "Yahweh declares 'I am God, and there is no other... every knee will bow'—the uncompromising monotheistic pledge Paul applies straight to Jesus in Phil 2:10–11.",
      },
      {
        ref: "Isaiah 52:13–15",
        bookCode: "ISA",
        chapter: 52,
        startVerse: 13,
        endVerse: 15,
        role: "Servant Arc",
        insight:
          "The Suffering Servant who is marred beyond human recognition is lifted and 'exalted' (LXX hypsōthēsetai), tracing the exact descent-to-exaltation pattern of Phil 2.",
      },
      {
        ref: "Genesis 3:4–6",
        bookCode: "GEN",
        chapter: 3,
        startVerse: 4,
        endVerse: 6,
        role: "Adam Contrast",
        insight:
          "Humanity's first parents grasped selfishly at equality with God and plunged into death; the Last Adam already possessed it, stooped to death, and rescued humanity.",
      },
      {
        ref: "John 13:3–5",
        bookCode: "JHN",
        chapter: 13,
        startVerse: 3,
        endVerse: 5,
        role: "Living Parable",
        insight:
          "Jesus 'knowing the Father had put all things under His power' does not mount a throne—He wraps a towel around His waist and washes fishermen's feet.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Cursus Honorum Turned Completely Upside Down in a Roman Colony",
      body: "Philippi was a proud Roman military colony shaped by the cursus honorum—an obsessive civic ladder where citizens climbed upward from modest rank toward statues, laurel crowns, and public titles. Crucifixion, reserved for rebellious slaves and traitors, stood so far beneath Roman dignity that Cicero wrote the very word 'cross' should never touch a citizen's ears. Paul steps directly into that status-hungry city and flips the pyramid upside down: Christ climbs downward from the highest imaginable status straight into a slave's death—and the Father crowns that descent as the truest sovereignty in the universe.",
    },
    faithSignificance: {
      headline: "Divine Greatness Does Not Cling to Privilege—It Pours Itself Out in Love",
      gospelConnection:
        "Scholars debate whether v. 5 ('have this mindset, which was also in Christ Jesus') calls believers to imitate Jesus' example or to inhabit the sphere of union 'in Christ.' Notice the gospel holds both together seamlessly: only those united to the self-giving Lord receive the grace to mirror His downward posture.",
      whyItMatters:
        "Whenever we equate power with getting our way, protecting our reputation, or refusing unglamorous service, we subtly mimic Adam's grasp rather than Christ's apron. Philippians 2 redefines dignity forever: the Creator of galaxies measured glory by how low He could stoop to lift us home.",
      livingApplication:
        "Identify one small legitimate 'right' you instinctively guard—having the last word, getting visible credit, or avoiding tedious chores. Quietly lay it down this week as an act of worship to the Kyrios who emptied privilege for you.",
    },
    godCharacterRecap: {
      headline: "Already Equal With God, Jesus Stooped to a Slave's Cross—Forever Redefining Glory.",
      attributes: ["True God & Servant", "Self-Pouring", "Obedient Unto Death", "Exalted Lord"],
      summary:
        "Solving harpagmos and reading Isaiah 45:23 side-by-side reveals the breathtaking heart of early Christology: humility is not the opposite of God's glory—it is its unmistakable shape.",
    },
    quiz: [
      {
        prompt:
          "How do the two participial phrases in Philippians 2:7 guard against misunderstanding 'emptied Himself' (ekenōsen, G2758)?",
        options: [
          "They imply the Son divested divine omniscience temporarily while in Judea",
          "They portray Christ leaving heaven to assume an immaterial spirit form",
          "They define emptying as addition, taking a servant's form and being born in human likeness",
          "They indicate the Christ-hymn originated during later fourth-century doctrinal debates over Trinitarian ontology",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Phil 2:6–8",
        explanation:
          "The participles labōn ('taking') and genomenos ('being born') define how Christ emptied Himself (ekenōsen, G2758): veiling privilege by assuming real humanity, never deleting divine nature.",
      },
      {
        prompt:
          "What precise sense does modern lexical analysis confirm for the idiom harpagmon hēgeomai (G725) in Philippians 2:6?",
        options: [
          "Striving to snatch divine equality not previously possessed by nature",
          "Refusing to treat an equality already possessed as a selfish advantage to exploit",
          "Negotiating with angels to secure rightful rule over earthly Israel",
          "Withdrawing from civic honor in pursuit of detached Stoic calm",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Gen 3:4–6",
        explanation:
          "In contrast to Adam grabbing upward at what he lacked (Gen 3:4–6), harpagmon hēgeomai (G725) shows Christ possessed divine form and declined to leverage His status for self-preservation.",
      },
      {
        prompt:
          "Why does quoting Isaiah 45:23 in Philippians 2:10–11 carry monumental weight for early Christian views of Jesus' deity?",
        options: [
          "Because Isaiah 45:23 praised King Cyrus establishing Persian tolerance",
          "Because Isaiah 45:23 narrowed submission strictly to Roman governors",
          "Because Isaiah 45:23 directed liturgical knee-bowing primarily toward exalted angelic guardians of the covenant",
          "Because Isaiah 45:23 records Yahweh's exclusive oath that every knee bows to Him alone, applied to Jesus",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Isa 45:22–23",
        explanation:
          "Applying Yahweh's uncompromising monotheistic oath to Jesus as Kyrios (G2962, LXX for YHWH) barely three decades after Calvary displays the highest imaginable Christology embedded in early worship.",
      },
    ],
    reflectionPrompt:
      "When you read 'have this same mindset' beside the downward V-curve of Philippians 2, what status instinct in your heart does the Lord gently invite you to release today?",
  },

  "sch-col-1-prototokos": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read both stanzas of Colossians 1:15–20 together—creation and new creation—to watch Christ stand supreme as exact Image, royal Firstborn, cosmic Sustainer, and cross-blood Reconciler.",
    discoveryHook:
      "If Paul wanted to tell the church in Colossae that Jesus was the very first creature God ever manufactured, Greek handed him a crisp, unambiguous adjective: prōtoktistos ('first-created'). Instead, Paul reaches for prōtotokos—the royal throne title stamped onto King David in Psalm 89:27—and builds a soaring two-stanza hymn proving Christ stands outside and above creation. Every molecule owes its birth to Him (vv. 15–17), and every fractured realm owes its reconciliation to His blood (vv. 18–20).",
    wordUnpacking: [
      {
        heading: "Eikōn: Exact Visible Manifestation of the Invisible God",
        originalScript: "εἰκὼν τοῦ θεοῦ τοῦ ἀοράτου",
        dir: "ltr",
        translit: "eikōn tou theou tou aoratou",
        strongs: "G1504",
        lens: "canonical-echo",
        body: "Far stronger than a dim photocopy or decorative statue, eikōn (G1504) names the exact visible realization of what otherwise remains unseen. It gathers two sweeping Old Testament streams into one word: Genesis 1:27 (humanity crafted in God's royal image—now perfected in the Last Adam) and Jewish Wisdom reflection (where God's Wisdom radiates His flawless image, cf. Wis 7:26; Prov 8). Note the careful precision: calling Christ the eikōn of the invisible God does not turn Him into a lesser tier below deity; it announces that when you look straight at Jesus, you are beholding the unseen Father's very character translated into flesh.",
      },
      {
        heading: "Prōtotokos: Royal Supremacy Over Creation, Not First Creature",
        originalScript: "πρωτότοκος πάσης κτίσεως",
        dir: "ltr",
        translit: "prōtotokos pasēs ktiseōs",
        strongs: "G4416",
        lens: "grammar",
        body: "Centuries of controversy turn on reading prōtotokos (G4416) honestly inside both Old Testament usage and v. 16's immediate syntax. Notice first the Hebrew behind it: bǝḵôr (H1060). In Psalm 89:27 (88:28 LXX), God crowns David—literally the youngest of Jesse's eight sons!—as 'My firstborn (prōtotokos), the highest of the kings of the earth.' Clearly rank and heirship govern the metaphor, not biological birth order. Second, check the genitive phrase pasēs ktiseōs ('of/over all creation'): v. 16 immediately explodes any partitive reading ('first member inside creation') by declaring 'in Him ALL things (ta panta) were created... through Him and for Him.' If He creates all things—visible and invisible—He cannot occupy the created shelf.",
      },
      {
        heading: "Synestēken: The Cosmic Coherence Holding Every Atom Together",
        originalScript: "τὰ πάντα ἐν αὐτῷ συνέστηκεν",
        dir: "ltr",
        translit: "ta panta en autō synestēken",
        strongs: "G4921",
        lens: "grammar",
        body: "Three prepositions trace the arc of reality in v. 16—en autō (sphere/blueprint), di' autou (active agent), and eis auton (ultimate goal)—before v. 17 shifts into the stunning perfect active verb synestēken (G4921, 'stand held together, cohere'). Ancient Stoic philosophers imagined an impersonal rational breath (logos) binding the universe from flying apart. Paul replaces blind cosmic glue with a loving Person: Jesus does not wind up a clockwork planet and walk away. Every orbit, synapse, and breath persists continuously right now inside the Son's steady grasp.",
      },
      {
        heading: "Eirēnopoiēsas: Cosmic Peace Forged Through Cross-Blood",
        originalScript: "εἰρηνοποιήσας διὰ τοῦ αἵματος",
        dir: "ltr",
        translit: "eirēnopoiēsas dia tou haimatos",
        strongs: "G1517",
        lens: "structure",
        body: "Stanza 2 (vv. 18b–20) mirrors Stanza 1 beat for beat: the Firstborn over creation is now Firstborn from the dead, so He holds undisputed first place (prōteuōn, NT hapax) in both worlds. The hymn's climax unveils a startling NT hapax participle: eirēnopoiēsas ('having made peace,' G1517). Where Roman imperial propaganda boasted of 'pacifying' rebels through crucified corpses, Paul reveals the crucified Christ absorbs hostility Himself, making peace 'through the blood of His cross'—reconciling both earthly and heavenly realms (note scholarly nuance: 'all things' expresses cosmic scope under His lordship rather than automatic salvation detached from faith, as v. 23 clarifies).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 89:26–27",
        bookCode: "PSA",
        chapter: 89,
        startVerse: 26,
        endVerse: 27,
        role: "Royal Definition",
        insight:
          "God appoints David—the youngest brother—as 'firstborn' (LXX prōtotokos), proving decisively that the title signifies supreme royal status and inheritance.",
      },
      {
        ref: "Proverbs 8:22–25",
        bookCode: "PRO",
        chapter: 8,
        startVerse: 22,
        endVerse: 25,
        role: "Wisdom Backdrop",
        insight:
          "Personified Wisdom stands beside God before mountains were formed; Paul gathers every poetic attribute of Wisdom and vests them personally in the risen Son.",
      },
      {
        ref: "John 1:1–3",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Creation Echo",
        insight:
          "Draws the identical airtight boundary line: 'apart from Him nothing was made that has been made'—placing the Word squarely on the Creator side of reality.",
      },
      {
        ref: "Hebrews 1:2–3",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 2,
        endVerse: 3,
        role: "Twin Hymn",
        insight:
          "Pairs Christ as agent of creation, heir of all things, exact imprint (charaktēr), and dynamic sustainer—echoing Col 1:15–17 in remarkable harmony.",
      },
    ],
    ancientWorldDepth: {
      headline: "Answering Rival 'Thrones, Dominions, Rulers, and Authorities'",
      body: "Colossae sat along the Lycus Valley trade route in Phrygia, awash in folk magic, astrological dread, and mystical syncretism. Many anxious residents feared capricious elemental spirits (stoicheia) dictating fate from the stars—and local teachers offered secret angelic visions, ascetic rules, and purity steps to climb toward divine 'fullness' (plērōma). Notice how deliberately Paul names 'thrones, powers, rulers, or authorities' in v. 16: the very celestial beings terrifying Colossae were crafted by Jesus, subsist inside Jesus, and must bow before the peace sealed by Jesus' blood.",
    },
    faithSignificance: {
      headline: "The Same Hands Holding Galaxies Together Bled to Reconcile You",
      gospelConnection:
        "Too often modern Christians shrink Jesus into a gentle personal life-coach while forgetting His cosmic throne—or emphasize cosmic majesty while doubting His tenderness. Colossians 1:15–20 fuses both seamlessly: all divine fullness (plērōma) dwells gladly inside the One whose literal blood on splintered wood brings peace to warring hearts.",
      whyItMatters:
        "If Christ sustains every galaxy, no spiritual anxiety, cultural upheaval, or personal crisis falls outside His governance. And because He stands supreme in both original creation and resurrection new creation, we never need secondary spiritual hacks or superstitious fear-appeasing rituals.",
      livingApplication:
        "Pause for sixty seconds today and look at something ordinary—your pulse, a cup of coffee, sunlight through a window. Thank Christ specifically for holding it together (synestēken) right now, and surrender one corner of your life where peace feels out of reach to the blood of His cross.",
    },
    godCharacterRecap: {
      headline: "Supreme Creator and Cross-Blood Reconciler—No Space Left Outside Christ.",
      attributes: ["Exact Image", "Royal Firstborn", "Cosmic Sustainer", "Peace-Maker"],
      summary:
        "Read through Psalm 89:27 and Colossians 1:16, prōtotokos safeguards Jesus' uncreated rank as Heir and Creator while His cross pulls broken heaven and earth back into peace.",
    },
    quiz: [
      {
        prompt:
          "How do Psalm 89:27 and Colossians 1:16 work together to guard the meaning of prōtotokos (G4416) in verse 15?",
        options: [
          "They portray Jesus as the premier created angel commissioned to fashion material reality on God's behalf",
          "Psalm 89 names David firstborn as royal rank, and verse 16 affirms Christ created all things above creation",
          "They narrow firstborn solely to post-resurrection vindication with no bearing on Jesus' pre-existent status",
          "They indicate early papyrus witnesses originally substituted the unambiguous adjective prōtoktistos in verse 15",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Ps 89:27; Col 1:16",
        explanation:
          "Hebrew bǝḵôr / Greek prōtotokos (G4416) denotes preeminent royal heirship (even for youngest son David in Ps 89:27), and v. 16 explicitly names Christ Creator of all things—ruling out any 'first creature' reading.",
      },
      {
        prompt:
          "What does the perfect active verb synestēken (G4921) in Colossians 1:17 affirm about Christ's ongoing relation to the cosmos?",
        options: [
          "In Him all things continuously cohere and remain held together moment by moment",
          "He initiated cosmic order before leaving stability to natural law",
          "He sustains visible matter while angels govern invisible realms",
          "He awaits eschatological renewal before ruling physical laws",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Heb 1:3",
        explanation:
          "Christ is not merely the cosmos's starter motor; the perfect active verb synestēken (G4921) portrays ongoing active coherence inside Him.",
      },
      {
        prompt:
          "Why does Paul deliberately list 'thrones, powers, rulers, or authorities' in Colossians 1:16 before culminating in v. 20's peace?",
        options: [
          "To urge Colossian believers to honor regional spirits alongside Christ",
          "To echo Roman Senate ranks as diplomatic tribute to local magistrates",
          "To suggest invisible celestial hierarchies emerged independently outside the Son's original creative plan",
          "To assure anxious believers that every feared cosmic power is created by and pacified under Christ",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Col 2:10, 15",
        explanation:
          "Naming the Lycus Valley's most feared spiritual ranks strips them of terror: every throne owes its existence and submission to Jesus Christ.",
      },
    ],
    reflectionPrompt:
      "What subtle rival—anxiety, ambition, superstition, or fear of unseen forces—loses its grip when you remember all things exist in, through, for, and held together by Christ?",
  },

  "sch-w6-col-2-cheirographon": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Colossians 2:8–15 across its full sweep from deity dwelling bodily in Christ to the wiped-clean IOU nailed onto the cross and the public triumph parade over hostile powers.",
    discoveryHook:
      "Roman soldiers nailed a wooden notice (titulus) above every crucified prisoner listing the crimes justifying execution. In Colossians 2:14–15, Paul glances straight up at Calvary's beam and pulls off one of the boldest courtroom reversals in literature. The handwritten bill hanging above Jesus is not merely a charge of treason against Rome—it is humanity's own signed debt-certificate (cheirographon), wiped completely blank and hammered permanently into wood, while the very cross meant to humiliate Christ becomes His victory chariot marching defeated rulers down main street.",
    wordUnpacking: [
      {
        heading: "Theotēs & Sōmatikōs: All Deity Dwelling in a Real Human Body",
        originalScript: "πᾶν τὸ πλήρωμα τῆς θεότητος σωματικῶς",
        dir: "ltr",
        translit: "pan to plērōma tēs theotētos sōmatikōs",
        strongs: "G4985",
        lens: "grammar",
        body: "Colossians 2:9 fires two rare NT hapaxes back to back. First, Paul chooses theotēs ('Deity / very essence of God,' G2320) rather than Romans 1:20's theiotēs ('divine qualities/nature'). Second, he crowns the sentence with sōmatikōs ('bodily,' G4985) and the present tense verb katoikei ('dwells permanently right now'). Not a temporary costume discarded at the ascension—all the fullness of God Himself continues residing inside the risen, embodied Jesus today. That directly obliterates Colossae's 'empty deception' (v. 8): believers stand already 'made full / complete' (peplērōmenoi, v. 10) in Him.",
      },
      {
        heading: "Cheirographon: The Signed Handwritten Debt Certificate",
        originalScript: "τὸ χειρόγραφον τοῖς δόγμασιν",
        dir: "ltr",
        translit: "to cheirographon tois dogmasin",
        strongs: "G5498",
        lens: "grammar",
        body: "Literally 'handwriting,' cheirographon (G5498, NT hapax) was the everyday Greek legal word across Egyptian papyri for a debtor's personally signed IOU bond acknowledging an unpaid obligation. Notice the dative phrase tois dogmasin ('with its legal decrees/demands'). Scholars discuss whether this spotlights the Mosaic code's condemning ordinances standing against violators or a broader universal ledger of moral obligations owed to God—and in fact both converge cleanly: every binding decree we pledged to keep yet violated stands written down as an accusing debt 'hostile to us' (hypenantion hēmin).",
      },
      {
        heading: "Exaleipsas & Prosēlōsas: Wiped Blank, Then Hammered Into Wood",
        originalScript: "ἐξαλείψας ... προσηλώσας",
        dir: "ltr",
        translit: "exaleipsas ... prosēlōsas",
        strongs: "G4338",
        lens: "structure",
        body: "Watch Paul's twin canceling verbs in v. 14. First, exaleipsas (G1813) describes sponging lampblack carbon ink completely off papyrus (since ancient ink lacked acid, a damp sponge left the sheet blank as new—cf. Isaiah 43:25) or obliterating a debt ledger. Second, prosēlōsas (G4338, NT hapax) pictures taking the cleared certificate—with no ink left to prosecute—and hammering it squarely to the cross (stauros). Double security closes every loophole: not merely deferred, not merely negotiated down, but erased clean and publicly affixed to Calvary's timber.",
      },
      {
        heading: "Thriambeusas: The Cross Reimagined as a Roman Triumph Parade",
        originalScript: "ἀπεκδυσάμενος ... θριαμβεύσας",
        dir: "ltr",
        translit: "apekdysamenos ... thriambeusas",
        strongs: "G2358",
        lens: "canonical-echo",
        body: "In verse 15 Paul shifts from the courtroom to Rome's Via Sacra. First, apekdysamenos ('having stripped/disarmed') notes the military stripping of defeated spiritual 'rulers and authorities' (a small group of early church fathers wondered if Christ 'stripped off' His mortal flesh, though context and middle-voice usage overwhelmingly support disarming hostile powers). Second, edeigmatisen ('made a public spectacle') and thriambeusas (G2358, 'leading them in triumphal procession') invert Roman victory parades. Generals returned home parading captured enemy kings stripped behind a golden chariot. At Golgotha, Rome thought it executed a rebel; heaven staged a cosmic triumph stripping accusation of its weapons.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 43:25",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 25,
        endVerse: 25,
        role: "Erased Ledger",
        insight:
          "The Septuagint uses the exact root exaleiphō ('blot out / wipe clean') for God erasing transgressions for His own sake—matching Col 2:14's canceled IOU.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "New Covenant",
        insight:
          "Promises the decisive day when God forgives wickedness and remembers sins no more—the relational reality underneath the wiped-clean cheirographon.",
      },
      {
        ref: "2 Corinthians 2:14",
        bookCode: "2CO",
        chapter: 2,
        startVerse: 14,
        endVerse: 14,
        role: "Shared Verb",
        insight:
          "The only other NT use of thriambeuō ('lead in triumph'), picturing God parading conquered servants as fragrances of Christ's victory.",
      },
      {
        ref: "Romans 8:33–34",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 33,
        endVerse: 34,
        role: "Silenced Accusers",
        insight:
          "Echoes the courtroom triumph: 'Who will bring any charge against those whom God has chosen?' Once the debt is nailed up, condemnation loses standing.",
      },
    ],
    ancientWorldDepth: {
      headline: "Carbon Ink, Canceled Papyri & The Roman Triumphus",
      body: "Thousands of Greek papyrus receipts dug from dry Egyptian trash heaps preserve real cheirographa—signed debt notes beginning 'I acknowledge that I owe...' When a loan was repaid, lenders drew a bold Greek X (chi) across the text or sponged the soot-and-gum-arabic ink clean, making the contract legally unenforceable. Likewise, every Mediterranean resident knew the fierce pageantry of a Roman triumphus: laurel-crowned victor, cheering crowds, captured armor, and humbled foreign princes forced to walk behind the chariot. Paul welds both everyday spectacles directly onto a wooden cross outside Jerusalem.",
    },
    faithSignificance: {
      headline: "Your Debt Was Never Rescheduled—It Was Erased and Hammered to Wood",
      gospelConnection:
        "Colossians 2:13–15 unites forgiveness and victory. At the cross Christ did not simply whisper pity over helpless sinners; He legally satisfied and wiped clean every decree condemning us (v. 14) while simultaneously disarming the accusing powers that hold consciences hostage through shame (v. 15).",
      whyItMatters:
        "Persistent guilt often works like a crooked collector waving an old copy of a bill already paid in full. And spiritual anxiety whispers you still need extra ascetic checklists, mystical formulas, or secret rituals to stay safe. Knowing all deity dwells bodily in Christ—and your IOU is blank—ends both traps.",
      livingApplication:
        "Whenever an old accusation surfaces today, refuse to argue with it endlessly in your head. Visually picture the handwritten note stamped blank (exaleipsas) and nailed straight onto Calvary's cross, then step forward as someone already made complete (peplērōmenoi) in Christ.",
    },
    godCharacterRecap: {
      headline: "All Fullness in Flesh, Every Debt Erased, Every Accuser Disarmed in Public.",
      attributes: ["Embodied Deity", "Debt-Eraser", "Cross-Victor", "Power-Disarmer"],
      summary:
        "At Golgotha the crucified King turned humanity's signed cheirographon blank and transformed Rome's instrument of shame into heaven's triumphal parade.",
    },
    quiz: [
      {
        prompt:
          "Which everyday legal document from first-century Greek papyri informs Paul's hapax noun cheirographon (G5498) in Colossians 2:14?",
        options: [
          "An imperial citizenship diploma issued to retired provincial veterans",
          "A maritime invoice enumerating grain shipments from Alexandria to Ostia",
          "A temple purification ledger verified exclusively by Sadducean priests officiating during pilgrimage feasts",
          "A debtor's personally signed handwritten IOU acknowledging an unpaid legal obligation",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Isa 43:25",
        explanation:
          "Egyptian papyri confirm cheirographon (G5498, NT hapax) was the standard term for a signed bond of debt—canceled here by wiping the ink clean (exaleipsas, G1813) and nailing it to the cross (prosēlōsas, G4338).",
      },
      {
        prompt:
          "How does Paul's pairing of theotēs and present-tense katoikei with sōmatikōs (G4985) in Colossians 2:9 counter the Colossian error?",
        options: [
          "It implies divine fullness rested upon Jesus temporarily during earthly ministry before receding at ascension",
          "It reinforces the Colossian philosophy that believers require angelic mediators to access complete fullness",
          "It declares full divine essence dwells permanently in Jesus' real human body, leaving believers complete",
          "It supports ascetic detachment by depicting physical embodiment as a hindrance gradually transcended by faith",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Col 2:8–10",
        explanation:
          "Present tense katoikei ('dwells') plus theotēs ('Deity') and sōmatikōs (G4985, 'bodily') affirms the risen Christ still embodies all divine fullness, eliminating any need for rival ladders.",
      },
      {
        prompt:
          "What radical inversion does Paul achieve with the verb thriambeuō (G2358) in Colossians 2:15?",
        options: [
          "He turns the cross of public shame into Christ's triumph parade stripping defeated cosmic powers",
          "He anticipates an imperial Roman legion marching east to protect Lycus Valley assemblies from harm",
          "He contrasts Caesar's victorious procession against the apparent civic defeat of the apostles",
          "He employs commercial auction imagery portraying rulers repurchasing forfeited authority in court",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "2 Cor 2:14; Rom 8:33–34",
        explanation:
          "Echoing the Roman triumphus down the Via Sacra, thriambeuō (G2358) proclaims that the cross publicly disarmed and paraded the hostile rulers behind Christ's victory.",
      },
    ],
    reflectionPrompt:
      "If guilt handed you an old overdue receipt this week, how does pointing straight at the blank, nailed cheirographon of Colossians 2:14 change the way you pray today?",
  },

  "sch-tit-2-sharp": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom onto four decisive verses (Titus 2:11–14) where a single Greek definite article locks 'great God' and 'Savior' onto Jesus Christ while Exodus 19 wraps the church as His treasured people.",
    discoveryHook:
      "Sometimes a whole galaxy of theology hinges on a single three-letter word. In Titus 2:13, Paul writes tou megalou theou kai sōtēros hēmōn Iēsou Christou—literally 'of the great God and Savior of us, Jesus Christ.' Notice what is missing right before 'Savior': there is no second definite article tou. Following a famous grammatical pattern catalogued by Granville Sharp in 1798 and echoed identically in 2 Peter 1:1, that single governing article ties both lofty titles squarely to one Person: our great God and Savior, Jesus Christ.",
    wordUnpacking: [
      {
        heading: "Granville Sharp's TSKS Rule: One Article, One Person",
        originalScript: "τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν",
        dir: "ltr",
        translit: "tou megalou theou kai sōtēros hēmōn",
        strongs: "G4990",
        lens: "grammar",
        body: "Granville Sharp's Rule (rigorously refined by modern grammarian Daniel Wallace across hundreds of NT occurrences) states that when a single definite article governs two singular, personal, non-proper nouns connected by kai ('and')—the TSKS construction—both nouns designate the exact same individual. Scholarly honesty notes the one serious counter-test: some interpreters ask whether theos ('God,' G2316) ever functioned like a proper name, which would exempt it from Sharp's rule. Yet multiple independent clues lock the single-referent reading tight: (1) Greek epistle style consistently uses epiphaneia ('appearing') for Jesus Christ rather than God the Father; (2) Paul's parallel uses in 1 Tim 6:14 and 2 Tim 4:1; and (3) Peter's twin phrase in 2 Peter 1:1 ('our God and Savior Jesus Christ'). Grammar and context join hands seamlessly.",
      },
      {
        heading: "Epephanē & Epiphaneia: Grace's First Dawn and Glorious Return",
        originalScript: "ἐπεφάνη ... ἐπιφάνειαν",
        dir: "ltr",
        translit: "epephanē ... epiphaneian",
        strongs: "G2015",
        lens: "structure",
        body: "Watch the luminous bookend framing vv. 11–13. Verse 11 opens with the aorist verb epephanē ('has appeared/dawned'): 'the grace of God has appeared, bringing salvation for all people'—a sweeping summary of Christ's Incarnation, cross, and resurrection. Verse 13 balances that first sunrise with the noun epiphaneia (G2015, 'glorious appearing'). In Hellenistic civic inscriptions, epiphaneia described either a deity breaking into mortal distress or an emperor's triumphant royal visit to a provincial city. Paul trains Cretan believers to live between two sunrises: instructed by grace's first appearing (v. 12) while leaning forward toward Christ's final appearing (v. 13).",
      },
      {
        heading: "Lytrōsētai: Ransomed Out of Lawlessness",
        originalScript: "λυτρώσηται",
        dir: "ltr",
        translit: "lytrōsētai",
        strongs: "G3084",
        lens: "canonical-echo",
        body: "Verse 14 shifts seamlessly to the purpose of Christ's self-giving: He 'gave Himself for us to redeem (lytrōsētai, G3084) us from all lawlessness.' In the Septuagint, lytroō repeatedly translates Hebrew pādâ and gāʾal—Yahweh's dramatic Exodus ransom buying Israel out of Egypt's slave house (cf. Exod 6:6; Ps 130:8). Notice how boldly Paul maps Yahweh's Old Testament redeeming action onto Jesus' death—the very pattern of Titus 2:13 where 'Savior' (sōtēr, G4990) alternates effortlessly between God the Father (1:3; 2:10; 3:4) and Jesus Christ (1:4; 2:13; 3:6).",
      },
      {
        heading: "Laon Periousion: Exodus 19's Treasured Possession",
        originalScript: "λαὸν περιούσιον",
        dir: "ltr",
        translit: "laon periousion",
        strongs: "G4041",
        lens: "canonical-echo",
        body: "Titus 2:14 culminates in one unforgettable NT hapax phrase: laon periousion ('a people for His own treasured possession,' G4041). That exact Greek wording comes straight off the Septuagint of Exodus 19:5 (and Deut 7:6; 14:2), rendering Israel's prized Hebrew covenant noun sǝgullāh (H5459)—a king's private royal jewel box kept near the throne. Notice too the purification phrase 'to purify (katharisē) for Himself,' echoing Ezekiel 37:23. On rugged, notoriously cynical Crete (1:12), former outsiders discover they are not discarded leftovers—they are Christ's sparkling royal treasure, 'eager to do what is good.'",
      },
    ],
    companionScriptures: [
      {
        ref: "2 Peter 1:1–2",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 1,
        endVerse: 2,
        role: "Twin TSKS Witness",
        insight:
          "Peter opens his letter with the exact same Granville Sharp grammar ('our God and Savior Jesus Christ'), proving apostolic consensus across distinct New Testament authors.",
      },
      {
        ref: "Exodus 19:5–6",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 5,
        endVerse: 6,
        role: "Treasured People",
        insight:
          "Hebrew sǝgullāh ('treasured possession') becomes LXX laos periousios—the exact phrase Titus 2:14 applies directly to those ransomed by Jesus Christ.",
      },
      {
        ref: "Ezekiel 37:23",
        bookCode: "EZK",
        chapter: 37,
        startVerse: 23,
        endVerse: 23,
        role: "Purified Covenant",
        insight:
          "Yahweh promises to save and purify His people from defilement so they become His own—language Paul seamlessly weaves into Christ's cross in Titus 2:14.",
      },
      {
        ref: "Isaiah 45:21",
        bookCode: "ISA",
        chapter: 45,
        startVerse: 21,
        endVerse: 21,
        role: "One Savior",
        insight:
          "'There is no God apart from Me, a righteous God and a Savior'—highlighting why calling Jesus both 'great God' and 'Savior' echoes Israel's highest monotheism.",
      },
    ],
    ancientWorldDepth: {
      headline: "Reclaiming Caesar's Headlines on the Island of Crete",
      body: "On Roman-era Crete—famous across the Aegean for maritime grit, boastful shrines, and Caesar-worship inscriptions—provincial coins and temple plaques routinely hailed the Emperor as Sōtēr ('Savior'), Megas Theos ('Great God'), and hailed his arrival as an Epiphaneia ('Glorious Appearing'). Even Zeus was locally claimed to be born in Crete's mountains. Inside four tight sentences, Paul quietly strips every inflated title off Olympus and Rome alike, placing 'great God and Savior' and 'glorious appearing' exclusively upon the crucified and returning Jesus Christ.",
    },
    faithSignificance: {
      headline: "Living Between Two Sunrises as Christ's Treasured Possession",
      gospelConnection:
        "Notice the order of grace and holiness in Titus 2:11–14. Moral transformation never precedes grace to earn rescue; grace appears first (v. 11) and acts like a gentle tutor (paideuousa, v. 12, 'training') shaping our desires until good deeds flow naturally from people who know they belong to our great God and Savior (v. 14).",
      whyItMatters:
        "Precision in tiny grammar details is never dry pedantry—it protects the very identity of the One we worship. And knowing we are purified as Christ's sǝgullāh ('treasured jewel') cures both moral cynicism ('my life on Crete doesn't matter') and harsh perfectionism ('God reluctantly tolerates me').",
      livingApplication:
        "Let grace—not guilt—be your tutor (paideuousa) today. Ask yourself honestly: 'If I truly treated myself as Christ's private royal treasure waiting for His glorious appearing, which one habit would naturally fade and which generous act would I gladly pursue?'",
    },
    godCharacterRecap: {
      headline: "One Missing Article Shines Straight Through: Jesus Is Our Great God & Savior.",
      attributes: ["Great God", "Savior", "Appearing Grace", "Treasure-Owner"],
      summary:
        "Both Granville Sharp's TSKS syntax and Exodus 19's sǝgullāh imagery converge in Titus 2:11–14, revealing Jesus Christ as the divine Redeemer claiming a purified, eager people.",
    },
    quiz: [
      {
        prompt:
          "How does Granville Sharp's TSKS construction work in Titus 2:13 ('tou megalou theou kai sōtēros hēmōn Iēsou Christou')?",
        options: [
          "One governing article unites two singular personal nouns linked by kai so both designate Jesus Christ",
          "Omitting the second article divides Father and Son into two distinct figures sharing complementary offices",
          "Placing the possessive pronoun after Savior restricts the entire clause strictly to God the Father",
          "Because the clause contains no finite verb, Greek syntax leaves the referent of Savior wholly ambiguous",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "2 Pet 1:1",
        explanation:
          "When one article governs two singular personal nouns linked by kai (confirmed by context, epiphaneia usage, and 2 Pet 1:1), Granville Sharp's TSKS rule ties both titles—'great God' and 'Savior'—to the same referent, Jesus Christ.",
      },
      {
        prompt:
          "Which second New Testament passage confirms Paul's exact Christological construction word-for-word?",
        options: [
          "Galatians 1:1, naming Paul sent through Jesus Christ and God the Father",
          "2 Peter 1:1, addressing the righteousness of our God and Savior Jesus Christ",
          "1 Corinthians 8:6, pairing one God the Father alongside one Lord Jesus Christ",
          "Hebrews 1:3, naming the Son exact imprint of God's substantial being",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "2 Pet 1:1–2",
        explanation:
          "Both Paul (Titus 2:13) and Peter (2 Pet 1:1) apply the exact same TSKS syntax ('our God and Savior Jesus Christ') to Jesus Christ, revealing united apostolic confession.",
      },
      {
        prompt:
          "Which Old Testament covenant image lies behind the NT hapax laon periousion (G4041) in Titus 2:14?",
        options: [
          "The remnant scattered from Shinar prior to Abraham's calling in Genesis 11",
          "The priestly line at Shiloh before David moved the Ark to Jerusalem",
          "Israel as Yahweh's treasured royal possession in Exodus 19:5 Septuagint",
          "Post-exilic rebuilders gathered around Haggai and Zechariah",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Exod 19:5–6",
        explanation:
          "Titus 2:14 lifts LXX Exodus 19:5 (laos periousios, G4041, rendering Hebrew sǝgullāh, H5459) directly, draping Israel's precious royal-treasure identity over Christ's redeemed church on Crete.",
      },
    ],
    reflectionPrompt:
      "What shifts in your daily faithfulness when you treat grace—not dread—as the mentor teaching you while you watch for our great God and Savior's appearing?",
  },

  "sch-2tim-3-theopneustos": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside Paul's final surviving charge to Timothy (2 Timothy 3:14–17), unpacking the hapax theopneustos, its verbless Greek clause, and the provisioned-ship imagery equipping every believer.",
    discoveryHook:
      "Drafted from cold Roman imprisonment with martyrdom already on the horizon (4:6–8), 2 Timothy is Paul's last will and testament to the next generation of leaders. As deceit grows loud outside the church, Paul does not tell Timothy to invent cleverer speeches—he points back to the 'sacred writings' (hiera grammata) Timothy knew from his mother's lap (v. 15) and anchors their authority in a single coined Greek compound occurring nowhere else in the Bible: theopneustos—literally 'God-breathed.'",
    wordUnpacking: [
      {
        heading: "Theopneustos & the Verbless Clause: Out-Breathed From God",
        originalScript: "πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος",
        dir: "ltr",
        translit: "pasa graphē theopneustos kai ōphelimos",
        strongs: "G2315",
        lens: "grammar",
        body: "English 'inspired' can sound dangerously passive—as though human poets wrote first and God later breathed admiringly over their drafts, or like calling Shakespeare 'inspired.' The Greek compound theopneustos (G2315, NT hapax), fusing theos ('God') and pneō ('breathe/blow out'), points in the opposite direction: Scripture is spired—breathed OUT by God Himself (cf. Ps 33:6). Note honestly the verbless syntax: Greek omits 'is' between graphē, theopneustos, and ōphelimos ('useful'). Most translations read predicatively ('Every/All Scripture is God-breathed and useful'), while an older minority read attributively ('Every God-breathed Scripture is also useful'). Notice both affirm divine origin as a settled premise—and note too that while v. 15 focuses immediately on Timothy's Old Testament scrolls, the New Testament applies the same graphē authority to apostolic writings (cf. 1 Tim 5:18; 2 Pet 3:15–16).",
      },
      {
        heading: "Epanorthōsis: Restorative Setting-Upright, Not Harsh Shaming",
        originalScript: "ἐπανόρθωσιν",
        dir: "ltr",
        translit: "epanorthōsin",
        strongs: "G1882",
        lens: "structure",
        body: "Notice the balanced four-part sequence of Scripture's usefulness in v. 16: two truth-oriented tasks—teaching (didaskalia) and rebuking/convicting (elegmos)—paired with two life-oriented tasks—correcting (epanorthōsis, G1882) and training in righteousness (paideia). Occurring nowhere else in the New Testament, epanorthōsis fuses epi ('upon'), ana ('again'), and orthoō ('make straight/upright'). Classical Greek used it for setting a fallen statue back on its pedestal, restoring a collapsed city wall, or straightening a broken bone so it can bear weight again. Scripture never diagnoses our crooked steps merely to crush us; its correction aims straight at restoration.",
      },
      {
        heading: "Artios: Complete, Well-Fitted, Without Missing Joints",
        originalScript: "ἄρτιος",
        dir: "ltr",
        translit: "artios",
        strongs: "G739",
        lens: "grammar",
        body: "Verse 17 crowns Paul's argument with a purpose clause (hina): 'so that the man of God may be complete (artios, G739).' Another NT hapax, artios carries the artisanal sense of being properly proportioned, balanced, and suited to the task at hand—like a wooden joint cut cleanly so every beam sits flush, or a tool crafted with zero missing pieces. Notice 'man of God' (anthrōpos tou theou) deliberately echoes Israel's Old Testament phrase for Moses, Samuel, and Elijah—now handed to every faithful servant entrusted with God's Word.",
      },
      {
        heading: "Exērtismenos: Fully Outfitted Like a Provisioned Ship",
        originalScript: "ἐξηρτισμένος",
        dir: "ltr",
        translit: "exērtismenos",
        strongs: "G1822",
        lens: "canonical-echo",
        body: "Immediately beside artios sits the perfect passive participle exērtismenos ('thoroughly equipped,' G1822, from exartizō—used only here and Acts 21:5!). In Mediterranean harbor records, exartizō describes outfitting a merchant ship completely with rigging, anchors, sails, water casks, and rations before leaving port, or stocking a wagon for a long overland journey. Notice the quiet promise inside that perfect passive: God does not push timid travelers into rough seas half-supplied and scold them when waves rise. His breathed-out Word furnishes every sail and compass needed 'for every good work.'",
      },
    ],
    companionScriptures: [
      {
        ref: "2 Peter 1:20–21",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 20,
        endVerse: 21,
        role: "Twin Doctrine",
        insight:
          "Completes the picture of theopneustos: human authors were never passive robots, yet they spoke as they were 'carried along' (pheromenoi, wind-in-sails image) by the Holy Spirit.",
      },
      {
        ref: "Psalm 19:7–9",
        bookCode: "PSA",
        chapter: 19,
        startVerse: 7,
        endVerse: 9,
        role: "OT Praise",
        insight:
          "Celebrates God's instruction as reviving the soul, making wise the simple, and lighting the eyes—the Old Testament ancestor of 2 Tim 3:16's fourfold fruit.",
      },
      {
        ref: "John 17:17",
        bookCode: "JHN",
        chapter: 17,
        startVerse: 17,
        endVerse: 17,
        role: "Sanctifying Truth",
        insight:
          "Jesus prays 'Sanctify them in the truth; Your word is truth'—linking Scripture's divine origin directly to shaping holy lives for mission.",
      },
      {
        ref: "Isaiah 55:10–11",
        bookCode: "ISA",
        chapter: 55,
        startVerse: 10,
        endVerse: 11,
        role: "Effective Breath",
        insight:
          "Just as rain and snow water earth until seed sprouts, the word going forth from God's mouth never returns empty—guaranteeing Scripture's equipping power.",
      },
    ],
    ancientWorldDepth: {
      headline: "Scrolls in a Cold Dungeon & Harbors of the Aegean",
      body: "Only a few lines after 3:16, Paul begs Timothy to rush to Rome with his winter cloak and 'especially the parchments' (tas membranas, 4:13)—remarkably showing an aging apostle facing execution still hungry to read God's breathed-out Word. In Greco-Roman antiquity, scribes copied texts laboriously on papyrus or animal-skin codices inside communities that memorized large blocks orally (recall Lois and Eunice teaching Timothy from infancy, brephous, v. 15). Calling those very texts theopneustos did not claim mechanical dictation; it asserted a divine-human concurrence echoing Genesis 2:7's life-giving breath—real human voices carrying God's own authoritative speech.",
    },
    faithSignificance: {
      headline: "Scripture Is Not a Museum Relic—It Is God's Own Breath Stocking Your Voyage",
      gospelConnection:
        "Notice verse 15 keeps Scripture's ultimate goal crystal clear: these sacred writings 'are able to make you wise for salvation through faith in Christ Jesus.' Every verse—from Genesis genealogy to prison epistle—breathes out God's voice to lead ordinary readers straight to Jesus and fit them for His service.",
      whyItMatters:
        "Modern noise tempts Christians in two opposite directions: treating the Bible as an outdated human scrapbook needing constant updating, or wielding it like a harsh club to shame struggling saints. 2 Timothy 3:16–17 corrects both—affirming unshakable divine origin (theopneustos) aimed tenderly at restoration (epanorthōsis) and good-work readiness (exērtismenos).",
      livingApplication:
        "Read one short chapter today not merely to gather facts, but expecting God's breath to interact with your life. Ask one honest question as you close the page: 'What is God teaching me, gently setting upright (epanorthōsis), or packing onto my ship for tomorrow?'",
    },
    godCharacterRecap: {
      headline: "The Living God Breathes His Own Wisdom Into Pages That Outfit Us Completely.",
      attributes: ["Speaking Creator", "Authoritative", "Restorative", "Thoroughly Equipping"],
      summary:
        "Paired with 2 Peter 1:21, the hapax theopneustos anchors Scripture's origin in God's own breath while epanorthōsis, artios, and exērtismenos prove its goal is fully stocked, joyful service.",
    },
    quiz: [
      {
        prompt:
          "Why does translating theopneustos (G2315) as 'God-breathed' capture 2 Timothy 3:16 more accurately than modern notions of 'inspired'?",
        options: [
          "Because it conveys human writers channeling elevated aesthetic intuition before divine endorsement arrived",
          "Because it suggests mechanical dictation overriding the authors' individual vocabulary, history, and personality",
          "Because the compound literally means breathed out by God, spotlighting divine origin over human genius",
          "Because classical Greek poetry regularly applied the same compound to ecstatic oracles spoken at Delphi",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "2 Pet 1:20–21; Isa 55:11",
        explanation:
          "Theos + pneō in theopneustos (G2315, NT hapax) stresses God actively breathing out His Word through human authors—divine origin joined to restorative authority (cf. 2 Pet 1:20–21).",
      },
      {
        prompt:
          "How should an honest reader evaluate the verbless Greek clause pasa graphē theopneustos kai ōphelimos in 2 Timothy 3:16?",
        options: [
          "By concluding the omitted copula renders divine origin indeterminate without supplementary patristic testimony",
          "By applying graphē loosely to edifying philosophical treatises circulating widely across Ephesian schools",
          "By restricting enduring usefulness primarily to liturgical Psalms while treating narrative histories as optional",
          "By noting both predicative and attributive syntax readings explicitly presuppose divine out-breathing of Scripture",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "2 Tim 3:15",
        explanation:
          "Predicative syntax ('All Scripture is God-breathed and useful') best fits the immediate context of v. 15's 'sacred writings,' yet even the alternative attributive option ('Every God-breathed Scripture is also useful') explicitly affirms Scripture is God-breathed.",
      },
      {
        prompt:
          "Which twin restorative and equipping pictures emerge from epanorthōsis (G1882) and exērtismenos (G1822) in 2 Timothy 3:16–17?",
        options: [
          "Enforcing strict judicial exclusion to preserve doctrinal purity within contested diaspora leadership circles",
          "Setting something fallen upright again, and fully outfitting a vessel for every good work",
          "Supplanting ancestral Old Testament scrolls with fresh liturgical manuals adapted to Roman urban churches",
          "Archiving historical genealogical details chiefly to defend apostolic pedigree during synagogue disputations",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Ps 19:7–9; Jn 17:17",
        explanation:
          "Scripture corrects to restore (epanorthōsis, G1882, setting upright) and equips like a fully provisioned ship (exērtismenos, G1822)—guiding believers from salvation wisdom into practical love.",
      },
    ],
    reflectionPrompt:
      "What voice besides God's theopneustos Word has been outfitting your decisions lately—and how can you invite Scripture's restoring epanorthōsis back to center stage this week?",
  },

  "sch-heb-1-exegesis": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We unpack the soaring single-sentence prologue of Hebrews (1:1–4), where two NT hapaxes, a famous Vaticanus margin feud, and a seated Priest unveil the Son's unmatched glory.",
    discoveryHook:
      "Read Hebrews 1:1–4 aloud in Greek and feel the rhetorical altitude climb: five dazzling alliterative p-words open v. 1 ('many times, many ways, formerly, prophets, fathers'), climaxing in the contrast of 'in these last days' God speaking 'in Son' (en huiō—no article, stressing sheer nature!). Then v. 3 unleashes seven breathless declarations in a single sentence—culminating not with a trumpet blast, but with an astonishing posture nobody ever saw inside Jerusalem's temple: after cleansing sin, the Son sat down.",
    wordUnpacking: [
      {
        heading: "Apaugasma: Active Radiance Streaming From Glory",
        originalScript: "ἀπαύγασμα τῆς δόξης",
        dir: "ltr",
        translit: "apaugasma tēs doxēs",
        strongs: "G541",
        lens: "grammar",
        body: "Appearing nowhere else in the entire New Testament, apaugasma (G541) has triggered careful lexical scrutiny: does it mean active 'radiance' (light streaming outward from its luminous source) or passive 'reflection' (bounced back off a mirror, as Wisdom 7:26 occasionally leans)? Pairing apaugasma immediately with charaktēr and recalling early Greek patristic usage (Chrysostom, Gregory of Nyssa) strongly favors active radiance: just as sunlight radiates eternally from the sun—distinct yet never separable, never arriving late—so the Son radiates the Father's own uncreated glory.",
      },
      {
        heading: "Charaktēr & Hypostasis: Exact Die-Stamp of God's Essential Being",
        originalScript: "χαρακτὴρ τῆς ὑποστάσεως αὐτοῦ",
        dir: "ltr",
        translit: "charaktēr tēs hypostaseōs autou",
        strongs: "G5481",
        lens: "grammar",
        body: "Giving English its word 'character,' the NT hapax charaktēr (G5481) named the engraved bronze die or signet ring—and the razor-sharp impression it stamped onto wax or hammered silver coins. What does the Son stamp exactly? God's hypostasis (G5287). Here historical honesty protects us from anachronism: later fourth-century Trinitarian councils distinguished ousia ('one essence') from three hypostaseis ('persons'). First-century Hebrews uses hypostasis more broadly for 'substantial being, real essence, underlying nature'—asserting Jesus bears the exact imprint of what God truly IS, never a watered-down substitute.",
      },
      {
        heading: "Pherōn vs. Phanerōn: The Famous Margin Insult in Codex Vaticanus",
        originalScript: "φέρων τε τὰ πάντα τῷ ῥήματι",
        dir: "ltr",
        translit: "pherōn te ta panta tō rhēmati",
        strongs: "G5342",
        lens: "structure",
        body: "Far more dynamic than a weary Atlas holding dead weight on strained shoulders, the present participle pherōn (G5342, 'carrying, bearing along') depicts Christ purposefully steering the entire universe forward 'by the word of His power' (tō rhēmati tēs dynameōs autou)—recall Genesis 1's spoken fiat! And notice a priceless real-world manuscript drama in Codex Vaticanus (B): the original scribe slipped and wrote phanerōn ('manifesting'). A later corrector fixed it to pherōn. Centuries afterward, a medieval monk restored phanerōn and scrawled an angry Greek rebuke in the margin: 'Fool and knave, leave the old reading alone, don't alter it!' Despite his passion, P46 (c. AD 200), Sinaiticus, Alexandrinus, and the wider tradition overwhelm him: pherōn stands rock solid.",
      },
      {
        heading: "Katharismon Poiēsamenos & Ekathisen: The Priest Who Sat Down",
        originalScript: "καθαρισμὸν ... ποιησάμενος ἐκάθισεν",
        dir: "ltr",
        translit: "katharismon ... poiēsamenos ekathisen",
        strongs: "G2523",
        lens: "canonical-echo",
        body: "Shift suddenly from cosmic creation to temple liturgy at the close of v. 3: 'after He had provided purification (katharismos) for sins, He sat down (ekathisen, G2523) at the right hand of the Majesty in heaven.' Every Jewish listener caught the jolt instantly. Check the furniture list of Exodus 25–30: lampstand, table, incense altar, golden ark—yet NOT ONE CHAIR existed inside the Tabernacle or Temple! Why? Priests stood continuously because animal blood could never finish the job (cf. Heb 10:11). Combining Psalm 110:1's royal seat with priestly purification announces mission accomplished—forever.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 110:1",
        bookCode: "PSA",
        chapter: 110,
        startVerse: 1,
        endVerse: 1,
        role: "Seated King",
        insight:
          "The most frequently quoted Old Testament verse in the entire New Testament—anchoring the Son's triumphant session at the Father's right hand in Heb 1:3.",
      },
      {
        ref: "Psalm 2:7–8",
        bookCode: "PSA",
        chapter: 2,
        startVerse: 7,
        endVerse: 8,
        role: "Heir & Son",
        insight:
          "Quoted explicitly right afterward in Heb 1:5—establishing the Messianic Son as appointed 'heir of all things' across the nations.",
      },
      {
        ref: "Colossians 1:15–17",
        bookCode: "COL",
        chapter: 1,
        startVerse: 15,
        endVerse: 17,
        role: "Sister Hymn",
        insight:
          "Parallels Hebrews 1:2–3 seamlessly: image/charaktēr, agent of creation, and dynamic sustainer carrying/holding the cosmos together.",
      },
      {
        ref: "Hebrews 10:11–12",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 11,
        endVerse: 12,
        role: "Standing vs. Seated",
        insight:
          "Makes the silent chair symbolism explicit: 'day after day every priest stands... but when this priest had offered one sacrifice for sins forever, He sat down.'",
      },
    ],
    ancientWorldDepth: {
      headline: "Wax Seals, Alexandrian Rhetoric & The Chairless Sanctuary",
      body: "Written in the most polished classical-style Koine prose in the New Testament, Hebrews resonates with Alexandrian Jewish wisdom imagery (compare Philo and Wisdom of Solomon) while remaining anchored in the Jerusalem temple and Roman-era pressures tempting weary Jewish-Christians to shrink back from Christ. Every image carried tactile familiarity: hammered coins stamped by crisp charaktēr dies, imperial messengers carrying wax-sealed decrees, and standing priests cycling through daily morning and evening sacrifices with no place to rest. Against that relentless treadmill of repeated rituals, the single aorist verb ekathisen ('He sat down') lands like thunderous silence.",
    },
    faithSignificance: {
      headline: "God Spoke His Final Word in a Son Who Purged Sin and Took His Seat",
      gospelConnection:
        "Hebrews 1:1–4 shows that God's story moves not from failure to backup plan, but from precious fragmentary foreshadows (prophets) to full blazing noon (in Son). The exact imprint of God's essence did not cling to distant glory—He personally completed purification for our sins before sitting down at the Majesty's right hand.",
      whyItMatters:
        "Exhausted religion always keeps people standing anxiously inside the sanctuary, endlessly wondering whether they brought enough remorse, service, or penance to settle the ledger. Hearing ekathisen ('He sat down') lets trembling consciences sit down beside His finished work—never casually, always in awe.",
      livingApplication:
        "Identify one area where you keep nervously repeating 'temple shifts' to convince yourself God accepts you. Picture the chairless sanctuary contrasted with Christ seated on Psalm 110:1's throne, and thank Him directly that His one purification holds permanently.",
    },
    godCharacterRecap: {
      headline: "Radiance of Glory, Exact Stamp of God, Seated Because Purification Is Finished.",
      attributes: ["Speaking God", "Radiant Glory", "Exact Imprint", "Finished-Work Priest"],
      summary:
        "From apaugasma and charaktēr through the cosmic participle pherōn to the triumphant verb ekathisen, Hebrews 1:1–4 reveals the Son as God's complete word and completed sacrifice.",
    },
    quiz: [
      {
        prompt:
          "How does the ancient craft image behind the NT hapax charaktēr (G5481) illuminate Christ's relationship to God in Hebrews 1:3?",
        options: [
          "It evokes a faint sketch drafted by an artisan before executing the finished sculpture",
          "It depicts an engraved metal die stamping an exact, matching imprint of God's essential being",
          "It signifies a decorative frame enclosing an unrelated portrait of similar outward shape",
          "It imports the later fourth-century technical distinction separating one ousia from three hypostaseis",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Col 1:15",
        explanation:
          "Used for coin dies and wax seals, charaktēr (G5481) presents the Son as the exact stamp of God's substantial nature (hypostasis, G5287, in its first-century sense).",
      },
      {
        prompt:
          "What theological weight lies behind the textual choice pherōn ('upholding/carrying') in Hebrews 1:3 despite the famous Vaticanus margin rebuke?",
        options: [
          "Early papyri and uncials confirm pherōn, portraying Christ actively steering and sustaining all things",
          "The medieval marginal note reflects unanimous second-century papyrus consensus favoring phanerōn over pherōn",
          "Pherōn emphasizes Christ laboring passively beneath the burden of uncreated physical elements awaiting order",
          "Textual critics treat both pherōn and phanerōn as marginal glosses assimilated from the opening of John's Gospel",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Heb 1:3",
        explanation:
          "Early and diverse witnesses (P46, Sinaiticus, Alexandrinus) confirm pherōn (G5342) over Vaticanus's debated phanerōn, highlighting Christ's purposeful, dynamic governance of the universe toward its appointed end.",
      },
      {
        prompt:
          "Why did the closing declaration 'He sat down at the right hand of the Majesty' stun first-century Jewish listeners?",
        options: [
          "Because Davidic monarchs rarely entered courts during autumn feasts",
          "Because angels in Isaiah's throne vision stood without royal seats",
          "Because the sanctuary had no chairs, yet Jesus sat down since His purification finished forever",
          "Because taking a seat signified temporary cessation of priestly intercession until the eschaton dawned",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Ps 110:1; Heb 10:11–12",
        explanation:
          "Hebrews 10:11–12 draws the contrast explicitly: continuous standing in a chairless Tabernacle/Temple vs. one completed sacrifice followed by permanent royal seating (ekathisen, G2523, echoing Ps 110:1).",
      },
    ],
    reflectionPrompt:
      "Where in your heart are you still standing anxiously trying to finish a purification Jesus already sat down from?",
  },

  "sch-heb-4-sabbatismos": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read all eight verses of Hebrews 4:9–16 together, bridging the coined festival word sabbatismos through the scalpel of God's living word straight to the throne of grace.",
    discoveryHook:
      "Every culture chases rest, yet modern hustle leaves us exhausted even on days off. Hebrews 4:9–16 refuses to reduce God's promised rest to a quiet nap or an easier schedule. Reaching into fresh coinages, the author produces sabbatismos—the earliest surviving use of that word in all Greek literature—turning rest into joyful Day-7 celebration, laying bare every frantic motive beneath God's living word, and swinging wide the door of heaven's throne room so weary pilgrims walk straight in speaking honestly.",
    wordUnpacking: [
      {
        heading: "Sabbatismos: First Attested Greek Occurrence of Festival Rest",
        originalScript: "σαββατισμός",
        dir: "ltr",
        translit: "sabbatismos",
        strongs: "G4520",
        lens: "grammar",
        body: "Throughout chapters 3–4, Hebrews relies on the familiar Septuagint noun katapausis (G2663, 'resting place / ceasing activity'). Suddenly in v. 9, the author switches to a brand-new coinage: sabbatismos (G4520)—appearing nowhere else in the New Testament and never attested earlier in surviving Greek (later echoing in Plutarch and Justin Martyr). Reflecting Hebrew šabbātôn (H7677, 'solemn festival Sabbath' in Exod 16:23; Lev 23:39), sabbatismos is not inert passivity or sleep; it names active, joyful Sabbath-celebration worship inside God's own completed creation rest from Genesis 2:2–3.",
      },
      {
        heading: "Katapausis & v. 10: Ceasing From Self-Saving Labor",
        originalScript: "κατέπαυσεν ἀπὸ τῶν ἔργων αὐτοῦ",
        dir: "ltr",
        translit: "katepausen apo tōn ergōn autou",
        strongs: "G2663",
        lens: "canonical-echo",
        body: "Verse 10 unlocks why entry into this rest feels so paradoxically effortless yet requires earnest striving (spoudasōmen, v. 11: 'make every effort to stay anchored in trust!'): 'for anyone who enters God's rest also rests from their works, just as God did from His.' Notice God did not rest on Day 7 because He grew tired (Isa 40:28); He rested because His work was finished and very good. Entering katapausis means laying down exhausted self-justification—just as the risen Christ ceased His saving ordeal—while joyfully stepping into God's accomplished faithfulness.",
      },
      {
        heading: "Sympathēsai Inside Double-Negative Litotes",
        originalScript: "οὐ ... μὴ δυνάμενον συμπαθῆσαι",
        dir: "ltr",
        translit: "ou ... mē dynamenon sympathēsai",
        strongs: "G4834",
        lens: "grammar",
        body: "Between v. 9 and v. 14 stands vv. 12–13's famous scalpel description of 'the word of God' (logos tou theou—primarily the living spoken voice of God's promise and scrutiny, though certainly borne in Scripture!). Sharp as a double-edged machaira, it exposes hidden motives (kritikos, source of English 'critic,' diagnosing us). Anyone who stops at v. 13 feels pinned bare before God. Immediately v. 14–15 drops the safety net: using classic Greek double-negative litotes—'we do NOT have a high priest who is UNable to sympathize (sympathēsai, G4834)'—the author emphatically affirms Jesus feels deeply WITH our weaknesses (astheneiais), tested in every respect yet 'without sin' (chōris hamartias)—meaning He absorbed temptation to its absolute breaking point without ever caving.",
      },
      {
        heading: "Parrhēsia & Eukairon: Bold Speech and Right-On-Time Help",
        originalScript: "μετὰ παρρησίας ... εὔκαιρον βοήθειαν",
        dir: "ltr",
        translit: "meta parrhēsias ... eukairon boētheian",
        strongs: "G3954",
        lens: "structure",
        body: "In Athenian democracy, parrhēsia (G3954, from pan 'all' + rhēsis 'speech') signified a free citizen's right to speak openly and candidly in the assembly without flattery or fear of retaliation. In Persia or Rome, approaching a sovereign's throne uninvited risked execution (recall Esther 4:11!). Yet because Jesus passed through the heavens, believers stroll up 'with boldness' straight to 'the throne of grace' (thronos tēs charitos). Notice the twin gifts waiting there: mercy (eleos) covering past stumbles, and grace (charis) supplying help tailored eukairon—literally 'well-timed,' calibrated to the exact hinge-second of need.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 2:1–3",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 1,
        endVerse: 3,
        role: "Day-7 Blueprint",
        insight:
          "God blessed the seventh day not from fatigue but from finished delight—the archetypal rest Hebrews 4 extends toward weary pilgrims through Christ.",
      },
      {
        ref: "Psalm 95:7–11",
        bookCode: "PSA",
        chapter: 95,
        startVerse: 7,
        endVerse: 11,
        role: "Today's Invitation",
        insight:
          "Supplies Hebrews 4's core warning and promise ('Today, if you hear His voice'), proving that centuries after Joshua entered Canaan, God's true rest remained wide open.",
      },
      {
        ref: "Matthew 11:28–30",
        bookCode: "MAT",
        chapter: 11,
        startVerse: 28,
        endVerse: 30,
        role: "Gospel Call",
        insight:
          "Jesus Himself speaks the identical promise in personal terms: 'Come to Me, all you who are weary and burdened, and I will give you rest.'",
      },
      {
        ref: "Hebrews 10:19–22",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 19,
        endVerse: 22,
        role: "Structural Bookend",
        insight:
          "Repeats parrhēsia boldness and echoes our great Priest, forming the grand framing pillars around Hebrews' entire central theology of Christ's priesthood.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Terror of Ancient Throne Rooms vs. Esther's Golden Scepter",
      body: "In antiquity, throne rooms communicated intimidation, distance, and lethal hierarchy. Roman senators approached emperors through layers of guards, rituals, and rehearsed flattery; even Israel's High Priest dared enter the Holy of Holies only once a year shrouded in incense smoke, bearing blood and strict bells. Turning the Almighty's seat into a 'throne of grace' approached with democratic parrhēsia—and pairing it with a Priest who experienced temptation's heat firsthand—subverted every imperial expectation of divinity in the Mediterranean world.",
    },
    faithSignificance: {
      headline: "Exposure Under the Word Never Ends in Condemnation—It Leads Straight to Grace",
      gospelConnection:
        "Hebrews 4:9–16 refuses to separate Scripture's scalpel (vv. 12–13) from Christ's sympathy (vv. 14–16). Notice why nothing stays hidden before God's eyes: not so He can trap us in despair, but so every buried fear, exhaustion, and self-saving hustle can be laid open right where mercy forgives yesterday and grace arrives right on time for tomorrow.",
      whyItMatters:
        "Even faithful believers easily slip back into performance fatigue—imagining Jesus merely understands people who resist well while frowning at fragile strugglers. Remembering that 'without sin' means Jesus felt temptation's full weight longer than anyone who caves early frees us to bring unfiltered honesty straight to His throne.",
      livingApplication:
        "Practice unscripted parrhēsia prayer today: drop polished church phrasing and tell your sympathetic High Priest one specific exhaustion or weakness plainly. Then deliberately pause work or striving for thirty quiet minutes as a small rehearsal of His joyful sabbatismos.",
    },
    godCharacterRecap: {
      headline: "Stop Striving to Impress Heaven—Step Boldly Into Day-7 Rest at Grace's Throne.",
      attributes: ["Sabbath-Celebrator", "Heart-Discerner", "Sympathetic Priest", "Timely Helper"],
      summary:
        "From coined sabbatismos rest through the discerning word to a wide-open throne of grace, Hebrews 4:9–16 turns exhausted pilgrimage into confident, timely mercy.",
    },
    quiz: [
      {
        prompt:
          "What distinct nuance differentiates the coined hapax sabbatismos (G4520) in Hebrews 4:9 from ordinary cessation of labor?",
        options: [
          "It enforces strict ritual silence across diaspora assemblies rather than sung liturgy or spoken thanksgiving",
          "It depicts passive intermediate unconsciousness awaiting the ultimate dissolution of the physical universe",
          "It restricts covenant rest specifically to agricultural land-fallow cycles practiced within Roman Judea",
          "It evokes active, joyful Sabbath-festival celebration modeled on God's finished Day-7 delight",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Gen 2:1–3; Exod 16:23",
        explanation:
          "Echoing Hebrew šabbātôn (H7677), sabbatismos (G4520, earliest attested Greek occurrence!) celebrates resting joyfully from frantic self-saving effort inside God's completed work.",
      },
      {
        prompt:
          "How does Hebrews 4:15's double-negative litotes ('not unable to sympathize') function pastorally right after the surgical exposure of vv. 12–13?",
        options: [
          "It urges believers to conceal fragile weaknesses privately until achieving steady moral resilience beforehand",
          "It emphatically affirms our sinless High Priest feels human weakness, drawing exposed hearts to grace",
          "It indicates the incarnate Son suspended divine foreknowledge strictly during mild everyday inconveniences",
          "It confines Christ's empathetic priesthood mainly to apostles who witnessed His transfiguration and agony",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Heb 4:12–16",
        explanation:
          "Classic Greek double-negative litotes intensifies the positive claim (sympathēsai, G4834): Scripture cuts open our hidden motives precisely so our deeply empathetic High Priest can heal them.",
      },
      {
        prompt:
          "Which civic ideal informs parrhēsia (G3954) as believers approach the throne of grace in Hebrews 4:16?",
        options: [
          "A free citizen's boldness to speak openly and honestly without court flattery or terror",
          "A foreign envoy's diplomatic protocol routing petitions strictly through intermediaries",
          "A guild member's legal privilege to appeal municipal taxes before provincial governors",
          "A household steward's disciplined deference when entering Roman imperial chambers",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Heb 10:19–22",
        explanation:
          "Parrhēsia (G3954, literally 'all-speech') overturns ancient throne-room dread: Christ's intercession grants weary sinners honest, unafraid access to timely (eukairon) mercy.",
      },
    ],
    reflectionPrompt:
      "What frantic 'self-saving shift' are you tempted to clock into today—and what changes when you instead approach the throne of grace speaking plainly with parrhēsia?",
  },

  "sch-w7-heb-9-ephapax": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read Hebrews 9:11–15 across its complete Yom Kippur a fortiori argument, tracing how Christ's once-for-all blood cleans the innermost conscience and inaugurates the new covenant.",
    discoveryHook:
      "Every autumn on the Day of Atonement (Yom Kippur), Israel's High Priest ducked beneath the embroidered veil carrying animal blood inside bowls—knowing full well he would repeat the exact same anxious march twelve months later. Hebrews 9:11–15 unfolds classic rabbinic lesser-to-greater logic (qal wāḥōmer) to snap that annual cycle forever: if outer goat blood and red-heifer ashes could restore ceremonial cleanliness on skin, how much more does Christ's once-for-all (ephapax) offering scrub the deepest human conscience clean from dead works?",
    wordUnpacking: [
      {
        heading: "Ephapax: The Final Adverb That Closed Yom Kippur's Revolving Door",
        originalScript: "ἐφάπαξ",
        dir: "ltr",
        translit: "ephapax",
        strongs: "G2178",
        lens: "grammar",
        body: "Strengthening hapax ('once') with the intensive prefix epi-, the adverb ephapax (G2178, 'once for all time') drops like a bronze gavel in v. 12. Unlike the repeated annual entries demanded by Leviticus 16, Christ entered the true heavenly Most Holy Place not with borrowed blood of goats and calves, but 'by His own blood' (dia tou idiou haimatos)—and walked in once, never needing to repeat the transaction. The recurring calendar stops permanently on Good Friday.",
      },
      {
        heading: "Aiōnian Lytrōsin: Eternal Ransom Without Refinancing",
        originalScript: "αἰωνίαν λύτρωσιν",
        dir: "ltr",
        translit: "aiōnian lytrōsin",
        strongs: "G3085",
        lens: "canonical-echo",
        body: "Notice the aorist middle participle heuramenos ('having obtained/secured,' v. 12) governing aiōnian lytrōsin ('eternal redemption,' G3085). In Greek commerce and the Septuagint (cf. Leviticus 25; Psalm 130:7), lytrōsis names the liberation price paid to buy back enslaved kinsmen or forfeited family land. Every Yom Kippur purchased roughly 365 days of provisional relief; Jesus' self-offering secured an unexpiring ransom belonging to the age to come—never subject to inflation, relapse, or annual renegotiation.",
      },
      {
        heading: "Syneidēsis & Nekrōn Ergōn: Inner Conscience vs. Outer Skin",
        originalScript: "καθαριεῖ τὴν συνείδησιν ἡμῶν ἀπὸ νεκρῶν ἔργων",
        dir: "ltr",
        translit: "kathariei tēn syneidēsin hēmōn apo nekrōn ergōn",
        strongs: "G4893",
        lens: "structure",
        body: "Verse 14 launches the unmistakable rabbinic qal wāḥōmer hinge: posō mallon ('how much more!'). Old rituals (Lev 16 goat/bull blood + Num 19 red-heifer ashes) functioned genuinely inside their shadow lane: restoring 'ceremonial purity of the flesh' (sarkos katharotēta). Yet external water basins cannot reach guilt buried inside the syneidēsis (G4893, 'conscience'—literally shared inward knowing). Notice what Christ purges us from: not merely blatant crimes, but 'dead works' (nekrōn ergōn)—even polished religious efforts performed lifelessly out of guilt to bribe a distant God—so we serve (latreuein, priestly worship!) 'the living God.' Also note honestly the phrase dia pneumatos aiōniou ('through the eternal Spirit'): some commentators take lowercase 'spirit' as Christ's own divine eternal nature, though mainstream exegesis sees capital-S Holy Spirit, revealing a full Trinitarian offering in v. 14.",
      },
      {
        heading: "Diathēkē: Covenant Promise Sealed by Death",
        originalScript: "διαθήκης καινῆς μεσίτης",
        dir: "ltr",
        translit: "diathēkēs kainēs mesitēs",
        strongs: "G1242",
        lens: "canonical-echo",
        body: "Verse 15 closes by naming Christ 'mediator (mesitēs) of a new covenant (diathēkē, G1242),' deliberately bridging Jeremiah 31:31's promised new covenant with vv. 16–17's legal wordplay on 'last will and testament' (since Greek diathēkē carries both covenant and testament!). Equally remarkable is the backward-reaching grace inside v. 15: Christ's death redeems people 'from the sins committed under the first covenant.' Every Old Testament saint—from Abraham and David to Isaiah—was genuinely forgiven on credit, resting forward on this single decisive ransom.",
      },
    ],
    companionScriptures: [
      {
        ref: "Leviticus 16:15–17",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 15,
        endVerse: 17,
        role: "Yom Kippur Shadow",
        insight:
          "Details the High Priest entering the Most Holy Place alone with goat blood—the exact annual shadow surpassed permanently by Christ's ephapax entry in Heb 9:12.",
      },
      {
        ref: "Numbers 19:17–19",
        bookCode: "NUM",
        chapter: 19,
        startVerse: 17,
        endVerse: 19,
        role: "Red-Heifer Ashes",
        insight:
          "Prescribes water mingled with ashes of a red heifer to cleanse corpse-defilement outwardly—explaining the exact ritual cited in Hebrews 9:13.",
      },
      {
        ref: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        role: "New Covenant Charter",
        insight:
          "Promises inward law-writing and final forgiveness of sins—inaugurated through Christ the Mediator in Hebrews 9:15.",
      },
      {
        ref: "Isaiah 53:10–12",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 12,
        role: "Unblemished Offering",
        insight:
          "Presents the Servant willingly offering Himself as a guilt offering (ʾāšām) bearing many iniquities—echoed in Christ offering Himself 'unblemished' (amōmos) in Heb 9:14.",
      },
    ],
    ancientWorldDepth: {
      headline: "Blood, Corpse-Defilement & The Rabbinic Art of Qal Wāḥōmer",
      body: "In Second Temple Judaism, few rituals felt more solemn than the red heifer purification outside the camp (Numbers 19) and the annual Yom Kippur sprinkling inside the veil (Leviticus 16). Contact with death rendered an Israelite ritually unfit for sanctuary worship—yet ashes and animal blood served real temporary pedagogical value, teaching Israel that sin's contagion carries deadly weight. Hebrews borrows rabbinic qal wāḥōmer ('light and heavy,' lesser-to-greater) logic respected across every synagogue: never mocking Moses' rituals as foolish, simply insisting the shadow proved incapable of reaching the interior chamber of human guilt.",
    },
    faithSignificance: {
      headline: "When Christ Cleans the Inside, Service Switches From Guilt to Alive Worship",
      gospelConnection:
        "Hebrews 9:14 unveils the full Trinity at Calvary: Christ offered Himself unblemished to God the Father through the eternal Spirit. Notice the liberating goal of that spotless offering—not merely escaping hell on paper, but releasing a scrubbed conscience to serve (latreuein, the verb for joyful priestly worship!) 'the living God.'",
      whyItMatters:
        "Dead works thrive even inside modern churches whenever Christians volunteer, tithe, or pray trying silently to scrub away yesterday's shame. Knowing ephapax settled the ransom forever breaks the spell of guilt-driven performance: we serve because we are already clean, never in order to get clean.",
      livingApplication:
        "Notice one religious habit or responsibility you currently perform with heavy obligation. Pause before doing it today and remember Heb 9:14—let Christ's once-for-all blood silence the inner prosecutor so your labor turns into free worship toward the living God.",
    },
    godCharacterRecap: {
      headline: "Animal Blood Rinsed the Skin—Christ's Once-for-All Blood Scrubs the Conscience Clean.",
      attributes: ["Once-for-All Priest", "Eternal Ransomer", "Conscience-Cleanser", "Living God"],
      summary:
        "Using rabbinic qal wāḥōmer reasoning, Hebrews 9:11–15 retires every repeated Yom Kippur entry and sets believers free from dead works into living worship.",
    },
    quiz: [
      {
        prompt:
          "How does Hebrews 9:13–14 apply classic rabbinic qal wāḥōmer ('how much more') reasoning between Old Covenant sacrifices and Christ?",
        options: [
          "If animal blood cleansed outer ceremonial flesh, Christ's self-offering surely cleanses the inner conscience",
          "It characterizes Mosaic sacrifices as misguided cultural concessions possessing zero genuine pedagogical value",
          "It presupposes Christ must re-present His heavenly sacrifice annually alongside Jerusalem's standing priesthood",
          "It equates external ritual washing and inward moral renewal as functionally identical liturgical transactions",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Lev 16:15–17; Num 19:17–19",
        explanation:
          "Posō mallon ('how much more') honors the temporary shadow lane of Moses (Lev 16; Num 19) while celebrating Christ's far deeper inward cleansing of the syneidēsis (G4893) through the eternal Spirit.",
      },
      {
        prompt:
          "What does the emphatic Greek adverb ephapax (G2178) declare in Hebrews 9:12?",
        options: [
          "That the High Priest entered Jerusalem's earthly sanctuary twice during the pivotal final Passover week",
          "That baptized congregations should renew covenant purification liturgically once every ten-year cycle",
          "That Christ entered the heavenly sanctuary once for all, securing eternal redemption without repetition",
          "That Levitical animal blood retains supplemental efficacy whenever joined with ongoing Christian intercession",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Heb 9:12",
        explanation:
          "Ephapax (G2178, 'once for all time') slams shut Yom Kippur's revolving annual calendar: Christ's ransom (aiōnian lytrōsin, G3085) lasts eternally.",
      },
      {
        prompt:
          "What crucial reality is named by 'dead works' (nekrōn ergōn) in Hebrews 9:14, from which Christ frees the conscience?",
        options: [
          "Ordinary secular vocations such as carpentry, farming, or tentmaking performed outside sanctuary walls",
          "Practical mercy obligations owed consistently to aging parents, widows, and vulnerable neighbors",
          "Historical narratives recording Israel's warfare and exile across the Former Prophets and Writings",
          "Lifeless self-effort or guilt-driven rituals trusted to appease God apart from living faith",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Heb 6:1; Jer 31:31–34",
        explanation:
          "Even outwardly impressive religious deeds become 'dead works' (nekrōn ergōn) when used to quiet guilt; a cleansed conscience yields joyful worship (latreuein) toward the living God.",
      },
    ],
    reflectionPrompt:
      "If Christ's blood actually reaches into your deepest conscience (syneidēsis), what lingering guilt-driven 'dead work' can you set down right now?",
  },

  "sch-heb-11-hypostasis": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We examine Hebrews 11:1–6—not as a dreamy poetic slogan, but as crisp papyrus-era legal and creation vocabulary unveiling faith as grounded confidence in God's spoken promise.",
    discoveryHook:
      "Modern skeptics love caricaturing biblical faith as 'believing what you know isn't true.' Open Hebrews 11:1 in Koine Greek and that caricature shatters on contact. Rather than misty sentiment, the author borrows two sharp courtroom and property-law terms—hypostasis and elenchos—to show faith rests on solid objective assurance, anchored immediately in God's universe-speaking command (v. 3) and rewarded warmly because God is genuinely good (v. 6).",
    wordUnpacking: [
      {
        heading: "Hypostasis: Assurance, Substance & Egyptian Title-Deed Papyri",
        originalScript: "ἐλπιζομένων ὑπόστασις",
        dir: "ltr",
        translit: "elpizomenōn hypostasis",
        strongs: "G5287",
        lens: "grammar",
        body: "Literally 'standing underneath' (hypo + histēmi), hypostasis (G5287) carries a rich Koine range: 'real substance, firm foundation, objective assurance.' Careful scholarship avoids claiming it only ever meant one narrow legal object—yet first-century Egyptian papyri (such as the famous Oxyrhynchus archive of Dionysia, P.Oxy. 237) reveal a striking concrete usage: hypostasis named the official bundled dossier of property title-deed documents guaranteeing legal ownership before you ever moved onto the land. Faith does not fabricate reality out of thin air; it grips God's sworn promise as the solid reality standing underneath what we hope for.",
      },
      {
        heading: "Elenchos: Cross-Examined Proof & Conviction of the Unseen",
        originalScript: "πραγμάτων ἔλεγχος οὐ βλεπομένων",
        dir: "ltr",
        translit: "pragmatōn elenchos ou blepomenōn",
        strongs: "G1650",
        lens: "grammar",
        body: "Paired symmetrically with hypostasis stands elenchos (G1650, only here in the NT; cf. its verbal cousin elegchō, 'expose/convict'). In classical rhetoric and courtroom trials, elenchos denoted cross-examined evidence or decisive proof that settles a disputed case—not blind feeling. Notice how Hebrews frames the unseen realm (ou blepomenōn): 'unseen' never means 'imaginary' or 'non-existent.' It means realities presently beyond physical eyesight—God's throne, resurrection, the renewed city—rendered inwardly undeniable because the witness testifying to them cannot lie.",
      },
      {
        heading: "Katērtisthai & Rhēmati Theou: Visible Matter Shaped by Unseen Speech",
        originalScript: "κατηρτίσθαι τοὺς αἰῶνας ῥήματι θεοῦ",
        dir: "ltr",
        translit: "katērtisthai tous aiōnas rhēmati theou",
        strongs: "G2675",
        lens: "canonical-echo",
        body: "Why does faith refuse to worship visible headlines as ultimate reality? Verse 3 points back to Genesis 1:1–3! 'By faith we understand that the ages/universe (tous aiōnas) were framed/fitted together (katērtisthai, G2675—the same verb used for mending fishing nets in Mark 1:19!) by the spoken word of God (rhēmati theou).' Thus 'what is seen was not made out of things that are visible.' Notice the logical bridge linking v. 1 to v. 3: if the entire solid cosmos sprang out of God's invisible speech, trusting God's unseen promise is the most coherent posture in reality.",
      },
      {
        heading: "Misthapodotes: Believing Not Only God's Existence, but His Generosity",
        originalScript: "μισθαποδότης γίνεται",
        dir: "ltr",
        translit: "misthapodotes ginetai",
        strongs: "G3406",
        lens: "structure",
        body: "Verse 6 narrows pleasing faith down to two inseparable convictions for anyone approaching God (proserchomenon, echoing 4:16's temple approach verb!): first, 'that He exists' (hoti estin—bare intellectual theism alone falls short, cf. Jas 2:19), and second, 'that He becomes a rewarder (misthapodotes, G3406, NT hapax!) of those who earnestly seek Him.' Notice the compound word fuses misthos ('wage/reward') with apodidōmi ('give back gladly')—not paying off earned merit, but delighting as a faithful Father to fulfill His promise toward eager seekers like Abel and Enoch (vv. 4–5).",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 1:1–3",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Unseen Origin",
        insight:
          "God speaks unseen reality into visible light and order—providing the bedrock proof behind Hebrews 11:3's claim that invisible speech precedes visible matter.",
      },
      {
        ref: "Genesis 5:21–24",
        bookCode: "GEN",
        chapter: 5,
        startVerse: 21,
        endVerse: 24,
        role: "Pleasing Walk",
        insight:
          "LXX translates 'Enoch walked with God' as 'Enoch pleased God' (euērestēsen)—the exact word Hebrews 11:5–6 quotes to unveil how faith delights God's heart.",
      },
      {
        ref: "Genesis 15:5–6",
        bookCode: "GEN",
        chapter: 15,
        startVerse: 5,
        endVerse: 6,
        role: "Rewarder Promise",
        insight:
          "Directly after promising 'I am your very great reward' (15:1), God invites Abraham to count unseen stars—and Abraham's trust is credited as righteousness.",
      },
      {
        ref: "2 Corinthians 4:17–18",
        bookCode: "2CO",
        chapter: 4,
        startVerse: 17,
        endVerse: 18,
        role: "Twin Lens",
        insight:
          "Paul echoes Hebrews 11's exact logic: 'what is seen is temporary, but what is unseen is eternal'—calling weary pilgrims to fix their eyes beyond visible strain.",
      },
    ],
    ancientWorldDepth: {
      headline: "Oxyrhynchus Legal Bundles & The LXX Story of Enoch",
      body: "Excavations in Egypt's dry Fayum and Oxyrhynchus garbage mounds preserved thousands of everyday Koine legal files illustrating how Greek speakers actually heard hypostasis. In legal disputes over land or dowries, litigants presented their hypostasis—a sealed archive proving legitimate ownership even while someone else temporarily occupied the field. Reading Hebrews 11:1 alongside those papyri explains why the chapter immediately parades tangible pilgrim heroes—Abel, Enoch, Noah, Abraham, Sarah—who acted concretely inside visible history because their future title-deed rested on God's sworn signature.",
    },
    faithSignificance: {
      headline: "Real Faith Rests on Who God Is—Both Real and Generously Good",
      gospelConnection:
        "Hebrews 11 is never a hall of flawless spiritual superheroes; every witness in its gallery stumbled, waited, and died before holding the full harvest (v. 13). What united them—and pulls us directly forward to Jesus, the Pioneer and Perfecter of faith (12:2)—is gripping God's promise tighter than visible appearances.",
      whyItMatters:
        "Many believers affirm item one of Hebrews 11:6 ('God exists') easily while quietly doubting item two ('He eagerly rewards those who seek Him'). Deep down they expect God to be stingy, reluctant, or disappointed. Recovering misthapodotes ('rewarder') restores warmth, boldness, and delight to everyday prayer.",
      livingApplication:
        "Examine your honest gut instinct when you kneel to pray: do you expect a reluctant auditor or a generous Rewarder? Write down one promise from Scripture you are currently awaiting without visible proof, and treat it today like a signed title-deed resting safely inside God's hands.",
    },
    godCharacterRecap: {
      headline: "Faith Never Gambles on Fog—It Holds God's Signed Assurance and Trusts His Heart.",
      attributes: ["Word-Creator", "Promise-Guarantor", "Truly Existing", "Generous Rewarder"],
      summary:
        "Grounded in legal assurance (hypostasis), tested proof (elenchos), and Genesis 1's spoken cosmos, Hebrews 11:1–6 delights in the God who truly exists and gladly rewards seekers.",
    },
    quiz: [
      {
        prompt:
          "How do first-century Egyptian papyri responsibly illuminate—without overstating—the Greek noun hypostasis (G5287) in Hebrews 11:1?",
        options: [
          "They indicate hypostasis functioned chiefly as a poetic figure for wishful feeling detached from legal evidence",
          "They suggest the noun belonged exclusively to maritime shipping manifests cataloging Alexandrian grain cargo",
          "Within its broader range of assurance and substance, papyri show it naming a title-deed dossier",
          "They demonstrate Hebrews lifted its opening definition from Stoic essays",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Heb 11:1",
        explanation:
          "Scholarly precision honors both the semantic breadth of hypostasis (G5287) and the vivid papyrus sense (e.g., P.Oxy. 237) of official title-deed documents backing a real claim.",
      },
      {
        prompt:
          "What logical bridge connects Hebrews 11:3 (creation by God's word) to the definition of faith in Hebrews 11:1?",
        options: [
          "Because visible reality sprang from God's unseen spoken word, trusting unseen promises is profoundly rational",
          "Because material creation reveals God withdrew entirely from visible history following the seventh day",
          "Because angelic architects assembled the visible cosmos using eternal pre-existing physical elements",
          "Because faithful exegesis requires dismissing empirical history and physical observation as unreliable",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Gen 1:1–3",
        explanation:
          "If God's invisible speech (rhēmati theou) framed the ages (katērtisthai, G2675), unseen promise holds deeper permanence than temporary headlines.",
      },
      {
        prompt:
          "Which two convictions must anyone approaching God hold according to Hebrews 11:6?",
        options: [
          "That God exists, and that patient endurance merits political authority over empires",
          "That God exists, and that He generously rewards those who earnestly seek Him",
          "That angelic mediators represent seekers while lacking true forgiveness",
          "That sincere assent replaces obedience, yielding purely symbolic spiritual fruit",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Gen 5:21–24; 15:1–6",
        explanation:
          "Trusting God's goodness as Rewarder (misthapodotes, G3406, NT hapax) sits right beside affirming His existence—turning dry duty into warm, pleasing faith.",
      },
    ],
    reflectionPrompt:
      "If you had to answer honestly today, do you find it easier to believe God exists—or to believe He eagerly delights in rewarding those who seek Him?",
  },

  "sch-w6-1pe-2-lithoi": {
    scopeKind: "macro-context",
    scopeSummary:
      "We trace 1 Peter 2:4–10 across its woven Old Testament tapestry—Isaiah 28, Psalm 118, Exodus 19, Isaiah 43, and Hosea 2—turning scattered exiles into a living royal priesthood.",
    discoveryHook:
      "Imagine receiving a letter while feeling politically invisible, economically squeezed, and mocked by pagan neighbors across Asia Minor. Peter does not respond by handing believers weapons or political rage. Instead, he drops an unforgettable oxymoron—'living stones' (lithoi zōntes)—stacks them onto the crucified and risen Cornerstone, and pours all four of Israel's towering Sinai covenant honors directly onto a mixed church of Jews and Gentiles.",
    wordUnpacking: [
      {
        heading: "Lithoi Zōntes: Stones Pulsing With Resurrection Life",
        originalScript: "λίθοι ζῶντες οἰκοδομεῖσθε",
        dir: "ltr",
        translit: "lithoi zōntes oikodomeisthe",
        strongs: "G3037",
        lens: "grammar",
        body: "Stones (lithoi, G3037) are cold, silent, motionless—the very opposite of vitality. Yet Peter pairs them twice with present active participles of zaō ('living,' vv. 4–5): coming to Jesus, the 'living stone' (lithon zōnta), 'you also, like living stones (lithoi zōntes), are being built (oikodomeisthe, present passive—God Himself is the Master Mason!) into a spiritual house (oikos pneumatikos).' Notice 'spiritual' does not mean ghost-like or invisible; it means animated and indwelt by the Holy Spirit. Ironically, Simon—whose own nickname Petros ('stone/rock') Jesus gave him—joyfully situates himself as just one ordinary stone pulsing beside every believer.",
      },
      {
        heading: "Basileion Hierateuma: Translating Sinai's 'Kingdom of Priests'",
        originalScript: "βασίλειον ἱεράτευμα",
        dir: "ltr",
        translit: "basileion hierateuma",
        strongs: "G2406",
        lens: "canonical-echo",
        body: "To appreciate v. 9 honestly, read Greek alongside Hebrew Exodus 19:6. Hebrew reads mamleḵeṯ kōhănîm ('a kingdom of priests'). The Greek Septuagint rendered that phrase basileion hierateuma (G2406, 'priesthood'—used only here and v. 5 in the entire NT). Grammarians note two lively options for basileion: either an adjective ('a royal priesthood') or a noun in apposition ('a royal house, a priesthood'). Notice how beautifully both hold together: believers share royal dignity alongside priestly access—mediating God's presence outward without any class division separating 'elite clergy' from 'ordinary laity.'",
      },
      {
        heading: "Laos eis Peripoiēsin: Sǝgullāh Mercy, Never Contempt for Israel",
        originalScript: "λαὸς εἰς περιποίησιν",
        dir: "ltr",
        translit: "laos eis peripoiēsin",
        strongs: "G4047",
        lens: "canonical-echo",
        body: "Alongside 'chosen race' (genos eklekton, Isa 43:20) and 'holy nation' (ethnos hagion, Exod 19:6), Peter crowns v. 9 with laos eis peripoiēsin ('a people for God's own possession,' G4047)—echoing the prized Sinai term sǝgullāh (Exod 19:5) and Isaiah 43:21. Theological honesty safeguards a vital guard rail here: Peter is NOT claiming God angrily erased or despised ethnic Israel. Remember Peter himself—a Jewish apostle—is welcoming once-alienated Gentiles straight into Israel's own royal calling, confirmed immediately by Hosea 2:23 in v. 10: 'Once you were not a people, but now you are the people of God.'",
      },
      {
        heading: "Exangeilēte: The Outward Mission Clause Controlling Every Title",
        originalScript: "ὅπως τὰς ἀρετὰς ἐξαγγείλητε",
        dir: "ltr",
        translit: "hopōs tas aretas exangeilēte",
        strongs: "G1804",
        lens: "structure",
        body: "Every single lofty title in v. 9 hangs grammatically beneath one crisp purpose clause introduced by hopōs ('so that'): 'so that you may proclaim/declare out (exangeilēte, G1804, only here in the NT!) the praises/mighty excellencies (tas aretas) of Him who called you out of darkness into His marvelous light.' Echoing Isaiah 43:21 LXX ('to proclaim My praises'), honor never terminates in smug exclusivity. God hands crowns and priestly robes to exiles for one radiant goal: broadcasting His rescuing light to neighbors still sitting in the dark.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 19:4–6",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 4,
        endVerse: 6,
        role: "Sinai Charter",
        insight:
          "Supplies 'treasured possession,' 'kingdom of priests,' and 'holy nation'—Israel's original mission blueprint now shared with every living stone joined to Christ.",
      },
      {
        ref: "Isaiah 43:20–21",
        bookCode: "ISA",
        chapter: 43,
        startVerse: 20,
        endVerse: 21,
        role: "Chosen to Praise",
        insight:
          "Source of both 'chosen people' (genos eklekton) and v. 9's outward mission verb: 'the people I formed for Myself that they may proclaim My praise.'",
      },
      {
        ref: "Isaiah 28:16",
        bookCode: "ISA",
        chapter: 28,
        startVerse: 16,
        endVerse: 16,
        role: "Cornerstone Quote",
        insight:
          "Quoted in 1 Pet 2:6 alongside Ps 118:22 and Isa 8:14—showing the exact same living Stone rescues those who trust Him and trips those who reject Him.",
      },
      {
        ref: "Hosea 2:23",
        bookCode: "HOS",
        chapter: 2,
        startVerse: 23,
        endVerse: 23,
        role: "Mercy Reversal",
        insight:
          "The climax of 1 Pet 2:10: God reverses 'Not My People' into 'My People' and 'No Mercy' into 'Mercy Received'—pure covenant grace without lineage pride.",
      },
    ],
    ancientWorldDepth: {
      headline: "Civic Exclusion in Roman Asia Minor vs. A Living Temple Without Marble",
      body: "Peter writes to 'elect exiles' (parepidēmois, 1:1) scattered across Pontus, Galatia, Cappadocia, Asia, and Bithynia—towns dominated by gleaming civic temples to Artemis, Zeus, and Roma et Augustus. Refusing pagan guild sacrifices cost believers jobs, family harmony, and public honor. Notice the breathtaking consolation inside 1 Peter 2:4–10: people barred from city marble temples and sneered at as rootless outsiders learn they ARE the rising sanctuary of the true God, carrying royal-priest honor straight onto the very streets that despised them.",
    },
    faithSignificance: {
      headline: "There Are No 'Second-Class Laypeople' Inside Christ's Living Sanctuary",
      gospelConnection:
        "Every identity anchor in 1 Peter 2:9 rests on the rejection and vindication of Jesus the Cornerstone (vv. 4, 7). Men tossed Him aside as worthless rubble; God laid Him down as the chosen foundation of a global house—and welcomes every formerly alienated outsider as a prized, mercy-drenched stone pulsing with His own resurrection life.",
      whyItMatters:
        "Two distortions shrink the church's witness: clericalism treats ministry as something only paid specialists perform, while consumerism treats church as a stone building we passively visit once a week. 1 Peter 2:5–9 blows up both myths: gathered believers are the Spirit-filled temple, and every saint wears a priest's robe out into Tuesday morning.",
      livingApplication:
        "Walk into your workplace, home, or neighborhood tomorrow silently carrying two Greek words from v. 9: hierateuma (priest) and exangeilēte (proclaim His excellencies). Pray silently for the people beside you and offer one tangible glimpse of the light that rescued you from darkness.",
    },
    godCharacterRecap: {
      headline: "God Built a Royal Priesthood of Living Stones—Summoned From Darkness Into Light.",
      attributes: ["Living Cornerstone", "Mercy-Giver", "Title-Sharer", "Light-Caller"],
      summary:
        "Weaving Exodus 19, Isaiah 28 and 43, and Hosea 2 into one banner, 1 Peter 2:4–10 clothes scattered believers in royal-priestly dignity aimed squarely at proclaiming God's goodness.",
    },
    quiz: [
      {
        prompt:
          "How does 1 Peter 2:4–5 transform static temple imagery using the oxymoron lithoi zōntes ('living stones')?",
        options: [
          "It urges Asia Minor churches to withdraw from civic neighborhoods into fortified communal stone enclaves",
          "It restricts the honorable title living stone exclusively to Peter and his designated apostolic successors",
          "It echoes Second Temple memorial traditions dedicating carved courtyard pillars to martyred Hebrew prophets",
          "It fuses cold masonry with resurrection life, picturing God building believers into a Spirit-indwelt house",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Matt 16:18; Eph 2:21",
        explanation:
          "Present passive oikodomeisthe shows God continuously fitting living believers (lithoi zōntes, G3037) together around Christ, the living Cornerstone.",
      },
      {
        prompt:
          "Which three Old Testament streams converge inside Peter's covenant titles in 1 Peter 2:9–10?",
        options: [
          "Leviticus 11 dietary boundaries, Deuteronomy 20 warfare rules, and Proverbs 31 household portraits",
          "Genesis 11 Babel dispersion, Ruth 4 kinsman-redeemer statute, and Esther 8 royal decree narratives",
          "Exodus 19:5–6 royal priesthood, Isaiah 43:20–21 praise calling, and Hosea 2:23 mercy reversal",
          "Numbers 22 Balaam blessings, 1 Kings 6 cedar dimensions, and Ecclesiastes 3 seasonal reflections",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Exod 19:5–6; Isa 43:20–21; Hos 2:23",
        explanation:
          "Peter weaves Torah and Prophets seamlessly—Exod 19:5–6 (kingdom of priests/treasured possession), Isa 43:20–21 (chosen to proclaim praise), and Hos 2:23 ('My people' / mercy)—to extend Israel's treasured calling outward to every mercy-rescued believer.",
      },
      {
        prompt:
          "What grammatical purpose clause (hopōs) governs all four lofty honors bestowed in 1 Peter 2:9?",
        options: [
          "So believers may proclaim the excellencies of Him who called them from darkness into marvelous light",
          "So marginalized believers may claim civic precedence over unbelieving neighbors in Asia Minor",
          "So Gentile assemblies may supersede ethnic Israel outside God's original covenant compassion",
          "So vulnerable churches may retreat quietly until imperial rulers endorse Christian worship",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Isa 43:21",
        explanation:
          "Every covenant title serves outward doxology and witness (exangeilēte, G1804, NT hapax)—privilege always turns into proclamation of God's rescuing light.",
      },
    ],
    reflectionPrompt:
      "If you stepped into tomorrow morning genuinely viewing yourself as a living stone and a royal priest carrying marvelous light into dark rooms, what one interaction would change?",
  },

  "sch-1john-4-hilasmos": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over four incandescent verses (1 John 4:7–10) where a single definite article guards God's identity as love and the noun hilasmos flips ancient sacrifice completely upside down.",
    discoveryHook:
      "Across the ancient Mediterranean, fearful humans dragged sheep, incense, and coin to marble temple steps hoping to calm irritated deities into being merciful. In four short verses, the aging apostle John turns that entire religious universe 180 degrees upside down. God never started loving us because Jesus stepped in front of His anger; God sent His unique Son as the hilasmos ('atoning sacrifice') precisely because He IS love—making the cross the blazing proof of eternal love, never the bribe that purchased it.",
    wordUnpacking: [
      {
        heading: "Ho Theos Agapē Estin: Why Grammar Forbids 'Love Is God'",
        originalScript: "ὁ θεὸς ἀγάπη ἐστίν",
        dir: "ltr",
        translit: "ho theos agapē estin",
        strongs: "G26",
        lens: "grammar",
        body: "Read the tiny article right before God in v. 8: ho theos carries the definite article, while agapē (G26, 'self-giving love') stands anarthrous (without an article). In Greek equative clauses, that marks ho theos decisively as the subject and agapē as the defining predicate noun. You cannot flip the sentence backwards into 'love is God'—which would turn an abstract human feeling into our supreme deity and let culture redefine God to fit its moods. Instead, the living Creator defines authentic love; every genuine love flows downward from His eternal character (v. 7).",
      },
      {
        heading: "Apesteilen & Monogenēs: Decisive Sending of the Unique Son",
        originalScript: "ἀπέστειλεν ὁ θεὸς τὸν υἱὸν αὐτοῦ τὸν μονογενῆ",
        dir: "ltr",
        translit: "apesteilen ho theos ton huion autou ton monogenē",
        strongs: "G3439",
        lens: "grammar",
        body: "Watch the decisive aorist verb apesteilen ('sent,' G649) repeat like a drumbeat in both v. 9 and v. 10—anchored in a real historical mission, not a vague myth. Whom did the Father send? His monogenēs Son (G3439). Often rendered 'only begotten,' modern lexical work clarifies monogenēs blends monos ('one/only') + genos ('kind/lineage,' NOT gennaō 'beget'!)—meaning 'unique, one-of-a-kind, irreplaceable' (note Heb 11:17 calls Isaac Abraham's monogenēs even though Ishmael was born earlier!). That makes the cost of sending staggeringly personal: God did not spare a replaceable envoy; He sent His sole irreplaceable Son.",
      },
      {
        heading: "Hilasmos vs. Hilastērion: Honoring Both Expiation and Propitiation",
        originalScript: "ἱλασμὸν περὶ τῶν ἁμαρτιῶν ἡμῶν",
        dir: "ltr",
        translit: "hilasmon peri tōn hamartiōn hēmōn",
        strongs: "G2434",
        lens: "canonical-echo",
        body: "Occurring only twice in the entire New Testament (here and 1 John 2:2), hilasmos (G2434) sits beside its cousin hilastērion (G2435, the golden 'mercy seat / place of atonement' in Rom 3:25 and Heb 9:5 LXX). Scholars have famously debated the word's emphasis: C.H. Dodd stressed 'expiation' (removing sin's defilement), while Leon Morris underscored 'propitiation' (satisfying/turning aside righteous divine wrath against evil). Read honestly inside Scripture's full canon (Rom 1:18; 3:25; Lev 16), hilasmos embraces both—while utterly demolishing pagan appeasement! God Himself does not wait reluctantly to be calmed; His own holy love supplies the sacrifice absorbing judgment and erasing guilt.",
      },
      {
        heading: "Ouch Hoti Hēmeis ... All' Hoti Autos: Love's Eternal Direction",
        originalScript: "οὐχ ὅτι ἡμεῖς ... ἀλλ’ ὅτι αὐτὸς ἠγάπησεν",
        dir: "ltr",
        translit: "ouch hoti hēmeis ... all' hoti autos ēgapēsen",
        strongs: "G649",
        lens: "structure",
        body: "Verse 10 puts an exclamation mark beneath the entire argument with a razor-sharp antithetical parallel: 'NOT that we (ouch hoti hēmeis) loved God, BUT that He Himself (all' hoti autos) loved us and sent (apesteilen, G649) His Son.' Notice the personal pronoun autos adds emphatic weight, and the purpose clause closing v. 9—'that we might live (zēsōmen) through Him'—reveals love's final destination: rescuing dead hearts back into vibrant, eternal communion with the Father.",
      },
    ],
    companionScriptures: [
      {
        ref: "Romans 3:24–26",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 24,
        endVerse: 26,
        role: "Mercy-Seat Cousin",
        insight:
          "Uses hilastērion (the golden lid of the Ark) to confirm Paul and John agree completely: God Himself presents Christ to uphold both His justice and His justifying mercy.",
      },
      {
        ref: "1 John 2:1–2",
        bookCode: "1JN",
        chapter: 2,
        startVerse: 1,
        endVerse: 2,
        role: "Sole NT Parallel",
        insight:
          "The only other NT occurrence of hilasmos—showing Jesus serves as both our Advocate before the Father and the global atoning sacrifice.",
      },
      {
        ref: "John 3:16–17",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 16,
        endVerse: 17,
        role: "Gospel Twin",
        insight:
          "Pairs the exact same trio—God's love, monogenēs Son, and decisive sending—proving the cross springs directly from the Father's saving initiative.",
      },
      {
        ref: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        role: "Covenant Name",
        insight:
          "Yahweh proclaims He is 'compassionate and gracious, abounding in steadfast love' yet never leaves the guilty unpunished—the tension resolved only in the hilasmos cross.",
      },
    ],
    ancientWorldDepth: {
      headline: "Subverting Temple Appeasement in First-Century Ephesus",
      body: "John wrote his first epistle likely from Ephesus—home to the colossal temple of Artemis, one of the Seven Wonders of the Ancient World, and surrounded by countless civic altars burning votive sacrifices to bribe fickle gods into sparing harvests, sailors, or sick children. Even within emerging church circles, early proto-Gnostic voices denied that Christ came in real suffering flesh (4:2–3). John answers both errors simultaneously: real divine love is neither detached spiritual theory nor pagan appeasement—it steps physically into history, suffers in real flesh, and pays the hilasmos cost itself.",
    },
    faithSignificance: {
      headline: "The Cross Never Persuaded God to Love You—It Proves He Always Did",
      gospelConnection:
        "1 John 4:9–10 destroys every caricature that pits a stern, reluctant Father against a gentle, rescuing Son. Love originated in the Father's heart (v. 8), drove the historical sending of His one-of-a-kind Son (v. 9), and absorbed holy justice inside the hilasmos (v. 10) so dead sinners could live forever.",
      whyItMatters:
        "Subtle legalism makes us treat love like a contract we must initiate first—'if I clean myself up and love God fervently enough, maybe He will smile back.' Reading 'not that we loved God, but that He loved us first' permanently reverses spiritual gravity: our love is always an echo, never the opening note.",
      livingApplication:
        "Notice how v. 7 and v. 11 frame this towering theology right inside ordinary relationships: 'if God so loved us, we also ought to love one another.' Who in your circle feels hard to love first today? Choose one quiet act of initiative mirroring the Father who never waited for your perfection.",
    },
    godCharacterRecap: {
      headline: "God Didn't Start Loving Because of Calvary—He Sent Calvary Because He IS Love.",
      attributes: ["Essence of Love", "First Initiator", "Sender of the Son", "Atoning Sacrifice"],
      summary:
        "Protected by a single definite article in v. 8 and unveiled through hilasmos in v. 10, 1 John 4:7–10 holds God's holy justice and self-giving initiative in radiant harmony.",
    },
    quiz: [
      {
        prompt:
          "Why does Greek grammar in 1 John 4:8 (ho theos agapē estin) prevent reversing the statement into 'love is God'?",
        options: [
          "Because the clause drops its linking verb and operates purely as an acclamatory liturgical exclamation",
          "Because only ho theos carries the article, marking God as subject and agapē as defining predicate",
          "Because agapē stands plural in early papyri, identifying diverse expressions of human covenant affection",
          "Because John restricts agapē solely to internal relationships forged among the original twelve apostles",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "1 Jn 4:7–8",
        explanation:
          "The definite article locks God (ho theos) as the sovereign subject defining true love (agapē, G26)—so love never gets redefined into whatever a culture desires.",
      },
      {
        prompt:
          "How does 1 John 4:10 hold together expiation and propitiation inside hilasmos (G2434) while completely overturning pagan sacrifice?",
        options: [
          "By implying moral evil incurs no judicial penalty and therefore needs only warm reassurance of acceptance",
          "By portraying human devotion and votive offerings as the trigger persuading a reluctant deity to relent",
          "By depicting the Son as an incorporeal angelic envoy shielded from authentic bodily suffering and death",
          "By showing God Himself supplies the sacrifice in love, removing guilt and turning aside righteous wrath",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Rom 3:24–26; Exod 34:6–7",
        explanation:
          "Unlike pagan appeasement from below, the Father's own love supplies the hilasmos (G2434), uniting holy justice (propitiation) and merciful forgiveness (expiation) at the cross.",
      },
      {
        prompt:
          "What precise nuance do Hebrews 11:17 and Greek etymology confirm for monogenēs (G3439) in 1 John 4:9?",
        options: [
          "That the Son is a favored prophetic messenger elevated from among created heavenly council members",
          "That the Son originated biologically within historical time exclusively at His nativity in Bethlehem",
          "That the Son is unique and one-of-a-kind, underscoring the incomparable cost of the Father sending Him",
          "That the Son shares moral alignment with the Father while lacking any unique ontological relationship",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Jn 3:16; Heb 11:17",
        explanation:
          "Derived from monos + genos ('one of a kind,' G3439—as Heb 11:17 calls Isaac Abraham's monogenēs even though Ishmael existed), monogenēs spotlights the Son's incomparable, irreplaceable relationship to the Father.",
      },
    ],
    reflectionPrompt:
      "What pressure lifts off your heart—and what courage wakes up in your relationships—when you truly believe 'not that we loved God, but that He loved us first'?",
  },
};
