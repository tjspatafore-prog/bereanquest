import type { AdvancedStudyGuide } from "./types";

/**
 * Advanced Track Study Guides — Part 8 (Lessons 267–303)
 * Era 12: Revelation & New Creation (Rev 2–22)
 * Era 13: Cross-Canonical Synthesis & Graduation Capstones
 */
export const ADVANCED_GUIDES_PART_8: Record<string, AdvancedStudyGuide> = {
  // 267
  "adv-rev-2-pergamum-thyatira": {
    canonicalThread: {
      arcTitle: "Faithful Witness & Hidden Manna Under Imperial Pressure",
      nodes: [
        {
          ref: "Num 25:1–3",
          stage: "Wilderness Compromise",
          summary:
            "Balaam's counsel lured Israel into idol feasts and immorality—the exact pattern Jesus names in Pergamum.",
        },
        {
          ref: "1 Ki 16:31–33",
          stage: "Prophetic Confrontation",
          summary:
            "Jezebel institutionalized Baal worship in Israel, prefiguring Thyatira's compromise with guild idolatry.",
        },
        {
          ref: "Rev 2:12–29",
          stage: "Asia Minor Churches",
          summary:
            "The risen Christ confronts Balaam/Jezebel compromise while rewarding loyal overcomers with hidden manna, a white stone, and the morning star.",
          isCurrent: true,
        },
        {
          ref: "Rev 22:16",
          stage: "Consummation",
          summary:
            "Jesus explicitly identifies Himself as the bright Morning Star—the ultimate reward promised to faithful Thyatira.",
        },
      ],
    },
    movements: [
      {
        label: "Pergamum: Sword, Satan's Throne & Balaam's Table",
        fulfillmentTag: "Exod 16:15 · Num 25:1–3",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 2,
        startVerse: 12,
        endVerse: 17,
      },
      {
        label: "Thyatira: Blazing Eyes & Jezebel Exposed",
        fulfillmentTag: "Dan 10:6 · 1 Ki 16:31",
        tone: "navy",
        bookCode: "REV",
        chapter: 2,
        startVerse: 18,
        endVerse: 23,
      },
      {
        label: "Holding Fast: Iron Scepter & Morning Star",
        fulfillmentTag: "Ps 2:8–9 · Rev 22:16",
        tone: "gold",
        bookCode: "REV",
        chapter: 2,
        startVerse: 24,
        endVerse: 29,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Acropolis & Guild Economy",
      cultureView:
        "In Pergamum and Thyatira, civic security and household income depended on showing up to emperor shrines and trade-guild banquets honoring patron gods.",
      scriptureLabel: "Hidden Manna & New-Name Verdict",
      scriptureSubversion:
        "Christ promises a better banquet, a courtroom white stone of acquittal, and a private covenant name—worth far more than any guild membership or imperial favor.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Jesus name-drop 'Balaam' in Pergamum (Rev 2:14) and 'Jezebel' in Thyatira (Rev 2:20)?",
      options: [
        "To claim that two ancient figures had literally resurrected and moved to Asia Minor",
        "To condemn only private dietary allergies rather than public worship",
        "As covenantal shorthand identifying real teachers inside those churches urging believers to blend idol-feast compromise with faith in Jesus",
        "To instruct churches to copy pagan trade-guild rituals so outsiders feel comfortable",
      ],
      correctIndex: 2,
      explanation:
        "In apocalyptic letters, OT arch-compromisers serve as typological labels for contemporary errors. Both Balaam and Jezebel pressed God's people to join idolatrous meals and sexual immorality—mirroring the exact civic and guild pressure facing Pergamum and Thyatira.",
      kind: "hermeneutics",
      connectionRef: "Num 25:1–3",
    },
  },

  // 268
  "adv-rev-3-sardis-phila": {
    canonicalThread: {
      arcTitle: "David's Key & the Unshakeable Temple Pillar",
      nodes: [
        {
          ref: "Isa 22:22",
          stage: "Royal Key",
          summary:
            "Eliakim receives the key of David's house—what he opens none can shut, what he shuts none can open.",
        },
        {
          ref: "Rev 3:1–13",
          stage: "Seven-Church Mandate",
          summary:
            "Sleeping Sardis is warned to wake up, while little-strength Philadelphia receives David's open door and permanent pillar status.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:2–3",
          stage: "New Jerusalem",
          summary:
            "The city name inscribed on Philadelphia's overcomers descends from heaven as God's permanent dwelling.",
        },
      ],
    },
    movements: [
      {
        label: "Sardis: Reputation Without Life & White Garments",
        fulfillmentTag: "Exod 32:32 · Matt 24:43",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 3,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Philadelphia: Key of David, Open Door & Pillar",
        fulfillmentTag: "Isa 22:22 · 1 Ki 7:21",
        tone: "emerald",
        bookCode: "REV",
        chapter: 3,
        startVerse: 7,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cliffside Arrogance & Seismic Anxiety",
      cultureView:
        "Sardis trusted its 1,500-ft acropolis and past glory (yet fell twice at night to scaling scouts), while earthquake-scarred Philadelphia feared fleeing crumbling stone pillars again.",
      scriptureLabel: "Awake Vigilance & Permanent Anchoring",
      scriptureSubversion:
        "Jesus refuses to equate civic prestige with spiritual life, calling Sardis to wake up while promising tiny Philadelphia an unshuttable door and permanence as a pillar inside God's temple.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader says, 'Rev 3:8 proves the open door in Philadelphia belongs to wealthy, influential megachurches, while small churches are ineffective.' How does the text overturn that reading?",
      options: [
        "Jesus explicitly praises Philadelphia for having 'only a little strength,' yet keeping His word and not denying His name—showing Christ's authority, not human size, guarantees the open door",
        "The Greek word for 'door' actually refers to a locked fortress gate reserved for soldiers",
        "Jesus promises to close the door until Philadelphia doubles its budget and attendance",
        "Philadelphia was actually the wealthiest imperial capital in Roman Asia Minor",
      ],
      correctIndex: 0,
      explanation:
        "In Rev 3:7–8, the One who holds the Key of David sovereignly opens the door precisely for a faithful, vulnerable congregation with 'little strength.' Power flows from Christ's fidelity, not civic clout.",
      kind: "hermeneutics",
      connectionRef: "Isa 22:22",
    },
  },

  // 269
  "adv-rev-3-laodicea": {
    canonicalThread: {
      arcTitle: "Covenant Discipline & Messianic Table Fellowship",
      nodes: [
        {
          ref: "Prov 3:11–12",
          stage: "Wisdom Discipline",
          summary:
            "The Lord rebukes those He loves, just as a father disciplines a cherished child.",
        },
        {
          ref: "Isa 55:1–2",
          stage: "Free Invitation",
          summary:
            "God invites spiritually destitute hearers to buy rich wine, milk, and nourishment from Him without silver.",
        },
        {
          ref: "Rev 3:14–22",
          stage: "Call to Laodicea",
          summary:
            "Self-satisfied Laodicea is confronted through its own water and banking symbols, then invited to dine directly with Christ.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:9",
          stage: "Wedding Supper",
          summary:
            "The intimate knock-and-supper invitation anticipates the cosmic Marriage Supper of the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Tepid Water & Unmasked Poverty",
        fulfillmentTag: "Isa 55:1",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 3,
        startVerse: 14,
        endVerse: 18,
      },
      {
        label: "Loving Rebuke, Knocking Door & Shared Throne",
        fulfillmentTag: "Prov 3:12 · Song 5:2",
        tone: "gold",
        bookCode: "REV",
        chapter: 3,
        startVerse: 19,
        endVerse: 22,
      },
    ],
    cultureContrast: {
      cultureLabel: "Lycus Valley Self-Sufficiency",
      cultureView:
        "Famous for banking wealth, glossy black wool, and Phrygian eye salve, Laodicea even rebuilt itself after an earthquake without Roman aid—boasting 'I need nothing.'",
      scriptureLabel: "Useful Waters & Dependent Fellowship",
      scriptureSubversion:
        "Like its own mineral-heavy aqueduct water arriving tepid and emetic, self-reliant religion leaves nothing healing or refreshing; Jesus invites believers to trade civic pride for true gold, white robes, sight, and supper.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many sermons claim Rev 3:15–16 means 'Jesus prefers passionate atheists over halfway Christians.' What historical-contextual mistake drives that claim?",
      options: [
        "Laodicea had no water supply of any kind and imported ice exclusively from Rome",
        "The word 'lukewarm' in Greek literally meant 'hostile to authority'",
        "Jesus was addressing Roman tax collectors outside the city rather than believers inside the church",
        "It misses the Lycus Valley water contrast: Hierapolis's hot springs healed and Colossae's cold snowmelt refreshed—so both hot and cold are beneficial, whereas Laodicea's tepid aqueduct water was useless and nauseating",
      ],
      correctIndex: 3,
      explanation:
        "Neither 'hot' nor 'cold' represents spiritual death here. Both extremes serve real good (medicinal heat, refreshing cold), while lukewarmness mirrors Laodicea's smug, flat, unrefreshing self-sufficiency.",
      kind: "hermeneutics",
      connectionRef: "Rev 3:15–16",
    },
  },

  // 270
  "adv-rev-4-5-throne-lamb": {
    canonicalThread: {
      arcTitle: "From Judah's Lion to the Slain Standing Lamb",
      nodes: [
        {
          ref: "Gen 49:9–10",
          stage: "Patriarchal Promise",
          summary:
            "Jacob blesses Judah as a lion's cub holding the royal scepter until the nations obey him.",
        },
        {
          ref: "Isa 53:7",
          stage: "Suffering Servant",
          summary:
            "The promised Redeemer is led like a lamb to the slaughter, silently bearing iniquity.",
        },
        {
          ref: "Rev 5:1–14",
          stage: "Throne-Room Twist",
          summary:
            "John hears of Judah's conquering Lion, turns, and sees a slain yet standing Lamb receiving cosmic worship.",
          isCurrent: true,
        },
        {
          ref: "Rev 22:3–4",
          stage: "Eternal Throne",
          summary:
            "The single shared throne of God and the Lamb anchors the New Creation forever.",
        },
      ],
    },
    movements: [
      {
        label: "The Sealed Scroll & Announcement of the Lion",
        fulfillmentTag: "Ezek 2:9–10 · Gen 49:9–10",
        tone: "navy",
        bookCode: "REV",
        chapter: 5,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "The Slain Standing Lamb & New Song",
        fulfillmentTag: "Isa 53:7 · Exod 19:6",
        tone: "gold",
        bookCode: "REV",
        chapter: 5,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "Universal Cosmic Worship",
        fulfillmentTag: "Dan 7:10 · Phil 2:10–11",
        tone: "emerald",
        bookCode: "REV",
        chapter: 5,
        startVerse: 11,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Roman Victory Ideology",
      cultureView:
        "Empires defined conquest through legions, crucifixions, triumphal arches, and subjugating rival nations by overwhelming violence.",
      scriptureLabel: "Cruciform Sovereignty",
      scriptureSubversion:
        "The Lion conquers precisely by becoming the slain Lamb—purchasing people from every tribe with His own blood, and sharing the Father's identical throne-room worship.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why is the 'Hear vs. See' shift between Rev 5:5 and 5:6 considered a master hermeneutical key for the whole book of Revelation?",
      options: [
        "It shows John had failing eyesight and needed the elder to describe a completely different figure",
        "It reveals how Jesus reinterprets Old Testament messianic victory through His cross: the Lion triumphs by self-sacrificial slaughter as the Lamb, governing how we read every later war symbol in Revelation",
        "It proves the Lion replaces the Lamb after chapter 6 so mercy ends once seals break",
        "It teaches that Old Testament prophecies like Genesis 49:9 were canceled and irrelevant to Jesus",
      ],
      correctIndex: 1,
      explanation:
        "Revelation consistently interprets what John hears with what he sees (again in Rev 7:4/9). The Lion of Judah does not abandon kingship; He achieves cosmic victory through sacrificial love—so Revelation's warfare imagery is fundamentally cruciform.",
      kind: "hermeneutics",
      connectionRef: "Gen 49:9–10",
    },
  },

  // 271
  "adv-rev-6-horsemen": {
    canonicalThread: {
      arcTitle: "Patrolling Horsemen & the Martyrs' Cry of 'How Long?'",
      nodes: [
        {
          ref: "Ps 13:1–2",
          stage: "Lament Prayer",
          summary:
            "God's suffering people anchor the sacred 'How long?' question inside trusting covenant prayer.",
        },
        {
          ref: "Zech 6:1–8",
          stage: "Prophetic Vision",
          summary:
            "Four differently colored chariots/horses patrol the earth under God's sovereign command.",
        },
        {
          ref: "Rev 6:1–17",
          stage: "Breaking Six Seals",
          summary:
            "Conquest, war, famine, and death operate strictly on the Lamb's leash while martyrs wait beneath the altar.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:11",
          stage: "True White Rider",
          summary:
            "Unlike the counterfeit conqueror of Seal 1, Christ rides a white horse in spotless righteousness and truth.",
        },
      ],
    },
    movements: [
      {
        label: "The Four Horsemen Under Sovereign Limits",
        fulfillmentTag: "Zech 1:8 · Zech 6:1–8",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 6,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Fifth Seal: Martyrs Under the Altar",
        fulfillmentTag: "Ps 13:1 · Lev 4:7",
        tone: "gold",
        bookCode: "REV",
        chapter: 6,
        startVerse: 9,
        endVerse: 11,
      },
      {
        label: "Sixth Seal: Cosmic Unmaking & Day of Wrath",
        fulfillmentTag: "Isa 34:4 · Hos 10:8",
        tone: "navy",
        bookCode: "REV",
        chapter: 6,
        startVerse: 12,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Stoic Fatalism & Pax Romana Myths",
      cultureView:
        "Rome boasted of eternal peace secured by Caesar's sword while stoic fatalism shrugged at famine, plague, and war as blind cosmic destiny.",
      scriptureLabel: "Unmasked Empire Under the Lamb's Scroll",
      scriptureSubversion:
        "Every horse rides only when the slain Lamb breaks a seal and 'was given' (passive) limits—proving fallen empire brings chaos, yet even evil serves strictly on God's leash until justice ripens.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone sees the white horse in Rev 6:2 and immediately assumes it is Jesus returning—ignoring the red, black, and pale horses that follow. What careful reading corrects this?",
      options: [
        "The white horse actually belongs to Moses leading the Exodus army",
        "Horses in Revelation always symbolize angels delivering harvest grain",
        "Only the fifth seal comes from the Lamb's scroll; the first four are broken by Satan",
        "All four horses come from the same group (echoing Zechariah's patrolling horses) and receive a crown/bow to depict recurring imperial conquest, followed immediately by war, famine, and death—whereas Christ appears later in Rev 19:11 with unambiguous titles and no bow",
      ],
      correctIndex: 3,
      explanation:
        "Seal 1 mimics Christ superficially ('white'), yet John withholds Jesus' titles and pairs it directly with war, famine, and death—all under the passive limit 'was given'—exposing fallen conquest before the true White Rider arrives in Rev 19:11.",
      kind: "hermeneutics",
      connectionRef: "Rev 19:11",
    },
  },

  // 272
  "adv-rev-7-multitude": {
    canonicalThread: {
      arcTitle: "From Tabernacles Shelter to Global Family",
      nodes: [
        {
          ref: "Lev 23:39–43",
          stage: "Autumn Feast",
          summary:
            "Israel waved palm branches and dwelled in booths (Sukkot), celebrating God's sheltering presence after harvest.",
        },
        {
          ref: "Isa 25:6–8",
          stage: "Prophetic Banquet",
          summary:
            "Isaiah foresees the Lord hosting all nations and wiping away every tear from all faces.",
        },
        {
          ref: "Rev 7:9–17",
          stage: "Global Sukkot",
          summary:
            "After hearing a 144,000 census, John sees an uncountable multinational multitude waving palms beneath God's sheltering tent.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:3–4",
          stage: "Permanent Tent",
          summary:
            "God's sheltering dwelling (skēnē) settles permanently among humanity with zero tears left.",
        },
      ],
    },
    movements: [
      {
        label: "Palm Branches & Praise From Every Nation",
        fulfillmentTag: "Lev 23:40 · Gen 12:3",
        tone: "gold",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 12,
      },
      {
        label: "Blood-Washed Robes & the Lamb-Shepherd",
        fulfillmentTag: "Isa 25:8 · Isa 49:10",
        tone: "emerald",
        bookCode: "REV",
        chapter: 7,
        startVerse: 13,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Tribal Exclusivity & Military Tallying",
      cultureView:
        "Ancient empires and sectarian movements tallied narrow ethnic armies, assuming salvation belonged to a closed, homogeneous elite.",
      scriptureLabel: "Uncountable Covenant Family",
      scriptureSubversion:
        "Mirroring Rev 5's Lion/Lamb twist, John hears a neat Israelite military count (144,000 in 7:4) and turns to see an uncountable global crowd from every tongue—victorious through blood-washed robes, led by a Lamb-Shepherd.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What literary device links the '144,000' John hears in Rev 7:4 with the 'multitude too large to count' he sees in Rev 7:9?",
      options: [
        "The exact same 'Hear then See' apocalyptic re-imaging used in Rev 5:5–6 (hearing Lion, seeing Lamb), portraying the single covenant people as both a complete symbolic army (12×12×1,000) and an uncountable global family",
        "A chronological contradiction proving two different editors spliced unrelated poems together",
        "A strict census requiring believers to relocate to Jerusalem before worshiping together",
        "A distinction claiming the 144,000 stand outside heaven while only Gentiles enter the temple",
      ],
      correctIndex: 0,
      explanation:
        "Just as the Lion IS the slain Lamb in Rev 5, the numbered covenant army heard in 7:4 IS the boundless multinational crowd seen in 7:9—celebrating Sukkot under God's sheltering tent (skēnōsei).",
      kind: "hermeneutics",
      connectionRef: "Lev 23:40",
    },
  },

  // 273
  "adv-rev-8-trumpets": {
    canonicalThread: {
      arcTitle: "Incense Prayers & Merciful Warning Sirens",
      nodes: [
        {
          ref: "Exod 9:23–25",
          stage: "Egypt's Plagues",
          summary:
            "Hail, fire, and darkness exposed Pharaoh's false gods while calling Egypt to yield to YHWH.",
        },
        {
          ref: "Ps 141:2",
          stage: "Incense Prayer",
          summary:
            "Israel sang of prayer rising like evening incense before the LORD's throne.",
        },
        {
          ref: "Rev 8:1–13",
          stage: "Seventh Seal & Trumpets",
          summary:
            "Heaven falls silent so saints' prayers rise with incense—launching one-third warning blasts echoing the Exodus.",
          isCurrent: true,
        },
        {
          ref: "Rev 16:1–4",
          stage: "Final Bowls",
          summary:
            "Where trumpet warnings affect one-third to urge repentance, the final bowls turn total when hardness persists.",
        },
      ],
    },
    movements: [
      {
        label: "Half-Hour Silence & Prayers of All Saints",
        fulfillmentTag: "Ps 141:2 · Lev 16:12–13",
        tone: "gold",
        bookCode: "REV",
        chapter: 8,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "First Four Trumpets: One-Third Warning Blasts",
        fulfillmentTag: "Exod 7:20 · Exod 9:24",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 8,
        startVerse: 6,
        endVerse: 12,
      },
      {
        label: "Eagle's Threefold Woe Warning",
        fulfillmentTag: "Hos 8:1",
        tone: "navy",
        bookCode: "REV",
        chapter: 8,
        startVerse: 13,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Insignificant Prayers & Deaf Fate",
      cultureView:
        "Persecuted Christians in Asia Minor looked powerless next to Rome's legions, tempting them to think their quiet prayers vanished unheard into empty air.",
      scriptureLabel: "History Moved From the Incense Altar",
      scriptureSubversion:
        "Deafening heavenly choirs hush for thirty minutes so every saint's prayer blends with golden incense and tumbles back onto earth as world-shaking historical response.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A sensationalist commentary treats the first four trumpets (Rev 8:7–12) as random natural disasters completely unrelated to the prayers in 8:3–5 or the Exodus. What does a literary reading reveal?",
      options: [
        "Trumpets and incense share no link because the censer is thrown away before angels appear",
        "The one-third fraction means angels ran out of power and failed to reach the rest of the earth",
        "The angel hurls fire straight from the prayer altar to launch the trumpets—and their hail, blood, bitter water, and darkness intentionally replay Egypt's warning plagues at 'one-third' intensity to call nations to repentance before final judgment",
        "The eagle in 8:13 announces that God's mercy is permanently revoked before the fifth trumpet sounds",
      ],
      correctIndex: 2,
      explanation:
        "Rev 8 ties the altar prayers directly to world history (8:5). Just like Exodus's escalating plagues, the limited one-third scope warns stubborn empires loudly while preserving space to repent.",
      kind: "hermeneutics",
      connectionRef: "Ps 141:2",
    },
  },

  // 274
  "adv-rev-11-witnesses": {
    canonicalThread: {
      arcTitle: "Spirit-Empowered Lampstand Witness",
      nodes: [
        {
          ref: "Deut 19:15",
          stage: "Legal Foundation",
          summary:
            "Torah required two or three witnesses to establish reliable courtroom testimony.",
        },
        {
          ref: "Zech 4:2–6",
          stage: "Olive Trees & Lampstands",
          summary:
            "Two olive trees supply constant oil to the lampstand—'not by might nor by power, but by My Spirit.'",
        },
        {
          ref: "Rev 11:1–14",
          stage: "Two Witnesses",
          summary:
            "Echoing Moses, Elijah, and Zechariah 4, the witnesses complete their testimony, suffer apparent defeat, and stand alive by God's breath.",
          isCurrent: true,
        },
        {
          ref: "Rev 11:15",
          stage: "Seventh Trumpet",
          summary:
            "Christ's eternal reign claims every earthly kingdom immediately after the witnesses' vindication.",
        },
      ],
    },
    movements: [
      {
        label: "Measured Temple & Two Lampstand Witnesses",
        fulfillmentTag: "Zech 4:3 · 1 Ki 17:1 · Exod 7:20",
        tone: "gold",
        bookCode: "REV",
        chapter: 11,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Finished Testimony, Great City & Gloating",
        fulfillmentTag: "Deut 19:15 · Ps 79:2–3",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 11,
        startVerse: 7,
        endVerse: 10,
      },
      {
        label: "Breath of Life, Ascension & Repentant Fear",
        fulfillmentTag: "Ezek 37:5–10",
        tone: "emerald",
        bookCode: "REV",
        chapter: 11,
        startVerse: 11,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Shaming the Executed & Party Triumphalism",
      cultureView:
        "In the Greco-Roman world, denying burial and leaving corpses in public streets signaled total political humiliation and permanent eradication of dissidents.",
      scriptureLabel: "Unstoppable Breath & 3½ Days vs. 3½ Years",
      scriptureSubversion:
        "The world's gloating celebration lasts a brief 3½ days after 1,260 days (3½ years) of fearless witness—then Ezekiel's breath of life raises the witnesses into cloud-borne vindication before awestruck onlookers.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Rev 11:4 specifically identify the Two Witnesses as 'the two olive trees and the two lampstands'?",
      options: [
        "To teach that literal agricultural crops would replace sermons during the final era",
        "It merges Zechariah 4's Spirit-supplied olive trees with Revelation 1:20's lampstands (churches)—portraying the Spirit-empowered witnessing community carrying Law-and-Prophets testimony like Moses and Elijah",
        "To argue that only two isolated individuals on earth are permitted to preach",
        "Because olive wood was used exclusively to build Roman siege engines",
      ],
      correctIndex: 1,
      explanation:
        "John already defined lampstands in Rev 1:20 as churches. Layering Zechariah 4's olive trees and Moses/Elijah's signs onto Deuteronomy 19:15's two-witness courtroom law paints the faithful witnessing church.",
      kind: "hermeneutics",
      connectionRef: "Zech 4:2–6",
    },
  },

  // 275
  "adv-rev-12-dragon": {
    canonicalThread: {
      arcTitle: "Crushing the Ancient Serpent",
      nodes: [
        {
          ref: "Gen 3:15",
          stage: "Proto-Gospel",
          summary:
            "God promises enmity between the serpent and the woman's offspring, ending with the serpent's crushed head.",
        },
        {
          ref: "Gen 37:9",
          stage: "Twelve-Star Family",
          summary:
            "Joseph's dream images Israel's covenant household as sun, moon, and twelve stars.",
        },
        {
          ref: "Rev 12:1–12",
          stage: "Cosmic Nativity & Victory",
          summary:
            "Messiah's birth and ascension trigger the Accuser's permanent eviction; saints conquer by the Lamb's blood and testimony.",
          isCurrent: true,
        },
        {
          ref: "Rev 20:2",
          stage: "Ancient Serpent Bound",
          summary:
            "The exact same title—'that ancient serpent'—reappears when Satan is bound and doomed.",
        },
      ],
    },
    movements: [
      {
        label: "The Woman, the Dragon & the Ascended Son",
        fulfillmentTag: "Gen 37:9 · Ps 2:9",
        tone: "navy",
        bookCode: "REV",
        chapter: 12,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "War in Heaven: Ancient Serpent Hurled Down",
        fulfillmentTag: "Gen 3:15 · Luke 10:18",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 12,
        startVerse: 7,
        endVerse: 9,
      },
      {
        label: "Song of Victory: Blood of the Lamb & Testimony",
        fulfillmentTag: "Job 1:9 · Rom 8:33–34",
        tone: "gold",
        bookCode: "REV",
        chapter: 12,
        startVerse: 10,
        endVerse: 12,
      },
    ],
    cultureContrast: {
      cultureLabel: "Chaos-Monster Creation Myths",
      cultureView:
        "Pagan myths (like Apollo vs. Python or Marduk vs. Tiamat) claimed cosmic order depended on violent battles between evenly matched gods.",
      scriptureLabel: "Accuser Fired by a Crucified King",
      scriptureSubversion:
        "John borrows the dragon motif only to flip it: the red dragon fails to devour the Child, loses his courtroom job ('Accuser'), and is defeated not by brute magic but by the Lamb's blood and faithful testimony.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many readers view Rev 12:1–5 solely as a literal futuristic space battle still waiting to happen. What textual clues anchor this chapter in Israel's story and Christ's first coming?",
      options: [
        "The mention of 1,260 days proves the child cannot be Jesus",
        "The dragon explicitly succeeds in stopping the child from ruling the nations",
        "The title 'ancient serpent' refers to a sea creature unrelated to Genesis 3",
        "The woman's sun-moon-twelve-star imagery mirrors Joseph's dream of Israel (Gen 37:9), while she gives birth to the male Child who rules with an iron scepter (Ps 2:9) and is caught up to God's throne (Ascension)",
      ],
      correctIndex: 3,
      explanation:
        "Rev 12 retells Israel's messianic story, Christ's birth/ascension, and Satan's courtroom expulsion ('the Accuser thrown down')—showing why believers overcome not by sword but by the Lamb's blood and faithful witness (12:11).",
      kind: "hermeneutics",
      connectionRef: "Gen 3:15",
    },
  },

  // 276
  "adv-rev-13-beasts": {
    canonicalThread: {
      arcTitle: "Counterfeit Empire vs. Covenant Seal",
      nodes: [
        {
          ref: "Deut 6:8",
          stage: "Shema Seal",
          summary:
            "Israel bound God's word as a sign on hand and forehead—marking loyal deeds and mind.",
        },
        {
          ref: "Dan 7:1–8",
          stage: "Four Imperial Beasts",
          summary:
            "Daniel sees lion, bear, leopard, and terrifying fourth beast rising from the chaotic sea.",
        },
        {
          ref: "Rev 13:1–18",
          stage: "Unmasked Counterfeit Trinity",
          summary:
            "John fuses Daniel's four beasts into one imperial Sea Beast aided by a propaganda Land Beast enforcing the mark and 666.",
          isCurrent: true,
        },
        {
          ref: "Rev 14:1",
          stage: "True Name on Foreheads",
          summary:
            "In immediate contrast, the 144,000 wear the Lamb's and Father's name on their foreheads.",
        },
      ],
    },
    movements: [
      {
        label: "The Sea Beast: Imperial Blasphemy & Endurance",
        fulfillmentTag: "Dan 7:2–8 · Dan 7:25",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 13,
        startVerse: 1,
        endVerse: 10,
      },
      {
        label: "The Land Beast: Deceptive Signs & Emperor Image",
        fulfillmentTag: "Deut 13:1–3",
        tone: "navy",
        bookCode: "REV",
        chapter: 13,
        startVerse: 11,
        endVerse: 15,
      },
      {
        label: "Mark of Allegiance & Wisdom of 666",
        fulfillmentTag: "Deut 6:8 · 1 Ki 10:14",
        tone: "gold",
        bookCode: "REV",
        chapter: 13,
        startVerse: 16,
        endVerse: 18,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Cult Propaganda & Economic Lockout",
      cultureView:
        "Roman Asia's local priesthood (Koinon) promoted emperor worship through statues, civic spectacles, and trade penalties against dissenters who refused incense to Caesar.",
      scriptureLabel: "Shema Parody & Patient Endurance",
      scriptureSubversion:
        "The mark on hand and forehead darkly mimics Deuteronomy 6:8's Shema, exposing total allegiance to the state. Even '666' (Nero Caesar in Hebrew gematria, matching the 616 Latin variant) names human failure tripled—never surpassing God's seven.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which combination of historical and biblical clues keeps readers from turning the 'mark' and '666' (Rev 13:16–18) into anxious modern barcode or microchip conspiracies?",
      options: [
        "The hand-and-forehead placement parodies Deut 6:8's Shema (allegiance of deeds and mind), seven stands for perfection so 666 triples falling short, and Hebrew gematria for 'Nero Caesar' equals 666 (while the Latin-spelled variant equals 616)",
        "John wrote in English using modern retail UPC numbers",
        "The beast explicitly forbids owning scrolls or speaking Greek in public",
        "Because 666 is a blessing number honoring King Solomon's annual gold tribute without any warning",
      ],
      correctIndex: 0,
      explanation:
        "John explicitly calls readers to 'wisdom' and 'insight'—recognizable to first-century Jewish Christians versed in Daniel 7, Deuteronomy 6:8, and Hebrew gematria (NRWN QSR = 666; NRW QSR = 616). The core test is always allegiance, never accidental technology.",
      kind: "hermeneutics",
      connectionRef: "Deut 6:8",
    },
  },

  // 277
  "adv-rev-14-zion": {
    canonicalThread: {
      arcTitle: "Zion Refuge & Eternal Gospel Before Harvest",
      nodes: [
        {
          ref: "Ps 2:6",
          stage: "Zion King",
          summary:
            "God installs His anointed King on Zion, His holy hill, unshaken by raging nations.",
        },
        {
          ref: "Joel 2:32",
          stage: "Escape on Zion",
          summary:
            "Prophecy promises deliverance on Mount Zion for all who call on the LORD's name.",
        },
        {
          ref: "Rev 14:1–13",
          stage: "Lamb on Zion",
          summary:
            "Immediately after chapter 13's beasts, the Lamb stands triumphant on Zion while an angel proclaims the eternal Gospel globally.",
          isCurrent: true,
        },
        {
          ref: "Rev 22:4",
          stage: "Sealed Face-to-Face",
          summary:
            "His name remains permanently on His servants' foreheads as they behold His face forever.",
        },
      ],
    },
    movements: [
      {
        label: "The Lamb & 144,000 Firstfruits on Mount Zion",
        fulfillmentTag: "Ps 2:6 · Exod 13:2",
        tone: "gold",
        bookCode: "REV",
        chapter: 14,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Eternal Gospel & Announcement of Babylon's Fall",
        fulfillmentTag: "Isa 21:9 · Matt 24:14",
        tone: "emerald",
        bookCode: "REV",
        chapter: 14,
        startVerse: 6,
        endVerse: 8,
      },
      {
        label: "Warning, Endurance & Blessed Rest",
        fulfillmentTag: "Isa 51:17",
        tone: "navy",
        bookCode: "REV",
        chapter: 14,
        startVerse: 9,
        endVerse: 13,
      },
    ],
    cultureContrast: {
      cultureLabel: "Imperial Monumentality & Hopeless Death",
      cultureView:
        "Roman tombstones often sighed with fatalism ('I was not; I was; I am not; I do not care'), while state monuments boasted eternal rule over conquered subjects.",
      scriptureLabel: "Zion Loyalty & Blessed Rest",
      scriptureSubversion:
        "Bearing the Father's name outlasts the beast's mark, and dying in the Lord becomes blessed rest rather than tragic defeat—because mercy's eternal Gospel rings overhead before Babylon falls.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does John place the Lamb standing on Mount Zion (Rev 14:1) and the angel proclaiming the 'eternal gospel' (14:6) RIGHT after the terrifying beasts of chapter 13?",
      options: [
        "Because the beasts actually converted and stepped aside willingly",
        "To announce that only first-century residents of Judea can hear the Gospel",
        "To reassure pressured believers that the Lamb's redeemed community stands unshaken under God's true Seal—and that God's saving Gospel flies out to every nation before judgment falls",
        "To show that believers escape earthly suffering by living permanently on a physical mountain today",
      ],
      correctIndex: 2,
      explanation:
        "Apocalyptic juxtaposition cures fear: beastly power looks overwhelming in ch. 13, so ch. 14 immediately lifts believers' eyes to the Lamb's unshakeable ownership (firstfruits wearing the Father's name) and global gospel grace.",
      kind: "hermeneutics",
      connectionRef: "Ps 2:6",
    },
  },

  // 278
  "adv-rev-15-16-bowls": {
    canonicalThread: {
      arcTitle: "Song of Moses & Decisive Victory at Megiddo",
      nodes: [
        {
          ref: "Exod 15:1–3",
          stage: "Red Sea Anthem",
          summary:
            "Israel sings beside the delivered sea after Egypt's defeat: 'The LORD is a warrior; the LORD is His name.'",
        },
        {
          ref: "Judg 5:19–21",
          stage: "Megiddo Victory",
          summary:
            "Deborah celebrates YHWH routing overwhelming kings beside the waters of Megiddo.",
        },
        {
          ref: "Rev 15:1–8",
          stage: "Sea of Glass Anthem",
          summary:
            "Victors over the beast stand beside a fiery glassy sea, uniting Moses' Exodus song with the Lamb's.",
          isCurrent: true,
        },
        {
          ref: "Rev 16:17",
          stage: "It Is Done",
          summary:
            "No human battle ensues—a voice from the throne simply speaks the final word, echoing Calvary's 'It is finished.'",
        },
      ],
    },
    movements: [
      {
        label: "Glass-Sea Victors: Song of Moses & the Lamb",
        fulfillmentTag: "Exod 15:1 · Ps 86:9",
        tone: "gold",
        bookCode: "REV",
        chapter: 15,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Sanctuary Opened: Seven Golden Bowls",
        fulfillmentTag: "Exod 40:34–35 · Isa 6:4",
        tone: "navy",
        bookCode: "REV",
        chapter: 15,
        startVerse: 5,
        endVerse: 8,
      },
      {
        label: "Sixth Bowl: Euphrates & Assembly at Armageddon",
        fulfillmentTag: "Judg 5:19 · Zech 12:11",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 16,
        startVerse: 12,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Endless Military Spectacle & Parthian Dread",
      cultureView:
        "First-century Rome constantly feared armies crossing the eastern Euphrates border and envisioned history decided by bloody clashes of equal superpowers.",
      scriptureLabel: "Zero Fight Recorded—Only God's Word",
      scriptureSubversion:
        "John invokes 'Har-Magedon' (Mount/Plain of Megiddo—where Deborah and Gideon watched God rout superior foes), gathers all deceptive kings, and then records no clash at all—just heaven's voice declaring 'It is done!' (16:17).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Many pop-culture timelines imagine Rev 16:16 ('Armageddon') as a massive, drawn-out human tank battle that decides whether God wins. What textual fact overturns that idea?",
      options: [
        "The kings explicitly refuse to leave the Euphrates riverbanks",
        "Rev 16 invokes Megiddo—classic OT shorthand for God's decisive rescue (Judges 4–7)—and skips straight from gathering the kings (16:16) to God simply speaking 'It is done!' (16:17) with zero protracted fight",
        "The Song of Moses in Rev 15:3 predicts that human armies will rebuild Solomon's temple first",
        "John says the word Armageddon means 'treaty of peace' in Aramaic",
      ],
      correctIndex: 1,
      explanation:
        "Notice how restrained Scripture is compared to modern thrillers: evil gathers arrogantly, Christ warns believers to stay awake (16:15), and God's sovereign verdict ends the rebellion instantly.",
      kind: "hermeneutics",
      connectionRef: "Judg 5:19–21",
    },
  },

  // 279
  "adv-rev-18-babylon": {
    canonicalThread: {
      arcTitle: "Prophetic Funeral Dirge Over Exploitative Empire",
      nodes: [
        {
          ref: "Isa 21:9",
          stage: "Isaiah's Watchman",
          summary:
            "The cry 'Fallen, fallen is Babylon!' announces the shattering of proud imperial idols.",
        },
        {
          ref: "Jer 51:63–64",
          stage: "Sunken Stone",
          summary:
            "Jeremiah throws a weighted scroll into the Euphrates to symbolize Babylon sinking forever.",
        },
        {
          ref: "Rev 18:1–24",
          stage: "Consumer Babylon's Collapse",
          summary:
            "Echoing Ezekiel 27's merchant dirge, John exposes luxury built on 'bodies and souls of slaves' collapsing in one hour.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:24–26",
          stage: "Healed Nations",
          summary:
            "Unlike Babylon's toxic trade, the New Jerusalem welcomes the purified glory and honor of the nations.",
        },
      ],
    },
    movements: [
      {
        label: "Fallen Babylon & the Call to Come Out",
        fulfillmentTag: "Isa 21:9 · Jer 51:45",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 18,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Kings & Merchants Weep Over 28 Luxury Cargoes",
        fulfillmentTag: "Ezek 27:12–36",
        tone: "navy",
        bookCode: "REV",
        chapter: 18,
        startVerse: 9,
        endVerse: 17,
      },
      {
        label: "Sailors' Lament & Heaven's Vindication",
        fulfillmentTag: "Ezek 27:30–34",
        tone: "gold",
        bookCode: "REV",
        chapter: 18,
        startVerse: 18,
        endVerse: 20,
      },
      {
        label: "Millstone Verdict: Joyless Silence & Shed Blood",
        fulfillmentTag: "Jer 51:63–64 · Jer 25:10",
        tone: "emerald",
        bookCode: "REV",
        chapter: 18,
        startVerse: 21,
        endVerse: 24,
      },
    ],
    cultureContrast: {
      cultureLabel: "Glittering Maritime Trade & Commodifying People",
      cultureView:
        "Rome's vast shipping lanes delivered silk, ivory, cinnamon, and marble—treating enslaved human beings simply as routine cargo keeping the elite wealthy.",
      scriptureLabel: "Economic Funeral Dirge & Moral Reckoning",
      scriptureSubversion:
        "Revelation places 'bodies and souls of slaves' as the chilling 28th cargo item, exposing imperial splendor as exploitative theft that dissolves 'in a single hour'—calling God's people out of its values.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does John adapt Ezekiel 27's lament over Tyre and cap Babylon's 28-item shipping manifest with 'bodies and souls of slaves' (Rev 18:13)?",
      options: [
        "To forbid all craftsmanship, music, and honest trade inside Christian communities forever",
        "To give Roman merchants a financial blueprint for avoiding future shipping losses",
        "To praise Babylon's cultural achievements as innocent losses unrelated to justice",
        "To expose how proud empires—from Tyre to Babylon to Rome and beyond—fuel glittering luxury by reducing image-bearers to disposable commodities, calling believers out of complicity",
      ],
      correctIndex: 3,
      explanation:
        "Notice Rev 18:22–23 mourns the loss of craft, music, lamps, and weddings—good gifts ruined by greed. What God condemns is an economic idol built on slavery and the blood of saints (18:24).",
      kind: "hermeneutics",
      connectionRef: "Jer 51:63–64",
    },
  },

  // 280
  "adv-rev-19-wedding": {
    canonicalThread: {
      arcTitle: "Four Hallelujahs & the Word-Wielding King",
      nodes: [
        {
          ref: "Isa 11:4",
          stage: "Breath-Sword King",
          summary:
            "Isaiah's Messiah strikes the earth not with iron spears but with the rod of His mouth.",
        },
        {
          ref: "Isa 63:1–3",
          stage: "Stained Garments",
          summary:
            "The Divine Warrior appears with crimson-stained robes from treading the winepress of righteous judgment.",
        },
        {
          ref: "Rev 19:1–16",
          stage: "Hallelujahs & White Horse",
          summary:
            "Heaven erupts in the NT's only four Hallelujahs for the Lamb's wedding, then Christ rides forth named The Word of God.",
          isCurrent: true,
        },
        {
          ref: "2 Thess 2:8",
          stage: "Breath of His Mouth",
          summary:
            "Paul confirms the Lord overthrows lawless rebellion simply with the breath of His mouth.",
        },
      ],
    },
    movements: [
      {
        label: "Three Hallelujahs Over God's Just Verdict",
        fulfillmentTag: "Ps 104:35 · Ps 149:1",
        tone: "gold",
        bookCode: "REV",
        chapter: 19,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Fourth Hallelujah & Marriage Supper of the Lamb",
        fulfillmentTag: "Isa 54:5 · Hos 2:19–20",
        tone: "emerald",
        bookCode: "REV",
        chapter: 19,
        startVerse: 6,
        endVerse: 10,
      },
      {
        label: "Rider on the White Horse: Word & Iron Scepter",
        fulfillmentTag: "Isa 11:4 · Isa 63:1–3 · Ps 2:9",
        tone: "navy",
        bookCode: "REV",
        chapter: 19,
        startVerse: 11,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Triumphal Warlord Pageantry",
      cultureView:
        "Roman triumphal processions flaunted shackled captives and steel blades dripping with fresh enemy blood to terrify subject peoples.",
      scriptureLabel: "Wedding Feast & Mouth-Sword Truth",
      scriptureSubversion:
        "History climaxes in a joyous wedding, not a cemetery—and when Christ returns in glory, His robe already bears blood before any battle begins, and His sole weapon is the sharp sword of His spoken Word.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader treats Rev 19:13–15 as depicting Jesus winning a physical sword-fight in literal armor. Which details inside those exact verses demand a symbolic, theological reading?",
      options: [
        "His robe is dipped in blood BEFORE the clash even begins, His name is 'The Word of God,' and His sole weapon proceeds from His mouth—signaling sovereign truth, echoing Isa 11:4 and 2 Thess 2:8",
        "The white horses are described as armored tanks imported from Persia",
        "The angel explicitly forbids John from treating the sword symbolically",
        "Jesus discards the sword in verse 15 and relies solely on the armies behind Him to fight",
      ],
      correctIndex: 0,
      explanation:
        "Note also Rev 19:14: the heavenly armies wear bright clean linen, carrying no steel weapons at all! Christ's victory is wrought entirely by His faithful Word (and blood already shed at Calvary / Isa 63).",
      kind: "hermeneutics",
      connectionRef: "Isa 11:4",
    },
  },

  // 281
  "adv-rev-20-throne": {
    canonicalThread: {
      arcTitle: "Defeating the Serpent & Destroying Death",
      nodes: [
        {
          ref: "Dan 7:9–10",
          stage: "Books Opened",
          summary:
            "Daniel sees thrones set in place, the Ancient of Days enthroned, and courtroom books opened.",
        },
        {
          ref: "1 Cor 15:24–26",
          stage: "Last Enemy",
          summary:
            "Paul promises Christ must reign until the last enemy—death itself—is destroyed.",
        },
        {
          ref: "Rev 20:1–15",
          stage: "Thousand Years & White Throne",
          summary:
            "Satan is bound and doomed, Death and Hades die in the lake of fire, and the Book of Life secures Christ's own.",
          isCurrent: true,
        },
        {
          ref: "Rev 21:4",
          stage: "No More Death",
          summary:
            "With Death permanently abolished, New Creation opens without mourning, crying, or pain.",
        },
      ],
    },
    movements: [
      {
        label: "Satan Bound & Martyrs Reigning",
        fulfillmentTag: "Gen 3:15 · Dan 7:22",
        tone: "navy",
        bookCode: "REV",
        chapter: 20,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Gog-Magog Rebellion & Satan's Final Doom",
        fulfillmentTag: "Ezek 38:2 · Ezek 39:6",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 20,
        startVerse: 7,
        endVerse: 10,
      },
      {
        label: "Great White Throne, Books & Death Destroyed",
        fulfillmentTag: "Dan 7:9–10 · 1 Cor 15:26",
        tone: "gold",
        bookCode: "REV",
        chapter: 20,
        startVerse: 11,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Unchecked Evil & Corrupted Courts",
      cultureView:
        "In the ancient world, powerful oppressors routinely bought off judges, buried crimes, and feared death as the unstoppable master swallowing every human life.",
      scriptureLabel: "Spotless Throne & Death's Own Funeral",
      scriptureSubversion:
        "Before God's flawlessly white throne, zero bribes exist and every deed is weighed fairly—while Death and Hades themselves are cast into the lake of fire, completing 1 Cor 15:26.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Christians hold differing faithful views on the 'thousand years' (Rev 20:1–6). Which hermeneutical posture best honors Scripture's text and Christian unity?",
      options: [
        "Splitting fellowships immediately over millennial charts while neglecting the Great White Throne",
        "Reading the thousand years as proving Jesus shares equal authority with Satan forever",
        "Holding secondary timeline questions with humble charity while uniting firmly on Rev 20's unmistakable core: Satan is bound and doomed, Death itself dies forever, final justice is spotless, and grace in the Book of Life saves",
        "Skipping Rev 20 entirely because apocalyptic numbers carry zero theological meaning",
      ],
      correctIndex: 2,
      explanation:
        "Whether read as pre-, a-, or post-millennial, orthodox believers agree completely on the towering theological centers of Rev 20: Christ's total victory over Satan, universal accountability before the White Throne, the abolition of Death, and security in the Book of Life.",
      kind: "hermeneutics",
      connectionRef: "1 Cor 15:24–26",
    },
  },

  // 282
  "adv-rev-21-jewels": {
    canonicalThread: {
      arcTitle: "Holy of Holies Expanded Into a Continent-City",
      nodes: [
        {
          ref: "Exod 28:17–21",
          stage: "Priestly Breastplate",
          summary:
            "Twelve precious stones over Aaron's heart represent Israel's twelve tribes carried into God's presence.",
        },
        {
          ref: "1 Ki 6:20",
          stage: "Inner Sanctum Cube",
          summary:
            "Solomon's Holy of Holies forms a perfect golden cube (20×20×20 cubits) where God's glory dwells.",
        },
        {
          ref: "Ezek 48:30–35",
          stage: "Twelve Tribal Gates",
          summary:
            "Ezekiel envisions a restored city with three gates on each side named for Israel's twelve tribes.",
        },
        {
          ref: "Rev 21:9–27",
          stage: "Cube-City Bride",
          summary:
            "Tribes and apostles fuse into a 12,000-stadia golden cube needing no temple because God and the Lamb are its temple.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Twelve Tribal Gates & Twelve Apostolic Foundations",
        fulfillmentTag: "Ezek 48:30–35 · Eph 2:20",
        tone: "gold",
        bookCode: "REV",
        chapter: 21,
        startVerse: 9,
        endVerse: 14,
      },
      {
        label: "The Golden Cube & High-Priestly Gemstones",
        fulfillmentTag: "1 Ki 6:20 · Exod 28:17–20",
        tone: "emerald",
        bookCode: "REV",
        chapter: 21,
        startVerse: 15,
        endVerse: 21,
      },
      {
        label: "No Temple Needed & Healing Glory of Nations",
        fulfillmentTag: "Isa 60:3 · Isa 60:11",
        tone: "navy",
        bookCode: "REV",
        chapter: 21,
        startVerse: 22,
        endVerse: 27,
      },
    ],
    cultureContrast: {
      cultureLabel: "Exclusive Sanctuaries & Walled Empires",
      cultureView:
        "Even Jerusalem's temple restricted access behind tiered courts and thick curtains, while ancient cities shut heavy gates every night against raiding armies.",
      scriptureLabel: "Open-Gate Cube Filling the Cosmos",
      scriptureSubversion:
        "The entire New Jerusalem shares the cube geometry of the Holy of Holies—removing every outer barrier. Its gates never shut because night is extinct, and the healed glory of the nations streams freely inside.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone reads Rev 21:16 ('12,000 stadia in length, width, and height') strictly as a literal real-estate measurement without checking Solomon's temple. What crucial biblical echo gets missed?",
      options: [
        "12,000 stadia simply means the city is smaller than first-century Ephesus",
        "Israel's temple had round walls designed to mirror Roman amphitheaters",
        "Ezekiel 48 excluded all tribal names from the city's gates",
        "A perfect cube mirrors the 20×20×20-cubit Holy of Holies (1 Ki 6:20)—proclaiming that the entire Bride-City IS God's unbarriered inner sanctuary, explaining why John sees zero separate temple building in 21:22",
      ],
      correctIndex: 3,
      explanation:
        "12 × 1,000 cubed multiplies covenant fullness into cosmic scale. Together with Exodus 28's foundation jewels and Ezekiel 48's tribal gates, the cube reveals God's people dwelling wholly inside the Holy of Holies forever.",
      kind: "hermeneutics",
      connectionRef: "1 Ki 6:20",
    },
  },

  // 283
  "adv-rev-22-eden": {
    canonicalThread: {
      arcTitle: "Eden Restored, Upgraded & Face-to-Face",
      nodes: [
        {
          ref: "Gen 2:9–10",
          stage: "Original Garden",
          summary:
            "A river waters Eden beside the tree of life before sin triggers exile.",
        },
        {
          ref: "Gen 3:22–24",
          stage: "Guarded Exile",
          summary:
            "Curse strikes creation, and cherubim with a flaming sword bar access to the tree of life.",
        },
        {
          ref: "Exod 33:20",
          stage: "Veiled Glory",
          summary:
            "Even Moses is told, 'No one may see My face and live.'",
        },
        {
          ref: "Ezek 47:12",
          stage: "Healing River",
          summary:
            "Ezekiel foresees a temple river lined with trees bearing monthly fruit and healing leaves.",
        },
        {
          ref: "Rev 22:1–21",
          stage: "Face-to-Face Climax",
          summary:
            "The curse vanishes, the river and tree return open to all, God's servants see His face, and grace closes the canon.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "River of Life, No Curse & Seeing His Face",
        fulfillmentTag: "Gen 2:9–10 · Ezek 47:12 · Exod 33:20",
        tone: "emerald",
        bookCode: "REV",
        chapter: 22,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Faithful Testimony & Worship God Alone",
        fulfillmentTag: "Dan 12:4 (reversed)",
        tone: "navy",
        bookCode: "REV",
        chapter: 22,
        startVerse: 6,
        endVerse: 11,
      },
      {
        label: "Alpha-Omega, Morning Star & Washed Robes",
        fulfillmentTag: "Isa 44:6 · Isa 11:1",
        tone: "gold",
        bookCode: "REV",
        chapter: 22,
        startVerse: 12,
        endVerse: 16,
      },
      {
        label: "Open Water Invitation, Warning & Final Grace",
        fulfillmentTag: "Isa 55:1 · Deut 4:2",
        tone: "terracotta",
        bookCode: "REV",
        chapter: 22,
        startVerse: 17,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Escapist Hope & Fearful Deity Access",
      cultureView:
        "Both ancient mystery cults and modern caricatures paint salvation as souls floating away from physical earth, while holiness keeps mortals perpetually terrified of divine sight.",
      scriptureLabel: "Renewed Earth & Unveiled Intimacy",
      scriptureSubversion:
        "God brings heaven straight down to earth, lifts Genesis 3's curse, opens the tree of life for the healing of the nations, and overturns Exodus 33:20: 'They will see His face.'",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Notice the sharp contrast between Dan 12:4 ('seal up the words') and Rev 22:10 ('Do not seal up the words of prophecy'). What covenant shift explains that opposite command?",
      options: [
        "John forgot Daniel's instruction and accidentally contradicted earlier prophecy",
        "With Messiah's death, resurrection, and Spirit outpouring already launched, 'the time is near'—God's decisive end-time era has dawned, so the gospel-prophecy stays wide open for the church to proclaim right now",
        "Daniel's prophecy applied only to Babylon, whereas Revelation applies only after the literal city sinks",
        "Revelation is sealed until readers compute secret calendar dates for the end",
      ],
      correctIndex: 1,
      explanation:
        "Daniel looked far ahead across centuries; John writes inside the already-inaugurated last days launched by Jesus' resurrection. Thus Revelation is meant to be read aloud, kept, and lived immediately—not locked away.",
      kind: "hermeneutics",
      connectionRef: "Dan 12:4",
    },
  },

  // 284
  "adv-canonical-capstone": {
    canonicalThread: {
      arcTitle: "Genesis 1 to Revelation 22: The Complete 66-Book Arch",
      nodes: [
        {
          ref: "Gen 1:1–5",
          stage: "Opening Overture",
          summary:
            "God speaks light out of darkness and establishes ordered creation in the beginning.",
          isCurrent: true,
        },
        {
          ref: "Gen 3:14–15",
          stage: "Rupture & Promise",
          summary:
            "Curse enters, yet the woman's seed promises to crush the serpent's head.",
        },
        {
          ref: "John 1:1–5",
          stage: "Word Made Light",
          summary:
            "The Word who spoke Genesis 1 into being enters history as the true Light darkness cannot overcome.",
        },
        {
          ref: "Rev 22:1–5",
          stage: "Glorified Climax",
          summary:
            "No curse, no night, restored royal reign—Eden upgraded into a radiant garden-city filled with healed nations.",
        },
      ],
    },
    movements: [
      {
        label: "Genesis 1: Light Called Out of Darkness",
        fulfillmentTag: "John 1:1–5 · 2 Cor 4:6",
        tone: "navy",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 1,
        endVerse: 5,
      },
      {
        label: "Revelation 22: Unending Light & Royal Reign",
        fulfillmentTag: "Gen 1:26–28 · Isa 60:19",
        tone: "gold",
        bookCode: "REV",
        chapter: 22,
        startVerse: 1,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "Cyclical Myth & Fragmented Anthology",
      cultureView:
        "Ancient Near Eastern myths viewed history as endless meaningless cycles, while modern skeptics often assume a 66-book library written over 1,500 years must be incoherent fragments.",
      scriptureLabel: "Unified Teleological Story Arc",
      scriptureSubversion:
        "Bookending Genesis 1:1–5 beside Revelation 22:1–5 exposes remarkable symmetry AND escalation: darkness banished, curse undone, garden blossomed into city, and humanity reigning joyfully forever.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A summary calls Revelation 21–22 'just pressing Ctrl+Z to rewind humanity back to Genesis 2.' What vital canonical nuance does that oversimplify?",
      options: [
        "Scripture does not merely rewind to an unpopulated garden; it consummates history into a glorified garden-city enriched with the healed glory of every nation and Christ's unveiled face",
        "Genesis 1–2 contains no trees, rivers, or human calling to compare with Revelation 22",
        "Revelation 22 completely deletes all earthly geography and physical resurrection",
        "Genesis 1:1–5 only concerns Israel's exodus rather than cosmic creation",
      ],
      correctIndex: 0,
      explanation:
        "Redemption is never bare repair. Every major Gen 1–3 motif returns elevated—garden becomes city, raw creation becomes glorified New Creation, and humanity steps back into Gen 1:26's royal vocation forever (Rev 22:5).",
      kind: "hermeneutics",
      connectionRef: "Rev 22:1–5",
    },
  },

  // 285
  "adv-w6-herm-typology": {
    canonicalThread: {
      arcTitle: "Biblical Typology: Shadow, Pattern & Escalation",
      nodes: [
        {
          ref: "Gen 2:7",
          stage: "First Adam",
          summary:
            "Adam enters history as humanity's covenant representative, whose disobedience spreads death.",
        },
        {
          ref: "Lev 16:15–16",
          stage: "Repeated Shadow",
          summary:
            "Yearly animal offerings sketch atonement yet prove incapable of perfecting consciences.",
        },
        {
          ref: "Rom 5:14–21",
          stage: "Type & Antitype",
          summary:
            "Paul explicitly calls Adam a typos of the One to come, multiplying grace 'how much more' through Jesus.",
          isCurrent: true,
        },
        {
          ref: "Heb 10:1–10",
          stage: "Reality Unveiled",
          summary:
            "The Law's shadow gives way to the once-for-all offering of Christ's obedient body.",
        },
      ],
    },
    movements: [
      {
        label: "Romans 5: Adam the Type & 'How Much More' Grace",
        fulfillmentTag: "Gen 2:7 · 1 Cor 15:45",
        tone: "gold",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 14,
        endVerse: 21,
      },
      {
        label: "Hebrews 10: Yearly Shadow Unable to Perfect",
        fulfillmentTag: "Lev 16:34",
        tone: "navy",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Hebrews 10: Embodied Obedience Once for All",
        fulfillmentTag: "Ps 40:6–8",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 5,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Free-Form Allegory vs. Flat Literalism",
      cultureView:
        "Philo-style allegory detached OT texts from real history to invent hidden codes out of colors and numbers, while flat literalism misses how OT events point forward to Christ.",
      scriptureLabel: "History-Rooted Typology With Escalation",
      scriptureSubversion:
        "Biblical typology (typos = bronze seal impression) respects real history first, traces genuine textual correspondence, and highlights massive Christ-centered escalation ('how much more!').",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A Bible teacher insists, 'The scarlet cord Rahab hung out (Josh 2:18) proves every red object in the Old Testament secretly encodes the cross, regardless of historical context.' What typology guardrail is being broken?",
      options: [
        "Red objects are strictly banned from typological teaching under Hebrews 10:1",
        "The teacher forgot to quote Genesis 1:1 alongside Joshua 2",
        "Sound typology demands real historical grounding, clear textual correspondence, and escalation in Christ—never detached color-coding or private allegory that ignores the original context",
        "Typology applies only to the book of Romans and never to Old Testament narratives",
      ],
      correctIndex: 2,
      explanation:
        "Arbitrary allegory ignores authorial intent; sound typology honors what actually happened in history (e.g., Adam, Passover, Yom Kippur) and tracks God's escalating pattern culminating in Jesus.",
      kind: "hermeneutics",
      connectionRef: "Rom 5:14",
    },
  },

  // 286
  "adv-w6-herm-genres": {
    canonicalThread: {
      arcTitle: "Reading Scripture's Literary Genres Faithfully",
      nodes: [
        {
          ref: "Ps 1:1–6",
          stage: "Wisdom Poetry",
          summary:
            "Hebrew parallelism contrasts the rooted righteous tree with windblown chaff—rhyming thoughts, not sounds.",
          isCurrent: true,
        },
        {
          ref: "Prov 26:4–5",
          stage: "Contextual Discernment",
          summary:
            "Adjacent seemingly opposite proverbs train readers to fit wise counsel to real moments, never robotic formulas.",
        },
        {
          ref: "Job 42:7",
          stage: "Genre Guardrail",
          summary:
            "God rejects Job's friends' rigid retribution claims—reminding readers that proverbs express norms, not iron contracts.",
        },
        {
          ref: "Luke 24:44",
          stage: "Multi-Genre Library",
          summary:
            "Jesus Himself distinguishes Law, Prophets, and Psalms while tracing their unified witness to Him.",
        },
      ],
    },
    movements: [
      {
        label: "Psalm 1: Antithetic & Botanical Parallelism",
        fulfillmentTag: "Jer 17:7–8",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 1,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Proverbs 26: Side-by-Side Wisdom Discernment",
        fulfillmentTag: "Prov 15:1",
        tone: "gold",
        bookCode: "PRO",
        chapter: 26,
        startVerse: 4,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "One-Size-Fits-All Proof-Texting",
      cultureView:
        "Modern slogan culture pulls isolated lines out of poems, narratives, or proverbs and treats every sentence like a legal contract or mechanical vending-machine promise.",
      scriptureLabel: "66-Book Library With Literary Craft",
      scriptureSubversion:
        "Placing 'do not answer a fool' directly above 'answer a fool' (Prov 26:4–5) brilliantly forces readers to respect genre—distinguishing poetry from tax code, description from prescription, and proverbs from iron guarantees.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone cites a single proverb as an airtight, exception-free mechanical guarantee and condemns a suffering friend whose life looks different. Which literary reality from Prov 26:4–5 corrects this error?",
      options: [
        "Proverbs are secretly written to contradict each other so readers ignore the book",
        "Hebrew wisdom literature skips poetry entirely and functions like modern statute law",
        "Narratives always command readers to copy every flaw their heroes commit",
        "Proverbs express general wisdom truths requiring discernment for the right situation—shown vividly when Prov 26:4 and 26:5 sit side by side—and must be balanced alongside Job and Ecclesiastes",
      ],
      correctIndex: 3,
      explanation:
        "Good readers never read a poem like a traffic ticket or a proverb like an unconditional prophecy. Genre shapes how every inspired sentence delivers truth.",
      kind: "hermeneutics",
      connectionRef: "Prov 26:4–5",
    },
  },

  // 287
  "adv-w6-herm-foreshortening": {
    canonicalThread: {
      arcTitle: "Prophetic Foreshortening: Already & Not Yet",
      nodes: [
        {
          ref: "Isa 61:1–2",
          stage: "Twin Peaks Together",
          summary:
            "Isaiah stacks Messiah's year of favor right beside God's day of vengeance on one prophetic canvas.",
        },
        {
          ref: "Luke 4:18–21",
          stage: "Scroll Closed Mid-Verse",
          summary:
            "In Nazareth, Jesus proclaims the year of favor and closes the scroll before the vengeance clause—inaugurating the age of grace.",
          isCurrent: true,
        },
        {
          ref: "2 Pet 3:9",
          stage: "Patient Mercy Gap",
          summary:
            "Peter explains why the second peak has not yet fallen: God is patient, wanting none to perish.",
        },
        {
          ref: "Rev 19:15",
          stage: "Second Peak Arrives",
          summary:
            "Final justice awaits the Rider's return—completing Isa 61:2b after the extended season of favor.",
        },
      ],
    },
    movements: [
      {
        label: "Isaiah 61: Favor & Vengeance Side by Side",
        fulfillmentTag: "Lev 25:10",
        tone: "navy",
        bookCode: "ISA",
        chapter: 61,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Luke 4: Jesus Stops at the Season of Favor",
        fulfillmentTag: "2 Pet 3:9",
        tone: "gold",
        bookCode: "LUK",
        chapter: 4,
        startVerse: 18,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Impatient All-at-Once Messianism",
      cultureView:
        "Many first-century Galileans expected Messiah to arrive and crush Rome's armies on day one—viewing deliverance and final vengeance as a single afternoon event.",
      scriptureLabel: "Two Advents Separated by Grace",
      scriptureSubversion:
        "Closing the Isaiah scroll right before 'the day of vengeance' reveals prophetic foreshortening—vividly pictured as a '2,000-year comma' of grace—holding the door of favor wide open for the nations.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What does Jesus' pause in Luke 4:19–20 (stopping right before Isa 61:2b's 'day of vengeance') illustrate about Old Testament prophecy?",
      options: [
        "That Jesus rejected God's justice permanently and deleted Isaiah 61:2b from the canon",
        "Prophetic foreshortening: prophets often saw Messiah's First and Second Comings like twin mountain peaks stacked together, without showing the vast valley of gospel grace spanning between them",
        "That Nazareth's synagogue scroll was accidentally torn right before the vengeance clause",
        "That Hebrew punctuation literally contains a 2,000-year-long comma symbol",
      ],
      correctIndex: 1,
      explanation:
        "The '2,000-year comma' is a vivid teaching illustration—not literal Hebrew punctuation—explaining Already/Not Yet theology: the Kingdom's favor arrived in Jesus' First Coming, while final vengeance awaits His Second.",
      kind: "hermeneutics",
      connectionRef: "Isa 61:1–2",
    },
  },

  // 288
  "adv-w6-herm-treaties": {
    canonicalThread: {
      arcTitle: "Suzerain Treaties: Grace Before Law",
      nodes: [
        {
          ref: "Exod 19:1–8",
          stage: "Grace Prologue",
          summary:
            "Before issuing a single command, YHWH recalls rescuing Israel on eagles' wings as His treasured kingdom of priests.",
          isCurrent: true,
        },
        {
          ref: "Exod 20:1–2",
          stage: "Rescuer Speaks",
          summary:
            "Even the Ten Commandments open with historical deliverance ('who brought you out of Egypt') before stipulating loyalty.",
        },
        {
          ref: "Deut 28:1–14",
          stage: "Covenant Blessings",
          summary:
            "Like 2nd-millennium Hittite treaties, covenant fidelity issues in life-giving blessing before curses warn of rupture.",
        },
        {
          ref: "1 Pet 2:9",
          stage: "Expanded Priesthood",
          summary:
            "Peter applies Exodus 19:6's royal-priesthood title to the multinational church gathered in Christ.",
        },
      ],
    },
    movements: [
      {
        label: "Exodus 19: Eagles' Wings & Kingdom of Priests",
        fulfillmentTag: "1 Pet 2:9 · Rev 1:6",
        tone: "gold",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Deuteronomy 28: Daily-Life Covenant Blessings",
        fulfillmentTag: "Gen 12:2–3",
        tone: "emerald",
        bookCode: "DEU",
        chapter: 28,
        startVerse: 1,
        endVerse: 6,
      },
      {
        label: "Deuteronomy 28: Established as God's Holy People",
        fulfillmentTag: "Exod 19:5",
        tone: "navy",
        bookCode: "DEU",
        chapter: 28,
        startVerse: 7,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Threat-Heavy Imperial Vassalage",
      cultureView:
        "Later 1st-millennium Assyrian treaties coerced obedience almost exclusively through terrifying threats and transactional tribute demands.",
      scriptureLabel: "2nd-Millennium Grace-First Covenant",
      scriptureSubversion:
        "Mirroring 14th–13th c. BC Hittite suzerain treaties, Exodus and Deuteronomy ground loyalty inside a tender historical prologue of past rescue ('eagles' wings') and keep two full copies inside God's shared dwelling (the Ark).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A critic claims, 'Old Testament covenant theology is pure legalism—obey first, and maybe God will rescue you later.' What structural fact in Exodus 19–20 disproves this?",
      options: [
        "Grace/rescue always comes FIRST ('I carried you on eagles' wings,' 'who brought you out of Egypt'), and stipulations follow strictly as grateful covenant loyalty—matching 2nd-millennium Hittite treaty form",
        "Exodus 19 contains curses only, with no promise of blessing or priestly calling",
        "The Ten Commandments were given in Egypt before Passover to earn the plagues",
        "Deuteronomy 28 promises blessing to every empire regardless of loyalty to YHWH",
      ],
      correctIndex: 0,
      explanation:
        "Biblical order is non-negotiable: deliverance precedes demand (indicative before imperative). Understanding ancient suzerain treaty prologues guards against distorting Sinai into cold legalism.",
      kind: "hermeneutics",
      connectionRef: "Exod 19:4–6",
    },
  },

  // 289
  "adv-w6-herm-temple-arc": {
    canonicalThread: {
      arcTitle: "Six-Stage Temple Cosmology: Eden to New Creation",
      nodes: [
        {
          ref: "Gen 2:8–15",
          stage: "1. Eden Garden-Temple",
          summary:
            "Gold, onyx, east entry, and priestly verbs ('cultivate and keep') mark Eden as earth's first sanctuary.",
        },
        {
          ref: "Exod 40:34–35",
          stage: "2–3. Tent & Temple",
          summary:
            "God's glory fills the portable Tabernacle and later Solomon's Eden-carved Temple.",
        },
        {
          ref: "John 1:14",
          stage: "4. Incarnate Temple",
          summary:
            "The Word literally 'tabernacles' in human flesh—God's supreme meeting place.",
        },
        {
          ref: "1 Cor 3:16",
          stage: "5. Spirit-Filled Church",
          summary:
            "God's Spirit indwells His gathered people as a living sanctuary.",
        },
        {
          ref: "Rev 21:22–27",
          stage: "6. Cosmic Temple",
          summary:
            "No stone temple stands because God Almighty and the Lamb ARE the temple filling New Jerusalem.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Genesis 2: Eden's Priestly Garden-Sanctuary",
        fulfillmentTag: "Num 3:7–8 · Ezek 28:13",
        tone: "emerald",
        bookCode: "GEN",
        chapter: 2,
        startVerse: 8,
        endVerse: 15,
      },
      {
        label: "Revelation 21: God's Dwelling Among Humanity",
        fulfillmentTag: "Lev 26:11–12 · Isa 25:8",
        tone: "gold",
        bookCode: "REV",
        chapter: 21,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "Revelation 21: God & Lamb as the City's Temple",
        fulfillmentTag: "John 1:14 · John 2:19",
        tone: "navy",
        bookCode: "REV",
        chapter: 21,
        startVerse: 22,
        endVerse: 27,
      },
    ],
    cultureContrast: {
      cultureLabel: "Localized Gods & Distant Shrines",
      cultureView:
        "Ancient Near Eastern cultures treated temples as walled houses where distant deities stayed contained, fed by anxious mortal priests.",
      scriptureLabel: "God Moving Closer Stage by Stage",
      scriptureSubversion:
        "Across all 66 books, whenever human sin fractures fellowship, God draws CLOSER—Eden → Tent → Temple → Jesus → Church → New Jerusalem—until creation itself becomes the unbarriered Holy of Holies.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which linguistic clue in Gen 2:15 confirms Eden functioned as humanity's first temple-sanctuary, launching the arc fulfilled in Rev 21:22?",
      options: [
        "Genesis 2:15 explicitly lists Solomon's marble pillars standing beside the river",
        "The Greek Septuagint calls the Euphrates the 'Jordan'",
        "Eden was located west of the Mediterranean Sea without any eastern entrance",
        "Hebrew 'cultivate and keep' (ʿāḇaḏ & šāmar) are the exact paired verbs used later in Numbers 3:7–8 for Levitical priests guarding and serving the sanctuary",
      ],
      correctIndex: 3,
      explanation:
        "Add eastward access, cherubim guardians (Gen 3:24), precious stones, and the tree/menorah lampstand: Genesis 2 portrays Adam and Eve as priests tending God's first dwelling place—opening the golden spine toward Rev 21.",
      kind: "hermeneutics",
      connectionRef: "Num 3:7–8",
    },
  },

  // 290
  "adv-w6-herm-priesthood": {
    canonicalThread: {
      arcTitle: "Yom Kippur: Two Goats & One Final Priest",
      nodes: [
        {
          ref: "Lev 16:15–22",
          stage: "Annual Dual Ritual",
          summary:
            "One goat's blood purifies the sanctuary (atonement), while the live goat bears confessed sins away into wilderness.",
          isCurrent: true,
        },
        {
          ref: "Ps 103:12",
          stage: "Banished Guilt",
          summary:
            "As far as the east is from the west, God removes our transgressions from us.",
        },
        {
          ref: "Heb 9:11–15",
          stage: "Once-for-All Entry",
          summary:
            "Christ enters the heavenly sanctuary with His own blood once for all (ephapax), cleansing human consciences.",
        },
        {
          ref: "Heb 10:12",
          stage: "Seated High Priest",
          summary:
            "Unlike standing OT priests repeating yearly rituals, Jesus offered one sacrifice and sat down forever.",
        },
      ],
    },
    movements: [
      {
        label: "Slain Goat: Cleansing the Sanctuary & Altar",
        fulfillmentTag: "Heb 9:22",
        tone: "terracotta",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 15,
        endVerse: 19,
      },
      {
        label: "Live Scapegoat: Bearing Guilt Far Away",
        fulfillmentTag: "Ps 103:12 · John 1:29",
        tone: "navy",
        bookCode: "LEV",
        chapter: 16,
        startVerse: 20,
        endVerse: 22,
      },
      {
        label: "Hebrews 9: Own Blood, Once for All, Clean Conscience",
        fulfillmentTag: "Jer 31:31–34",
        tone: "gold",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 11,
        endVerse: 15,
      },
    ],
    cultureContrast: {
      cultureLabel: "Endless Appeasement Cycles",
      cultureView:
        "Ancient religions assumed restless gods demanded perpetual, anxious blood offerings with zero lasting assurance that guilt was truly removed.",
      scriptureLabel: "Two-Goat Completeness & 'Ephapax' Rest",
      scriptureSubversion:
        "Yom Kippur's two goats pictured justice paid AND shame banished; Jesus fulfills both once for all with His own spotless blood—scrubbing inner conscience so worshipers serve with joy, not terror.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A reader treats Yom Kippur's two goats (Lev 16) as if Israel worshiped a rival desert deity alongside YHWH. How does canonical context refute that misread?",
      options: [
        "Hebrew rituals actually required two goats only during famine years",
        "The live goat only represented the sins of neighboring Gentile nations",
        "Together the two goats dramatize ONE unified saving act of God—Goat #1 clears sanctuary guilt by blood (propitiation), and Goat #2 visibly carries confessed sin far away (expiation)—both fulfilled completely in Christ (Heb 9:12–14)",
        "Hebrews 9 says Aaron never entered the Most Holy Place with blood",
      ],
      correctIndex: 2,
      explanation:
        "Notice no blood is offered to the wilderness; the man simply leads the confessed-upon goat out of sight. Both goats together give Israel a rich two-frame picture of Calvary removing both debt and shame.",
      kind: "hermeneutics",
      connectionRef: "Ps 103:12",
    },
  },

  // 291
  "adv-w6-herm-kingship": {
    canonicalThread: {
      arcTitle: "Messianic Kingship: Judah's Scepter to Lion-Lamb",
      nodes: [
        {
          ref: "Gen 49:8–12",
          stage: "Judah's Scepter",
          summary:
            "Jacob foretells the royal scepter staying with Judah until the nations render obedience.",
        },
        {
          ref: "2 Sam 7:12–16",
          stage: "Davidic Covenant",
          summary:
            "God swears David's house and royal throne will stand established forever.",
        },
        {
          ref: "Zech 9:9",
          stage: "Humble King",
          summary:
            "Jerusalem's righteous victorious King arrives riding gently on a donkey.",
        },
        {
          ref: "Rev 5:5–10",
          stage: "Lion-Lamb Enthroned",
          summary:
            "Judah's Lion conquers as the slain Lamb—immediately sharing His kingdom and priesthood with His redeemed.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Genesis 49: Judah's Lion, Scepter & Nations",
        fulfillmentTag: "2 Sam 7:16",
        tone: "navy",
        bookCode: "GEN",
        chapter: 49,
        startVerse: 8,
        endVerse: 12,
      },
      {
        label: "Revelation 5: Royal Lion Seen as Slain Lamb",
        fulfillmentTag: "Isa 53:7 · Exod 19:6",
        tone: "gold",
        bookCode: "REV",
        chapter: 5,
        startVerse: 5,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Lion-Throne Domination",
      cultureView:
        "ANE monarchs carved snarling lions onto palace gates and ivory thrones to boast of crushing rivals and hoarding absolute power.",
      scriptureLabel: "Scarred Authority Shared With Priests",
      scriptureSubversion:
        "Jesus holds Judah's lion-scepter with nail-scarred mercy: He rules by redeeming captives with His own blood, then immediately turns them into a kingdom and priests reigning alongside Him.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: How does pairing Genesis 49:8–12 with Revelation 5:5–10 safeguard our understanding of messianic kingship?",
      options: [
        "It proves Jacob's blessing in Genesis 49 failed and was replaced by Rome",
        "It prevents readers from disconnecting Christ's royal authority (Gen 49's Lion/scepter) from His sacrificial humility (Rev 5's slain Lamb who shares His reign with redeemed priests)",
        "It teaches that Jesus stops being King once His blood is shed",
        "It limits Christ's kingdom strictly to one ancient tribe without including the nations",
      ],
      correctIndex: 1,
      explanation:
        "Two millennia separate Jacob's blessing from Patmos, yet Rev 5:5–6 unites both frames in one Person: Judah's royal Lion conquers sin and empire precisely by bleeding as the Lamb, then shares His throne with redeemed priests (5:10).",
      kind: "hermeneutics",
      connectionRef: "2 Sam 7:12–16",
    },
  },

  // 292
  "adv-w6-herm-exodus": {
    canonicalThread: {
      arcTitle: "The Second Exodus: From Egypt to Sin's Escape",
      nodes: [
        {
          ref: "Exod 12:12–13",
          stage: "First Exodus",
          summary:
            "Passover blood shields Israel and launches liberation from Egyptian bondage.",
        },
        {
          ref: "Isa 40:3–5",
          stage: "Prophetic Highway",
          summary:
            "Isaiah promises a desert royal highway for YHWH's returning glory in a grander New Exodus.",
        },
        {
          ref: "Mark 1:1–8",
          stage: "New Exodus Launches",
          summary:
            "Mark opens his Gospel fusing Isaiah 40:3, Exodus 23:20, and Malachi 3:1 around John at the Jordan.",
          isCurrent: true,
        },
        {
          ref: "Luke 9:31",
          stage: "Cross as 'Exodos'",
          summary:
            "Moses and Elijah discuss Jesus' upcoming crucifixion/resurrection—literally calling it His 'exodos' in Jerusalem.",
        },
      ],
    },
    movements: [
      {
        label: "Isaiah 40: Prepare a Wilderness Highway for YHWH",
        fulfillmentTag: "Exod 13:21",
        tone: "emerald",
        bookCode: "ISA",
        chapter: 40,
        startVerse: 3,
        endVerse: 5,
      },
      {
        label: "Mark 1: Elijah-Clad Herald & Spirit Baptism",
        fulfillmentTag: "Mal 3:1 · Exod 23:20",
        tone: "gold",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 1,
        endVerse: 8,
      },
    ],
    cultureContrast: {
      cultureLabel: "Royal Road-Grading & Roman 'Euangelion'",
      cultureView:
        "Empires announced Caesar's victories as 'good news' (euangelion) and forced peasants to level rocky roads before an emperor's armed entourage rode through.",
      scriptureLabel: "YHWH's Own Liberation Trail Through Hearts",
      scriptureSubversion:
        "Mark hijacks 'gospel' for Jesus, stages John like Elijah at Joshua's Jordan crossing, and turns road-prep into heart repentance—announcing a bigger Exodus freeing humanity from sin and baptizing in the Holy Spirit.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why does Mark open his Gospel (Mark 1:2–3) by fusing Exod 23:20, Mal 3:1, and Isa 40:3 under Isaiah's name?",
      options: [
        "To announce immediately that Israel's long-awaited New Exodus has begun in Jesus—identifying Him as the returning LORD whose rescue eclipses Egypt's",
        "To claim John the Baptist literally came down from Mount Sinai",
        "To restrict the 'gospel' solely to desert road-construction workers",
        "Because Mark confused Exodus with Isaiah and had no access to scrolls",
      ],
      correctIndex: 0,
      explanation:
        "First-century Jewish writers routinely combined complementary texts under the major prophet's name. Merging Exod 23:20 + Mal 3:1 + Isa 40:3 signals unmistakably: Jesus leads the ultimate Exodus—and notice Luke 9:31 literally calls His cross His exodos!",
      kind: "hermeneutics",
      connectionRef: "Luke 9:31",
    },
  },

  // 293
  "adv-w6-herm-jubilee": {
    canonicalThread: {
      arcTitle: "Sabbath & Jubilee: Liberation Toward Eternal Rest",
      nodes: [
        {
          ref: "Gen 2:2–3",
          stage: "Creation Sabbath",
          summary:
            "God consecrates the seventh day as sacred rest, establishing creation's weekly rhythm.",
        },
        {
          ref: "Lev 25:8–17",
          stage: "50th-Year Jubilee",
          summary:
            "On Yom Kippur after 7×7 years, the ram's horn resets debts, frees servants, and returns ancestral land.",
          isCurrent: true,
        },
        {
          ref: "Luke 4:18–19",
          stage: "Messianic Jubilee",
          summary:
            "Jesus announces 'the year of the LORD's favor'—inaugurating ultimate spiritual and social liberation.",
        },
        {
          ref: "Heb 4:9–11",
          stage: "Eternal Sabbath-Rest",
          summary:
            "A permanent Sabbath celebration (sabbatismos) still remains for God's trusting people.",
        },
      ],
    },
    movements: [
      {
        label: "Leviticus 25: Yôḇēl Horn & Threefold Reset",
        fulfillmentTag: "Luke 4:19 · Lev 25:23",
        tone: "gold",
        bookCode: "LEV",
        chapter: 25,
        startVerse: 8,
        endVerse: 17,
      },
      {
        label: "Hebrews 4: Remaining Eternal Sabbath Rest",
        fulfillmentTag: "Gen 2:2 · Ps 95:11",
        tone: "emerald",
        bookCode: "HEB",
        chapter: 4,
        startVerse: 9,
        endVerse: 11,
      },
    ],
    cultureContrast: {
      cultureLabel: "Permanent Debt-Slavery & Land Monopolies",
      cultureView:
        "Across the ancient world, crushing debt trapped generations permanently as landless serfs while wealthy estates swallowed neighbors' ancestral fields forever.",
      scriptureLabel: "Tenancy Under God & Yom Kippur Reset",
      scriptureSubversion:
        "Sounding on Yom Kippur—tying mercy for the poor straight to God's forgiveness—Jubilee capped every debt and proclaimed 'The land is Mine!' (25:23), rehearsing the eternal Sabbath rest ahead (Heb 4:9).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What vital theological connection sits behind blowing the 50th-year Jubilee horn specifically on Yom Kippur (the Day of Atonement, Lev 25:9)?",
      options: [
        "Because Israel had no other holidays in the autumn calendar",
        "To let wealthy landowners buy back extra servants before winter began",
        "Because Yom Kippur occurred only once every fifty years in Leviticus",
        "Social liberation flows straight out of divine atonement: people reconciled and forgiven by God extend debt-release and freedom to their neighbors",
      ],
      correctIndex: 3,
      explanation:
        "Vertical grace (Yom Kippur) and horizontal justice (Jubilee) belong inseparably together. No human may hoard land or trap neighbors in endless debt when God Himself forgives us and owns the earth.",
      kind: "hermeneutics",
      connectionRef: "Luke 4:18–19",
    },
  },

  // 294
  "adv-w6-herm-gentiles": {
    canonicalThread: {
      arcTitle: "Every Tribe & Tongue: Plan A Across All 66 Books",
      nodes: [
        {
          ref: "Gen 12:1–3",
          stage: "Abrahamic Launchpad",
          summary:
            "God calls one family specifically 'so all families of the earth will be blessed through you.'",
          isCurrent: true,
        },
        {
          ref: "Ps 67:1–4",
          stage: "Israel's Missionary Prayer",
          summary:
            "Israel asks God's blessing so His saving power becomes known among all nations.",
        },
        {
          ref: "Isa 49:6",
          stage: "Light to the Nations",
          summary:
            "Restoring Israel alone is 'too small'—the Servant brings salvation to the ends of the earth.",
        },
        {
          ref: "Rev 7:9–10",
          stage: "Multinational Chorus",
          summary:
            "Every nation, tribe, people, and tongue stands distinct yet united in praise before the Lamb.",
        },
      ],
    },
    movements: [
      {
        label: "Genesis 12: Chosen to Bless All Earth's Clans",
        fulfillmentTag: "Gen 10:32 · Gal 3:8",
        tone: "gold",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 1,
        endVerse: 3,
      },
      {
        label: "Revelation 7: Diverse Multitude United in Praise",
        fulfillmentTag: "Acts 2:5–11 · Ps 67:3",
        tone: "emerald",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ethnic Superiority or Cultural Erasure",
      cultureView:
        "Empires either excluded outsiders as barbarians or forcibly erased conquered languages and cultures to manufacture sterile imperial uniformity.",
      scriptureLabel: "Blessing-Bridge & Preserved Diversity",
      scriptureSubversion:
        "Israel was chosen as a bridge, never a cul-de-sac (Gen 12:3 after Babel's 70 nations)—and Rev 7:9 preserves every tribe, nation, and tongue as a glorious unified choir before the throne.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone claims, 'God cared only about Israel in the Old Testament and pivoted to Gentiles as Plan B after the Gospels.' Which pair of observations demolishes that claim?",
      options: [
        "Abraham's covenant wasn't actually made until after the Babylonian exile",
        "Genesis 12:3 only mentions nations inside Canaan, excluding the wider earth",
        "Already in Gen 12:3—one chapter after Babel's scattered nations—God vows all families of the earth will be blessed through Abraham, echoing through Ruth, Rahab, Ps 67, and Isa 49:6 straight into Rev 7:9",
        "Revelation 7:9 removes all distinct languages so only Greek survives in heaven",
      ],
      correctIndex: 2,
      explanation:
        "Global mission is the spine of the whole Bible, not a late emergency pivot. Gal 3:8 even calls Genesis 12:3 'the gospel announced in advance to Abraham.'",
      kind: "hermeneutics",
      connectionRef: "Gal 3:8",
    },
  },

  // 295
  "adv-w6-herm-2nd-temple": {
    canonicalThread: {
      arcTitle: "Second Temple Judaism: The Bridge to the Gospels",
      nodes: [
        {
          ref: "Mal 4:4–6",
          stage: "Closing OT Voice",
          summary:
            "Malachi closes awaiting Elijah's return, setting four expectant centuries before Matthew opens.",
        },
        {
          ref: "Exod 3:6",
          stage: "Torah Witness",
          summary:
            "God's covenant self-declaration ('I AM the God of Abraham') grounds Jesus' resurrection defense.",
        },
        {
          ref: "Matt 22:15–33",
          stage: "Sanhedrin Rivalries",
          summary:
            "Pharisees, Herodians, and Sadducees test Jesus across taxation and Torah resurrection.",
          isCurrent: true,
        },
        {
          ref: "Acts 23:6–9",
          stage: "Paul's Inside Knowledge",
          summary:
            "Paul leverages the exact Pharisee-Sadducee resurrection divide before the Jerusalem council.",
        },
      ],
    },
    movements: [
      {
        label: "Pharisees & Herodians: Caesar's Image vs. God's",
        fulfillmentTag: "Gen 1:27",
        tone: "navy",
        bookCode: "MAT",
        chapter: 22,
        startVerse: 15,
        endVerse: 22,
      },
      {
        label: "Sadducees: Resurrection Proven From the Torah",
        fulfillmentTag: "Exod 3:6 · Deut 25:5",
        tone: "gold",
        bookCode: "MAT",
        chapter: 22,
        startVerse: 23,
        endVerse: 33,
      },
      {
        label: "Acts 23: Resurrection Split in the Sanhedrin",
        fulfillmentTag: "Dan 12:2",
        tone: "terracotta",
        bookCode: "ACT",
        chapter: 23,
        startVerse: 6,
        endVerse: 9,
      },
    ],
    cultureContrast: {
      cultureLabel: "Monolithic 'Jews vs. Jesus' Caricature",
      cultureView:
        "Flattening Second Temple Judea into one hostile group erases the vibrant debates among Pharisees, Sadducees, Essenes, Herodians, and Zealots under Rome.",
      scriptureLabel: "Precision Debate Inside Real Sects",
      scriptureSubversion:
        "Knowing the groups unlocks the drama: Jesus refutes Torah-only Sadducees using Exodus 3:6 itself—not Daniel 12—and hands Pharisees a denarius exposing whose image belongs on humans (God's!).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why did Jesus refute the Sadducees' rejection of the resurrection using Exodus 3:6 (Matt 22:32) instead of a clearer verse like Daniel 12:2?",
      options: [
        "Because Jesus had never read the book of Daniel",
        "Because Sadducees accepted only the five books of Moses (Torah) as authoritative—so Jesus met them on their own Scripture ground, showing present-tense covenant union ('I AM') beats death",
        "Because Daniel 12:2 denies bodily resurrection",
        "Because Pharisees forbade quoting prophetic books inside the temple courts",
      ],
      correctIndex: 1,
      explanation:
        "Understanding the 400 intertestamental years turns flat reading into 4K clarity: Jesus knew Sadducean canon boundaries and proved resurrection directly from the Torah itself.",
      kind: "hermeneutics",
      connectionRef: "Exod 3:6",
    },
  },

  // 296
  "adv-w6-herm-lxx": {
    canonicalThread: {
      arcTitle: "The Septuagint (LXX): Bridging Hebrew & Greek",
      nodes: [
        {
          ref: "Ps 40:6–8",
          stage: "Hebrew Idiom",
          summary:
            "'Ears You have opened/dug' pictures wholehearted obedience surpassing empty animal sacrifices.",
          isCurrent: true,
        },
        {
          ref: "Heb 10:5–10",
          stage: "LXX Rendering",
          summary:
            "Following the ~250 BC Greek Septuagint, Hebrews cites 'a body You prepared for Me'—fulfilled in Jesus' Incarnation.",
        },
        {
          ref: "Acts 8:28–35",
          stage: "Global Reach",
          summary:
            "An Ethiopian official reads Isaiah in Greek—showing how the LXX primed the Roman world for the apostles.",
        },
      ],
    },
    movements: [
      {
        label: "Psalm 40: Opened Ears & Law Within the Heart",
        fulfillmentTag: "1 Sam 15:22",
        tone: "emerald",
        bookCode: "PSA",
        chapter: 40,
        startVerse: 6,
        endVerse: 8,
      },
      {
        label: "Hebrews 10: Prepared Body & Final Sanctification",
        fulfillmentTag: "Ps 40:6 (LXX) · John 1:14",
        tone: "gold",
        bookCode: "HEB",
        chapter: 10,
        startVerse: 5,
        endVerse: 10,
      },
    ],
    cultureContrast: {
      cultureLabel: "Modern Skepticism Over Verbal Differences",
      cultureView:
        "Casual readers panic when an NT quotation differs slightly from an OT English rendering, assuming either misquoting or manuscript corruption.",
      scriptureLabel: "Dynamic Idiom Carrying One Truth",
      scriptureSubversion:
        "Over two-thirds of NT OT citations draw from the ~250 BC Greek Septuagint (LXX)—where 'ears dug' (Hebrew synecdoche for obedient listening) became 'a body prepared' (embodied obedience fulfilled perfectly in Christ).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Comparing Ps 40:6 ('ears You have opened') with Heb 10:5 ('a body You prepared'), a skeptic alleges the author of Hebrews misquoted the Bible carelessly. What real textual history resolves this?",
      options: [
        "Hebrews cites the Septuagint (LXX)—the widely read Greek OT translation of early Christianity—which dynamically rendered the Hebrew idiom of 'opened ears' (total obedience) as 'a prepared body,' highlighting the exact embodied obedience fulfilled in Jesus",
        "Hebrews invented Psalm 40 from scratch with no Hebrew original",
        "Psalm 40 was originally written in Latin and translated badly into Hebrew",
        "Apostles never read Greek translations of the Old Testament",
      ],
      correctIndex: 0,
      explanation:
        "Far from shaking confidence, comparing the Masoretic Hebrew (MT), Dead Sea Scrolls, and Septuagint (LXX) deepens confidence—illuminating both reliable transmission and faithful dynamic translation.",
      kind: "hermeneutics",
      connectionRef: "Heb 10:5",
    },
  },

  // 297
  "adv-w6-herm-honor-shame": {
    canonicalThread: {
      arcTitle: "Honor, Shame & Inverted Kingdom Table Ethics",
      nodes: [
        {
          ref: "Prov 25:6–7",
          stage: "Lowest Seat Wisdom",
          summary:
            "Old Testament wisdom warns against claiming royal honor before the host lifts you higher.",
        },
        {
          ref: "Luke 14:7–14",
          stage: "Patronage Overturned",
          summary:
            "Jesus shatters quid-pro-quo banquets by calling hosts to invite those who can never repay them.",
          isCurrent: true,
        },
        {
          ref: "1 Pet 2:13–25",
          stage: "Dignity Under Insult",
          summary:
            "Following Christ who absorbed public shame without retaliation frees believers from vengeance.",
        },
        {
          ref: "Heb 12:2",
          stage: "Shame Scorned",
          summary:
            "Jesus endured Rome's ultimate shame-machine, scorning its shame to sit at God's right hand.",
        },
      ],
    },
    movements: [
      {
        label: "Luke 14: Seat-Rank & Zero-Repayment Hospitality",
        fulfillmentTag: "Prov 25:6–7",
        tone: "gold",
        bookCode: "LUK",
        chapter: 14,
        startVerse: 7,
        endVerse: 14,
      },
      {
        label: "1 Peter 2: Honor Everyone Under Unjust Rule",
        fulfillmentTag: "Rom 13:1–7",
        tone: "navy",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 13,
        endVerse: 20,
      },
      {
        label: "1 Peter 2: Christ's Non-Retaliating Steps",
        fulfillmentTag: "Isa 53:9 · Isa 53:5",
        tone: "emerald",
        bookCode: "1PE",
        chapter: 2,
        startVerse: 21,
        endVerse: 25,
      },
    ],
    cultureContrast: {
      cultureLabel: "Mediterranean Patronage & Social Leaderboard",
      cultureView:
        "Roman banquets ranked guests rigidly from the locus consularis beside the host, locking society into reciprocal favors ('I invite you; now you owe me status').",
      scriptureLabel: "Grace-Table & Shame-Absorbing Cross",
      scriptureSubversion:
        "Jesus breaks networking strings by rewarding hospitality aimed strictly at those who cannot repay—and absorbs Roman crucifixion shame so believers receive unshakeable honor from God.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: What hidden Western blind spot gets corrected when we read Luke 14:12–14 and 1 Peter 2:21–25 through first-century honor/shame culture?",
      options: [
        "We learn that Jesus abolished forgiving legal guilt in favor of social manners",
        "We discover that Roman banquets ignored seating rank and invited beggars routinely",
        "We hear how radically Jesus broke reciprocal patronage networking and how deeply the Cross answers BOTH courtroom guilt AND crushing public shame",
        "We learn that hospitality counts only if guests sign repayment contracts",
      ],
      correctIndex: 2,
      explanation:
        "Reading exclusively through modern guilt/innocence glasses misses half the Gospel's beauty. Jesus clears guilty consciences AND crowns humiliated image-bearers with dignity and honor.",
      kind: "hermeneutics",
      connectionRef: "Heb 12:2",
    },
  },

  // 298
  "adv-w6-herm-council": {
    canonicalThread: {
      arcTitle: "The Divine Council & Christ's Cosmic Supremacy",
      nodes: [
        {
          ref: "Ps 82:1–8",
          stage: "Council Courtroom",
          summary:
            "YHWH alone stands supreme, judging corrupt powers for neglecting the poor and claiming all nations.",
          isCurrent: true,
        },
        {
          ref: "Dan 7:13–14",
          stage: "Nations Inherited",
          summary:
            "The Son of Man receives everlasting dominion over every nation, language, and people.",
        },
        {
          ref: "Col 1:15–20",
          stage: "Creator-Son Reigns",
          summary:
            "All thrones, rulers, and authorities—visible and invisible—were created by Christ and reconciled through His cross.",
        },
        {
          ref: "Col 2:15",
          stage: "Disarmed Powers",
          summary:
            "Having disarmed hostile powers and authorities, Christ triumphed over them openly at Calvary.",
        },
      ],
    },
    movements: [
      {
        label: "Psalm 82: Corrupt Powers Judged Over Justice",
        fulfillmentTag: "Deut 10:17–18",
        tone: "terracotta",
        bookCode: "PSA",
        chapter: 82,
        startVerse: 1,
        endVerse: 8,
      },
      {
        label: "Colossians 1: Firstborn Over Every Throne & Peace",
        fulfillmentTag: "Gen 1:1 · Ps 82:8",
        tone: "gold",
        bookCode: "COL",
        chapter: 1,
        startVerse: 15,
        endVerse: 20,
      },
    ],
    cultureContrast: {
      cultureLabel: "Ugaritic Equal-Council Myths & Dualism",
      cultureView:
        "Canaanite texts pictured El presiding over chaotic, nearly equal rival gods—feeding fear that humanity stood helpless between cosmic titans.",
      scriptureLabel: "One Uncreated Judge & Defeated Powers",
      scriptureSubversion:
        "Scripture monotheism is never empty, yet never dualistic: every spiritual or human power answers to YHWH's gavel (judged on defending the weak!) and was created BY and FOR Christ (Col 1:16).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone reads 'He renders judgment among the gods' (Ps 82:1) and concludes Israel believed multiple uncreated equals shared heaven with YHWH. How do Ps 82 and Col 1:16 refute that?",
      options: [
        "Colossians 1:16 proves invisible authorities do not exist anywhere in creation",
        "Psalm 82 actually praises the corrupt judges for honoring imperial wealth",
        "The psalm teaches that Jesus inherited only Judea while rival powers kept the nations",
        "YHWH alone holds uncreated supremacy—stripping corrupt spiritual/earthly authorities down to mortal accountability for neglecting the poor, while Col 1:16 confirms every power was created BY and FOR Christ",
      ],
      correctIndex: 3,
      explanation:
        "Whether reading 'gods' (ʾĕlōhîm) in Ps 82 as rebellious heavenly council members or unjust human judges, the theological point is unmistakable: zero dualism exists—every authority answers to God's justice and bows beneath Christ's supremacy.",
      kind: "hermeneutics",
      connectionRef: "Col 2:15",
    },
  },

  // 299
  "adv-w6-herm-canon": {
    canonicalThread: {
      arcTitle: "Eyewitness Foundations & Recognized Canon",
      nodes: [
        {
          ref: "Luke 1:1–4",
          stage: "Eyewitness Investigation",
          summary:
            "Luke carefully investigates original eyewitnesses and servants of the word so Theophilus may have certainty.",
          isCurrent: true,
        },
        {
          ref: "2 Pet 1:16–21",
          stage: "Spirit-Borne Witnesses",
          summary:
            "Rejecting myths, Peter affirms eyewitness majesty and Spirit-carried prophetic writing (pheromenoi).",
        },
        {
          ref: "2 Pet 3:15–16",
          stage: "Early Recognition",
          summary:
            "Already within the apostolic generation, Paul's letters are grouped right alongside 'the other Scriptures.'",
        },
        {
          ref: "John 10:27",
          stage: "Sheep Know His Voice",
          summary:
            "The church received and recognized inspired Scripture rather than inventing it centuries later.",
        },
      ],
    },
    movements: [
      {
        label: "Luke 1: Careful Order From Eyewitnesses",
        fulfillmentTag: "Acts 1:1–3",
        tone: "navy",
        bookCode: "LUK",
        chapter: 1,
        startVerse: 1,
        endVerse: 4,
      },
      {
        label: "2 Peter 1: No Clever Myths, Spirit-Borne Word",
        fulfillmentTag: "Matt 17:1–5 · Acts 27:15",
        tone: "gold",
        bookCode: "2PE",
        chapter: 1,
        startVerse: 16,
        endVerse: 21,
      },
    ],
    cultureContrast: {
      cultureLabel: "Pop Conspiracy: 'Constantine Invented the Bible'",
      cultureView:
        "Modern internet myths claim Emperor Constantine arbitrarily voted the New Testament into existence at Nicaea (AD 325) by suppressing rival gospels.",
      scriptureLabel: "Three Organic Tests & 5,800+ Manuscripts",
      scriptureSubversion:
        "Nicaea didn't even discuss the canon. Early churches already recognized core apostolic writings centuries earlier via apostolicity, gospel orthodoxy, and catholicity—backed by 5,800+ Greek NT manuscripts (including P52).",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: A skeptical article claims, 'Scripture cannot be trusted because early Christians had no eyewitness sources and Emperor Constantine picked the Bible in AD 325.' Which answer dismantles both claims?",
      options: [
        "Constantine actually wrote Luke's Gospel before converting in Rome",
        "Luke interviewed living eyewitnesses, Peter already grouped Paul's letters as Scripture, Nicaea never voted on the canon, and early churches organically recognized books via apostolicity, orthodoxy, and wide use—supported by 5,800+ Greek manuscripts",
        "Because 2 Peter 1:21 teaches God dictated every word mechanically while authors slept",
        "The church invented the four Gospels only after all Greek copies disappeared",
      ],
      correctIndex: 1,
      explanation:
        "Notice how `pheromenoi` ('carried along' like wind filling a sail in Acts 27:15) preserves both real human voices AND divine truth—zero dictation robots, zero fourth-century conspiracy.",
      kind: "hermeneutics",
      connectionRef: "2 Pet 3:15–16",
    },
  },

  // 300
  "adv-w6-canon-triple-office": {
    canonicalThread: {
      arcTitle: "Three Anointed Offices United in Messiah",
      nodes: [
        {
          ref: "Deut 18:15–18",
          stage: "Ultimate Prophet",
          summary:
            "Moses promises a Prophet like him speaking God's very words directly to His people.",
        },
        {
          ref: "Heb 7:23–28",
          stage: "Eternal High Priest",
          summary:
            "Unlike dying, weak human priests, the sworn Son lives forever to intercede for His own.",
          isCurrent: true,
        },
        {
          ref: "Rev 19:11–16",
          stage: "Sovereign King",
          summary:
            "Christ returns crowned with many diadems: KING OF KINGS AND LORD OF LORDS.",
        },
      ],
    },
    movements: [
      {
        label: "Deuteronomy 18: Prophet Like Moses",
        fulfillmentTag: "Acts 3:22 · John 1:18",
        tone: "emerald",
        bookCode: "DEU",
        chapter: 18,
        startVerse: 15,
        endVerse: 18,
      },
      {
        label: "Hebrews 7: Forever-Living Interceding Priest",
        fulfillmentTag: "Ps 110:4",
        tone: "navy",
        bookCode: "HEB",
        chapter: 7,
        startVerse: 23,
        endVerse: 28,
      },
      {
        label: "Revelation 19: King of Kings & Faithful Word",
        fulfillmentTag: "Ps 2:6–9 · Ps 110:1",
        tone: "gold",
        bookCode: "REV",
        chapter: 19,
        startVerse: 11,
        endVerse: 16,
      },
    ],
    cultureContrast: {
      cultureLabel: "Fractured Powers & King Uzziah's Overreach",
      cultureView:
        "Even inside Israel, sacred checks kept Prophet, Priest, and King separated—when King Uzziah seized priestly incense (2 Chr 26), leprosy judged his presumption.",
      scriptureLabel: "One Anointed Savior Healing Three Wounds",
      scriptureSubversion:
        "Oil-anointed offices converge in Messiah/Christ: Prophet cures our ignorance, Priest cures our guilt, and King defeats our rebellion and helplessness—zero gap left in salvation.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Why is holding all three anointed offices together (Prophet, Priest, King) essential for balanced Christian theology?",
      options: [
        "Dropping any office leaves a vital wound unhealed: we need Christ's final truth for ignorance (Prophet), eternal intercession for guilt (Priest), and sovereign reign over evil and rebellion (King)",
        "Because Old Testament prophets, priests, and kings were always held simultaneously by every Israelite king",
        "To prove Jesus performed His prophetic role only after His return in Rev 19",
        "Because the title 'Christ' translates literally to 'priest only' in Hebrew",
      ],
      correctIndex: 0,
      explanation:
        "A prophet-only Jesus leaves us guilty; a priest-only Jesus leaves us unguided; a king-only Jesus can terrify sinners. Only the united Prophet-Priest-King satisfies every human need.",
      kind: "hermeneutics",
      connectionRef: "Ps 110:4",
    },
  },

  // 301
  "adv-w6-canon-pneumatology": {
    canonicalThread: {
      arcTitle: "Breath to Fire: One Spirit From Genesis to Adoption",
      nodes: [
        {
          ref: "Gen 1:1–2",
          stage: "Creation Hovering",
          summary:
            "God's rûaḥ hovers over chaotic waters, bringing life and order right in Scripture's opening chord.",
        },
        {
          ref: "Joel 2:28–29",
          stage: "Promised Outpouring",
          summary:
            "Prophecy foretells the Spirit poured freely across sons, daughters, old, young, and servants.",
        },
        {
          ref: "Acts 2:1–18",
          stage: "Pentecost Harvest",
          summary:
            "At Shavuot (50 days after Passover), wind and fire reverse Babel and gather 3,000 living souls.",
          isCurrent: true,
        },
        {
          ref: "Rom 8:9–17",
          stage: "Indwelling Adoption",
          summary:
            "The exact Spirit who raised Jesus indwells believers, crying 'Abba, Father!' as co-heirs with Christ.",
        },
      ],
    },
    movements: [
      {
        label: "Genesis 1: Spirit Hovering Over the Deep",
        fulfillmentTag: "Gen 2:7 · Ps 104:30",
        tone: "navy",
        bookCode: "GEN",
        chapter: 1,
        startVerse: 1,
        endVerse: 2,
      },
      {
        label: "Acts 2: Wind, Fire & Every Tongue Reversed",
        fulfillmentTag: "Gen 11:7–9 · Exod 19:18",
        tone: "terracotta",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 1,
        endVerse: 13,
      },
      {
        label: "Acts 2: Peter Claims Joel's Last-Days Promise",
        fulfillmentTag: "Joel 2:28–29",
        tone: "emerald",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 14,
        endVerse: 18,
      },
      {
        label: "Romans 8: Resurrection Life & 'Abba, Father!'",
        fulfillmentTag: "Ezek 36:26–27",
        tone: "gold",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 9,
        endVerse: 17,
      },
    ],
    cultureContrast: {
      cultureLabel: "Impersonal Force & Fearful Slavery",
      cultureView:
        "Both pagan magic and modern New Age thought treat spiritual power as an impersonal energy to manipulate, leaving people anxiously serving fickle cosmic demands.",
      scriptureLabel: "Personal Creator-Spirit Bringing Adoption",
      scriptureSubversion:
        "Rûaḥ/pneuma is a personal divine Actor—hovering at Genesis 1:2, writing Torah on hearts at Shavuot/Pentecost, raising Jesus from death, and adopting fearful rebels as beloved children crying 'Abba, Father!'",
    },
    hermeneuticsQuestion: {
      prompt:
        "Spot the Misread: Someone teaches, 'The Holy Spirit was invented at Pentecost (Acts 2) as an impersonal energy boost with no role in the Old Testament.' Which synthesis corrects this completely?",
      options: [
        "Acts 2 proves the Spirit came only for Greek-speaking apostles while excluding Israel",
        "Romans 8:15 equates receiving the Spirit with returning under anxious slavery",
        "The same personal rûaḥ/pneuma hovers in Gen 1:2, empowers OT prophets and artisans, fulfills Shavuot/Joel 2 at Pentecost (gaining 3,000 where Exod 32 lost 3,000), and adopts believers in Rom 8:15",
        "Genesis 1:2 uses 'Spirit' solely as poetic weather slang for a storm",
      ],
      correctIndex: 2,
      explanation:
        "Tracing pneumatology canonically reveals total Trinitarian unity: one personal Spirit moving from Creation to Tabernacle to Incarnation to Pentecost to Resurrection adoption.",
      kind: "hermeneutics",
      connectionRef: "Joel 2:28–29",
    },
  },

  // 302
  "adv-w6-canon-ecclesiology": {
    canonicalThread: {
      arcTitle: "Qāhāl to Ekklēsia: One Beloved Bride",
      nodes: [
        {
          ref: "Exod 19:5–6",
          stage: "Sinai Assembly (Qāhāl)",
          summary:
            "God constitutes Israel as His treasured possession, kingdom of priests, and holy nation.",
        },
        {
          ref: "Eph 5:25–32",
          stage: "Purified Bride",
          summary:
            "Christ gives Himself up to cleanse and cherish the church as His radiant bride.",
        },
        {
          ref: "1 Pet 2:9–10",
          stage: "Shared Covenant Titles",
          summary:
            "Israel's Sinai titles flow seamlessly onto the gathered multinational community of Messiah.",
        },
        {
          ref: "Rev 21:9–14",
          stage: "United City-Bride",
          summary:
            "Twelve tribal gates rest upon twelve apostolic foundations—one indivisible covenant people forever.",
          isCurrent: true,
        },
      ],
    },
    movements: [
      {
        label: "Exodus 19: Treasured Possession & Holy Nation",
        fulfillmentTag: "1 Pet 2:9",
        tone: "emerald",
        bookCode: "EXO",
        chapter: 19,
        startVerse: 5,
        endVerse: 6,
      },
      {
        label: "Ephesians 5: Self-Giving Love for the Bride",
        fulfillmentTag: "Gen 2:24 · Hos 2:19",
        tone: "navy",
        bookCode: "EPH",
        chapter: 5,
        startVerse: 25,
        endVerse: 32,
      },
      {
        label: "Revelation 21: One Bride, Tribes & Apostles Joined",
        fulfillmentTag: "Eph 2:20 · Ezek 48:31",
        tone: "gold",
        bookCode: "REV",
        chapter: 21,
        startVerse: 9,
        endVerse: 14,
      },
    ],
    cultureContrast: {
      cultureLabel: "Hyper-Individualism & Two-Wall Division",
      cultureView:
        "Modern consumer religion treats church as an optional solo podcast or divided clubs split permanently along ethnic and historical lines.",
      scriptureLabel: "Qāhāl = Ekklēsia, One Civic Embassy & Bride",
      scriptureSubversion:
        "The LXX translated Israel's assembly (qāhāl) as ekklēsia—the exact NT word for 'church.' In Rev 21:12–14, Israel's 12 gates stand inseparably atop the Lamb's 12 apostolic foundations: one radiant Bride.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Context Check: Which linguistic AND architectural link across Exod 19, Eph 5, and Rev 21 refutes both 'solo Christianity' and splitting God's people into two permanently separate families?",
      options: [
        "Ekklēsia meant a private solo reader studying scrolls away from the city",
        "Ephesians 5:25 calls individual believers—not the church—to become separate brides",
        "Revelation 21 builds an outer wall dividing Israel's gates away from the apostles' city",
        "The LXX uses ekklēsia to translate Israel's qāhāl, and Rev 21:12–14 unites Israel's 12 gates with Jesus' 12 apostolic foundations inside ONE radiant Bride-City loved by Christ",
      ],
      correctIndex: 3,
      explanation:
        "Scripture knows no detached bricks or rival brides. God's covenant purpose from Sinai through Calvary into New Jerusalem gathers one unified, cleansed community.",
      kind: "hermeneutics",
      connectionRef: "Eph 2:19–22",
    },
  },

  // 303
  "adv-w6-capstone-300": {
    canonicalThread: {
      arcTitle: "The Unbroken Thread: From Serpent-Curse to Doxology",
      nodes: [
        {
          ref: "Gen 3:14–15",
          stage: "First Gospel Whisper",
          summary:
            "Curse strikes creation, yet the woman's seed vows to crush the serpent's head at the cost of a bruised heel.",
        },
        {
          ref: "Rom 11:33–36",
          stage: "Theological Doxology",
          summary:
            "Deep theology ends in worship: 'From Him, through Him, and to Him are all things.'",
          isCurrent: true,
        },
        {
          ref: "Rev 22:1–5",
          stage: "Complete Reversal",
          summary:
            "Every curse ends, the Tree of Life stands open, and redeemed servants behold God's face forever.",
        },
      ],
    },
    movements: [
      {
        label: "Genesis 3: Bruised Heel & Crushed Serpent",
        fulfillmentTag: "Rom 16:20 · Rev 12:9",
        tone: "terracotta",
        bookCode: "GEN",
        chapter: 3,
        startVerse: 14,
        endVerse: 15,
      },
      {
        label: "Romans 11: From Him, Through Him, To Him",
        fulfillmentTag: "Isa 40:13 · Job 41:11",
        tone: "navy",
        bookCode: "ROM",
        chapter: 11,
        startVerse: 33,
        endVerse: 36,
      },
      {
        label: "Revelation 22: Zero Curse & Seeing His Face",
        fulfillmentTag: "Gen 3:24 (reversed) · Exod 33:20",
        tone: "gold",
        bookCode: "REV",
        chapter: 22,
        startVerse: 1,
        endVerse: 5,
      },
    ],
    cultureContrast: {
      cultureLabel: "Knowledge Without Worship & Despair Without End",
      cultureView:
        "Academic pride turns Scripture study into dry trivia or cynical debate, while secular despair assumes human history ends in entropic silence with no final healing.",
      scriptureLabel: "Theology That Climaxes in Face-to-Face Doxology",
      scriptureSubversion:
        "Over 1,500 years, 40+ authors, 3 languages, and 3 continents trace one unbroken love story—whose grandest study always erupts in humble awe ('To Him be glory forever!') and longing to see His face.",
    },
    hermeneuticsQuestion: {
      prompt:
        "Graduation Check: Across all 303 lessons of the Advanced Track, what final guardrail in Romans 11:33–36 measures whether deep biblical theology is doing its true work in your life?",
      options: [
        "Feeling superior to beginners who have not yet studied Hebrew or typology",
        "True theology never terminates in smug intellect—it humbles the mind before God's wisdom and erupts into worship ('from Him, through Him, and to Him are all things'), anchoring hope in Rev 22's face-to-face grace",
        "Treating Genesis 3:15 and Revelation 22:3 as disconnected fables from rival eras",
        "Stopping Scripture reading altogether once the 66-book arc has been charted once",
      ],
      correctIndex: 1,
      explanation:
        "Every preposition in Rom 11:36 bows the knee: Source (from Him), Sustainer (through Him), Goal (to Him). Rightly reading Genesis 3 through Revelation 22 turns deep study into lifelong wonder and joyful mission.",
      kind: "hermeneutics",
      connectionRef: "Rom 16:20",
    },
  },
};
