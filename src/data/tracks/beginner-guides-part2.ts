import type { BeginnerReadingGuide } from "./types";

export const BEGINNER_GUIDES_PART_2: Record<string, BeginnerReadingGuide> = {
  "beg-20-baby-moses": {
    beforeYouRead:
      "Watch how a mother's risky faith and a princess's soft heart quietly overturn a ruthless king's plans in a patch of river reeds.",
    beats: [
      {
        title: "Hidden Among the Reeds",
        bookCode: "EXO",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "The word for Moses' little papyrus basket is the exact same Hebrew word used for Noah's ark—whispering that God is starting another great rescue.",
        },
      },
      {
        title: "A Princess Hears a Cry",
        bookCode: "EXO",
        chapter: 2,
        startVerse: 5,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          5: "Narrator",
          6: "Pharaoh’s daughter",
          7: "Moses’ sister (Miriam)",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Pharaoh tried to crush the Hebrews out of fear, yet his own daughter's compassion cracks the palace door wide open.",
        },
        quickCheck: {
          question: "Who watched from a distance to see what would happen to the baby?",
          options: [
            "His older sister",
            "His father from Levi",
            "A palace guard",
          ],
          correctIndex: 0,
          feedback:
            "Yes! His sister stood by the river and bravely spoke up the moment Pharaoh's daughter opened the basket.",
        },
      },
      {
        title: "Drawn Out & Named",
        bookCode: "EXO",
        chapter: 2,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          8: "Pharaoh’s daughter",
          9: "Pharaoh’s daughter",
          10: "Pharaoh’s daughter",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God protects the helpless with astonishing irony—Pharaoh's palace ends up paying Moses' own mother to raise Israel's future rescuer.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 2,
      verse: 10,
      label: "Exodus 2:10",
      whyItMatters:
        "Drawn out of the Nile as a baby, Moses will one day be God's instrument to draw an entire nation out of slavery.",
    },
    inlineWords: [
      {
        match: "basket",
        strongs: "H8392",
        term: "Basket (tēḇāh)",
        definition:
          "The same Hebrew word translated 'ark' in Noah's story—a waterproof vessel built to carry life safely through dangerous waters.",
      },
      {
        match: "compassion",
        term: "Compassion",
        definition:
          "A deep, tender ache of pity that moves someone from simply noticing pain to stepping in and helping.",
      },
      {
        match: "Moses",
        strongs: "H4872",
        term: "Moses (Mōšeh)",
        definition:
          "A name sounding like the Hebrew phrase for 'to draw out,' echoing both his river rescue and his future calling.",
      },
    ],
  },

  "beg-21-burning-bush": {
    beforeYouRead:
      "Notice what happens when a burned-out shepherd pauses long enough to inspect a strange desert fire—and asks God for His name.",
    beats: [
      {
        title: "Fire That Won’t Burn Out",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          1: "Narrator",
          2: "Narrator",
          3: "Moses",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Horeb is another name for Mount Sinai—the very mountain where Moses will later receive the Ten Commandments with the freed nation.",
        },
      },
      {
        title: "Sandals Off on Holy Ground",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 4,
        endVerse: 6,
        dialogueMode: true,
        speakerOverrides: {
          4: "God & Moses",
          5: "God",
          6: "God",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Nothing about desert dirt is magical—it becomes holy ground purely because the living God shows up there.",
        },
        quickCheck: {
          question: "Why did God tell Moses to take off his sandals?",
          options: [
            "The desert sand was too hot",
            "The place where he stood was holy ground",
            "It was a Midianite shepherd custom",
          ],
          correctIndex: 1,
          feedback:
            "Right! God's presence turned an ordinary patch of wilderness into sacred ground worthy of awe and respect.",
        },
      },
      {
        title: "I Have Heard Their Cry",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 7,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          7: "The LORD",
          8: "The LORD",
          9: "The LORD",
          10: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Hear the warmth in verse 7: 'I have seen… I have heard… I am aware.' God never stays numb to human suffering.",
        },
      },
      {
        title: "The Great ‘I AM’",
        bookCode: "EXO",
        chapter: 3,
        startVerse: 11,
        endVerse: 15,
        dialogueMode: true,
        speakerOverrides: {
          11: "Moses",
          12: "God",
          13: "Moses",
          14: "God",
          15: "God",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "When Moses feels tiny and asks 'Who am I?', God doesn't flatter him—He promises something infinitely better: 'I will surely be with you.'",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 3,
      verse: 14,
      label: "Exodus 3:14",
      whyItMatters:
        "God reveals Himself as the self-existent, ever-present 'I AM'—the One who never fades, never changes, and always shows up for His people.",
    },
    inlineWords: [
      {
        match: "holy ground",
        term: "Holy Ground",
        definition:
          "Ordinary earth set apart and made sacred simply because God chooses to make His presence known there.",
      },
      {
        match: "I AM",
        strongs: "H1961",
        term: "I AM (hāyāh)",
        definition:
          "Built on the Hebrew verb 'to be,' it tells Israel that God always exists and will always be faithfully present with them.",
      },
      {
        match: "LORD",
        strongs: "H3068",
        term: "LORD (YHWH)",
        definition:
          "Printed in small caps in English Bibles, this is God's personal covenant name—connected to 'I AM' and used for His loyal family.",
      },
    ],
  },

  "beg-22-passover-lamb": {
    beforeYouRead:
      "Pay close attention to what saves every family on this unforgettable night: not who they are, but what covers their doorframe.",
    beats: [
      {
        title: "A Brand-New Calendar",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Passover resets Israel's whole calendar to Month 1—meaning rescue by God becomes the true starting line of their story.",
        },
      },
      {
        title: "Blood on the Doorframe",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 5,
        endVerse: 7,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Each lamb had to be unblemished and young—costing real value—and its blood marked the home as safely sheltered.",
        },
        quickCheck: {
          question: "Where did each family place the blood of the Passover lamb?",
          options: [
            "On their sandals and traveling staffs",
            "On the stone floor beside the table",
            "On the sides and tops of their doorframes",
          ],
          correctIndex: 2,
          feedback:
            "Spot on! Putting the blood visibly on the doorframe marked every house inside as under God's protection.",
        },
      },
      {
        title: "Roasted Bread & Bitter Herbs",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 8,
        endVerse: 10,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Unleavened bread didn't wait for yeast to rise, and bitter herbs kept the ache of slavery fresh—so nobody forgot what freedom cost.",
        },
      },
      {
        title: "Ready to Walk Free",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 11,
        endVerse: 14,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Inside the house, safety didn't depend on being flawless—only on trusting beneath the lamb's blood, a picture pointing straight ahead to Jesus.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 12,
      verse: 13,
      label: "Exodus 12:13",
      whyItMatters:
        "This single promise captures the heart of the gospel: when God sees the blood of the lamb, judgment passes over and life is spared.",
    },
    inlineWords: [
      {
        match: "unblemished",
        term: "Unblemished",
        definition:
          "Completely healthy and without defect or injury—showing that the offering given to God should be the very best, not leftovers.",
      },
      {
        match: "blood",
        strongs: "H1818",
        term: "Blood (dām)",
        definition:
          "In the Bible, blood represents life itself; here, the lamb's life stands in as a protective sign over the whole household.",
      },
      {
        match: "Passover",
        strongs: "H6453",
        term: "Passover (pesaḥ)",
        definition:
          "The great rescue meal remembering the night God shielded Israel's homes and spared them from the plague on Egypt.",
      },
    ],
  },

  "beg-23-red-sea": {
    beforeYouRead:
      "Trapped between charging chariots and deep sea water, watch how God answers panic with a calm command—and an impossible highway.",
    beats: [
      {
        title: "Stand Still & Watch",
        bookCode: "EXO",
        chapter: 14,
        startVerse: 13,
        endVerse: 15,
        dialogueMode: true,
        speakerOverrides: {
          13: "Moses",
          14: "Moses",
          15: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "First comes stillness of heart ('the LORD will fight for you'), then comes motion ('tell the Israelites to go forward').",
        },
      },
      {
        title: "Raise the Staff",
        bookCode: "EXO",
        chapter: 14,
        startVerse: 16,
        endVerse: 18,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Dry ground popping up out of deep waters echoes Genesis 1—God is doing a brand-new creation miracle to birth a free nation.",
        },
        quickCheck: {
          question: "What did God tell Moses to lift and stretch out over the sea?",
          options: [
            "His staff and his hand",
            "A burning torch from camp",
            "Two stone tablets",
          ],
          correctIndex: 0,
          feedback:
            "Exactly right! That simple shepherd's staff became the sign that God Himself was splitting the waters wide open.",
        },
      },
      {
        title: "Walls of Water",
        bookCode: "EXO",
        chapter: 14,
        startVerse: 19,
        endVerse: 22,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "The cloud moved behind Israel as a glowing shield—darkness toward their enemies, light toward God's people all night long.",
        },
      },
      {
        title: "Chariots in Confusion",
        bookCode: "EXO",
        chapter: 14,
        startVerse: 23,
        endVerse: 26,
        dialogueMode: true,
        speakerOverrides: {
          23: "Narrator",
          24: "Narrator",
          25: "Egyptians",
          26: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Even Egypt's elite soldiers realize the truth too late: 'the LORD is fighting for them against Egypt!'",
        },
      },
      {
        title: "Safe on the Other Shore",
        bookCode: "EXO",
        chapter: 14,
        startVerse: 27,
        endVerse: 31,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "When every road looks sealed shut, God is never out of options—He turns dead ends into dry-ground highways of rescue.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 14,
      verse: 14,
      label: "Exodus 14:14",
      whyItMatters:
        "Before we ever lift a finger to rescue ourselves, God promises to step onto the battlefield on behalf of His helpless people.",
    },
    inlineWords: [
      {
        match: "salvation",
        strongs: "H3444",
        term: "Salvation (yəšûʿāh)",
        definition:
          "Rescue, deliverance, and victory—a Hebrew word from the same root as the name Joshua and, later, Jesus.",
      },
      {
        match: "still",
        term: "Be Still",
        definition:
          "Not giving up in apathy, but letting go of frantic panic so you can actually watch God work.",
      },
      {
        match: "sea",
        strongs: "H3220",
        term: "Sea (yām)",
        definition:
          "In ancient stories, deep sea waters often represented chaos and danger—so splitting the sea shows God rules over everything.",
      },
    ],
  },

  "beg-24-manna-wilderness": {
    beforeYouRead:
      "Listen to how quickly Israel forgets miracles when their stomachs rumble—and marvel at how patiently God answers with breakfast from the sky.",
    beats: [
      {
        title: "Hungry & Homesick",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Fear makes memory fuzzy: in Egypt they were beaten slaves, yet hunger made slavery sound like a buffet.",
        },
      },
      {
        title: "Bread from Heaven",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 4,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          4: "The LORD",
          5: "The LORD",
          6: "Moses & Aaron",
          7: "Moses & Aaron",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Gathering just enough for today trained Israel to stop hoarding—the very trust Jesus later echoes in 'Give us today our daily bread.'",
        },
        quickCheck: {
          question: "How much bread were the Israelites told to gather on regular days?",
          options: [
            "A full week's supply at once",
            "Only enough for that single day",
            "As much as they could hide in their tents",
          ],
          correctIndex: 1,
          feedback:
            "Yes! Daily bread meant leaning on God every single morning—with double portions only on day six for the Sabbath.",
        },
      },
      {
        title: "Glory in the Cloud",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          8: "Moses",
          9: "Moses",
          10: "Narrator",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Instead of striking them down for complaining, God steps right out in a cloud of glory to hear them out.",
        },
      },
      {
        title: "Quail & Morning Frost",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 11,
        endVerse: 14,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Evening meat and sunrise flakes—God feeds an entire nation right on the dry desert floor.",
        },
      },
      {
        title: "Just Enough for Everyone",
        bookCode: "EXO",
        chapter: 16,
        startVerse: 15,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          15: "Israelites & Moses",
          16: "Moses",
          17: "Narrator",
          18: "Narrator",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Patient and generous, God meets anxious grumblers with daily grace—leaving nobody with too little and teaching every tent to trust tomorrow to Him.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 16,
      verse: 4,
      label: "Exodus 16:4",
      whyItMatters:
        "God doesn't dump a ten-year pantry in the desert; He rains fresh bread each sunrise so His children learn to walk with Him one day at a time.",
    },
    inlineWords: [
      {
        match: "grumbled",
        term: "Grumbled",
        definition:
          "More than a casual sigh—bitter, anxious complaining against leaders that actually forgets God's kindness.",
      },
      {
        match: "What is it",
        strongs: "H4478",
        term: "Manna (“What is it?”)",
        definition:
          "The Israelites were so amazed by the sweet white flakes that they named the food after their own surprised question.",
      },
      {
        match: "omer",
        strongs: "H6016",
        term: "Omer (ʿōmer)",
        definition:
          "An ancient dry-measuring scoop holding roughly two quarts—just the right amount to feed one person for a day.",
      },
    ],
  },

  "beg-25-ten-commandments": {
    beforeYouRead:
      "Read the very first sentence before any rule begins—God rescues His people first, then gives them ten wise guardrails for living free.",
    beats: [
      {
        title: "Grace Before Any Rule",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Verse 2 comes before Command #1: God says 'I already brought you out of slavery.' Obedience is a grateful response, not an entry fee.",
        },
      },
      {
        title: "No Empty Idols",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 4,
        endVerse: 6,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Compare those numbers: God's judgment reaches three or four generations, while His loving devotion stretches to a thousand!",
        },
        quickCheck: {
          question: "What does God remind Israel of before giving the very first command?",
          options: [
            "How strict their desert rules would be",
            "That He already rescued them out of Egypt",
            "That they had to earn His favor first",
          ],
          correctIndex: 1,
          feedback:
            "That's the key! God saved Israel first by pure grace—then showed His freed family how to live well.",
        },
      },
      {
        title: "Honor His Name & Rest",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 7,
        endVerse: 11,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Sabbath rest was radical gift-giving for former slaves who never got a day off—even servants and oxen got to breathe!",
        },
      },
      {
        title: "Protect Family & Life",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 12,
        endVerse: 14,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "After shaping how to love God, the commands turn to protecting the core pillars of community: parents, human life, and marriage.",
        },
      },
      {
        title: "Honesty & a Grateful Heart",
        bookCode: "EXO",
        chapter: 20,
        startVerse: 15,
        endVerse: 17,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God's laws aren't cages—they're loving fences that guard truth, safety, and contentment so people can flourish together in peace.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EXO",
      chapter: 20,
      verse: 2,
      label: "Exodus 20:2",
      whyItMatters:
        "Everything at Sinai rests on grace first: we don't obey in order to be rescued; we obey because we have already been rescued.",
    },
    inlineWords: [
      {
        match: "words",
        strongs: "H1697",
        term: "Words (dāḇār)",
        definition:
          "Literally the 'Ten Words'—meaning trustworthy promises and wisdom from God, not cold legal fine print.",
      },
      {
        match: "Sabbath",
        term: "Sabbath",
        definition:
          "A weekly seventh day of joyful rest reminding us that God runs the universe—so we can safely stop working and breathe.",
      },
      {
        match: "covet",
        term: "Covet",
        definition:
          "Letting jealousy crave what belongs to someone else until it crowds out gratitude for what God has given you.",
      },
    ],
  },

  "beg-26-joshua-call": {
    beforeYouRead:
      "Count how many times God tells Joshua to be strong and courageous—and notice the promise underneath every single reminder.",
    beats: [
      {
        title: "Big Shoes After Moses",
        bookCode: "JOS",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          1: "Narrator",
          2: "The LORD",
          3: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "The legendary leader Moses is gone—yet God's story doesn't pause for a second. God stays steady when human leaders change.",
        },
      },
      {
        title: "I Will Never Leave You",
        bookCode: "JOS",
        chapter: 1,
        startVerse: 4,
        endVerse: 6,
        dialogueMode: true,
        speakerOverrides: {
          4: "The LORD",
          5: "The LORD",
          6: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Notice where courage actually comes from: not Joshua's bravery or muscle, but God saying, 'As I was with Moses, so will I be with you.'",
        },
        quickCheck: {
          question: "What promise gives Joshua real courage to lead Israel forward?",
          options: [
            "His army was larger than every enemy",
            "He would never face a hard battle",
            "God would never leave or forsake him",
          ],
          correctIndex: 2,
          feedback:
            "Yes! Biblical courage isn't pretending fear isn't real—it's walking forward because God is right beside you.",
        },
      },
      {
        title: "Scripture Day & Night",
        bookCode: "JOS",
        chapter: 1,
        startVerse: 7,
        endVerse: 9,
        dialogueMode: true,
        speakerOverrides: {
          7: "The LORD",
          8: "The LORD",
          9: "The LORD",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God knows our hearts get shaky at big transitions, so He repeats His encouragement three times and anchors us in His Word and His constant presence.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JOS",
      chapter: 1,
      verse: 9,
      label: "Joshua 1:9",
      whyItMatters:
        "This promise outlives Joshua's era: wherever God calls you to step out, He walks with you into every single moment.",
    },
    inlineWords: [
      {
        match: "strong",
        strongs: "H2388",
        term: "Strong (ḥāzaq)",
        definition:
          "To hold firm and stand steady—like gripping tight when the wind tries to knock you back.",
      },
      {
        match: "courageous",
        strongs: "H553",
        term: "Courageous (ʾāmēṣ)",
        definition:
          "Bravery of heart and resolve—choosing to keep moving ahead even when your knees feel shaky.",
      },
      {
        match: "meditate",
        term: "Meditate",
        definition:
          "Not emptying your mind, but filling it—quietly repeating God's words aloud like savoring your favorite song.",
      },
    ],
  },

  "beg-27-walls-of-jericho": {
    beforeYouRead:
      "Forget battering rams and ladders—watch the wildest battle plan in ancient history unfold as Israel walks in silence for six straight days.",
    beats: [
      {
        title: "The Strangest Battle Plan",
        bookCode: "JOS",
        chapter: 6,
        startVerse: 1,
        endVerse: 5,
        dialogueMode: true,
        speakerOverrides: {
          1: "Narrator",
          2: "The LORD",
          3: "The LORD",
          4: "The LORD",
          5: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Notice verse 2's tense: 'I have delivered Jericho into your hand.' God speaks of victory as already settled before a single horn blows.",
        },
      },
      {
        title: "Priests Lead the Parade",
        bookCode: "JOS",
        chapter: 6,
        startVerse: 6,
        endVerse: 9,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Jericho sits about 825 feet below sea level near a desert spring—one of the oldest fortified cities on earth.",
        },
      },
      {
        title: "Six Days of Silence",
        bookCode: "JOS",
        chapter: 6,
        startVerse: 10,
        endVerse: 14,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Not one word, not one taunt! Marching quietly around giant walls for six days tested patience and taught everyone to wait on God's timing.",
        },
        quickCheck: {
          question: "What were the soldiers strictly forbidden to do during the first six days?",
          options: [
            "Carry the rams' horns",
            "Walk behind the ark of the covenant",
            "Shout or let a single word come from their mouths",
          ],
          correctIndex: 2,
          feedback:
            "That's right! Total silence for six days stretched their patience until the seventh day's great shout of faith.",
        },
      },
      {
        title: "Shout & Spare Rahab",
        bookCode: "JOS",
        chapter: 6,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          15: "Narrator",
          16: "Joshua",
          17: "Joshua",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Right in the middle of battle orders, God keeps His promise to Rahab—never forgetting even one outsider who trusted Him.",
        },
      },
      {
        title: "The Walls Come Down",
        bookCode: "JOS",
        chapter: 6,
        startVerse: 18,
        endVerse: 20,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God loves winning impossibilities in humble ways so nobody can brag about their strategy—every eye sees clearly that the victory belongs to Him.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JOS",
      chapter: 6,
      verse: 20,
      label: "Joshua 6:20",
      whyItMatters:
        "No siege engines knocked those walls down—just ordinary people taking God at His word, lifting their horns, and shouting in faith.",
    },
    inlineWords: [
      {
        match: "horns",
        strongs: "H7782",
        term: "Rams’ Horns (šôphār)",
        definition:
          "Curved trumpet horns blown to signal royal announcements and worship—showing that God Himself was leading this procession.",
      },
      {
        match: "ark of the covenant",
        term: "Ark of the Covenant",
        definition:
          "The gold-covered chest holding the Ten Commandments, marking God's throne and faithful presence right in the center of Israel.",
      },
      {
        match: "wall",
        strongs: "H2346",
        term: "City Wall (ḥômāh)",
        definition:
          "Thick stone-and-mudbrick defenses meant to make a city feel unstoppable—yet completely powerless before God.",
      },
    ],
  },

  "beg-28-samson-calling": {
    beforeYouRead:
      "Notice something surprising in verse 1: Israel hasn't even asked for help yet—yet God steps in anyway to begin raising a flawed rescuer.",
    beats: [
      {
        title: "Forty Years Under Oppression",
        bookCode: "JDG",
        chapter: 13,
        startVerse: 1,
        endVerse: 2,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Again and again in Judges, Israel drifts away—yet God starts His rescue plan inside a quiet, childless home in Zorah.",
        },
      },
      {
        title: "Set Apart from the Womb",
        bookCode: "JDG",
        chapter: 13,
        startVerse: 3,
        endVerse: 5,
        dialogueMode: true,
        speakerOverrides: {
          3: "Angel of the LORD",
          4: "Angel of the LORD",
          5: "Angel of the LORD",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Samson's uncut hair wasn't magic—it was a visible badge of a Nazirite vow reminding him that his strength belonged completely to God.",
        },
        quickCheck: {
          question: "What sign marked Samson as a Nazirite to God from the womb?",
          options: [
            "No razor would ever touch his head",
            "He would wear only white linen robes",
            "He would live inside the desert camp",
          ],
          correctIndex: 0,
          feedback:
            "Exactly! His uncut hair was a visible reminder that he belonged to God and depended completely on God's Spirit.",
        },
      },
      {
        title: "The Lion & the Honey",
        bookCode: "JDG",
        chapter: 14,
        startVerse: 5,
        endVerse: 9,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God never waits for spotless heroes before showing mercy. Even when Samson breaks tiny rules around the dead lion, God stays patient and keeps pursuing His people's freedom.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JDG",
      chapter: 14,
      verse: 6,
      label: "Judges 14:6",
      whyItMatters:
        "This single line explains Samson's entire life: extraordinary strength only ever came when God's Spirit empowered him.",
    },
    inlineWords: [
      {
        match: "Nazirite",
        strongs: "H5139",
        term: "Nazirite (nāzîr)",
        definition:
          "Someone specially set apart for God through promises like avoiding wine, uncut hair, and staying away from dead bodies.",
      },
      {
        match: "deliverance",
        term: "Deliverance",
        definition:
          "Rescue and freedom—setting trapped people loose from an enemy who has ruled over them for too long.",
      },
      {
        match: "Spirit",
        strongs: "H7307",
        term: "Spirit (rûaḥ)",
        definition:
          "Also translated 'breath' or 'wind'—God's own active presence giving ordinary people supernatural power for His mission.",
      },
    ],
  },

  "beg-29-samson-delilah": {
    beforeYouRead:
      "Read slowly toward verse 20 for one of the saddest lines in the whole Bible—and keep reading to verse 22 for a tiny whisper of hope.",
    beats: [
      {
        title: "Worn Down by Pressure",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          15: "Delilah",
          16: "Narrator",
          17: "Samson",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Tiny compromises stack up fast. Samson kept playing close to the edge until he finally traded away the last sign of his vow.",
        },
      },
      {
        title: "The Sad Wake-Up Call",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 18,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          18: "Delilah",
          19: "Narrator",
          20: "Delilah & Samson",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Samson thought his strength was automatic—he didn't even realize he was trying to fight all by himself.",
        },
        quickCheck: {
          question: "What heartbreaking truth did Samson miss when he woke up in verse 20?",
          options: [
            "That the LORD had departed from him",
            "That Delilah had locked the doors",
            "That his brothers had betrayed him",
          ],
          correctIndex: 0,
          feedback:
            "Yes—treating God's gift like a personal charm eventually left him empty when he needed help most.",
        },
      },
      {
        title: "Chains—and a Tiny Spark",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 21,
        endVerse: 22,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God is too holy to pretend sin doesn't matter, so real loss follows—yet verse 22 quietly breathes mercy: even in the darkest prison, grace is already beginning to grow back.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JDG",
      chapter: 16,
      verse: 20,
      label: "Judges 16:20",
      whyItMatters:
        "A gentle, urgent warning to every generation: never take God's presence for granted while drifting away from His voice.",
    },
    inlineWords: [
      {
        match: "braids",
        term: "Seven Braids",
        definition:
          "Samson's long, uncut hair woven into seven braids—the last visible reminder of his lifelong vow to God.",
      },
      {
        match: "departed",
        strongs: "H5493",
        term: "Departed (sûr)",
        definition:
          "Literally 'turned aside' or 'withdrew'—showing God refuses to stay treated like a lucky charm while ignored.",
      },
      {
        match: "grow",
        strongs: "H6779",
        term: "Began to Grow (ṣāmaḥ)",
        definition:
          "The Hebrew word for a fresh plant sprouting up—hinting that God's mercy isn't finished with Samson yet.",
      },
    ],
  },

  "beg-30-samson-final-prayer": {
    beforeYouRead:
      "Stripped of sight, pride, and freedom, listen closely to the most honest prayer Samson ever prays—and watch how God answers.",
    beats: [
      {
        title: "Mocked in Dagon’s Temple",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 23,
        endVerse: 25,
        dialogueMode: true,
        speakerOverrides: {
          23: "Philistine lords",
          24: "Philistine crowd",
          25: "Philistine crowd",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "The crowd laughs and gives their idol Dagon all the credit—never guessing they're about to meet the real living God.",
        },
      },
      {
        title: "Remember Me, O God",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 26,
        endVerse: 28,
        dialogueMode: true,
        speakerOverrides: {
          26: "Samson",
          27: "Narrator",
          28: "Samson",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Excavations of Philistine temples actually uncovered pairs of central load-bearing wooden pillars—just close enough for one man to brace against both!",
        },
        quickCheck: {
          question: "What did Samson finally admit in his prayer at the pillars?",
          options: [
            "He asked God to remember and strengthen him once more",
            "He promised to rebuild the city walls",
            "He asked to escape quietly back home",
          ],
          correctIndex: 0,
          feedback:
            "Right! At rock bottom, Samson finally looked back up to the true source of his strength.",
        },
      },
      {
        title: "One Last Act of Grace",
        bookCode: "JDG",
        chapter: 16,
        startVerse: 29,
        endVerse: 31,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "No pit is too deep for one honest cry for mercy. God hears humbled hearts, remembers His promises, and writes redemption even over painful endings.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JDG",
      chapter: 16,
      verse: 28,
      label: "Judges 16:28",
      whyItMatters:
        "Even after years of wandering, Samson's humble plea—'please remember me'—shows that God is always the God of second chances.",
    },
    inlineWords: [
      {
        match: "Dagon",
        term: "Dagon",
        definition:
          "A chief god worshiped by the Philistines, who wrongly thought their statue had defeated Israel's God.",
      },
      {
        match: "remember",
        strongs: "H2142",
        term: "Remember (zāḵar)",
        definition:
          "In the Bible, God 'remembering' never means He forgot—it means He steps in with loyal, rescuing action.",
      },
      {
        match: "Strengthen",
        strongs: "H2388",
        term: "Strengthen (ḥāzaq)",
        definition:
          "The exact same word God spoke to Joshua ('Be strong!')—a gift of steady power supplied straight from God.",
      },
    ],
  },

  "beg-31-hannah-samuel": {
    beforeYouRead:
      "Watch a heartbroken woman pray so honestly her lips tremble without a sound—and notice who hears every single unspoken word.",
    beats: [
      {
        title: "Tears at the Doorpost",
        bookCode: "1SA",
        chapter: 1,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          9: "Narrator",
          10: "Narrator",
          11: "Hannah",
          12: "Narrator",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Hannah brings her rawest grief straight to God—no polished speeches, just honest tears and a generous promise.",
        },
      },
      {
        title: "Misunderstood by Eli",
        bookCode: "1SA",
        chapter: 1,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          13: "Narrator",
          14: "Eli",
          15: "Hannah",
          16: "Hannah",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Even the high priest misread Hannah's aching heart, yet she answered with calm grace and clarity.",
        },
        quickCheck: {
          question: "Why did Eli wrongly assume Hannah was drunk?",
          options: [
            "She was laughing loudly in the courtyard",
            "Her lips moved silently while praying in her heart",
            "She tripped over a bench near the doorpost",
          ],
          correctIndex: 1,
          feedback:
            "Exactly! Hannah was pouring out her soul quietly, proving real prayer doesn't need volume or fancy words.",
        },
      },
      {
        title: "Peace Before the Answer",
        bookCode: "1SA",
        chapter: 1,
        startVerse: 17,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          17: "Eli",
          18: "Hannah",
          19: "Narrator",
          20: "Hannah",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Before any baby arrived, Hannah's face already lifted because she left her burden with a God who leans down close to listen to quiet tears.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 1,
      verse: 20,
      label: "1 Samuel 1:20",
      whyItMatters:
        "Every single time Hannah called her son's name across the house, she celebrated a living testimony that God hears prayer.",
    },
    inlineWords: [
      {
        match: "vow",
        term: "Vow",
        definition:
          "A solemn, heartfelt promise made directly to God—here, dedicating her hoped-for son to serve Him lifelong.",
      },
      {
        match: "poured out",
        strongs: "H8210",
        term: "Poured Out (šāphaḵ)",
        definition:
          "Like tipping a pitcher completely empty—holding nothing back from God when your heart feels heavy.",
      },
      {
        match: "Samuel",
        strongs: "H8050",
        term: "Samuel (Šəmūʾēl)",
        definition:
          "A name sounding like 'God has heard'—forever tying Israel's great prophet to a mother's whispered tears.",
      },
    ],
  },

  "beg-32-god-calls-samuel": {
    beforeYouRead:
      "In a dark season when God's voice feels rare, listen to how patiently He calls a young boy—again and again—until he learns to recognize Him.",
    beats: [
      {
        title: "Before the Lamp Goes Out",
        bookCode: "1SA",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          1: "Narrator",
          2: "Narrator",
          3: "Narrator",
          4: "The LORD & Samuel",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "God's tabernacle lamp was still burning—a quiet sign that even in spiritually dim times, God hadn't abandoned His people.",
        },
      },
      {
        title: "Three Midnight Runs",
        bookCode: "1SA",
        chapter: 3,
        startVerse: 5,
        endVerse: 9,
        dialogueMode: true,
        speakerOverrides: {
          5: "Samuel & Eli",
          6: "The LORD, Samuel & Eli",
          7: "Narrator",
          8: "Samuel & Narrator",
          9: "Eli",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Notice Samuel's eager obedience: even when he guessed wrong, he hopped right out of bed and ran every time he thought he was needed.",
        },
        quickCheck: {
          question: "How many times did the LORD call Samuel before Eli realized who it was?",
          options: [
            "Once",
            "Three times",
            "Seven times",
          ],
          correctIndex: 1,
          feedback:
            "Yes! On the third trip to his bedside, Eli finally realized God was speaking directly to the boy.",
        },
      },
      {
        title: "Speak, Your Servant Listens",
        bookCode: "1SA",
        chapter: 3,
        startVerse: 10,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          10: "The LORD & Samuel",
          11: "The LORD",
          12: "The LORD",
          13: "The LORD",
          14: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Being a true messenger takes courage—Samuel's very first message from God was a hard word for the mentor who raised him.",
        },
      },
      {
        title: "Honest by Morning",
        bookCode: "1SA",
        chapter: 3,
        startVerse: 15,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          15: "Narrator",
          16: "Eli & Samuel",
          17: "Eli",
          18: "Samuel & Eli",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God isn't a silent statue—He gently repeats Himself with patience until both young and old learn to quiet the noise and say, 'Speak, LORD, I'm listening.'",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 3,
      verse: 10,
      label: "1 Samuel 3:10",
      whyItMatters:
        "This simple reply—'Speak, for Your servant is listening'—is one of the bravest, most life-changing prayers anyone can pray.",
    },
    inlineWords: [
      {
        match: "lamp",
        term: "Lamp of God",
        definition:
          "The golden lampstand kept lit overnight in the tabernacle, symbolizing God's steady presence watching over Israel.",
      },
      {
        match: "word",
        strongs: "H1697",
        term: "Word (dāḇār)",
        definition:
          "A real, living message from God—not empty chatter, but truth that actually reshapes what happens next.",
      },
      {
        match: "listening",
        strongs: "H8085",
        term: "Listening (šāmaʿ)",
        definition:
          "In Hebrew, real listening means more than catching sounds with your ears—it means paying attention ready to obey.",
      },
    ],
  },

  "beg-33-saul-chosen": {
    beforeYouRead:
      "What starts as a frustrated errand chasing lost donkeys suddenly turns into Israel's very first royal anointing.",
    beats: [
      {
        title: "God Already Told Samuel",
        bookCode: "1SA",
        chapter: 9,
        startVerse: 15,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          15: "Narrator",
          16: "The LORD",
          17: "The LORD",
          18: "Saul",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Saul thought he stumbled onto Samuel by accident, yet God had set up the meeting a full day before Saul walked through the gate.",
        },
      },
      {
        title: "Donkeys Found, Surprise Calling",
        bookCode: "1SA",
        chapter: 9,
        startVerse: 19,
        endVerse: 21,
        dialogueMode: true,
        speakerOverrides: {
          19: "Samuel",
          20: "Samuel",
          21: "Saul",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Saul starts out wonderfully humble—calling himself from the smallest tribe and clan—a reminder that pride usually creeps in slowly later.",
        },
        quickCheck: {
          question: "How did Saul react when Samuel hinted that Israel's desire rested on him?",
          options: [
            "He felt too small because of his tiny tribe and clan",
            "He boasted about his height and family",
            "He demanded a crown immediately",
          ],
          correctIndex: 0,
          feedback:
            "Right! At the start, Saul wondered why God would ever single out someone from the smallest clan of Benjamin.",
        },
      },
      {
        title: "A Flask of Oil",
        bookCode: "1SA",
        chapter: 10,
        startVerse: 1,
        endVerse: 1,
        dialogueMode: true,
        speakerOverrides: {
          1: "Samuel",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Even when Israel asked for a human king out of shaky faith, God remained patient and gracious—handing Saul a fresh start filled with opportunity.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 10,
      verse: 1,
      label: "1 Samuel 10:1",
      whyItMatters:
        "Pouring oil on a leader's head marks the first 'anointed' king in Israel—introducing a word that grows into 'Messiah.'",
    },
    inlineWords: [
      {
        match: "seer",
        term: "Seer",
        definition:
          "An older everyday title for a prophet—someone God helped 'see' hidden truths and future events clearly.",
      },
      {
        match: "flask",
        term: "Flask of Oil",
        definition:
          "A small container of olive oil poured over a new king's head to mark him publicly as chosen and empowered by God.",
      },
      {
        match: "anoint",
        strongs: "H4886",
        term: "Anoint (māšaḥ)",
        definition:
          "To pour oil on someone setting them apart for God's special role—the very Hebrew root behind the title 'Messiah.'",
      },
    ],
  },

  "beg-34-david-anointed": {
    beforeYouRead:
      "Watch Samuel walk down a line of seven impressive brothers—and discover why God skips right past everyone who looks like a king.",
    beats: [
      {
        title: "A Secret Trip to Bethlehem",
        bookCode: "1SA",
        chapter: 16,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          1: "The LORD",
          2: "Samuel & The LORD",
          3: "The LORD",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Bethlehem is a tiny hillside village about five miles south of Jerusalem—quiet, overlooked, and the birthplace of both David and Jesus.",
        },
      },
      {
        title: "God Sees the Heart",
        bookCode: "1SA",
        chapter: 16,
        startVerse: 4,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          4: "Town elders",
          5: "Samuel",
          6: "Samuel",
          7: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Even seasoned prophet Samuel got dazzled by Eliab's tall, kingly build—until God reminded him He grades on an entirely different scale.",
        },
        quickCheck: {
          question: "Why did God tell Samuel not to choose Jesse's tallest son, Eliab?",
          options: [
            "Eliab had already moved to Ramah",
            "Eliab was afraid of the sacrifice",
            "People see outward appearance, but the LORD sees the heart",
          ],
          correctIndex: 2,
          feedback:
            "Yes! God skips right past surface impressiveness and looks straight into the heart.",
        },
      },
      {
        title: "Seven Sons Say No",
        bookCode: "1SA",
        chapter: 16,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          8: "Samuel",
          9: "Samuel",
          10: "Samuel",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Brother after brother walks past—and seven times Samuel shakes his head. Waiting on God sometimes means saying 'no' to obvious choices.",
        },
      },
      {
        title: "The Forgotten Shepherd",
        bookCode: "1SA",
        chapter: 16,
        startVerse: 11,
        endVerse: 13,
        dialogueMode: true,
        speakerOverrides: {
          11: "Samuel & Jesse",
          12: "The LORD",
          13: "Narrator",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "While people scroll past outward polish, God searches quietly for faithful hearts—often shaping future leaders in unseen fields long before anyone knows their name.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 16,
      verse: 7,
      label: "1 Samuel 16:7",
      whyItMatters:
        "One of the anchor verses of all Scripture: God isn't fooled by appearances or impressed by status—He looks straight into the heart.",
    },
    inlineWords: [
      {
        match: "Bethlehem",
        term: "Bethlehem",
        definition:
          "A small Judean town whose name means 'House of Bread'—unimportant to empires, yet chosen by God for His greatest kings.",
      },
      {
        match: "heart",
        strongs: "H3820",
        term: "Heart (lēḇ)",
        definition:
          "In Hebrew thought, not just feelings—your inner core of desires, thoughts, motives, and loyalty toward God.",
      },
      {
        match: "David",
        strongs: "H1732",
        term: "David (Dāwiḏ)",
        definition:
          "Meaning 'beloved'—Israel's shepherd-turned-king who becomes the ancestor of Jesus the Messiah.",
      },
    ],
  },

  "beg-35-david-goliath-1": {
    beforeYouRead:
      "Feel the dread paralyzing an entire army—then notice the completely different question a visiting teenager asks the moment he hears Goliath roar.",
    beats: [
      {
        title: "Two Hills, One Champion",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "The Valley of Elah formed a natural highway straight from Philistine territory up into the hills of Judah—so whoever won controlled the heartland.",
        },
      },
      {
        title: "Wall of Bronze Armor",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 5,
        endVerse: 7,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "Five thousand shekels of bronze mail weighed roughly 125 pounds—cutting-edge armor designed to stop Israel's soldiers cold.",
        },
        quickCheck: {
          question: "How heavy was Goliath's bronze coat of mail?",
          options: [
            "Five thousand shekels (about 125 pounds)",
            "Six hundred shekels",
            "Fifty shekels",
          ],
          correctIndex: 0,
          feedback:
            "Yes! Five thousand shekels of bronze scale armor—plus a 15-pound iron spearhead—was designed to scare an army into giving up.",
        },
      },
      {
        title: "A Frozen Army",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 8,
        endVerse: 11,
        dialogueMode: true,
        speakerOverrides: {
          8: "Goliath",
          9: "Goliath",
          10: "Goliath",
          11: "Narrator",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "King Saul was the tallest man in Israel, yet he froze because he stared at someone taller instead of looking to God.",
        },
      },
      {
        title: "Who Is This Guy?",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 23,
        endVerse: 26,
        dialogueMode: true,
        speakerOverrides: {
          23: "Narrator",
          24: "Narrator",
          25: "Israelite soldiers",
          26: "David",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Fear always shrinks God and zooms in on the threat. David flips the lens back to truth: our God is alive—no booming bully gets to mock His people unchallenged.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 17,
      verse: 26,
      label: "1 Samuel 17:26",
      whyItMatters:
        "Everything shifts when David refuses to talk about Goliath's height and instead calls Israel the 'armies of the living God.'",
    },
    inlineWords: [
      {
        match: "Goliath",
        strongs: "H1555",
        term: "Goliath (Golyāṯ)",
        definition:
          "A towering Philistine champion from Gath sent to intimidate Israel into surrendering through single combat.",
      },
      {
        match: "shekels",
        term: "Shekels",
        definition:
          "An ancient unit of weight—here showing Goliath's bronze scale coat alone tipped the scales near 125 pounds.",
      },
      {
        match: "living",
        strongs: "H2416",
        term: "Living (ḥay)",
        definition:
          "Alive, active, and full of power—setting Israel's real God apart from dead, silent idols.",
      },
    ],
  },

  "beg-36-david-goliath-2": {
    beforeYouRead:
      "Before David touches a single stone, notice where his confidence comes from—and why he takes King Saul's shiny armor right back off.",
    beats: [
      {
        title: "Too Young? Watch This",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 32,
        endVerse: 34,
        dialogueMode: true,
        speakerOverrides: {
          32: "David",
          33: "Saul",
          34: "David",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "While Saul sees 'just a boy,' David brings real-world receipts from lonely pastures where nobody else was clapping.",
        },
      },
      {
        title: "Lions, Bears & Past Faithfulness",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 35,
        endVerse: 37,
        dialogueMode: true,
        speakerOverrides: {
          35: "David",
          36: "David",
          37: "David & Saul",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Courage today grows from remembering yesterday: David trusts the exact same God who already rescued him in secret.",
        },
        quickCheck: {
          question: "Which wild animals had David already rescued his father's lambs from?",
          options: [
            "Wolves and eagles",
            "Lions and bears",
            "Jackals and leopards",
          ],
          correctIndex: 1,
          feedback:
            "Yes! Remembering how God rescued him from lions and bears gave David quiet courage in front of Goliath.",
        },
      },
      {
        title: "Five Smooth Stones",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 38,
        endVerse: 40,
        dialogueMode: true,
        speakerOverrides: {
          38: "Narrator",
          39: "David",
          40: "Narrator",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God never stuffs you into someone else's ill-fitting armor—He trains you in private and works boldly through the simple tools already in your hands.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 17,
      verse: 37,
      label: "1 Samuel 17:37",
      whyItMatters:
        "Faith isn't blind optimism—it looks back at every lion and bear God already handled and trusts Him with today's giant.",
    },
    inlineWords: [
      {
        match: "delivered",
        strongs: "H5337",
        term: "Delivered (nāṣal)",
        definition:
          "To snatch away or pull free from deadly danger—showing God actively stepped in for David out in the hills.",
      },
      {
        match: "pouch",
        term: "Shepherd’s Pouch",
        definition:
          "A simple leather shoulder bag used to carry lunch and smooth ammunition for defending the flock.",
      },
      {
        match: "sling",
        strongs: "H7050",
        term: "Sling (qelaʿ)",
        definition:
          "A surprisingly deadly leather strap used by skilled ancient shepherds to hurl smooth stones over 100 miles per hour.",
      },
    ],
  },

  "beg-37-david-goliath-3": {
    beforeYouRead:
      "Read David's speech in verses 45–47 slowly—then watch who runs backward and who runs straight toward the giant.",
    beats: [
      {
        title: "Sticks Against Swords",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 41,
        endVerse: 44,
        dialogueMode: true,
        speakerOverrides: {
          41: "Narrator",
          42: "Narrator",
          43: "Goliath",
          44: "Goliath",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Goliath curses by his gods and laughs out loud—so completely blinded by pride that he underestimates the God walking beside David.",
        },
      },
      {
        title: "The Battle Is the LORD’s",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 45,
        endVerse: 47,
        dialogueMode: true,
        speakerOverrides: {
          45: "David",
          46: "David",
          47: "David",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "David isn't chasing personal fame—he wants the whole watching world to know there is a real, living God in Israel.",
        },
        quickCheck: {
          question: "According to David in verse 47, why does the LORD save without sword or spear?",
          options: [
            "Because Israel ran out of iron",
            "Because Saul forgot his weapons",
            "Because the battle is the LORD's",
          ],
          correctIndex: 2,
          feedback:
            "That's it! David fought so the whole world would see the victory belonged to God, not to human weapons.",
        },
      },
      {
        title: "One Stone, Total Victory",
        bookCode: "1SA",
        chapter: 17,
        startVerse: 48,
        endVerse: 51,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Notice how David wins as Israel's champion so the whole nation shares the triumph—a vivid picture of Jesus stepping onto the field for us!",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 17,
      verse: 47,
      label: "1 Samuel 17:47",
      whyItMatters:
        "This single sentence echoes across the whole Bible: God saves not by muscle or hardware, because the battle belongs to Him.",
    },
    inlineWords: [
      {
        match: "Hosts",
        strongs: "H6635",
        term: "LORD of Hosts (ṣāḇāʾ)",
        definition:
          "Commander of heavenly and earthly armies—meaning Goliath wasn't just facing a boy, but the King of the universe.",
      },
      {
        match: "battle",
        strongs: "H4421",
        term: "Battle (milḥāmāh)",
        definition:
          "Conflict and warfare—here declaring that the outcome belongs completely to God's power, not the biggest weapon.",
      },
      {
        match: "sheath",
        term: "Sheath",
        definition:
          "The protective scabbard holding Goliath's own heavy sword—which David ends up using to finish the fight.",
      },
    ],
  },

  "beg-38-david-jonathan": {
    beforeYouRead:
      "Watch a crown prince take off his own royal robe and hand it to a shepherd—a rare picture of friendship with zero jealousy.",
    beats: [
      {
        title: "Souls Knit Together",
        bookCode: "1SA",
        chapter: 18,
        startVerse: 1,
        endVerse: 2,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Fresh from the battlefield, Jonathan didn't see a rival threatening his inheritance—he recognized a kindred soul who loved God too.",
        },
      },
      {
        title: "Giving Up the Royal Robe",
        bookCode: "1SA",
        chapter: 18,
        startVerse: 3,
        endVerse: 4,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In the ancient world, handing over your robe, sword, and belt wasn't just sharing clothes—Jonathan was openly honoring David as Israel's rightful future king.",
        },
        quickCheck: {
          question: "What did Jonathan give David right after making a covenant of friendship?",
          options: [
            "A chariot and two horses",
            "His robe, tunic, sword, bow, and belt",
            "A house inside Bethlehem",
          ],
          correctIndex: 1,
          feedback:
            "Yes! With rare humility, the prince handed over the very symbols of his own royal rank.",
        },
      },
      {
        title: "Unbreakable Loving Devotion",
        bookCode: "1SA",
        chapter: 20,
        startVerse: 14,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          14: "Jonathan",
          15: "Jonathan",
          16: "Jonathan",
          17: "Narrator",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Jonathan's selfless loyalty mirrors God's own heart—a faithful covenant friendship that keeps loving and keeping promises even when everything changes.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1SA",
      chapter: 18,
      verse: 4,
      label: "1 Samuel 18:4",
      whyItMatters:
        "In a world obsessed with protecting our own throne, Jonathan gladly surrenders his royal robe to honor God's chosen friend.",
    },
    inlineWords: [
      {
        match: "knit together",
        term: "Knit Together",
        definition:
          "Tied or woven closely like strong yarn—picturing two lives bonded in deep trust and shared faith.",
      },
      {
        match: "covenant",
        strongs: "H1285",
        term: "Covenant (bərîṯ)",
        definition:
          "A solemn, lifelong promise backed by God—far deeper and steadier than a casual handshake.",
      },
      {
        match: "loving devotion",
        strongs: "H2617",
        term: "Loving Devotion (ḥeseḏ)",
        definition:
          "God's signature steadfast kindness—loyal, promise-keeping love that refuses to walk away.",
      },
    ],
  },

  "beg-39-davidic-covenant": {
    beforeYouRead:
      "Listen for the playful wordplay on 'house'—David offers to build God a palace, and God turns right around and promises David an eternal dynasty.",
    beats: [
      {
        title: "From Pasture to Palace",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 8,
        endVerse: 11,
        dialogueMode: true,
        speakerOverrides: {
          8: "The LORD (via Nathan)",
          9: "The LORD (via Nathan)",
          10: "The LORD (via Nathan)",
          11: "The LORD (via Nathan)",
        },
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Before looking forward, God reminds David of the journey behind him: 'I took you from following sheep… I have been with you wherever you have gone.'",
        },
      },
      {
        title: "A Throne Without End",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 12,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          12: "The LORD (via Nathan)",
          13: "The LORD (via Nathan)",
          14: "The LORD (via Nathan)",
        },
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "The word 'house' pulls double duty here—meaning both a stone temple building AND a royal family dynasty stretching down through the centuries.",
        },
        quickCheck: {
          question: "How long did God promise to establish the throne of David's descendant?",
          options: [
            "For David's lifetime only",
            "Until Solomon finished the temple",
            "Forever",
          ],
          correctIndex: 2,
          feedback:
            "Forever! That astonishing promise echoes through the prophets and finally opens the New Testament in Matthew 1:1 with Jesus.",
        },
      },
      {
        title: "Promise Relayed in Full",
        bookCode: "2SA",
        chapter: 7,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          15: "The LORD (via Nathan)",
          16: "The LORD (via Nathan)",
          17: "Narrator",
        },
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "You can never out-give God. David wanted to honor Him with cedar and stone; God replied by promising an everlasting King—fulfilled in Jesus Christ.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "2SA",
      chapter: 7,
      verse: 16,
      label: "2 Samuel 7:16",
      whyItMatters:
        "This single promise anchors Israel's messianic hope for a thousand years—pointing straight to Jesus, the forever King from David's line.",
    },
    inlineWords: [
      {
        match: "house",
        strongs: "H1004",
        term: "House (bayiṯ)",
        definition:
          "Can mean a physical home or temple—or an entire royal family line continuing from generation to generation.",
      },
      {
        match: "throne",
        strongs: "H3678",
        term: "Throne (kissēʾ)",
        definition:
          "The royal seat of authority symbolizing a king's rule, justice, and lasting reign.",
      },
      {
        match: "forever",
        term: "Forever",
        definition:
          "Without end or expiration date—a promise bigger than any human kingdom could ever pull off on its own.",
      },
    ],
  },

  "beg-44-psalm-23": {
    beforeYouRead:
      "Spot the tiny shift in verse 4 where David stops talking about God as 'He' and suddenly speaks directly to Him as 'You.'",
    beats: [
      {
        title: "Pastures & Quiet Waters",
        bookCode: "PSA",
        chapter: 23,
        startVerse: 1,
        endVerse: 3,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "A former shepherd himself, David paints a picture of a God who doesn't whip His flock from behind—He leads gently to rest and restores tired souls.",
        },
      },
      {
        title: "Dark Valleys & Overflowing Cups",
        bookCode: "PSA",
        chapter: 23,
        startVerse: 4,
        endVerse: 6,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Right inside the darkest valley, 'He' becomes 'You'—because hard seasons turn ideas about God into close friendship, followed by a seat at His banquet forever.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "PSA",
      chapter: 23,
      verse: 4,
      label: "Psalm 23:4",
      whyItMatters:
        "Even when the trail drops into shadows, fear loses its grip because of one simple truth: 'for You are with me.'",
    },
    inlineWords: [
      {
        match: "shepherd",
        strongs: "H7462",
        term: "Shepherd (rōʿêh)",
        definition:
          "One who feeds, guides, guards, and tenderly cares for vulnerable sheep day and night.",
      },
      {
        match: "restores",
        term: "Restores",
        definition:
          "Brings back to life and refreshes—like cool water reviving someone who feels worn out inside.",
      },
      {
        match: "mercy",
        strongs: "H2617",
        term: "Mercy (ḥeseḏ)",
        definition:
          "God's faithful, steadfast covenant love—here pictured as joyfully chasing after you every single day of your life.",
      },
    ],
  },

  "beg-45-psalm-139": {
    beforeYouRead:
      "Feel the quiet comfort woven through every line: there is no secret corner, dark night, or anxious thought beyond God's loving reach.",
    beats: [
      {
        title: "Known Before You Speak",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Around God, you never have to put on a mask or rehearse the right phrasing—He already understands what's on your heart before a word leaves your tongue.",
        },
      },
      {
        title: "Nowhere Beyond His Reach",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 5,
        endVerse: 8,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "In Hebrew poetry, 'heavens' and 'Sheol' are opposite ends of the universe—a vivid way of saying there is zero place where God is missing.",
        },
        quickCheck: {
          question: "According to verse 8, where could David go and still find God right there?",
          options: [
            "Only inside the temple courts",
            "To the heavens or even Sheol",
            "Only on sunny mountaintops",
          ],
          correctIndex: 1,
          feedback:
            "Yes! From the highest heaven to the deepest realm, there isn't a single place beyond God's loving presence.",
        },
      },
      {
        title: "Darkness Shines Like Day",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 9,
        endVerse: 12,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Even if you tried flying to the farthest edge of the sea, God's hand isn't there to trap you—it's there to hold you fast.",
        },
      },
      {
        title: "Woven With Master Care",
        bookCode: "PSA",
        chapter: 139,
        startVerse: 13,
        endVerse: 16,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "Every heart longs to be completely known and still completely loved—and God meets that longing fully, having hand-crafted you from the very beginning.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "PSA",
      chapter: 139,
      verse: 14,
      label: "Psalm 139:14",
      whyItMatters:
        "Your worth isn't earned by grades, applause, or perfection—it's stitched into you by a Creator who makes marvelous things.",
    },
    inlineWords: [
      {
        match: "searched",
        strongs: "H2713",
        term: "Searched (ḥāqar)",
        definition:
          "Carefully explored and understood all the way through—not like a cold spy, but like someone who deeply knows you.",
      },
      {
        match: "Sheol",
        term: "Sheol",
        definition:
          "The ancient Hebrew word for the realm of the dead—marking the farthest, lowest place anyone could imagine.",
      },
      {
        match: "wonderfully",
        strongs: "H6395",
        term: "Wonderfully (pālāh)",
        definition:
          "Set apart as astonishing and uniquely made—like a one-of-a-kind work of art crafted with awe-inspiring skill.",
      },
    ],
  },

  "beg-46-proverbs-3": {
    beforeYouRead:
      "Read this like a warm letter from a loving parent—inviting you to trade anxious self-reliance for steady, whole-hearted trust.",
    beats: [
      {
        title: "Tie Kindness Around Your Heart",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
        callout: {
          kind: "insight",
          label: "Quick Insight",
          text: "Loving devotion and faithfulness aren't meant to sit on a shelf—wear them like a favorite necklace everywhere you go.",
        },
      },
      {
        title: "Lean Not on Yourself Alone",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 5,
        endVerse: 8,
        callout: {
          kind: "did-you-know",
          label: "Did You Know?",
          text: "'Make your paths straight' pictures clearing boulders and thorns off a mountain trail—promising sure direction, not zero uphill climbs.",
        },
        quickCheck: {
          question: "What does verse 5 invite us NOT to lean on when facing decisions?",
          options: [
            "Wise counsel from parents",
            "Faithfulness and kindness",
            "Our own understanding alone",
          ],
          correctIndex: 2,
          feedback:
            "Right! Whole-heart trust swaps anxious self-reliance for God's much wider, wiser perspective.",
        },
      },
      {
        title: "Generosity & a Father’s Love",
        bookCode: "PRO",
        chapter: 3,
        startVerse: 9,
        endVerse: 12,
        callout: {
          kind: "gods-heart",
          label: "God’s Heart",
          text: "God never tosses out a harsh rulebook and walks away—like the best father imaginable, He guides your steps, welcomes your trust, and corrects you only because He delights in you.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "PRO",
      chapter: 3,
      verse: 5,
      label: "Proverbs 3:5",
      whyItMatters:
        "Our own understanding is always a zoomed-in snapshot; trusting God with our whole heart hands the wheel to the One who sees the whole road.",
    },
    inlineWords: [
      {
        match: "Trust",
        strongs: "H982",
        term: "Trust (bāṭaḥ)",
        definition:
          "To lean your whole weight securely onto something sturdy—like dropping into a chair you know will hold you.",
      },
      {
        match: "acknowledge",
        strongs: "H3045",
        term: "Acknowledge (yādaʿ)",
        definition:
          "Much deeper than a quick nod—knowing, honoring, and inviting God right into every everyday decision.",
      },
      {
        match: "firstfruits",
        term: "Firstfruits",
        definition:
          "The very first, freshest share of a harvest given back to God in gratitude before keeping the rest.",
      },
    ],
  },
};
