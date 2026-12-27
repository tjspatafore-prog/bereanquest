import type { AdvancedStudyGuide } from "./types";

/**
 * Advanced Track Study Guides — Part 6 (Orders 191–228)
 * Covers: James 4–5, Galatians 1–6, 1–2 Thessalonians, 1–2 Corinthians,
 * Romans 1–15, Ephesians 1–6, and Philippians 1–4.
 */
export const ADVANCED_GUIDES_PART_6: Record<string, AdvancedStudyGuide> = {
  // 1. Order 191 — correctIndex: 2
  "adv-jas-4-5-patience": {
    canonicalThread: {
      arcTitle: "Humility, Vapor & Waiting on the Lord",
      nodes: [
        {
          ref: "Prov 3:34",
          stage: "Wisdom",
          summary: "God opposes proud mockers but pours favor onto the humble.",
        },
        {
          ref: "Eccl 1:2",
          stage: "Mist / Vapor",
          summary: "Life under the sun is brief heḇel—mist that slips through grasping hands.",
        },
        {
          ref: "Jas 4:6",
          stage: "Current",
          summary: "James anchors repentance and patient endurance in greater grace and God's near coming.",
          isCurrent: true,
        },
        {
          ref: "1Pe 5:5–6",
          stage: "Echo",
          summary: "Peter cites the same Proverbs maxim to steady suffering diaspora churches.",
        },
        {
          ref: "Rev 21:4",
          stage: "Fulfillment",
          summary: "Patient endurance culminates when the coming Lord wipes away every tear and heals all loss.",
        },
      ],
    },
    movements: [
      {
        label: "Humility, Cleansing & No Slander",
        fulfillmentTag: "Grace to the Humble",
        tone: "emerald",
        bookCode: "JAS",
        chapter: 4,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Vapor Plans: 'If the Lord Wills'",
        fulfillmentTag: "Ecclesiastes Echo",
        tone: "terracotta",
        bookCode: "JAS",
        chapter: 4,
        startVerse: 13,
        endVerse: 17,
      },
      {
        label: "Patient Farmers & Steadfast Prophets",
        fulfillmentTag: "Early & Latter Rains",
        tone: "gold",
        bookCode: "JAS",
        chapter: 5,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Prayer of Faith & Mutual Confession",
        fulfillmentTag: "Restoring Wholeness",
        tone: "navy",
        bookCode: "JAS",
        chapter: 5,
        startVerse: 13,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Self-Made Patron",
      cultureView:
        "Urban merchants boasted of controlling trade routes, travel calendars, and profit margins while relying on binding oaths to compel trust and status.",
      scriptureLabel: "Dependent Servant Before the Judge",
      scriptureSubversion:
        "James exposes autonomous planning as morning mist, replaces manipulative oaths with plain honesty, and calls believers to wait like farmers trusting God for rain and restoration.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A speaker reads James 5:14–15 and teaches that anyone who remains physically sick must lack faith or be hiding secret sin. How does the context of James 4–5 correct that?",
      options: [
        "James says only elders can ever possess genuine faith for healing in the church.",
        "James forbids Christians from using oil or medicine once they pray together.",
        "James says 'IF he has sinned' (conditional, not always), highlights compassionate endurance like Job (5:11), and centers prayer in humble dependence on the Lord's will (4:15).",
        "James is speaking exclusively about future resurrection bodies rather than earthly suffering.",
      ],
      correctIndex: 2,
      explanation:
        "In 5:15 the clause 'if he has sinned' is explicitly conditional—not an automatic verdict—and James just pointed to Job's suffering and God's compassion (5:11) alongside humble 'if the Lord is willing' trust (4:15).",
      kind: "hermeneutics",
      connectionRef: "Jas 5:11",
    },
  },

  // 2. Order 192 — correctIndex: 0
  "adv-gal-1-2-antioch": {
    canonicalThread: {
      arcTitle: "One Pure Gospel, One Open Table",
      nodes: [
        {
          ref: "Gen 12:3",
          stage: "Promise",
          summary: "All families of the earth are destined for blessing inside Abraham's promise.",
        },
        {
          ref: "Acts 10:28",
          stage: "Breakthrough",
          summary: "God shows Peter he must call no Gentile impure—opening table fellowship.",
        },
        {
          ref: "Gal 2:14–16",
          stage: "Current",
          summary: "Paul confronts Peter's retreat at Antioch because separate tables preach a distorted gospel.",
          isCurrent: true,
        },
        {
          ref: "Eph 2:14–16",
          stage: "Synthesis",
          summary: "Through the cross Jesus tears down the dividing wall and creates one reconciled humanity.",
        },
      ],
    },
    movements: [
      {
        label: "No 'Different Gospel'—Revealed by Christ",
        fulfillmentTag: "Anathema Warning",
        tone: "terracotta",
        bookCode: "GAL",
        chapter: 1,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Antioch Rebuke & Justification by Faith",
        fulfillmentTag: "Walking Straight",
        tone: "gold",
        bookCode: "GAL",
        chapter: 2,
        startVerse: 11,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Honor-Shame Factional Dining",
      cultureView:
        "In both Greco-Roman collegia and strict Second Temple boundary-keeping, table seating policed social rank and purity lines—withdrawing from a meal publicly shamed outsiders.",
      scriptureLabel: "Gospel Orthopraxy at One Table",
      scriptureSubversion:
        "Paul argues that meal segregation isn't a harmless cultural preference; refusing to eat with Gentile believers denies justification by faith in Christ alone and must be opposed to an apostle's face.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Paul say Peter's behavior at Antioch violated 'the truth of the gospel' (Gal 2:14) even though Peter never preached a false sermon there?",
      options: [
        "Separating from Gentile believers at meals implicitly pressured them to adopt Jewish boundary works to belong to God's justified family.",
        "Peter openly denied the bodily resurrection of Jesus when visitors arrived from Jerusalem.",
        "Paul wanted leadership control over Antioch and used dining customs as a political pretext.",
        "Peter violated Roman banquet laws prohibiting mixed ethnic gatherings inside private homes.",
      ],
      correctIndex: 0,
      explanation:
        "Because shared table fellowship declared who belonged to Christ's family, Peter's retreat (2:12–13) functionally taught 'faith plus law-works,' prompting Paul's triple affirmation of justification by faith (2:16).",
      kind: "hermeneutics",
      connectionRef: "Gal 2:16",
    },
  },

  // 3. Order 193 — correctIndex: 3
  "adv-galatians-3-law": {
    canonicalThread: {
      arcTitle: "Promise, Guardian Law & Full Heirship",
      nodes: [
        {
          ref: "Gen 15:6",
          stage: "Promise",
          summary: "Abraham is counted righteous by faith long before Sinai's covenant code.",
        },
        {
          ref: "Exo 24:7–8",
          stage: "Custody",
          summary: "Sinai gives Israel a mediator-delivered covenant to guard them as a distinct people.",
        },
        {
          ref: "Gal 3:24–28",
          stage: "Current",
          summary: "The Law served as temporary paidagōgos until faith arrived, clothing all believers as heirs.",
          isCurrent: true,
        },
        {
          ref: "Rom 10:4",
          stage: "Telos",
          summary: "Christ is the goal (telos) of the Law so righteousness reaches everyone who believes.",
        },
      ],
    },
    movements: [
      {
        label: "Purpose of the Law: Guardian Until Faith",
        fulfillmentTag: "Paidagōgos",
        tone: "navy",
        bookCode: "GAL",
        chapter: 3,
        startVerse: 19,
        endVerse: 25,
      },
      {
        label: "Clothed in Christ: Equal Heirs of Promise",
        fulfillmentTag: "One in Christ",
        tone: "emerald",
        bookCode: "GAL",
        chapter: 3,
        startVerse: 26,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tripartite Ancient Social Hierarchy",
      cultureView:
        "A common Greco-Roman thanksgiving thanked the gods for being born free rather than enslaved, Greek rather than barbarian, and male rather than female—reflecting rigid household status lines.",
      scriptureLabel: "Baptized Into Equal Heirship",
      scriptureSubversion:
        "Paul does not erase embodied differences, yet he dismantles every spiritual rank system inside Christ: Jew and Greek, slave and free, male and female stand equally as Abraham's full heirs.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some readers claim Galatians 3:21–24 teaches that God's Law was a cruel mistake opposed to His promises. Which phrase in this passage directly refutes that reading?",
      options: [
        "Paul says the Law was administered only by human scribes without divine authority.",
        "Paul teaches that the Law could impart eternal life to anyone who kept half of it.",
        "Paul insists that Gentiles were actually under the Mosaic paidagōgos from birth.",
        "Paul answers 'Certainly not!' (v. 21) and explains the Law served as a protective guardian pointing straight to Christ (v. 24), never an enemy of the promise.",
      ],
      correctIndex: 3,
      explanation:
        "The Law isn't evil or anti-promise; it lacked power to give life (3:21) precisely because its divinely assigned role was exposing sin and escorting God's children to the coming Seed, Jesus (3:19, 24).",
      kind: "hermeneutics",
      connectionRef: "Gal 3:21",
    },
  },

  // 4. Order 194 — correctIndex: 1
  "adv-gal-4-adoption": {
    canonicalThread: {
      arcTitle: "From Minority Ward to Adopted Heir",
      nodes: [
        {
          ref: "Exo 4:22",
          stage: "Foreshadow",
          summary: "God first calls Israel His 'firstborn son' whom He redeems out of Egyptian slavery.",
        },
        {
          ref: "Mrk 14:36",
          stage: "Son's Voice",
          summary: "In Gethsemane, Jesus Himself addresses the Father with the intimate Aramaic 'Abba.'",
        },
        {
          ref: "Gal 4:4–7",
          stage: "Current",
          summary: "At the fullness of time the Father sends Son and Spirit so believers cry 'Abba, Father!' as heirs.",
          isCurrent: true,
        },
        {
          ref: "Rom 8:15–17",
          stage: "Parallel",
          summary: "The Spirit of adoption bears witness with ours that we are co-heirs with Christ.",
        },
      ],
    },
    movements: [
      {
        label: "The Minor Heir Under Guardians",
        fulfillmentTag: "Before Coming of Age",
        tone: "terracotta",
        bookCode: "GAL",
        chapter: 4,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Fullness of Time: Redeemed & Adopted",
        fulfillmentTag: "Abba, Father!",
        tone: "gold",
        bookCode: "GAL",
        chapter: 4,
        startVerse: 4,
        endVerse: 7,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Tutelage & Patria Potestas",
      cultureView:
        "Under Roman household law, a minor heir had no legal autonomy from tutors and slaves until the father's appointed day; adoption (huiothesia) was primarily a legal strategy to pass estates to an heir.",
      scriptureLabel: "Trinitarian Adoption Into Family Intimacy",
      scriptureSubversion:
        "God does not merely sign over legal property—He sends His own Son to redeem slaves and pours His Son's Spirit into their hearts so former outsiders speak Jesus' own family word, 'Abba!'",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Paul emphasize by saying the Son was 'born of a woman, born under the law' (Gal 4:4) right before describing redemption in v. 5?",
      options: [
        "Jesus lived outside all first-century Jewish customs to model Greek philosophical detachment.",
        "True redemption required real incarnation inside humanity and faithful submission under the Law to buy back those trapped beneath its sentence.",
        "Only Jewish readers can be adopted as heirs, while Gentiles remain spiritual trustees.",
        "Paul uses 'born of a woman' merely as poetry meaning Jesus appeared as a heavenly spirit.",
      ],
      correctIndex: 1,
      explanation:
        "Both phrases establish genuine solidarity: truly human ('born of a woman') and truly inside Israel's covenant story ('born under the law'), so Jesus could redeem captives and share His sonship with us.",
      kind: "hermeneutics",
      connectionRef: "Gal 4:4–5",
    },
  },

  // 5. Order 195 — correctIndex: 2
  "adv-w6-gal-5-6-freedom": {
    canonicalThread: {
      arcTitle: "Spirit Harvest & New Creation",
      nodes: [
        {
          ref: "Ezk 36:26–27",
          stage: "Promise",
          summary: "God promises a new heart and His own Spirit to move people to walk in His ways.",
        },
        {
          ref: "Jer 31:33",
          stage: "Interior Law",
          summary: "New Covenant obedience is written inward by God rather than merely policed outward.",
        },
        {
          ref: "Gal 5:22–25",
          stage: "Current",
          summary: "Spirit-led life grows a single unified harvest of Christlikeness and boasts only in the cross.",
          isCurrent: true,
        },
        {
          ref: "2Co 5:17",
          stage: "New Creation",
          summary: "In Christ the old order has passed away; new creation has already dawned.",
        },
      ],
    },
    movements: [
      {
        label: "Flesh vs. Spirit: Two Rival Desires",
        fulfillmentTag: "Works of Flesh",
        tone: "terracotta",
        bookCode: "GAL",
        chapter: 5,
        startVerse: 16,
        endVerse: 21,
      },
      {
        label: "Singular Fruit & Walking in Step",
        fulfillmentTag: "Ezekiel 36 Fulfilled",
        tone: "emerald",
        bookCode: "GAL",
        chapter: 5,
        startVerse: 22,
        endVerse: 26,
      },
      {
        label: "Boasting Only in the Cross: New Creation",
        fulfillmentTag: "Rule of Peace",
        tone: "gold",
        bookCode: "GAL",
        chapter: 6,
        startVerse: 14,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Scorn for Crucifixion",
      cultureView:
        "Cicero insisted even the word 'cross' should stay far from Roman citizens' ears and thoughts; people boasted in lineage, civic honors, rhetorical prestige, and bodily marks of identity.",
      scriptureLabel: "Boasting Solely in the Crucified Lord",
      scriptureSubversion:
        "Paul turns Rome's emblem of absolute shame into his sole trophy—declaring external tribal badges meaningless beside the new creation birthed by Christ's cross and Spirit.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A study group treats the 'fruit of the Spirit' (Gal 5:22–23) like personality traits—saying 'My gift is joy, so patience just isn't my lane.' What clue in the text exposes that error?",
      options: [
        "Paul ranks gentleness and self-control below love as optional traits for elders only.",
        "The passage actually calls these traits 'works of the law' rather than gifts of the Spirit.",
        "'Fruit' (karpos) is singular, showing all nine qualities grow together as one organic harvest of Christ's character in everyone who walks in step with the Spirit.",
        "Paul says the Spirit only produces these traits after believers eliminate every feeling of conflict.",
      ],
      correctIndex: 2,
      explanation:
        "Unlike the plural 'acts of the flesh' (5:19), 'fruit' is singular (5:22): one Spirit grows the complete, integrated character of Jesus across all nine traits—never a pick-and-choose buffet.",
      kind: "hermeneutics",
      connectionRef: "Gal 5:22–23",
    },
  },

  // 6. Order 196 — correctIndex: 0
  "adv-w6-1th-1-4-hope": {
    canonicalThread: {
      arcTitle: "Royal Welcome & Resurrection Hope",
      nodes: [
        {
          ref: "Isa 25:8",
          stage: "Promise",
          summary: "The Lord promises to swallow up death forever and wipe tears from every face.",
        },
        {
          ref: "Mat 25:6",
          stage: "Parable Echo",
          summary: "The same Greek apantēsis pictures going out to meet the Bridegroom and welcome Him in.",
        },
        {
          ref: "1Th 4:13–18",
          stage: "Current",
          summary: "The dead in Christ rise first so every believer escorts the returning King together forever.",
          isCurrent: true,
        },
        {
          ref: "1Co 15:52–54",
          stage: "Victory",
          summary: "At the final trumpet the perishable puts on immortality and death is swallowed in victory.",
        },
      ],
    },
    movements: [
      {
        label: "Faith, Love & Hope Amid Suffering",
        fulfillmentTag: "Gospel Megaphone",
        tone: "emerald",
        bookCode: "1TH",
        chapter: 1,
        startVerse: 2,
        endVerse: 6,
      },
      {
        label: "Turned From Idols to Await the Son",
        fulfillmentTag: "Living Hope",
        tone: "navy",
        bookCode: "1TH",
        chapter: 1,
        startVerse: 7,
        endVerse: 10,
      },
      {
        label: "Grieving With Hope at the King's Return",
        fulfillmentTag: "Apantēsis Escort",
        tone: "gold",
        bookCode: "1TH",
        chapter: 4,
        startVerse: 13,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Pagan Funerary Hopelessness",
      cultureView:
        "Roman epitaphs frequently captured bleak finality ('I was not, I was, I am not, I care not'), while civic crowds marched outside city gates to escort visiting emperors back inside in triumph.",
      scriptureLabel: "Tears Anchored to Reunion",
      scriptureSubversion:
        "Paul refuses Stoic emotional numbness—believers do grieve—yet he hijacks the imperial escort image (apantēsis) so death becomes temporary sleep before meeting King Jesus together.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What was the specific pastoral purpose for which Paul revealed the imagery of believers being 'caught up... to meet the Lord' in 1 Thessalonians 4:13–18?",
      options: [
        "To comfort grieving Christians who feared loved ones who had already died would miss Christ's return—ending with 'encourage one another with these words.'",
        "To rebuke Christians for crying at funerals and command total emotional detachment from loss.",
        "To provide a mathematical calendar allowing Thessalonica to predict the exact year of the Second Coming.",
        "To teach that believers leave physical bodies permanently behind in heaven without resurrection.",
      ],
      correctIndex: 0,
      explanation:
        "Every verse answers v. 13's worry about 'those who sleep in death.' Paul explicitly promises the dead rise first (4:16) and frames the whole paragraph for comfort (4:18), not speculation.",
      kind: "hermeneutics",
      connectionRef: "1Th 4:13",
    },
  },

  // 7. Order 197 — correctIndex: 1
  "adv-1th-5-light": {
    canonicalThread: {
      arcTitle: "Day of the Lord & Divine Armor",
      nodes: [
        {
          ref: "Isa 59:17",
          stage: "OT Armor",
          summary: "Yahweh Himself puts on righteousness as a breastplate and salvation as a helmet.",
        },
        {
          ref: "Joel 2:1–2",
          stage: "Warning",
          summary: "The Day of the Lord arrives with sudden urgency, calling God's people to wakeful readiness.",
        },
        {
          ref: "1Th 5:1–11",
          stage: "Current",
          summary: "Children of light reject false imperial slogans and wear faith, love, and hope as armor.",
          isCurrent: true,
        },
        {
          ref: "Eph 6:14–17",
          stage: "Expansion",
          summary: "Paul later expands this same Isaiah 59 armor imagery into the full armor of God.",
        },
      ],
    },
    movements: [
      {
        label: "Day of the Lord vs. 'Peace and Security'",
        fulfillmentTag: "Exposing Pax Romana",
        tone: "terracotta",
        bookCode: "1TH",
        chapter: 5,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Sober Armor & Appointed to Salvation",
        fulfillmentTag: "Faith · Love · Hope",
        tone: "gold",
        bookCode: "1TH",
        chapter: 5,
        startVerse: 6,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Pax et Securitas",
      cultureView:
        "Roman coinage and civic inscriptions hailed Caesar's legions as the guarantor of 'Peace and Security' (Pax et Securitas), promising permanent stability through military dominance.",
      scriptureLabel: "Children of the Day",
      scriptureSubversion:
        "Paul turns Caesar's slogan into an omen of sudden reckoning—calling believers to sober vigilance not in panic, but clothed in faith, love, and assured salvation through Jesus.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone teaches that 1 Thessalonians 5:2 ('like a thief in the night') proves Christians should live in constant dread of being ambushed by God's wrath. How do vv. 4–9 overturn that claim?",
      options: [
        "Paul says believers can negotiate their exact rescue date if they fast every night.",
        "Paul explicitly separates believers from darkness (v. 4–5) and declares 'God has not appointed us to suffer wrath, but to obtain salvation through our Lord Jesus Christ' (v. 9).",
        "Paul argues that no sudden judgment will ever come upon anyone in the Roman Empire.",
        "Paul explains that 'thief' refers only to human criminals burglarizing houses in Thessalonica.",
      ],
      correctIndex: 1,
      explanation:
        "The Day only surprises those dwelling in darkness; for 'sons of the light' (5:5), assurance of salvation (5:9) produces calm, sober watchfulness and mutual encouragement (5:11).",
      kind: "hermeneutics",
      connectionRef: "1Th 5:9",
    },
  },

  // 8. Order 198 — correctIndex: 3
  "adv-w6-2th-1-3-work": {
    canonicalThread: {
      arcTitle: "Just Vindication & Faithful Daily Labor",
      nodes: [
        {
          ref: "Gen 2:15",
          stage: "Vocation",
          summary: "Work enters the story before the fall—human dignity includes tending creation faithfully.",
        },
        {
          ref: "Isa 66:15",
          stage: "Justice",
          summary: "The Lord appears in fire to vindicate His persecuted servants and answer oppressors.",
        },
        {
          ref: "2Th 1:6–10",
          stage: "Current",
          summary: "God's coming justice frees sufferers from revenge and sends idlers back to steady work.",
          isCurrent: true,
        },
        {
          ref: "1Co 15:58",
          stage: "Payoff",
          summary: "Resurrection hope makes present labor meaningful, never wasted in the Lord.",
        },
      ],
    },
    movements: [
      {
        label: "Suffering Perseverance & Coming Justice",
        fulfillmentTag: "Relief for the Oppressed",
        tone: "navy",
        bookCode: "2TH",
        chapter: 1,
        startVerse: 3,
        endVerse: 12,
      },
      {
        label: "Paul's Workshop Example vs. Idleness",
        fulfillmentTag: "Quiet Daily Work",
        tone: "emerald",
        bookCode: "2TH",
        chapter: 3,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Never Weary; Admonish as a Brother",
        fulfillmentTag: "Restorative Discipline",
        tone: "gold",
        bookCode: "2TH",
        chapter: 3,
        startVerse: 13,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Greco-Roman Patronage Dependency",
      cultureView:
        "Roman elites scorned manual labor as beneath gentlemen, while dependent clients waited at wealthy patrons' morning doors (salutatio) trading flattery and gossip for daily handouts.",
      scriptureLabel: "Dignified Labor & Mutual Care",
      scriptureSubversion:
        "Paul worked night and day at leatherworking to model self-respecting toil, refusing to turn Christian generosity into a patronage racket while protecting sincere helpers from burnout.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes 'If anyone is unwilling to work, he shall not eat' (2 Thess 3:10) to oppose helping disabled, elderly, or unemployed people who genuinely cannot find work. What nuance in the Greek and context corrects that?",
      options: [
        "Paul says churches should stop offering financial charity to anyone outside the apostles' circle.",
        "Paul is quoting a Roman imperial tax statute meant only for enslaved farmhands.",
        "Verse 10 only applied during the single famine year when Timothy visited Corinth.",
        "The verb targets those 'UNWILLING' (ataktos / undisciplined busybodies refusing available work, v. 11) while v. 13 commands the church not to grow weary in doing good.",
      ],
      correctIndex: 3,
      explanation:
        "Notice the crucial word 'unwilling' (not 'unable') and the surrounding critique of 'undisciplined... busybodies' (3:11). Paul guards community generosity against freeloading, never against genuine vulnerability.",
      kind: "hermeneutics",
      connectionRef: "2Th 3:11",
    },
  },

  // 9. Order 199 — correctIndex: 2
  "adv-2th-2-man-lawlessness": {
    canonicalThread: {
      arcTitle: "Hubris Overthrown by Messiah's Breath",
      nodes: [
        {
          ref: "Isa 11:4",
          stage: "Prophecy",
          summary: "The Davidic Shoot strikes the wicked effortlessly with the breath of His lips.",
        },
        {
          ref: "Dan 11:36",
          stage: "Pattern",
          summary: "Daniel depicts an arrogant tyrant exalting himself above every god until the appointed end.",
        },
        {
          ref: "2Th 2:1–8",
          stage: "Current",
          summary: "Paul calms forged-letter panic, showing Christ defeats lawlessness with His mere breath.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:15",
          stage: "Finale",
          summary: "The returning Rider conquers every rebellious power by the sharp sword from His mouth.",
        },
      ],
    },
    movements: [
      {
        label: "Forged Alarm & the Lawless One",
        fulfillmentTag: "Daniel 11 Echo",
        tone: "terracotta",
        bookCode: "2TH",
        chapter: 2,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "Overthrown by Breath; Delusion & Truth",
        fulfillmentTag: "Isaiah 11:4 Fulfilled",
        tone: "navy",
        bookCode: "2TH",
        chapter: 2,
        startVerse: 8,
        endVerse: 12,
      },
      {
        label: "Stand Firm in Eternal Comfort & Hope",
        fulfillmentTag: "Pastoral Anchor",
        tone: "gold",
        bookCode: "2TH",
        chapter: 2,
        startVerse: 13,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Pseudepigraphal Rumors & Imperial Cult",
      cultureView:
        "Ancient Mediterranean cities swarmed with apocalyptic rumors, omens, counterfeit letters, and rulers claiming divine titles inside temples—breeding anxious superstition.",
      scriptureLabel: "Anchored Calm in Apostolic Truth",
      scriptureSubversion:
        "Rather than fanning sensational paranoia, Paul tests claims against remembered teaching, assures believers Christ wins effortlessly, and prays for 'eternal comfort and good hope.'",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What was the main emotional danger Paul wrote 2 Thessalonians 2:1–17 to prevent among believers?",
      options: [
        "Believers were ignoring Old Testament prophecy completely and refusing to mention Christ's return.",
        "Believers were overly confident that no rebellion or deception could ever occur in history.",
        "Rumors and an apparently forged letter (v. 2) had panicked them into believing the Day of the Lord had already arrived—so Paul anchors them in calm endurance (vv. 15–17).",
        "Believers needed exact identification of a future empire so they could organize military resistance.",
      ],
      correctIndex: 2,
      explanation:
        "Far from feeding frantic date-setting, Paul explicitly asks them 'not to be easily disconcerted or alarmed' (2:2) and closes by anchoring their hearts in gratitude, sound teaching, and good hope (2:13–17).",
      kind: "hermeneutics",
      connectionRef: "2Th 2:2",
    },
  },

  // 10. Order 200 — correctIndex: 0
  "adv-1cor-1-cross": {
    canonicalThread: {
      arcTitle: "God's Upside-Down Wisdom",
      nodes: [
        {
          ref: "Isa 29:14",
          stage: "Prophecy",
          summary: "God promises to shatter the proud wisdom of the wise through astonishing deliverance.",
        },
        {
          ref: "Jer 9:23–24",
          stage: "True Boast",
          summary: "Let neither wise, strong, nor rich boast—boast only in knowing the LORD.",
        },
        {
          ref: "1Co 1:18–25",
          stage: "Current",
          summary: "Christ crucified overturns both sign-seeking prestige and Greco-Roman rhetorical pride.",
          isCurrent: true,
        },
        {
          ref: "2Co 12:9",
          stage: "Pattern",
          summary: "Divine power keeps revealing its sharpest beauty precisely inside human weakness.",
        },
      ],
    },
    movements: [
      {
        label: "The Cross Shames Worldly Wisdom",
        fulfillmentTag: "Isaiah 29 Echo",
        tone: "terracotta",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 18,
        endVerse: 21,
      },
      {
        label: "Christ: God's Power & True Wisdom",
        fulfillmentTag: "Scandal & Folly",
        tone: "navy",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 22,
        endVerse: 25,
      },
      {
        label: "Called From the Lowly: Boast in the Lord",
        fulfillmentTag: "Jeremiah 9:24",
        tone: "gold",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 26,
        endVerse: 31,
      },
    ],
    cultureContrast: {
      cultureLabel: "Corinthian Sophistry & Status Ladders",
      cultureView:
        "Roman Corinth celebrated flashy itinerant rhetoricians, noble birth, civic patronage, and philosophical pedigree—while polite citizens mocked crucifixion as obscene torture for slaves.",
      scriptureLabel: "Wisdom in a Crucified King",
      scriptureSubversion:
        "Paul refuses to sanitize the cross into polished lecture-hall theory; God deliberately chooses despised messengers and a crucified Savior so zero human boast survives before His throne.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader cites 1 Corinthians 1:19–25 to argue Christians should reject learning, history, science, or careful Bible study as 'worldly wisdom.' How does Paul's actual argument refute anti-intellectualism?",
      options: [
        "Paul critiques proud, self-sufficient human status systems that reject the cross—not disciplined thinking—and uses tightly reasoned Scripture citations (vv. 19, 31) to proclaim Christ as God's true wisdom.",
        "Paul tells believers that God intentionally forbids reading books after baptism.",
        "Paul says 'philosopher' exclusively refers to Corinthian tentmakers who opposed taxation.",
        "Paul argues that non-Christian thinkers are incapable of understanding basic math or logic.",
      ],
      correctIndex: 0,
      explanation:
        "In context, 'wisdom of the world' means arrogant self-salvation and Corinthian rhetoric that replaces the cross (1:17, 29). Paul himself writes with sharp logic and calls Christ 'the wisdom of God' (1:24, 30).",
      kind: "hermeneutics",
      connectionRef: "1Co 1:30",
    },
  },

  // 11. Order 201 — correctIndex: 1
  "adv-1co-3-6-temple": {
    canonicalThread: {
      arcTitle: "Relocation of God's Dwelling Place",
      nodes: [
        {
          ref: "Exo 40:34–35",
          stage: "Tabernacle",
          summary: "Yahweh's glory cloud fills the wilderness tent at the center of Israel's camp.",
        },
        {
          ref: "1Ki 8:10–11",
          stage: "Stone Temple",
          summary: "The cloud fills Solomon's Holy of Holies—where God meets His covenant people.",
        },
        {
          ref: "1Co 3:16–17",
          stage: "Current",
          summary: "God's Spirit now indwells both the gathered church together (3:16) and believers' bodies (6:19).",
          isCurrent: true,
        },
        {
          ref: "Rev 21:3",
          stage: "Consummation",
          summary: "God's dwelling place rests forever with humanity in the renewed cosmos.",
        },
      ],
    },
    movements: [
      {
        label: "You (Plural) Are God's Holy Sanctuary",
        fulfillmentTag: "Community Naos",
        tone: "gold",
        bookCode: "1CO",
        chapter: 3,
        startVerse: 16,
        endVerse: 17,
      },
      {
        label: "Your Body: Bought at a Price",
        fulfillmentTag: "Embodied Holiness",
        tone: "emerald",
        bookCode: "1CO",
        chapter: 6,
        startVerse: 15,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Dualistic Liberty & Temple Status",
      cultureView:
        "Corinthian elites assumed the physical body was a disposable shell ('food for the stomach') so sexual license didn't stain the soul, while treating sacred presence as confined to stone shrines.",
      scriptureLabel: "Sanctified Community & Redeemed Bodies",
      scriptureSubversion:
        "Paul relocates the Holy of Holies (naos) straight into the gathered church and each ransomed body—so splitting the church and degrading one's body both vandalize God's living temple.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What crucial shift in Greek grammar separates 'you are God's temple' in 1 Corinthians 3:16 from 'your body is a temple' in 1 Corinthians 6:19?",
      options: [
        "3:16 refers only to the Temple in Jerusalem while 6:19 refers to pagan shrines in Corinth.",
        "3:16 uses PLURAL 'you' for the entire gathered church as one living sanctuary (guarding unity), while 6:19 applies temple holiness individually to each believer's physical body.",
        "3:16 speaks only of angels while 6:19 speaks exclusively to ordained church leaders.",
        "Both verses are purely metaphorical commands about physical architecture and church buildings.",
      ],
      correctIndex: 1,
      explanation:
        "Modern English hides the plural in 3:16 ('y'all together are God's temple'). Reading 3:16 alongside 3:3–15 shows factional church-splitting destroys God's corporate dwelling, while 6:19 protects bodily honor.",
      kind: "hermeneutics",
      connectionRef: "1Co 6:19–20",
    },
  },

  // 12. Order 202 — correctIndex: 3
  "adv-1co-8-10-freedom": {
    canonicalThread: {
      arcTitle: "Freedom Shaped by Cruciform Love",
      nodes: [
        {
          ref: "Deu 6:4",
          stage: "Shema",
          summary: "Israel confesses one LORD alone—the foundation for dismissing rival pagan idols.",
        },
        {
          ref: "Psa 24:1",
          stage: "Creation",
          summary: "The earth and everything in it belong to the LORD, stripping idols of ownership.",
        },
        {
          ref: "1Co 8:1–13",
          stage: "Current",
          summary: "Paul redefines the Shema around Father and Lord Jesus—and limits rights for a fragile brother's sake.",
          isCurrent: true,
        },
        {
          ref: "Rom 14:19–20",
          stage: "Parallel",
          summary: "Love refuses to tear down God's work in a brother or sister over food.",
        },
      ],
    },
    movements: [
      {
        label: "Knowledge Puffs Up; Expanded Shema",
        fulfillmentTag: "Deut 6:4 Around Jesus",
        tone: "navy",
        bookCode: "1CO",
        chapter: 8,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Guarding the Weak Conscience",
        fulfillmentTag: "Costly Restraint",
        tone: "emerald",
        bookCode: "1CO",
        chapter: 8,
        startVerse: 7,
        endVerse: 13,
      },
      {
        label: "Market Meat & Believing Freedom",
        fulfillmentTag: "Psalm 24:1",
        tone: "gold",
        bookCode: "1CO",
        chapter: 10,
        startVerse: 23,
        endVerse: 27,
      },
      {
        label: "All Meals for God's Glory",
        fulfillmentTag: "Seeking Others' Good",
        tone: "terracotta",
        bookCode: "1CO",
        chapter: 10,
        startVerse: 28,
        endVerse: 33,
      },
    ],
    cultureContrast: {
      cultureLabel: "Civic Temple Dining & Elite Rights",
      cultureView:
        "In Corinth, trade guild banquets and business networking happened inside temple dining rooms serving sacrificial meat; educated elites flaunted their superior knowledge and personal privileges.",
      scriptureLabel: "Rights Laid Down for Love",
      scriptureSubversion:
        "True theological mastery never weaponizes freedom to impress insiders; it mirrors Christ by stepping back from a lawful liberty whenever exercising it would bruise someone for whom He died.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes 'Everything is permissible' (1 Cor 10:23) as Paul's own blank-check endorsement of doing whatever feels right. How does the punctuation and flow of 10:23–24 disprove that?",
      options: [
        "Paul wrote the slogan specifically to abolish the Ten Commandments for Corinthian Gentiles.",
        "Paul limits the slogan only to private prayers and forbids eating any meat bought in markets.",
        "Paul proves that a believer's personal preference always overrides a neighbor's conscience.",
        "Paul is quoting—and immediately correcting—a Corinthian slogan with 'but not everything is beneficial... edifying,' then flipping focus to 'the good of others' (v. 24).",
      ],
      correctIndex: 3,
      explanation:
        "That's why modern translations put 'Everything is permissible' in quotation marks. Paul dismantles autonomous sloganeering by subordinating liberty to love, edification, and God's glory (10:31).",
      kind: "hermeneutics",
      connectionRef: "1Co 10:23–24",
    },
  },

  // 13. Order 203 — correctIndex: 2
  "adv-1co-11-lords-supper": {
    canonicalThread: {
      arcTitle: "Covenant Meal & One Reconciled Body",
      nodes: [
        {
          ref: "Exo 24:8–11",
          stage: "Covenant Meal",
          summary: "Elders of Israel eat and drink in God's presence after blood seals the Sinai covenant.",
        },
        {
          ref: "Luk 22:19–20",
          stage: "Institution",
          summary: "Jesus inaugurates the New Covenant in His blood around the Passover table.",
        },
        {
          ref: "1Co 11:23–29",
          stage: "Current",
          summary: "Our earliest written Supper witness confronts rich-versus-poor cliques fracturing Christ's body.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:9",
          stage: "Banquet",
          summary: "Every earthly Communion anticipates the unsegregated marriage supper of the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Divided House-Church Dining Exposed",
        fulfillmentTag: "Shaming the Poor",
        tone: "terracotta",
        bookCode: "1CO",
        chapter: 11,
        startVerse: 17,
        endVerse: 22,
      },
      {
        label: "Earliest Written Last Supper Tradition",
        fulfillmentTag: "New Covenant Cup",
        tone: "gold",
        bookCode: "1CO",
        chapter: 11,
        startVerse: 23,
        endVerse: 26,
      },
      {
        label: "Examining Self & Discerning the Body",
        fulfillmentTag: "Wait for One Another",
        tone: "navy",
        bookCode: "1CO",
        chapter: 11,
        startVerse: 27,
        endVerse: 34,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Villa Triclinium vs. Atrium",
      cultureView:
        "Wealthy hosts seated social equals inside the intimate triclinium with choice wine and meats, while poorer clients and laborers overflowed into the outer atrium receiving meager scraps.",
      scriptureLabel: "Equality at the Crucified Host's Table",
      scriptureSubversion:
        "Paul refuses to let class segregation masquerade as Communion; eating early while workers go hungry turns a proclamation of Jesus' self-giving death into a humiliating contradiction.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many readers think 'examining himself' and 'recognizing the body' (1 Cor 11:28–29) only means quietly reviewing private mistakes in your own head before taking bread. What crucial communal sin was Paul actually confronting?",
      options: [
        "Believers forgetting to use unleavened bread during afternoon synagogue services.",
        "Believers praying too quietly to be heard across the courtyard during worship.",
        "Wealthy members feasting ahead and humiliating poorer brothers and sisters—failing to honor the gathered community as Christ's living body.",
        "Church elders neglecting to charge banquet admission fees to cover villa rent.",
      ],
      correctIndex: 2,
      explanation:
        "Read 11:21–22 and 11:33 as bookends around v. 29: 'unworthy manner' specifically indicts class-based contempt that starves the poor. Discerning Christ's body includes honoring the brothers and sisters seated beside you.",
      kind: "hermeneutics",
      connectionRef: "1Co 11:33",
    },
  },

  // 14. Order 204 — correctIndex: 1
  "adv-w6-1co-12-14-body": {
    canonicalThread: {
      arcTitle: "Diverse Body, Intelligible Building-Up",
      nodes: [
        {
          ref: "Num 11:29",
          stage: "Longing",
          summary: "Moses longs for all the LORD's people to receive His Spirit and prophesy.",
        },
        {
          ref: "Acts 2:4–11",
          stage: "Outpouring",
          summary: "At Pentecost the Spirit speaks clearly across languages so every nation understands.",
        },
        {
          ref: "1Co 12:12–27",
          stage: "Current",
          summary: "Every member is indispensable, and every gift serves intelligible edification through love.",
          isCurrent: true,
        },
        {
          ref: "Eph 4:15–16",
          stage: "Maturity",
          summary: "Each ligament works in love so the entire body builds itself up into Christ.",
        },
      ],
    },
    movements: [
      {
        label: "One Body, Zero Inferiority",
        fulfillmentTag: "Baptized in One Spirit",
        tone: "emerald",
        bookCode: "1CO",
        chapter: 12,
        startVerse: 12,
        endVerse: 20,
      },
      {
        label: "Greater Honor for Seemingly Weak Parts",
        fulfillmentTag: "Mutual Concern",
        tone: "gold",
        bookCode: "1CO",
        chapter: 12,
        startVerse: 21,
        endVerse: 27,
      },
      {
        label: "Pursue Love: Edifying Prophecy Over Display",
        fulfillmentTag: "Oikodomē Rule",
        tone: "navy",
        bookCode: "1CO",
        chapter: 14,
        startVerse: 1,
        endVerse: 11,
      },
      {
        label: "Mind, Spirit & Five Coherent Words",
        fulfillmentTag: "Clarity Serves Guests",
        tone: "terracotta",
        bookCode: "1CO",
        chapter: 14,
        startVerse: 12,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Elitist Body Fables & Ecstatic Prestige",
      cultureView:
        "Roman political fables (like Menenius Agrippa's) used the 'body' metaphor to tell lower classes to stay quiet and obey the stomach/senate; pagan cults prized ecstatic, incomprehensible speech as elite power.",
      scriptureLabel: "Inverted Honor & Intelligible Care",
      scriptureSubversion:
        "Paul flips Rome's body metaphor—giving greatest honor to unseen, seemingly weaker members—and measures every spiritual gift strictly by whether it clearly builds up neighbors in love.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Paul place his famous love chapter (1 Cor 13) directly between chapter 12 (the body) and chapter 14 (prophecy and tongues)?",
      options: [
        "A copyist accidentally inserted a wedding poem into the middle of Paul's manuscript.",
        "Love isn't a standalone sentiment—it is the operating rule proving spiritual gifts exist strictly to build up the whole church (14:1, 12, 19), never to spotlight individuals.",
        "Paul wanted Corinthians to abandon every spiritual gift once they memorized chapter 13.",
        "Paul was changing subjects from church gatherings to household marriage customs.",
      ],
      correctIndex: 1,
      explanation:
        "The command 'Earnestly pursue love' (14:1) binds chs. 12–14 into one seamless argument: diversity without love breeds arrogance, and flashy speech without clarity leaves outsiders unedified (14:16–19).",
      kind: "hermeneutics",
      connectionRef: "1Co 14:12",
    },
  },

  // 15. Order 205 — correctIndex: 0
  "adv-1cor-15-resurrection": {
    canonicalThread: {
      arcTitle: "Firstfruits of New Creation",
      nodes: [
        {
          ref: "Gen 1:26–28",
          stage: "Adam",
          summary: "Humanity is formed embodied and good—never created to stay disembodied forever.",
        },
        {
          ref: "Dan 12:2",
          stage: "Promise",
          summary: "Scripture anticipates a bodily awakening from the dust of the earth.",
        },
        {
          ref: "1Co 15:3–22",
          stage: "Current",
          summary: "Within years of Calvary, the apostolic creed anchors all faith in Christ's bodily rising.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:5",
          stage: "Harvest",
          summary: "The risen King fulfills the firstfruits pledge by making all things new.",
        },
      ],
    },
    movements: [
      {
        label: "The Early Eyewitness Gospel Creed",
        fulfillmentTag: "First Importance",
        tone: "gold",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 1,
        endVerse: 11,
      },
      {
        label: "If Christ Is Not Raised: Futile Faith",
        fulfillmentTag: "Historical Falsifiability",
        tone: "terracotta",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 12,
        endVerse: 19,
      },
      {
        label: "Firstfruits & the Two-Adam Story",
        fulfillmentTag: "Guaranteed Harvest",
        tone: "emerald",
        bookCode: "1CO",
        chapter: 15,
        startVerse: 20,
        endVerse: 22,
      },
    ],
    cultureContrast: {
      cultureLabel: "Platonic Escape From the Body",
      cultureView:
        "Greco-Roman philosophy often treated the physical body as a prison ('sōma sēma'—body is a tomb), hoping an immortal soul would shed matter forever at death.",
      scriptureLabel: "Bodily Firstfruits & Historical Witness",
      scriptureSubversion:
        "Paul refuses to spiritualize Easter into a comforting symbol; he appeals to named living eyewitnesses (vv. 5–8) and calls Christ's physical resurrection the opening sheaf of a coming bodily harvest.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Paul stake on the literal historical fact of Christ's bodily resurrection in 1 Corinthians 15:14–19?",
      options: [
        "Everything—if Christ wasn't bodily raised, preaching is empty, apostles are false witnesses, believers remain in their sins, and Christians are to be pitied most.",
        "Almost nothing—he says Jesus' teachings remain equally saving even if His body stayed in the tomb.",
        "Only future ethics—he argues bodily resurrection matters solely as a metaphor for courage.",
        "Only Jewish hope—he teaches Gentiles can be saved without believing in bodily resurrection.",
      ],
      correctIndex: 0,
      explanation:
        "Paul intentionally makes Christianity historically falsifiable. By anchoring the Gospel in 'received... passed on' eyewitness testimony (15:3–8), he refuses any 'spiritualized' resurrection that leaves the tomb occupied.",
      kind: "hermeneutics",
      connectionRef: "1Co 15:17",
    },
  },

  // 16. Order 206 — correctIndex: 3
  "adv-w6-2co-1-12-weakness": {
    canonicalThread: {
      arcTitle: "Cruciform Power in Human Weakness",
      nodes: [
        {
          ref: "2Co 4:7",
          stage: "Clay Jar",
          summary: "God hides surpassing treasure in fragile clay so power unmistakably points to Him.",
        },
        {
          ref: "Jdg 7:2",
          stage: "Pattern",
          summary: "God trims Gideon's army so Israel knows deliverance came by God's hand, not ego.",
        },
        {
          ref: "2Co 12:9–10",
          stage: "Current",
          summary: "Christ's power pitches its tent over Paul's thorn—turning pain into shared comfort.",
          isCurrent: true,
        },
        {
          ref: "1Pe 4:13",
          stage: "Solidarity",
          summary: "Sharing Christ's sufferings prepares believers to rejoice deeply when His glory is revealed.",
        },
      ],
    },
    movements: [
      {
        label: "Comfort Recycled & Despairing of Life",
        fulfillmentTag: "10× Paraklēsis",
        tone: "emerald",
        bookCode: "2CO",
        chapter: 1,
        startVerse: 3,
        endVerse: 11,
      },
      {
        label: "The Thorn & Power Perfected in Weakness",
        fulfillmentTag: "Tabernacling Grace",
        tone: "gold",
        bookCode: "2CO",
        chapter: 12,
        startVerse: 7,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Triumphalist 'Super-Apostle' Branding",
      cultureView:
        "Greco-Roman public speakers boasted of impressive stature, flawless resumes, booming voices, and uninterrupted success—treating suffering, scars, or chronic pain as disqualifying weakness.",
      scriptureLabel: "Strength Tabernacling Inside a Limp",
      scriptureSubversion:
        "Paul flips ancient self-promotion upside down: he boasts in weaknesses and scars so observers recognize that the power sustaining his ministry belongs entirely to the crucified-and-risen Christ.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A preacher insists that if a Christian truly prays in faith three times for healing, God always removes chronic illness immediately. What does 2 Corinthians 12:7–9 reveal?",
      options: [
        "Paul failed to pray sincerely enough because he kept doubting God's revelations.",
        "God only answered Paul's thorn prayer positively after Paul wrote 1 Corinthians.",
        "The thorn was strictly a temporary cold that cleared up before Paul reached Asia.",
        "Even the apostle Paul pleaded three times and received not removal, but sustaining grace ('My grace is sufficient for you') so Christ's power could rest on his weakness.",
      ],
      correctIndex: 3,
      explanation:
        "Note the intentional echo of Gethsemane's threefold prayer: sometimes God's loving 'no' to removal unlocks a deeper 'yes' of sufficient grace, guarding humility and recycling comfort to others (1:4).",
      kind: "hermeneutics",
      connectionRef: "2Co 1:4",
    },
  },

  // 17. Order 207 — correctIndex: 2
  "adv-2cor-3-glory": {
    canonicalThread: {
      arcTitle: "From Fading Veil to Unfading Glory",
      nodes: [
        {
          ref: "Exo 34:29–35",
          stage: "Sinai Veil",
          summary: "Moses' face glows after meeting God and is veiled before the Israelites.",
        },
        {
          ref: "Jer 31:31–34",
          stage: "Promise",
          summary: "God promises a New Covenant written within hearts rather than external stone alone.",
        },
        {
          ref: "2Co 3:16–18",
          stage: "Current",
          summary: "In Christ the veil lifts permanently—transforming beholders from glory to glory.",
          isCurrent: true,
        },
        {
          ref: "1Jn 3:2",
          stage: "Culmination",
          summary: "At Christ's appearing we shall finally be like Him, seeing Him as He truly is.",
        },
      ],
    },
    movements: [
      {
        label: "Fading Stone Glory vs. Enduring Spirit Glory",
        fulfillmentTag: "New Covenant Surpasses",
        tone: "navy",
        bookCode: "2CO",
        chapter: 3,
        startVerse: 7,
        endVerse: 11,
      },
      {
        label: "Lifted Veil & Transformation by Beholding",
        fulfillmentTag: "Exodus 34 Fulfilled",
        tone: "gold",
        bookCode: "2CO",
        chapter: 3,
        startVerse: 12,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "External Display & Performative Honor",
      cultureView:
        "Rival Corinthian leaders paraded letters of recommendation and outward status credentials—measuring spiritual authority by theatrical splendor and elite patronage.",
      scriptureLabel: "Gradual, Unveiled Christlikeness",
      scriptureSubversion:
        "True New Covenant glory doesn't rely on hiding fading shine or staging spectacles; freedom means unveiled honesty before Christ, slowly reflecting His character from one degree of glory to another.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes 'where the Spirit of the Lord is, there is freedom' (2 Cor 3:17) to justify doing anything they personally want without accountability. What freedom does the surrounding paragraph actually describe?",
      options: [
        "Total exemption from moral obedience, church elders, and civic taxes.",
        "Political independence from Rome for first-century Jewish synagogues in Achaia.",
        "Unveiled, Spirit-enabled access to behold Christ and be transformed into His image—freed from condemnation, blindness, and fading old-covenant veils.",
        "A guarantee that Christians will instantly lose every sinful temptation at conversion.",
      ],
      correctIndex: 2,
      explanation:
        "In vv. 13–18 the opposite of freedom is the closed, veiled heart unable to see God's glory in Christ. Spirit-given freedom is liberation to gaze unveiled at Jesus and gradually become like Him.",
      kind: "hermeneutics",
      connectionRef: "2Co 3:18",
    },
  },

  // 18. Order 208 — correctIndex: 3
  "adv-2cor-4-jars": {
    canonicalThread: {
      arcTitle: "Creation Light Inside Fragile Vessels",
      nodes: [
        {
          ref: "Gen 1:3",
          stage: "First Creation",
          summary: "God speaks light straight out of primordial darkness by His sovereign word.",
        },
        {
          ref: "Jdg 7:20",
          stage: "Foreshadow",
          summary: "Broken clay jars unveil flashing torches that scatter an overwhelming enemy camp.",
        },
        {
          ref: "2Co 4:6–17",
          stage: "Current",
          summary: "New-creation light shines inside cheap clay jars, turning suffering into weighty glory.",
          isCurrent: true,
        },
        {
          ref: "Rev 22:5",
          stage: "New Creation",
          summary: "Night disappears forever because the Lord God Himself gives His people eternal light.",
        },
      ],
    },
    movements: [
      {
        label: "Open Proclamation & Genesis 1 Light",
        fulfillmentTag: "New Creation Dawn",
        tone: "gold",
        bookCode: "2CO",
        chapter: 4,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Cracked Clay Jars Carrying Jesus' Life",
        fulfillmentTag: "Power From God",
        tone: "terracotta",
        bookCode: "2CO",
        chapter: 4,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Renewal & Eternal Weight of Glory",
        fulfillmentTag: "Unseen Horizon",
        tone: "emerald",
        bookCode: "2CO",
        chapter: 4,
        startVerse: 13,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Luxury Vessels & Visible Triumph",
      cultureView:
        "Roman elites displayed wealth through pristine marble, polished bronze, and gold goblets—dismissing cheap terracotta (ostrakinos) as disposable kitchenware and outward decline as divine disfavor.",
      scriptureLabel: "Glory Shines Through Disposable Clay",
      scriptureSubversion:
        "God deliberately stores His blinding new-creation treasure inside battered human clay so nobody confuses the fragile messenger with the invincible power of the risen Lord.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: When Paul writes 'our light and momentary affliction is producing for us an eternal weight of glory' (2 Cor 4:17), is he minimizing real human pain as unimportant?",
      options: [
        "Yes—he teaches believers should pretend persecution and grief do not actually hurt.",
        "Yes—he argues only emotional pain counts while physical suffering is illusory.",
        "No—he means Christians suffer less than non-Christians in every ancient city.",
        "No—he literally just listed being hard pressed, perplexed, struck down, and near death (vv. 8–11); pain feels 'light' strictly on the cosmic scale beside resurrection glory (v. 14).",
      ],
      correctIndex: 3,
      explanation:
        "Paul uses a dramatic scale contrast echoing Hebrew kāḇôḏ ('heavy glory'): authentic agony is brutally real in the present, yet feather-light beside the infinite, eternal glory being forged for resurrection.",
      kind: "hermeneutics",
      connectionRef: "Rom 8:18",
    },
  },

  // 19. Order 209 — correctIndex: 0
  "adv-2co-8-9-grace": {
    canonicalThread: {
      arcTitle: "Generosity Grounded in Incarnational Grace",
      nodes: [
        {
          ref: "Exo 16:18",
          stage: "Manna Equity",
          summary: "Israel's wilderness provision ensures the strong have no excess and the weak no lack.",
        },
        {
          ref: "Php 2:6–7",
          stage: "Self-Emptying",
          summary: "Though equal with God, the Son empties Himself and takes a servant's form.",
        },
        {
          ref: "2Co 8:1–15",
          stage: "Current",
          summary: "Grace-birthed giving mirrors the rich King who became poor to enrich His people.",
          isCurrent: true,
        },
        {
          ref: "Acts 20:35",
          stage: "Dominion Word",
          summary: "Jesus' own rhythm echoes through the churches: it is more blessed to give than receive.",
        },
      ],
    },
    movements: [
      {
        label: "Macedonian Joy & Self-Giving First",
        fulfillmentTag: "Charis in Poverty",
        tone: "emerald",
        bookCode: "2CO",
        chapter: 8,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "The Rich King Who Became Poor",
        fulfillmentTag: "Incarnational Gospel",
        tone: "gold",
        bookCode: "2CO",
        chapter: 8,
        startVerse: 6,
        endVerse: 9,
      },
      {
        label: "Willing Means & Manna Equality",
        fulfillmentTag: "Exodus 16:18",
        tone: "navy",
        bookCode: "2CO",
        chapter: 8,
        startVerse: 10,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Benefaction for Public Applause",
      cultureView:
        "Greco-Roman euergetism (civic philanthropy) funded buildings and feasts largely to win marble honor inscriptions, debt obligations, and political leverage over grateful recipients.",
      scriptureLabel: "Grace-Driven Mutual Equality",
      scriptureSubversion:
        "Paul refuses to manipulate guilt or promise patron fame—he grounds giving in Christ's downward incarnation (v. 9) and aims for manna-like mutuality where surplus meets another's genuine lack.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some prosperity preachers read 2 Corinthians 8:9 ('that you through His poverty might become rich') as a promise of guaranteed bank-account wealth for generous donors. What in vv. 2–15 dismantles that reading?",
      options: [
        "Paul praises the Macedonians specifically for giving out of 'deep poverty' (v. 2), quotes manna equality (v. 15), and frames 'rich' as overflowing spiritual grace in Christ—not getting rich quick.",
        "Paul forbids believers from giving any money if they are experiencing financial hardship.",
        "Verse 9 says Jesus became poor exclusively in order to lower Roman tax rates on merchants.",
        "Paul promises Corinth that Titus will return double their silver coins within thirty days.",
      ],
      correctIndex: 0,
      explanation:
        "If v. 9 guaranteed material wealth, the Macedonian church's 'deep poverty' would be a theological contradiction! Instead, Christ's self-impoverishing grace enriches hearts with salvation and fuels reciprocal care (8:13–14).",
      kind: "hermeneutics",
      connectionRef: "2Co 8:13–14",
    },
  },

  // 20. Order 210 — correctIndex: 1
  "adv-rom-1-2-need": {
    canonicalThread: {
      arcTitle: "Universal Need for God's Righteousness",
      nodes: [
        {
          ref: "Gen 3:5",
          stage: "Original Trade",
          summary: "Humanity trades trust in the Creator for self-defining idolatry and fractured shame.",
        },
        {
          ref: "Psa 19:1–2",
          stage: "Witness",
          summary: "Creation broadcasts God's glory clearly to every nation without needing words.",
        },
        {
          ref: "Rom 2:1–4",
          stage: "Current",
          summary: "Paul dismantles both pagan rebellion and moralist hypocrisy so all stand equally needing grace.",
          isCurrent: true,
        },
        {
          ref: "Rom 3:23–24",
          stage: "Solution",
          summary: "Having leveled the courtroom, Paul unveils free justification by grace in Christ Jesus.",
        },
      ],
    },
    movements: [
      {
        label: "Suppressed Truth & the Creator Exchange",
        fulfillmentTag: "Refusing Thanks",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 1,
        startVerse: 18,
        endVerse: 25,
      },
      {
        label: "Handed Over × 3 & Approval of Evil",
        fulfillmentTag: "Passive Wrath",
        tone: "navy",
        bookCode: "ROM",
        chapter: 1,
        startVerse: 26,
        endVerse: 32,
      },
      {
        label: "The Trap Snaps: Judging Moralists",
        fulfillmentTag: "Kindness → Repentance",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 2,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Impartial Justice: Jew & Greek Alike",
        fulfillmentTag: "Zero Favoritism",
        tone: "gold",
        bookCode: "ROM",
        chapter: 2,
        startVerse: 6,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Pagan Pantheon & Moral Superiority",
      cultureView:
        "Roman cities blended open imperial idolatry with elite moralists (Stoics and privileged insiders alike) who condemned street vice while flattering their own virtue and pedigree.",
      scriptureLabel: "No Favoritism Before the Creator",
      scriptureSubversion:
        "Paul exposes idolatry as ingratitude's root, then pivots abruptly in 2:1 to convict the smug spectator—leaving zero moral ladder standing before God's impartial kindness and justice.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Paul transition straight from Romans 1:18–32 into 'You, therefore, have no excuse, you who pass judgment on another' (Rom 2:1)?",
      options: [
        "To apologize for sounding too strict in chapter 1 and retract his diagnosis of idolatry.",
        "To spring a deliberate rhetorical trap—exposing religious and moral insiders who applaud condemning 'those people' while ignoring their own need for repentance and God's kindness (2:4).",
        "To announce that moral standards apply only to Gentiles and never to covenant Israel.",
        "To start a completely unrelated letter that a later editor stitched onto Romans 1.",
      ],
      correctIndex: 1,
      explanation:
        "Romans 1:18–3:20 builds a single watertight courtroom case: whether outwardly rebellious (ch. 1) or outwardly respectable and judgmental (ch. 2), God shows zero favoritism (2:11) and all need the Gospel.",
      kind: "hermeneutics",
      connectionRef: "Rom 2:4",
    },
  },

  // 21. Order 211 — correctIndex: 3
  "adv-romans-3": {
    canonicalThread: {
      arcTitle: "Mercy Seat Fulfilled at Calvary",
      nodes: [
        {
          ref: "Exo 25:17–22",
          stage: "Mercy Seat",
          summary: "The golden kappōreṯ cover over the Ark is where blood meets holiness on Yom Kippur.",
        },
        {
          ref: "Lev 16:15–16",
          stage: "Atonement",
          summary: "Annual blood sprinkling covers Israel's sins—yet must be repeated year after year.",
        },
        {
          ref: "Rom 3:21–26",
          stage: "Current",
          summary: "God publicly presents Jesus as the true hilastērion—both just and justifier.",
          isCurrent: true,
        },
        {
          ref: "1Jn 2:2",
          stage: "Advocacy",
          summary: "Christ Himself remains the living atoning sacrifice for the sins of the whole world.",
        },
      ],
    },
    movements: [
      {
        label: "Apart From Law: Righteousness Revealed",
        fulfillmentTag: "Law & Prophets Witness",
        tone: "navy",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 21,
        endVerse: 23,
      },
      {
        label: "Redemption & the Just-Justifier Cross",
        fulfillmentTag: "Hilastērion Fulfilled",
        tone: "gold",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 24,
        endVerse: 26,
      },
    ],
    cultureContrast: {
      cultureLabel: "Appeasing Capricious Gods & Debt Slavery",
      cultureView:
        "Pagan sacrifice bribed fickle deities to avert petty anger, while Roman slave markets required a ransom price (apolytrōsis) to buy a captive's freedom papers.",
      scriptureLabel: "God Supplies the Ransom Himself",
      scriptureSubversion:
        "Unlike pagan myths where humans buy off an unwilling god, Israel's holy Father *Himself* presents His Son in love—satisfying justice completely so mercy flows freely to everyone who trusts Him.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some caricatures portray the cross in Romans 3:25 as an angry Father forcing an unwilling Son to appease Him. Which phrase in vv. 24–26 directly overturns that caricature?",
      options: [
        "Verse 25 says the crowds of Rome designed the sacrifice without God's knowledge.",
        "Verse 24 says believers buy their own redemption once they stop sinning.",
        "Verse 26 says God temporarily suspended justice forever so sin no longer matters.",
        "'God presented Him' (v. 25) and 'justified freely by His grace' (v. 24)—the cross is God's own loving initiative upholding righteousness while rescuing sinners.",
      ],
      correctIndex: 3,
      explanation:
        "The Father isn't reluctant to forgive—He publicly initiates the atoning sacrifice (hilastērion, echoing the LXX mercy seat) specifically to harmonize holiness and mercy ('just and to justify,' v. 26).",
      kind: "hermeneutics",
      connectionRef: "Rom 3:24–25",
    },
  },

  // 22. Order 212 — correctIndex: 2
  "adv-romans-4": {
    canonicalThread: {
      arcTitle: "Faith Before the Ritual Sign",
      nodes: [
        {
          ref: "Gen 15:6",
          stage: "Justification",
          summary: "Abraham trusts God's promise and is credited righteous while still uncircumcised.",
        },
        {
          ref: "Gen 17:10–11",
          stage: "Seal Later",
          summary: "Years later circumcision arrives as a seal confirming faith already present.",
        },
        {
          ref: "Psa 32:1–2",
          stage: "David's Echo",
          summary: "Israel's greatest king celebrates forgiven sin never counted against the trusting heart.",
        },
        {
          ref: "Rom 4:9–16",
          stage: "Current",
          summary: "Genesis chronology proves Abraham is father of every trusting Jew and Gentile alike.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Gift vs. Wages: Abraham & David",
        fulfillmentTag: "Psalm 32 Echo",
        tone: "gold",
        bookCode: "ROM",
        chapter: 4,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Chronology Bomb: Before Circumcision",
        fulfillmentTag: "14-Year Gap",
        tone: "navy",
        bookCode: "ROM",
        chapter: 4,
        startVerse: 9,
        endVerse: 12,
      },
      {
        label: "Promise Rests on Grace for All Nations",
        fulfillmentTag: "Guaranteed Inheritance",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 4,
        startVerse: 13,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Transaction & Ledger Reciprocity",
      cultureView:
        "Roman social ethics and many Second Temple readings treated honor and reward as earned wages (opheilēma)—counting ancestral badges and ritual compliance as debts owed by God.",
      scriptureLabel: "Justifying the Ungodly by Trust",
      scriptureSubversion:
        "Paul uses accounting language (logizomai, 'credited') to demolish earning: wages pay workers, whereas grace credits righteousness to the ungodly who simply trust the promise-keeping God.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What specific canonical detail does Paul use in Romans 4:9–12 to settle whether righteousness belongs only to the circumcised?",
      options: [
        "He claims Moses later revoked circumcision during the wilderness wandering.",
        "He argues Abraham secretly practiced Greek philosophy before entering Canaan.",
        "He points to Genesis' own timeline: Abraham was credited righteous in Genesis 15 BEFORE receiving circumcision in Genesis 17—proving ritual sealed faith rather than earning it.",
        "He contends that David's psalm in vv. 6–8 was actually written for Gentiles alone.",
      ],
      correctIndex: 2,
      explanation:
        "Genesis sequence is Paul's trump card: 'not after, but before' (4:10). Because faith stood first, Abraham became father of both uncircumcised and circumcised believers who share his trust (4:11–12, 16).",
      kind: "hermeneutics",
      connectionRef: "Gen 15:6",
    },
  },

  // 23. Order 213 — correctIndex: 0
  "adv-romans-5-adam": {
    canonicalThread: {
      arcTitle: "Two Representatives, One Greater Triumph",
      nodes: [
        {
          ref: "Gen 3:17–19",
          stage: "First Adam",
          summary: "Through one man's disobedience, sin, curse, and death enter the human story.",
        },
        {
          ref: "Rom 5:12–21",
          stage: "Current",
          summary: "One act of obedience outweighs Adam's fall—grace super-abounds and reigns in life.",
          isCurrent: true,
        },
        {
          ref: "1Co 15:21–22",
          stage: "Parallel",
          summary: "As in Adam all die, so in Christ all belonging to Him will be made alive.",
        },
        {
          ref: "Rev 22:3",
          stage: "Curse Gone",
          summary: "In the reign of the Last Adam there is no longer any curse anywhere in creation.",
        },
      ],
    },
    movements: [
      {
        label: "One Man's Trespass & Adam as Pattern",
        fulfillmentTag: "Death's Reign",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 12,
        endVerse: 14,
      },
      {
        label: "'How Much More': Grace Super-Abounds",
        fulfillmentTag: "Last Adam Triumph",
        tone: "gold",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 15,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Radical Individualism & Fate",
      cultureView:
        "Hellenistic culture wavered between hyper-individual self-reliance and fatalistic resignation under astrological destiny—assuming evil and good are locked in an endless cosmic stalemate.",
      scriptureLabel: "Representative Hope & Asymmetric Grace",
      scriptureSubversion:
        "Paul views humanity under two covenant heads—not as equal dualistic rivals, for Christ's gift massively outweighs Adam's ruin ('how much more,' pollō mallon) until grace reigns through righteousness.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone insists Romans 5:12–21 teaches that Adam's sin and Christ's gift are evenly matched forces locked in a 50/50 tie. How does Paul's own refrain explode that symmetry?",
      options: [
        "Twice he explicitly states 'the gift is not like the trespass' (vv. 15–16) and repeats 'how much more'—showing grace super-abounds (v. 20) and triumphs decisively over death.",
        "He says Adam's disobedience actually affected more generations than Christ's obedience.",
        "He claims the Law arrived in v. 20 specifically to make sin stronger than grace.",
        "He concludes that believers merely return to neutral Eden rather than reigning in life.",
      ],
      correctIndex: 0,
      explanation:
        "Paul refuses dualism: Adam is a 'pattern' by contrast, not equality. One trespass brought condemnation, yet grace overflows 'after many trespasses' into justification and eternal life (5:16–17, 21).",
      kind: "hermeneutics",
      connectionRef: "Rom 5:20",
    },
  },

  // 24. Order 214 — correctIndex: 3
  "adv-romans-6-union": {
    canonicalThread: {
      arcTitle: "United in Death, Raised to New Life",
      nodes: [
        {
          ref: "Exo 14:22",
          stage: "Exodus Water",
          summary: "Israel passes through sea waters, leaving Pharaoh's slavery permanently behind.",
        },
        {
          ref: "Rom 6:3–14",
          stage: "Current",
          summary: "Baptism unites believers to Christ's death and resurrection—changing masters from sin to grace.",
          isCurrent: true,
        },
        {
          ref: "Col 3:1–3",
          stage: "Echo",
          summary: "Since you have been raised with Christ, your life is hidden with Him in God.",
        },
        {
          ref: "1Pe 3:21",
          stage: "Pledge",
          summary: "Baptism symbolizes the appeal of a clear conscience anchored to Jesus' resurrection.",
        },
      ],
    },
    movements: [
      {
        label: "Mē Genoito: Baptized Into Christ's Death",
        fulfillmentTag: "Newness of Life",
        tone: "navy",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Old Self Crucified & Risen Freedom",
        fulfillmentTag: "Know the Fact",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "Count It True & Offer Your Body",
        fulfillmentTag: "Under Grace, Not Law",
        tone: "gold",
        bookCode: "ROM",
        chapter: 6,
        startVerse: 11,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cheap Indulgence vs. Slave Ownership",
      cultureView:
        "Ancient critics feared grace meant moral anarchy, while Roman law treated enslaved persons as property bound irrevocably to their master unless legally freed or killed.",
      scriptureLabel: "Liberated by Dying With the King",
      scriptureSubversion:
        "Grace does not lower the bar—it transfers ownership. By uniting us to Christ's death, God breaks sin's slave claim so believers gladly offer their bodies as instruments of righteousness.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A believer tries to conquer sin strictly by willpower—hoping that after enough months of obeying, they will finally belong to Christ. How does Paul's indicative-to-imperative order in Romans 6:6–14 reverse that?",
      options: [
        "Paul says you must offer your body first (v. 13) before God will consider you crucified with Christ.",
        "Paul teaches that baptized Christians will never feel temptation again after immersion.",
        "Paul advises sinning more occasionally so grace stays visible to onlookers.",
        "Paul roots obedience in finished identity: KNOW you died with Christ (vv. 6, 9) → COUNT it true (v. 11) → OFFER your body (v. 13) because grace breaks sin's mastery (v. 14).",
      ],
      correctIndex: 3,
      explanation:
        "Romans 6 doesn't issue a single command until verse 11—after ten verses declaring what Christ already accomplished! You fight sin FROM union with the risen Jesus, not to earn it.",
      kind: "hermeneutics",
      connectionRef: "Rom 6:11",
    },
  },

  // 25. Order 215 — correctIndex: 1
  "adv-romans-7-8-freedom": {
    canonicalThread: {
      arcTitle: "From Exhausted Flesh to Spirit Liberty",
      nodes: [
        {
          ref: "Ezk 36:27",
          stage: "Promise",
          summary: "God pledges to place His own Spirit within us to empower obedience the stone law could not.",
        },
        {
          ref: "Rom 7:14–25",
          stage: "Impasse",
          summary: "Without the Spirit's power, good Torah meets human flesh and cries out for rescue.",
          isCurrent: false,
        },
        {
          ref: "Rom 8:1–4",
          stage: "Current",
          summary: "No condemnation remains in Christ; God does through Son and Spirit what Law could not.",
          isCurrent: true,
        },
        {
          ref: "Gal 5:16–18",
          stage: "Parallel",
          summary: "Walking by the Spirit replaces fleshly striving with living freedom.",
        },
      ],
    },
    movements: [
      {
        label: "Inner Delight vs. Captive Flesh",
        fulfillmentTag: "Law Is Good",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 7,
        startVerse: 14,
        endVerse: 20,
      },
      {
        label: "The Desperate Cry for Rescue",
        fulfillmentTag: "Wretched Man",
        tone: "navy",
        bookCode: "ROM",
        chapter: 7,
        startVerse: 21,
        endVerse: 25,
      },
      {
        label: "No Condemnation: Spirit Fulfills the Law",
        fulfillmentTag: "Ezekiel 36 Realized",
        tone: "gold",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 1,
        endVerse: 4,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stoic Self-Mastery & Judicial Sentence",
      cultureView:
        "Greco-Roman philosophers like Epictetus urged disciples to master unruly passions by sheer rational willpower, while Roman courts sealed guilt with an unappealable katakrima (penal sentence).",
      scriptureLabel: "Liberated From Within by the Spirit",
      scriptureSubversion:
        "Paul exposes rational willpower as trapped inside fractured flesh (7:23)—yet proclaims the courtroom sentence permanently erased in Christ (8:1) so the Spirit writes holiness from the inside out.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What dramatic clue shows readers that Romans 7:14–25 and Romans 8:1–4 belong together as one single problem-and-rescue movement?",
      options: [
        "Romans 7 deletes every mention of sin while Romans 8 introduces sin for the first time.",
        "Romans 7 mentions 'I/me' relentlessly with almost no mention of the Spirit, ending in 'Who will rescue me?'—and Romans 8 immediately erupts with 'Therefore... no condemnation' and the Spirit setting us free (8:2–4).",
        "Romans 8:1 reverses Romans 7:16 by declaring that God's Law was actually evil all along.",
        "Paul switches audiences from Roman Jews in chapter 7 to Corinthian philosophers in chapter 8.",
      ],
      correctIndex: 1,
      explanation:
        "Chapter breaks obscure the thunderous 'Therefore' of 8:1! The Law was holy yet 'weakened by the flesh' (8:3); the rescue 7:24 begs for arrives through the Son's offering and the Spirit's indwelling life.",
      kind: "hermeneutics",
      connectionRef: "Rom 8:3–4",
    },
  },

  // 26. Order 216 — correctIndex: 2
  "adv-rom-8-groaning": {
    canonicalThread: {
      arcTitle: "Creation Restored & Unbreakable Love",
      nodes: [
        {
          ref: "Gen 3:17",
          stage: "Futility",
          summary: "Because of human rebellion, even the ground itself is subjected to frustration and decay.",
        },
        {
          ref: "Gen 22:16",
          stage: "Echo",
          summary: "Abraham did not withhold his only son—anticipating the Father who did not spare His own.",
        },
        {
          ref: "Rom 8:18–39",
          stage: "Current",
          summary: "Three groanings labor toward resurrection glory, anchored in God's unbreakable love.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:1",
          stage: "New Birth",
          summary: "Creation's birth pains end in a liberated new heaven and new earth.",
        },
      ],
    },
    movements: [
      {
        label: "Creation & Believers Groaning in Hope",
        fulfillmentTag: "Birth Pains, Not Death",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 18,
        endVerse: 25,
      },
      {
        label: "Spirit Intercession & Conformed to Christ",
        fulfillmentTag: "Golden Chain",
        tone: "navy",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 26,
        endVerse: 30,
      },
      {
        label: "Unbreakable Love: More Than Conquerors",
        fulfillmentTag: "Genesis 22 Echo",
        tone: "gold",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 31,
        endVerse: 39,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cosmic Powers & Astrological Fate",
      cultureView:
        "Ancient Mediterranean fear centered on hostile stars, 'height and depth' (zenith/nadir astrological forces), spiritual powers, and Caesar's sword holding final sway over fragile mortals.",
      scriptureLabel: "Nothing Can Sever Calvary's Love",
      scriptureSubversion:
        "While Roman conquerors boasted of crushing foes, Paul calls suffering martyrs 'more than conquerors'—protected by irrevocable adoption (huiothesia) and a love that outlives death itself.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many use Romans 8:28 ('God works all things together for the good') to promise that every setback will soon turn into financial promotion or painless comfort. How does v. 29 immediately define that 'good'?",
      options: [
        "Instant deliverance from persecution, sword, and famine so believers never suffer loss.",
        "Guaranteed material prosperity matching the promises of the Roman Senate.",
        "Being conformed to the image of God's Son—shaping even real hardship (vv. 35–36) toward Christlike glory.",
        "Forgotten pain where believers simply ignore tragedy rather than lamenting.",
      ],
      correctIndex: 2,
      explanation:
        "Never rip v. 28 from v. 29 or vv. 35–36! God doesn't call evil 'nice'—He weaves even brutal affliction toward the supreme good of making His adopted children resemble Jesus forever.",
      kind: "hermeneutics",
      connectionRef: "Rom 8:29",
    },
  },

  // 27. Order 217 — correctIndex: 0
  "adv-rom-9-10-israel": {
    canonicalThread: {
      arcTitle: "Covenant Heartbreak & Calling on YHWH",
      nodes: [
        {
          ref: "Deu 30:14",
          stage: "Near Word",
          summary: "Moses declares God's word is not distant—it stands near, in mouth and heart.",
        },
        {
          ref: "Isa 52:7",
          stage: "Herald Feet",
          summary: "How beautiful are the feet of the messenger announcing peace and God's reign.",
        },
        {
          ref: "Joel 2:32",
          stage: "Salvation",
          summary: "Whoever calls on the name of YHWH will be delivered in the day of the Lord.",
        },
        {
          ref: "Rom 10:9–15",
          stage: "Current",
          summary: "Weeping for Israel, Paul applies Joel 2:32 directly to Jesus and fuels global mission.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Weeping Heart & Israel's Eight Privileges",
        fulfillmentTag: "Promise Has Not Failed",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 9,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Confessing 'Jesus Is Lord' (Joel 2:32)",
        fulfillmentTag: "YHWH Christology",
        tone: "gold",
        bookCode: "ROM",
        chapter: 10,
        startVerse: 8,
        endVerse: 13,
      },
      {
        label: "The Four-Link Missionary Chain",
        fulfillmentTag: "Isaiah 52:7",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 10,
        startVerse: 14,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Oath & Ethnic Pride",
      cultureView:
        "Rome demanded civic loyalty expressed through titles like 'Caesar is Lord' while ancient factions treated ancestry as either an unassailable privilege or an excuse for mutual contempt.",
      scriptureLabel: "Tears, One Lord & Sent Feet",
      scriptureSubversion:
        "Paul refuses both smug triumphalism over Israel and apathy toward mission: honoring Israel's irrevocable privileges, he applies YHWH's name to Jesus and insists love always runs on sent feet.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What startling claim about Jesus' identity does Paul make by quoting Joel 2:32 ('Everyone who calls on the name of the Lord will be saved') inside Romans 10:9–13?",
      options: [
        "Confessing 'Jesus is Lord' identifies the risen Jesus directly with YHWH—the one saving Lord of Joel 2—who richly saves Jew and Greek alike without distinction.",
        "Joel 2:32 originally spoke of Roman emperors granting citizenship to Galilean fishermen.",
        "Paul distinguishes between two separate Lords—one for Israel and a lesser one for Gentiles.",
        "Calling on the Lord replaces any need to believe in the heart or send preachers.",
      ],
      correctIndex: 0,
      explanation:
        "In Hebrew, Joel 2:32 uses the covenant name YHWH. Applying it seamlessly to 'Jesus is Lord' (10:9, 12–13) demonstrates breathtaking apostolic Christology—and directly sparks the mission urgency of 10:14–15.",
      kind: "hermeneutics",
      connectionRef: "Rom 10:13",
    },
  },

  // 28. Order 218 — correctIndex: 3
  "adv-romans-11-olive": {
    canonicalThread: {
      arcTitle: "One Cultivated Root, Mercy for All",
      nodes: [
        {
          ref: "Gen 12:3",
          stage: "Root Promise",
          summary: "God's covenant pledge to the patriarchs launches a nourishing root for all nations.",
        },
        {
          ref: "Isa 59:20",
          stage: "Deliverer",
          summary: "The Redeemer comes to Zion to turn Jacob from rebellion and renew His covenant.",
        },
        {
          ref: "Rom 11:17–36",
          stage: "Current",
          summary: "Grafted wild branches stand solely by mercy—ending 11 chapters of theology in worship.",
          isCurrent: true,
        },
        {
          ref: "Rev 7:9",
          stage: "Full Choir",
          summary: "An uncountable multi-ethnic throng stands before the Lamb praising His salvation.",
        },
      ],
    },
    movements: [
      {
        label: "Wild Olive Grafted In: Zero Boasting",
        fulfillmentTag: "Root Supports You",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 11,
        startVerse: 17,
        endVerse: 24,
      },
      {
        label: "Mystery of Mercy & Irrevocable Call",
        fulfillmentTag: "Isaiah 59:20",
        tone: "navy",
        bookCode: "ROM",
        chapter: 11,
        startVerse: 25,
        endVerse: 32,
      },
      {
        label: "Soaring Doxology: All Things to Him",
        fulfillmentTag: "Theology → Worship",
        tone: "gold",
        bookCode: "ROM",
        chapter: 11,
        startVerse: 33,
        endVerse: 36,
      },
    ],
    cultureContrast: {
      cultureLabel: "Post-Claudian Gentile Arrogance",
      cultureView:
        "After Emperor Claudius expelled Jews from Rome (AD 49), Gentile believers formed the majority in house churches—and anti-Jewish arrogance tempted some to view themselves as replacing Israel.",
      scriptureLabel: "Debtors to Mercy & Covenant Root",
      scriptureSubversion:
        "Paul flips agricultural practice ('contrary to nature') to humble Gentile boasting: the nourishing root carries the wild shoots, God's gifts remain irrevocable, and deep doctrine must erupt into awe.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone claims Romans 11 teaches that God permanently replaced Israel with Gentile Christians and revoked His ancient promises. Which exact statements in vv. 18–29 refute that?",
      options: [
        "Paul says the root withered completely once the wild olive shoots took over the grove.",
        "Paul argues that Gentiles naturally grew from the original cultivated olive trunk.",
        "Paul encourages Gentile house churches to sever ties with returning Jewish believers.",
        "Paul warns Gentiles not to boast (v. 18), states natural branches can be grafted back in (v. 23), and declares 'God's gifts and His call are irrevocable' (v. 29).",
      ],
      correctIndex: 3,
      explanation:
        "Everything in Romans 11 pushes against arrogance and supersessionist contempt: Gentiles share Israel's nourishing root purely by grace, and God keeps His covenant faithfulness down to the soaring doxology (vv. 33–36).",
      kind: "hermeneutics",
      connectionRef: "Rom 11:29",
    },
  },

  // 29. Order 219 — correctIndex: 1
  "adv-w6-rom-12-15-choir": {
    canonicalThread: {
      arcTitle: "Mercy-Powered Worship & Multi-Ethnic Choir",
      nodes: [
        {
          ref: "Deu 32:43",
          stage: "Torah Chorus",
          summary: "Moses calls the nations to rejoice together with God's covenant people.",
        },
        {
          ref: "Psa 117:1",
          stage: "Psalms Chorus",
          summary: "All nations and peoples are summoned to praise the LORD's steadfast love.",
        },
        {
          ref: "Rom 12:1–2",
          stage: "Current",
          summary: "Eleven chapters of mercy fuel living sacrifices, enemy love, and Jew-Gentile praise.",
          isCurrent: true,
        },
        {
          ref: "Rev 5:9",
          stage: "Eternal Song",
          summary: "Every tribe, tongue, people, and nation finally sings the new song in harmony.",
        },
      ],
    },
    movements: [
      {
        label: "'Therefore': Living Sacrifices & Humble Body",
        fulfillmentTag: "Mercy → Ethics",
        tone: "gold",
        bookCode: "ROM",
        chapter: 12,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Sincere Love, Zeal & Hospitality",
        fulfillmentTag: "Counter-Cultural Care",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 12,
        startVerse: 9,
        endVerse: 13,
      },
      {
        label: "Blessing Foes: Overcome Evil With Good",
        fulfillmentTag: "Proverbs 25:22",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 12,
        startVerse: 14,
        endVerse: 21,
      },
      {
        label: "Welcome One Another: Threefold OT Chorus",
        fulfillmentTag: "Law · Psalms · Prophets",
        tone: "navy",
        bookCode: "ROM",
        chapter: 15,
        startVerse: 7,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Dead Sacrifices & Vengeance Honor",
      cultureView:
        "Roman honor culture demanded retaliating swiftly against insults to protect face, while pagan temples offered dead animal blood hoping to purchase favors from indifferent deities.",
      scriptureLabel: "Mercy-First Service & Peacemaking",
      scriptureSubversion:
        "Christian ethics flip the order completely: mercy comes *first* (chs. 1–11), turning everyday bodies into living worship that feeds enemies and welcomes rival ethnicities as Christ welcomed us.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What crucial theological mistake happens if someone reads Romans 12:1–21 as a checklist for earning God's favor rather than reading the opening word 'Therefore'?",
      options: [
        "They miss that Paul requires animal sacrifices inside Jerusalem before accepting Gentiles.",
        "They invert the entire letter—turning mercy-powered gratitude (flowing out of eleven chapters of finished grace) back into self-salvation.",
        "They mistakenly assume Christians should refuse hospitality to traveling missionaries.",
        "They miss that Romans 15:9–12 only cites Greek philosophers to defend ethnic unity.",
      ],
      correctIndex: 1,
      explanation:
        "'Therefore... on account of God's mercy' (12:1) is the structural hinge of Romans: doctrine powers ethics, never the reverse. Even enemy love (12:20) and cross-cultural welcome (15:7) flow from grace already received.",
      kind: "hermeneutics",
      connectionRef: "Rom 15:7",
    },
  },

  // 30. Order 220 — correctIndex: 2
  "adv-rom-13-14-conscience": {
    canonicalThread: {
      arcTitle: "Faithful Citizens & Conscience Liberty",
      nodes: [
        {
          ref: "Lev 19:18",
          stage: "Torah Core",
          summary: "Loving neighbor as oneself forms the heart of Israel's covenant ethic.",
        },
        {
          ref: "Jer 29:7",
          stage: "Exile Ethic",
          summary: "God tells exiles to seek the peace and welfare of the city where they live.",
        },
        {
          ref: "Rom 13:8–10",
          stage: "Current",
          summary: "Honor earthly order, owe only love, and protect brothers' consciences on disputable issues.",
          isCurrent: true,
        },
        {
          ref: "Acts 5:29",
          stage: "Boundary",
          summary: "Where rulers directly oppose God's command, allegiance belongs to God above human power.",
        },
      ],
    },
    movements: [
      {
        label: "Civic Order, Conscience & Taxes",
        fulfillmentTag: "Jeremiah 29 Echo",
        tone: "navy",
        bookCode: "ROM",
        chapter: 13,
        startVerse: 1,
        endVerse: 7,
      },
      {
        label: "One Continuing Debt: Neighbor Love",
        fulfillmentTag: "Fulfills the Law",
        tone: "gold",
        bookCode: "ROM",
        chapter: 13,
        startVerse: 8,
        endVerse: 10,
      },
      {
        label: "Disputable Food & Days: Master Owns All",
        fulfillmentTag: "Do Not Judge",
        tone: "emerald",
        bookCode: "ROM",
        chapter: 14,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "No Stumbling Block Before Christ's Seat",
        fulfillmentTag: "Isaiah 45:23",
        tone: "terracotta",
        bookCode: "ROM",
        chapter: 14,
        startVerse: 7,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Anti-Tax Unrest & Cultural Factionalism",
      cultureView:
        "Mid-first-century Rome faced tax resentment and tense friction between returning Jewish Christians (keeping kosher/Sabbath rhythms) and Gentile Christians eating freely in meat markets.",
      scriptureLabel: "Peaceable Witness & Conscience Respect",
      scriptureSubversion:
        "Paul tells believers to pay taxes honestly (while reserving supreme worship for Christ), owe no lingering debt except love, and refuse to split Christ's family over secondary disputable customs.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone quotes Romans 13:1–4 in isolation to claim Christians must blindly obey any government order—even commands to commit injustice or worship idols. Reading the whole canon alongside Romans 13–14, what sets the limit?",
      options: [
        "Romans 13:6 teaches that paying taxes excuses believers from keeping the Ten Commandments.",
        "Paul actually thought Roman governors were sinless angels who never abused authority.",
        "Scripture frames civil authority as delegated under God ('servant for your good,' 13:4)—so when rulers contradict God's explicit will, ultimate allegiance remains Christ's (Acts 5:29; Rom 14:10–12).",
        "Romans 14 permits believers to disobey civil courts whenever they dislike food regulations.",
      ],
      correctIndex: 2,
      explanation:
        "Notice how Paul links 13:1–7 directly to love fulfilling the Law (13:8–10) and every knee bowing to God's judgment seat (14:11). Delegated human authority never outranks the God who delegates it.",
      kind: "hermeneutics",
      connectionRef: "Rom 14:11–12",
    },
  },

  // 31. Order 221 — correctIndex: 0
  "adv-eph-1-eulogy": {
    canonicalThread: {
      arcTitle: "Cosmic Summing-Up in Christ",
      nodes: [
        {
          ref: "Gen 1:1",
          stage: "Original Unity",
          summary: "God creates heaven and earth together in harmonious order under His blessing.",
        },
        {
          ref: "Eph 1:3–14",
          stage: "Current",
          summary: "One breathless Trinitarian eulogy celebrates redemption and uniting all things in Christ.",
          isCurrent: true,
        },
        {
          ref: "Col 1:19–20",
          stage: "Parallel",
          summary: "Through the blood of the cross God reconciles all things on earth and in heaven.",
        },
        {
          ref: "Rev 21:2",
          stage: "Consummation",
          summary: "Heaven and earth converge as the renewed cosmos becomes God's eternal home.",
        },
      ],
    },
    movements: [
      {
        label: "Father's Choice & Adoption in Love",
        fulfillmentTag: "Praise of His Glory",
        tone: "navy",
        bookCode: "EPH",
        chapter: 1,
        startVerse: 3,
        endVerse: 6,
      },
      {
        label: "Son's Redemption & Uniting All Things",
        fulfillmentTag: "Cosmic Mystery",
        tone: "gold",
        bookCode: "EPH",
        chapter: 1,
        startVerse: 7,
        endVerse: 12,
      },
      {
        label: "Spirit's Seal & Binding Deposit",
        fulfillmentTag: "Arrabōn Pledge",
        tone: "emerald",
        bookCode: "EPH",
        chapter: 1,
        startVerse: 13,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Fragmented Powers & Commercial Deposits",
      cultureView:
        "Ephesians lived beneath rival civic deities, magic spells, and Artemis cult pride—while Greek merchants used arrabōn as a legally binding earnest deposit guaranteeing completion of a sale.",
      scriptureLabel: "One Triune Plan Summing Up the Cosmos",
      scriptureSubversion:
        "Writing from prison, Paul dwarfs Ephesus' shrines with a single 200+ word hymn to Father, Son, and Spirit—whose grand goal is uniting all heaven and earth under Christ, sealed by the Spirit's earnest pledge.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What grand endgame does Ephesians 1:10 reveal for God's plan 'in the fullness of time'—warning us against reducing the Gospel to a purely private ticket out of earth?",
      options: [
        "To bring all things in heaven and on earth together under Christ (cosmic reconciliation), guaranteeing our inheritance until full redemption (v. 14).",
        "To discard physical creation forever so souls float eternally away from earth.",
        "To limit spiritual blessings strictly to the first generation of Jewish believers in v. 12.",
        "To replace the Father's adoption and Son's redemption with earthly political kingdoms.",
      ],
      correctIndex: 0,
      explanation:
        "Threefold Trinitarian praise ('to the praise of His glory,' vv. 6, 12, 14) frames a sweeping cosmic vision: not escaping creation, but healing and uniting heaven and earth under the risen King.",
      kind: "hermeneutics",
      connectionRef: "Eph 1:10",
    },
  },

  // 32. Order 222 — correctIndex: 3
  "adv-w6-eph-2-3-one-humanity": {
    canonicalThread: {
      arcTitle: "Torn Barrier & Living Temple",
      nodes: [
        {
          ref: "Isa 57:19",
          stage: "Promise",
          summary: "God promises peace, peace to both the one far off and the one who is near.",
        },
        {
          ref: "Acts 21:28",
          stage: "Irony",
          summary: "Paul is falsely accused of smuggling a Gentile past the Temple's deadly soreg wall.",
        },
        {
          ref: "Eph 2:14–22",
          stage: "Current",
          summary: "In His flesh Jesus shatters the dividing wall, building Jew and Gentile into one temple.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:14",
          stage: "Fulfillment",
          summary: "The final city rests on apostolic foundations with Christ's glory illuminating all nations.",
        },
      ],
    },
    movements: [
      {
        label: "Brought Near: Shattering the Dividing Wall",
        fulfillmentTag: "Isaiah 57:19 Fulfilled",
        tone: "terracotta",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 11,
        endVerse: 18,
      },
      {
        label: "One Household & Spirit-Filled Temple",
        fulfillmentTag: "Christ Cornerstone",
        tone: "emerald",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 19,
        endVerse: 22,
      },
      {
        label: "Kneeling Prayer: 4-Dimensional Love",
        fulfillmentTag: "Immeasurably More",
        tone: "gold",
        bookCode: "EPH",
        chapter: 3,
        startVerse: 14,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Jerusalem's Soreq Death-Penalty Barrier",
      cultureView:
        "Herod's Temple posted Greek warning stones threatening death to any Gentile stepping past the low stone balustrade—institutionalizing hostility between insiders and outsiders.",
      scriptureLabel: "One New Humanity Built on Jesus",
      scriptureSubversion:
        "Writing in chains sparked by a rumor about that very wall, Paul celebrates Jesus abolishing alienation through His cross—making reconciliation not an optional extra, but the very center of the Gospel.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone claims Ephesians 2:14–16 is solely about inner peace between an anxious individual and God, with nothing to say about ethnic or social division inside the church. What corrects that?",
      options: [
        "Verse 11 says Paul is speaking strictly to angels who lack physical bodies.",
        "The 'two' in v. 14 refers solely to the human mind and physical stomach at war.",
        "Paul instructs Gentile Christians in v. 19 to build their own separate temple across the street.",
        "Verses 11–19 explicitly address 'Gentiles... alienated from Israel' and celebrate Christ making 'the two one'—creating one reconciled household and temple together (vv. 19–22).",
      ],
      correctIndex: 3,
      explanation:
        "Notice the vertical AND horizontal crosswork in 2:16: reconciling 'both of them to God in one body.' That's why Paul prays in 3:18 that believers grasp Christ's vast love 'together with all the saints.'",
      kind: "hermeneutics",
      connectionRef: "Eph 3:18",
    },
  },

  // 33. Order 223 — correctIndex: 1
  "adv-eph-4-unity-gifts": {
    canonicalThread: {
      arcTitle: "Ascended Victor Equipping the Body",
      nodes: [
        {
          ref: "Psa 68:18",
          stage: "Ascent Victory",
          summary: "The conquering King ascends the mountain receiving tribute in triumph.",
        },
        {
          ref: "Eph 4:1–16",
          stage: "Current",
          summary: "Reversing ancient plunder, the ascended Christ *gives* equipping leaders so all serve.",
          isCurrent: true,
        },
        {
          ref: "1Co 12:4–7",
          stage: "Harmony",
          summary: "One Spirit distributes diverse gifts strictly for the common good of the whole body.",
        },
        {
          ref: "1Pe 4:10–11",
          stage: "Stewardship",
          summary: "Every believer faithfully stewards received grace to serve others and glorify God.",
        },
      ],
    },
    movements: [
      {
        label: "Worthy Walk & Sevenfold 'One' Unity",
        fulfillmentTag: "Bond of Peace",
        tone: "navy",
        bookCode: "EPH",
        chapter: 4,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Ascension Reversal: Gifts Given to People",
        fulfillmentTag: "Psalm 68:18",
        tone: "gold",
        bookCode: "EPH",
        chapter: 4,
        startVerse: 7,
        endVerse: 10,
      },
      {
        label: "Equipping All Saints to Grow Into Christ",
        fulfillmentTag: "Truth in Love",
        tone: "emerald",
        bookCode: "EPH",
        chapter: 4,
        startVerse: 11,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Triumphal Plunder & Spectator Religion",
      cultureView:
        "Roman victory parades marched chained captives past cheering crowds while the conquering general kept the spoils; civic cults relied on paid specialists performing rituals for passive spectators.",
      scriptureLabel: "Victor Shares Gifts; Every Member Serves",
      scriptureSubversion:
        "Paul turns Psalm 68 into an ascension reversal: Jesus *gives* gifts to His church—not so a handful of celebrity clergy perform alone, but to mend and equip every member for active ministry.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many churches read Ephesians 4:11–12 as listing three separate tasks: leaders (1) equip saints, (2) do the ministry, and (3) build up the body—leaving regular members as spectators. What does v. 12 and v. 16 actually teach?",
      options: [
        "Only apostles and evangelists possess gifts useful for serving inside local congregations.",
        "Leaders exist to equip (katartismos—mend/prepare) ALL the saints so every individual part carries out works of ministry and builds the body up in love (vv. 12, 16).",
        "Church unity requires every believer to develop the exact same teaching gift and voice.",
        "Speaking the truth in love (v. 15) means avoiding any correction that might feel uncomfortable.",
      ],
      correctIndex: 1,
      explanation:
        "Reading v. 12 together with v. 16 ('through the work of each individual part') eliminates the spectator model completely: pastors are player-coaches equipping the whole family to grow up into Christ.",
      kind: "hermeneutics",
      connectionRef: "Eph 4:16",
    },
  },

  // 34. Order 224 — correctIndex: 2
  "adv-eph-5-marriage": {
    canonicalThread: {
      arcTitle: "Covenant Marriage Mirroring the Gospel",
      nodes: [
        {
          ref: "Gen 2:24",
          stage: "Creation",
          summary: "Leaving and cleaving in one-flesh covenant union stands at humanity's beginning.",
        },
        {
          ref: "Hos 2:19–20",
          stage: "Prophetic Echo",
          summary: "God describes His steadfast love for Israel as a faithful husband betrothing His bride.",
        },
        {
          ref: "Eph 5:21–33",
          stage: "Current",
          summary: "Mutual reverence and Christ-like sacrificial love shatter Roman paterfamilias rule.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:7",
          stage: "Marriage Supper",
          summary: "Human marriage reaches its grand antitype when the Lamb welcomes His radiant bride.",
        },
      ],
    },
    movements: [
      {
        label: "Mutual Reverence Framing the Household",
        fulfillmentTag: "Out of Reverence",
        tone: "emerald",
        bookCode: "EPH",
        chapter: 5,
        startVerse: 21,
        endVerse: 24,
      },
      {
        label: "Cruciform Love: Giving Oneself Up",
        fulfillmentTag: "Cross Subversion",
        tone: "terracotta",
        bookCode: "EPH",
        chapter: 5,
        startVerse: 25,
        endVerse: 29,
      },
      {
        label: "The Profound Mystery of Genesis 2:24",
        fulfillmentTag: "Christ & Church",
        tone: "gold",
        bookCode: "EPH",
        chapter: 5,
        startVerse: 30,
        endVerse: 33,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Paterfamilias & Patria Potestas",
      cultureView:
        "Roman household codes granted the male head sweeping legal dominance over wife, children, and slaves—assigning wives absolute obedience while placing zero sacrificial duty on husbands.",
      scriptureLabel: "Self-Giving Calvary Headship",
      scriptureSubversion:
        "Opening under mutual submission out of reverence for Christ (v. 21), Paul devotes 3× more lines to husbands—redefining 'head' by a Savior who gave His very life to nourish, cherish, and lift up His bride.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why would first-century Roman readers have been stunned by verses 25–29 of Ephesians 5?",
      options: [
        "Roman law already required husbands to wash their wives' feet and give up civic honor.",
        "Paul tells husbands to avoid Genesis 2:24 because marriage was only a temporary Greek custom.",
        "Unlike Roman household codes demanding submission without reciprocal sacrifice, Paul frames the home under mutual reverence (v. 21) and commands husbands to love with Christ's self-giving death.",
        "Paul uses 'Christ loved the church' to grant husbands absolute authority over every household decision.",
      ],
      correctIndex: 2,
      explanation:
        "Compare standard ancient household codes with Eph 5:25: commanding a Roman paterfamilias to imitate a *crucified* Lord who lays down His life to cherish His bride completely inverted ancient power structures.",
      kind: "hermeneutics",
      connectionRef: "Eph 5:25",
    },
  },

  // 35. Order 225 — correctIndex: 3
  "adv-ephesians-6-armor": {
    canonicalThread: {
      arcTitle: "Wearing Yahweh's Own Warrior Armor",
      nodes: [
        {
          ref: "Isa 11:5",
          stage: "Messiah's Belt",
          summary: "Righteousness and faithfulness form the belt around the Davidic Shoot's waist.",
        },
        {
          ref: "Isa 59:17",
          stage: "Divine Warrior",
          summary: "God Himself puts on righteousness as a breastplate and salvation as a helmet.",
        },
        {
          ref: "Eph 6:10–18",
          stage: "Current",
          summary: "Believers stand firm in God's own armor—not against humans, but against spiritual darkness.",
          isCurrent: true,
        },
        {
          ref: "Rom 13:12–14",
          stage: "Parallel",
          summary: "Putting on the armor of light is equivalent to putting on the Lord Jesus Christ Himself.",
        },
      ],
    },
    movements: [
      {
        label: "The Real Enemy: Not Flesh and Blood",
        fulfillmentTag: "Stand Firm",
        tone: "navy",
        bookCode: "EPH",
        chapter: 6,
        startVerse: 10,
        endVerse: 13,
      },
      {
        label: "Yahweh's Armor & Persevering Prayer",
        fulfillmentTag: "Isaiah 59 Echo",
        tone: "gold",
        bookCode: "EPH",
        chapter: 6,
        startVerse: 14,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Legion Conquest",
      cultureView:
        "Guarded by a Roman legionary wearing leather, iron plates, and the large wooden shield (thyreos), Paul lived inside an empire whose 'peace' came from crushing flesh-and-blood enemies.",
      scriptureLabel: "Defensive Peace Worn From Christ",
      scriptureSubversion:
        "Paul borrows soldier imagery only to anchor it straight in Isaiah 59—God's own armor! Rather than hating human opponents, believers put on Christ's truth, peace, and persevering prayer to hold won ground.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A group treats Ephesians 6:10–18 as a call to launch aggressive culture-war attacks against hostile neighbors and political rivals. Which exact verse destroys that reading?",
      options: [
        "Verse 10 says Christians are commanded to recruit armed militias whenever persecuted.",
        "Verse 17 proves the 'sword' is a literal bronze blade carried alongside Roman troops.",
        "Verse 18 restricts prayer exclusively to private silence without interceding for saints.",
        "Verse 12 explicitly states 'our struggle is NOT against flesh and blood'—and v. 15 fits our feet with the gospel of PEACE, while repeating 'stand' rather than attacking people.",
      ],
      correctIndex: 3,
      explanation:
        "Human beings are never the enemy in Ephesians 6. Putting on Yahweh's armor (Isaiah 59:17) equips believers to resist spiritual darkness with truth, peace-readiness, faith, Scripture, and constant prayer (v. 18).",
      kind: "hermeneutics",
      connectionRef: "Isa 59:17",
    },
  },

  // 36. Order 226 — correctIndex: 0
  "adv-php-1-chains": {
    canonicalThread: {
      arcTitle: "Unchained Gospel Behind Prison Bars",
      nodes: [
        {
          ref: "Gen 50:20",
          stage: "Pattern",
          summary: "Joseph testifies God turns human evil and imprisonment into instruments of saving good.",
        },
        {
          ref: "Php 1:12–26",
          stage: "Current",
          summary: "Chains blaze a road straight into Rome's Praetorian Guard while joy conquers rivalry and death.",
          isCurrent: true,
        },
        {
          ref: "2Ti 2:9",
          stage: "Last Witness",
          summary: "Though bound like a criminal, Paul declares 'God's word is not chained!'",
        },
        {
          ref: "Rev 12:11",
          stage: "Victory",
          summary: "Witnesses overcome even when they do not love their lives so much as to shrink from death.",
        },
      ],
    },
    movements: [
      {
        label: "Trailblazing Chains & Bold Brothers",
        fulfillmentTag: "Prokopē Advance",
        tone: "gold",
        bookCode: "PHP",
        chapter: 1,
        startVerse: 12,
        endVerse: 14,
      },
      {
        label: "Joy Even When Rivals Preach Christ",
        fulfillmentTag: "Zero Ministry Envy",
        tone: "emerald",
        bookCode: "PHP",
        chapter: 1,
        startVerse: 15,
        endVerse: 18,
      },
      {
        label: "To Live Is Christ; To Die Is Gain",
        fulfillmentTag: "Unshakeable Win",
        tone: "navy",
        bookCode: "PHP",
        chapter: 1,
        startVerse: 19,
        endVerse: 26,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Custody & Reputation Rivalry",
      cultureView:
        "Roman imprisonment stripped a citizen's honor and was meant to silence dissenters inside official headquarters (praitōrion), while ambitious speakers used rivals' setbacks to climb higher.",
      scriptureLabel: "Captive Audience & Unthreatenable Joy",
      scriptureSubversion:
        "Using the military-pioneer word prokopē ('clearing a road'), Paul calls chains a Gospel highway straight into the guard—and disarms envy and death alike because Christ is his sole prize.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Paul reveal about his view of rival teachers preaching Christ out of 'envy and selfish ambition' in Philippians 1:15–18?",
      options: [
        "Because they still proclaim Christ accurately (unlike the false gospel in Galatians), Paul rejoices that Christ is preached—refusing to let wounded ego steal his joy.",
        "He accepts false teaching about salvation by works as harmless as long as speakers sound earnest.",
        "He tells Philippi to split into competing house churches loyal strictly to his own name.",
        "He concludes that motives never matter to God in Christian leadership or service.",
      ],
      correctIndex: 0,
      explanation:
        "Compare Gal 1:8 (condemning a *false* gospel) with Php 1:18 (rejoicing amid *impure motives*). Where the true Christ is preached, Paul refuses petty rivalry because Jesus' fame outranks his own comfort.",
      kind: "hermeneutics",
      connectionRef: "Php 1:21",
    },
  },

  // 37. Order 227 — correctIndex: 1
  "adv-w6-php-2-3-kenosis": {
    canonicalThread: {
      arcTitle: "Downward Glory & Heaven's Colony",
      nodes: [
        {
          ref: "Isa 45:23",
          stage: "YHWH Oath",
          summary: "The LORD swears that to Him alone every knee will bow and every tongue confess.",
        },
        {
          ref: "Isa 53:12",
          stage: "Servant",
          summary: "The Suffering Servant pours out His life unto death and is therefore exalted high.",
        },
        {
          ref: "Php 2:6–11",
          stage: "Current",
          summary: "Christ plunges seven steps down to the cross—and receives YHWH's supreme Name above all.",
          isCurrent: true,
        },
        {
          ref: "Rev 5:12–13",
          stage: "Final Hymn",
          summary: "Every creature in heaven and earth worships the slain Lamb beside the throne.",
        },
      ],
    },
    movements: [
      {
        label: "Seven Steps Down: Form of a Servant",
        fulfillmentTag: "Self-Emptying Kenosis",
        tone: "terracotta",
        bookCode: "PHP",
        chapter: 2,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Exalted Above All: Every Knee Bows",
        fulfillmentTag: "Isaiah 45:23 → Jesus",
        tone: "gold",
        bookCode: "PHP",
        chapter: 2,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "Resume Rubbish & Pressing Toward the Prize",
        fulfillmentTag: "Righteousness by Faith",
        tone: "navy",
        bookCode: "PHP",
        chapter: 3,
        startVerse: 7,
        endVerse: 16,
      },
      {
        label: "Citizenship in Heaven: Transformed Bodies",
        fulfillmentTag: "Colonia Subverted",
        tone: "emerald",
        bookCode: "PHP",
        chapter: 3,
        startVerse: 17,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Philippi's Roman Colonia & Status Resumes",
      cultureView:
        "Retired soldiers in Philippi proudly exported Roman law, Latin speech, and imperial loyalty—climbing the cursus honorum to grasp higher titles and hail Caesar as Kyrios ('Lord').",
      scriptureLabel: "Colony of Heaven Following a Crucified Lord",
      scriptureSubversion:
        "Paul crowns the crucified Jesus with Isaiah 45's exclusive YHWH oath, writes off his own spotless pedigree as rubbish (skybala), and turns the church into heaven's outpost practicing downward love.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Some readers assume 'emptied Himself' (kenosis, Php 2:7) means Jesus ceased to be truly God while living on earth. What do the verbs and grammar of vv. 6–8 actually describe?",
      options: [
        "Jesus abandoned His divine nature completely and became a temporary angel until Easter.",
        "He emptied Himself NOT by subtracting deity, but by ADDING humanity and a servant's role ('taking the form of a servant'), waiving privilege all the way to the cross.",
        "Paul teaches that Jesus was originally a human prophet elevated to deity after dying.",
        "The hymn was written strictly to explain Greek philosophy rather than cure church rivalry (v. 5).",
      ],
      correctIndex: 1,
      explanation:
        "Notice the participles explaining *how* He emptied Himself: 'taking the form of a servant, being made in human likeness' (2:7). His self-emptying didn't cancel deity—it revealed what divine love looks like in action.",
      kind: "hermeneutics",
      connectionRef: "Isa 45:23",
    },
  },

  // 38. Order 228 — correctIndex: 2
  "adv-w6-php-4-peace": {
    canonicalThread: {
      arcTitle: "Garrisoned Peace & Learned Contentment",
      nodes: [
        {
          ref: "Isa 26:3",
          stage: "Promise",
          summary: "God keeps in steadfast peace the mind stayed firmly in trust upon Him.",
        },
        {
          ref: "Mat 6:31–33",
          stage: "Teaching",
          summary: "Jesus replaces anxious striving with seeking the Father's kingdom and care.",
        },
        {
          ref: "Php 4:6–13",
          stage: "Current",
          summary: "God's peace stands armed guard over anxious hearts; Christ strengthens contentment in feast or famine.",
          isCurrent: true,
        },
        {
          ref: "1Ti 6:6–8",
          stage: "Echo",
          summary: "Godliness paired with contentment brings far deeper gain than chasing wealth.",
        },
      ],
    },
    movements: [
      {
        label: "Rejoice, Garrisoned Peace & Renewed Mind",
        fulfillmentTag: "Phroureō Fortress",
        tone: "gold",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 4,
        endVerse: 9,
      },
      {
        label: "Learned Secret: Strength for Feast or Famine",
        fulfillmentTag: "True Context of 4:13",
        tone: "navy",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 10,
        endVerse: 13,
      },
      {
        label: "Fragrant Offering & God's Provision",
        fulfillmentTag: "Partnership Gift",
        tone: "emerald",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 14,
        endVerse: 19,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stoic Autarkeia & Military Sentries",
      cultureView:
        "Roman soldiers stood armed guard (phroureō) around Paul's house arrest, while Stoic philosophers prized autarkeia ('self-sufficiency')—detaching from friends so nothing outside oneself could hurt you.",
      scriptureLabel: "Christ-Enabled Resilience & Shared Partnership",
      scriptureSubversion:
        "Paul flips Stoic self-reliance completely: God's peace patrols his heart better than sentries, his secret (memyēmai) flows from *Christ's* strength (v. 13), and he celebrates deep friendship-giving as a fragrant sacrifice.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Athletes and students routinely quote Philippians 4:13 ('I can do all things through Christ who gives me strength') as a promise to win any game, exam, or promotion. What does the verse mean in its actual paragraph?",
      options: [
        "It promises guaranteed outward victory in every competition attempted by faithful believers.",
        "It teaches Christians to ignore friends' financial gifts and practice Stoic isolation.",
        "Read with vv. 11–12, it promises supernatural resilience from Christ to stay joyful and content through BOTH abundance and hungry, empty cupboards.",
        "It proves that spiritual contentment comes effortlessly overnight without learning or practice.",
      ],
      correctIndex: 2,
      explanation:
        "Verse 13 wraps straight around 'being filled and being hungry, of having plenty and having need' (4:12). Reading it in context swaps a flimsy sports slogan for an unshakeable anchor in real trials and blessings.",
      kind: "hermeneutics",
      connectionRef: "Php 4:11–12",
    },
  },
};
