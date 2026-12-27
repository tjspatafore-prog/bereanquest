import type { AdvancedStudyGuide } from "./types";

export const ADVANCED_GUIDES_PART_7: Record<string, AdvancedStudyGuide> = {
  "adv-colossians-1": {
    canonicalThread: {
      arcTitle: "Image of God & Cosmic Creation",
      nodes: [
        {
          ref: "Gen 1:26–27",
          stage: "Creation Image",
          summary:
            "Humanity is fashioned as God's royal *image* (*ṣelem*) to mediate His rule over creation—a vocation broken by rebellion.",
        },
        {
          ref: "Ps 89:27",
          stage: "Royal Firstborn",
          summary:
            "God appoints the Davidic king as His *firstborn*, the highest of earthly kings—proving 'firstborn' signifies supreme rank, not chronology.",
        },
        {
          ref: "Prov 8:22–31",
          stage: "Wisdom at Creation",
          summary:
            "Personified Wisdom stands beside the Creator as master craftsman, framing the poetic grammar Paul elevates straight onto the eternal Son.",
        },
        {
          ref: "Col 1:15–23",
          stage: "Cosmic Christ Hymn",
          summary:
            "Paul unveils Jesus as the exact visible *eikōn* of the invisible God, Creator and sustainer (*synestēken*) of every throne, and cosmic peacemaker through the cross.",
          isCurrent: true,
        },
        {
          ref: "Rev 5:11–13",
          stage: "Cosmic Worship",
          summary:
            "Every creature in heaven, on earth, and under the earth echoes the Colossian hymn—rendering identical praise to the One on the throne and the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "The Image & Sustainer of the First Creation",
        fulfillmentTag: "Gen 1:26–27 & Ps 89:27 fulfilled in the Creator-Son",
        tone: "gold",
        bookCode: "COL",
        chapter: 1,
        startVerse: 15,
        endVerse: 17,
      },
      {
        label: "Head of New Creation & Cosmic Reconciliation",
        fulfillmentTag: "Resurrection launches new humanity and peace via the cross",
        tone: "navy",
        bookCode: "COL",
        chapter: 1,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "From Alienated Enemies to Firmly Grounded Saints",
        fulfillmentTag: "Objective cosmic peace applied personally in the gospel",
        tone: "emerald",
        bookCode: "COL",
        chapter: 1,
        startVerse: 21,
        endVerse: 23,
      },
    ],
    cultureContrast: {
      cultureLabel: "Lycus Valley Syncretism & Stoic Cosmology",
      cultureView:
        "Middle Platonist and Stoic thinkers imagined an aloof supreme deity bridged by tiers of intermediary spirits, angels, or cosmic *elementa*. Humans appeased lesser powers through ascetic taboos and secret wisdom to survive fate.",
      scriptureLabel: "Full Deity & Direct Reconciliation in Christ",
      scriptureSubversion:
        "Paul collapses every spiritual ladder: all divine *fullness* dwells bodily in Jesus (Col 1:19). Every throne and authority was made *by* Him and *for* Him, so believers need zero extra mediators beyond the crucified Son.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader cites 'firstborn over all creation' (Col 1:15) to argue Jesus was the very first creature God made. How does immediate context and OT usage refute this?",
      options: [
        "Verse 16 explicitly says *all things* were created in, through, and for Him, and Ps 89:27 uses 'firstborn' as a royal title of supreme rank and inheritance.",
        "Greek 'firstborn' (*prōtotokos*) always meant the youngest member of a household who later earned promotion.",
        "Paul is quoting a Roman census formula about property taxes rather than making any claim about Christ's origin.",
        "Verse 15 refers only to Jesus' earthly birth in Bethlehem and ignores His pre-existence before creation.",
      ],
      correctIndex: 0,
      explanation:
        "A creature cannot create 'all things' (v. 16) or hold everything together (v. 17). Paired with Ps 89:27 and Col 1:18 ('firstborn from among the dead'), *prōtotokos* declares Christ's unrivaled royal preeminence over both creation and new creation.",
      kind: "hermeneutics",
      connectionRef: "Ps 89:27",
    },
  },

  "adv-col-2-triumph": {
    canonicalThread: {
      arcTitle: "Debt Canceled & Powers Disarmed",
      nodes: [
        {
          ref: "Exod 12:12",
          stage: "Judgment on Gods",
          summary:
            "At the Exodus, YHWH delivers Israel by executing public judgment against Egypt's gods—establishing salvation as divine triumph over hostile powers.",
        },
        {
          ref: "Deut 27:26",
          stage: "Legal Curse Record",
          summary:
            "Sinai's covenant stipulations carried a binding curse for violation, exposing humanity's unpaid legal liability before a holy God.",
        },
        {
          ref: "Col 2:8–15",
          stage: "Cross as Triumph",
          summary:
            "Paul flips Rome's symbol of shame into a triumphal procession: Christ nails the signed *cheirographon* debt certificate to the cross and parades disarmed powers.",
          isCurrent: true,
        },
        {
          ref: "Eph 1:20–22",
          stage: "Seated Above Rulers",
          summary:
            "The resurrection victory enthrones Christ far above every rule and authority, securing the church's freedom from spiritual intimidation.",
        },
      ],
    },
    movements: [
      {
        label: "Warning Against Empty Philosophy & Bodily Fullness",
        fulfillmentTag: "Completeness in Christ counters spiritual add-on systems",
        tone: "terracotta",
        bookCode: "COL",
        chapter: 2,
        startVerse: 8,
        endVerse: 10,
      },
      {
        label: "Circumcision of Heart & Union in Baptism",
        fulfillmentTag: "Deut 30:6 heart-renewal realized by dying and rising with Christ",
        tone: "navy",
        bookCode: "COL",
        chapter: 2,
        startVerse: 11,
        endVerse: 12,
      },
      {
        label: "The Nailed IOU & Cosmic Victory Parade",
        fulfillmentTag: "Forgiveness and Roman triumph converge at the cross",
        tone: "gold",
        bookCode: "COL",
        chapter: 2,
        startVerse: 13,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Triumphus & Debt Bondage",
      cultureView:
        "In Rome, the *triumphus* paraded a victorious general through crowds while chained captives walked behind in humiliation. Meanwhile, a signed *cheirographon* sealed crippling debts that could drag families into ruin.",
      scriptureLabel: "Calvary as Rome's Inverted Parade",
      scriptureSubversion:
        "By Roman standards, crucifixion was the ultimate loss—yet Paul reveals the cross as heaven's *triumphus*. Christ publicly strips hostile powers of their accusing leverage by wiping clean the signed ledger standing against sinners.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: When Paul warns against 'philosophy and empty deception' (Col 2:8), what is he targeting in this letter?",
      options: [
        "All secular literacy, mathematics, and medical study undertaken by Christians in Roman cities.",
        "The entire Old Testament law code, which Paul calls deceptive human mythology with zero value.",
        "Human-invented spiritual add-ons—traditions and elemental rules that treat Christ as insufficient for fullness and maturity.",
        "Only formal university lectures taught inside Athens by Epicurean professors.",
      ],
      correctIndex: 2,
      explanation:
        "Col 2:8–23 defines the threat: syncretistic teachings claiming believers need extra rituals, visions, or ascetic rules beyond Christ. Paul counters with sufficiency: 'in Him you have been made complete' (v. 10).",
      kind: "hermeneutics",
      connectionRef: "Col 2:16–23",
    },
  },

  "adv-w6-col-3-4-ethics": {
    canonicalThread: {
      arcTitle: "New Humanity & Renewed Image",
      nodes: [
        {
          ref: "Gen 3:7",
          stage: "Shame Garments",
          summary:
            "After the fall, humans stitch together inadequate coverings in fear and division—signaling fractured identity and social hostility.",
        },
        {
          ref: "Isa 61:10",
          stage: "Robes of Salvation",
          summary:
            "Isaiah foresees redeemed exiles clothed by God in garments of salvation and righteousness, trading ash and grief for restored dignity.",
        },
        {
          ref: "Col 3:1–17",
          stage: "Put On the New Self",
          summary:
            "Raised with Christ, believers strip off old relational vices, transcend every ethnic and caste wall, and clothe themselves in love under Christ's peace.",
          isCurrent: true,
        },
        {
          ref: "Gal 3:27–28",
          stage: "One Body in Christ",
          summary:
            "Baptism clothes diverse believers in Christ Himself, dissolving ancient hierarchies of Jew/Greek and slave/free into equal family membership.",
        },
      ],
    },
    movements: [
      {
        label: "Hidden Life Above: Indicative Before Imperative",
        fulfillmentTag: "Resurrection identity grounds moral transformation",
        tone: "navy",
        bookCode: "COL",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Stripping Off the Old Self & Erasing Caste Walls",
        fulfillmentTag: "New humanity renewed in the Creator's image (Gen 1:27)",
        tone: "terracotta",
        bookCode: "COL",
        chapter: 3,
        startVerse: 5,
        endVerse: 11,
      },
      {
        label: "Clothing the Community in Love, Peace & Worship",
        fulfillmentTag: "Christ's peace acts as umpire over the shared body",
        tone: "emerald",
        bookCode: "COL",
        chapter: 3,
        startVerse: 12,
        endVerse: 17,
      },
      {
        label: "Watchful Prayer & Gracious, Salt-Seasoned Speech",
        fulfillmentTag: "Inner renewal overflows into credible witness to outsiders",
        tone: "gold",
        bookCode: "COL",
        chapter: 4,
        startVerse: 2,
        endVerse: 6,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Status Stratification",
      cultureView:
        "Roman society rigidly ranked citizens above provincials, free persons above slaves, and civilized Greeks above nomadic 'barbarians' and Scythians—assuming moral virtue belonged chiefly to educated elites.",
      scriptureLabel: "One Wardrobe, Zero Caste Walls",
      scriptureSubversion:
        "Col 3:11 shatters social prestige: in the new humanity there is neither Greek nor Jew, Scythian nor slave nor free, because 'Christ is all and is in all.' Every believer wears the identical royal garment of compassion and love.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone reads Col 3:1–5 as a self-improvement ladder—'put to death sin first, and then your life will be hidden with Christ.' What structural clue reverses that order?",
      options: [
        "Verses 1–4 are addressed exclusively to apostles, whereas vv. 5–17 apply to ordinary converts trying to earn salvation.",
        "Paul uses the word 'therefore' after already declaring in vv. 1–3 that believers *have been raised* and *died*—ethics flow from accomplished union with Christ.",
        "Col 3:5 teaches that believers do not actually struggle with sin once they are baptized in water.",
        "Setting one's mind on things above means withdrawing physically from all family duties and public vocations.",
      ],
      correctIndex: 1,
      explanation:
        "Paul anchors every command (vv. 5, 8, 12) in finished gospel indicatives (vv. 1, 3: 'you have been raised... you died... your life is now hidden'). Christian transformation expresses new identity rather than attempting to purchase it.",
      kind: "hermeneutics",
      connectionRef: "Rom 6:4–11",
    },
  },

  "adv-w6-phm-1-brother": {
    canonicalThread: {
      arcTitle: "Debt Transfer & Redeemed Kinship",
      nodes: [
        {
          ref: "Lev 25:47–49",
          stage: "Kinsman-Redeemer",
          summary:
            "Israel's Torah allowed a close relative (*gōʾēl*) to pay the redemption price freeing an indebted kinsman from bondage.",
        },
        {
          ref: "Isa 53:4–6",
          stage: "Debt Borne by Another",
          summary:
            "The Suffering Servant absorbs the guilt and penalty owed by the rebellious, modeling substitutionary payment for another's wrong.",
        },
        {
          ref: "Phm 1:1–25",
          stage: "Gospel in Miniature",
          summary:
            "Paul sends runaway Onesimus back not under threat of lash but as a 'beloved brother,' signing a personal promissory note to cover every debt.",
          isCurrent: true,
        },
        {
          ref: "2 Cor 5:21",
          stage: "Great Exchange",
          summary:
            "What Paul writes in ink to Philemon mirrors the cosmic transaction of the cross: Christ assumes our ledger so we receive His standing.",
        },
      ],
    },
    movements: [
      {
        label: "A Public House-Church Greeting & Partnership Praise",
        fulfillmentTag: "Personal appeal framed before the watching congregation",
        tone: "navy",
        bookCode: "PHM",
        chapter: 1,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Graceful Appeal: From 'Useless' Slave to Beloved Brother",
        fulfillmentTag: "Shared sonship overturns master-slave hierarchy inside out",
        tone: "emerald",
        bookCode: "PHM",
        chapter: 1,
        startVerse: 8,
        endVerse: 16,
      },
      {
        label: "Substitutionary Ledger: 'Charge It to My Account'",
        fulfillmentTag: "Concrete enactment of Christ's debt-bearing grace (Isa 53:5)",
        tone: "gold",
        bookCode: "PHM",
        chapter: 1,
        startVerse: 17,
        endVerse: 21,
      },
      {
        label: "Guest Room Expectancy & Shared Mission Team",
        fulfillmentTag: "Accountability wrapped in apostolic warmth and prayer",
        tone: "terracotta",
        bookCode: "PHM",
        chapter: 1,
        startVerse: 22,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Slavery & Fugitivus Law",
      cultureView:
        "Roman law treated a runaway slave (*fugitivus*) as stolen property liable to branding, flogging, or crucifixion. Returning one without force or restitution defied the household head's absolute authority (*patria potestas*).",
      scriptureLabel: "No Longer a Slave, Better Than a Slave",
      scriptureSubversion:
        "Rather than calling a violent revolt Rome would crush, Paul detonates slavery's core premise from within: addressing Philemon's church publicly (v. 2), he commands brotherly welcome equal to welcoming the apostle himself (v. 17).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some readers argue Philemon endorses Roman slavery because Paul sends Onesimus back without explicitly outlawing the institution. Which textual feature counters that reading?",
      options: [
        "Paul tells Philemon to keep Onesimus permanently chained in the fields so he can repay his financial loss.",
        "Paul asks Philemon to verify Roman legal statutes before deciding whether Christians may worship beside slaves.",
        "Paul writes privately to Philemon alone and hides the letter from the rest of the Lycus Valley church.",
        "Paul tells the whole house church to watch as he insists Philemon welcome Onesimus 'no longer as a slave, but... as a beloved brother'—and hints at doing 'even more than I ask' (v. 21).",
      ],
      correctIndex: 3,
      explanation:
        "By reading the appeal aloud to the house church (v. 2), reframing Onesimus as a beloved brother 'both in the flesh and in the Lord' (v. 16), promising full repayment (v. 18–19), and trusting Philemon will do 'even more' (v. 21), Paul dissolves the dehumanizing logic of slavery from the inside.",
      kind: "hermeneutics",
      connectionRef: "Gal 3:28",
    },
  },

  "adv-1ti-1-3-hymn": {
    canonicalThread: {
      arcTitle: "Mercy Displayed & Christological Creed",
      nodes: [
        {
          ref: "Exod 34:6–7",
          stage: "Slow to Anger",
          summary:
            "At Sinai, YHWH proclaims His defining name: compassionate, gracious, slow to anger, and abounding in steadfast love—mercy's canonical bedrock.",
        },
        {
          ref: "1 Tim 1:12–17",
          stage: "Exhibit A of Mercy",
          summary:
            "Paul calls himself 'the worst of sinners' in the present tense so Jesus' patience toward him becomes a permanent prototype for future believers.",
          isCurrent: true,
        },
        {
          ref: "Phil 2:6–11",
          stage: "Early Christ Hymn",
          summary:
            "Like 1 Tim 3:16, Philippians preserves rhythmic earliest-church confession celebrating the Son's humble incarnation and cosmic vindication.",
        },
        {
          ref: "Rev 1:17–18",
          stage: "Eternal Living King",
          summary:
            "The doxology to the 'King eternal, immortal, invisible' echoes into Revelation's vision of the risen Christ holding life forever.",
        },
      ],
    },
    movements: [
      {
        label: "Grace Overflowing to the Chief of Sinners",
        fulfillmentTag: "Paul's rescue serves as prototype (*hypotypōsis*) of Christ's patience",
        tone: "emerald",
        bookCode: "1TI",
        chapter: 1,
        startVerse: 12,
        endVerse: 16,
      },
      {
        label: "Doxology to the Eternal, Immortal King",
        fulfillmentTag: "Remembered mercy erupts straight into public worship",
        tone: "gold",
        bookCode: "1TI",
        chapter: 1,
        startVerse: 17,
        endVerse: 17,
      },
      {
        label: "Household Pillar & Six-Line Mystery Hymn",
        fulfillmentTag: "Incarnation, vindication, global proclamation, and glory",
        tone: "navy",
        bookCode: "1TI",
        chapter: 3,
        startVerse: 14,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Benefaction & Civic Virtue",
      cultureView:
        "Roman elites prized *virtus* and spotless public honor; religious devotion honored patrons who rewarded worthy citizens while scorning disgraced outsiders or violent offenders as irredeemable stains.",
      scriptureLabel: "Mercy Showcased on the Least Worthy",
      scriptureSubversion:
        "Instead of hiding his past as a violent persecutor, Paul hangs it in grace's showroom. True greatness belongs to a Savior who comes specifically 'into the world to save sinners'—turning broken history into living proof of divine patience.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Paul write 'of whom I *am* the worst' (present tense, 1 Tim 1:15) and follow it immediately with the creed in 3:16?",
      options: [
        "He was secretly continuing to persecute Christians in Ephesus while writing the letter.",
        "He believed personal guilt can never be forgiven until a believer reaches the end of life.",
        "He frames himself as a lasting sample of Christ's unlimited patience, anchoring church life not in human perfection but in the revealed mystery of Christ.",
        "He wanted to disqualify himself from writing further apostolic letters to Timothy.",
      ],
      correctIndex: 2,
      explanation:
        "Paul does not indulge false humility or ongoing rebellion; v. 16 explicitly states the purpose ('so that in me... Christ Jesus might display His perfect patience'). Accurate self-awareness fuels awe, not despair—culminating in doxology (1:17) and Christ-centered confession (3:16).",
      kind: "hermeneutics",
      connectionRef: "Rom 5:8",
    },
  },

  "adv-w6-1ti-4-6-content": {
    canonicalThread: {
      arcTitle: "True Wealth & Eternal Contentment",
      nodes: [
        {
          ref: "Prov 30:8–9",
          stage: "Contentment Prayer",
          summary:
            "Israel's wisdom tradition asks neither crushing poverty nor proud surplus—just daily bread that keeps the heart tethered to God.",
        },
        {
          ref: "Matt 6:19–21",
          stage: "Heavenly Treasure",
          summary:
            "Jesus redirects disciples from moth-eaten vaults toward eternal treasure, diagnosing where the heart's true allegiance resides.",
        },
        {
          ref: "1 Tim 6:6–19",
          stage: "Godliness With Contentment",
          summary:
            "Writing to affluent Ephesus, Paul exposes the *love* of money as destructive while coaching wealthy believers to invest generously in 'what is truly life.'",
          isCurrent: true,
        },
        {
          ref: "Phil 4:11–13",
          stage: "Learned Contentment",
          summary:
            "Paul practices what he preaches to Timothy: whether living in plenty or in want, Christ supplies durable inward sufficiency.",
        },
      ],
    },
    movements: [
      {
        label: "Training for Godliness & Youthful Credibility",
        fulfillmentTag: "Spiritual discipline outlasts fleeting physical training",
        tone: "navy",
        bookCode: "1TI",
        chapter: 4,
        startVerse: 6,
        endVerse: 16,
      },
      {
        label: "Godliness With Contentment vs. Craving Wealth",
        fulfillmentTag: "The *love* of money—not material creation—pierces the soul",
        tone: "terracotta",
        bookCode: "1TI",
        chapter: 6,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "The Good Confession Before the Immortal King",
        fulfillmentTag: "Fleeing greed mirrors Christ's fearless witness before Pilate",
        tone: "gold",
        bookCode: "1TI",
        chapter: 6,
        startVerse: 11,
        endVerse: 16,
      },
      {
        label: "A Pastoral Strategy for Wealthy Believers",
        fulfillmentTag: "Enjoyment paired with open-handed generosity stores up eternity",
        tone: "emerald",
        bookCode: "1TI",
        chapter: 6,
        startVerse: 17,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ephesian Artemisium Banking & Patronage",
      cultureView:
        "Ephesus boasted the Temple of Artemis—one of Asia Minor's premier deposit banks. Wealth bought statues, civic prestige, and traveling rhetoricians who peddled philosophy and religion for impressive speaker fees.",
      scriptureLabel: "Uncertain Riches vs. Generous Creator",
      scriptureSubversion:
        "Paul refuses both prosperity greed and joyless asceticism: God richly gives creation 'for our enjoyment' (v. 17), yet anchors security not in Artemis' vaults but in radical generosity that deposits wealth in eternity.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: People often quote 1 Tim 6:10 as 'money is the root of all evil' and conclude wealthy Christians must be sinning. How does reading vv. 10 and 17–19 together correct both errors?",
      options: [
        "Verse 10 condemns the *love* (craving) of money as a root of all kinds of evil, and vv. 17–19 never tell rich believers to despise material gifts—they charge them to be humble and generous.",
        "Verse 17 applies only to Roman senators who had not yet converted to Christianity.",
        "Paul contradicts v. 10 in v. 17 because he forgot what he had dictated earlier in the letter.",
        "Godliness with contentment means refusing every paycheck and living exclusively on temple donations.",
      ],
      correctIndex: 0,
      explanation:
        "Precision matters: money itself is an amoral tool, and God 'richly provides us with everything for our enjoyment' (v. 17). The spiritual snare is *philargyria*—loving money as a rival god (v. 10).",
      kind: "hermeneutics",
      connectionRef: "Matt 6:24",
    },
  },

  "adv-w6-tit-1-2-crete": {
    canonicalThread: {
      arcTitle: "Grace That Forms a Distinct People",
      nodes: [
        {
          ref: "Exod 19:5–6",
          stage: "Treasured Possession",
          summary:
            "Redeemed out of Egypt, Israel is called God's own treasured possession (*sĕgullâ*)—a phrase Titus 2:14 lifts straight onto the church.",
        },
        {
          ref: "Ezek 36:25–27",
          stage: "Purified Heart",
          summary:
            "God promises to cleanse His people internally and place His Spirit within them so obedience springs from transformed desire.",
        },
        {
          ref: "Tit 2:11–14",
          stage: "Grace as Tutor",
          summary:
            "The appearing of God's grace (*epiphaneia*) trains believers to renounce ungodliness and await 'our great God and Savior Jesus Christ.'",
          isCurrent: true,
        },
        {
          ref: "1 Pet 2:9–12",
          stage: "Winsome Public Witness",
          summary:
            "Across hostile provinces, visible good works silence slander and invite skeptical neighbors to glorify God.",
        },
      ],
    },
    movements: [
      {
        label: "Appointing Steadfast Elders in Tough Towns",
        fulfillmentTag: "Character qualifies leaders to guard sound teaching",
        tone: "navy",
        bookCode: "TIT",
        chapter: 1,
        startVerse: 5,
        endVerse: 9,
      },
      {
        label: "Silencing Profit-Driven Deceivers on Crete",
        fulfillmentTag: "Exposure of hypocrisy where deeds contradict professed knowledge",
        tone: "terracotta",
        bookCode: "TIT",
        chapter: 1,
        startVerse: 10,
        endVerse: 16,
      },
      {
        label: "Intergenerational Beauty That Adorns the Gospel",
        fulfillmentTag: "Every age and station visibly 'cosmeticizes' (*kosmōsin*) the truth",
        tone: "emerald",
        bookCode: "TIT",
        chapter: 2,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "Grace's Pedagogy & Christ's Appearing",
        fulfillmentTag: "Exod 19:5 treasured people redeemed to be zealous for good",
        tone: "gold",
        bookCode: "TIT",
        chapter: 2,
        startVerse: 11,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cretan Cynicism & Imperial Epiphaneia",
      cultureView:
        "Even Cretan poet Epimenides mocked local cynicism and greed (1:12). Meanwhile, Greek cities used *epiphaneia* ('appearing') to celebrate emperors arriving with pomp, expecting virtue to flow from strict law and social fear.",
      scriptureLabel: "Grace Arrives as Patient Mentor",
      scriptureSubversion:
        "Paul claims *epiphaneia* for Jesus' grace (2:11) and coming glory (2:13). Instead of retreating from Crete's cynical harbors, humble multi-generational integrity turns ordinary households—and even slaves—into irresistible advertisements for God.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: In Titus 2:11–14, what actually powers the ethical instructions given to older and younger Cretan believers in vv. 1–10?",
      options: [
        "Fear that Crete's Roman governor would revoke church meeting permits if believers broke island customs.",
        "Pure willpower inspired by Epimenides' ancient poetry about disciplined Cretan citizens.",
        "The conviction that good works must first accumulate enough merit before God's grace can forgive anyone.",
        "The appearing of God's saving *grace*, which actively tutors (*paideuousa*) believers because Christ already gave Himself to redeem them as His own people.",
      ],
      correctIndex: 3,
      explanation:
        "Notice the conjunction 'For' opening v. 11! Sound ethics (vv. 1–10) do not generate grace—grace generates sound ethics, educating believers patiently as they await Christ's appearing (v. 13).",
      kind: "hermeneutics",
      connectionRef: "Eph 2:8–10",
    },
  },

  "adv-tit-3-rebirth": {
    canonicalThread: {
      arcTitle: "Washing of Rebirth & New Creation",
      nodes: [
        {
          ref: "Ezek 36:25–26",
          stage: "Water & New Heart",
          summary:
            "God promises to sprinkle clean water on His people and swap stone hearts for living flesh—foreshadowing Spirit-driven regeneration.",
        },
        {
          ref: "John 3:5",
          stage: "Born of Spirit",
          summary:
            "Jesus tells Nicodemus that entering God's kingdom requires birth from above through water and the Spirit, not mere moral reform.",
        },
        {
          ref: "Tit 3:3–8",
          stage: "Palingenesia Mercy",
          summary:
            "Paul anchors humble public kindness in God's *philanthrōpia* and the washing of rebirth (*palingenesia*)—saved solely by mercy, never righteous resumes.",
          isCurrent: true,
        },
        {
          ref: "Matt 19:28",
          stage: "Cosmic Rebirth",
          summary:
            "The NT's only other use of *palingenesia* unveils the renewal of all creation—linking personal rebirth directly to earth's restoration.",
        },
      ],
    },
    movements: [
      {
        label: "Shared Past Humility & Mercy Appearing",
        fulfillmentTag: "God's *philanthrōpia* dismantles smug hostility toward outsiders",
        tone: "terracotta",
        bookCode: "TIT",
        chapter: 3,
        startVerse: 3,
        endVerse: 4,
      },
      {
        label: "Not Righteous Deeds, But Spirit-Poured Rebirth",
        fulfillmentTag: "Ezek 36:25 & Joel 2:28 poured out generously through Christ",
        tone: "gold",
        bookCode: "TIT",
        chapter: 3,
        startVerse: 5,
        endVerse: 7,
      },
      {
        label: "Trustworthy Summary Fueling Good Deeds",
        fulfillmentTag: "Justification by grace produces visible community benefit",
        tone: "emerald",
        bookCode: "TIT",
        chapter: 3,
        startVerse: 8,
        endVerse: 8,
      },
    ],
    cultureContrast: {
      cultureLabel: "Benefactor Philanthrōpia & Moral Superiority",
      cultureView:
        "Greco-Roman moralists praised *philanthrōpia* as a noble king's generosity toward deserving subjects, while rival philosophical schools routinely sneered at outsiders as foolish masses beyond repair.",
      scriptureLabel: "Rescue for the Foolish & Enslaved",
      scriptureSubversion:
        "Paul turns *philanthrōpia* upside down: God's kindness appeared specifically when 'we too were foolish, disobedient, misled, and enslaved' (v. 3). Remembering mercy kills contempt toward neighbors who do not yet know Christ.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says Titus 3:5 proves water baptism automatically regenerates a person regardless of faith, or else proves no physical mercy appears in v. 8. How does context balance vv. 5–8?",
      options: [
        "Verse 5 attributes salvation solely to human ritual precision rather than God's mercy or the Spirit.",
        "Verses 5–7 ground salvation exclusively in God's mercy, Spirit renewal, and justification by grace—and v. 8 shows that those who have *believed God* then devote themselves to good deeds.",
        "Verse 7 teaches believers become heirs only after maintaining a spotless moral record for seven years.",
        "The 'righteous deeds' rejected in v. 5 include loving one's neighbor after conversion, making v. 8 contradictory.",
      ],
      correctIndex: 1,
      explanation:
        "Paul explicitly rules out self-earned salvation ('not by the righteous deeds we had done, but according to His mercy'), unites 'washing of rebirth' with 'renewal by the Holy Spirit,' and roots active good works (v. 8) in trusting God.",
      kind: "hermeneutics",
      connectionRef: "Rom 3:24–28",
    },
  },

  "adv-2ti-2-generations": {
    canonicalThread: {
      arcTitle: "Unchained Word & Faithful Relay",
      nodes: [
        {
          ref: "Deut 6:6–7",
          stage: "Generational Relay",
          summary:
            "Torah commands Israel's parents to impress God's words diligently onto the next generation, preserving truth across centuries.",
        },
        {
          ref: "Ps 145:4",
          stage: "Praise to Generations",
          summary:
            "One generation commends God's mighty works to another—faith is never designed to terminate inside a single leader.",
        },
        {
          ref: "2 Tim 2:1–15",
          stage: "Four-Generation Chain",
          summary:
            "Facing execution, Paul entrusts the gospel across four living links (Paul → Timothy → faithful people → others), anchored in the unchained Word.",
          isCurrent: true,
        },
        {
          ref: "Matt 28:19–20",
          stage: "Global Multiplication",
          summary:
            "The Great Commission creates multiplying communities who obey and pass forward everything Jesus taught until the age closes.",
        },
      ],
    },
    movements: [
      {
        label: "Four Generations & Three Endurance Pictures",
        fulfillmentTag: "Soldier, rule-keeping athlete, and patient farmer embody fidelity",
        tone: "emerald",
        bookCode: "2TI",
        chapter: 2,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Chained Messenger, Unchained Word & Faithful King",
        fulfillmentTag: "Risen Davidic Messiah secures hope despite Roman prisons",
        tone: "gold",
        bookCode: "2TI",
        chapter: 2,
        startVerse: 8,
        endVerse: 13,
      },
      {
        label: "Cutting the Word Straight Without Petty Quarrels",
        fulfillmentTag: "Approved craftsman (*orthotomeō*) rejects destructive word-wars",
        tone: "navy",
        bookCode: "2TI",
        chapter: 2,
        startVerse: 14,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Chains & Sophist Word-Games",
      cultureView:
        "Imprisoning a dissident leader was Rome's standard move to choke a movement's voice. Meanwhile, competitive rhetoricians won fame by dazzling crowds with clever verbal disputes and nitpicking semantics.",
      scriptureLabel: "Unchained Gospel & Straight-Cut Craft",
      scriptureSubversion:
        "Paul turns prison irons into irony: 'the word of God cannot be chained' (v. 9). And rather than performing clever sophist debates that ruin listeners (v. 14), faithful teachers work like humble tentmakers cutting clean, honest seams (*orthotomeō*).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Verse 13 promises, 'if we are faithless, He remains faithful, for He cannot disown Himself.' In light of v. 12 ('if we deny Him, He will also deny us'), what does v. 13 actually mean?",
      options: [
        "God's covenant loyalty does not fluctuate with human weakness—He stays true to His own holy character, both in saving mercy and in keeping His word against persistent denial.",
        "It guarantees that someone who deliberately rejects Christ permanently will still be welcomed into His reign.",
        "It cancels out the warning of v. 12 because Paul changed his theology mid-sentence while writing.",
        "It means God relies on faithful human leaders to keep the gospel alive after apostles die.",
      ],
      correctIndex: 0,
      explanation:
        "Reading vv. 11–13 as a balanced rhythmic saying prevents distortion. God cannot violate His own nature: He faithfully keeps His promises of life to faltering saints *and* faithfully upholds His warning if someone repudiates Him.",
      kind: "hermeneutics",
      connectionRef: "Num 23:19",
    },
  },

  "adv-w6-2ti-3-4-crown": {
    canonicalThread: {
      arcTitle: "God-Breathed Word & Victor's Crown",
      nodes: [
        {
          ref: "Gen 2:7",
          stage: "Life-Giving Breath",
          summary:
            "God breathes *nišmat ḥayyîm* into dust and creates living humanity—establishing divine breath as the source of life and agency.",
        },
        {
          ref: "Ps 19:7–11",
          stage: "Reviving Torah",
          summary:
            "Israel celebrates God's spoken Word as trustworthy, soul-reviving, and wiser than human counsel, equipping the faithful for life.",
        },
        {
          ref: "2 Tim 3:10–17",
          stage: "Theopneustos Scripture",
          summary:
            "Facing death, Paul declares all Scripture 'God-breathed' (*theopneustos*), fully equipping the servant of God for every good work.",
          isCurrent: true,
        },
        {
          ref: "Rev 2:10",
          stage: "Crown of Life",
          summary:
            "Like Paul's crown of righteousness for all who love Christ's appearing (2 Tim 4:8), persecuted saints receive an unfading victor's wreath.",
        },
      ],
    },
    movements: [
      {
        label: "Observed Endurance & Guaranteed Persecution",
        fulfillmentTag: "Life-credibility proves truth amid rising opposition",
        tone: "terracotta",
        bookCode: "2TI",
        chapter: 3,
        startVerse: 10,
        endVerse: 13,
      },
      {
        label: "God-Breathed Scripture Equips the Servant",
        fulfillmentTag: "Creative divine breath (Gen 2:7) animates written revelation",
        tone: "navy",
        bookCode: "2TI",
        chapter: 3,
        startVerse: 14,
        endVerse: 17,
      },
      {
        label: "Solemn Charge: Preach in Season & Out",
        fulfillmentTag: "Steady truth resists appetite-driven myth-collecting",
        tone: "emerald",
        bookCode: "2TI",
        chapter: 4,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Drink Offering Poured & Righteous Crown",
        fulfillmentTag: "Martyrdom framed as worshipful finish line for all faithful",
        tone: "gold",
        bookCode: "2TI",
        chapter: 4,
        startVerse: 6,
        endVerse: 8,
      },
    ],
    cultureContrast: {
      cultureLabel: "Itching Ears & Roman Martyr Execution",
      cultureView:
        "Roman society celebrated charismatic orators who flattered audience tastes and mocked executed criminals as tragic failures. Victory belonged to the wealthy and politically undefeated.",
      scriptureLabel: "Poured-Out Worship & Shared Crown",
      scriptureSubversion:
        "In a freezing dungeon awaiting Nero's sword, Paul names his death a celebratory drink offering poured onto God's altar (4:6)—and announces the Judge's victor wreath belongs not just to famous martyrs, but to *everyone* who longs for Christ's appearing (4:8).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: When Paul writes 'All Scripture is God-breathed' (2 Tim 3:16), which Scriptures had Timothy known 'from infancy' (v. 15) and what purpose do they serve?",
      options: [
        "Only newly composed Greek philosophical treatises, read primarily to win scholarly debates in Athens.",
        "Exclusively the Gospels written after Paul's death, which replaced the Old Testament entirely.",
        "Primarily the Old Testament Scriptures (already carrying canonical authority alongside growing apostolic witness), given to make people wise for salvation in Christ and equipped for every good work.",
        "Secret oral traditions reserved for elders and withheld from families and young believers.",
      ],
      correctIndex: 2,
      explanation:
        "Timothy's Jewish mother and grandmother (1:5) taught him the Hebrew Scriptures 'from infancy' (3:15). Paul insists those very texts point to salvation through faith in Christ—and Scripture's goal isn't trivia mastery, but whole-life equipping (v. 17).",
      kind: "hermeneutics",
      connectionRef: "2 Pet 1:20–21",
    },
  },

  "adv-w6-heb-1-5-son": {
    canonicalThread: {
      arcTitle: "Eternal Son & Sympathetic Priest",
      nodes: [
        {
          ref: "Ps 2:7",
          stage: "Royal Sonship",
          summary:
            "Israel's enthronement psalm proclaims the Davidic king as God's anointed 'Son,' anchoring both Heb 1:5 and Christ's priestly call in Heb 5:5.",
        },
        {
          ref: "Ps 45:6–7",
          stage: "Divine Throne",
          summary:
            "Addressing the royal bridegroom as 'O God' whose throne lasts forever, this psalm supplies Heb 1:8's daring declaration of the Son's deity.",
        },
        {
          ref: "Ps 110:1",
          stage: "Right-Hand Session",
          summary:
            "The NT's most-quoted OT verse places the Messiah at YHWH's right hand—setting up Hebrews' contrast between angels, mortals, and the Priest-King.",
        },
        {
          ref: "Heb 1:1–14",
          stage: "Final Word in the Son",
          summary:
            "Seven OT citations crown Jesus as Creator, Radiance of God's glory, and eternal Ruler far above ministering angels—yet ch. 5 pairs majesty with Gethsemane tears.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "God's Final Full Word in the Radiance-Son",
        fulfillmentTag: "Sustains all things and purifies sins before taking His seat",
        tone: "gold",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Seven-Quote OT Symphony Above the Angels",
        fulfillmentTag: "Ps 45:6 & Ps 102:25–27 ascribe YHWH's throne and creation to Christ",
        tone: "navy",
        bookCode: "HEB",
        chapter: 1,
        startVerse: 5,
        endVerse: 14,
      },
      {
        label: "Appointed & Tender: Learning Obedience in Tears",
        fulfillmentTag: "Ps 2:7 & Ps 110:4 unite royal dignity with Gethsemane empathy",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 5,
        startVerse: 1,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Second Temple Angel Speculation & Stoic Apathy",
      cultureView:
        "Some Jewish circles (e.g., Qumran texts) venerated exalted angels as cosmic mediators of Torah. Meanwhile, Greco-Roman philosophers considered true divinity *apatheia*—utterly insulated from human grief, pain, or tears.",
      scriptureLabel: "YHWH-Equal Son Who Wept Loudly",
      scriptureSubversion:
        "Hebrews strikes both assumptions at once: Jesus outranks every angel as the eternal Creator-Son (1:8–12), *and* He enters real mortality offering 'loud cries and tears' (5:7)—proving deity does not recoil from human agony.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader stumbles on Heb 5:8–9 ('He learned obedience from what He suffered. And having been made perfect...') and thinks Jesus must once have been disobedient or morally flawed. How do we read this rightly?",
      options: [
        "Before His baptism Jesus struggled with hidden doubt, and only overcame sin after His crucifixion.",
        "Hebrews borrows Greek myths about flawed demigods earning immortality through heroic trials.",
        "Only human priests in Aaron's line were sinless; Jesus needed suffering to wash away His own ignorance.",
        "Sinless from birth (4:15), Jesus *experienced firsthand* what costly obedience feels like under real suffering—thus being 'made complete' (*teleiōtheis*) as our fully qualified, empathetic High Priest.",
      ],
      correctIndex: 3,
      explanation:
        "Context interprets vocabulary: Heb 4:15 affirms Jesus was 'without sin,' and Heb 5:9 specifies the result—becoming the source of eternal salvation. *Teleioō* denotes vocational completion/qualification (like dedicating a priest), not moral rescue from sin.",
      kind: "hermeneutics",
      connectionRef: "Heb 4:15",
    },
  },

  "adv-heb-2-brother": {
    canonicalThread: {
      arcTitle: "Unashamed Brother & Defeated Death",
      nodes: [
        {
          ref: "Ps 22:22",
          stage: "Assembly of Brothers",
          summary:
            "After the suffering psalmist cries 'Why have You forsaken Me?', he vows to declare God's name to his brothers—fulfilled on Christ's lips.",
        },
        {
          ref: "Isa 8:17–18",
          stage: "God's Children",
          summary:
            "Isaiah stands in solidarity with the faithful remnant children God gave him—prefiguring the Son identifying wholly with redeemed humans.",
        },
        {
          ref: "Heb 2:10–18",
          stage: "Liberated From Fear",
          summary:
            "The eternal Son shares flesh and blood so His death disarms the devil's tyranny over the lifelong fear of death.",
          isCurrent: true,
        },
        {
          ref: "Rom 8:29",
          stage: "Firstborn of Many",
          summary:
            "God's eternal design is not solitary exaltation for Christ, but conforming a vast family around Him as firstborn among many brothers and sisters.",
        },
      ],
    },
    movements: [
      {
        label: "Pioneer of Salvation & Unashamed Kinship",
        fulfillmentTag: "Ps 22:22 & Isa 8:17–18 welcome believers into God's family",
        tone: "gold",
        bookCode: "HEB",
        chapter: 2,
        startVerse: 10,
        endVerse: 13,
      },
      {
        label: "Sharing Flesh to Break Death's Slavery",
        fulfillmentTag: "Incarnation defeats the accuser from inside mortal history",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 2,
        startVerse: 14,
        endVerse: 16,
      },
      {
        label: "Merciful High Priest Forged Through Temptation",
        fulfillmentTag: "Real testing equips Christ to rescue tempted believers",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 2,
        startVerse: 17,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Honor-Shame Distance & Fear of Death",
      cultureView:
        "In aristocratic Roman honor culture, patrons distanced themselves socially from disgraced or poor clients to protect family prestige. Meanwhile, death haunted antiquity as an inescapable shadow driving superstition and dread.",
      scriptureLabel: "Royalty Claiming Shamed Siblings",
      scriptureSubversion:
        "The King of the universe announces He is *not ashamed* to call broken believers brothers and sisters (v. 11). Rather than sending an angel proxy, He takes real mortal flesh to shatter humanity's oldest chain—the fear of death (v. 15).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Heb 2:16 emphasize that Jesus 'helps... the descendants of Abraham' rather than angels?",
      options: [
        "Because rescuing humanity required entering real human flesh and blood, experiencing temptation and death firsthand to atone for sin and become our sympathetic priest.",
        "Because Jesus lacked sufficient power to rule over spiritual beings or heavenly realms.",
        "Because only physical descendants of Abraham without faith in Christ are covered by His intercession.",
        "Because angels were entirely responsible for creating humanity's mortal weakness.",
      ],
      correctIndex: 0,
      explanation:
        "In Hebrews 1–2, Jesus' temporary 'lower than the angels' status (2:9) was not demotion—it was the indispensable rescue mission. You cannot represent mortals as a faithful High Priest or defeat human death from outside humanity (vv. 14, 17).",
      kind: "hermeneutics",
      connectionRef: "Gal 3:29",
    },
  },

  "adv-heb-3-moses": {
    canonicalThread: {
      arcTitle: "God's House & Urgent 'Today'",
      nodes: [
        {
          ref: "Num 12:7",
          stage: "Faithful Servant",
          summary:
            "YHWH Himself commends Moses as 'faithful in all My house'—a gold-standard endorsement Hebrews honors before moving to the Son.",
        },
        {
          ref: "Ps 95:7–11",
          stage: "Warning of 'Today'",
          summary:
            "Centuries after the wilderness rebellion at Meribah and Massah, David reissues an urgent call: hear God's voice *today* without hardening hearts.",
        },
        {
          ref: "Heb 3:1–14",
          stage: "Builder Over the House",
          summary:
            "Honorably contrasting servant *in* the house with Son *over* it, Hebrews calls the church to daily mutual encouragement against slow drift.",
          isCurrent: true,
        },
        {
          ref: "1 Pet 2:5",
          stage: "Living Spiritual House",
          summary:
            "Like Heb 3:6 ('we are His house'), the church is not brick masonry but living stones indwelt by God's abiding presence.",
        },
      ],
    },
    movements: [
      {
        label: "Fixing Eyes on Jesus: Servant vs. Builder-Son",
        fulfillmentTag: "Num 12:7 respected while exalting the divine Architect over the house",
        tone: "navy",
        bookCode: "HEB",
        chapter: 3,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "The Spirit's Urgent Warning From Psalm 95",
        fulfillmentTag: "Kadesh-barnea unbelief warns against repeating wilderness drift",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 3,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "Daily Encouragement Against Sin's Deceit",
        fulfillmentTag: "Persevering community guards hearts while it is called 'Today'",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 3,
        startVerse: 12,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Apostasy Pressure & Lone Religion",
      cultureView:
        "Under social ostracism and synagogue expulsion, tempted Jewish believers could feel safer drifting quietly back toward visible, legally tolerated ancestral status—treating perseverance as a private inner matter.",
      scriptureLabel: "Daily Communal Vigilance",
      scriptureSubversion:
        "Hebrews treats unbelief not as an abstract intellectual puzzle, but as a slow hardening catalyzed by isolation. Its antidote is relentlessly communal: 'exhort one another *daily*' so sin's deceit never numbs a brother or sister unnoticed (v. 13).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone claims Heb 3:3–6 dismisses Moses as a failed leader whose ministry contradicted Jesus. What does the text actually teach?",
      options: [
        "Moses lied to Israel at Sinai, forcing God to send Jesus to undo Moses' teachings.",
        "Hebrews *affirms* Moses was 'faithful as a servant in all God's house' (quoting Num 12:7), specifically *testifying* forward to Christ—the Son and Builder *over* that same house.",
        "The 'house' in v. 6 refers exclusively to Herod's stone temple in Jerusalem before AD 70.",
        "Hebrews teaches that Old Testament saints were never truly part of God's household.",
      ],
      correctIndex: 1,
      explanation:
        "This is classic lesser-to-greater continuity, not dismissal. Both Moses and Jesus were faithful to God; Moses served faithfully *inside* the house pointing forward (v. 5), while Christ stands as the divine Builder and Son *over* it (vv. 3–6).",
      kind: "hermeneutics",
      connectionRef: "Num 12:7",
    },
  },

  "adv-hebrews-4": {
    canonicalThread: {
      arcTitle: "Creation Rest & Throne of Grace",
      nodes: [
        {
          ref: "Gen 2:2–3",
          stage: "Seventh-Day Rest",
          summary:
            "Creation culminates not with frantic labor but with God's enthroned seventh-day rest—the prototype of joyful fellowship with Him.",
        },
        {
          ref: "Josh 21:44",
          stage: "Partial Land Rest",
          summary:
            "Joshua grants Israel respite from surrounding foes in Canaan, yet later history shows a deeper heart-rest still awaited fulfillment.",
        },
        {
          ref: "Ps 95:7–11",
          stage: "Open Invitation",
          summary:
            "Long after Joshua, David speaks of another 'Today,' proving God's ultimate Sabbath rest had not expired in Canaan.",
        },
        {
          ref: "Heb 4:1–16",
          stage: "True Sabbath & Throne",
          summary:
            "Faith enters Christ's finished rest (*sabbatismos*), while the living Word exposes hearts and our sympathetic Priest invites bold (*parrēsia*) approach.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "The Unfinished Promise of God's Sabbath Rest",
        fulfillmentTag: "Gen 2:2, Josh 21:44 & Ps 95 prove a deeper rest remains in Christ",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 4,
        startVerse: 1,
        endVerse: 11,
      },
      {
        label: "The Living Sword That Exposes Every Heart",
        fulfillmentTag: "God's Word searches hidden motives without hiding our weakness",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 4,
        startVerse: 12,
        endVerse: 13,
      },
      {
        label: "Confidence Before the Throne of Grace",
        fulfillmentTag: "Sinless empathy turns the dreaded veil into open welcome",
        tone: "gold",
        bookCode: "HEB",
        chapter: 4,
        startVerse: 14,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Terrified Access & Status-Driven Rest",
      cultureView:
        "In both ancient temples and imperial courts, approaching the throne of a sovereign demanded intermediaries, strict etiquette, and trembling dread; rest (*otium*) was a luxury reserved for wealthy elites freed from labor.",
      scriptureLabel: "Bold Parrēsia for the Exhausted",
      scriptureSubversion:
        "Pairing a piercing Word (v. 12) with an open throne (v. 16), Hebrews frees anxious seekers to approach *with confidence* (*parrēsia*—free, unafraid speech), resting from self-justification because their High Priest remembers every temptation.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People often quote Heb 4:12 ('the word of God is living and active...') solely as a slogan for winning arguments. How do vv. 11 and 13–16 reshape its pastoral role?",
      options: [
        "It threatens believers who fail to memorize exact Greek syntax that they will be exposed in court.",
        "It separates soul from spirit strictly to prove a Greek philosophical view of human anatomy.",
        "It warns against drifting into unbelief like the wilderness generation, yet immediately drives exposed, vulnerable hearts straight to the merciful Throne of Grace—not into shame.",
        "It argues that spoken prophecies have ended and no believer needs prayer or priestly help anymore.",
      ],
      correctIndex: 2,
      explanation:
        "Read across the paragraph break! The Word lays us completely bare before God (vv. 12–13) *precisely so* we run to the sympathetic High Priest who gives timely mercy and grace (vv. 14–16). Truth wounds in order to heal.",
      kind: "hermeneutics",
      connectionRef: "Gen 2:2–3",
    },
  },

  "adv-heb-6-anchor": {
    canonicalThread: {
      arcTitle: "Sworn Oath & Forerunner Behind the Veil",
      nodes: [
        {
          ref: "Gen 22:16–18",
          stage: "Self-Sworn Oath",
          summary:
            "After Abraham offers Isaac, God swears by Himself—having no higher authority—to bless all nations through Abraham's seed.",
        },
        {
          ref: "Lev 16:12–15",
          stage: "Behind the Curtain",
          summary:
            "Only one mortal priest entered the inner sanctuary once a year, exiting swiftly—never anchoring the whole congregation permanently inside.",
        },
        {
          ref: "Heb 6:13–20",
          stage: "Soul Anchor Upward",
          summary:
            "By two unchangeable things—God's promise and oath—Jesus our *prodromos* carries hope's anchor rope permanently behind heaven's veil.",
          isCurrent: true,
        },
        {
          ref: "Heb 10:19–20",
          stage: "Open Highway",
          summary:
            "Where the forerunner anchored first, every trembling believer now walks boldly in His wake.",
        },
      ],
    },
    movements: [
      {
        label: "God's Double Guarantee: Promise Plus Sworn Oath",
        fulfillmentTag: "Gen 22:16–18 proves God stoops to reassure anxious heirs",
        tone: "gold",
        bookCode: "HEB",
        chapter: 6,
        startVerse: 13,
        endVerse: 18,
      },
      {
        label: "An Anchor Fixed Upward Behind Heaven's Veil",
        fulfillmentTag: "Jesus the harbor scout (*prodromos*) secures our arrival",
        tone: "navy",
        bookCode: "HEB",
        chapter: 6,
        startVerse: 19,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Oath-Breaking Politics & Stormy Harbors",
      cultureView:
        "Roman legal contracts invoked gods as witnesses because human oaths routinely failed. Meanwhile, massive grain ships waited anxiously outside rocky Mediterranean harbors while a scout rowed in to drop heavy anchor.",
      scriptureLabel: "Truthful God & Heavenly Prodromos",
      scriptureSubversion:
        "God does not need an oath to make Himself honest—He swears by Himself purely for *our* trembling assurance (v. 17). Instead of casting hope downward onto unstable earthly soil, our anchor cable is fastened onto the risen Christ inside heaven itself.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: After the severe warning passage earlier in Heb 6, why does the author pivot immediately to Abraham's oath and our anchor behind the curtain (vv. 13–20)?",
      options: [
        "To imply Abraham never experienced moments of doubt or waiting before receiving God's promise.",
        "To argue that God's spoken promise alone is unreliable unless confirmed by a second temple ceremony.",
        "To suggest Christians should avoid all Old Testament narratives and focus solely on sea metaphors.",
        "To shift salvation's certainty away from human performance so anxious believers anchor firmly in God's unchangeable oath and Christ's active intercession.",
      ],
      correctIndex: 3,
      explanation:
        "Hebrews uses stern warnings to wake up drifting hearts, then anchors assurance squarely in *God's* faithfulness—it is impossible for God to lie (v. 18), and Jesus already sits inside the sanctuary as our *prodromos* (v. 20).",
      kind: "hermeneutics",
      connectionRef: "Gen 22:16–18",
    },
  },

  "adv-hebrews-7": {
    canonicalThread: {
      arcTitle: "Priest-King in the Order of Melchizedek",
      nodes: [
        {
          ref: "Gen 14:18–20",
          stage: "Salem Encounter",
          summary:
            "Mysterious priest-king Melchizedek blesses Abraham with bread and wine and receives a tenth—predating Sinai and Levi by centuries.",
        },
        {
          ref: "Ps 110:4",
          stage: "Eternal Oath",
          summary:
            "A thousand years later, David's Lord is promised an eternal priesthood after Melchizedek's order, signaling Levi's office was never final.",
        },
        {
          ref: "Zech 6:12–13",
          stage: "Branch on the Throne",
          summary:
            "Zechariah envisions the coming Branch uniting royal throne and priestly crown in peace—roles Israel's law kept strictly separate.",
        },
        {
          ref: "Heb 7:1–17",
          stage: "Indestructible Life",
          summary:
            "Jesus from Judah becomes permanent Priest-King not by mortal genealogy, but 'by the power of an indestructible life.'",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "King of Righteousness & Peace Above Abraham",
        fulfillmentTag: "Gen 14:18–20 establishes an older, higher priestly order",
        tone: "gold",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "A Changed Law & Priesthood of Indestructible Life",
        fulfillmentTag: "Judahite Messiah fulfills Ps 110:4 beyond Levitical limits",
        tone: "navy",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 11,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tribal Lineage & Hereditary Offices",
      cultureView:
        "Both Second Temple Judaism and Roman priestly colleges relied tightly on ancestry, succession lists, and mortal replacement—when a priest aged or died, someone else inherited the altar.",
      scriptureLabel: "Authority Rooted in Resurrection Life",
      scriptureSubversion:
        "Under Mosaic ancestry rules, Jesus from Judah could never enter the altar (v. 14). Hebrews celebrates that disruption: His qualification bypasses mortal succession completely—anchored in an unkillable, *indestructible life* (v. 16).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Readers sometimes take Heb 7:3 ('without father or mother or genealogy') to mean Melchizedek was literally a space-time-bending alien or uncreated angel. What Jewish reading principle explains this line?",
      options: [
        "Genesis intentionally omits Melchizedek's genealogy and obituary—unlike every other patriarch—so his *literary* portrait functions typologically as a fitting picture of the Son's eternal priesthood.",
        "Hebrews reveals Melchizedek actually possessed no human body when he carried bread and wine to Abraham.",
        "The author argues Genesis 14 was purely fictional allegory with no historical encounter.",
        "Because Levi lacked a written family tree, Melchizedek must have been Moses' hidden ancestor.",
      ],
      correctIndex: 0,
      explanation:
        "In a book built on genealogies (*toledot*), Genesis' sudden silence around Melchizedek's parents, birth, and death is striking! Hebrews reads that deliberate silence typologically ('*like* the Son of God') without denying Melchizedek was a real king of Salem.",
      kind: "hermeneutics",
      connectionRef: "Gen 14:18–20",
    },
  },

  "adv-heb-8-shadow": {
    canonicalThread: {
      arcTitle: "Shadow Blueprint & New Covenant",
      nodes: [
        {
          ref: "Exod 25:40",
          stage: "Heavenly Pattern",
          summary:
            "God instructs Moses to construct the tabernacle strictly according to the *pattern* shown on Sinai—proving earth's tent mirrored heaven.",
        },
        {
          ref: "Jer 31:31–34",
          stage: "Heart-Written Promise",
          summary:
            "Midway through Judah's collapse, Jeremiah foretells a *new* covenant—not stone tablets broken from outside, but law written on forgiven hearts.",
        },
        {
          ref: "Heb 8:1–13",
          stage: "Shadow Meets Substance",
          summary:
            "Quoting Jer 31 in full—the NT's longest OT citation—Hebrews unveils Christ serving in the true heavenly sanctuary under better promises.",
          isCurrent: true,
        },
        {
          ref: "2 Cor 3:3–6",
          stage: "Letters of the Spirit",
          summary:
            "Paul echoes Jeremiah's contrast: the Spirit writes the new covenant directly on living human hearts rather than ink or stone.",
        },
      ],
    },
    movements: [
      {
        label: "The True Heavenly Tabernacle vs. Earthly Shadow",
        fulfillmentTag: "Exod 25:40 blueprint points upward to Christ's royal session",
        tone: "navy",
        bookCode: "HEB",
        chapter: 8,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Jeremiah 31 Fulfilled: Better Covenant, Better Promises",
        fulfillmentTag: "Longest continuous OT quote in the NT centers on forgiveness",
        tone: "gold",
        bookCode: "HEB",
        chapter: 8,
        startVerse: 6,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stone Inscriptions & External Contracts",
      cultureView:
        "Ancient treaties and Roman laws were carved publicly onto bronze or marble plaques in civic forums—clear enough to condemn violators, yet completely powerless to change a citizen's inner loyalty.",
      scriptureLabel: "Internalized Law & Forgotten Sins",
      scriptureSubversion:
        "God's new covenant solves the flaw stone tablets could never fix: not faulty divine words, but rebellious hearts (v. 8). Instead of demanding stronger resolve, God promises inward transformation grounded in mercy: 'I will remember their sins no more' (v. 12).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone reads 'the first one is obsolete' (Heb 8:13) and concludes the Old Testament God changed His mind or that Sinai's tabernacle was an evil mistake. How do vv. 5 and 8 answer that claim?",
      options: [
        "God originally designed Sinai's tabernacle against His own will to punish Abraham's descendants.",
        "The Old Testament never anticipated a new covenant, so Hebrews had to invent the idea from Greek philosophy.",
        "Verse 5 honors the tabernacle as a God-given 'copy and shadow' pointing to heaven, and v. 8 shows *the OT itself* (Jer 31) announced the new covenant—because fault lay with human disobedience, not God's character.",
        "Calling a covenant 'new' means believers should stop reading all Old Testament prophets permanently.",
      ],
      correctIndex: 2,
      explanation:
        "A shadow isn't wicked—it proves light is shining and tells you the true shape of what approaches! Moreover, Hebrews' entire case for the 'obsolete' first covenant comes straight from the OT prophet Jeremiah.",
      kind: "hermeneutics",
      connectionRef: "Jer 31:31–34",
    },
  },

  "adv-hebrews-9": {
    canonicalThread: {
      arcTitle: "Day of Atonement to Cleansed Conscience",
      nodes: [
        {
          ref: "Lev 16:15–16",
          stage: "Annual Blood Entry",
          summary:
            "On Yom Kippur alone, Israel's high priest carried animal blood past the thick curtain to cleanse sanctuary impurity for another year.",
        },
        {
          ref: "Num 19:17–19",
          stage: "Red Heifer Cleansing",
          summary:
            "Ashes of a heifer restored outward ceremonial purity after death-contact—illustrating purification that could not reach inward guilt.",
        },
        {
          ref: "Heb 9:1–14",
          stage: "Once-for-All Conscience",
          summary:
            "Walking room by room through the tabernacle, Hebrews shows the Spirit always signaled its limits until Christ purified our conscience to serve God.",
          isCurrent: true,
        },
        {
          ref: "1 John 1:7",
          stage: "Ongoing Cleansing",
          summary:
            "What animal blood never accomplished internally, Jesus' blood continually performs—clearing guilty dread so believers walk in light.",
        },
      ],
    },
    movements: [
      {
        label: "Inside the Two Rooms: A Closed-Curtain Parable",
        fulfillmentTag: "Lev 16's restricted entry taught the way was not yet open",
        tone: "navy",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "Greater Tabernacle & Cleansed Conscience",
        fulfillmentTag: "Lesser-to-greater logic: *ephapax* blood frees us to serve",
        tone: "gold",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 11,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Endless Ritual Appeasement",
      cultureView:
        "Across Mediterranean temples—Jewish and pagan alike—worshipers assumed access to divine holiness required perpetual animal offerings, washings, and strict priestly boundaries, leaving ordinary hearts uncertain whether guilt was truly gone.",
      scriptureLabel: "Cleared Conscience for Living Service",
      scriptureSubversion:
        "Hebrews reveals the closed veil was a temporary prophetic lesson (*parabolē*, v. 9), not God's permanent distance. Christ's unblemished self-offering wipes the inner conscience clean—not to fuel passive comfort, but 'to serve the living God' (v. 14).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Heb 9:8–10 reveal about the *Holy Spirit's* own teaching role in the Old Testament tabernacle?",
      options: [
        "The Spirit opposed the tabernacle completely and only began working in the world after Pentecost.",
        "The Spirit deliberately designed the repeated rituals as a visual parable signaling that full, open access to God's presence waited for Christ's 'time of reform.'",
        "Animal sacrifices cleansed the human conscience perfectly until Rome destroyed the temple in AD 70.",
        "The inner furnishings in vv. 2–5 are purely decorative details with zero theological significance.",
      ],
      correctIndex: 1,
      explanation:
        "Verse 8 credits the Holy Spirit directly for the tabernacle's layout: the closed veil acted as a God-authored object lesson (*parabolē*, v. 9) showing that the final, conscience-cleansing entry would arrive with the Messiah.",
      kind: "hermeneutics",
      connectionRef: "Lev 16:15–16",
    },
  },

  "adv-w6-heb-9-heavenly": {
    canonicalThread: {
      arcTitle: "Three Appearings of Our Covenant Mediator",
      nodes: [
        {
          ref: "Exod 24:6–8",
          stage: "Blood of the Covenant",
          summary:
            "Moses sprinkles blood on people and scroll saying, 'This is the blood of the covenant'—ratifying Sinai's bond through sacrifice.",
        },
        {
          ref: "Lev 17:11",
          stage: "Life in the Blood",
          summary:
            "Torah links blood directly to life offered on the altar for atonement, underpinning Heb 9:22's covenant principle.",
        },
        {
          ref: "Heb 9:11–28",
          stage: "Past · Present · Future",
          summary:
            "Christ fulfills Exodus 24 and Yom Kippur across all three tenses: appeared *once* for sin (v. 26), appears *now* in heaven (v. 24), and will appear *again* with salvation (v. 28).",
          isCurrent: true,
        },
        {
          ref: "1 John 2:1–2",
          stage: "Heavenly Advocate",
          summary:
            "Parallel to Heb 9:24, the risen Son actively stands before the Father on our behalf as Advocate and atoning sacrifice.",
        },
      ],
    },
    movements: [
      {
        label: "A Testator's Death Activates the Inheritance",
        fulfillmentTag: "New Covenant *diathēkē* works like a ratified will (vv. 15–17)",
        tone: "gold",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 11,
        endVerse: 17,
      },
      {
        label: "From Sinai's Sprinkled Scroll to True Sanctuary",
        fulfillmentTag: "Exod 24:8 foreshadowed better sacrifices for heavenly reality",
        tone: "navy",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 18,
        endVerse: 23,
      },
      {
        label: "Three Appearings Securing Past, Present & Future",
        fulfillmentTag: "Like the returning High Priest, Christ comes with full salvation",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 24,
        endVerse: 28,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cyclical Time & Anxious Omens",
      cultureView:
        "Greco-Roman philosophy often viewed history as endlessly repeating cycles, while ancient mystery cults promised temporary relief only if rites were faithfully repeated. Death loomed as a dark end without an advocate.",
      scriptureLabel: "Linear Victory Across Three Tenses",
      scriptureSubversion:
        "Hebrews snaps cyclical repetition cleanly in half: just as humans die *once* (v. 27), Christ suffered *once* to abolish sin (v. 26). His return is not a terrifying re-trial of pardoned believers, but the victorious High Priest stepping out with complete salvation (v. 28).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many readers hear 'without the shedding of blood there is no forgiveness' (Heb 9:22) as proof God is bloodthirsty. What context in vv. 15–22 and Lev 17:11 reframes it?",
      options: [
        "Hebrews is explaining covenant ratification and the *costly gift of life*—under both Moses' will (*diathēkē*) and Christ's self-giving death, forgiving real rebellion costs the Mediator's own life.",
        "Hebrews insists believers today must still sprinkle literal goat blood on scrolls to ratify forgiveness.",
        "The word 'nearly' in v. 22 proves God does not take sin seriously at all under either covenant.",
        "Only pagan Roman courts required wills to involve death; Exodus 24 contained no blood ceremony.",
      ],
      correctIndex: 0,
      explanation:
        "First, notice the careful word *nearly* (v. 22)—Torah even allowed flour for the poor (Lev 5:11). Second, blood represents *life poured out* (Lev 17:11), not divine cruelty. God Himself bears the mortal cost of our pardon inside the Son's voluntary self-gift (vv. 14, 26).",
      kind: "hermeneutics",
      connectionRef: "Exod 24:6–8",
    },
  },

  "adv-heb-10-way": {
    canonicalThread: {
      arcTitle: "Seated Priest & Living Way Through the Veil",
      nodes: [
        {
          ref: "Ps 110:1",
          stage: "Seated in Victory",
          summary:
            "In sharp contrast to standing, laboring priests, the Messianic King *sits down* at God's right hand until every enemy falls.",
        },
        {
          ref: "Matt 27:51",
          stage: "Torn Curtain",
          summary:
            "The instant Jesus breathes His last, Jerusalem's inner curtain tears from top to bottom—visibly illustrating Heb 10:20's open highway.",
        },
        {
          ref: "Heb 10:11–25",
          stage: "Three 'Let Us' Calls",
          summary:
            "One completed sacrifice produces an open veil and a triad of community practices: draw near (faith), hold fast (hope), and spur on (love).",
          isCurrent: true,
        },
        {
          ref: "1 Cor 13:13",
          stage: "Faith, Hope & Love",
          summary:
            "The identical apostolic virtue triad anchors life together while believers await the approaching Day.",
        },
      ],
    },
    movements: [
      {
        label: "Standing Priests vs. The Seated Victor",
        fulfillmentTag: "No temple chair vs. Christ seated—finished *ephapax* offering",
        tone: "gold",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 11,
        endVerse: 18,
      },
      {
        label: "A Freshly Opened Highway Through His Body",
        fulfillmentTag: "Torn veil (Matt 27:51) welcomes believers directly inside",
        tone: "navy",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 19,
        endVerse: 21,
      },
      {
        label: "Faith, Hope & Contagious Love in Community",
        fulfillmentTag: "Three 'Let us' imperatives spring from accomplished access",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 22,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Private Spirituality & Civic Withdrawal",
      cultureView:
        "Under social stigma and property confiscation (cf. Heb 10:34), retreating into safe, invisible private devotion seemed smarter than gathering visibly in house churches where neighbors mocked Christian assemblies.",
      scriptureLabel: "Unapologetic Assembly & Positive Provocation",
      scriptureSubversion:
        "Hebrews insists gospel freedom cannot survive solo: believers gather specifically to 'provoke' (*paroxysmos*) one another toward love and good works (v. 24), refusing to abandon the meeting as the Day draws near (v. 25).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People sometimes treat Heb 10:25 ('do not neglect meeting together') merely as an attendance guilt-trip. How do vv. 19–24 reframe church gathering?",
      options: [
        "Believers must attend meetings strictly to repeat animal-like sin offerings every Sunday.",
        "Meeting together is only required for church officers and optional for mature laypeople.",
        "Attending church is what earns the right to enter the Most Holy Place after death.",
        "Because Christ *already* tore the veil open (vv. 19–21), gathering is the joyful lifeline where we help one another hold hope and provoke love and good deeds under pressure.",
      ],
      correctIndex: 3,
      explanation:
        "Notice the 'Therefore' in v. 19. Gathering is never framed as a burden to purchase God's favor; it is a privilege of the new and living way—vital precisely because isolated believers drift when persecution intensifies (vv. 23–25).",
      kind: "hermeneutics",
      connectionRef: "Matt 27:51",
    },
  },

  "adv-hebrews-11": {
    canonicalThread: {
      arcTitle: "Pilgrim Faith & God's Better City",
      nodes: [
        {
          ref: "Gen 12:1–4",
          stage: "Abraham's Departure",
          summary:
            "Called out without a map, Abraham leaves familiar security and dwells in tents, trusting God's invisible covenant promise.",
        },
        {
          ref: "Gen 15:6",
          stage: "Righteous by Trust",
          summary:
            "Abraham believes YHWH's star-numbered promise before a single heir exists—foundational grammar for living by faith rather than sight.",
        },
        {
          ref: "Heb 11:1–16",
          stage: "Title-Deed Faith",
          summary:
            "Abel, Enoch, Noah, Abraham, and Sarah live as strangers awaiting a city designed by God—made complete only together with us (vv. 39–40).",
          isCurrent: true,
        },
        {
          ref: "Rev 21:2–3",
          stage: "The City Arrives",
          summary:
            "The heavenly city Abraham sought descends at last as the New Jerusalem, where God dwells forever with His united people.",
        },
      ],
    },
    movements: [
      {
        label: "Faith Defined: Title Deed of the Unseen",
        fulfillmentTag: "Greek *hypostasis* pictures legal ownership of promised reality",
        tone: "navy",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Primeval Witnesses: Abel, Enoch & Noah",
        fulfillmentTag: "Pleasing God trusts His reality and generous goodness (v. 6)",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 4,
        endVerse: 7,
      },
      {
        label: "Tent-Dwelling Pilgrims Longing for a Heavenly City",
        fulfillmentTag: "God is not ashamed to bear the names of trusting strangers",
        tone: "gold",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 8,
        endVerse: 16,
      },
      {
        label: "Unified Finish Line: Perfected Together With Us",
        fulfillmentTag: "OT promise awaits New Covenant fullness for one shared family",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 39,
        endVerse: 40,
      },
    ],
    cultureContrast: {
      cultureLabel: "Landed Citizenship & Civic Monumentalism",
      cultureView:
        "Ancient honor depended on permanent land, ancestral tombs, and visible stone cities. Nomadic outsiders living in temporary tents lacked civic status, legal protection, and legacy.",
      scriptureLabel: "Chosen Exiles With God's City Ahead",
      scriptureSubversion:
        "Hebrews turns tent-dwelling into royal nobility: though pilgrims never possessed every promise on earth, they refused to crawl back to Ur (v. 15). Astoundingly, the King of heaven is *not ashamed* to carry their names and build their city (v. 16).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many quote Heb 11:1 as 'faith is blindly wishing for things with zero evidence.' How does the legal term *hypostasis* and the examples in vv. 7–16 refute 'blind faith'?",
      options: [
        "Noah built an ark solely because he guessed the weather without any warning from God.",
        "Hebrews defines faith as ignoring reality and pretending hard trials never actually happened.",
        "In Greek papyri *hypostasis* meant a binding title deed or solid assurance; biblical faith rests firmly on *God's spoken promise and past track record*, moving forward in tangible obedience.",
        "Abraham stayed permanently in Ur until God handed him the full architectural blueprints for Jerusalem.",
      ],
      correctIndex: 2,
      explanation:
        "Every saint in Heb 11 acted on *God's trustworthy revelation*—God commanded Noah (v. 7), called Abraham (v. 8), and promised Sarah (v. 11). Faith isn't wishful optimism; it is concrete reliance on a faithful God before the final chapter arrives.",
      kind: "hermeneutics",
      connectionRef: "Rev 21:2–3",
    },
  },

  "adv-heb-12-cloud-zion": {
    canonicalThread: {
      arcTitle: "From Sinai Dread to Unshakable Zion",
      nodes: [
        {
          ref: "Gen 4:10",
          stage: "Abel's Crying Blood",
          summary:
            "Abel's innocent blood cries out from the soil demanding justice—the stark foil against which Christ's blood speaks forgiveness.",
        },
        {
          ref: "Exod 19:16–19",
          stage: "Trembling Sinai",
          summary:
            "Smoke, trumpet blast, and death-fences keep Israel back from Sinai's holy fire—revealing distance before atonement was complete.",
        },
        {
          ref: "Hag 2:6",
          stage: "Final Shaking",
          summary:
            "Haggai prophesies God will once more shake heavens and earth—cited in Heb 12:26 to unveil what lasts forever.",
        },
        {
          ref: "Heb 12:1–29",
          stage: "Festival at Mount Zion",
          summary:
            "Fixing eyes on pioneer Jesus, believers step not onto Sinai's terror but into Zion's joyful assembly and unshakable kingdom.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Running Light With Eyes Locked on Pioneer Jesus",
        fulfillmentTag: "Cloud of Heb 11 witnesses surrounds the race Christ blazed",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 12,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Mount Sinai vs. Festival-Packed Mount Zion",
        fulfillmentTag: "Exod 19 dread gives way to Jesus' mercy-speaking blood (Gen 4:10)",
        tone: "gold",
        bookCode: "HEB",
        chapter: 12,
        startVerse: 18,
        endVerse: 24,
      },
      {
        label: "Final Shaking & Reverent Gratitude",
        fulfillmentTag: "Hag 2:6 removes the temporary so the unshakable kingdom stands",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 12,
        startVerse: 25,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stadium Glory & Imperial Stability",
      cultureView:
        "Greek athletic games rewarded ruthless self-display before cheering spectators, while Roman ideology boasted that the Eternal City (*Roma Aeterna*) stood unshakable above every nation on earth.",
      scriptureLabel: "Shame-Scorning Joy & Truly Unshakable City",
      scriptureSubversion:
        "Jesus wins the race by *despising* Rome's ultimate shame—the cross (v. 2). And every earthly empire trembles under God's final shaking (v. 26–27), leaving only Christ's grace-received Zion standing intact with awe-filled gratitude.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People often picture Heb 12:1's 'cloud of witnesses' as departed saints peering down like stadium fans cheering us on. How does the context of ch. 11 sharpen that image?",
      options: [
        "It promises dead ancestors intervene directly to control earthly sports contests and business decisions.",
        "They are primarily *testifiers* (Greek *martyres*) whose completed lives in ch. 11 testify to us that God is faithful—motivating us to fix our eyes squarely on *Jesus* (v. 2), not the crowd.",
        "It teaches believers must pray directly to Old Testament patriarchs to gain strength for endurance.",
        "The 'witnesses' refer to critical Roman spectators trying to trip Christian runners.",
      ],
      correctIndex: 1,
      explanation:
        "In Greek, *martys* means someone who bears witness (used consistently in Heb 11 for those 'commended'). Their faith-filled lives testify *to* God's trustworthiness—while v. 2 directs our gaze straight onto Jesus, the pioneer and perfecter.",
      kind: "hermeneutics",
      connectionRef: "Hag 2:6",
    },
  },

  "adv-heb-13-camp": {
    canonicalThread: {
      arcTitle: "Outside the Camp & Living Sacrifices",
      nodes: [
        {
          ref: "Lev 16:27",
          stage: "Burned Outside",
          summary:
            "On Yom Kippur, carcasses of the sin offering were hauled outside Israel's camp—marking the place of reproach and bearing away sin.",
        },
        {
          ref: "John 19:17–18",
          stage: "Outside the Gate",
          summary:
            "Fulfilling Yom Kippur's pattern, Jesus carries His cross outside Jerusalem's city wall to Golgotha to sanctify His people.",
        },
        {
          ref: "Heb 13:8–16",
          stage: "Go Out to Him",
          summary:
            "Anchored by the unchanging Christ, believers leave safe insider prestige to bear His reproach—offering praise and generous sharing.",
          isCurrent: true,
        },
        {
          ref: "Rom 12:1",
          stage: "Living Worship",
          summary:
            "No animal blood remains needed; redeemed bodies, lips, and open hands rise together as God's pleasing daily sacrifice.",
        },
      ],
    },
    movements: [
      {
        label: "The Unchanging Christ & Grace-Strengthened Hearts",
        fulfillmentTag: "Gospel grace steadies believers better than ceremonial food rules",
        tone: "navy",
        bookCode: "HEB",
        chapter: 13,
        startVerse: 8,
        endVerse: 10,
      },
      {
        label: "Outside the Gate: Bearing Christ's Disgrace",
        fulfillmentTag: "Lev 16:27 fulfilled at Golgotha—no permanent city here",
        tone: "terracotta",
        bookCode: "HEB",
        chapter: 13,
        startVerse: 11,
        endVerse: 14,
      },
      {
        label: "Twin Sacrifices: Praise & Practical Sharing",
        fulfillmentTag: "Confessing lips and open-handed *koinōnia* please God together",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 13,
        startVerse: 15,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Insider Respectability & Cultic Meals",
      cultureView:
        "Both Roman civic guilds and ancient religious associations prized insider status, respectable banquet halls, and ceremonial prestige. Anything cast 'outside the gate' was treated as impure disgrace.",
      scriptureLabel: "Fellowship Outside Respectable Walls",
      scriptureSubversion:
        "Jesus intentionally met the rejected *outside* the gate (v. 12). So Christianity's highest altar stands not inside marble status-clubs, but wherever believers bear Christ's reproach—uniting joyful worship with sacrificial generosity toward neighbors (vv. 15–16).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Verse 8 ('Jesus Christ is the same yesterday and today and forever') is sometimes read as opposing all growth or change in church methods. How does vv. 9–14 anchor its true meaning?",
      options: [
        "It commands believers to rebuild Moses' tabernacle unchanged inside every new generation.",
        "It forbids churches from ever translating Scripture out of ancient Hebrew and Greek.",
        "It guarantees earthly cities and political borders will remain permanently identical forever.",
        "It anchors *Christ's unchanging covenant faithfulness* as the antidote to 'strange teachings' (v. 9)—reassuring believers who must step *outside* familiar comfort zones to follow Him.",
      ],
      correctIndex: 3,
      explanation:
        "Because the *Person and grace* of Christ never shift (v. 8–9), believers can leave shifting earthly institutions and insider security ('here we have no permanent city,' v. 14) with steady confidence.",
      kind: "hermeneutics",
      connectionRef: "Lev 16:27",
    },
  },

  "adv-w6-1pe-1-hope": {
    canonicalThread: {
      arcTitle: "Elect Exiles & Imperishable Redemption",
      nodes: [
        {
          ref: "Exod 12:5–7",
          stage: "Spotless Passover Lamb",
          summary:
            "Israel's rescue from Egypt's slavery hinged on the blood of a blemish-free lamb—direct typology for Peter's 'precious blood' (1:19).",
        },
        {
          ref: "Lev 11:44–45",
          stage: "Call to Holiness",
          summary:
            "'Be holy, because I am holy' binds redeemed identity to God's own moral beauty—lifted straight into 1 Pet 1:15–16.",
        },
        {
          ref: "Isa 40:6–8",
          stage: "Enduring Word",
          summary:
            "Empires and human glory wither like summer grass, yet God's spoken promise stands forever—closing Peter's opening chapter.",
        },
        {
          ref: "1 Pet 1:1–25",
          stage: "Living Hope in Exile",
          summary:
            "Writing to scattered Anatolian believers, Peter frames suffering as gold-refining fire and roots imperishable hope in Christ's resurrection.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Elect Exiles & Living Hope in the Resurrection",
        fulfillmentTag: "Trinitarian greeting launches imperishable inheritance (vv. 1–5)",
        tone: "gold",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Refined Like Gold & Peeking Angels",
        fulfillmentTag: "Prophets searched and angels stoop (*parakypsai*) at this salvation",
        tone: "navy",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Holy Living Purchased by the Spotless Lamb",
        fulfillmentTag: "Lev 11:44 & Exod 12:5 ransom us from empty ancestral patterns",
        tone: "terracotta",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 13,
        endVerse: 21,
      },
      {
        label: "Reborn by the Unfading Word of the Lord",
        fulfillmentTag: "Isa 40:6–8 outlasts Rome's fleeting glory and fuels love",
        tone: "emerald",
        bookCode: "1PE",
        chapter: 1,
        startVerse: 22,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Dispersion & Ancestral Conformity",
      cultureView:
        "In Roman Anatolia, non-citizens (*peregrini*) faced social suspicion and economic vulnerability. Refusing traditional household idols was seen as dangerous disloyalty to ancestral custom (*mos maiorum*).",
      scriptureLabel: "Chosen Royalty Living as Resident Aliens",
      scriptureSubversion:
        "Peter flips exile from disgrace into election: though strangers to empire, believers stand foreknown by the Father, sanctified by the Spirit, and ransomed not by silver or gold but by the Lamb's blood—bearing an inheritance Caesar cannot touch.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People sometimes read 'the prophets... searched and investigated carefully' (1 Pet 1:10–12) as if Old Testament authors wrote meaningless code they couldn't grasp at all. What does Peter actually emphasize?",
      options: [
        "By the *Spirit of Christ*, OT prophets genuinely foresaw Messiah's sufferings and subsequent glories—serving future believers—and their focus was discovering *when and in what setting* God would unfold it.",
        "Old Testament prophets wrote purely by human guesswork and only accidentally paralleled Jesus' life.",
        "Angels secretly authored the prophets' books and hid them from Jesus' apostles until AD 60.",
        "Verse 12 declares that the Old Testament no longer has any teaching value for Christians today.",
      ],
      correctIndex: 0,
      explanation:
        "The Spirit of Christ inspired real prophetic foresight (v. 11)—the mystery lay in *timing and historical fulfillment*, which even angels stoop (*parakypsai*, echoing John 20:5) to gaze at in wonder (v. 12)!",
      kind: "hermeneutics",
      connectionRef: "Isa 40:6–8",
    },
  },

  "adv-1peter-2-stones": {
    canonicalThread: {
      arcTitle: "Cornerstone & Global Royal Priesthood",
      nodes: [
        {
          ref: "Exod 19:5–6",
          stage: "Sinai Vocation",
          summary:
            "YHWH crowns Israel as a 'kingdom of priests and a holy nation' meant to mediate His goodness to the surrounding nations.",
        },
        {
          ref: "Ps 118:22",
          stage: "Rejected Stone",
          summary:
            "A builder-rejected stone becomes the decisive cornerstone—turning human rejection into God's structural miracle.",
        },
        {
          ref: "Hos 2:23",
          stage: "Mercy to Outsiders",
          summary:
            "God promises to call 'Not My People' His beloved people, reversing exile shame into joyful covenant adoption.",
        },
        {
          ref: "1 Pet 2:4–12",
          stage: "Living Stones House",
          summary:
            "Every believer—Jew and Gentile alike—is built upon the Living Stone into one spiritual temple declaring God's praises.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Living Stone & Rejected Cornerstone",
        fulfillmentTag: "Isa 28:16 & Ps 118:22 unite in Christ, aligning every believer",
        tone: "gold",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 4,
        endVerse: 8,
      },
      {
        label: "Royal Priesthood & Adopted Exiles",
        fulfillmentTag: "Exod 19:6 & Hos 2:23 commission honor before slandering neighbors",
        tone: "emerald",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 9,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Clergy Castes & Civic Temple Prestige",
      cultureView:
        "Roman religion segregated elite priests from ordinary devotees, while cities competed to erect colossal marble temples to prove civic favor and power.",
      scriptureLabel: "Every-Member Temple of Living Stones",
      scriptureSubversion:
        "Peter abolishes spectatorship: *every* marginalized believer shares Christ's priesthood (v. 9). God no longer dwells inside quarried marble—He inhabits a bruised, slandered community fitted tightly together around the Living Stone (v. 5).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Verse 9 ('a chosen people, a royal priesthood') is often read individually as 'I don't need a church—I'm my own private priest.' How does v. 5 guard against that misread?",
      options: [
        "Verse 5 limits priesthood exclusively to wealthy elders who donate stone buildings.",
        "Verse 5 says believers never offer any kind of spiritual sacrifice to God anymore.",
        "Every noun in vv. 5 and 9 is *corporate*: individual 'living stones' cannot form a 'spiritual house' alone, and 'royal priesthood' belongs to the *people* united in Christ.",
        "Only Jewish believers from Levi's line inherit the title 'royal priesthood' in Peter's letter.",
      ],
      correctIndex: 2,
      explanation:
        "A single brick sitting on a sidewalk isn't a temple! Peter lifts Exodus 19's *communal* vocation straight onto the whole body—so every believer serves *both* directly before God and inseparably alongside fellow stones (vv. 5, 9–12).",
      kind: "hermeneutics",
      connectionRef: "Exod 19:5–6",
    },
  },

  "adv-1pe-2-servant": {
    canonicalThread: {
      arcTitle: "Footsteps of the Suffering Servant",
      nodes: [
        {
          ref: "Isa 53:4–6",
          stage: "Pierced for Us",
          summary:
            "Israel's mysterious Servant carries our sins and heals by His wounds—restoring straying sheep back to peace.",
        },
        {
          ref: "Isa 53:9",
          stage: "No Deceit Found",
          summary:
            "Though crushed by unjust execution, the Servant stayed wholly innocent—quoted verbatim in 1 Pet 2:22.",
        },
        {
          ref: "John 13:15",
          stage: "Pattern Given",
          summary:
            "Peter personally watched Jesus kneel with a basin, giving His disciples a living pattern (*hypodeigma*) to follow.",
        },
        {
          ref: "1 Pet 2:18–25",
          stage: "Tracing-Sheet Christ",
          summary:
            "Eyewitness Peter weaves five lines of Isaiah 53 over Jesus' passion, turning silent trust into our *hypogrammos* copy-sheet.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Conscience Toward God Under Unjust Authority",
        fulfillmentTag: "Enduring wrong for doing good mirrors God's gracious character",
        tone: "terracotta",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "Isaiah 53 Fulfilled: Sin-Bearer & Shepherd",
        fulfillmentTag: "Tracing-sheet Christ (*hypogrammos*) brings stray sheep home",
        tone: "gold",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 21,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Household Retaliation & Honor-Revenge",
      cultureView:
        "Roman masters wielded near-total control over enslaved *oiketai* (household servants). Ancient honor codes assumed enduring insult without retaliating was shameful weakness fit only for the powerless.",
      scriptureLabel: "Strength That Entrusts Justice to God",
      scriptureSubversion:
        "Peter dares to address vulnerable household servants first—treating them as full moral agents shaped after the King Himself! Jesus' non-retaliation wasn't cowardice; it was fearless trust in 'Him who judges justly' (v. 23).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some read 1 Pet 2:24 ('by His stripes you were healed') as a blanket guarantee against every physical illness, while others reduce v. 21 to mere moral imitation. What do vv. 21–25 hold together?",
      options: [
        "Jesus suffered merely to show servants how to stay quiet, without bearing anyone's sin on the cross.",
        "Peter uses 'healed' primarily for *our return from sin's estrangement to righteousness and the Shepherd* (vv. 24–25)—and grounds ethical endurance inside Christ's *unique substitutionary cross*, not mere imitation.",
        "Verse 18 commands modern Christians to endorse slavery and remain silent when witnessing illegal abuse.",
        "The 'tree' in v. 24 is unrelated to Calvary and refers only to Israel's wilderness bronze serpent.",
      ],
      correctIndex: 1,
      explanation:
        "The grammar of vv. 24–25 ties Isaiah's 'healing' straight to dying to sin, living to righteousness, and stray sheep returning to the Shepherd. Christ is both our *unique sin-bearer* and our living *tracing-sheet* example.",
      kind: "hermeneutics",
      connectionRef: "Isa 53:4–9",
    },
  },

  "adv-1pe-3-gentle-defense": {
    canonicalThread: {
      arcTitle: "Holy Fear & Gentle Apologia",
      nodes: [
        {
          ref: "Isa 8:12–13",
          stage: "Revering YHWH Alone",
          summary:
            "As Assyria looms, Isaiah tells God's remnant not to fear conspiracies, but to set apart YHWH of Hosts as holy—their sole awe.",
        },
        {
          ref: "Luke 21:14–15",
          stage: "Calm Testimony",
          summary:
            "Jesus prepares disciples for hostile courts: fearlessness and Spirit-given wisdom turn persecution into witness.",
        },
        {
          ref: "1 Pet 3:13–18",
          stage: "Christ as Lord",
          summary:
            "Quoting Isa 8:12–13, Peter quietly substitutes 'Christ as Lord'—pairing bold deity with gentle, respectful *apologia*.",
          isCurrent: true,
        },
        {
          ref: "Col 4:5–6",
          stage: "Salt-Seasoned Answers",
          summary:
            "Paul echoes Peter's ethic: winsome wisdom and gracious speech prepare believers to answer every sincere questioner.",
        },
      ],
    },
    movements: [
      {
        label: "Sanctifying Christ as Lord Above Social Fear",
        fulfillmentTag: "Isa 8:12–13 applied directly to Jesus—striking early Christology",
        tone: "navy",
        bookCode: "1PE",
        chapter: 3,
        startVerse: 13,
        endVerse: 16,
      },
      {
        label: "Righteous for the Unrighteous: Bringing Us to God",
        fulfillmentTag: "Christ's once-for-all victory anchors calm endurance under slander",
        tone: "gold",
        bookCode: "1PE",
        chapter: 3,
        startVerse: 17,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Aggressive Rhetoric & Civic Slander",
      cultureView:
        "Roman courtroom *apologia* prized biting irony, character assassination, and dominant verbal force to crush opponents and protect public face.",
      scriptureLabel: "Reasoned Defense Wrapped in Gentleness",
      scriptureSubversion:
        "Peter redeems *apologia* for Christ: clear thinking never excuses sneering pride. Crucially, critics ask 'the reason for the *hope* that is in you' (v. 15) only when calm, slander-refusing integrity makes Christian hope visibly puzzling.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What high-Christological clue sits quietly inside Peter's quotation of Isa 8:12–13 in 1 Pet 3:14–15?",
      options: [
        "Peter deletes the reference to God completely because he believes fear is irrelevant in the Roman Empire.",
        "Peter argues angels should be revered alongside Christ as equal lords of the church.",
        "Peter proves Isaiah was addressing Roman emperors rather than eighth-century Judah.",
        "Where Isaiah 8:13 says to regard *YHWH of Hosts* as holy, Peter seamlessly reads *Christ as Lord*—placing Jesus inside Israel's unique divine identity.",
      ],
      correctIndex: 3,
      explanation:
        "First-century Jewish monotheists never casually transferred YHWH-texts to a creature. Applying Isa 8:13 straight to 'Christ as Lord' reveals the apostles' earliest worshipful conviction of Jesus' full deity.",
      kind: "hermeneutics",
      connectionRef: "Isa 8:12–13",
    },
  },

  "adv-1pe-4-5-trial": {
    canonicalThread: {
      arcTitle: "Fiery Trials & Towel-Wearing Shepherds",
      nodes: [
        {
          ref: "Prov 3:34",
          stage: "Grace to the Humble",
          summary:
            "Wisdom declares God actively opposes the proud yet pours grace on the humble—quoted verbatim in 1 Pet 5:5.",
        },
        {
          ref: "Ps 55:22",
          stage: "Cast Your Burden",
          summary:
            "David urges anxious worshipers to cast heavy burdens onto YHWH—echoed in Peter's tender 'because He cares for you' (5:7).",
        },
        {
          ref: "John 13:4–5",
          stage: "Servant's Towel",
          summary:
            "Jesus wraps a towel around His waist and washes fishermen's feet—leaving an image stamped permanently into Peter's Greek verb *egkombōsasthe* (5:5).",
        },
        {
          ref: "1 Pet 5:5–10",
          stage: "Chief Shepherd's Care",
          summary:
            "Under Nero-era heat, elders trade dominance for apron-humility while suffering believers throw heavy worries onto a faithful Creator.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Don't Be Surprised: Fiery Trials & Faithful Creator",
        fulfillmentTag: "Bearing Christ's name brings glory, not shame (4:14–16)",
        tone: "terracotta",
        bookCode: "1PE",
        chapter: 4,
        startVerse: 12,
        endVerse: 19,
      },
      {
        label: "Fellow Elder's Charge: Lead Like the Chief Shepherd",
        fulfillmentTag: "Willing example replaces grasping control or greed",
        tone: "navy",
        bookCode: "1PE",
        chapter: 5,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Tie On Humility, Cast Anxiety & Resist the Lion",
        fulfillmentTag: "John 13 apron, Ps 55:22 burden-casting & global solidarity",
        tone: "emerald",
        bookCode: "1PE",
        chapter: 5,
        startVerse: 5,
        endVerse: 9,
      },
      {
        label: "Benediction: The God of All Grace Restores",
        fulfillmentTag: "Brief suffering yields to eternal glory and firm stability",
        tone: "gold",
        bookCode: "1PE",
        chapter: 5,
        startVerse: 10,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Authoritarian Patronage & Stoic Self-Reliance",
      cultureView:
        "Roman leadership meant 'lording it over' subordinates to display rank and extract honor. Facing hardship, Stoics advised suppressing distress through austere emotional detachment.",
      scriptureLabel: "Towel-Bound Elders & Personal Care",
      scriptureSubversion:
        "Apostle Peter refuses rank-pulling—introducing himself simply as a 'fellow elder' (5:1)—and commands leaders to tie on a servant's apron (*egkombōsasthe*, 5:5). Instead of numbing fear alone, believers hurl heavy anxiety onto a God who personally *cares* (5:7).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does 1 Pet 4:15–16 clarify about suffering 'as a Christian'—and how does that prevent martyrdom complexes?",
      options: [
        "Peter distinguishes clearly between suffering *for the name of Christ* and suffering deserved consequences as a wrongdoer or 'meddler'—true honor rests solely on righteous endurance.",
        "Any criticism a believer receives online or in public automatically proves the Spirit of glory rests on them.",
        "Believers should deliberately provoke local authorities into arresting them to prove loyalty.",
        "Verse 17 teaches God sends suffering exclusively to punish believers who failed to pay taxes.",
      ],
      correctIndex: 0,
      explanation:
        "Not all pushback is persecution! Peter insists Christians should never earn rebuke for harming others or busybody meddling (v. 15). Only suffering *for doing good and bearing Christ's name* (vv. 16, 19) shares in His cross.",
      kind: "hermeneutics",
      connectionRef: "John 13:4–5",
    },
  },

  "adv-2pe-1-eyewitness": {
    canonicalThread: {
      arcTitle: "Eyewitness Glory & Spirit-Borne Scripture",
      nodes: [
        {
          ref: "Ps 2:7",
          stage: "Royal Voice",
          summary:
            "The Father's Transfiguration declaration echoes Ps 2 and Isa 42—publicly endorsing Jesus as beloved Son and King.",
        },
        {
          ref: "Matt 17:1–5",
          stage: "Holy Mountain",
          summary:
            "Peter, James, and John witness Christ's blinding glory and hear the heavenly voice—the exact historical event recalled in 2 Pet 1:17–18.",
        },
        {
          ref: "2 Pet 1:3–21",
          stage: "Not Myths, But Sails",
          summary:
            "Near death, Peter urges diligent character growth anchored in eyewitness majesty and prophecy 'carried along' (*pheromenoi*) by the Spirit.",
          isCurrent: true,
        },
        {
          ref: "2 Tim 3:16",
          stage: "God-Breathed Witness",
          summary:
            "Paired with 2 Pet 1:21, apostolic teaching unites human voice and divine Spirit authorship in one trustworthy lamp.",
        },
      ],
    },
    movements: [
      {
        label: "Given Everything: Promises Yielding Growing Virtue",
        fulfillmentTag: "Grace supplies the power before diligence adds seven virtues",
        tone: "emerald",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 3,
        endVerse: 11,
      },
      {
        label: "Putting Aside This Tent: Last Apostolic Reminder",
        fulfillmentTag: "Urgency before martyrdom protects truth across future generations",
        tone: "terracotta",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 12,
        endVerse: 15,
      },
      {
        label: "Transfiguration Eyewitnesses & Wind-Filled Prophecy",
        fulfillmentTag: "Not *mythoi*—historical sight plus Spirit-carried Scripture",
        tone: "gold",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 16,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Mythos & Mystery Legends",
      cultureView:
        "Pagan mystery religions celebrated timeless *mythoi*—symbolic tales of dying-and-rising deities detached from dated geography or eyewitness verification, valued purely for emotional allegory.",
      scriptureLabel: "Dated Eyewitness History & Lamp in Darkness",
      scriptureSubversion:
        "Peter slams a stake into *verifiable memory*: 'We did not follow cleverly devised fables (*mythoi*)—we were eyewitnesses' on the holy mountain (vv. 16–18). Prophetic Scripture is not private fantasy, but human writers filled like ship sails by the Holy Spirit (v. 21).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone cites 2 Pet 1:20 ('no prophecy of Scripture comes from one's own interpretation') to forbid ordinary Christians from reading the Bible without a priest. What does v. 21 reveal it actually addresses?",
      options: [
        "Ordinary believers should avoid reading the prophets until Jesus personally returns in glory.",
        "Only Roman church councils are permitted to own copies of prophetic scrolls.",
        "Verse 21 clarifies the *origin* of prophecy: prophets didn't invent Scripture out of personal opinion or private willpower—they spoke from God as the Holy Spirit carried them along.",
        "Human personality and writing style were completely bypassed, turning prophets into unconscious robots.",
      ],
      correctIndex: 2,
      explanation:
        "The Greek *epilyseōs* paired with v. 21 ('For no such prophecy was ever brought forth by the will of man') targets *prophetic origin*, not banning lay reading! Peter just told *every* believer in v. 19: 'you will do well to pay attention to it.'",
      kind: "hermeneutics",
      connectionRef: "Matt 17:1–5",
    },
  },

  "adv-w6-2pe-2-3-holiness": {
    canonicalThread: {
      arcTitle: "Delays of Mercy & Promise of Righteousness",
      nodes: [
        {
          ref: "Gen 6:13",
          stage: "Flood Warning",
          summary:
            "Noah's generation mocked judgment until floodwaters broke—proving God both judges entrenched rebellion and rescues the righteous.",
        },
        {
          ref: "Ps 90:4",
          stage: "God's Clock",
          summary:
            "A thousand years are like a single passing day before the timeless Creator—shattering human impatience over delayed justice.",
        },
        {
          ref: "Isa 65:17",
          stage: "New Heavens & Earth",
          summary:
            "God promises to create new heavens and a new earth where sorrow yields to joy—echoed in 2 Pet 3:13's home of righteousness.",
        },
        {
          ref: "2 Pet 3:8–18",
          stage: "Patience = Salvation",
          summary:
            "Answering greedy teachers and scoffers, Peter reframes delay as saving patience and recognizes Paul's letters as Scripture.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "False Teachers Exposed: Noah, Lot & Rescue",
        fulfillmentTag: "God knows how to deliver the godly while judging greed",
        tone: "terracotta",
        bookCode: "2PE",
        chapter: 2,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "Timeless Patience & The Day of Purification",
        fulfillmentTag: "Ps 90:4 & Isa 65:17 unveil a new home where righteousness dwells",
        tone: "gold",
        bookCode: "2PE",
        chapter: 3,
        startVerse: 8,
        endVerse: 13,
      },
      {
        label: "Paul as Scripture & Growing in Grace",
        fulfillmentTag: "Early canon witness guards against twisting hard truths",
        tone: "navy",
        bookCode: "2PE",
        chapter: 3,
        startVerse: 14,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stoic Eternal Cycles & Cynic Scoffing",
      cultureView:
        "Philosophical skeptics mocked linear apocalypse, claiming the cosmos either cycled endlessly or drifted unchanged with zero final moral accountability—liberating teachers to monetize pleasure without fear.",
      scriptureLabel: "Accountable History Bent Toward Mercy",
      scriptureSubversion:
        "History isn't frozen or aimless: Noah and Lot prove God actively intervenes (2:5–9). Apparent 'delay' isn't indifference—it is God holding the door wide open so more prodigals repent before righteousness moves in permanently (3:9, 13).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What historic insight about the New Testament canon hides inside 2 Pet 3:15–16?",
      options: [
        "Peter rejects Paul's epistles because some sections proved too difficult for Anatolian congregations.",
        "Within the apostles' own lifetime, Peter already groups *all* of Paul's letters alongside 'the other Scriptures' (*graphas*), while warning against unstable twisting.",
        "Paul secretly dictated 2 Peter directly after Peter's martyrdom in Rome.",
        "Early Christians waited until the fourth century before treating any apostolic letters as authoritative.",
      ],
      correctIndex: 1,
      explanation:
        "Notice the phrase 'as they do the *other* Scriptures' (v. 16)! Far from waiting centuries for a late council to invent inspiration, earliest apostolic churches already received Paul's letters as authoritative *Graphē*.",
      kind: "hermeneutics",
      connectionRef: "Isa 65:17",
    },
  },

  "adv-2peter-3-patience": {
    canonicalThread: {
      arcTitle: "Creation, Flood, Fire & Renewed Earth",
      nodes: [
        {
          ref: "Gen 1:6–9",
          stage: "Formed From Water",
          summary:
            "By God's command, land emerged out of primordial waters—refuting scoffers who claim the world has always run unchanged on autopilot.",
        },
        {
          ref: "Gen 7:11",
          stage: "Flood Judgment",
          summary:
            "That same word unleashed cosmic deluge, demonstrating creation remains morally accountable to its Maker.",
        },
        {
          ref: "2 Pet 3:3–15",
          stage: "Fire That Refines",
          summary:
            "Answering 'Where is His coming?', Peter points to God's patience as salvation and looks ahead to purified new heavens and earth.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:1–5",
          stage: "All Things Made New",
          summary:
            "John's closing vision crowns Peter's hope: God does not abandon creation to nothingness, but renews it as righteousness' dwelling.",
        },
      ],
    },
    movements: [
      {
        label: "Scoffers' Amnesia: Forgetting Creation & Flood",
        fulfillmentTag: "Gen 1 & Gen 7 overturn uniformitarian complacency",
        tone: "terracotta",
        bookCode: "2PE",
        chapter: 3,
        startVerse: 3,
        endVerse: 7,
      },
      {
        label: "Delay as Salvation & Purifying Day of the Lord",
        fulfillmentTag: "Patience widens repentance before righteousness moves in (v. 13)",
        tone: "gold",
        bookCode: "2PE",
        chapter: 3,
        startVerse: 8,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Uniformitarian Skepticism & Escapist Void",
      cultureView:
        "Epicurean skeptics argued gods never interfered in natural continuity ('everything continues as it has since the beginning,' v. 4), while Platonists hoped to escape physical matter forever into disembodied spirit.",
      scriptureLabel: "Renewed Physical Home of Righteousness",
      scriptureSubversion:
        "Peter rejects both indifferent gods and matter-hating escapism. God intervenes purposefully in history—waiting *patiently* for repentance (vv. 9, 15)—and aims toward a purged, renewed physical cosmos 'where righteousness dwells' (v. 13).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many quote 2 Pet 3:8 ('a day is like a thousand years') to build rigid mathematical end-times timelines (e.g., 6,000 years = 6 days). What is Peter's actual point in vv. 8–9?",
      options: [
        "Every biblical prophecy must be multiplied mathematically by 1,000 to discover its hidden calendar date.",
        "Jesus promised to delay His return for exactly 2,000 years before opening the sky.",
        "Because 'a thousand years are like a day' reverses equally, God stands outside human impatience.",
        "Echoing Ps 90:4, Peter is teaching *theology of patience*, not a secret cipher: God does not perceive delay like impatient humans, and every extra day is intentional mercy inviting repentance (v. 9).",
      ],
      correctIndex: 3,
      explanation:
        "Notice the symmetry in v. 8 ('a day is like a thousand years, *and* a thousand years are like a day'). If it were a math formula, it would cancel itself out! The point is explicitly pastoral: 'the Lord is not slow... but is patient' (v. 9).",
      kind: "hermeneutics",
      connectionRef: "Ps 90:4",
    },
  },

  "adv-1jn-1-2-advocate": {
    canonicalThread: {
      arcTitle: "Walking in Light & Our Righteous Advocate",
      nodes: [
        {
          ref: "Ps 32:5",
          stage: "Unconcealed Sin",
          summary:
            "Covering guilt withered David's bones, yet honest confession instantly met God's lifting pardon—prefiguring 1 John 1:9.",
        },
        {
          ref: "Isa 53:11",
          stage: "Righteous Servant",
          summary:
            "The Righteous One justifies many by bearing their iniquities—echoed in Jesus' title 'the Righteous One' (1 John 2:1).",
        },
        {
          ref: "1 John 2:1–2",
          stage: "Light & Advocate",
          summary:
            "Honest confession (*homologeō*) clears the air while Christ stands as our *Paraklētos* and atoning sacrifice (*hilasmos*) for the world.",
          isCurrent: true,
        },
        {
          ref: "John 14:16",
          stage: "Another Advocate",
          summary:
            "John's Gospel promised the Spirit as 'another Advocate'—meaning Jesus Himself was the first loving Advocate defending His own.",
        },
      ],
    },
    movements: [
      {
        label: "Walking in Light Through Honest Confession",
        fulfillmentTag: "*Homologeō* rejects perfectionist denial and finds faithful justice",
        tone: "gold",
        bookCode: "1JN",
        chapter: 1,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "Advocate, Atoning Sacrifice & Obedient Walk",
        fulfillmentTag: "Christ's defense frees honest hearts to imitate His walk",
        tone: "navy",
        bookCode: "1JN",
        chapter: 2,
        startVerse: 1,
        endVerse: 6,
      },
    ],
    cultureContrast: {
      cultureLabel: "Proto-Gnostic Elitism & Fig-Leaf Honor",
      cultureView:
        "Early secessionists around Ephesus boasted enlightened spirits stayed immune from moral fault ('we have no sin,' 1:8), leaving ordinary believers crushed under guilt or hiding flaws to preserve public status.",
      scriptureLabel: "Truthful Confession Met by Just Forgiveness",
      scriptureSubversion:
        "John refuses both sin-excusing apathy and sinless pretension. God is 'faithful and *just*' to forgive (1:9)—not because He lowers standards, but because Jesus *the Righteous One* already serves as our atoning sacrifice (*hilasmos*, 2:2).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People sometimes fear 'we must walk as Jesus walked' (2:6) crushes grace, or treat 1:9 as a magic reset button. How do 1:8–2:2 hold holiness and mercy together?",
      options: [
        "John expects real honesty about sin (1:8–10), aims to keep us *from* sinning (2:1), provides Jesus' advocacy when we *do* stumble (2:1–2), and links genuine relationship to obedient love (2:3–6).",
        "Walking in the light means achieving sinless perfection before claiming fellowship with other Christians.",
        "Confession in 1:9 works solely to protect believers from physical sickness rather than cleansing guilt.",
        "Because Jesus is the Advocate in 2:1, keeping His commandments (2:3) is totally irrelevant to Christian assurance.",
      ],
      correctIndex: 0,
      explanation:
        "Notice John's pastoral brilliance: 'I am writing these things to you so that you will not sin. *But if anyone does sin*...' (2:1). Honesty replaces hypocrisy, and Christ's paid sacrifice powers joyful obedience.",
      kind: "hermeneutics",
      connectionRef: "John 14:16",
    },
  },

  "adv-1john-3-love": {
    canonicalThread: {
      arcTitle: "Adopted Love Proven in Deed & Truth",
      nodes: [
        {
          ref: "Gen 4:8",
          stage: "Cain's Counter-Example",
          summary:
            "Envy moved Cain to destroy his brother—John's stark negative portrait showing hatred belongs to the old death-order.",
        },
        {
          ref: "Deut 15:7–8",
          stage: "Open Hand",
          summary:
            "Torah forbids hardening one's heart or closing one's hand against a needy sibling—echoed sharply in 1 John 3:17.",
        },
        {
          ref: "John 3:16",
          stage: "Cross-Shaped Love",
          summary:
            "God's love is defined definitively by self-giving sacrifice—mirrored verse-for-verse in 1 John 3:16.",
        },
        {
          ref: "1 John 3:1–18",
          stage: "Foreign-Born Love",
          summary:
            "Marvelling at *potapēn agapēn* ('from what world is this love?'), John tests sonship by concrete care in action and truth.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Other-Worldly Adoption & Future Likeness",
        fulfillmentTag: "Present sonship (*now!*) fuels hopeful purification (vv. 1–3)",
        tone: "gold",
        bookCode: "1JN",
        chapter: 3,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Destroying Devil's Works vs. Practicing Sin",
        fulfillmentTag: "New birth breaks habitual lawlessness (vv. 4–10)",
        tone: "terracotta",
        bookCode: "1JN",
        chapter: 3,
        startVerse: 4,
        endVerse: 10,
      },
      {
        label: "Cain vs. Cross: Loving in Action & Truth",
        fulfillmentTag: "1 John 3:16 mirrors John 3:16 through tangible neighbor care",
        tone: "emerald",
        bookCode: "1JN",
        chapter: 3,
        startVerse: 11,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Abstract Mysticism & Reciprocal Patronage",
      cultureView:
        "Greco-Roman benefaction rewarded favors chiefly to equals who could repay prestige, while mystical elites prized disembodied spiritual rhetoric over unglamorous material relief for poor neighbors.",
      scriptureLabel: "Costly Cross-Love Toward Needy Family",
      scriptureSubversion:
        "John strips love of poetry and sends it straight to the wallet: if you possess worldly goods and slam your heart shut against a needy brother, divine love isn't residing inside (v. 17). Real love leaves visible fingerprints (v. 18).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many sensitive believers panic over 1 John 3:6 & 9 ('cannot go on sinning'), fearing one mistake proves they were never born again. How does Greek aspect and 1 John 1:8–2:1 resolve the tension?",
      options: [
        "John contradicted himself between chapter 1 and chapter 3 because he had forgotten what he wrote earlier.",
        "Genuine believers literally become unable to commit even a single accidental sin after baptism.",
        "The *present tense* verbs describe *habitual, unrepentant practice*—the settled pattern of life—not a single stumble, which John already told believers to bring to Christ our Advocate (1:9; 2:1).",
        "Chapter 3 was addressed exclusively to angels, not to struggling earthly congregations.",
      ],
      correctIndex: 2,
      explanation:
        "The same apostle who wrote 'if we say we have no sin, we deceive ourselves' (1:8) writes 3:9! In Greek, present continuous verbs denote an *ongoing, defiant lifestyle* ('practices sin'), contrasting sharply with a believer who grieves, confesses, and grows.",
      kind: "hermeneutics",
      connectionRef: "John 3:16",
    },
  },

  "adv-w6-1jn-4-5-assurance": {
    canonicalThread: {
      arcTitle: "Incarnate Love & Known Eternal Life",
      nodes: [
        {
          ref: "Deut 6:4–5",
          stage: "Whole-Heart Love",
          summary:
            "Israel's Shema anchors devotion to the one living God—fulfilled when love for God proves itself in visible love for neighbors.",
        },
        {
          ref: "John 1:14",
          stage: "Word Made Flesh",
          summary:
            "Against phantom Christologies, John's Gospel stakes everything on real embodied Incarnation—echoed in 1 John 4:2's doctrinal test.",
        },
        {
          ref: "1 John 4:7–19",
          stage: "God Is Love · Know Life",
          summary:
            "Holding together flesh-and-blood truth, sacrificial love, and present assurance (5:13), John drives out judgment terror.",
          isCurrent: true,
        },
        {
          ref: "John 20:31",
          stage: "Written to Believe",
          summary:
            "John's Gospel was written so readers might *believe*; 1 John 5:13 closes the circle so believers might *know* they possess eternal life.",
        },
      ],
    },
    movements: [
      {
        label: "Testing the Spirits: The Incarnation Boundary",
        fulfillmentTag: "Confessing Jesus came *in the flesh* rejects docetic phantoms",
        tone: "terracotta",
        bookCode: "1JN",
        chapter: 4,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "God Is Love: Fear Driven Out by First Love",
        fulfillmentTag: "Cross-revealed love swaps judgment terror for quiet confidence",
        tone: "gold",
        bookCode: "1JN",
        chapter: 4,
        startVerse: 7,
        endVerse: 21,
      },
      {
        label: "Faith Overcoming the World: Water, Blood & Spirit",
        fulfillmentTag: "Full earthly ministry plus death stand verified by the Spirit",
        tone: "navy",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "God's Verdict: Whoever Has the Son Has Life",
        fulfillmentTag: "Present-tense assurance grounds steady confidence (v. 13)",
        tone: "emerald",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 9,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Docetic Spirituality & Mystery Uncertainty",
      cultureView:
        "Proto-Gnostic mystics despised physical flesh as corrupt—imagining a divine spirit briefly borrowed a phantom Jesus without actually bleeding. Mystery cults also kept initiates guessing whether gods accepted them.",
      scriptureLabel: "Bleeding Incarnation & Present Assurance",
      scriptureSubversion:
        "John ties theology straight to matter: Jesus came 'not by water alone, but by *water and blood*' (5:6)—real baptism *and* real death. And rather than trapping followers in dread, God wants His children to *KNOW* right now they have eternal life (5:13).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many quote 'God is love' (1 John 4:8) to argue 'love' means affirming every idea or teacher without boundaries. How do 4:1–3 and 4:10–21 correct that misread?",
      options: [
        "John forbids Christians from testing prophets because discerning truth allegedly violates love.",
        "John *defines* love objectively through truth and the cross: testing spirits by the real Incarnation (4:2), God's atoning sacrifice (4:10), and active love for brothers (4:20–21).",
        "'God is love' means every spiritual claim is equally true regardless of what it says about Jesus.",
        "Love in 1 John 4:18 eliminates all awe or reverence before God on the day of judgment.",
      ],
      correctIndex: 1,
      explanation:
        "Notice how tightly *truth* and *love* weave together: the same chapter defining 'God is love' (vv. 8, 16) opens by calling us to *test the spirits* (v. 1) and defines love by the Son's atoning sacrifice (v. 10), not sentimental slogans.",
      kind: "hermeneutics",
      connectionRef: "John 1:14",
    },
  },

  "adv-w6-2jn-3jn-truth": {
    canonicalThread: {
      arcTitle: "Discernment & Hospitality in the Truth",
      nodes: [
        {
          ref: "Gen 18:1–8",
          stage: "Open-Tent Hospitality",
          summary:
            "Abraham hurries to welcome traveling messengers with generous food—anchoring Scripture's sacred ethic of hosting strangers.",
        },
        {
          ref: "Matt 10:40–42",
          stage: "Shared Reward",
          summary:
            "Jesus promises that whoever welcomes His messengers shares directly in the prophet's own eternal reward.",
        },
        {
          ref: "2 John 1:1–13",
          stage: "Guardrail Postcard",
          summary:
            "Paired with 3 John, John's twin one-sheet letters guard both sides: refuse to bankroll deceivers (2 Jn) while welcoming genuine workers (3 Jn).",
          isCurrent: true,
        },
        {
          ref: "Rom 12:13",
          stage: "Practice Hospitality",
          summary:
            "The church's mission network depended on homes like Gaius' opening doors to weary gospel heralds.",
        },
      ],
    },
    movements: [
      {
        label: "2 John: Walking Together in Truth & Love",
        fulfillmentTag: "Love obeys God's command; never detached from apostolic truth",
        tone: "emerald",
        bookCode: "2JN",
        chapter: 1,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "2 John: Closed Doors Against Christ-Deniers",
        fulfillmentTag: "Protecting the church from funding docetic deceivers (vv. 7–13)",
        tone: "terracotta",
        bookCode: "2JN",
        chapter: 1,
        startVerse: 7,
        endVerse: 13,
      },
      {
        label: "3 John: Gaius & Open-Handed Mission Partnership",
        fulfillmentTag: "Matt 10:40–42 turns hosts into 'fellow workers for the truth'",
        tone: "gold",
        bookCode: "3JN",
        chapter: 1,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "3 John: Ego-Driven Diotrephes vs. Demetrius",
        fulfillmentTag: "'Loves to be first' exposes turf-guarding inside church leadership",
        tone: "navy",
        bookCode: "3JN",
        chapter: 1,
        startVerse: 9,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Dangerous Roman Inns & Patron Turf Wars",
      cultureView:
        "First-century Roman roadside inns were notoriously unsafe and disreputable, making home hospitality the lifeblood of travel—yet wealthy patrons frequently leveraged hospitality to dominate factions and silence rivals.",
      scriptureLabel: "Truth-Guarded Doors & Servant Partnership",
      scriptureSubversion:
        "Read side by side, 2 John and 3 John defeat both gullibility and gatekeeping: close the house-church platform to false-gospel deceivers (2 Jn 10–11), yet swing doors wide open to honest travelers refusing pagan patronage (3 Jn 7–8).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some cite 2 John 1:10–11 ('do not receive him into your home or even greet him') to shun struggling neighbors or curious skeptics from their dinner table. How does context—plus 3 John—prevent that abuse?",
      options: [
        "John forbids Christians from speaking kindly to anyone outside their immediate congregation.",
        "2 John addresses *only* financial lending to distant cities, never doctrinal teaching about Jesus.",
        "3 John cancels out 2 John completely because John wrote 3 John years later after changing his mind.",
        "2 John targets *traveling false teachers* using house-church hospitality to spread anti-Incarnation deception (v. 7)—not hurting seekers—while 3 John rebukes Diotrephes for shutting doors on faithful brothers.",
      ],
      correctIndex: 3,
      explanation:
        "Reading these twin postcards together preserves wisdom: refusing to platform/endorse active deceivers (2 Jn 10) never licenses cold rudeness toward curious neighbors or controlling turf-wars against faithful Christians (3 Jn 9–10).",
      kind: "hermeneutics",
      connectionRef: "Matt 10:40–42",
    },
  },

  "adv-jud-1-contend": {
    canonicalThread: {
      arcTitle: "Contending for the Once-Delivered Faith",
      nodes: [
        {
          ref: "Num 16:1–3",
          stage: "Korah's Rebellion",
          summary:
            "Rejecting God-appointed leadership, Korah modeled proud defiance—completing Jude's sharp triplet beside Cain and Balaam.",
        },
        {
          ref: "Num 22:7",
          stage: "Balaam's Profit",
          summary:
            "Balaam's eagerness for divination fees exposes false teachers who commercialize sacred things for gain.",
        },
        {
          ref: "Jude 1:3–16",
          stage: "Grace Is Not License",
          summary:
            "Pivoting urgently, Jude exposes arrogant insiders turning grace into sensuality, comparing them to hidden reefs and rainless clouds.",
          isCurrent: true,
        },
        {
          ref: "Jude 1:22–25",
          stage: "Mercy & Keeping Power",
          summary:
            "Fighting earnestly never breeds cruelty: Jude pairs doctrinal resolve with tender mercy to doubters and awe at God's keeping power.",
        },
      ],
    },
    movements: [
      {
        label: "Urgent Pivot: Defending the Once-for-All Faith",
        fulfillmentTag: "Grace abused as license for immorality triggers Jude's alarm",
        tone: "navy",
        bookCode: "JUD",
        chapter: 1,
        startVerse: 3,
        endVerse: 4,
      },
      {
        label: "Judgment Triplets: Exodus, Angels & Sodom",
        fulfillmentTag: "Jesus rescued Israel yet judged entrenched unbelief (v. 5)",
        tone: "terracotta",
        bookCode: "JUD",
        chapter: 1,
        startVerse: 5,
        endVerse: 10,
      },
      {
        label: "Woe Triplet: Cain, Balaam, Korah & Coming Judge",
        fulfillmentTag: "Reefs in love feasts and clouds with zero rain face reckoning",
        tone: "gold",
        bookCode: "JUD",
        chapter: 1,
        startVerse: 11,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Shared Guild Meals & Status Boasting",
      cultureView:
        "Roman *collegia* banquets routinely featured loud flatterers chasing wealthy patrons and treating shared feasts as arenas for self-indulgence, status jockeying, and irreverent boasting.",
      scriptureLabel: "Sacred Love Feasts & Sober Mercy",
      scriptureSubversion:
        "Jude reveals infiltrators turn Christian love feasts (*agapē* meals) into predatory reefs (v. 12)—shepherding only themselves. Yet contending for 'the faith once for all delivered' (v. 3) ends not in bitter anger, but in patient mercy toward the confused (v. 22).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People sometimes read Jude's intense tone—or his citations of Jewish texts like Enoch (v. 14)—as license for harsh, combative attacks on anyone with sincere questions. How do vv. 3–4, 9, and 22 correct that?",
      options: [
        "Jude encourages believers to insult opposing teachers aggressively so they leave town quickly.",
        "Quoting Enoch in v. 14 means believers should treat every ancient book outside the Bible as equal to Scripture.",
        "Even Michael refused slanderous boasting (v. 9), and Jude writes against *unrepentant infiltrators twisting grace into abuse* (v. 4)—not honest doubters, whom he urges us to treat with mercy (v. 22).",
        "Because 'the faith was once for all delivered' (v. 3), believers no longer need to study or teach Scripture today.",
      ],
      correctIndex: 2,
      explanation:
        "Precision matters: Jude distinguishes sharply between predatory deceivers sneaking into love feasts (vv. 4, 12) and sincere strugglers needing gentle rescue (vv. 22–23). Contending earnestly for truth never excuses abusive arrogance.",
      kind: "hermeneutics",
      connectionRef: "Jude 1:22–25",
    },
  },

  "adv-rev-1-vision": {
    canonicalThread: {
      arcTitle: "OT Hyperlink Vision of the Risen King",
      nodes: [
        {
          ref: "Exod 25:31–37",
          stage: "Golden Lampstand",
          summary:
            "Israel's seven-branched menorah burned continually inside God's sanctuary—reimagined in Rev 1:12 as seven lampstands of Asia's churches.",
        },
        {
          ref: "Dan 7:9–14",
          stage: "Ancient & Son of Man",
          summary:
            "Daniel sees the snow-haired Ancient of Days alongside One like a Son of Man—features John daringly fuses onto the single risen Jesus.",
        },
        {
          ref: "Dan 10:5–6",
          stage: "Blazing Messenger",
          summary:
            "Bronze feet, blazing eyes, and roaring voice overwhelm Daniel—supplying John's exact visual vocabulary on Patmos.",
        },
        {
          ref: "Rev 1:9–20",
          stage: "Keys of Death & Hades",
          summary:
            "Walking attentively among imperfect churches, the blazing yet tender Son of Man assures exiled John: 'Do not be afraid.'",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Patmos Exile & The Trumpet-Call Commission",
        fulfillmentTag: "Roman island banishment becomes heaven's open broadcast studio",
        tone: "navy",
        bookCode: "REV",
        chapter: 1,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "Danielic Priest-King Walking Among Seven Lampstands",
        fulfillmentTag: "Exod 25 menorah & Dan 7 / 10 fuse into the glorified Jesus",
        tone: "gold",
        bookCode: "REV",
        chapter: 1,
        startVerse: 12,
        endVerse: 16,
      },
      {
        label: "Tender Touch & Keys Over Death and Hades",
        fulfillmentTag: "Living One holds ultimate veto power above Caesar's sword",
        tone: "emerald",
        bookCode: "REV",
        chapter: 1,
        startVerse: 17,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Cult & Patmos Banishment",
      cultureView:
        "Under Rome's expanding imperial cult in Asia Minor, Caesars claimed divine titles ('Lord,' 'Savior,' 'Living One') backed by exile and execution—treating Patmos as a silent grave for political troublemakers.",
      scriptureLabel: "Living One Walking Between Struggling Churches",
      scriptureSubversion:
        "The exiled elder sees the *true* Emperor walking right between seven ordinary, pressured churches—holding stars in His right hand and keys to Death and Hades (v. 18). Rome cannot lock away a kingdom whose King already died and rose.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many treat Rev 1:12–16 as a literal portrait sketch—asking whether Jesus physically carries a metal sword out of His mouth in heaven. How does apocalyptic genre (and v. 20) guide us?",
      options: [
        "Revelation is *apocalyptic symbolism drawn directly from OT Scripture* (Dan 7, Dan 10, Isa 49:2, Exod 25): Jesus Himself translates the seven stars and lampstands symbolically right in v. 20.",
        "John invented random surreal imagery with no roots in Old Testament prophecy or sanctuary worship.",
        "The symbols mean Jesus literally ignores earthly congregations until the physical end of the world.",
        "White hair in v. 14 implies Jesus grew frail and elderly after ascending to heaven.",
      ],
      correctIndex: 0,
      explanation:
        "Revelation uses ~500+ OT hyperlinks like vivid political cartoons/icons revealing spiritual reality! The sword from His mouth symbolizes His decisive spoken word (Isa 49:2; Heb 4:12), and white hair unites Him with the Ancient of Days (Dan 7:9).",
      kind: "hermeneutics",
      connectionRef: "Dan 7:9–14",
    },
  },

  "adv-rev-2-ephesus-smyrna": {
    canonicalThread: {
      arcTitle: "First Love & Victor's Crown of Life",
      nodes: [
        {
          ref: "Gen 2:9",
          stage: "Tree of Life",
          summary:
            "Lost after Eden's rebellion, the Tree of Life returns in Christ's promise to Ephesus' overcomers (Rev 2:7)—bridging the whole canon.",
        },
        {
          ref: "Isa 44:6",
          stage: "First and Last",
          summary:
            "YHWH claims sole eternity as 'the First and the Last'—adopted seamlessly by the risen Jesus opening His letter to Smyrna (Rev 2:8).",
        },
        {
          ref: "Rev 2:1–11",
          stage: "Ephesus & Smyrna",
          summary:
            "Sharp discernment without first love endangers Ephesus' lampstand, while crushed, impoverished Smyrna is pronounced rich with zero rebuke.",
          isCurrent: true,
        },
        {
          ref: "Rev 22:2",
          stage: "Tree Restored",
          summary:
            "The final chapter fulfills Jesus' Edenic pledge to Ephesus: overcomers eat freely from the Tree of Life beside God's river.",
        },
      ],
    },
    movements: [
      {
        label: "Ephesus: Sharp Discernment Missing First Love",
        fulfillmentTag: "Gen 2:9 Tree of Life rewards returning to love alongside truth",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 2,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Smyrna: Crushed, Poor & Pronounced Rich",
        fulfillmentTag: "Isa 44:6 'First & Last' limits Rome's prison to brief 'ten days'",
        tone: "gold",
        bookCode: "REV",
        chapter: 2,
        startVerse: 8,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Crown of Smyrna & Ephesian Civic Pride",
      cultureView:
        "Ephesus prized orthodox civic prestige under Artemis' gleaming temple. Smyrna boasted its famous hilltop ring of temples called the 'Crown of Smyrna' and fierce loyalty to Rome—leaving believers impoverished and legally slandered.",
      scriptureLabel: "Love-Anchored Lampstand & Eternal Crown",
      scriptureSubversion:
        "Heaven audits cities on inverted spreadsheets: celebrated Ephesus risks losing its lampstand without active *agapē* (v. 5), while economically crushed Smyrna ('myrrh') is declared *rich* (v. 9) and promised the real *Crown of Life* (v. 10).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: People sometimes read Smyrna's 'ten days' of suffering (Rev 2:10) as a rigid literal forecast of exactly 240 hours. How does Revelation's biblical numbering (cf. Dan 1:12) clarify it?",
      options: [
        "Every single persecuted believer in Smyrna was released from Roman chains precisely on the tenth morning.",
        "Echoing brief testing periods like Dan 1:12, 'ten days' symbolizes a *real yet strictly limited* season—assuring saints that Jesus, not Caesar, holds the stopwatch over suffering.",
        "Jesus is predicting that Smyrna's persecution would endure for exactly ten consecutive centuries.",
        "It promises faithful believers will never face physical imprisonment or death under Roman rule.",
      ],
      correctIndex: 1,
      explanation:
        "Note the immediate clause: 'Be faithful, *even unto death*' (v. 10)! Like Dan 1:12's ten-day test, 'ten days' comforts threatened saints with the truth that hostility is bounded, purposeful, and powerless over eternal life ('the second death,' v. 11).",
      kind: "hermeneutics",
      connectionRef: "Isa 44:6",
    },
  },
};
