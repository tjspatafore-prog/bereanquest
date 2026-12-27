import type { BeginnerReadingGuide } from "./types";

export const BEGINNER_GUIDES_PART_4: Record<string, BeginnerReadingGuide> = {
  "beg-62-pentecost": {
    beforeYouRead:
      "Listen for how a sudden sound like wind turns a quiet room of waiting friends into a megaphone heard in over a dozen languages.",
    beats: [
      {
        title: "Wind, Fire, and Languages",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Pentecost was already a harvest festival that packed Jerusalem with Jewish pilgrims—meaning God chose the busiest weekend of the year to launch His Spirit-filled family.",
        },
      },
      {
        title: "Every Nation Hears",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          7: "Amazed Crowd",
          8: "Amazed Crowd",
        },
        callout: {
          kind: "insight",
          label: "Take a Closer Look",
          text: "The miracle wasn't confusing noise—every single visitor recognized their own hometown accent telling them about God's wonders.",
        },
        quickCheck: {
          question: "Why were the visitors in Jerusalem so shocked?",
          options: [
            "The apostles were shouting in Latin from the temple roof",
            "Galileans were speaking each visitor's native language clearly",
            "A rainstorm silenced the entire city square",
          ],
          correctIndex: 1,
          feedback:
            "Spot on! Ordinary Galileans suddenly spoke fluent hometown languages so everyone could hear God's good news.",
        },
      },
      {
        title: "Wonder and Mockery",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 9,
        endVerse: 13,
        dialogueMode: true,
        speakerOverrides: {
          11: "Amazed Crowd",
          12: "Amazed Crowd",
          13: "Mockers",
        },
        callout: {
          kind: "insight",
          label: "Babel in Reverse",
          text: "Back in Genesis 11, human pride scrambled people's languages; here, God's Spirit speaks every language to pull scattered nations back together.",
        },
      },
      {
        title: "Cut to the Heart",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 36,
        endVerse: 37,
        dialogueMode: true,
        speakerOverrides: {
          36: "Peter",
          37: "The Crowd",
        },
        callout: {
          kind: "insight",
          label: "Real Conviction",
          text: "The same Peter who hid in fear weeks earlier now stands tall and speaks straight to the crowd's conscience—and instead of getting angry, they ask how to start over.",
        },
      },
      {
        title: "Three Thousand Welcome Home",
        bookCode: "ACT",
        chapter: 2,
        startVerse: 38,
        endVerse: 41,
        dialogueMode: true,
        speakerOverrides: {
          38: "Peter",
          39: "Peter",
          40: "Peter",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Even for a crowd that helped reject Jesus, God's first offer is forgiveness and His own Spirit—a promise stretched wide for their kids and for people far off, including us.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ACT",
      chapter: 2,
      verse: 39,
      label: "Acts 2:39",
      whyItMatters:
        "This single sentence proves Pentecost wasn't just a one-day firework—God promised the exact same welcome and Spirit to every generation and every corner of the map.",
    },
    inlineWords: [
      {
        match: "Pentecost",
        term: "Pentecost",
        definition:
          "A joyful Jewish harvest festival held fifty days after Passover, which brought travelers from across the Roman world into Jerusalem.",
      },
      {
        match: "Holy Spirit",
        strongs: "G4151",
        term: "Holy Spirit",
        definition:
          "God's own personal presence and breath living inside believers to guide, comfort, and give them courage.",
      },
      {
        match: "Repent",
        strongs: "G3340",
        term: "Repent",
        definition:
          "To change your mind and direction—turning away from going your own way and turning gladly toward Jesus.",
      },
    ],
  },

  "beg-63-damascus-road": {
    beforeYouRead:
      "Watch what happens when Jesus steps right into the path of the most dangerous enemy the early church had—and calls a nervous local believer to welcome him as family.",
    beats: [
      {
        title: "Blinding Light on the Road",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Damascus sat roughly 135 miles northeast of Jerusalem—a six-day walk that shows just how fiercely determined Saul was to hunt down followers of Jesus.",
        },
      },
      {
        title: "Why Do You Persecute Me?",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 4,
        endVerse: 6,
        dialogueMode: true,
        speakerOverrides: {
          4: "Jesus",
          5: "Saul & Jesus",
          6: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Take a Closer Look",
          text: "Jesus doesn't ask why Saul is hurting His church—He asks why Saul is hurting Me, showing how deeply Jesus feels every blow aimed at His people.",
        },
      },
      {
        title: "Led Into the City",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 7,
        endVerse: 9,
        callout: {
          kind: "insight",
          label: "A Quiet Reset",
          text: "The fierce hunter who planned to march believers in chains ends up helpless, silent, and led by the hand through the very gates he came to raid.",
        },
        quickCheck: {
          question: "How long was Saul unable to see after the flash of light?",
          options: [
            "Until sunset that same evening",
            "Seven full days",
            "Three days, without eating or drinking",
          ],
          correctIndex: 2,
          feedback:
            "Yes! For three blind, quiet days Saul neither ate nor drank—plenty of time to rethink everything he thought he knew about Jesus.",
        },
      },
      {
        title: "The Lord Calls Ananias",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 10,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          10: "Jesus & Ananias",
          11: "Jesus",
          12: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "God Knows the Address",
          text: "Jesus sends Ananias to an exact house on Straight Street—reminding us He notices both the praying newcomer and the ordinary disciple willing to visit him.",
        },
      },
      {
        title: "Ananias’ Honest Pushback",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          13: "Ananias",
          14: "Ananias",
          15: "Jesus",
          16: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Room for Real Questions",
          text: "Ananias doesn't hide his fear—he tells Jesus exactly why Saul terrifies him, and Jesus responds with a steady, reassuring glimpse of His bigger plan.",
        },
      },
      {
        title: "“Brother Saul”",
        bookCode: "ACT",
        chapter: 9,
        startVerse: 17,
        endVerse: 19,
        dialogueMode: true,
        speakerOverrides: {
          17: "Ananias",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "The very first human word spoken over a blinded enemy is 'Brother'—because God's grace never leaves anyone half-forgiven or stuck outside the family.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ACT",
      chapter: 9,
      verse: 15,
      label: "Acts 9:15",
      whyItMatters:
        "Before Saul did a single good deed for Jesus, God already named him a chosen instrument—proof that grace specializes in turning wrecked stories into rescue missions.",
    },
    inlineWords: [
      {
        match: "the Way",
        term: "the Way",
        definition:
          "One of the earliest nicknames for Jesus' followers, because trusting Him was a whole new way of walking through life.",
      },
      {
        match: "light",
        strongs: "G5457",
        term: "Light",
        definition:
          "Bright, unmistakable radiance—here the glory of the risen Jesus shining brighter than the midday sun.",
      },
      {
        match: "Brother",
        strongs: "G80",
        term: "Brother",
        definition:
          "A warm family title for a fellow believer, astonishing here because Ananias spoke it to his former persecutor.",
      },
    ],
  },

  "beg-64-peter-cornelius": {
    beforeYouRead:
      "Notice the moment Peter realizes God's promise is way bigger than his old borders—and how the Holy Spirit interrupts his sermon to prove it.",
    beats: [
      {
        title: "God Plays No Favorites",
        bookCode: "ACT",
        chapter: 10,
        startVerse: 34,
        endVerse: 37,
        dialogueMode: true,
        speakerOverrides: {
          34: "Peter",
          35: "Peter",
          36: "Peter",
          37: "Peter",
        },
        callout: {
          kind: "insight",
          label: "A Giant Breakthrough",
          text: "Stepping inside a Roman officer's home crossed a strict social line for Peter, yet he opens with joy: God welcomes people from every nation.",
        },
      },
      {
        title: "Eyewitnesses of the Risen Jesus",
        bookCode: "ACT",
        chapter: 10,
        startVerse: 38,
        endVerse: 41,
        dialogueMode: true,
        speakerOverrides: {
          38: "Peter",
          39: "Peter",
          40: "Peter",
          41: "Peter",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Peter mentions eating and drinking with Jesus after the resurrection to show this wasn't a ghost story or a dream—it was a living, physical reunion.",
        },
        quickCheck: {
          question: "What happened while Peter was still in the middle of his message?",
          options: [
            "Cornelius asked him to pause and come back tomorrow",
            "The Holy Spirit fell on everyone listening to him",
            "A messenger arrived from Jerusalem to end the meeting",
          ],
          correctIndex: 1,
          feedback:
            "Right on! God didn't even wait for Peter to finish his outline before pouring His Spirit on the whole room.",
        },
      },
      {
        title: "Interrupted by the Spirit",
        bookCode: "ACT",
        chapter: 10,
        startVerse: 42,
        endVerse: 45,
        dialogueMode: true,
        speakerOverrides: {
          42: "Peter",
          43: "Peter",
        },
        callout: {
          kind: "insight",
          label: "Shocking Generosity",
          text: "Peter's Jewish traveling companions stand amazed because God skipped every extra hoop and handed His Spirit straight to Gentile listeners.",
        },
      },
      {
        title: "Welcome to the Table",
        bookCode: "ACT",
        chapter: 10,
        startVerse: 46,
        endVerse: 48,
        dialogueMode: true,
        speakerOverrides: {
          47: "Peter",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "If God accepts someone, no human rule can keep them outside the door—His grace pulls every tribe and background up to the exact same table.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ACT",
      chapter: 10,
      verse: 34,
      label: "Acts 10:34",
      whyItMatters:
        "Peter's words shatter every excuse for looking down on outsiders—God sees straight to the heart and refuses to rank people by status, accent, or background.",
    },
    inlineWords: [
      {
        match: "favoritism",
        strongs: "G4381",
        term: "Favoritism",
        definition:
          "Judging or treating people better based on outer status, wealth, or background—something God never does.",
      },
      {
        match: "nation",
        strongs: "G1484",
        term: "Nation",
        definition:
          "Every people group, culture, and ethnic family on earth—not just one chosen corner of the map.",
      },
      {
        match: "forgiveness",
        term: "Forgiveness",
        definition:
          "Having the debt of your wrongs fully wiped away and released because of Jesus.",
      },
    ],
  },

  "beg-65-paul-silas-prison": {
    beforeYouRead:
      "Listen for the unexpected soundtrack floating out of a pitch-black prison cell at midnight—and see who ends up rescued before sunrise.",
    beats: [
      {
        title: "Beaten and Locked Inside",
        bookCode: "ACT",
        chapter: 16,
        startVerse: 22,
        endVerse: 24,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Roman wooden stocks clamped a prisoner's ankles far apart so they couldn't sit comfortably or roll over—especially miserable with freshly bruised backs.",
        },
      },
      {
        title: "Songs and an Earthquake",
        bookCode: "ACT",
        chapter: 16,
        startVerse: 25,
        endVerse: 27,
        callout: {
          kind: "insight",
          label: "Worship Before the Rescue",
          text: "Paul and Silas didn't wait for the chains to snap before praising God—their songs echoed out while their feet were still locked tight, and the other prisoners stayed listening.",
        },
        quickCheck: {
          question: "Why did Paul shout out to stop the jailer from hurting himself?",
          options: [
            "Because none of the prisoners had escaped after the doors opened",
            "Because the jailer was actually Paul's cousin from Tarsus",
            "Because Paul needed the jailer to unlock the stocks first",
          ],
          correctIndex: 0,
          feedback:
            "Exactly! Roman guards faced execution if prisoners escaped, so Paul reassured him immediately—every single person was still right there.",
        },
      },
      {
        title: "“We Are All Here!”",
        bookCode: "ACT",
        chapter: 16,
        startVerse: 28,
        endVerse: 31,
        dialogueMode: true,
        speakerOverrides: {
          28: "Paul",
          30: "Jailer",
          31: "Paul & Silas",
        },
        callout: {
          kind: "insight",
          label: "One Clear Answer",
          text: "When a trembling man asks the biggest question of his life, Paul doesn't hand him a ten-page checklist—he points him straight to trusting Jesus.",
        },
      },
      {
        title: "Washed Wounds, Full Table",
        bookCode: "ACT",
        chapter: 16,
        startVerse: 32,
        endVerse: 34,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Notice the total flip before dawn: the same hands that fastened Paul and Silas in stocks now gently wash their cuts, and a terrified guard sits laughing over a family meal in God's joy.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ACT",
      chapter: 16,
      verse: 31,
      label: "Acts 16:31",
      whyItMatters:
        "In one breathtaking sentence, salvation is made simple enough for a panicked midnight jailer—and anyone reading today—to grasp and receive right away.",
    },
    inlineWords: [
      {
        match: "singing hymns",
        strongs: "G5214",
        term: "Singing hymns",
        definition:
          "Lifting songs of grateful praise straight to God—even when your body aches and the room is completely dark.",
      },
      {
        match: "saved",
        strongs: "G4982",
        term: "Saved",
        definition:
          "Rescued, forgiven, and made whole by God—brought safely out of sin and fear into His family.",
      },
      {
        match: "household",
        term: "Household",
        definition:
          "Everyone living under one roof, including family members and helpers—showing how God's peace ripples outward.",
      },
    ],
  },

  "beg-69-galatians-5": {
    beforeYouRead:
      "Compare the two lists Paul lays side by side—one noisy and exhausting, the other growing quietly like ripe fruit on a healthy tree.",
    beats: [
      {
        title: "The Tug-of-War Inside",
        bookCode: "GAL",
        chapter: 5,
        startVerse: 16,
        endVerse: 18,
        callout: {
          kind: "insight",
          label: "Walk, Don't Sprint",
          text: "Paul describes life with God as steady walking—small daily steps listening to the Spirit rather than gritting your teeth and hoping you won't slip.",
        },
      },
      {
        title: "What Ruins Community",
        bookCode: "GAL",
        chapter: 5,
        startVerse: 19,
        endVerse: 21,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Notice how many items on this warning list—hatred, discord, jealousy, rage, divisions—are everyday relationship-breakers, not just wild scandals.",
        },
        quickCheck: {
          question: "Why does Paul call the Spirit's qualities 'fruit' instead of 'rules'?",
          options: [
            "Because they only show up during harvest festivals",
            "Because Christians are supposed to pick just one favorite quality",
            "Because they grow naturally from staying connected to God's Spirit",
          ],
          correctIndex: 2,
          feedback:
            "That's it! You can't staple apples onto a dry branch—real love, peace, and kindness ripen steadily as you stay close to the Spirit.",
        },
      },
      {
        title: "Nine Flavors, One Fruit",
        bookCode: "GAL",
        chapter: 5,
        startVerse: 22,
        endVerse: 26,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God uses the singular word 'fruit' because all nine traits grow together as one portrait of Jesus—and He patiently nurtures them inside us without shaming us into perfection.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "GAL",
      chapter: 5,
      verse: 22,
      label: "Galatians 5:22",
      whyItMatters:
        "This unforgettable verse gives you a gentle compass: whenever you wonder what God's Spirit is up to in your life, look for love, joy, peace, patience, and kindness starting to sprout.",
    },
    inlineWords: [
      {
        match: "Spirit",
        strongs: "G4151",
        term: "Spirit",
        definition:
          "God's own active presence living inside His people to nudge, steady, and reshape them from within.",
      },
      {
        match: "fruit",
        strongs: "G2590",
        term: "Fruit",
        definition:
          "The natural, visible harvest that grows out of a healthy life rooted in God—rather than forced pretending.",
      },
      {
        match: "self-control",
        term: "Self-control",
        definition:
          "God-given steadiness that lets you pause and choose wisely instead of being bossed around by every impulse.",
      },
    ],
  },

  "beg-68-1cor-13": {
    beforeYouRead:
      "Read this famous chapter not as wedding poetry, but as a loving gut-check for a gifted church that forgot how to be kind to one another.",
    beats: [
      {
        title: "Talent Without Love",
        bookCode: "1CO",
        chapter: 13,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "insight",
          label: "Noise vs. Music",
          text: "Even dazzling speaking, deep insight, or dramatic sacrifices turn into hollow clanging if there's no real love holding them together.",
        },
      },
      {
        title: "What Love Actually Does",
        bookCode: "1CO",
        chapter: 13,
        startVerse: 4,
        endVerse: 7,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In Paul's Greek, love here isn't a fuzzy feeling—every phrase describes active choices, like staying patient, refusing to keep score, and showing up again.",
        },
        quickCheck: {
          question: "Of faith, hope, and love, which one does Paul call the greatest?",
          options: [
            "Hope, because it pictures the future",
            "Love, because it lasts forever and mirrors God's own heart",
            "Faith, because it moves mountains",
          ],
          correctIndex: 1,
          feedback:
            "Yes! One day we'll see Jesus face to face and won't need faith in the dark—yet love will keep burning bright forever.",
        },
      },
      {
        title: "When Gifts Step Aside",
        bookCode: "1CO",
        chapter: 13,
        startVerse: 8,
        endVerse: 10,
        callout: {
          kind: "insight",
          label: "Built to Last",
          text: "Spiritual gifts are like candles that guide us through the night—wonderful for now, yet gladly set aside once the morning sun rises.",
        },
      },
      {
        title: "Face to Face at Last",
        bookCode: "1CO",
        chapter: 13,
        startVerse: 11,
        endVerse: 13,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Right now our view can feel blurry like an old metal mirror, yet God already knows us completely—and promises a day when we'll see His loving face in crystal clarity.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1CO",
      chapter: 13,
      verse: 13,
      label: "1 Corinthians 13:13",
      whyItMatters:
        "When life feels noisy and complicated, Paul boils everything down to three unshakable anchors—faith, hope, and love—with love shining brightest of all.",
    },
    inlineWords: [
      {
        match: "love",
        strongs: "G26",
        term: "Love",
        definition:
          "Selfless, faithful commitment that chooses the real good of another person—the exact way Jesus loves us.",
      },
      {
        match: "mirror",
        term: "Mirror",
        definition:
          "Ancient Corinthian mirrors were polished bronze discs that gave a dim, fuzzy reflection—very different from clear glass today.",
      },
      {
        match: "hope",
        strongs: "G1680",
        term: "Hope",
        definition:
          "Confident expectation resting on God's promises, not nervous wishful thinking.",
      },
    ],
  },

  "beg-66-romans-5": {
    beforeYouRead:
      "Notice the exact moment in history—and in our own mess—when Christ stepped in to rescue us.",
    beats: [
      {
        title: "Peace and Stubborn Hope",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 1,
        endVerse: 5,
        callout: {
          kind: "insight",
          label: "Built Through Pressure",
          text: "Paul isn't pretending hard days feel fun—he's celebrating that God refuses to waste them, using tough stretches to forge sturdy character and disappointment-proof hope.",
        },
      },
      {
        title: "While We Were Still Sinners",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 6,
        endVerse: 8,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Most human rescues wait until someone earns it or says sorry—yet Paul highlights that Christ died at the exact moment we were powerless and running the other way.",
        },
        quickCheck: {
          question: "According to Romans 5:8, when did Christ die for us?",
          options: [
            "While we were still sinners",
            "Right after we fixed our worst habits",
            "Only once we promised never to fail again",
          ],
          correctIndex: 0,
          feedback:
            "Exactly right! Because Jesus loved us at our absolute worst, you never have to panic that one bad day could make Him stop loving you.",
        },
      },
      {
        title: "Enemies Turned Family",
        bookCode: "ROM",
        chapter: 5,
        startVerse: 9,
        endVerse: 11,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God didn't just declare a grumpy ceasefire—He paid the entire cost to reconcile us, turning former outsiders into joyful friends who get to boast in His kindness.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ROM",
      chapter: 5,
      verse: 8,
      label: "Romans 5:8",
      whyItMatters:
        "If you ever wonder whether you need to clean yourself up before approaching God, this verse answers once and for all: He proved His love while we were still messy.",
    },
    inlineWords: [
      {
        match: "peace",
        strongs: "G1515",
        term: "Peace",
        definition:
          "Whole, settled harmony with God—knowing the war is over and you are warmly welcomed home.",
      },
      {
        match: "love",
        strongs: "G26",
        term: "Love",
        definition:
          "God's generous, self-giving affection that moves toward people even before they love Him back.",
      },
      {
        match: "reconciled",
        term: "Reconciled",
        definition:
          "Brought all the way back from broken distance into warm, restored friendship.",
      },
    ],
  },

  "beg-67-romans-8": {
    beforeYouRead:
      "Read the opening line and the closing line back to back—from 'no condemnation' to 'cannot separate'—and let your shoulders drop with relief.",
    beats: [
      {
        title: "No Condemnation Left",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "insight",
          label: "Case Closed",
          text: "Condemnation is a courtroom verdict declaring someone guilty with no way out—and Paul announces that in Christ Jesus, that verdict has been torn up for good.",
        },
      },
      {
        title: "Who Can Accuse You?",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 31,
        endVerse: 34,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Paul fires off four courtroom questions in a row to dare fear to bring a charge—because the very Judge who could sentence us is the One who gave His own Son to clear our name.",
        },
        quickCheck: {
          question: "According to Romans 8:34, what is Jesus doing right now at God's right hand?",
          options: [
            "Keeping a tally of every mistake believers make",
            "Waiting impatiently for people to earn His approval",
            "Interceding—actively speaking up—for us",
          ],
          correctIndex: 2,
          feedback:
            "What a relief! Right this second, the risen Jesus is actively standing up for you before the Father.",
        },
      },
      {
        title: "Nothing Can Separate Us",
        bookCode: "ROM",
        chapter: 8,
        startVerse: 35,
        endVerse: 39,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Paul sweeps from death and angels to the worst fears of tomorrow just to make one joyful promise: God's grip on you is unbreakable, even when life feels fragile.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ROM",
      chapter: 8,
      verse: 39,
      label: "Romans 8:39",
      whyItMatters:
        "No height, depth, disaster, or dark thought has enough power to pry you loose from the love of God in Christ Jesus.",
    },
    inlineWords: [
      {
        match: "condemnation",
        strongs: "G2631",
        term: "Condemnation",
        definition:
          "A final guilty sentence that hangs over your head—completely wiped away for everyone safe in Christ.",
      },
      {
        match: "interceding",
        term: "Interceding",
        definition:
          "Stepping in to pray, plead, and speak up on someone else's behalf—just as Jesus continually does for His people.",
      },
      {
        match: "love",
        strongs: "G26",
        term: "Love",
        definition:
          "God's fierce, loyal devotion that refuses to let go no matter what storms hit.",
      },
    ],
  },

  "beg-70-ephesians-2": {
    beforeYouRead:
      "Watch for the two tiny words in verse 4 that pivot this whole passage from total helplessness to jaw-dropping mercy.",
    beats: [
      {
        title: "Before the Turnaround",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "insight",
          label: "Everyone Starts Here",
          text: "Paul doesn't point fingers from a high pedestal—he says 'all of us' were stuck in the exact same boat, proving nobody gets into God's family by bragging.",
        },
      },
      {
        title: "“But God” Changes Everything",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 4,
        endVerse: 7,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In Greek, 'rich' normally describes kings overflowing with gold—Paul borrows it to picture a God whose mercy never runs low, no matter how deep our need.",
        },
        quickCheck: {
          question: "According to Ephesians 2:8–9, why is salvation given as a gift instead of earned by works?",
          options: [
            "Because God couldn't decide what price to charge",
            "So that no one can boast or take credit for saving themselves",
            "Because good works don't matter at all after you believe",
          ],
          correctIndex: 1,
          feedback:
            "Right! Salvation is a free gift so all the applause goes to God's mercy—and then good works flow naturally out of gratitude.",
        },
      },
      {
        title: "Free Gift, Crafted Purpose",
        bookCode: "EPH",
        chapter: 2,
        startVerse: 8,
        endVerse: 10,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God didn't just pull you out of trouble and walk away—He carefully shaped you like a master artist's poem, with joyful good works already lined up for your days.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EPH",
      chapter: 2,
      verse: 8,
      label: "Ephesians 2:8",
      whyItMatters:
        "This verse lifts the crushing weight of trying to earn God's smile—you are rescued by free grace through simple trust, never by racking up points.",
    },
    inlineWords: [
      {
        match: "mercy",
        term: "Mercy",
        definition:
          "Warm compassion that sees someone completely stuck and chooses to rescue them instead of giving them what they deserve.",
      },
      {
        match: "grace",
        strongs: "G5485",
        term: "Grace",
        definition:
          "An unearned gift of kindness poured out freely by God simply because He loves to give.",
      },
      {
        match: "workmanship",
        strongs: "G4161",
        term: "Workmanship",
        definition:
          "A handcrafted creation—from the Greek word where we get 'poem'—showing God shapes each life with care and purpose.",
      },
    ],
  },

  "beg-71-philippians-4": {
    beforeYouRead:
      "Keep in mind where Paul sat while writing these words—chained under Roman guard—as he shares the secret to trading panic for calm.",
    beats: [
      {
        title: "Prayer Instead of Panic",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 4,
        endVerse: 7,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Philippi was a Roman military town, so readers immediately pictured an alert soldier standing watch when Paul promised God's peace would 'guard' their hearts.",
        },
      },
      {
        title: "What Fills Your Mind",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 8,
        endVerse: 10,
        callout: {
          kind: "insight",
          label: "Healthy Mental Diet",
          text: "Just like junk food wears out your body, replaying every worst-case scenario wears out your spirit—so Paul invites us to focus deliberately on what is true, kind, and good.",
        },
        quickCheck: {
          question: "What secret did Paul say he had learned in Philippians 4:11–12?",
          options: [
            "How to be content whether he had plenty or was hungry",
            "How to convince Roman guards to open his cell door",
            "How to avoid ever facing tough or humble seasons",
          ],
          correctIndex: 0,
          feedback:
            "Yes! That's the real context behind verse 13—Christ gives steady strength to stay joyful and grounded in every single circumstance.",
        },
      },
      {
        title: "Strength for Every Season",
        bookCode: "PHP",
        chapter: 4,
        startVerse: 11,
        endVerse: 13,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God never promises an easy, wrinkle-free road—He promises to stand right beside you and pour His quiet strength into both the feast days and the empty-pantry days.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "PHP",
      chapter: 4,
      verse: 7,
      label: "Philippians 4:7",
      whyItMatters:
        "You don't have to understand how everything will turn out before you rest—God's peace stands sentry over your thoughts while He handles the outcome.",
    },
    inlineWords: [
      {
        match: "peace",
        strongs: "G1515",
        term: "Peace",
        definition:
          "Deep, unshakable calm in your heart that comes from trusting God, even when circumstances stay loud.",
      },
      {
        match: "guard",
        strongs: "G5432",
        term: "Guard",
        definition:
          "To stand watch like a protective soldier keeping trouble outside the city gate—here protecting your heart and mind.",
      },
      {
        match: "content",
        term: "Content",
        definition:
          "Genuinely settled and satisfied in Christ, without needing everything outside you to be perfect first.",
      },
    ],
  },

  "beg-72-1john-light-love": {
    beforeYouRead:
      "Listen to the aging apostle John put God's entire character into two short, glowing three-word sentences: 'God is light' and 'God is love.'",
    beats: [
      {
        title: "Walking in Pure Light",
        bookCode: "1JN",
        chapter: 1,
        startVerse: 5,
        endVerse: 9,
        callout: {
          kind: "insight",
          label: "Safe to Be Honest",
          text: "Many people hide mistakes out of shame, yet John flips the script: stepping into God's bright light doesn't get you thrown out—it brings instant cleansing and relief.",
        },
      },
      {
        title: "God Is Love Itself",
        bookCode: "1JN",
        chapter: 4,
        startVerse: 7,
        endVerse: 9,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "John isn't saying love happens to be one of God's hobbies—he's saying every true spark of real love traces straight back to who God is at His very core.",
        },
        quickCheck: {
          question: "According to 1 John 4:10, where does true love actually begin?",
          options: [
            "With us trying harder to impress God",
            "With agreeing to hide our flaws from each other",
            "With God loving us first and sending His Son for us",
          ],
          correctIndex: 2,
          feedback:
            "Exactly! God always makes the first move—our love for others is simply the echo of being loved by Him first.",
        },
      },
      {
        title: "He Loved Us First",
        bookCode: "1JN",
        chapter: 4,
        startVerse: 10,
        endVerse: 12,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Pure holiness and overflowing warmth live side by side in God: zero darkness, zero fake hiding, and a cross-shaped love eager to forgive and shine through ordinary people like us.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1JN",
      chapter: 1,
      verse: 9,
      label: "1 John 1:9",
      whyItMatters:
        "Whenever you mess up, you don't have to hide in the dark—honestly telling God the truth meets a faithful, just Father who forgives and scrubs the slate clean.",
    },
    inlineWords: [
      {
        match: "light",
        strongs: "G5457",
        term: "Light",
        definition:
          "Pure goodness, truth, and honesty with zero hidden darkness—the clear radiance of God's character.",
      },
      {
        match: "confess",
        term: "Confess",
        definition:
          "To agree openly with God about what went wrong instead of making excuses or pretending it didn't happen.",
      },
      {
        match: "love",
        strongs: "G26",
        term: "Love",
        definition:
          "Generous, sacrificial care that gives freely without waiting to be paid back—the very heartbeat of God.",
      },
    ],
  },

  "beg-73-1john-5": {
    beforeYouRead:
      "Notice how often the word 'know' pops up here—John wants believers resting in calm certainty, not nervously guessing whether they belong to God.",
    beats: [
      {
        title: "Faith That Overcomes",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 1,
        endVerse: 5,
        callout: {
          kind: "insight",
          label: "Light Load",
          text: "God's commands stop feeling like crushing chores the moment you realize they come from a loving Father who wants to protect your joy, not steal it.",
        },
      },
      {
        title: "Three Witnesses Agree",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 6,
        endVerse: 9,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In biblical law, two or three witnesses sealed a case as true—so John points to Jesus' baptism ('water'), His cross ('blood'), and the living Spirit all testifying together.",
        },
        quickCheck: {
          question: "Why did John say he wrote these things in 1 John 5:13?",
          options: [
            "So believers would stay unsure until the end of life",
            "So those who believe in Jesus may know they have eternal life",
            "So churches would memorize a list of tough debates",
          ],
          correctIndex: 1,
          feedback:
            "Spot on! God isn't playing guessing games—if you have the Son, you already have eternal life, plain and simple.",
        },
      },
      {
        title: "Life Is in the Son",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 10,
        endVerse: 12,
        callout: {
          kind: "insight",
          label: "Simple Assurance",
          text: "Notice John doesn't make you pass a memory quiz to check your security—eternal life isn't a prize handed out separately from Jesus; it lives right inside Him.",
        },
      },
      {
        title: "Boldness to Ask",
        bookCode: "1JN",
        chapter: 5,
        startVerse: 13,
        endVerse: 15,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Knowing you belong to God changes how you pray: you don't knock timidly hoping He isn't busy—you speak openly as a loved child who knows your Father is listening closely.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1JN",
      chapter: 5,
      verse: 13,
      label: "1 John 5:13",
      whyItMatters:
        "You don't have to cross your fingers and hope you made the cut—God wrote this promise down in black and white so your heart can rest sure in Jesus.",
    },
    inlineWords: [
      {
        match: "overcomes",
        term: "Overcomes",
        definition:
          "Stays standing and wins through hard pressure—not by brute force, but by trusting Jesus.",
      },
      {
        match: "life",
        strongs: "G2222",
        term: "Life",
        definition:
          "Real, vibrant, never-ending life shared with God that starts the moment you trust His Son.",
      },
      {
        match: "confidence",
        strongs: "G3954",
        term: "Confidence",
        definition:
          "Warm, open boldness—speaking freely to God without fear of being brushed away.",
      },
    ],
  },

  "beg-e12-rev-1-vision": {
    beforeYouRead:
      "Picture an elderly apostle exiled alone on a rocky island—and watch the very first thing the blazing, glorified Jesus does when John collapses in awe.",
    beats: [
      {
        title: "A Trumpet Behind Him",
        bookCode: "REV",
        chapter: 1,
        startVerse: 9,
        endVerse: 11,
        dialogueMode: true,
        speakerOverrides: {
          11: "Risen Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Patmos was a small, windswept Aegean island where Rome sent exiles—proof that no ocean or locked border can keep Jesus from visiting His friends.",
        },
      },
      {
        title: "Eyes Like Blazing Fire",
        bookCode: "REV",
        chapter: 1,
        startVerse: 12,
        endVerse: 16,
        callout: {
          kind: "insight",
          label: "Walking Among Us",
          text: "Every vivid image—snow-white hair, blazing eyes, face bright as the sun—shows a majestic King who still chooses to stand right in the middle of His seven ordinary churches.",
        },
        quickCheck: {
          question: "What was the very first thing Jesus said after placing His right hand on trembling John?",
          options: [
            "“Do not be afraid.”",
            "“Why did you fall asleep on Patmos?”",
            "“Stand back and wait for the angels.”",
          ],
          correctIndex: 0,
          feedback:
            "Yes! Before sharing a single mystery about the future, Jesus calmed His overwhelmed friend with His familiar, tender peace.",
        },
      },
      {
        title: "“Do Not Be Afraid”",
        bookCode: "REV",
        chapter: 1,
        startVerse: 17,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          17: "Risen Jesus",
          18: "Risen Jesus",
        },
        callout: {
          kind: "insight",
          label: "Keys in His Hand",
          text: "Holding the keys means total authority—death isn't a runaway monster anymore because Jesus already walked through the grave and locked it from the outside.",
        },
      },
      {
        title: "Mystery of the Lampstands",
        bookCode: "REV",
        chapter: 1,
        startVerse: 19,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          19: "Risen Jesus",
          20: "Risen Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Revelation can sound intense at first, yet it opens with a comforting truth: the radiant King of the universe is the same gentle friend who reaches out, steadies trembling shoulders, and stays alive forever.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "REV",
      chapter: 1,
      verse: 18,
      label: "Revelation 1:18",
      whyItMatters:
        "If death ever scares you, let these words anchor your heart: Jesus already beat it, lives forever, and personally holds the keys.",
    },
    inlineWords: [
      {
        match: "Patmos",
        term: "Patmos",
        definition:
          "A lonely, rocky island off the coast of modern Turkey where John was banished for telling people about Jesus.",
      },
      {
        match: "lampstands",
        term: "Lampstands",
        definition:
          "Golden stands holding oil lamps—symbols of the seven churches shining God's light in a dark world.",
      },
      {
        match: "Hades",
        term: "Hades",
        definition:
          "The realm of the dead—completely under Jesus' control now that He holds its keys.",
      },
    ],
  },

  "beg-74-revelation-5": {
    beforeYouRead:
      "Listen for the surprise twist in heaven's throne room: an elder announces a mighty Lion, and when John turns to look, he sees a Lamb with scars.",
    beats: [
      {
        title: "The Sealed Scroll",
        bookCode: "REV",
        chapter: 5,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "Mighty Angel",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Seven seals meant a scroll was locked with absolute importance—John weeps because without someone worthy to open it, God's rescue plan for a broken world seemed stuck.",
        },
      },
      {
        title: "The Lion Who Is a Lamb",
        bookCode: "REV",
        chapter: 5,
        startVerse: 5,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          5: "One of the Elders",
        },
        callout: {
          kind: "insight",
          label: "Upside-Down Victory",
          text: "Every empire expects power to look like a roaring lion crushing rivals—yet Jesus wins history as a slain-yet-standing Lamb who overcame evil by laying down His own life.",
        },
        quickCheck: {
          question: "According to the new song in verse 9, why is the Lamb worthy to open the scroll?",
          options: [
            "Because He defeated Rome with a heavenly army of horses",
            "Because He built the tallest throne in Jerusalem",
            "Because He was slain and bought people from every nation for God",
          ],
          correctIndex: 2,
          feedback:
            "That's the heartbeat of heaven's song! Sacrificial love—never bullying power—earned Jesus the right to unfold all of history.",
        },
      },
      {
        title: "A Brand-New Song",
        bookCode: "REV",
        chapter: 5,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          9: "Creatures & Elders",
          10: "Creatures & Elders",
        },
        callout: {
          kind: "insight",
          label: "Prayers Like Perfume",
          text: "Those golden bowls of incense are the prayers of God's people—meaning not one whispered prayer you've ever offered gets lost on the floor.",
        },
      },
      {
        title: "Every Creature Joins In",
        bookCode: "REV",
        chapter: 5,
        startVerse: 11,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          12: "Millions of Angels",
          13: "Every Creature",
          14: "Four Living Creatures",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "When the news feels chaotic, picture this unstoppable choir: the throne isn't empty, the future isn't spinning wild, and the pierced hands of Jesus hold the entire story safely.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "REV",
      chapter: 5,
      verse: 9,
      label: "Revelation 5:9",
      whyItMatters:
        "Heaven's favorite song celebrates a love wide enough to buy back people from every tribe, language, and nation on earth.",
    },
    inlineWords: [
      {
        match: "scroll",
        term: "Scroll",
        definition:
          "A rolled-up document holding God's complete plan to rescue the world and set every wrong thing right.",
      },
      {
        match: "worthy",
        strongs: "G514",
        term: "Worthy",
        definition:
          "Truly deserving, qualified, and honorable enough for the job—a title only Jesus fulfills.",
      },
      {
        match: "Lamb",
        strongs: "G721",
        term: "Lamb",
        definition:
          "A tender picture of Jesus, who gave up His life like the Passover lamb to rescue and forgive us.",
      },
    ],
  },

  "beg-e12-rev-7-multitude": {
    beforeYouRead:
      "Zoom out past every discouragement to see God's promise to Abraham exploding into a joyful crowd too huge for anyone to count.",
    beats: [
      {
        title: "A Crowd Beyond Counting",
        bookCode: "REV",
        chapter: 7,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          10: "The Multitude",
          12: "Angels",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "People waved palm branches to celebrate rescue and joyful victory—echoing both Israel's Feast of Tabernacles and the day Jesus rode into Jerusalem.",
        },
      },
      {
        title: "White Robes and Shelter",
        bookCode: "REV",
        chapter: 7,
        startVerse: 13,
        endVerse: 15,
        dialogueMode: true,
        speakerOverrides: {
          13: "One of the Elders",
          14: "John & Elder",
          15: "One of the Elders",
        },
        callout: {
          kind: "insight",
          label: "Clean Through the Lamb",
          text: "Notice these robes aren't white because the crowd never stumbled—they're spotless because the blood of the Lamb washed every single stain away.",
        },
        quickCheck: {
          question: "Who serves as the shepherd leading the crowd to springs of living water?",
          options: [
            "One of the twenty-four elders",
            "The Lamb at the center of the throne",
            "John the apostle",
          ],
          correctIndex: 1,
          feedback:
            "How sweet is that twist? The Lamb Himself becomes the Shepherd, guiding His people gently past hunger, heat, and sorrow forever.",
        },
      },
      {
        title: "The Shepherd-Lamb",
        bookCode: "REV",
        chapter: 7,
        startVerse: 16,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          16: "One of the Elders",
          17: "One of the Elders",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God doesn't send an assistant with a box of tissues—He personally leans in, spreads His warm shelter overhead, and wipes every single tear away with His own hand.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "REV",
      chapter: 7,
      verse: 17,
      label: "Revelation 7:17",
      whyItMatters:
        "This single promise paints the gentlest finish line imaginable: fresh water, safe shelter, and God Himself erasing every last tear.",
    },
    inlineWords: [
      {
        match: "multitude",
        term: "Multitude",
        definition:
          "An enormous, overflowing crowd—far too big to number, made up of every nation and language praising together.",
      },
      {
        match: "tribulation",
        term: "Tribulation",
        definition:
          "Intense hardship, sorrow, and pressure—yet notice these believers came safely all the way out the other side.",
      },
      {
        match: "tabernacle",
        term: "Tabernacle",
        definition:
          "A sheltering tent of God's presence—showing He pitches His roof right over His people to keep them safe forever.",
      },
    ],
  },

  "beg-75-revelation-21": {
    beforeYouRead:
      "Feel the whole Bible come full circle—the God who started in a garden with humanity now moves straight into our neighborhood forever.",
    beats: [
      {
        title: "A New Heaven and Earth",
        bookCode: "REV",
        chapter: 21,
        startVerse: 1,
        endVerse: 2,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In the Bible, heaven doesn't mean drifting on clouds forever—God brings His holy city down so heaven and a healed, renewed earth unite into one breathtaking home.",
        },
      },
      {
        title: "God Moves In With Us",
        bookCode: "REV",
        chapter: 21,
        startVerse: 3,
        endVerse: 5,
        dialogueMode: true,
        speakerOverrides: {
          3: "Voice from the Throne",
          4: "Voice from the Throne",
          5: "God on the Throne",
        },
        callout: {
          kind: "insight",
          label: "Renewed, Not Trashed",
          text: "Notice God doesn't say 'I make all new things'—He says 'I make all things new,' healing and refreshing the very world He loved enough to rescue.",
        },
        quickCheck: {
          question: "What does God personally promise to remove in Revelation 21:4?",
          options: [
            "Every tear, death, mourning, crying, and pain",
            "Every memory of friendships we made on earth",
            "The need to speak or sing together",
          ],
          correctIndex: 0,
          feedback:
            "Yes! Everything that breaks our hearts today passes away for good, replaced by God's unbreakable presence.",
        },
      },
      {
        title: "Alpha and Omega Speaks",
        bookCode: "REV",
        chapter: 21,
        startVerse: 6,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          6: "God on the Throne",
          7: "God on the Throne",
          8: "God on the Throne",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God keeps evil firmly outside His healed city so nothing can ever hurt His children again—and meanwhile holds the spring of living water wide open, free to anyone who is thirsty.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "REV",
      chapter: 21,
      verse: 4,
      label: "Revelation 21:4",
      whyItMatters:
        "Every hospital visit, goodbye, and quiet ache has an expiration date—one day God Himself will wipe away every tear, and pain will become a closed chapter.",
    },
    inlineWords: [
      {
        match: "dwelling place",
        strongs: "G4633",
        term: "Dwelling place",
        definition:
          "Literally a tent or home—meaning God moves right in to live openly alongside His people forever.",
      },
      {
        match: "new",
        strongs: "G2537",
        term: "New",
        definition:
          "Fresh, restored, and sparkling in quality—not merely replaced, but lovingly made whole again.",
      },
      {
        match: "Alpha and the Omega",
        term: "Alpha and Omega",
        definition:
          "The first and last letters of the Greek alphabet—saying Jesus writes both page one and the final chapter of history.",
      },
    ],
  },

  "beg-e12-rev-22-river": {
    beforeYouRead:
      "Take a slow breath as you reach the final page of the whole Bible—and notice how Eden's river, tree, and open welcome return even brighter than before.",
    beats: [
      {
        title: "The Curse Is Broken",
        bookCode: "REV",
        chapter: 22,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Genesis 2 opened with a river and the tree of life, and Genesis 3 brought the curse—now Revelation 22 brings back both the river and the tree with the curse gone forever.",
        },
      },
      {
        title: "Face to Face Forever",
        bookCode: "REV",
        chapter: 22,
        startVerse: 4,
        endVerse: 5,
        callout: {
          kind: "insight",
          label: "No More Night",
          text: "For thousands of years people longed just to glimpse God's goodness from afar—here His family looks directly into His smiling face in light that never dims.",
        },
        quickCheck: {
          question: "How much does the water of life cost for anyone who is thirsty in verse 17?",
          options: [
            "A lifetime of spotless obedience",
            "Half of everything you own",
            "Nothing—it is offered to drink freely",
          ],
          correctIndex: 2,
          feedback:
            "That's the best ending imaginable! The final invitation in the entire Bible has zero price tag—just come and drink freely.",
        },
      },
      {
        title: "The Final Invitation",
        bookCode: "REV",
        chapter: 22,
        startVerse: 16,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          16: "Jesus",
          17: "Spirit & Bride",
          18: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "A Wide-Open Door",
          text: "Before closing the scroll, Jesus protects the truthfulness of His message and shouts out one last welcoming word: 'Come!'—anyone thirsty may drink freely.",
        },
      },
      {
        title: "Come, Lord Jesus!",
        bookCode: "REV",
        chapter: 22,
        startVerse: 19,
        endVerse: 21,
        dialogueMode: true,
        speakerOverrides: {
          19: "Jesus",
          20: "Jesus & John",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "The last breath of Scripture isn't a scolding finger—it's a blessing of pure grace wrapped around the promise that Jesus is coming soon to make everything bright.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "REV",
      chapter: 22,
      verse: 17,
      label: "Revelation 22:17",
      whyItMatters:
        "From Genesis 1 to the very last page, God's story ends with an outstretched hand inviting every thirsty heart to come and drink freely.",
    },
    inlineWords: [
      {
        match: "tree of life",
        term: "Tree of life",
        definition:
          "The gift of unending wholeness first glimpsed in Eden—now overflowing every month for the healing of the nations.",
      },
      {
        match: "Morning Star",
        term: "Morning Star",
        definition:
          "The bright star shining just before sunrise—a poetic name for Jesus promising that the night is almost over.",
      },
      {
        match: "grace",
        term: "Grace",
        definition:
          "God's undeserved kindness and steady favor—the very last blessing the Bible leaves ringing in your ears.",
      },
    ],
  },
};
