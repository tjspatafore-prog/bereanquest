import type { ScholarDeepUpgrade } from "./types";

/**
 * Master Scholar Deep Exegesis Upgrades — Era 12 (Revelation) & Era 13 (Cross-Canonical Capstones)
 * 14 landmark studies upgraded to the 6-part deep exegesis blueprint:
 * micro-zoom / macro-context framing, word-by-word Hebrew, Aramaic & Greek unpacking,
 * inline companion BSB Scriptures, ANE & manuscript depth, Christian faith synthesis,
 * and 3-question synthesis assessments.
 */
export const SCHOLAR_DEEP_ERA_12_13: Record<string, ScholarDeepUpgrade> = {
  "sch-rev-1-pantokrator": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger over the five opening verses of John's epistolary greeting in Revelation 1:4–8 because a single deliberate break in Greek case grammar unveils God's unbending covenant identity.",
    discoveryHook:
      "Any first-year Greek student knows that the preposition apo ('from') strictly demands the genitive case. In Revelation 1:4, John proves he knows that rule—using the proper genitive twice in the very same sentence—yet right between them he breaks syntax wide open with the nominative: 'from ho ōn, the I AM.' Grammar itself is forced to kneel before the unchanging Name of Exodus 3:14, immediately paired with Pantokratōr, the Almighty who refuses to bend beneath Roman emperors.",
    wordUnpacking: [
      {
        heading: "Apo Ho Ōn — The Intentional Solecism",
        originalScript: "ἀπὸ ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος",
        dir: "ltr",
        translit: "apo ho ōn kai ho ēn kai ho erchomenos",
        strongs: "G1510",
        lens: "grammar",
        body: "Right after ἀπό (G575, 'from'), standard Koine requires τοῦ ὄντος—exactly the correction later minuscule scribes tried to make. Yet John keeps the nominative phrase verbatim from LXX Exodus 3:14 ('I AM ὁ ὤν'), freezing God's Name as indeclinable. We know this is reverence rather than clumsy Greek because John uses flawless genitive endings immediately after ἀπό for both 'the seven spirits' and 'Jesus Christ.' Even more strikingly, instead of writing 'who will be' (esomenos), John chooses ὁ ἐρχόμενος (G2064, 'who is coming'): God's eternity is not static permanence, but a living Lord striding straight toward history.",
      },
      {
        heading: "Pantokratōr — YHWH of Hosts in Greek Clothing",
        originalScript: "παντοκράτωρ",
        dir: "ltr",
        translit: "Pantokratōr",
        strongs: "G3841",
        lens: "canonical-echo",
        body: "In the Septuagint, παντοκράτωρ ('All-Ruler, Almighty') translates Israel's battle-cry titles YHWH Ṣǝḇāʾôṯ ('LORD of Hosts') and ʾĒl Šadday. Outside Revelation, the entire New Testament uses it only once (2 Cor 6:18); inside Revelation, it rings out nine times like a brass bell. For small house-churches living in the shadow of Caesar's marble temples and economic pressure, hearing 'Pantokratōr' reminded them that Rome holds borrowed police power while God alone grips the whole cosmos.",
      },
      {
        heading: "Agapōnti & Lysanti — Present Love, Completed Freedom",
        originalScript: "τῷ ἀγαπῶντι ἡμᾶς καὶ λύσαντι",
        dir: "ltr",
        translit: "tō agapōnti hēmas kai lysanti",
        strongs: "G3089",
        lens: "grammar",
        body: "Watch the verb tenses collide in verse 5. First comes a present active participle, ἀγαπῶντι ('to the One who loves us'—unbroken, right this moment). Second comes an aorist participle, λύσαντι ('who freed/loosed us' from our sins by His blood—decisive, once-for-all rescue; note the famous variant lousanti, 'washed,' G3068, in Byzantine copies, though early witnesses favor lysanti). Notice the gospel order: unshakeable present love drives completed liberation, turning rescued sinners into a kingdom of priests (v. 6).",
      },
      {
        heading: "Alpha & Omega — Totality of First and Last",
        originalScript: "τὸ Ἄλφα καὶ τὸ Ὦ",
        dir: "ltr",
        translit: "to Alpha kai to Ō",
        strongs: "G5598",
        lens: "structure",
        body: "Verse 8 closes the opening frame as the Lord God claims the first and last letters of the Greek alphabet (Alpha, G1, and Omega, G5598)—echoing Isaiah's 'I am the first and I am the last' (Isa 44:6). Grammatically, this merism sweeps up everything in between, claiming authorship of every syllable in human history. Canonically, it opens a breathtaking bookend: by Revelation 22:13, the risen Jesus Himself claims those exact Alpha-and-Omega words, placing Father and Son within the single undivided identity of YHWH.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 3:13–15",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 13,
        endVerse: 15,
        role: "Burning Bush Root",
        insight:
          "The LXX renders God's covenant declaration as ho ōn ('the One who is')—the exact uninflected phrase John lifts straight behind apo in Rev 1:4.",
      },
      {
        ref: "Isaiah 44:6",
        bookCode: "ISA",
        chapter: 44,
        startVerse: 6,
        endVerse: 6,
        role: "First & Last Claim",
        insight:
          "YHWH declares Himself 'the first and the last; besides Me there is no God'—the direct Old Testament background for Rev 1:8's Alpha and Omega.",
      },
      {
        ref: "Revelation 22:12–13",
        bookCode: "REV",
        chapter: 22,
        startVerse: 12,
        endVerse: 13,
        role: "Christological Bookend",
        insight:
          "At the canon's close, Jesus speaks the identical self-title 'Alpha and Omega, the First and the Last, the Beginning and the End'—unmistakably sharing God's divine name.",
      },
    ],
    ancientWorldDepth: {
      headline: "Unbending Grammar Against an Empire of Divinized Emperors",
      body: "Written from exile on Patmos around AD 95, Revelation addressed seven vulnerable churches in Roman Asia where civic life revolved around the imperial cult. Cities competed fiercely for temples honoring Rome and Caesar as sōtēr ('savior') and kyrios ('lord'). John's greeting echoes standard Hellenistic epistles ('Grace and peace'), yet immediately subverts imperial propaganda: true grace and peace flow not from the Pax Romana, but from an indeclinable God whose name literally refuses to inflect for human syntax. The manuscript tradition confirms the shock—early uncials (א, A, C) fiercely preserve the awkward apo ho ōn, while later copyists instinctively smoothed it out, unwittingly erasing John's sharpest theological fingerprint.",
    },
    faithSignificance: {
      headline: "The Almighty Who Refuses to Bend Still Loves You in the Present Tense",
      gospelConnection:
        "If Pantokratōr stood alone, raw sovereignty could feel crushing. Instead, John fuses the unbendable I AM directly to Christ's present-tense love (agapōnti) and blood-bought liberation (lysanti), then seats freed believers as a royal priesthood under the Alpha and Omega who holds both origin and finish line.",
      whyItMatters:
        "Fear expands whenever we imagine earthly powers—markets, governments, diagnoses, or old failures—writing the final word over our future. Revelation 1:4–8 insists that the unchanging God does not adjust His character to match shifting headlines, and He is actively coming (ho erchomenos) to set every wrong straight.",
      livingApplication:
        "Whenever anxiety whispers that you are stuck in yesterday's failures, read Revelation 1:5 aloud and distinguish its two verbs: He freed you once for all in the past, and He actively loves you right now. Walk into today as someone already released from captivity into royal priestly service.",
    },
    godCharacterRecap: {
      headline: "The Unbending 'I AM' Holds All History Inside Present-Tense Love.",
      attributes: ["Unchanging I AM", "All-Ruling Pantokratōr", "Presently Loving", "Ever-Coming King"],
      summary:
        "John breaks Greek grammar rather than let God's name bend under Caesar—revealing an Almighty who presently loves and decisively frees His people.",
    },
    quiz: [
      {
        prompt:
          "How do textual scholars know John's nominative phrase apo ho ōn in Revelation 1:4 is an intentional theological tribute rather than poor Greek?",
        options: [
          "Because standard lexicons routinely permit apo with nominative nouns",
          "Because John uses proper genitives right afterward, showing he froze Exodus 3:14's Name deliberately",
          "Because Byzantine minuscules kept the nominative without smoothing it",
          "Because patristic evidence proves Revelation was translated hastily into Greek from a lost Latin original",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Rev 1:4; Exod 3:14",
        explanation:
          "By the principle of the harder reading and John's own correct genitives right after it ('from the seven spirits... Jesus Christ'), apo ho ōn deliberately preserves LXX Exod 3:14 as an uninflected sacred Name.",
      },
      {
        prompt:
          "What subtle nuance separates John's third divine descriptor, ho erchomenos, from a standard future participle meaning 'who will be'?",
        options: [
          "It frames God's eternity dynamically as personal arrival, the One actively coming into history",
          "It confines God's future reign strictly to heavenly angelic assemblies apart from visible earth today",
          "It implies God began exercising sovereign authority only after creation emerged",
          "It renders redemption's timing contingent upon gradual Roman imperial reform",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Rev 1:4, 7–8",
        explanation:
          "Instead of esomenos ('will be'), John writes ho erchomenos (G2064, 'who is coming'), fusing timeless deity with imminent redemptive arrival.",
      },
      {
        prompt:
          "How does Revelation 1:5 balance present assurance with past accomplishment in describing Jesus' work for believers?",
        options: [
          "Past covenant affection coupled with a deferred promise to grant complete pardon after final judgment",
          "Provisional grace extended conditionally after believers achieve steady moral purification through trial",
          "Continuous present-tense love anchored to once-for-all completed freedom accomplished by Christ's blood",
          "An initial historical acquittal that gradually requires annual liturgical renewal to remain fully secure",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Rev 1:5–6",
        explanation:
          "The present participle agapōnti expresses ongoing active love right now, paired with the aorist lysanti (G3089; note Byzantine variant lousanti 'washed') testifying to decisive liberation accomplished at the cross.",
      },
    ],
    reflectionPrompt:
      "Which earthly pressure makes you feel as though God bends to circumstances—and how does worshiping the unbending Pantokratōr who actively loves you reset your courage today?",
  },

  "sch-w7-rev-4-thronos": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step back across all eleven verses of Revelation 4 because this panoramic throne-room liturgy establishes the sovereign center from which every later seal, trumpet, and bowl must be read.",
    discoveryHook:
      "Before a single horseman rides or a single judgment trumpet sounds, John is called up through an open door to discover the quiet shock holding all of Revelation together. One Greek word—thronos ('throne')—strikes the page fourteen times in just eleven verses. The throne is not under construction, contested by rebels, or waiting for an election; it already stands unshaken, ringed by an emerald rainbow of covenant mercy while heaven's elders fling their own crowns across the glassy floor.",
    wordUnpacking: [
      {
        heading: "Thronos Ekeito — Already Standing Set",
        originalScript: "θρόνος ἔκειτο ἐν τῷ οὐρανῷ",
        dir: "ltr",
        translit: "thronos ekeito en tō ouranō",
        strongs: "G2362",
        lens: "structure",
        body: "Counting θρόνος ('throne,' G2362) across Revelation 4 reveals fourteen occurrences in eleven verses—and nearly fifty across the entire book. Watch the imperfect verb ἔκειτο (G2749, 'stood set'): it portrays an occupied seat already firmly fixed before John ever looked upward. Every chaotic scene from chapter 6 onward is deliberately placed underneath this immovable horizon so readers interpret earthly upheaval from the vantage point of heaven's stability, never upside down from human panic.",
      },
      {
        heading: "Iris — Covenant Mercy Wrapping the Throne",
        originalScript: "ἶρις κυκλόθεν τοῦ θρόνου",
        dir: "ltr",
        translit: "iris kyklothen tou thronou",
        strongs: "G2463",
        lens: "canonical-echo",
        body: "Flashes of lightning and peals of thunder announce Sinai-scale holiness (v. 5; cf. Exod 19:16), yet before a single scroll opens, an emerald ἶρις ('rainbow,' G2463) completely encircles the throne. In Greek Genesis 9:13 and Ezekiel 1:28, the rainbow seals God's pledge never to let judgment swallow His creation. Placing mercy in a full circle around sovereignty ensures that even Revelation's fiercest justice operates strictly inside faithful covenant love.",
      },
      {
        heading: "Hagios, Hagios, Hagios — Superlative Holiness",
        originalScript: "ἅγιος ἅγιος ἅγιος κύριος ὁ θεὸς ὁ παντοκράτωρ",
        dir: "ltr",
        translit: "hagios hagios hagios kyrios ho theos ho pantokratōr",
        strongs: "G40",
        lens: "canonical-echo",
        body: "Biblical Hebrew lacks a suffix for '-est' superlatives, so prophets repeat words for emphasis; here ἅγιος ('holy,' G40) echoes three times verbatim from Isaiah 6:3—the only divine attribute in Scripture elevated to a triple crescendo. Notice how John modifies Isaiah's ending: instead of 'the whole earth is full of His glory,' the four living creatures praise the 'Lord God Almighty, who was and is and is to come,' reminding exiled readers that Isaiah's glorious King actively marches toward visible global renewal.",
      },
      {
        heading: "Balousin Tous Stephanous — Flinging Down Borrowed Crowns",
        originalScript: "βαλοῦσιν τοὺς στεφάνους αὐτῶν",
        dir: "ltr",
        translit: "balousin tous stephanous autōn",
        strongs: "G4735",
        lens: "grammar",
        body: "The twenty-four elders—widely understood to represent the unified twelve tribes of Israel and twelve apostles of the Lamb—wear golden στέφανοι (G4735, victor's wreaths, distinct from royal diadēmata). Yet the moment praise erupts, they cast (βαλοῦσιν, G906—literally 'throw/fling') those trophies before the throne. True glory never hoards applause; in verse 11 they reclaim the title 'our Lord and our God' exclusively for the Creator because He willed all things into existence.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 6:1–4",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 1,
        endVerse: 4,
        role: "Throne-Room Prototype",
        insight:
          "Isaiah's vision of the lofty throne, winged seraphim, and triple 'Holy, holy, holy' forms the liturgical backbone John adapts and expands for the whole cosmos.",
      },
      {
        ref: "Ezekiel 1:26–28",
        bookCode: "EZK",
        chapter: 1,
        startVerse: 26,
        endVerse: 28,
        role: "Rainbow & Glory",
        insight:
          "Ezekiel likewise sees a sapphire-bright throne encircled by a rainbow-like radiance—assuring exiles by Babylon's canal that God's throne moves unshaken.",
      },
      {
        ref: "Genesis 9:12–16",
        bookCode: "GEN",
        chapter: 9,
        startVerse: 12,
        endVerse: 16,
        role: "Covenant Bow",
        insight:
          "The original rainbow sign pledges that God remembers His covenant with all living creatures, reframing Rev 4's emerald iris as unbroken mercy.",
      },
      {
        ref: "Psalm 47:7–9",
        bookCode: "PSA",
        chapter: 47,
        startVerse: 7,
        endVerse: 9,
        role: "Global Kingship",
        insight:
          "Celebrates God seated on His holy throne over all nations—calling earthly shields and rulers to acknowledge Him alone as supreme.",
      },
    ],
    ancientWorldDepth: {
      headline: "Reclaiming Caesar's Courtroom Language for the True Creator",
      body: "Roman historians such as Suetonius and Cassius Dio report that Emperor Domitian (AD 81–96) welcomed being addressed as Dominus et Deus Noster ('Our Lord and Our God') in official correspondence—though scholars note the slogan operated most strongly in sycophantic court circles rather than as a uniform empire-wide statute. Revelation 4:11 fires that exact formula back at heaven in Greek: ho kyrios kai ho theos hēmōn. Even the elders' act of casting wreaths before the throne mirrors real Greco-Roman diplomatic protocol, where conquered client kings surrendered golden crowns (aurum coronarium) to Caesar. Here, the heavenly liturgy strips imperial theater bare: only the Creator holds intrinsic worthiness (axios).",
    },
    faithSignificance: {
      headline: "Worship Does Not Escape Reality—It Anchors Us Inside the Truest Room in the Universe",
      gospelConnection:
        "Chapter 4 opens heaven's door with the Creator seated in breathtaking holiness, preparing the stage for chapter 5's startling revelation: the only One worthy to approach that throne and unseal history is the slaughtered Lamb. Holiness and sacrificial grace share the exact same center.",
      whyItMatters:
        "When we read news from ground level alone, empires look towering and righteousness looks fragile. Returning regularly to Revelation 4 re-centers perspective: the throne is occupied, covenant mercy frames power, and every earthly boast is temporary.",
      livingApplication:
        "Identify one 'crown'—a career title, reputation, accomplishment, or area of control—that you tend to clutch anxiously. In prayer today, deliberately cast it before the throne, acknowledging that your worth comes from the Creator rather than from holding onto applause.",
    },
    godCharacterRecap: {
      headline: "Before Any Storm Breaks on Earth, Heaven Reveals the Throne Is Occupied.",
      attributes: ["Firmly Enthroned", "Thrice Holy", "Mercy-Ringed", "Only Worthy Creator"],
      summary:
        "Repeating thronos fourteen times, Revelation 4 teaches believers to read every earthly crisis through the unshakable lens of God's mercy-framed sovereignty.",
    },
    quiz: [
      {
        prompt:
          "Why does Revelation 4 deliberately encircle the blazing, lightning-flashing throne with an emerald rainbow (iris)?",
        options: [
          "To mirror the emerald veil woven for Herod's Jerusalem sanctuary",
          "To depict angelic light signals during intervals of heavenly worship",
          "To signify the literal cessation of Mediterranean seasonal storms following the final judgment bowls",
          "To evoke Genesis 9 and Ezekiel 1:28, showing covenant mercy frames God's holiness and judgment",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Rev 4:3; Gen 9:13; Ezek 1:28",
        explanation:
          "The emerald rainbow (iris, G2463) recalls God's Noahic covenant pledge (Gen 9:13) and Ezekiel's vision of glory (Ezek 1:28), ensuring that every sovereign act unfolding in subsequent chapters rests within mercy.",
      },
      {
        prompt:
          "What political and cultural irony resonates in the elders' acclamation 'our Lord and our God' (Rev 4:11) combined with flinging their crowns?",
        options: [
          "It adapts a standard Hellenistic guild pledge recited at annual civic banquets throughout Roman Ephesus",
          "It reclaims imperial court language and client-king wreath homage exclusively for the true Creator",
          "It summons vulnerable Asian house churches to launch immediate armed insurrection against Rome's senate",
          "It reproduces the formal enthronement acclamation sung during Solomon's dedication of the first temple",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Rev 4:10–11",
        explanation:
          "Roman court flattery hailed Domitian as Dominus et Deus Noster while client rulers presented golden wreaths (aurum coronarium); Rev 4:10–11 returns both honorifics strictly to the Creator.",
      },
      {
        prompt:
          "What does the imperfect verb ekeito ('stood set') in Revelation 4:2 contribute alongside the fourteenfold repetition of thronos?",
        options: [
          "It stresses that God's throne was already firmly established and unshaken before any earthly crisis began",
          "It depicts a movable judgment seat assembled temporarily for the duration of John's vision",
          "It implies heavenly sovereignty awaits final ratification until the seventh sealed scroll opens before heaven",
          "It shifts narrative weight away from God's rule toward unpredictable imperial choices",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Rev 4:2",
        explanation:
          "Using imperfect ekeito (G2749) depicts settled, immovable authority already standing in place, teaching readers to interpret chapters 6–20 from heaven's throne (thronos, G2362) downward.",
      },
    ],
    reflectionPrompt:
      "What headline or personal worry currently feels larger than God's throne—and what shifts in your spirit when you picture it beneath the emerald-ringed seat of Revelation 4?",
  },

  "sch-w6-rev-5-arnion": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom directly into John's hear-then-see turning point in Revelation 5:5–14, where a slaughtered yet standing Lamb redefines omnipotence and shares the single throne-doxology of all creation.",
    discoveryHook:
      "John weeps bitterly because no creature across heaven or earth can break open history's sealed scroll. An elder comforts him with a roaring messianic announcement: 'The Lion of the tribe of Judah has conquered!' John turns to behold a fierce predator—and sees a little slaughtered Lamb standing upright right in the center of the throne. In one dazzling grammatical collision, the Bible redefines victory forever: God conquers not by shedding others' blood, but by pouring out His own.",
    wordUnpacking: [
      {
        heading: "Arnion — The Lamb Who Unseats Rome's Beasts",
        originalScript: "ἀρνίον",
        dir: "ltr",
        translit: "arnion",
        strongs: "G721",
        lens: "grammar",
        body: "Twenty-eight times in Revelation, Jesus is called ἀρνίον (G721), a noun originally diminutive ('little lamb') distinct from John 1:29's ἀμνός. While grammarians rightly note that Koine diminutives sometimes lost their strict 'tiny' force in everyday speech, John's deliberate choice contrasts hauntingly against the terrifying dragon and horned monsters of chapters 12–13. Yet this Lamb bears seven horns (complete omnipotent power) and seven eyes (the all-seeing Spirit of Zechariah 4:10)—meekness wearing 100 percent cosmic sovereignty.",
      },
      {
        heading: "Hestēkos Hōs Esphagmenon — Standing Alive, Permanently Scarred",
        originalScript: "ἑστηκὸς ὡς ἐσφαγμένον",
        dir: "ltr",
        translit: "hestēkos hōs esphagmenon",
        strongs: "G4969",
        lens: "grammar",
        body: "Verse 6 stages the most astonishing pair of participles in apocalyptic literature. First stands ἑστηκός (G2476, perfect active): the Lamb is alive and standing upright right in the throne's midst. Immediately beside it stands ὡς ἐσφαγμένον (G4969, perfect passive): 'as having been slaughtered.' Greek's perfect tense highlights a past event whose abiding results persist into the present. Calvary is not erased as an embarrassing memory once Easter dawns; the risen King carries His ransom marks forever.",
      },
      {
        heading: "Ēgorasas — Bought From Every Tribe",
        originalScript: "ἠγόρασας τῷ θεῷ ἐν τῷ αἵματί σου",
        dir: "ltr",
        translit: "ēgorasas tō theō en tō haimati sou",
        strongs: "G59",
        lens: "canonical-echo",
        body: "In the new song of verse 9, the elders acclaim Christ with ἀγοράζω (G59), the ordinary marketplace verb for purchasing goods or redeeming enslaved captives. Here His own blood is the ransom price paid to bring people 'out of every tribe and tongue and people and nation' back to God. Notice the famous textual nuance: early Codex A and 046 omit 'us' (ἡμᾶς), matching 'them' (αὐτούς) in v. 10, while Byzantine copies add 'us' for congregational singing—either way, the cross creates one multiethnic kingdom of priests.",
      },
      {
        heading: "Kai Tō Arniō — Shared Doxology of One God",
        originalScript: "τῷ καθημένῳ ἐπὶ τοῦ θρόνου καὶ τῷ ἀρνίῳ",
        dir: "ltr",
        translit: "tō kathēmenō epi tou thronou kai tō arniō",
        strongs: "G4352",
        lens: "structure",
        body: "Verse 12 pours a sevenfold symphony of perfection upon the Lamb (power, wealth, wisdom, strength, honor, glory, blessing—G1391). Then verse 13 widens the choir to every single creature in heaven, on earth, under the earth, and in the sea, directing identical, undivided worship (προσκυνέω, G4352) 'to Him who sits on the throne and to the Lamb.' For a strict first-century Jewish monotheist like John, nothing higher could ever be written: Jesus stands inside the unique glory belonging to the one true God alone.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 49:9–10",
        bookCode: "GEN",
        chapter: 49,
        startVerse: 9,
        endVerse: 10,
        role: "Lion of Judah",
        insight:
          "Jacob's dying blessing promises the royal scepter to Judah, the young lion—the exact prophecy John hears announced in Rev 5:5 before seeing the Lamb.",
      },
      {
        ref: "Isaiah 53:7",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 7,
        endVerse: 7,
        role: "Slaughtered Servant",
        insight:
          "The Suffering Servant goes silently like a lamb to the slaughter, fusing with Exodus 12's Passover blood to define what conquering actually looks like.",
      },
      {
        ref: "Zechariah 4:10",
        bookCode: "ZEC",
        chapter: 4,
        startVerse: 10,
        endVerse: 10,
        role: "Seven Eyes",
        insight:
          "The 'seven eyes of the LORD ranging throughout the whole earth' illuminate Rev 5:6, showing the Lamb possesses the omnipresent Spirit of YHWH.",
      },
      {
        ref: "John 20:27–28",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 27,
        endVerse: 28,
        role: "Wounds After Easter",
        insight:
          "Thomas touches the risen Christ's nail-scarred hands and pierced side—the earthly glimpse of Rev 5:6's forever-standing Lamb bearing His scars.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Seven-Sealed Roman Scroll and Subversive Victory",
      body: "In Roman jurisprudence, important wills and imperial deeds were sealed with seven wax impressions pressed by witnesses; the document could only take legal effect once an authorized heir broke every seal. Revelation 5 adapts that legal image to God's covenant plan for restoring creation—meaning history's scroll cannot advance until a worthy Redeemer claims the inheritance. Simultaneously, ancient Near Eastern empires flaunted lions, bulls, and eagles as royal crests of domination. John's hear-Lion / see-Lamb reversal permanently subverts imperial mythology: the world's true King wins absolute authority through self-sacrificing love.",
    },
    faithSignificance: {
      headline: "The Scars of Jesus Are Not Shamed History—They Are the Eternal Receipt of Your Freedom",
      gospelConnection:
        "Every line of Revelation 5 weaves cross, resurrection, and cosmic worship into a single tapestry. Because the Lamb stands alive bearing the marks of His slaughter, sin's debt stays visibly settled before heaven's throne, and the marketplace price (ēgorasas) has already purchased a global family of priests.",
      whyItMatters:
        "We instinctively expect God to solve brokenness by flexing loud power like a lion. Yet God reveals that His Lion-like strength *is* His Lamb-like self-giving love—giving hurting believers profound dignity when obedience looks weak in the eyes of the world.",
      livingApplication:
        "Next time you feel tempted to win an argument, silence a critic, or force control through harshness, pause at Revelation 5:6. Ask how the Lamb-King—omnipotent yet gentle, victorious through sacrifice—invites you to overcome evil with costly love today.",
    },
    godCharacterRecap: {
      headline: "The Slaughtered Lamb Stands Alive Forever—Worthy of Identical Worship With the Throne.",
      attributes: ["Conquering Lamb", "Forever Scarred", "Omnipotent Meekness", "Co-Worshiped King"],
      summary:
        "Every Hebrew root, Greek verb tense, and manuscript witness ultimately points to one breathless moment: falling beside all creation before the Lamb who was slain.",
    },
    quiz: [
      {
        prompt:
          "How do the two perfect participles in Revelation 5:6—hestēkos ('standing') and esphagmenon ('having been slain')—work together?",
        options: [
          "They indicate the Lamb alternates sequentially between phases of suffering and dominion across coming ages",
          "They suggest the risen Christ won victory purely in spiritual appearance without bodily physical resurrection",
          "They portray the risen Christ standing fully alive while permanently bearing the marks of His death",
          "They point forward to a still-future heavenly sacrifice awaiting fulfillment once the seven seals open",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Rev 5:6; John 20:27",
        explanation:
          "The perfect active hestēkos (G2476) affirms unbroken risen life, while the perfect passive esphagmenon (G4969) declares the ongoing, enduring reality of the cross's ransom marks.",
      },
      {
        prompt:
          "What textual variant appears in Revelation 5:9 between Codex A / NA28 and later Byzantine manuscripts?",
        options: [
          "Later copies replace blood with redemption price to soften sacrificial imagery",
          "Earlier uncials omit tribes and nations to align the hymn with Israel's census",
          "Codex A omits the reference to the Lamb from the opening line of the song",
          "Codex A omits us to match them in verse 10, while Byzantine copies add us for worship",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Rev 5:9–10",
        explanation:
          "External witness support (Codex A / 046 / NA28) and consistency with v. 10's third-person 'them' (autous) favor omitting hēmas ('us'), showing the elders celebrate the Lamb's universal purchase across every nation.",
      },
      {
        prompt:
          "Why is the closing doxology of Revelation 5:13 such a landmark moment in biblical monotheism?",
        options: [
          "It elevates living creatures beside God as co-equal agents of creation",
          "Every creature gives identical, undivided worship to both the One on the throne and the Lamb",
          "It limits praise strictly to the crowned elders representing Israel",
          "It redirects all worship away from the Creator toward the vindicated endurance of faithful martyrs",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Rev 5:13; Isa 42:8",
        explanation:
          "For a devout Jewish apostle steeped in Isaiah's warning (Isa 42:8) that God shares His glory with no creature, directing cosmic proskynēsis (G4352) equally to God and the Lamb is an unmistakable claim of Christ's deity.",
      },
    ],
    reflectionPrompt:
      "Where in your life are you tempted to equate strength with forcing your way—rather than trusting the quiet, world-changing victory of the Lamb?",
  },

  "sch-w7-rev-7-skenosei": {
    scopeKind: "macro-context",
    scopeSummary:
      "We read the sweeping multitude scene of Revelation 7:9–17 as a panoramic New Exodus fulfillment where John's hear-then-see lens unites every nation under God's sheltering tabernacle.",
    discoveryHook:
      "Remember John's signature move in chapter 5—he heard a Lion and turned to see a Lamb? Just two chapters later, he pulls the exact same lens across the people of God. In 7:4, he hears a tightly numbered military census of 144,000 from Israel's tribes; in 7:9, he turns and sees an uncountable global throng waving festival palms in white robes. Then verse 15–17 bends every image into breathtaking tenderness: the Lamb becomes their Shepherd, and God pitches His own tent directly overhead to wipe every single tear dry.",
    wordUnpacking: [
      {
        heading: "Skēnōsei Ep' Autous — God's Permanent Tabernacle",
        originalScript: "σκηνώσει ἐπ’ αὐτούς",
        dir: "ltr",
        translit: "skēnōsei ep' autous",
        strongs: "G4637",
        lens: "canonical-echo",
        body: "The future verb σκηνώσει (G4637, 'will shelter/tabernacle over them') shares the exact root as John 1:14, where the eternal Word 'pitched His tent' (ἐσκήνωσεν) among us, and reaches back to Israel's wilderness miškān (Exod 25:8) and Isaiah 4:5–6's protective canopy. Here the verb takes the preposition ἐπί ('over'): God's presence does not merely dwell beside the crowd behind heavy curtains—it spreads like a sheltering pavilion right above them forever.",
      },
      {
        heading: "Eleukanan en tō Haimati — Washed White in Blood",
        originalScript: "ἐλεύκαναν αὐτὰς ἐν τῷ αἵματι",
        dir: "ltr",
        translit: "eleukanan autas en tō haimati",
        strongs: "G3021",
        lens: "grammar",
        body: "Every ancient fuller knew that red blood ruins white linen—it stains permanently. Yet Revelation 7:14 flips laundry physics upside down with λευκαίνω (G3021, 'bleach/make gleaming white') paired with αἷμα (G129, 'blood'). Notice the active responsibility held inside grace: 'they washed their robes'—not by earning perfection, but by actively plunging stained lives into the Lamb's finished sacrifice, echoing Exodus 19:10's consecration washed clean forever.",
      },
      {
        heading: "To Arnion Poimanei — The Lamb Who Shepherds",
        originalScript: "τὸ ἀρνίον ... ποιμανεῖ αὐτούς",
        dir: "ltr",
        translit: "to arnion ... poimanei autous",
        strongs: "G4165",
        lens: "structure",
        body: "In verse 17, apocalyptic imagery intentionally breaks biological logic: the Lamb (ἀρνίον, G721) becomes the Shepherd (ποιμανεῖ, G4165) guiding His flock to 'springs of living water.' Because He walked through slaughter as one of the sheep, He understands hunger, thirst, and scorching heat from the inside out—uniting Psalm 23's tender pastoral care with Isaiah 49:10's Second-Exodus return highway.",
      },
      {
        heading: "Exaleipsei Pan Dakryon — Every Single Tear Erased",
        originalScript: "ἐξαλείψει ὁ θεὸς πᾶν δάκρυον",
        dir: "ltr",
        translit: "exaleipsei ho theos pan dakryon",
        strongs: "G1813",
        lens: "canonical-echo",
        body: "The verb ἐξαλείφω (G1813) means 'wipe completely clean, blot out, erase'—the same word used for canceling a debt or scrubbing ink off papyrus. Notice the singular adjective πᾶν ('every single tear,' δάκρυον, G1144), adapting Isaiah 25:8's promise from God's victory banquet. Heaven does not issue a cold command to toughen up and stop weeping; God Himself stoops personally to wipe away every trace of sorrow one eye at a time.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 49:9–10",
        bookCode: "ISA",
        chapter: 49,
        startVerse: 9,
        endVerse: 10,
        role: "No Hunger or Heat",
        insight:
          "Isaiah's returning exiles 'will neither hunger nor thirst, nor will scorching heat strike them'—quoted directly behind Rev 7:16 as the multitude enters true rest.",
      },
      {
        ref: "Isaiah 25:6–8",
        bookCode: "ISA",
        chapter: 25,
        startVerse: 6,
        endVerse: 8,
        role: "Tears Wiped Away",
        insight:
          "After YHWH swallows up death forever on His mountain banquet, He wipes tears from every face—the tender climax woven into Rev 7:17.",
      },
      {
        ref: "John 1:14",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 14,
        role: "Shared Tent Verb",
        insight:
          "John's Gospel opens the Incarnation with eskēnōsen ('tabernacled among us'), preparing the permanent future tense skēnōsei in Revelation 7:15.",
      },
      {
        ref: "Genesis 12:2–3",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 2,
        endVerse: 3,
        role: "Abrahamic Goal",
        insight:
          "Every nation, tribe, people, and language standing together in Rev 7:9 marks the dazzling visual fulfillment of God's ancient promise to Abraham.",
      },
    ],
    ancientWorldDepth: {
      headline: "Sukkot Palm Branches and the Hear-Then-See Lens",
      body: "Waving palm branches (phoinikes, v. 9) evokes Israel's Feast of Tabernacles (Sukkot, Lev 23:40), the joyful autumn festival celebrating God sheltering His people in wilderness tents—and echoed at Jesus' triumphal entry into Jerusalem (John 12:13). Meanwhile, honest scholarship notes that faithful interpreters discuss how the heard 144,000 census (7:4, mirroring Numbers 1's military numbering as 12 × 12 × 1,000) relates to the seen multitude (7:9): many view them as two images of the single redeemed church (parallel to ch. 5's Lion/Lamb), while others distinguish a sealed Israelite witness band alongside the broader Gentile harvest. Either way, chapter 7 bursts past every ethnic wall into an unmistakable Sukkot choir of the nations.",
    },
    faithSignificance: {
      headline: "The God Who Pitched a Tent in Bethlehem Promises to Spread His Pavilion Over Every Tear",
      gospelConnection:
        "Salvation (sōtēria, G4991) in verse 10 belongs entirely 'to our God and to the Lamb.' Not one robe in that vast multitude was brightened by personal pride; every worshipper stands clean beneath God's sheltering tent strictly because the Lamb shed His blood and now shepherds them to living water.",
      whyItMatters:
        "Grief, displacement, and division often make the global church look fragile and fractured. Revelation 7:9–17 widens the lens so we remember our true family spans every tongue and skin tone—and guarantees that no honest tear shed in faithful endurance is ever forgotten or wasted.",
      livingApplication:
        "Intentionally pray by name today for believers from a culture, language, or nation far different from your own. Let Revelation 7:9 turn your heart toward the global family you will worship beside forever beneath the sheltering tent of the Lamb.",
    },
    godCharacterRecap: {
      headline: "Every Nation Stands Together Beneath the Tent of the Shepherd-Lamb Who Wipes Every Tear.",
      attributes: ["Nation-Gatherer", "Crimson-Whitener", "Tent-Sheltering", "Tear-Wiper"],
      summary:
        "Fusing Sukkot joy, Isaiah's Second Exodus, and John 1:14's tabernacle verb, Revelation 7 assures suffering saints of eternal shelter and personal consolation.",
    },
    quiz: [
      {
        prompt:
          "How does John's literary device in Revelation 7:4–9 echo the pattern he already established in Revelation 5:5–6?",
        options: [
          "John hears a symbolic announcement and turns to see its astonishing visual fulfillment in both scenes",
          "Both chapters share an identical numeric gematria sum derived from the Greek vowels naming the tribes",
          "In both scenes John remains shielded behind the open door before turning back toward earthly crisis",
          "Both passages draw exclusively on Proverbs wisdom imagery while avoiding allusions to Isaiah or Exodus",
        ],
        correctIndex: 0,
        kind: "hermeneutics",
        connectionRef: "Rev 5:5–6; 7:4–9",
        explanation:
          "The hear-then-see pairing (Lion/Lamb in ch. 5; 144,000/global multitude in ch. 7) is a signature apocalyptic lens in Revelation, holding continuity and surprise together.",
      },
      {
        prompt:
          "Which Old Testament festival best illuminates the crowd waving palm branches while God spreads His tent (skēnōsei) over them?",
        options: [
          "The solemn autumn fast of Yom Kippur emphasizing silence and sacrificial blood inside the veil",
          "The post-exilic feast of Purim celebrating providence and deliverance during the Persian dispersion",
          "The Feast of Tabernacles, commemorating God's wilderness shelter and anticipated harvest joy",
          "The Sabbatical Year release canceling outstanding agricultural debts across Israel's tribal allotments",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Rev 7:9, 15; Lev 23:40",
        explanation:
          "Palm branches paired with God pitching His tabernacle (skēnōsei, G4637) weave Sukkot's (Lev 23:40) wilderness shelter into the eternal feast of the nations.",
      },
      {
        prompt:
          "How does Revelation 7:16–17 seamlessly combine two distinct passages from Isaiah?",
        options: [
          "Isaiah 1 and Isaiah 66 rebuking hollow ritual divorced from justice",
          "Isaiah 6 and Isaiah 7 pairing vision with the Immanuel sign for Ahaz",
          "Isaiah 40 and Isaiah 45 mocking crafted wooden idol images",
          "Isaiah 49:10 on protection from hunger and heat with Isaiah 25:8 on wiping tears",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Isa 49:10; 25:8",
        explanation:
          "John fuses Isaiah's Second-Exodus journey protection (Isa 49:10, no hunger, thirst, or scorching heat) with his end-time mountain banquet victory over sorrow and death (Isa 25:8, every tear wiped away).",
      },
    ],
    reflectionPrompt:
      "Which sorrow or weariness do you most long to bring beneath God's sheltering tent—remembering that His own hand will wipe every single tear clean?",
  },

  "sch-w7-rev-13-gematria": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside three tightly packed verses—Revelation 13:16–18—to decode the historical gematria behind 666 and Papyrus 115's 616 while unmasking the beast's counterfeit mark.",
    discoveryHook:
      "For centuries, sensational charts turned Revelation 13:18 into guesswork about barcodes and microchips. Yet a breathtaking third-century papyrus fragment discovered at Oxyrhynchus (Papyrus 115) stops the guessing game cold: it reads 616 instead of 666! Why would two ancient copyists disagree by exactly fifty? Because in Hebrew gematria, spelling Greek 'Nerōn Kaisar' totals 666—and dropping one single final letter, the Hebrew nun worth 50, spells Latin 'Nero Caesar' for 616.",
    wordUnpacking: [
      {
        heading: "Charagma — Counterfeiting the Shema",
        originalScript: "χάραγμα ἐπὶ τῆς χειρὸς ... ἐπὶ τοῦ μετώπου",
        dir: "ltr",
        translit: "charagma epi tēs cheiros ... epi tou metōpou",
        strongs: "G5480",
        lens: "canonical-echo",
        body: "In Roman trade, χάραγμα (G5480) named an official engraved stamp, seal, or imperial coin-impression proving authenticity and loyalty. By placing it on the right hand and forehead, the beast runs a dark parody of Deuteronomy 6:8, where Israel bound God's Shema on hand (daily deeds) and forehead (loyalty of thought). Before warning against modern gadgets, the mark asks an ancient allegiance question: whose stamp governs your mind and your hands?",
      },
      {
        heading: "Psēphisatō — Calculate With Counting Pebbles",
        originalScript: "ὁ ἔχων νοῦν ψηφισάτω",
        dir: "ltr",
        translit: "ho echōn noun psēphisatō",
        strongs: "G5585",
        lens: "grammar",
        body: "Sharing its root with ψῆφος (counting pebble / white stone in Rev 2:17), the rare aorist imperative ψηφισάτω (G5585) means 'let the wise reader reckon/add up.' Both ancient Hebrews and Greeks lacked separate Arabic numerals, so alphabet letters doubled as numbers (isopsephy/gematria). Far from hiding an unsolvable riddle for the twenty-first century, John calls first-century believers endowed with wisdom (σοφία, G4678) to recognize the beast's familiar imperial name.",
      },
      {
        heading: "Arithmos Anthrōpou — Falling Short of Seven Three Times",
        originalScript: "ἀριθμὸς γὰρ ἀνθρώπου ἐστίν",
        dir: "ltr",
        translit: "arithmos gar anthrōpou estin",
        strongs: "G706",
        lens: "structure",
        body: "Whether translated 'a human number' or 'the number of a man' (ἀριθμός, G706), the phrase carries double weight. First, historical gematria targets a concrete tyrant: Hebrew נרון קסר (50+200+6+50+100+60+200) equals 666—and the defective spelling קסר without yod matches actual first-century Judean papyri from Wadi Murabba'at! Second, symbolically, seven signifies divine completeness, whereas triple six (6-6-6) depicts humanity striving to play God yet falling painfully short at every single digit.",
      },
      {
        heading: "Hypomonē — Wisdom Looks Like Patient Allegiance",
        originalScript: "ἡ ὑπομονὴ καὶ ἡ πίστις τῶν ἁγίων",
        dir: "ltr",
        translit: "hē hypomonē kai hē pistis tōn hagiōn",
        strongs: "G5281",
        lens: "canonical-echo",
        body: "Context right above our passage (v. 10) defines how God's people defeat the beast's economic squeeze: not panic charts or armed resistance, but ὑπομονή (G5281, steadfast endurance) and loyal faith. Notice how the beast's seal mimics God's own protective seal already stamped on believers' foreheads back in chapter 7:3 and 14:1. You resist the counterfeit mark primarily by bearing the true Name of the Lamb.",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 6:4–8",
        bookCode: "DEU",
        chapter: 6,
        startVerse: 4,
        endVerse: 8,
        role: "True Forehead & Hand",
        insight:
          "Commanding Israel to bind the Shema 'as a sign on your hand and between your eyes' exposes Rev 13:16's mark as a direct counterfeit of covenant allegiance.",
      },
      {
        ref: "Revelation 14:1",
        bookCode: "REV",
        chapter: 14,
        startVerse: 1,
        endVerse: 1,
        role: "True Counter-Seal",
        insight:
          "Immediately after the beast's mark, John reveals 144,000 standing with the Lamb bearing His Name and the Father's Name written on their foreheads.",
      },
      {
        ref: "Revelation 17:9–11",
        bookCode: "REV",
        chapter: 17,
        startVerse: 9,
        endVerse: 11,
        role: "Same Wisdom Cue",
        insight:
          "Echoes 'a mind with wisdom' to expose Rome's seven hills and returning-tyrant imagery—reinforcing the Nero-prototype pattern across persecuting empires.",
      },
    ],
    ancientWorldDepth: {
      headline: "Pompeii Graffiti, Papyrus 115, and Irenaeus on 666 vs. 616",
      body: "Letter-number riddles were wildly popular across the Roman Empire; an actual graffito preserved under volcanic ash in Pompeii jokes, 'I love her whose number is 545!' Even more striking is the manuscript trail of Revelation 13:18. While the strongest early witnesses (𝔓47, א, A, and NA28) read 666 (χξςʹ), Oxyrhynchus Papyrus 115 (P.Oxy. 4499, c. AD 300)—one of the oldest surviving copies of Revelation 13—agrees with Codex C in reading 616 (χιςʹ). Early church father Irenaeus (Against Heresies 5.30.1, c. AD 180) already discussed both variants. That exact 50-point difference provides remarkable forensic confirmation of Hebrew gematria: Greek Nerōn Kaisar (נרון קסר) sums to 666, whereas Latin Nero Caesar (נרו קסר, lacking the final nun = 50) sums precisely to 616. Honest scholars still hold both horizons together: Nero was the concrete historical prototype, and every coercive anti-Christ regime wearing Nero's ruthless spirit bears 666 until Christ returns.",
    },
    faithSignificance: {
      headline: "No Boasting Empire Can Ever Climb Past Six—Only the Lamb Bears Seven",
      gospelConnection:
        "Because Satan cannot invent new holiness, every beastly regime operates by parody: counterfeit trinity (dragon, sea beast, land beast), counterfeit resurrection, and counterfeit forehead seal. Yet 6-6-6 exposes the hollow ceiling of evil. Against that fragile empire stands the Lamb whose cross already broke sin's monopoly over human allegiance.",
      whyItMatters:
        "Sensational speculation turns Revelation 13 into paranoia, distracting believers from the daily quiet test it actually addresses: will we compromise integrity in our thoughts (forehead) and economic habits (right hand) just to stay comfortable inside a culture that mocks Christ?",
      livingApplication:
        "Ask yourself one grounded question today: where do cultural approval, financial security, or unspoken pressure quietly ask for my 'hand and forehead' allegiance? Re-anchor both your thinking and daily habits inside Deuteronomy 6's love for God.",
    },
    godCharacterRecap: {
      headline: "Every Beast Pretends to Be 7-7-7—Yet Never Rises Beyond 6-6-6.",
      attributes: ["Sevenfold Perfect", "Empire-Exposer", "Wisdom-Giver", "Shema-Owner"],
      summary:
        "Far from fueling panic, 666 and Papyrus 115's 616 expose coercive empires as doomed human counterfeits permanently falling short of God's glory.",
    },
    quiz: [
      {
        prompt:
          "How does the textual variant '616' preserved in Papyrus 115 (and noted by Irenaeus) actually strengthen the Hebrew gematria link to Nero Caesar?",
        options: [
          "It matches the consular year marking Nero's birth on Rome's Palatine",
          "Dropping final Hebrew nun worth 50 shifts Greek Neron Kaisar to Latin Nero Caesar, yielding 616",
          "It tells later readers to subtract fifty from modern economic figures",
          "It reproduces the total value of the Greek name Babylon spelled inversely according to rabbinic custom",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Rev 13:18",
        explanation:
          "Greek Nerōn Kaisar (נרון קסר) sums to 666, whereas Latin Nero Caesar (נרו קסר, omitting final nun = 50) yields 616—explaining why Papyrus 115, Codex C, and Irenaeus's note differ by exactly fifty.",
      },
      {
        prompt:
          "What Old Testament passage does the beast's mark on the right hand and forehead darkly parody?",
        options: [
          "Leviticus 19's covenant statute instructing landowners to leave harvest edges for vulnerable sojourners",
          "Numbers 1's wilderness census assigning military banner placements across the twelve tribes of Israel",
          "Exodus 12's Passover directive marking doorposts and lintels with blood against the passing destroyer",
          "Deuteronomy 6:8, binding the Shema on hand and forehead as total allegiance of action and thought",
        ],
        correctIndex: 3,
        kind: "typology",
        connectionRef: "Rev 13:16; Deut 6:8",
        explanation:
          "The beast's engraved stamp (charagma, G5480) mimics God's own covenant sign from the Shema (and Rev 7:3 / 14:1), demanding the loyalty of mind and daily work that belongs exclusively to God.",
      },
      {
        prompt:
          "Beyond its historical Nero gematria, what lasting theological meaning do scholars see in the triple-six figure ('a human number')?",
        options: [
          "Repeated falling short of seven, human power pretending to be divine yet failing at every digit",
          "A dualistic warning portraying material creation as permanently corrupt and incapable of final redemption",
          "A chronological cipher encoding the exact month inaugurating Christ's visible return",
          "A priestly formula calculating intercalary Sabbath leap years during Roman exile",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Rev 13:18",
        explanation:
          "Holding both historical prototype (Nero) and symbolic resonance (666 forever short of God's 777) keeps interpretation anchored and relevant across every generation.",
      },
    ],
    reflectionPrompt:
      "Where does everyday comfort or fear of losing out tempt you to give your 'thought' (forehead) or 'work' (right hand) to something smaller than the Lamb?",
  },

  "sch-w7-rev-15-song": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We zoom inside three luminous verses—Revelation 15:2–4—to hear how a mosaic of Old Testament psalms and Exodus deliverance fuses seamlessly into the Song of the Lamb.",
    discoveryHook:
      "Stop and notice what is strangely missing from the Song of Moses and the Lamb. Overcomers stand victorious above a fiery sea of glass holding harps, having just survived the terrifying beast of chapter 13—yet their victory anthem never mentions the beast's name once. Every single line locks eyes on God's great works, righteous ways, and unrivaled holiness, proving that Exodus 15's Red Sea rescue and Calvary's cross are not two separate stories, but two verses of one unbroken song.",
    wordUnpacking: [
      {
        heading: "Ōdēn Mōyseōs Kai Tou Arniou — One Shared Anthem",
        originalScript: "τὴν ᾠδὴν Μωϋσέως ... καὶ τὴν ᾠδὴν τοῦ ἀρνίου",
        dir: "ltr",
        translit: "tēn ōdēn Mōyseōs ... kai tēn ōdēn tou arniou",
        strongs: "G5603",
        lens: "canonical-echo",
        body: "John pairs two genitives under the same noun ᾠδή (G5603, 'song'): Moses' song beside the Red Sea (Exod 15) and the Lamb's song beside the fiery crystal sea. Crucially, honest exegesis notices that verses 3–4 do not quote Exodus 15 verbatim; instead, they weave an Old Testament mosaic pulling from Psalm 111:2, Deuteronomy 32:4, Jeremiah 10:7, and Psalm 86:9. That deliberate blending declares that the first Exodus under Moses always functioned as a rehearsal for the greater Exodus won by the Lamb.",
      },
      {
        heading: "Basileus Tōn Ethnōn — Rightful King of All Nations",
        originalScript: "ὁ βασιλεὺς τῶν ἐθνῶν",
        dir: "ltr",
        translit: "ho basileus tōn ethnōn",
        strongs: "G935",
        lens: "canonical-echo",
        body: "Calling God βασιλεύς (G935, 'King') of the nations (ἔθνη, echoing Jer 10:7)—with early manuscript variants reading 'ages' (αἰώνων) in א²/C—shatters every small tribal view of redemption. Israel's God was never merely a regional protector god competing beside Babylon's Marduk or Rome's Jupiter. Note how verse 4 unfolds that kingship into global mission: 'all nations will come and worship before You.'",
      },
      {
        heading: "Monos Hosios — Unrivaled Covenant Holiness",
        originalScript: "μόνος ὅσιος",
        dir: "ltr",
        translit: "monos hosios",
        strongs: "G3741",
        lens: "grammar",
        body: "Most Greek writers choose ἅγιος (hagios) for holiness; here John selects the far rarer ὅσιος (G3741), which highlights steadfast covenant loyalty, faithfulness, and uncorrupted goodness—applied directly to God only here and in Rev 16:5 in the entire New Testament (echoing LXX Deut 32:4 and Ps 86:9–10). Positioned at the exact pivot of the song's chiastic structure, 'You alone are holy!' grounds why every nation will willingly lay down idols and bow.",
      },
      {
        heading: "Ta Dikaiōmata — Revealed Righteous Judgments",
        originalScript: "τὰ δικαιώματά σου ἐφανερώθησαν",
        dir: "ltr",
        translit: "ta dikaiōmata sou ephanerōthēsan",
        strongs: "G1345",
        lens: "structure",
        body: "The closing line crowns the hymn with δικαίωμα (G1345), denoting both righteous decrees and visible acts of vindicating justice (the same plural noun used in Rev 19:8 for the Bride's radiant linen). Notice the aorist verb ἐφανερώθησαν ('have been revealed/brought to light'): evil's final collapse unmasks God's fairness before the whole universe, silencing every accusation that He neglected the weak.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 15:1–3",
        bookCode: "EXO",
        chapter: 15,
        startVerse: 1,
        endVerse: 3,
        role: "First Sea-Song",
        insight:
          "Standing safely past Egypt's drowned chariots, Moses and Israel sing Scripture's prototype victory hymn—mirrored visually at Rev 15's fiery sea of glass.",
      },
      {
        ref: "Psalm 86:8–10",
        bookCode: "PSA",
        chapter: 86,
        startVerse: 8,
        endVerse: 10,
        role: "Global Worship Echo",
        insight:
          "'All the nations You have made will come and worship before You, O Lord, and glorify Your name' supplies the exact missionary climax of Rev 15:4.",
      },
      {
        ref: "Jeremiah 10:6–7",
        bookCode: "JER",
        chapter: 10,
        startVerse: 6,
        endVerse: 7,
        role: "King of Nations",
        insight:
          "Jeremiah cries, 'Who would not fear You, O King of the nations?'—directly echoing the awe-filled rhetorical question pivoting Rev 15:3–4.",
      },
      {
        ref: "Deuteronomy 32:3–4",
        bookCode: "DEU",
        chapter: 32,
        startVerse: 3,
        endVerse: 4,
        role: "Song of Moses Root",
        insight:
          "Moses' second great song declares God's works perfect and all His ways just—woven straight into 'great and wonderful are Your works; just and true are Your ways.'",
      },
    ],
    ancientWorldDepth: {
      headline: "The Fiery Sea of Glass and Harps of God",
      body: "In Revelation 4:6, the glassy sea before God's throne looked serene and clear as crystal. By Revelation 15:2, that sea glows 'mixed with fire'—evoking both the burning pillar of glory guarding Israel's Red Sea crossing (Exod 14:24) and refining trial through which the martyrs overcame the beast. Notice their instruments: 'harps of God' (kitharas tou theou), echoing Levitical temple orchestras appointed by David (1 Chr 25:1–6). Standing beside the sea with harps fuses Miriam's Red Sea shoreline with Jerusalem's sanctuary—presenting the redeemed as a victorious choir of worshiping priests.",
    },
    faithSignificance: {
      headline: "True Victory Worship Does Not Obsess Over Evil—It Locks Eyes on God's Goodness",
      gospelConnection:
        "Because the Lamb accomplished the true Exodus through His own blood, Old Testament salvation and New Testament grace are never competing covenants. Every ancient believer who walked dry-shod through the Red Sea and every modern saint rescued from sin sings the exact same lyric of wonder: 'You alone are holy!'",
      whyItMatters:
        "Even inside spiritual battles, it is tempting to give darkness half the stage—rehearsing enemies, fears, and scandals endlessly. Revelation 15:3–4 models liberating sanity: after overcoming the beast, heaven does not sing a single word about the beast; it loses itself entirely in the character and righteous ways of God.",
      livingApplication:
        "Today, notice what takes up the soundtrack of your thoughts—frustrations and anxieties, or the works and ways of God. Turn one recurring worry into a deliberate praise echoing Psalm 86 and Revelation 15: 'Just and true are Your ways, King of the nations.'",
    },
    godCharacterRecap: {
      headline: "From Pharaoh's Chariots to the Beast's Fall, God's Rescued Always End Singing by the Sea.",
      attributes: ["Red-Sea Deliverer", "King of Nations", "Alone Holy (Hosios)", "Righteous Judge"],
      summary:
        "Uniting Moses' Exodus mosaic with the Lamb's greater rescue, Revelation 15:2–4 shows that both Testaments sing one unified anthem leading all nations to worship.",
    },
    quiz: [
      {
        prompt:
          "What notable fact about the lyrics of Revelation 15:3–4 highlights the unity of the Old and New Testaments?",
        options: [
          "The anthem mirrors Caesar's civic victory hymn verbatim to invert imperial propaganda through ironic parody",
          "It adapts a collection of Aramaic wisdom proverbs attributed in Second Temple tradition to King Solomon",
          "Its lyrics weave an Old Testament mosaic of hymns celebrating God's righteous works and global worship",
          "It limits participation strictly to Israel's remnant until all nations adopt Sinai's ritual calendar",
        ],
        correctIndex: 2,
        kind: "connection",
        connectionRef: "Rev 15:3–4; Ps 86:9; Jer 10:7",
        explanation:
          "Rather than copying Exod 15 verbatim, John blends Torah, Psalms, and Prophets (Deut 32:4, Ps 86:9, Ps 111:2, Jer 10:7) into one unified New-Exodus hymn anchored in Moses and fulfilled in the Lamb.",
      },
      {
        prompt:
          "What distinctive nuance does the rare Greek adjective hosios (G3741) carry at the pivot of Revelation 15:4 ('You alone are holy')?",
        options: [
          "Unwavering covenant loyalty, faithfulness, and uncorrupted goodness",
          "Strict ceremonial distance from ordinary food and daily labor",
          "Contemplative wisdom surpassing classical Hellenic schools",
          "Scrupulous precision observed during daily temple offerings",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Rev 15:4",
        explanation:
          "Applied to God only twice in the NT (Rev 15:4; 16:5), hosios (G3741) stresses faithful covenant goodness alongside transcendent holiness.",
      },
      {
        prompt:
          "What striking omission shapes the pastoral focus of the overcomers' victory song in Revelation 15:3–4?",
        options: [
          "It omits any reference to vindicating justice enacted on behalf of suffering communities across history",
          "It leaves unmentioned the prophetic expectation that Gentile nations will gather to worship before God",
          "It refrains from naming the Lamb directly in order to keep dramatic focus solely upon Moses' Red Sea song",
          "It never mentions the beast once, fixing attention solely on God's works, ways, holiness, and justice",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Rev 15:2–4",
        explanation:
          "Even right after celebrating victory over the beast, heaven's liturgy refuses to grant evil a single line, directing 100 percent of awe toward the Creator-King.",
      },
    ],
    reflectionPrompt:
      "What 'beast' or persistent stress has been monopolizing your mental playlist—and how would turning the lyric completely toward God's works and ways refresh your soul?",
  },

  "sch-rev-21-temple": {
    scopeKind: "macro-context",
    scopeSummary:
      "We survey Revelation 21:1–8 across the entire biblical arc because heaven descends to renew physical creation, uniting Eden, Sinai's tabernacle, and Ezekiel's temple-city forever.",
    discoveryHook:
      "Popular imagination often pictures salvation as leaving Earth behind to float forever among clouds. Revelation 21:1–8 gently turns that picture upside down. John never sees the redeemed soaring away to heaven; he watches the New Jerusalem coming down out of heaven so God can pitch His permanent tent right here on renewed earth. And the promise shouted from the throne is not 'I make all new things'—it is 'I make all things new.'",
    wordUnpacking: [
      {
        heading: "Kainos vs. Neos — Renewed Creation, Not Scrapped Matter",
        originalScript: "οὐρανὸν καινὸν καὶ γῆν καινήν",
        dir: "ltr",
        translit: "ouranon kainon kai gēn kainēn",
        strongs: "G2537",
        lens: "grammar",
        body: "While Greek καινός (G2537) and νέος sometimes overlap in everyday Koine, eschatological Scripture (echoing LXX Isaiah 65:17) leverages καινός to spotlight qualitative renewal and transformation rather than discarding creation as a failed prototype. Watch the word order of verse 5: ἰδοὺ καινὰ ποιῶ πάντα—'Behold, I am making all things new,' echoing Romans 8:21's groan for liberated creation. Notice also the vanishing sea (θάλασσα): in biblical poetry, the sea evokes untamed chaos, monsters, and John's lonely exile on Patmos.",
      },
      {
        heading: "Hē Skēnē Tou Theou — The Tabernacle Arc Completed",
        originalScript: "ἰδοὺ ἡ σκηνὴ τοῦ θεοῦ μετὰ τῶν ἀνθρώπων",
        dir: "ltr",
        translit: "idou hē skēnē tou theou meta tōn anthrōpōn",
        strongs: "G4633",
        lens: "canonical-echo",
        body: "The noun σκηνή (G4633, 'tent/tabernacle') seals a thread stretching across the whole Bible: God walked with humanity in Eden, camped behind curtains at Sinai (Exod 25:8), pitched His tent in human flesh (John 1:14), and now moves permanently into renewed creation. Catch the brilliant textual crux right after it: early uncials (א, A, NA28) read plural λαοὶ αὐτοῦ ('His peoples,' G2992) rather than singular 'people' (TR/Byz)—astonishingly widening Israel's classic covenant formula to embrace every redeemed culture!",
      },
      {
        heading: "Gegonan — It Is Done! History's Twin Echo",
        originalScript: "γέγοναν· ἐγώ εἰμι τὸ Ἄλφα καὶ τὸ Ὦ",
        dir: "ltr",
        translit: "gegonan; egō eimi to Alpha kai to Ō",
        strongs: "G1096",
        lens: "structure",
        body: "With the plural perfect γέγοναν (G1096, 'they are done / have come to pass!'), the One on the throne stamps finality across all of redemption—mirroring Jesus' victorious cry from the cross (tetelestai, John 19:30) and the seventh bowl (gegonen, Rev 16:17). Immediately He confirms 'write these words, for they are trustworthy and true' (v. 5), because tired hearts surrounded by funerals desperately need a written guarantee that death, mourning, crying, and pain are actually abolished.",
      },
      {
        heading: "Dōrean — Free Living Water at Creation's Goal",
        originalScript: "ἐγὼ τῷ διψῶντι δώσω ... δωρεάν",
        dir: "ltr",
        translit: "egō tō dipsōnti dōsō ... dōrean",
        strongs: "G1432",
        lens: "canonical-echo",
        body: "Reaching straight back to Isaiah 55:1 ('come, buy without money and without price'), verse 6 offers the spring of the water of life δωρεάν (G1432, 'freely, as a pure gift'). Notice the contrast with verse 8's sober warning: unrepentant hostility to God cannot survive inside holy light, yet every thirsty soul—regardless of past failure—receives inheritance as a beloved son or daughter ('I will be his God and he will be My child,' v. 7) strictly by gift.",
      },
    ],
    companionScriptures: [
      {
        ref: "Isaiah 65:17–19",
        bookCode: "ISA",
        chapter: 65,
        startVerse: 17,
        endVerse: 19,
        role: "New Heavens & Earth",
        insight:
          "Supplies both the phrase 'new heavens and a new earth' and the joyful promise that the sound of weeping and crying will never be heard again.",
      },
      {
        ref: "Romans 8:19–21",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 19,
        endVerse: 21,
        role: "Creation Liberated",
        insight:
          "Paul assures believers that creation itself will be freed from bondage to decay—confirming Rev 21's kainos vision of renewal rather than abandonment.",
      },
      {
        ref: "Revelation 21:16–22",
        bookCode: "REV",
        chapter: 21,
        startVerse: 16,
        endVerse: 22,
        role: "Cube-Shaped Sanctuary",
        insight:
          "Unveils the 12,000-stadia cube replicating Solomon's Holy of Holies (1 Kgs 6:20)—explaining why John sees no temple: God and the Lamb fill the entire city directly.",
      },
      {
        ref: "Isaiah 55:1",
        bookCode: "ISA",
        chapter: 55,
        startVerse: 1,
        endVerse: 1,
        role: "Free Water Invitation",
        insight:
          "Calls every thirsty person to drink freely without price—the exact promise answered by Rev 21:6's dōrean spring of living water.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Holy of Holies Stretched to 1,400 Miles",
      body: "Just past our passage, verses 15–22 complete the sanctuary mystery introduced in verse 3. Only one sacred room in the entire Old Testament formed a perfect cube: the inner Holy of Holies (20 × 20 × 20 cubits in Solomon's temple, 1 Kgs 6:20), entered once a year by a single high priest carrying blood behind a thick veil. John measures New Jerusalem at 12,000 stadia (~1,400 miles) long, wide, and high—a cosmic cube—and therefore exclaims, 'I saw no temple in the city!' The sanctuary veil tore open so wide that God's immediate presence now encompasses the entire cosmos, turning Ezekiel 40–48's vision into reality.",
    },
    faithSignificance: {
      headline: "Nothing Good Is Ever Lost in God's Economy—He Comes Down to Heal What Sin Broke",
      gospelConnection:
        "Good Friday paid the penalty that exiled humanity from Eden; Easter launched the firstfruits of kainos physical renewal; Revelation 21 finishes the move. The Alpha and Omega descends to wipe every tear and make His healed creation the everlasting home shared with His multiethnic family.",
      whyItMatters:
        "If we think Earth is disposable scrap headed for deletion, honest craftsmanship, environmental stewardship, art, justice, and bodily love feel pointless. Renewed-creation hope restores sacred dignity to every faithful labor performed in love, because the King will heal and glorify this world rather than forfeit it to decay.",
      livingApplication:
        "Name one ordinary act of faithful work, kindness, or creativity on your calendar this week. Offer it up not as throwaway busywork before escaping Earth, but as a small signpost pointing forward to the coming day when God makes all things kainos.",
    },
    godCharacterRecap: {
      headline: "The Alpha and Omega Moves Downstairs to Renew Every Broken Thing Forever.",
      attributes: ["All-Things Renewer", "Dwelling Tabernacle", "Tear-Eraser", "Free-Water Giver"],
      summary:
        "From Eden's light through John's incarnation tent to New Jerusalem's cube-city, God personally rescues physical creation and dwells with His peoples forever.",
    },
    quiz: [
      {
        prompt:
          "How does the choice of kainos (in 'all things new,' Rev 21:5) paired with Romans 8:21 shape our hope for physical creation?",
        options: [
          "It confirms material creation remains inherently flawed and souls will dwell disembodied apart from earth",
          "It indicates a temporary repair lasting merely until a subsequent cycle of cosmic decline repeats",
          "It suggests God replaces former creation and human memory entirely with an unrelated spiritual order",
          "It foregrounds qualitative renewal, showing God redeems and glorifies creation rather than abandoning it",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Rev 21:1, 5; Rom 8:21",
        explanation:
          "In eschatological usage (Isa 65:17 LXX; Rev 21:5), kainos (G2537) stresses transformed, renewed quality—rescuing the cosmos from decay (Rom 8:21) rather than discarding God's handiwork.",
      },
      {
        prompt:
          "Why is the plural reading laoi autou ('His peoples') found in Codex א and A at Revelation 21:3 so striking compared to the singular 'people' in later copies?",
        options: [
          "It implies Israel's unified covenant family fractures permanently into competing regional assemblies",
          "It suggests redeemed heavenly angels rather than diverse human nations constitute God's future dwelling",
          "It widens Israel's classic singular covenant formula to celebrate redeemed nations dwelling with God",
          "It reflects a minor grammatical slip repeated regularly across early uncial copies of Revelation",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "Rev 21:3",
        explanation:
          "Because scribes would naturally harmonize toward the familiar OT singular (e.g., Ezek 37:27), the harder plural laoi autou (G2992, Codex א, A, NA28) powerfully affirms multiethnic diversity inside the one covenant dwelling.",
      },
      {
        prompt:
          "What Old Testament architectural shape does the New Jerusalem replicate in Revelation 21:16, explaining why John sees no inner temple in v. 22?",
        options: [
          "A broad rectangular courtyard mirroring the outer Gentile perimeter",
          "A perfect cube matching the Holy of Holies, since the entire city IS God's direct dwelling",
          "A domed rotunda echoing classical Roman imperial architecture",
          "A stepped Mesopotamian ziggurat elevating sacred priestly chambers high above ordinary city streets",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "Rev 21:16, 22; 1 Kgs 6:20",
        explanation:
          "Only the Holy of Holies was cubed in OT architecture (1 Kgs 6:20); scaling it to 12,000 stadia cubed declares that separation is gone and God's presence fills the whole city.",
      },
    ],
    reflectionPrompt:
      "How does knowing God plans to renew—not trash—His beloved creation reshape how you treat your body, your daily work, and the world right outside your window?",
  },

  "sch-w7-rev-22-face": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We linger inside five breathtaking lines—Revelation 22:1–5—where the final chapter of Scripture systematically reverses Genesis 3's curse and grants Moses' Exodus 33 plea forever.",
    discoveryHook:
      "After 1,189 chapters of exile, tears, veils, and longing, the Bible arrives at a quiet river flowing straight out from the single throne of God and the Lamb. Every painful loss from Genesis 3 disappears without a trace: no curse remains, the tree of life blooms every single month, and redeemed servants receive what even Moses on Mount Sinai was told no mortal could survive—'and they will see His face.'",
    wordUnpacking: [
      {
        heading: "Pan Katathema — Eden's Ban Lifted Forever",
        originalScript: "καὶ πᾶν κατάθεμα οὐκ ἔσται ἔτι",
        dir: "ltr",
        translit: "kai pan katathema ouk estai eti",
        strongs: "G2652",
        lens: "canonical-echo",
        body: "This New Testament hapax legomenon—κατάθεμα (G2652, early uncial reading; Byzantine copies spell katanathema)—translates Zechariah 14:11's Hebrew חֵרֶם (ḥērem, 'thing devoted to the ban/curse'). Notice how cleanly Scripture closes its own circle: Genesis 3:17 pronounces the ground cursed because of rebellion, and Revelation 22:3 sweeps every remnant of that ban completely off the stage.",
      },
      {
        heading: "Eis Therapeian — Perpetual Wholeness for the Nations",
        originalScript: "τὰ φύλλα τοῦ ξύλου εἰς θεραπείαν τῶν ἐθνῶν",
        dir: "ltr",
        translit: "ta phylla tou xylou eis therapeian tōn ethnōn",
        strongs: "G2322",
        lens: "canonical-echo",
        body: "Adapted from Ezekiel 47:12, the tree of life straddles the crystal river bearing twelve monthly crops—and its leaves serve εἰς θεραπείαν (G2322, root of English 'therapy'). Carefully distinguish symbol from literal illness here: Revelation 21:4 already banished pain and death forever. Rather than implying sick citizens needing medicine, 'healing' portrays overflowing vitality, restored harmony, and perpetual health nourishing the once-fractured nations.",
      },
      {
        heading: "Opsontai to Prosōpon Autou — Moses' Plea Answered",
        originalScript: "καὶ ὄψονται τὸ πρόσωπον αὐτοῦ",
        dir: "ltr",
        translit: "kai opsontai to prosōpon autou",
        strongs: "G4383",
        lens: "structure",
        body: "When Moses begged to see God's glory in Exodus 33:18–20, YHWH sheltered him in a rock cleft because 'no one may see My face and live.' Here, ordinary redeemed servants enjoy the beatific vision directly: ὄψονται (G3708, 'they will behold') His πρόσωπον (G4383, 'face'), fulfilling the Aaronic blessing (Num 6:25) without shadows or parting veil. Immediately beside it shines His Name (ὄνομα, G3686) written across their foreheads—permanent ownership and unobstructed belonging.",
      },
      {
        heading: "Singular Autou — One Shared Throne of God and the Lamb",
        originalScript: "ὁ θρόνος τοῦ θεοῦ καὶ τοῦ ἀρνίου ... λατρεύσουσιν αὐτῷ",
        dir: "ltr",
        translit: "ho thronos tou theou kai tou arniou ... latreusousin autō",
        strongs: "G3000",
        lens: "grammar",
        body: "Watch the breathtaking grammar of verses 3–4. John names two distinct persons—'God and the Lamb'—sharing one singular throne, and then writes exclusively singular pronouns: His servants will worship/serve (λατρεύσουσιν, G3000, sacred priestly service!) Him (αὐτῷ), see His face (αὐτοῦ), and bear His name (αὐτοῦ). Also catch the joy in latreusousin: eternity is never bored idleness on clouds, but vibrant, fatigue-free creative worship and reigning (v. 5) forever.",
      },
    ],
    companionScriptures: [
      {
        ref: "Exodus 33:18–20",
        bookCode: "EXO",
        chapter: 33,
        startVerse: 18,
        endVerse: 20,
        role: "Unfulfilled Longing",
        insight:
          "Even Moses could only glimpse God's passing back from a cleft in the rock—making Rev 22:4's unveiled face-to-face communion the climax of human longing.",
      },
      {
        ref: "Zechariah 14:11",
        bookCode: "ZEC",
        chapter: 14,
        startVerse: 11,
        endVerse: 11,
        role: "End of the Ban",
        insight:
          "'There will never again be a curse/ban (ḥērem), and Jerusalem will dwell securely'—the exact prophecy John echoes through katathema in Rev 22:3.",
      },
      {
        ref: "Ezekiel 47:12",
        bookCode: "EZK",
        chapter: 47,
        startVerse: 12,
        endVerse: 12,
        role: "Monthly Fruit & Leaves",
        insight:
          "Trees lining the temple river yield fresh fruit every month with leaves for healing—transferred directly into the New Jerusalem's boulevard of life.",
      },
      {
        ref: "Numbers 6:24–26",
        bookCode: "NUM",
        chapter: 6,
        startVerse: 24,
        endVerse: 26,
        role: "Shining Face Blessing",
        insight:
          "The ancient priestly blessing praying for YHWH to make His face shine upon His people finds unbroken fulfillment when God Himself becomes their light forever.",
      },
    ],
    ancientWorldDepth: {
      headline: "Reversing Genesis 2–3 With Ezekiel's Temple River",
      body: "In the ancient Near East, royal gardens signaled divine sovereignty, fertility, and peace—flowing rivers watering fruitful orchards surrounding a palace-temple. Genesis 2 sets humanity inside exactly such a sanctuary-garden before rebellion brings banishment past the cherubim's flaming sword (Gen 3:24). Revelation 22:1–5 weaves Eden's tree and river directly into Ezekiel 47's expanding temple stream—now issuing from no stone altar, because the Lamb Himself anchors the headwaters. Even ancient scribal care shines in v. 3, where rare katathema (א, A, C) preserves Zechariah's exact ḥērem echo.",
    },
    faithSignificance: {
      headline: "What Sin Made Unbearable to Look Upon, the Lamb Turns Into Home Forever",
      gospelConnection:
        "Moses stood outside a veiled covenant where uncovered holiness consumed sinners; believers stand inside the Lamb's blood where the curse is dead, healing overflows, and the Father's smiling face welcomes us home as radiant light.",
      whyItMatters:
        "Many Christians secretly dread heaven as an endless, static church service. Revelation 22:3–5 shatters that caricature: joyful priestly service (latreusousin), abundant fruitfulness, healed relationships among nations, and purposeful reigning under the light of God's face await us.",
      livingApplication:
        "Pause for thirty unhurried seconds in silence before closing this study. Picture laying down every hidden shame before God's smiling face—living today as someone already welcomed toward the light of Revelation 22:4.",
    },
    godCharacterRecap: {
      headline: "No Curse, No Veil, No Night—Only His Face Shining on Every Redeemed Forehead.",
      attributes: ["Curse-Breaker", "Face-to-Face Father", "Life-River Source", "Everlasting Light"],
      summary:
        "Uniting God and the Lamb under singular pronouns on one shared throne, Revelation 22:1–5 grants Moses' deepest plea forever.",
    },
    quiz: [
      {
        prompt:
          "Which classic Old Testament limitation experienced by Moses finds joyful reversal in Revelation 22:4?",
        options: [
          "Exodus 33:20's ban against seeing God's face overturned into direct communion",
          "Leviticus 16's annual limit restricting veil entry to one high priest alone",
          "Numbers 6's priestly blessing withheld during wilderness covenant rebellion",
          "Deuteronomy 34's boundary keeping Moses from entering Canaan directly",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Rev 22:4; Exod 33:20",
        explanation:
          "Where sin once barred even Moses from beholding God's unveiled face (Exod 33:20), the Lamb's removal of the curse brings redeemed servants into direct eternal communion ('and they will see His face,' opsontai to prosōpon autou, G4383).",
      },
      {
        prompt:
          "What subtle grammatical witness to high Christology appears in Revelation 22:3–4?",
        options: [
          "John shifts into uninflected Semitic verbs when naming the Lamb",
          "After naming God and the Lamb on one shared throne, John uses strictly singular pronouns",
          "The scene places two thrones on opposite banks of the crystal river",
          "The Lamb stands beside the servants offering priestly homage while God alone sits enthroned above",
        ],
        correctIndex: 1,
        kind: "context",
        connectionRef: "Rev 22:3–4",
        explanation:
          "Pairing two persons with one throne and singular pronouns (autō / autou) binds Father and Lamb inside the single divine identity receiving sacred latreia (G3000).",
      },
      {
        prompt:
          "Why should scholars avoid reading 'healing of the nations' (therapeian, Rev 22:2) as proof that diseases linger in the New Creation?",
        options: [
          "Because in late Koine papyri therapeia shifted strictly to mean civic taxation paid by former nations",
          "Because Ezekiel describes the riverside trees shedding their seasonal foliage permanently after one harvest",
          "Because the symbolic leaves apply strictly to angelic caretakers tending the garden rather than humanity",
          "Because pain and death ended in chapter 21, so the phrase echoes Ezekiel 47:12's vitality and wholeness",
        ],
        correctIndex: 3,
        kind: "hermeneutics",
        connectionRef: "Rev 22:2; Ezek 47:12",
        explanation:
          "Interpreted within its immediate literary context (21:4; 22:3) and Ezekiel 47:12 background, therapeian (G2322) celebrates sustained health, harmony, and life rather than recurring sickness.",
      },
    ],
    reflectionPrompt:
      "What hidden shame or fear still makes you want to shrink back from God's gaze—and how does knowing you will one day behold His face gladly soften that weight?",
  },

  "sch-w7-cap-gen-jhn": {
    passages: [
      { label: "Genesis 1:1–3", bookCode: "GEN", chapter: 1, startVerse: 1, endVerse: 3 },
      { label: "John 1:1–5", bookCode: "JHN", chapter: 1, startVerse: 1, endVerse: 5 },
    ],
    scopeKind: "micro-zoom",
    scopeSummary:
      "We lay Genesis 1:1–3 and John 1:1–5 side by side word for word because the apostle intentionally opens his Gospel directly inside creation's first three verses.",
    discoveryHook:
      "Read Genesis 1:1 in the Septuagint and John 1:1 side by side and your breath catches: both open with the exact two Greek words en archē ('In the beginning'). Yet John subtly widens the camera behind time itself. Genesis reports what God began creating; John reveals Who was already standing face to face with God before the very first photon flashed into existence—and unveils the spoken Word of Genesis 1 as a living, eternal Person who cannot be extinguished by darkness.",
    wordUnpacking: [
      {
        heading: "Bǝrēʾšîṯ ↔ En Archē — Before Time Started",
        originalScript: "בְּרֵאשִׁית",
        dir: "rtl",
        translit: "bǝrēʾšîṯ / en archē",
        strongs: "H7225",
        lens: "canonical-echo",
        body: "Genesis opens with בְּרֵאשִׁית (H7225, LXX ἐν ἀρχῇ, G746) to mark the opening act of created time. John picks up that exact Greek phrase yet anchors it to the imperfect verb ἦν (G1510, 'was already continuously existing')—sharply contrasted in verse 3 with ἐγένετο ('came into being'). When time took its first breath, the eternal Word did not begin; He simply already was.",
      },
      {
        heading: "Bārāʾ ↔ Di' Autou Egeneto — Exclusively Divine Agency",
        originalScript: "בָּרָא אֱלֹהִים",
        dir: "rtl",
        translit: "bārāʾ ʾĔlōhîm",
        strongs: "H1254",
        lens: "grammar",
        body: "In the Old Testament Qal stem, בָּרָא (H1254, 'created') accepts God alone (ʾĔlōhîm, H430) as its subject—never once a human craftsman or angel. Therefore, when John 1:3 declares 'all things came into being through Him (di' autou), and without Him not one thing came into being,' he places the Word squarely inside God's uniquely unassisted creative prerogative, not outside it as a created assistant.",
      },
      {
        heading: "Ho Logos & Qualitative Theos — Distinct Yet Fully Divine",
        originalScript: "καὶ θεὸς ἦν ὁ λόγος",
        dir: "ltr",
        translit: "kai theos ēn ho logos",
        strongs: "G3056",
        lens: "grammar",
        body: "John 1:1c is famous in Greek syntax (often studied via Colwell's rule). The subject ὁ λόγος (G3056, 'the Word') carries the definite article, while the predicate θεός sits ahead of the verb without an article. Careful grammarians warn against both distortions: it does not say 'a god' (polytheism), nor does 'the God' blur Father and Son into one person (which John just guarded with 'pros ton theon,' 'face to face with God'). Rather, qualitative theos declares that the Word fully shares the eternal essence of God while standing in loving relationship with the Father.",
      },
      {
        heading: "ʾÔr ↔ Phōs — Light Darkness Cannot Overpower",
        originalScript: "אוֹר · φῶς",
        dir: "rtl",
        translit: "ʾôr / phōs",
        strongs: "H216",
        lens: "structure",
        body: "In Genesis 1:3, God speaks light (אוֹר, H216) straight into unformed darkness. John 1:4–5 fuses that creative light (φῶς, G5457) with eternal life itself—and adds the stunning verb katelaben: 'the darkness has not overcome/grasped it.' Whether echoing physical conquest ('overpower') or spiritual blindness ('comprehend'), both meanings stand unshaken: chaos never outruns the speaking Word.",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 33:6",
        bookCode: "PSA",
        chapter: 33,
        startVerse: 6,
        endVerse: 6,
        role: "Word & Breath",
        insight:
          "'By the word of the LORD the heavens were made, and by the breath (rûaḥ) of His mouth all their host'—linking Genesis 1 speech and Spirit directly to John 1.",
      },
      {
        ref: "Colossians 1:16–17",
        bookCode: "COL",
        chapter: 1,
        startVerse: 16,
        endVerse: 17,
        role: "Pauline Echo",
        insight:
          "Confirms independently of John that 'all things were created through Him and for Him,' and in Him all creation holds together.",
      },
      {
        ref: "Hebrews 1:1–3",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "Sustaining Word",
        insight:
          "Reveals the Son as radiance of God's glory sustaining the universe 'by His powerful word'—bridging original creation and present preservation.",
      },
      {
        ref: "2 Corinthians 4:6",
        bookCode: "2CO",
        chapter: 4,
        startVerse: 6,
        endVerse: 6,
        role: "New-Creation Light",
        insight:
          "Directly applies Genesis 1:3's 'Let light shine out of darkness' to the moment God illuminates a human heart with Christ's glory.",
      },
    ],
    ancientWorldDepth: {
      headline: "Hebrew Memra, Wisdom, and Stoic Logos Under One Roof",
      body: "Educated Greeks spoke of logos as an impersonal rational principle steering cosmic order. Yet John's deepest roots run straight into Israel's Scriptures—Genesis 1's creating speech, Psalm 33:6, and Lady Wisdom standing with God before creation (Prov 8:22–31)—alongside the Jewish Aramaic Targum tradition (like Targum Neofiti, reflecting earlier synagogue preaching even though written down later), which frequently spoke of God acting personally through His Mēmrāʾ ('The Word'). John hijacks every conversation at once: Athens gets personality, and Israel watches the eternal Mēmrāʾ step into sandals (John 1:14).",
    },
    faithSignificance: {
      headline: "The Same Word That Spoke Galaxies Into Orbit Stepped Into Flesh to Recreate You",
      gospelConnection:
        "Creation and Incarnation are not disconnected chapters; they are two movements of one symphony. The eternal Word who called light out of dark waters in Genesis 1:3 never abandoned His cosmos—He entered it to bear our darkness and shine unquenchable resurrection light (John 1:4–5).",
      whyItMatters:
        "When Jesus feels small—merely a gentle moral teacher or comforting private philosophy—trials quickly overwhelm our confidence. Putting Genesis 1 beside John 1 restores galaxy-scale awe: every atom, lungful of air, and sunrise owes its existence to the very Savior who knows your name.",
      livingApplication:
        "Read Genesis 1:1–3 and John 1:1–5 slowly aloud together tomorrow morning. Name one dark pocket of grief, confusion, or habit, and invite the speaking Word whose light darkness cannot overpower to illuminate it.",
    },
    godCharacterRecap: {
      headline: "Two Testaments Open With One Uncreated Word Shining Light Into Darkness.",
      attributes: ["Ex-Nihilo Creator", "Eternal Word", "Shared Divine Nature", "Unquenchable Light"],
      summary:
        "Side by side, bǝrēʾšîṯ and en archē leave zero room for a created mediator: the eternal Logos stands inside God's own unique creative act from the very beginning.",
    },
    quiz: [
      {
        prompt:
          "How does John 1:1–3 use the contrast between imperfect ēn ('was') and aorist egeneto ('came into being') to echo Genesis 1:1?",
        options: [
          "It portrays the Logos ascending gradually into divine standing during Israel's historic Exodus deliverance",
          "It signals John distanced his prologue from the concrete material creation narrated in Genesis 1",
          "It distinguishes the uncreated, already-existing Word from every created thing made through Him",
          "It restricts the Word's creative agency strictly to rational human minds rather than physical galaxies",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "John 1:1–3; Gen 1:1",
        explanation:
          "Placing imperfect ēn (G1510) on the Word and aorist egeneto on 'all things' draws the sharpest possible line between the uncreated Creator and everything brought into existence.",
      },
      {
        prompt:
          "Why does careful Greek grammar reject both 'the Word was a god' and Sabellian confusion ('the Word is the Father') in John 1:1c (kai theos ēn ho logos)?",
        options: [
          "Because the clause omits a finite linking verb, leaving predicate emphasis wholly dependent on context",
          "Because articular ho logos and qualitative anarthrous theos affirm shared deity alongside personal distinction",
          "Because classical Greek grammar strictly forbids pairing definite articles beside the philosophical noun logos",
          "Because the line echoes an unattested Aramaic paraphrase that collapses Father and Son into one mode",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "John 1:1",
        explanation:
          "Qualitative anarthrous predicate nominative theos guards full deity without collapsing personal distinction between the Word and the Father (pros ton theon, 'face to face with God').",
      },
      {
        prompt:
          "Which Old Testament grammatical fact sharpens John's claim that all things were made through the Word?",
        options: [
          "Hebrew Qal bārāʾ for creating takes God alone as its subject throughout Scripture",
          "Genesis 1:1 frames creation as ordering chaos waters without divine speech",
          "Hebrew verbs never distinguish singular agents from plural council subjects",
          "LXX replaced bārāʾ with passive verbs denoting impersonal cosmic emanation",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Gen 1:1; John 1:3",
        explanation:
          "Reserving Qal bārāʾ (H1254) strictly for God (ʾĔlōhîm) makes John 1:3's claim ('not one thing came into being without Him,' di' autou) an unmistakable declaration of Christ's deity.",
      },
    ],
    reflectionPrompt:
      "Do you tend to picture Jesus at 'small human teacher' scale—or at Genesis 1:1 / John 1:1 galaxy-creating scale—and how does widening that view steady your prayers today?",
  },

  "sch-w7-cap-hesed-agape": {
    scopeKind: "macro-context",
    scopeSummary:
      "We bridge Sinai's covenant mountain (Exodus 34:6–7) directly to Ephesus (1 John 4:8–10) to prove that Old Testament ḥesed and New Testament agapē unveil the exact same God.",
    discoveryHook:
      "Too many readers swallow the tired myth of a stern 'Old Testament God' traded in for a gentle 'New Testament God.' Lay Exodus 34:6 right beside 1 John 4:8 and that myth evaporates in seconds. When God introduced Himself by name to Moses—in the single most echoed line across Israel's Psalms and Prophets—He led with womb-deep compassion, slow-burning patience, and overflowing loyal love. Seven centuries after the exile, John simply gathered that entire Hebrew bouquet into three radiant words: God is love.",
    wordUnpacking: [
      {
        heading: "Raḥûm Wǝḥannûn — Womb-Deep Parental Tenderness",
        originalScript: "רַחוּם וְחַנּוּן",
        dir: "rtl",
        translit: "raḥûm wǝḥannûn",
        strongs: "H7349",
        lens: "grammar",
        body: "Right after repeating His sacred Name YHWH twice, God opens His self-description with רַחוּם (H7349, 'compassionate/merciful'), an adjective rooted in reḥem—the Hebrew word for a mother's 'womb.' Paired immediately with חַנּוּן (H2587, 'gracious/generously inclined'), this covenant introduction refuses to picture holiness as icy detachment. Before stating a single demand, God names Himself after fierce maternal tenderness toward His own fragile children.",
      },
      {
        heading: "ʾEreḵ ʾAppayim — Literally 'Long of Nostrils'",
        originalScript: "אֶרֶךְ אַפַּיִם",
        dir: "rtl",
        translit: "ʾereḵ ʾappayim",
        strongs: "H750",
        lens: "structure",
        body: "In vivid physical Hebrew idiom, אַפַּיִם (dual of ʾap, H639, 'nose/anger') pictures a furious person's nostrils flaring hot and red. Combining it with אֶרֶךְ (H750, 'long') literally calls God 'long-nosed'—meaning He takes a remarkably long, slow breath before anger burns. Remember the setting: Israel had just worshiped the golden calf two chapters earlier! God answers treason not by discarding grace, but by unfolding His patient covenant heart.",
      },
      {
        heading: "Ḥesed Wǝʾemeṯ → Charis Kai Alētheia — Grace and Truth",
        originalScript: "חֶסֶד וֶאֱמֶת",
        dir: "rtl",
        translit: "ḥesed wǝʾemeṯ",
        strongs: "H2617",
        lens: "canonical-echo",
        body: "Closing God's core character pair stand חֶסֶד (H2617, unbreakable covenant loyalty/love) and אֱמֶת (H571, rock-solid faithfulness/truth). Centuries later, while LXX Exodus 34:6 rendered them polyeleos kai alēthinos, John's Prologue (John 1:14, 17) famously echoes that exact Hebrew doublet as χάριτος καὶ ἀληθείας ('grace and truth,' G5485 + G225) embodied in Jesus—declaring plainly that the Word in flesh is Exodus 34:6 walking down dusty Galilean roads.",
      },
      {
        heading: "Agapē & Hilasmos — Mercy and Justice Kiss at the Cross",
        originalScript: "ὁ θεὸς ἀγάπη ἐστίν ... ἱλασμόν",
        dir: "ltr",
        translit: "ho theos agapē estin ... hilasmon",
        strongs: "G26",
        lens: "canonical-echo",
        body: "Look carefully at the order in 1 John 4:8: 'God is love (ἀγάπη, G26)'—never 'love is God,' which twists vague human desires into idols. Notice too how 1 John 4:10 resolves the sacred tension left standing inside Exodus 34:7 ('forgiving iniquity... yet by no means leaving the guilty unpunished'). How can holy justice and overflowing ḥesed coexist without compromising either? God sent His Son as the ἱλασμός (G2434, 'atoning sacrifice' satisfying righteous wrath while covering sin).",
      },
    ],
    companionScriptures: [
      {
        ref: "Psalm 103:8–13",
        bookCode: "PSA",
        chapter: 103,
        startVerse: 8,
        endVerse: 13,
        role: "Covenant Echo",
        insight:
          "David quotes Exodus 34:6 verbatim and compares God's compassion to a father's pity, lifting sins as far as east stands from west.",
      },
      {
        ref: "Jonah 4:2",
        bookCode: "JON",
        chapter: 4,
        startVerse: 2,
        endVerse: 2,
        role: "Mercy Beyond Israel",
        insight:
          "Jonah angrily quotes Exodus 34:6 precisely because he knew God's slow-to-anger ḥesed stretches even to repentant foreign enemies like Nineveh.",
      },
      {
        ref: "John 1:14–17",
        bookCode: "JHN",
        chapter: 1,
        startVerse: 14,
        endVerse: 17,
        role: "Incarnate Character",
        insight:
          "Frames Jesus as the glory Moses asked to see—'full of grace and truth,' capturing Hebrew ḥesed wǝʾemeṯ inside real human flesh.",
      },
      {
        ref: "Romans 3:25–26",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 25,
        endVerse: 26,
        role: "Just & Justifier",
        insight:
          "Echoes Exodus 34:7's holiness-mercy tension resolved cleanly at Calvary: God remains completely just while justifying everyone who trusts Jesus.",
      },
    ],
    ancientWorldDepth: {
      headline: "The Self-Portrait Quoted Over Two Dozen Times Across Israel",
      body: "In ancient Near Eastern polytheism, deities behaved unpredictably like magnified monarchs—demanding ritual bribes to soothe sudden rage. Israel's Exodus 34:6–7 stands alone across ancient literature as a moral constitution of God's heart, echoed more than twenty-five times across Torah, Psalms, and Prophets (Num 14:18; Ps 86:15; Joel 2:13; Nah 1:3; Neh 9:17). Later Jewish liturgy honored these verses as the core of the Shelosh-Esreh Middot (Thirteen Attributes of Mercy) recited on Yom Kippur. Crucially, the declaration follows Moses' prayer 'show me Your glory' (Exod 33:18): God defines His highest glory not first as lightning bolts, but as steadfast covenant love.",
    },
    faithSignificance: {
      headline: "Calvary Is Not God Changing His Mind About Us—It Is Exodus 34:6 Taking Flesh",
      gospelConnection:
        "If Exodus 34:7 feels intimidating ('not leaving the guilty unpunished'), 1 John 4:10 unveils the breathtaking twist: instead of leaving His holiness compromised or abandoning rebels, God Himself stepped down in His Son to become the hilasmos, uniting fierce truth with inexhaustible ḥesed.",
      whyItMatters:
        "When shame flares after a mistake, we instinctively rewrite God into a short-fused boss waiting to snap. Remembering ʾereḵ ʾappayim ('long-nosed patience') and 1 John 4:10 guards our hearts against both shallow permissiveness and crushing legalism.",
      livingApplication:
        "Think of one person who tests your patience repeatedly this week. Because God breathes slow with you as ʾereḵ ʾappayim, ask His Spirit to lengthen your own 'fuse'—responding with truthful honesty anchored in steadfast agapē.",
    },
    godCharacterRecap: {
      headline: "The Character Trait God Quoted Most About Himself Walked Into Flesh as Agapē.",
      attributes: ["Womb-Merciful", "Slow-to-Anger", "Covenant-Loyal Ḥesed", "Holy Love (Agapē)"],
      summary:
        "No gap splits the Old and New Testaments: Sinai's overflowing ḥesed wǝʾemeṯ and John's cross-defined agapē reveal one unchanging, loving, righteous God.",
    },
    quiz: [
      {
        prompt:
          "How does First John 4:10 ('He loved us and sent His Son as an atoning sacrifice, hilasmos') resolve the sacred tension embedded in Exodus 34:7?",
        options: [
          "By softening divine holiness so willful rebellion no longer bears genuine moral accountability before God",
          "By showing God absorbs sin's righteous cost in Christ, keeping both mercy and justice intact",
          "By replacing Sinai's covenant character with an unrelated deity revealed exclusively in the New Testament",
          "By requiring ongoing ceremonial offerings alongside Christ's death to complete reconciliation before the Father",
        ],
        correctIndex: 1,
        kind: "connection",
        connectionRef: "Exod 34:6–7; 1 John 4:10",
        explanation:
          "Where Exod 34:7 holds forgiveness (ḥesed, H2617) and justice side by side, 1 John 4:10 (and Rom 3:25–26) reveals Calvary as the exact place mercy and righteousness meet in hilasmos (G2434).",
      },
      {
        prompt:
          "What concrete Hebrew bodily metaphor lies behind the phrase ʾereḵ ʾappayim ('slow to anger') in Exodus 34:6?",
        options: [
          "Literally long of nostrils, contrasting patient restraint against the heat of quick anger",
          "Literally swift of footsteps, evoking decisive divine intervention against rival empires",
          "Literally heavy of eyelids, portraying forbearance while delaying final moral reckoning",
          "Literally broad of shoulders, symbolizing martial strength defending covenant borders",
        ],
        correctIndex: 0,
        kind: "context",
        connectionRef: "Exod 34:6",
        explanation:
          "Hebrew ʾap (H639) denotes both 'nose' and 'anger'; calling God 'long-nosed' (ʾereḵ ʾappayim, H750) gives unforgettable imagery to His unhurried patience after Israel's golden-calf failure.",
      },
      {
        prompt:
          "Why does careful reading insist on John's exact word order 'God is love' (1 John 4:8) rather than flipping it to 'love is God'?",
        options: [
          "Because classical Greek syntax prohibits nouns lacking definite articles from serving as clause subjects",
          "Because John mirrors ancient Near Eastern bridal hymns reversing usual subject-predicate order for rhyme",
          "Because God's righteous self-giving cross defines agapē, rather than human feelings redefining God",
          "Because the Koine linking verb estin invariably forces readers to invert the surrounding nouns",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "1 John 4:8–10",
        explanation:
          "Defining love (agapē, G26) by God's character and Calvary's hilasmos prevents culture from turning subjective passions or desires into an idol.",
      },
    ],
    reflectionPrompt:
      "Where do you still quietly picture God as short-fused—and how does breathing in Exodus 34:6's ʾereḵ ʾappayim alongside 1 John 4:10 heal that image?",
  },

  "sch-w7-cap-isa-1pe": {
    scopeKind: "micro-zoom",
    scopeSummary:
      "We trace exact Hebrew, Dead Sea Scroll, Septuagint, and Koine Greek links between Isaiah 53:5–6 and 1 Peter 2:24–25 across seven centuries in one tight intertextual spotlight.",
    discoveryHook:
      "Put Isaiah 53:5–6 beside 1 Peter 2:24–25 and watch seven hundred years collapse to zero. Peter does not merely paraphrase a general idea about sacrifice—he reaches straight into the Septuagint translation of Isaiah's Suffering Servant song and drapes its exact sacrificial verbs over the wooden cross of Jesus. Even the singular noun 'by His bruise/welt' marches unbroken from the Dead Sea Scrolls (1QIsaᵃ, c. 125 BC) straight onto Peter's ink.",
    wordUnpacking: [
      {
        heading: "Anēnenken Epi to Xylon — Priestly Altar-Carrying",
        originalScript: "τὰς ἁμαρτίας ἡμῶν αὐτὸς ἀνήνεγκεν ... ἐπὶ τὸ ξύλον",
        dir: "ltr",
        translit: "tas hamartias hēmōn autos anēnenken ... epi to xylon",
        strongs: "G399",
        lens: "canonical-echo",
        body: "Peter borrows ἀνήνεγκεν (G399, 'carried up') directly from LXX Isaiah 53:12, echoing Hebrew נָשָׂא (H5375, 'lifted/bore') and עֲוֺנוֹת ('iniquities,' H5771). Throughout the Greek Old Testament, anapherō serves as the technical cultic verb for a priest carrying a sacrifice up onto the altar. Pairing it with ἐπὶ τὸ ξύλον ('onto the tree/wood,' G3586)—echoing Deuteronomy 21:23's curse—casts Jesus simultaneously as offering and High Priest carrying our sins up onto the cross-altar.",
      },
      {
        heading: "Ḥăḇûrāh → Tō Mōlōpi — One Single Healing Wound",
        originalScript: "וּבַחֲבֻרָתוֹ · τῷ μώλωπι",
        dir: "rtl",
        translit: "ûḇaḥăḇûrāṯô / tō mōlōpi",
        strongs: "H2250",
        lens: "grammar",
        body: "Check the grammatical number across every witness: Hebrew חֲבֻרָתוֹ (H2250, 'His stripe/bruise,' confirmed in 1QIsaᵃ), LXX τῷ μώλωπι (G3468, 'by the whip-welt'), and 1 Peter 2:24 ('by whose bruise you were healed') are all strictly singular! Notice Peter's tender pastoral shift too: Isaiah writes first-person 'we were healed,' while Peter turns it straight onto bruised, mistreated servants in Asia Minor: 'you were healed (ἰάθητε).'",
      },
      {
        heading: "Planōmena — Wandering Sheep Brought Home",
        originalScript: "ἦτε γὰρ ὡς πρόβατα πλανώμενα",
        dir: "ltr",
        translit: "ēte gar hōs probata planōmena",
        strongs: "G4105",
        lens: "canonical-echo",
        body: "Verse 25 pulls πλανώμενα (G4105, 'straying/wandering') directly from LXX Isaiah 53:6 ('all we like sheep have gone astray'). Carefully read how Peter frames Isaiah's 'healing' in this immediate context: sin is not merely legal guilt in a ledger, but lonely wandering away from safety. Therefore the cross's healing reaches its goal the moment strays turn back (ἐπεστράφητε) to the Shepherd (ποιμένα, G4166) and Overseer/Guardian (ἐπίσκοπον, G1985) of their souls.",
      },
      {
        heading: "Apogenomenoi ... Zēsōmen — Rescued to Live Right",
        originalScript: "ταῖς ἁμαρτίαις ἀπογενόμενοι τῇ δικαιοσύνῃ ζήσωμεν",
        dir: "ltr",
        translit: "tais hamartiais apogenomenoi tē dikaiosynē zēsōmen",
        strongs: "G3586",
        lens: "structure",
        body: "Notice the clean ethical purpose clause (ἵνα) driving verse 24. Christ bore our sins on the tree not merely so forgiven people could coast back into old habits, but 'so that, dying to sins, we might live for righteousness.' Atonement always produces resurrection ethics—calling bruised household slaves and anxious believers to mirror Christ's non-retaliatory steadiness (vv. 21–23).",
      },
    ],
    companionScriptures: [
      {
        ref: "Deuteronomy 21:22–23",
        bookCode: "DEU",
        chapter: 21,
        startVerse: 22,
        endVerse: 23,
        role: "Curse of the Tree",
        insight:
          "Declares anyone hung on a tree (xylon) under God's curse—explaining why early apostles deliberately chose 'the tree' instead of merely 'cross' in 1 Pet 2:24 and Gal 3:13.",
      },
      {
        ref: "Isaiah 53:10–12",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 12,
        role: "Altar-Bearing Verb",
        insight:
          "Closes Isaiah's song with the exact phrase 'He bore the sin of many' (LXX anēnenken)—directly lifted by Peter to explain Calvary's substitution.",
      },
      {
        ref: "Acts 8:32–35",
        bookCode: "ACT",
        chapter: 8,
        startVerse: 32,
        endVerse: 35,
        role: "Apostolic Pattern",
        insight:
          "Philip opens Isaiah 53 beside the Ethiopian's chariot and immediately proclaims Jesus—confirming the Servant song stood central from day one.",
      },
      {
        ref: "Ezekiel 34:11–16",
        bookCode: "EZK",
        chapter: 34,
        startVerse: 11,
        endVerse: 16,
        role: "Seeking Shepherd",
        insight:
          "YHWH Himself pledges to search for straying sheep, bind up the injured, and shepherd His flock—background for Christ as Shepherd and Overseer (1 Pet 2:25).",
      },
    ],
    ancientWorldDepth: {
      headline: "The Great Isaiah Scroll (1QIsaᵃ) Locks the Prophecy in Stone",
      body: "Critics once wondered whether early Christians subtly edited Isaiah 53 after the crucifixion to make it sound more like Jesus. In 1947, Bedouin shepherds stepped into Cave 1 at Qumran and uncovered the Great Isaiah Scroll (1QIsaᵃ, carbon-dated c. 125 BC)—a thousand years older than the earliest medieval Masoretic codex. Isaiah 53 stood virtually intact word for word over a century before Bethlehem, confirming its stunning singular wound (ḥăḇûrāṯô), silent suffering, and vicarious bearing of iniquity belonged completely to pre-Christian Jewish Scripture.",
    },
    faithSignificance: {
      headline: "One Mind Authored Both the Bruise Prophesied and the Wood That Bore It",
      gospelConnection:
        "Peter writes to battered Christians who suffered unjust lashings without leverage—pointing them straight to a Savior whose own whip-welts (mōlōpi) lifted the world's sin up onto the altar-tree. Because the Shepherd first bore the straying sheep's curse, grace brings wanderers safely home to righteous living.",
      whyItMatters:
        "Seeing Hebrew MT, Qumran's 1QIsaᵃ, the Greek Septuagint, and 1 Peter align cleanly across seven centuries anchors intellectual trust in Scripture's unity while keeping the cross tender and personal: 'you were healed.'",
      livingApplication:
        "When you feel tempted to retaliate against unfair criticism or harbor quiet bitterness, remember 1 Peter 2:23–25. Entrust the wrong to the One who judges justly, and walk onward as a sheep gathered under the watchful care of the Overseer of your soul.",
    },
    godCharacterRecap: {
      headline: "Seven Centuries Before Calvary, Isaiah Already Drew the Exact Wound That Heals Wanderers.",
      attributes: ["Sin-Bearer", "Wounded Healer", "Prophecy-Keeper", "Soul-Overseer"],
      summary:
        "Uniting Qumran manuscripts, LXX altar language, and tender pastoral application, Isaiah 53 and 1 Peter 2:24 reveal the Servant-Priest bringing lost sheep home.",
    },
    quiz: [
      {
        prompt:
          "What major archaeological discovery decisively disproves claims that Christians rewrote Isaiah 53 after Jesus' crucifixion?",
        options: [
          "The ancient Code of Hammurabi cataloging cuneiform legal restitution principles from Susa",
          "The trilingual Rosetta Stone unlocking Egyptian monumental royal inscriptions in the delta",
          "The clay Cyrus Cylinder recounting Persian restoration policies for exiled regional peoples",
          "The Great Isaiah Scroll from Qumran, preserving Isaiah 53 intact over a century before Christ",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "Isa 53:5–6",
        explanation:
          "Predating Christianity by over a century (1QIsaᵃ, carbon-dated c. 125 BC), the Great Isaiah Scroll matches the Masoretic text of Isaiah 53—including its singular wound (ḥăḇûrāṯô)—with remarkable fidelity.",
      },
      {
        prompt:
          "What sacrificial nuance does the Greek verb anēnenken ('bore/carried up,' 1 Pet 2:24) carry from LXX Isaiah 53:12?",
        options: [
          "It evokes the Levitical duty of sweeping spent altar ashes outside the camp into a clean valley",
          "It acts as the cultic verb for carrying a sacrifice up onto the altar, uniting altar and tree",
          "It pictures concealing unconfessed transgression beneath memorial stones until the next annual Passover",
          "It designates ordinary artisan labor hoisting cedar crossbeams onto Jerusalem's reconstructed sanctuary roof",
        ],
        correctIndex: 1,
        kind: "typology",
        connectionRef: "1 Pet 2:24; Isa 53:12; Deut 21:23",
        explanation:
          "Using anapherō (anēnenken, G399) alongside xylon (G3586) casts Christ simultaneously as Priest offering up and Sacrifice lifted onto the altar-tree.",
      },
      {
        prompt:
          "How does Peter's immediate context in 1 Peter 2:24–25 focus the healing promised by Christ's singular bruise (tō mōlōpi)?",
        options: [
          "Strictly on guaranteed physical healing across Roman assemblies",
          "On securing civic exemption from imperial cult obligations",
          "On turning straying sheep from sin into righteous living under the Shepherd of their souls",
          "On replacing Israel's historic Red Sea deliverance entirely with a novel Gentile liturgical calendar",
        ],
        correctIndex: 2,
        kind: "hermeneutics",
        connectionRef: "1 Pet 2:24–25; Isa 53:5–6",
        explanation:
          "Keeping v. 24 ('dying to sins, living to righteousness') fused with v. 25 ('returned to the Shepherd and Overseer') honors Peter's exact pastoral point for Isaiah's singular bruise (tō mōlōpi, G3468) without narrowing Isaiah's broader eschatological hope.",
      },
    ],
    reflectionPrompt:
      "Can you trace your own wandering footsteps inside Isaiah 53:6—and what does resting under the Shepherd and Overseer of your soul look like today?",
  },

  "sch-w7-cap-psa-110-heb": {
    scopeKind: "macro-context",
    scopeSummary:
      "We sweep from Abraham's mysterious encounter in Genesis 14 through David's royal oracle (Psalm 110:1–4) into Hebrews 7 to see how an unbreakable divine oath unites throne and altar forever.",
    discoveryHook:
      "Under Moses' Torah, one iron wall stood immovable: Judah held the crown, Levi held the ephod, and no king dared play priest without disaster (ask King Uzziah in 2 Chronicles 26). Yet in Psalm 110—the single most quoted Old Testament text in the entire New Testament—David overhears YHWH swear an irrevocable oath to David's own Lord, uniting royal throne and eternal priesthood inside one mysterious pre-Levitical pattern: Melchizedek.",
    wordUnpacking: [
      {
        heading: "Nǝʾum YHWH Laʾăḏōnî — Two Distinct Figures on One Horizon",
        originalScript: "נְאֻם יְהוָה לַאדֹנִי",
        dir: "rtl",
        translit: "nǝʾum YHWH laʾăḏōnî",
        strongs: "H5002",
        lens: "grammar",
        body: "Psalm 110 opens with נְאֻם יְהוָה (H5002), the solemn prophetic oracle formula introducing a decree straight from heaven's council. Yet watch the addressee: לַאדֹנִי ('to my Lord,' H113)—David himself calls his coming royal heir 'my Lord' before inviting Him to share God's right hand (place of executive authority). Centuries later, Jesus pressed this exact grammatical tension in Matthew 22:41–46 to prove Messiah must be infinitely greater than a mere biological son of David.",
      },
      {
        heading: "Malḵî-Ṣeḏeq — Righteousness and Peace Before Levi",
        originalScript: "מַלְכִּי־צֶדֶק",
        dir: "rtl",
        translit: "Malḵî-Ṣeḏeq",
        strongs: "H4442",
        lens: "canonical-echo",
        body: "In verse 4, God appoints this King a priest (כֹּהֵן, H3548) forever (לְעוֹלָם, H5769) ʿal-diḇrāṯî ('in the manner/order of,' rare archaic poetic Hebrew rendered κατὰ τὴν τάξιν in LXX) Melchizedek (H4442). Hebrews 7:2 effortlessly unpacks both Hebrew roots of Genesis 14:18: Malkî-Ṣeḏeq means 'King of Righteousness,' and his city Salem (Šālēm) means 'Peace.' Because Abraham tithed to Melchizedek centuries before Levi existed, this priesthood stands permanently superior to Aaron's mortal line.",
      },
      {
        heading: "Wǝlōʾ Yinnāḥēm — An Oath God Never Revokes",
        originalScript: "נִשְׁבַּע יְהוָה וְלֹא יִנָּחֵם",
        dir: "rtl",
        translit: "nišbaʿ YHWH wǝlōʾ yinnāḥēm",
        strongs: "H5162",
        lens: "grammar",
        body: "Levitical priests entered office strictly by biological genealogy—without any divine oath. By contrast, YHWH seals verse 4 with שָׁבַע (H7650, 'swore') and adds the Niphal imperfect לֹא יִנָּחֵם (H5162, 'and He will never relent/change His mind'). That irrevocable anchor guarantees God will never second-guess, replace, or expire the priesthood of His Son.",
      },
      {
        heading: "Aparabaton — Non-Transferable Eternal Intercession",
        originalScript: "ἀπαράβατον ἔχει τὴν ἱερωσύνην",
        dir: "ltr",
        translit: "aparabaton echei tēn hierōsynēn",
        strongs: "G531",
        lens: "structure",
        body: "In Hebrews 7:23–25, previous priests died one after another, constantly interrupting service with funerals. Because Jesus holds an indestructible resurrection life, He retains an ἀπαράβατον (G531, 'permanent / non-transferable') priesthood—a Koine legal term signifying an office that never passes to a successor! Therefore He saves completely (εἰς τὸ παντελές), always living to intercede for everyone who draws near to God through Him.",
      },
    ],
    companionScriptures: [
      {
        ref: "Genesis 14:18–20",
        bookCode: "GEN",
        chapter: 14,
        startVerse: 18,
        endVerse: 20,
        role: "Original Prototype",
        insight:
          "Melchizedek, king-priest of Salem, meets Abraham with bread and wine and blesses him—receiving tithes centuries before Levi's tribe was born.",
      },
      {
        ref: "Zechariah 6:12–13",
        bookCode: "ZEC",
        chapter: 6,
        startVerse: 12,
        endVerse: 13,
        role: "Branch Priest-King",
        insight:
          "Prophesies the Branch who sits and rules on His throne while also being 'a priest on His throne'—confirming the harmony of both offices.",
      },
      {
        ref: "Matthew 22:41–46",
        bookCode: "MAT",
        chapter: 22,
        startVerse: 41,
        endVerse: 46,
        role: "Jesus' Key Question",
        insight:
          "Jesus invokes Ps 110:1's 'my Lord' to silence critics and reveal that David's coming Heir stands higher than ordinary human kingship.",
      },
      {
        ref: "Hebrews 7:15–17",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 15,
        endVerse: 17,
        role: "Indestructible Life",
        insight:
          "Explains that the Melchizedek order runs not on ancestral rules, but on 'the power of an indestructible life'—fulfilled solely in the risen Christ.",
      },
    ],
    ancientWorldDepth: {
      headline: "Why Jerusalem Held Ancient Priest-King Memory",
      body: "In Genesis 14, Canaanite city-states around Salem (early Jerusalem) occasionally combined priestly and royal roles inside one ruler. After Israel's Sinai covenant, God intentionally split crown (Judah) from altar (Levi) so sinful mortals would never concentrate unchecked power—remember King Saul's ruin (1 Sam 13) and Uzziah's leprosy (2 Chr 26). Yet when David captured Jebusite Jerusalem and brought the ark home, Psalm 110 awakened a breathtaking expectation: one sinless Heir would eventually restore righteousness and peace by holding both offices forever under YHWH's unchangeable oath.",
    },
    faithSignificance: {
      headline: "Your Sovereign King of the Universe Is Also Your Never-Sleeping Interceding Priest",
      gospelConnection:
        "If Christ were only King, His absolute holiness could terrify sinners; if He were only Priest, His empathy might lack power to rescue. Psalm 110 and Hebrews 7 fuse both permanently on one head: the Sovereign seated at God's right hand literally uses His indestructible life to plead for you without pause.",
      whyItMatters:
        "Human advocates retire, grow tired, or pass away. An aparabaton priesthood means your standing before God never resets when a pastor disappoints, when your feelings run dry, or when decades pass—because Jesus never leaves office and God swore He will never change His mind.",
      livingApplication:
        "Notice which office of Jesus you rely on less this week: do you treat Him mostly as a commanding King while hiding guilt from Him, or mostly as a gentle Priest while ignoring His sovereign authority? Approach the throne boldly today, resting in both His rule and His unceasing intercession.",
    },
    godCharacterRecap: {
      headline: "God Swore an Unbreakable Oath: Your King of Peace Is Your Forever High Priest.",
      attributes: ["Oath-Swearing YHWH", "Righteous King", "Peaceful Priest", "Unceasing Intercessor"],
      summary:
        "Uniting David's most-quoted Psalm with Hebrews 7's indestructible-life argument, Jesus permanently wears both crown and ephod without ever stepping down.",
    },
    quiz: [
      {
        prompt:
          "Why does Hebrews 7 emphasize that the Melchizedek order predates Levi and Moses' Torah?",
        options: [
          "Abraham's tithe established a pre-Levitical royal priesthood uniting King and Priest without Levitical lineage",
          "It implies Moses exceeded divine instruction by separating Judah's crown from Levi's sanctuary priesthood",
          "It directs post-exilic churches to restore stone-altar tithing inside a rebuilt Jerusalem sanctuary complex",
          "It argues the Messiah traces biological lineage directly through Canaanite rulers rather than Judah's house",
        ],
        correctIndex: 0,
        kind: "typology",
        connectionRef: "Ps 110:4; Heb 7:1–17; Gen 14:18–20",
        explanation:
          "Because Abraham blessed and tithed to Melchizedek (Malḵî-Ṣeḏeq, H4442) centuries before Levi existed, the divine oath of Ps 110:4 installs a superior order not limited by mortal succession.",
      },
      {
        prompt:
          "What precise meaning does the rare Greek legal adjective aparabaton (G531, 'permanent') carry in Hebrews 7:24?",
        options: [
          "Renewable across seven-year cycles paralleling Israel's Sabbatical covenant release celebrations",
          "Provisional until succeeding earthly monarchs ratify a fresh priestly ordination decree",
          "Non-transferable, never passing to a successor because Jesus holds indestructible life forever",
          "Confined strictly to private intercessory prayer conducted within faithful diaspora households",
        ],
        correctIndex: 2,
        kind: "context",
        connectionRef: "Heb 7:23–25",
        explanation:
          "Unlike mortal Levitical priests whose deaths constantly interrupted ministry, Christ's indestructible life keeps His aparabaton (G531) priesthood unbroken and permanent.",
      },
      {
        prompt:
          "How did Jesus Himself use Psalm 110:1 ('The LORD said to my Lord') when questioning religious leaders in Matthew 22:41–46?",
        options: [
          "To suggest David's oracle cautiously resisted royal expectations surrounding a coming messianic heir",
          "To argue the opening oracle addressed King Hezekiah's miraculous recovery strictly within eighth-century Judah",
          "To establish precedent permitting Israelite monarchs to burn incense lawfully inside the temple sanctuary",
          "To show the Messiah surpasses a mere human descendant of David, since David calls Him Lord",
        ],
        correctIndex: 3,
        kind: "connection",
        connectionRef: "Ps 110:1; Matt 22:41–46",
        explanation:
          "The most-quoted OT psalm in the NT (nǝʾum YHWH laʾăḏōnî) reveals both royal descent and transcendent Lordship in one single oracle formula.",
      },
    ],
    reflectionPrompt:
      "How does knowing Jesus literally 'always lives to intercede' for you under an oath God will never revoke quiet your fears of falling short?",
  },

  "sch-w7-cap-hermeneutics": {
    scopeKind: "macro-context",
    scopeSummary:
      "We step back onto the dusty Emmaus road (Luke 24:25–27) paired with 2 Timothy 3:16–17 to frame the golden hermeneutical balance uniting all sixty-six books of Scripture.",
    discoveryHook:
      "The greatest Bible-study seminar ever taught took place on a seven-mile afternoon walk outside Jerusalem. Two heartbroken disciples thought the story had crashed on Friday afternoon—until the risen Stranger opened Moses and all the Prophets and 'explained' the things concerning Himself. Luke picks the exact Greek verb—diermēneusen—that bequeaths us the word 'hermeneutics.' Rigorous original-language reading and burning hearts belong inseparably together.",
    wordUnpacking: [
      {
        heading: "Diermēneusen — The Living Root of 'Hermeneutics'",
        originalScript: "διερμήνευσεν αὐτοῖς ἐν πάσαις ταῖς γραφαῖς",
        dir: "ltr",
        translit: "diermēneusen autois en pasais tais graphais",
        strongs: "G1329",
        lens: "grammar",
        body: "Luke intensifies the everyday verb hermēneuō ('interpret/translate') with the prefix dia- ('thoroughly across'), giving us διερμήνευσεν (G1329, 'he unfolded completely'). Notice Jesus does not discard the Old Testament or force fanciful leaps out of thin air; He reads systematically 'in all the Scriptures'—honoring historical flow, genre, and syntax—until His hearers finally grasp the organic center holding it together: τὰ περὶ ἑαυτοῦ ('the things concerning Himself').",
      },
      {
        heading: "Apo Mōyseōs Kai Pantōn tōn Prophētōn — Whole-Canon Wholeness",
        originalScript: "ἀπὸ Μωϋσέως καὶ ἀπὸ πάντων τῶν προφητῶν",
        dir: "ltr",
        translit: "apo Mōyseōs kai apo pantōn tōn prophētōn",
        strongs: "G1125",
        lens: "structure",
        body: "In first-century Jewish shorthand, 'Moses and all the Prophets'—later joined explicitly with 'the Psalms' in Luke 24:44—sweeps across the entire Hebrew canon (Torah, Nevi'im, Ketuvim). Crucially, verse 26 anchors the reading key in suffering entering glory: without the necessity (ἔδει, 'it was necessary') of the cross, Old Testament promises read like broken shards; inside it, every covenant, temple, sacrifice, and lament locks cleanly into place.",
      },
      {
        heading: "Theopneustos — God-Breathed, Not Humanly Inflated",
        originalScript: "πᾶσα γραφὴ θεόπνευστος",
        dir: "ltr",
        translit: "pasa graphē theopneustos",
        strongs: "G2315",
        lens: "grammar",
        body: "In 2 Timothy 3:16, Paul coins or deploys the breathtaking New Testament hapax θεόπνευστος (G2315). Notice the verbal force: it does not say Scripture is humanly 'inspiring' or merely poets feeling elevated, but literally 'God-breathed out'—sharing the exact creative breath imagery of Genesis 1:2 (rûaḥ) and Genesis 2:7. Because its source is God's own breath, all Scripture remains profitably equipped for teaching, reproof, correction, and righteous training.",
      },
      {
        heading: "Exērtismenos & Burning Hearts — Informed Mind, Transformed Life",
        originalScript: "οὐχὶ ἡ καρδία ἡμῶν καιομένη ἦν",
        dir: "ltr",
        translit: "ouchi hē kardia hēmōn kaiomenē ēn",
        strongs: "G2588",
        lens: "canonical-echo",
        body: "Verse 17 of 2 Timothy 3 closes with ἐξηρτισμένος (from G1822, 'thoroughly equipped/fitted out' for every good work), while Luke 24:32 reveals the emotional pulse of true exegesis: 'Were not our hearts (καρδία, G2588) burning within us?' Here stand the twin guardrails of Berean scholarship: grammatical-historical honesty protects us from inventing wild allegories, while humble Christ-centered worship protects us from dry, proud trivia.",
      },
    ],
    companionScriptures: [
      {
        ref: "Luke 24:30–32",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 30,
        endVerse: 32,
        role: "Test of Good Study",
        insight:
          "True interpretation ends at the table recognizing the risen Lord—producing burning hearts, not puffed-up pride.",
      },
      {
        ref: "Luke 24:44–45",
        bookCode: "LUK",
        chapter: 24,
        startVerse: 44,
        endVerse: 45,
        role: "Threefold Canon Key",
        insight:
          "Names Law of Moses, Prophets, and Psalms, revealing Jesus Himself actively opens minds to understand the Scriptures.",
      },
      {
        ref: "Acts 17:11",
        bookCode: "ACT",
        chapter: 17,
        startVerse: 11,
        endVerse: 11,
        role: "Berean Posture",
        insight:
          "Celebrates welcoming the word eagerly while examining the Scriptures daily to verify whether claims hold true to the text.",
      },
      {
        ref: "John 5:39–40",
        bookCode: "JHN",
        chapter: 5,
        startVerse: 39,
        endVerse: 40,
        role: "Warning Against Cold Study",
        insight:
          "Warns that you can diligently dissect every letter seeking life while tragically refusing to come straight to the Person to whom those Scriptures testify.",
      },
    ],
    ancientWorldDepth: {
      headline: "The 60-Stadia Walk and Ancient Midrashic Reading",
      body: "First-century Jewish rabbis cherished intertextual synthesis (linking Torah, Prophets, and Writings via verbal echoes), yet rival schools risked drowning plain context inside speculative wordplays. Jesus on the Emmaus road (~60 stadia, or seven miles—roughly a two-hour journey) models disciplined redemptive-historical synthesis instead: He anchors everything in real covenant necessity (suffering → glory) across the whole canon. Likewise, Paul's term theopneustos addresses young Timothy amid false myths and endless genealogies—grounding Christian theology firmly inside God's enduring written breath.",
    },
    faithSignificance: {
      headline: "Every Lexicon, Verb Tense, and Footnote Exists Only to Set Hearts Burning Around Jesus",
      gospelConnection:
        "Good hermeneutics never treats Scripture as a puzzle box for clever elites. It reads Hebrew, Aramaic, and Greek with rigorous honesty precisely so we do not distort what God actually breathed—and then lifts our eyes straight to the risen Teacher who turns confusion into joy.",
      whyItMatters:
        "Split apart, the two rails crash: devotion without grammar spirals into arbitrary allegories and harmful misreadings, while grammar without devotion dries into cold arrogance (John 5:39–40). Keeping both rails locked guards a lifetime of faithful, joyful study.",
      livingApplication:
        "Choose one simple habit for every future Bible study: before checking a lexicon or writing a note, pray Luke 24:45 ('Open my mind to understand'); after finishing, check Luke 24:32 ('Did this make me love Jesus and others more deeply?').",
    },
    godCharacterRecap: {
      headline: "The Risen Teacher Still Walks Beside Honest Students Until Minds Clear and Hearts Burn.",
      attributes: ["Master Interpreter", "Patient Road-Walker", "Scripture-Breathing God", "Heart-Ignitor"],
      summary:
        "Never graduate past humility: every scholar remains a learner walking beside Christ across God-breathed Scriptures.",
    },
    quiz: [
      {
        prompt:
          "What two essential guardrails must always travel together in faithful biblical scholarship according to Luke 24:27, 32 and John 5:39?",
        options: [
          "Rapid canonical surveying across large sections while bypassing original historical syntax and literary context",
          "Honest grammatical-historical reading paired with humble, Christ-centered devotion that warms the heart",
          "Detached academic criticism maintaining skeptical neutrality toward Old Testament prophetic anticipation",
          "Subjective devotional intuition prioritized freely above plain historical grammar and covenant context",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Luke 24:27, 32; John 5:39",
        explanation:
          "Grammar without love breeds pride (John 5:39); devotion without context breeds error. Sound scholarship holds both firmly together.",
      },
      {
        prompt:
          "What does the precise Greek force of Paul's hapax adjective theopneustos (G2315) in 2 Timothy 3:16 emphasize?",
        options: [
          "Human authors wrote under heightened emotional inspiration parallel to classical Attic tragic poets",
          "Subsequent translation committees share identical miraculous protection when updating vernacular editions",
          "Old Testament scrolls served merely provisional value until apostolic Gospels replaced earlier covenant texts",
          "Scripture comes from God Himself, breathed out by Him and trustworthy for teaching and training",
        ],
        correctIndex: 3,
        kind: "context",
        connectionRef: "2 Tim 3:16–17",
        explanation:
          "Passive-oriented theopneustos (G2315) highlights divine origin ('breathed out by God'), echoing creative breath imagery (Gen 1:2; 2:7) rather than mere human poetic feeling.",
      },
      {
        prompt:
          "Which key academic discipline takes its name directly from Luke 24:27's verb diermēneusen ('He explained/interpreted')?",
        options: [
          "Hermeneutics, the discipline of faithful Scripture interpretation",
          "Homiletics, the art of structured congregational preaching",
          "Epigraphy, the transcription of ancient stone inscriptions",
          "Paleography, the dating of antique handwritten manuscripts",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Luke 24:27",
        explanation:
          "Intensifying hermēneuō with dia-, diermēneusen (G1329) literally models thorough, faithful interpretation centered on the risen Christ.",
      },
    ],
    reflectionPrompt:
      "After diving deep into Hebrew roots, Greek tenses, and manuscripts, is your heart warmer, gentler, and humbler toward Jesus and people—or merely fuller of facts?",
  },

  "sch-w7-grand-capstone-500": {
    scopeKind: "macro-context",
    scopeSummary:
      "We zoom all the way back to stand on the very last page of the sixty-six-book canon (Revelation 22:16–21), watching Genesis 1:1's creating light close in free water and abiding grace.",
    discoveryHook:
      "You have arrived at the summit of the chronological Scholar Track—stretching from the first Hebrew stroke of Genesis 1:1 to the last Greek blessing of Revelation 22:21. Pause and notice what Scripture chooses for its final breath. It does not close with a clenched fist, a complicated rulebook, or a gloomy farewell. Jesus names Himself both David's Root and Offspring, the bright Morning Star; the Spirit and Bride fling the door wide open with a zero-price invitation ('Come!'); and the Bible lands forever on one shining anchor: grace.",
    wordUnpacking: [
      {
        heading: "Hē Rhiza Kai to Genos Dauid — Two Natures in One Line",
        originalScript: "ἐγώ εἰμι ἡ ῥίζα καὶ τὸ γένος Δαυίδ",
        dir: "ltr",
        translit: "egō eimi hē rhiza kai to genos Dauid",
        strongs: "G4491",
        lens: "canonical-echo",
        body: "Jesus compresses full deity and full humanity into a single paradox. As ῥίζα (G4491, 'Root,' echoing Isaiah 11:10), He precedes David as eternal divine Source; as γένος (G1085, 'Offspring/descendant'), He is born inside human history as David's rightful royal heir. Immediately He crowns it with ὁ ἀστὴρ ὁ λαμπρὸς ὁ πρωϊνός (G792 + G2986 + G4407, 'the bright Morning Star'), echoing Balaam's ancient oracle (Num 24:17) and heralding eternal dawn after a long night.",
      },
      {
        heading: "Dōrean — The Final Invitation Carries Zero Price Tag",
        originalScript: "ὁ θέλων λαβέτω ὕδωρ ζωῆς δωρεάν",
        dir: "ltr",
        translit: "ho thelōn labetō hydōr zōēs dōrean",
        strongs: "G1432",
        lens: "canonical-echo",
        body: "Right before the Bible ends, the Spirit and the Bride join voices in a threefold 'Come!' (ἔρχου, v. 17) aimed at every thirsty soul—echoing Revelation 21:6 and Isaiah 55:1. Watch δωρεάν (G1432, 'freely, without charge'): after thousands of laws, sacrifices, and centuries of human striving, the last offer standing on the counter of Scripture is still pure unmerited gift. No scholar earns entry with footnotes; only thirsty sinners come and drink.",
      },
      {
        heading: "Erchou, Kyrie Iēsou — Aramaic Maranatha in Greek",
        originalScript: "ἀμήν, ἔρχου κύριε Ἰησοῦ",
        dir: "ltr",
        translit: "amēn, erchou kyrie Iēsou",
        strongs: "G2064",
        lens: "structure",
        body: "Hear all three biblical languages converge on the canon's final page! Hebrew אָמֵן (ʾāmēn, 'truly/so be it') links directly with ἔρχου, κύριε Ἰησοῦ (G2064 + G2962 + G2424)—the verbatim Greek rendering of the earliest church's Aramaic prayer Maranatha (1 Cor 16:22; Didache 10.6). Faithful exegesis never ends inside a dusty library; it ends kneeling beside the Bride with eyes lifted toward the eastern sky.",
      },
      {
        heading: "Hē Charis Meta Pantōn — Grace Closes the Entire Canon",
        originalScript: "ἡ χάρις τοῦ κυρίου Ἰησοῦ μετὰ πάντων",
        dir: "ltr",
        translit: "hē charis tou kyriou Iēsou meta pantōn",
        strongs: "G5485",
        lens: "structure",
        body: "Look at the Bible's final textual crux in verse 21. Codex A (NA28) reads the sweeping short form μετὰ πάντων ('with all'); Codex א expands liturgically to 'with all the saints, Amen'; Byzantine copies align with Paul's letters ('with all of you, Amen'). Yet every single surviving witness lands all 1,189 chapters on the exact same anchor word: χάρις (G5485, 'grace'). Genesis 1 opens in creating goodness; Revelation 22 closes in eternal grace.",
      },
    ],
    companionScriptures: [
      {
        ref: "Numbers 24:17",
        bookCode: "NUM",
        chapter: 24,
        startVerse: 17,
        endVerse: 17,
        role: "Star Prophecy",
        insight:
          "Balaam's startling oracle foresees 'a star coming out of Jacob and a scepter rising from Israel'—fulfilled on the last page in the Bright Morning Star.",
      },
      {
        ref: "Isaiah 11:10",
        bookCode: "ISA",
        chapter: 11,
        startVerse: 10,
        endVerse: 10,
        role: "Root of Jesse",
        insight:
          "Reveals the Root of Jesse standing as a banner for the peoples whom the nations rally around—bridged directly into Jesus' self-title in Rev 22:16.",
      },
      {
        ref: "1 Corinthians 16:22–23",
        bookCode: "1CO",
        chapter: 16,
        startVerse: 22,
        endVerse: 23,
        role: "Maranatha Echo",
        insight:
          "Preserves the earliest church's untranslated Aramaic cry 'Marana tha' ('Come, our Lord!') immediately followed by 'the grace of the Lord Jesus be with you'—mirroring Rev 22:20–21.",
      },
      {
        ref: "Genesis 1:1–3",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        role: "First Bookend",
        insight:
          "Creation's first light meets the canon's closing Bright Morning Star, proving one single Author finished every promise He opened.",
      },
    ],
    ancientWorldDepth: {
      headline: "Covenant Scroll Safeguards and the Final Blessing of the Canon",
      body: "Verses 18–19 echo Moses' classic ancient Near Eastern treaty protection formula (Deut 4:2; 12:32), warning against adding to or deleting from the sacred scroll—not to trigger panic over innocent scribal slips, but to guard the integrity of the prophetic witness against deliberate distortion. Right afterward, the canon refuses to close on warning: Revelation 22:20–21 adapts first-century epistolary farewells into the global church's closing liturgy, uniting Hebrew Amen, Aramaic Maranatha, and Greek Charis into a single timeless benediction.",
    },
    faithSignificance: {
      headline: "Close the Lexicon, Lift Your Eyes, and Step Forward Inside Pure Grace",
      gospelConnection:
        "Across Genesis to Revelation, every verb tense, chiasm, covenant oath, manuscript witness, and sacrificial shadow converges on one Person: Jesus, eternal Root and human Offspring, holding out living water freely (dōrean) and closing history with abiding grace (charis).",
      whyItMatters:
        "Exhaustion sets in when believers imagine faith as climbing an endless ladder of performance. Ending the entire Bible with 'Come—and the grace of the Lord Jesus be with all' reminds every scholar and every struggling beginner alike that God initiates, carries, and completes our salvation by gift.",
      livingApplication:
        "Congratulations on completing the Master Scholar Track journey from Genesis 1:1 to Revelation 22:21! Take five quiet minutes today to share one favorite original-language insight with a friend—and end your own prayer tonight simply whispering, 'Amen. Come, Lord Jesus.'",
    },
    godCharacterRecap: {
      headline: "From Creating Light to the Bright Morning Star, Scripture Closes With One Word: Grace.",
      attributes: ["Root & Offspring", "Bright Morning Star", "Free-Water Giver", "Grace-Forever Lord"],
      summary:
        "Hebrew, Aramaic, and Greek unite on the Bible's closing page to leave God's people standing inside unmerited grace, longing expectantly for Christ's dawn.",
    },
    quiz: [
      {
        prompt:
          "How does Jesus' self-title 'the Root and the Offspring of David' (Revelation 22:16) encapsulate the mystery of His person?",
        options: [
          "It functions primarily as synonymous poetic parallelism emphasizing royal Davidic descent without distinct nuance",
          "It echoes Second Temple traditions attributing apocalyptic revelations pseudonymously to Israel's monarch David",
          "As Root He precedes David as divine Source, while as Offspring He descends as human Messiah",
          "It contrasts Solomon's peaceful dynasty against earlier tribal judges",
        ],
        correctIndex: 2,
        kind: "typology",
        connectionRef: "Rev 22:16; Isa 11:1, 10",
        explanation:
          "Uniting rhiza (G4491, Source/origin, Isa 11:10) and genos (G1085, royal descendant) packs full deity and full humanity side by side onto the closing page of the canon.",
      },
      {
        prompt:
          "Which early Aramaic Christian prayer preserved in 1 Corinthians 16:22 stands directly behind Greek 'Erchou, Kyrie Iēsou' (Rev 22:20)?",
        options: [
          "Maranatha, uniting Hebrew Amen, Aramaic longing, and Greek benediction",
          "Talitha koum, calling sleeping saints gently back into physical life",
          "Eloi, eloi, lema sabachthani, echoing Psalm 22's final cry of lament",
          "Hosanna in the highest, welcoming the Davidic King into Jerusalem",
        ],
        correctIndex: 0,
        kind: "connection",
        connectionRef: "Rev 22:20; 1 Cor 16:22",
        explanation:
          "Both Paul (1 Cor 16:22) and John (Rev 22:20) pair the Aramaic-rooted cry for Christ's return ('Our Lord, come!') immediately beside the benediction of the grace of the Lord Jesus.",
      },
      {
        prompt:
          "Despite minor manuscript expansions in Revelation 22:21 ('with all' vs. 'with all the saints' vs. 'with all of you'), what single gift-word anchors every witness of the Bible's final verse?",
        options: [
          "Nomos, closing the canon with an enduring demand to maintain covenant fidelity by law",
          "Charis, testifying that from creation's light to eternal dawn, salvation rests in free gift",
          "Krima, concluding Scripture with sober reverence before the final courtroom of judgment",
          "Sigē, signaling the reverent cessation of further prophetic speech awaiting Christ's return",
        ],
        correctIndex: 1,
        kind: "hermeneutics",
        connectionRef: "Rev 22:21",
        explanation:
          "Codex A's shorter meta pantōn best explains the liturgical expansions, yet every witness unanimously finishes Scripture anchored in hē charis tou kyriou Iēsou (G5485, 'grace').",
      },
    ],
    reflectionPrompt:
      "Looking back across the entire sweep from Genesis 1:1 to Revelation 22:21, which single attribute of God will you treasure most deeply for the rest of your life—and how will you pray 'Come, Lord Jesus' today?",
  },
};
