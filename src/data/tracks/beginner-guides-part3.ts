import type { BeginnerReadingGuide } from "./types";

export const BEGINNER_GUIDES_PART_3: Record<string, BeginnerReadingGuide> = {
  "beg-e6-elijah-carmel": {
    beforeYouRead:
      "Notice how Elijah stays completely calm and soaked-wood simple while four hundred fifty prophets shout themselves hoarse for a single spark.",
    beats: [
      {
        title: "The Challenge on Carmel",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 20,
        endVerse: 23,
        dialogueMode: true,
        speakerOverrides: {
          21: "Elijah",
          22: "Elijah",
          23: "Elijah",
        },
        callout: {
          kind: "insight",
          label: "Wholehearted Faith",
          text: "The word \"waver\" pictures someone limping back and forth on two crooked branches—Elijah invites Israel to finally stop straddling the fence.",
        },
      },
      {
        title: "Hours Without an Answer",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 24,
        endVerse: 27,
        dialogueMode: true,
        speakerOverrides: {
          25: "Elijah",
          26: "Prophets of Baal",
          27: "Elijah",
        },
        callout: {
          kind: "did-you-know",
          label: "Storm God Silence",
          text: "Baal was supposedly the god of lightning and rain, and Mount Carmel was the wettest ridge in Israel—yet he could not produce one tiny spark.",
        },
        quickCheck: {
          question: "How did Elijah tease the prophets of Baal when noon arrived with no fire?",
          options: [
            "He offered to lend them dry kindling",
            "He joked that Baal might be deep in thought, away, or asleep",
            "He told them to build a taller stone altar",
          ],
          correctIndex: 1,
          feedback:
            "Spot on—Elijah pointed out how absurd it is to worship a god who has to be shouted awake!",
        },
      },
      {
        title: "Rebuilding the Broken Altar",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 28,
        endVerse: 31,
        dialogueMode: true,
        speakerOverrides: {
          30: "Elijah",
          31: "The LORD",
        },
        callout: {
          kind: "insight",
          label: "Twelve Stones",
          text: "Israel was split into two kingdoms, yet Elijah stacked twelve stones—one for every tribe—reminding them they still belonged to one covenant family.",
        },
      },
      {
        title: "Soaked Three Times Over",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 32,
        endVerse: 35,
        dialogueMode: true,
        speakerOverrides: {
          34: "Elijah",
        },
        callout: {
          kind: "did-you-know",
          label: "Zero Room for Tricks",
          text: "After three years of drought, pouring twelve jars of precious water over the wood removed every doubt that what came next was pure miracle.",
        },
      },
      {
        title: "Fire From Heaven",
        bookCode: "1KI",
        chapter: 18,
        startVerse: 36,
        endVerse: 39,
        dialogueMode: true,
        speakerOverrides: {
          36: "Elijah",
          37: "Elijah",
          39: "The People",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Elijah did not pray to win an argument—he prayed so God would turn straying hearts back home, and God answered with fire.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1KI",
      chapter: 18,
      verse: 37,
      label: "1 Kings 18:37",
      whyItMatters:
        "Even in a dramatic showdown, the beating heart of Elijah's prayer is God turning His people's hearts back to Himself.",
    },
    inlineWords: [
      {
        match: "waver",
        term: "Waver",
        definition:
          "To limp or hesitate back and forth between two choices instead of stepping firmly toward God.",
      },
      {
        match: "seahs",
        term: "Seahs",
        definition:
          "An ancient grain measure—two seahs held roughly four gallons, meaning the trench around the altar was deep and wide.",
      },
      {
        match: "consumed",
        term: "Consumed",
        definition:
          "Completely burned up—God's fire left not only the offering gone, but even the stones, dust, and trench water vanished.",
      },
    ],
  },

  "beg-e6-elijah-whisper": {
    beforeYouRead:
      "Watch what God gives a burnt-out prophet before asking him to take one more step—not a lecture, just bread, water, and sleep.",
    beats: [
      {
        title: "Running Into the Wilderness",
        bookCode: "1KI",
        chapter: 19,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "Jezebel",
          4: "Elijah",
        },
        callout: {
          kind: "insight",
          label: "Honest Burnout",
          text: "Just one chapter after calling down fire from heaven, Elijah collapses under a desert shrub—showing that even bold heroes of faith hit empty.",
        },
      },
      {
        title: "Bread, Water, and Rest",
        bookCode: "1KI",
        chapter: 19,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          5: "The Angel",
          7: "Angel of the LORD",
        },
        callout: {
          kind: "did-you-know",
          label: "Body Care First",
          text: "Before unpacking Elijah's fear or giving him a new mission, God sent hot bread baked on coals, fresh water, and two peaceful naps.",
        },
        quickCheck: {
          question: "How did the angel first care for exhausted Elijah under the broom tree?",
          options: [
            "By feeding him bread and water and letting him rest",
            "By scolding him for leaving Mount Carmel",
            "By sending fire to frighten Queen Jezebel",
          ],
          correctIndex: 0,
          feedback:
            "Yes! God met Elijah's physical exhaustion gently before addressing his discouraged heart.",
        },
      },
      {
        title: "Honest in the Cave",
        bookCode: "1KI",
        chapter: 19,
        startVerse: 9,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          9: "The LORD",
          10: "Elijah",
        },
        callout: {
          kind: "insight",
          label: "A Gentle Question",
          text: "God already knew why Elijah was hiding at Mount Horeb—He asked \"What are you doing here?\" to invite Elijah to pour out what hurt.",
        },
      },
      {
        title: "A Still, Small Voice",
        bookCode: "1KI",
        chapter: 19,
        startVerse: 11,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          11: "The LORD",
          13: "A Voice",
          14: "Elijah",
        },
        callout: {
          kind: "did-you-know",
          label: "Power in Quietness",
          text: "Wind, earthquake, and fire split the mountain, yet God chose to meet His weary prophet in a quiet whisper—proving He is closer than we think.",
        },
      },
      {
        title: "Never Truly Alone",
        bookCode: "1KI",
        chapter: 19,
        startVerse: 15,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          15: "The LORD",
          16: "The LORD",
          17: "The LORD",
          18: "The LORD",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "When loneliness lied and told Elijah he was the last faithful person alive, God gently pointed out seven thousand others He was holding close.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "1KI",
      chapter: 19,
      verse: 12,
      label: "1 Kings 19:12",
      whyItMatters:
        "God does not only show up in booming fireworks—He loves to step right into our quiet, exhausted moments with a gentle voice.",
    },
    inlineWords: [
      {
        match: "zealous",
        term: "Zealous",
        definition:
          "Deeply passionate and fiercely devoted to honoring God even when everyone else drifts away.",
      },
      {
        match: "covenant",
        term: "Covenant",
        definition:
          "A solemn, lasting promise-relationship between God and His people built on faithfulness and love.",
      },
      {
        match: "reserved",
        term: "Reserved",
        definition:
          "Kept safe and set aside by God—Elijah could not see them yet, but God knew every single one by name.",
      },
    ],
  },

  "beg-50-jonah-fish": {
    beforeYouRead:
      "Count how many times the narrator says Jonah went \"down\" as he tries to outrun God—and watch who actually behaves more kindly during the storm.",
    beats: [
      {
        title: "Sailing the Opposite Way",
        bookCode: "JON",
        chapter: 1,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          2: "The LORD",
        },
        callout: {
          kind: "did-you-know",
          label: "Wrong Direction",
          text: "Nineveh lay about 550 miles east; Tarshish sat over 2,000 miles west—Jonah literally bought a ticket toward the far edge of the known world.",
        },
      },
      {
        title: "A Storm Hits the Ship",
        bookCode: "JON",
        chapter: 1,
        startVerse: 4,
        endVerse: 6,
        dialogueMode: true,
        speakerOverrides: {
          6: "The Captain",
        },
        callout: {
          kind: "insight",
          label: "Asleep at the Bottom",
          text: "While pagan sailors desperately threw cargo overboard and prayed for mercy, God's own prophet crawled downstairs and fell fast asleep.",
        },
        quickCheck: {
          question: "Where was Jonah while the sailors fought the violent storm?",
          options: [
            "Steering the ship back toward Joppa",
            "Praying loudly at the front of the deck",
            "Fast asleep in the lowest part of the ship",
          ],
          correctIndex: 2,
          feedback:
            "Right! Running from God left Jonah so numb he slept right through the danger.",
        },
      },
      {
        title: "The Lot Falls on Jonah",
        bookCode: "JON",
        chapter: 1,
        startVerse: 7,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          7: "The Sailors",
          8: "The Sailors",
          9: "Jonah",
          10: "The Sailors",
        },
        callout: {
          kind: "insight",
          label: "Ironic Confession",
          text: "Jonah confessed he worshiped the Maker of the sea and dry land—yet he had just boarded a boat on that very sea trying to hide from Him.",
        },
      },
      {
        title: "Rowing Against the Waves",
        bookCode: "JON",
        chapter: 1,
        startVerse: 11,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          11: "The Sailors",
          12: "Jonah",
          14: "The Sailors",
        },
        callout: {
          kind: "did-you-know",
          label: "Unexpected Compassion",
          text: "The foreign sailors rowed as hard as they could to spare Jonah's life, showing more tender mercy than the prophet himself felt for Nineveh.",
        },
      },
      {
        title: "Rescued by a Great Fish",
        bookCode: "JON",
        chapter: 1,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: false,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "The great fish was not God's trap—it was His lifeboat! Even when we run the wrong way, God catches us and preserves us for a second chance.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JON",
      chapter: 1,
      verse: 17,
      label: "Jonah 1:17",
      whyItMatters:
        "Even the sea obeys God's rescuing hand, and Jesus later pointed to Jonah's three days inside the fish as a preview of His own empty tomb.",
    },
    inlineWords: [
      {
        match: "calamity",
        term: "Calamity",
        definition:
          "A sudden, terrifying disaster—the sailors sensed this storm was no ordinary weather.",
      },
      {
        match: "appointed",
        strongs: "H4487",
        term: "Appointed",
        definition:
          "Carefully assigned and sent right on cue—God personally arranged that rescue fish at the exact moment Jonah sank.",
      },
      {
        match: "fish",
        strongs: "H1709",
        term: "Great Fish",
        definition:
          "The Hebrew simply means a massive sea creature—God used creation itself as an emergency lifeboat for His runaway prophet.",
      },
    ],
  },

  "beg-51-jonah-mercy": {
    beforeYouRead:
      "Listen for how surprisingly fast Nineveh turns around—and then notice why God's kindness actually frustrates the man who preached it.",
    beats: [
      {
        title: "A Second Chance",
        bookCode: "JON",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "The LORD",
          4: "Jonah",
        },
        callout: {
          kind: "did-you-know",
          label: "Five Words in Hebrew",
          text: "Jonah's entire sermon was only five Hebrew words and didn't even mention repentance—yet God's Spirit moved an entire city to listen.",
        },
      },
      {
        title: "A King in Sackcloth",
        bookCode: "JON",
        chapter: 3,
        startVerse: 5,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          7: "King of Nineveh",
        },
        callout: {
          kind: "insight",
          label: "From Throne to Ashes",
          text: "The ruler of Israel's fiercest enemy traded his royal robe for scratchy mourning cloth—humility swept the whole city from top to bottom.",
        },
        quickCheck: {
          question: "How did the king of Nineveh respond when he heard Jonah's warning?",
          options: [
            "He arrested Jonah and threw him in prison",
            "He stepped off his throne, wore sackcloth, and called a citywide fast",
            "He laughed and ignored the five-word message",
          ],
          correctIndex: 1,
          feedback:
            "Exactly right—even the king humbled himself and hoped God would show mercy!",
        },
      },
      {
        title: "God Relents With Mercy",
        bookCode: "JON",
        chapter: 3,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          8: "King of Nineveh",
          9: "King of Nineveh",
        },
        callout: {
          kind: "insight",
          label: "Mercy First",
          text: "The instant God saw Nineveh genuinely turn from violence, He gladly put judgment aside—forgiveness is always what His heart prefers.",
        },
      },
      {
        title: "Jonah's Grudge vs. God's Heart",
        bookCode: "JON",
        chapter: 4,
        startVerse: 1,
        endVerse: 2,
        dialogueMode: true,
        speakerOverrides: {
          2: "Jonah",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Jonah ran because he knew God was too kind to refuse repentant enemies—and God's patient love still reaches every outsider today.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JON",
      chapter: 4,
      verse: 2,
      label: "Jonah 4:2",
      whyItMatters:
        "Jonah accidentally gives one of the warmest summaries of God's character in the whole Bible: gracious, compassionate, slow to anger, and rich in love.",
    },
    inlineWords: [
      {
        match: "sackcloth",
        term: "Sackcloth",
        definition:
          "Rough, scratchy cloth worn to show deep sorrow for wrongdoing and a humble heart before God.",
      },
      {
        match: "gracious",
        strongs: "H2587",
        term: "Gracious",
        definition:
          "Eager to show kindness and favor even to people who have not earned it.",
      },
      {
        match: "compassionate",
        strongs: "H7349",
        term: "Compassionate",
        definition:
          "Deeply tender and moved with pity, like a loving parent whose heart aches for a hurting child.",
      },
    ],
  },

  "beg-e6-isaiah-throne": {
    beforeYouRead:
      "Picture what happens when an ordinary human suddenly sees God's true greatness—notice how quickly fear turns into forgiveness and joyful purpose.",
    beats: [
      {
        title: "High and Exalted",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          3: "The Seraphim",
        },
        callout: {
          kind: "did-you-know",
          label: "Three Times Holy",
          text: "Israel's beloved earthly king had just died, shaking the nation—yet Isaiah looked up and saw the real King still calmly seated on His throne.",
        },
      },
      {
        title: "Undone in the Throne Room",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 4,
        endVerse: 5,
        dialogueMode: true,
        speakerOverrides: {
          5: "Isaiah",
        },
        callout: {
          kind: "insight",
          label: "Honest Confession",
          text: "Seeing God's spotless purity made Isaiah immediately aware of his own messy words—yet honesty is always the doorway to grace.",
        },
        quickCheck: {
          question: "What did the seraphim say fills the whole earth?",
          options: [
            "God's glory",
            "Fear and smoke",
            "The king's royal armies",
          ],
          correctIndex: 0,
          feedback:
            "Yes! God's dazzling goodness isn't trapped inside one temple—it overflows across the entire earth.",
        },
      },
      {
        title: "Cleansed and Sent",
        bookCode: "ISA",
        chapter: 6,
        startVerse: 6,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          7: "One of the Seraphim",
          8: "The LORD",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God never exposes our flaws to crush us—He wiped away Isaiah's guilt first so the trembling prophet could answer, \"Here am I. Send me!\"",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "ISA",
      chapter: 6,
      verse: 8,
      label: "Isaiah 6:8",
      whyItMatters:
        "Notice the order: God forgives first, and only then invites Isaiah to serve. Grace always fuels a willing heart.",
    },
    inlineWords: [
      {
        match: "seraphim",
        term: "Seraphim",
        definition:
          "Glowing heavenly beings whose name means \"burning ones,\" honoring God's holiness with covered faces and joyful praise.",
      },
      {
        match: "iniquity",
        term: "Iniquity",
        definition:
          "Crookedness or guilt—all the ways our hearts bend away from what is right and good.",
      },
      {
        match: "atoned",
        term: "Atoned",
        definition:
          "Covered and completely cleared away, so nothing stood between Isaiah and God anymore.",
      },
    ],
  },

  "beg-47-fiery-furnace": {
    beforeYouRead:
      "Listen closely to the three words that turn brave refusal into unforgettable faith: \"even if\"—and watch who walks straight into the flames beside them.",
    beats: [
      {
        title: "The Threat of the Furnace",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          14: "King Nebuchadnezzar",
          15: "King Nebuchadnezzar",
          16: "The Three Friends",
        },
        callout: {
          kind: "did-you-know",
          label: "World Superpower",
          text: "Nebuchadnezzar ruled the mightiest empire on earth and asked, \"What god can deliver you?\"—he was about to find out personally.",
        },
      },
      {
        title: "Even If He Does Not",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 17,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          17: "The Three Friends",
          18: "The Three Friends",
        },
        callout: {
          kind: "insight",
          label: "Unconditional Loyalty",
          text: "The three friends knew God could rescue them—and loved Him enough to stay faithful even if He chose a different path.",
        },
        quickCheck: {
          question: "What did the three friends say if God chose not to pull them out of the fire?",
          options: [
            "They would quietly bow just once to stay safe",
            "They would flee back to Judah under cover of night",
            "They still would not worship the king's golden statue",
          ],
          correctIndex: 2,
          feedback:
            "That's rock-solid trust—loyalty to God even when we don't get the outcome we hope for!",
        },
      },
      {
        title: "Into the Blazing Flames",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 21,
        endVerse: 24,
        dialogueMode: true,
        speakerOverrides: {
          24: "King Nebuchadnezzar",
        },
        callout: {
          kind: "insight",
          label: "Ropes Burned, Men Free",
          text: "Heated seven times hotter, the furnace killed the soldiers standing outside—yet inside, the king leaped up stunned by what he saw.",
        },
      },
      {
        title: "A Fourth Man in the Fire",
        bookCode: "DAN",
        chapter: 3,
        startVerse: 25,
        endVerse: 28,
        dialogueMode: true,
        speakerOverrides: {
          25: "King Nebuchadnezzar",
          26: "King Nebuchadnezzar",
          28: "King Nebuchadnezzar",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God didn't keep His friends out of the heat—He stepped right into the flames beside them, leaving not even the smell of smoke on their coats.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "DAN",
      chapter: 3,
      verse: 18,
      label: "Daniel 3:18",
      whyItMatters:
        "True faith doesn't treat God like a vending machine; it loves and trusts Him even when the rescue isn't guaranteed.",
    },
    inlineWords: [
      {
        match: "fiery",
        strongs: "H5135",
        term: "Fiery",
        definition:
          "Blazing with intense, roaring heat—an ancient brick kiln hot enough to melt away everything inside.",
      },
      {
        match: "satraps",
        term: "Satraps",
        definition:
          "Powerful provincial governors across Babylon—every top official stood watching God's miracle up close.",
      },
      {
        match: "singed",
        term: "Singed",
        definition:
          "Even lightly scorched at the tips—not one single hair on their heads was touched by the flames.",
      },
    ],
  },

  "beg-48-lions-den-1": {
    beforeYouRead:
      "Notice what Daniel does the very moment he learns praying is illegal—no shouting, no sneaking, just the same steady habit he kept all his life.",
    beats: [
      {
        title: "A Jealous Trap",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 6,
        endVerse: 9,
        dialogueMode: true,
        speakerOverrides: {
          6: "Rival Officials",
          7: "Rival Officials",
          8: "Rival Officials",
        },
        callout: {
          kind: "did-you-know",
          label: "Flattery as a Weapon",
          text: "Because Daniel's work was completely spotless, his rivals could only trap him by outlawing his daily devotion to God.",
        },
      },
      {
        title: "Open Windows, Steady Prayer",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 10,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          12: "Rival Officials",
        },
        callout: {
          kind: "insight",
          label: "Thanksgiving in Crisis",
          text: "Even facing lions, Daniel knelt and gave *thanks*—long years of daily trust turn sudden panic into quiet steadiness.",
        },
        quickCheck: {
          question: "How did Daniel respond when he learned the new law banned praying to God?",
          options: [
            "He stopped praying for thirty days to obey the king",
            "He kept praying and thanking God three times a day just as before",
            "He locked himself in a cellar with no windows",
          ],
          correctIndex: 1,
          feedback:
            "Yes! Lifelong faithfulness made courage feel natural when pressure arrived.",
        },
      },
      {
        title: "A Reluctant King's Order",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          13: "Rival Officials",
          15: "Rival Officials",
          16: "King Darius",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Even a pagan king noticed Daniel's steady walk with God—and whispered a hopeful blessing that the God Daniel served every day would rescue him.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "DAN",
      chapter: 6,
      verse: 10,
      label: "Daniel 6:10",
      whyItMatters:
        "Daniel's quiet \"just as he had done before\" proves big-moment courage is built in ordinary daily faithfulness.",
    },
    inlineWords: [
      {
        match: "decree",
        term: "Decree",
        definition:
          "An official royal order—under Persian custom, once signed by the king it could not be taken back.",
      },
      {
        match: "repealed",
        term: "Repealed",
        definition:
          "Canceled or undone—even King Darius himself was boxed in by his own hasty signature.",
      },
      {
        match: "prayed",
        strongs: "H6739",
        term: "Prayed",
        definition:
          "Spoke humbly and warmly to God—this Aramaic word paints a heart bent low in honest, thankful trust.",
      },
    ],
  },

  "beg-49-lions-den-2": {
    beforeYouRead:
      "Contrast the sleepless king pacing his palace with Daniel resting calmly beside hungry lions—and watch who ends up praising God at sunrise.",
    beats: [
      {
        title: "Sealed Stone, Sleepless Night",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 17,
        endVerse: 19,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Foreshadowing Easter",
          text: "A stone rolled across an opening and sealed by officials—just like Jesus' tomb centuries later, no human seal can lock out the living God.",
        },
      },
      {
        title: "Mouths Shut Tight",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 20,
        endVerse: 22,
        dialogueMode: true,
        speakerOverrides: {
          20: "King Darius",
          21: "Daniel",
          22: "Daniel",
        },
        callout: {
          kind: "insight",
          label: "Calm From the Pit",
          text: "King Darius shouted in anguish, and Daniel answered with polite royal warmth—God had turned a pit of terror into a quiet sanctuary.",
        },
        quickCheck: {
          question: "How did Daniel explain surviving the night inside the lions' den?",
          options: [
            "God sent His angel to shut the lions' mouths",
            "The lions had already been fed earlier that evening",
            "Daniel found a hidden ledge the lions couldn't reach",
          ],
          correctIndex: 0,
          feedback:
            "That's right—Daniel gave 100% of the credit to God's faithful rescue!",
        },
      },
      {
        title: "Not a Single Wound",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 23,
        endVerse: 25,
        dialogueMode: true,
        speakerOverrides: {
          25: "King Darius",
        },
        callout: {
          kind: "insight",
          label: "Trust Rewarded",
          text: "The narrator sums up the whole miracle in six gentle words: \"because he had trusted in his God.\" Trust never puts us to shame.",
        },
      },
      {
        title: "The Living God Reigns",
        bookCode: "DAN",
        chapter: 6,
        startVerse: 26,
        endVerse: 28,
        dialogueMode: true,
        speakerOverrides: {
          26: "King Darius",
          27: "King Darius",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God rescued Daniel so clearly that a mighty emperor wrote to every nation praising the living God whose kingdom will never end.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "DAN",
      chapter: 6,
      verse: 26,
      label: "Daniel 6:26",
      whyItMatters:
        "Empires rise and fade, but God is alive right now—and His caring kingdom outlasts every earthly threat.",
    },
    inlineWords: [
      {
        match: "signet",
        term: "Signet Ring",
        definition:
          "A carved royal ring pressed into soft clay or wax so everyone knew the seal could not be tampered with.",
      },
      {
        match: "angel",
        strongs: "H4398",
        term: "Angel",
        definition:
          "God's heavenly messenger—sent straight into the dark pit to stand watch over Daniel all night.",
      },
      {
        match: "shut",
        strongs: "H5463",
        term: "Shut",
        definition:
          "Firmly locked closed—the same God who closed the jaws of lions holds full power over whatever scares you.",
      },
    ],
  },

  "beg-e8-ezra-temple": {
    beforeYouRead:
      "Listen for the strange, beautiful mix of sounds when Jerusalem's new foundation is laid—both joyful singing and loud tears rising together.",
    beats: [
      {
        title: "Laying the New Foundation",
        bookCode: "EZR",
        chapter: 3,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Trumpets and Cymbals",
          text: "Even before a single wall went up, the returning families put on worship robes and dusted off King David's old praise songs.",
        },
      },
      {
        title: "Tears and Shouts Together",
        bookCode: "EZR",
        chapter: 3,
        startVerse: 11,
        endVerse: 13,
        dialogueMode: true,
        speakerOverrides: {
          11: "Priests & Levites",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God made room for both the older folks grieving what was lost and the younger ones cheering what was beginning—His love endures forever through both.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EZR",
      chapter: 3,
      verse: 11,
      label: "Ezra 3:11",
      whyItMatters:
        "They praised God for His goodness while the temple was still only a bare foundation—gratitude anchors every fresh start.",
    },
    inlineWords: [
      {
        match: "foundation",
        term: "Foundation",
        definition:
          "The strong base stones set down first—smaller than Solomon's old temple, yet proof that God kept His promise to bring them home.",
      },
      {
        match: "responsively",
        term: "Responsively",
        definition:
          "Back-and-forth group singing, where one choir sang a line and another answered back in rhythm.",
      },
      {
        match: "loving devotion",
        term: "Loving Devotion",
        definition:
          "God's steady, unbreakable covenant love that never runs dry—not even after seventy years in exile.",
      },
    ],
  },

  "beg-42-esther-time": {
    beforeYouRead:
      "Even though God's name isn't spoken once in this scene, notice how every piece of timing points straight to His quiet hand behind the curtain.",
    beats: [
      {
        title: "Mourning at the King's Gate",
        bookCode: "EST",
        chapter: 4,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: false,
        callout: {
          kind: "insight",
          label: "Grief Outside the Palace",
          text: "Inside the palace walls, Queen Esther didn't even know her people were in danger—Mordecai's tears broke through her sheltered comfort.",
        },
      },
      {
        title: "A Secret Message",
        bookCode: "EST",
        chapter: 4,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Royal Security",
          text: "Since Mordecai couldn't enter the gate in mourning clothes, Hathach became a brave courier carrying the written death decree straight to Esther.",
        },
        quickCheck: {
          question: "Why did Esther send Hathach out to speak with Mordecai?",
          options: [
            "To hand Mordecai a golden scepter",
            "To warn him that the king was leaving Susa",
            "To find out what was troubling him and why he was mourning",
          ],
          correctIndex: 2,
          feedback:
            "Spot on—Esther cared enough to ask why her cousin was grieving, even when the truth was scary.",
        },
      },
      {
        title: "The Golden Scepter Law",
        bookCode: "EST",
        chapter: 4,
        startVerse: 9,
        endVerse: 11,
        dialogueMode: true,
        speakerOverrides: {
          11: "Esther",
        },
        callout: {
          kind: "insight",
          label: "Honest Fear",
          text: "Esther wasn't fearless—she hadn't been called to the king for thirty days, and stepping in uninvited could cost her life on the spot.",
        },
      },
      {
        title: "For Such a Time",
        bookCode: "EST",
        chapter: 4,
        startVerse: 12,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          13: "Mordecai",
          14: "Mordecai",
        },
        callout: {
          kind: "did-you-know",
          label: "Unseen Faithfulness",
          text: "Mordecai trusted that God would rescue His people either way—then gently invited Esther to step into the moment she was placed there for.",
        },
      },
      {
        title: "Three Days of Fasting",
        bookCode: "EST",
        chapter: 4,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          16: "Esther",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "God loves weaving ordinary, scared people into His rescue stories—giving Esther courage not because danger vanished, but because she wasn't alone.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EST",
      chapter: 4,
      verse: 14,
      label: "Esther 4:14",
      whyItMatters:
        "Even when life puts you somewhere unexpected, God may have positioned you right there to protect and bless someone else.",
    },
    inlineWords: [
      {
        match: "scepter",
        term: "Gold Scepter",
        definition:
          "The king's royal staff—holding it out was the only sign that an uninvited visitor was allowed to live.",
      },
      {
        match: "deliverance",
        strongs: "H3444",
        term: "Deliverance",
        definition:
          "Rescue and saving help—even without naming God aloud, Mordecai was confident rescue would come.",
      },
      {
        match: "time",
        strongs: "H6256",
        term: "Such a Time",
        definition:
          "An appointed season or moment—Mordecai saw God's quiet timing written all over Esther's life.",
      },
    ],
  },

  "beg-43-esther-courage": {
    beforeYouRead:
      "Watch how Esther speaks with calm, laser-sharp wisdom—turning Haman's own trap completely upside down inside one dinner room.",
    beats: [
      {
        title: "Esther's Brave Request",
        bookCode: "EST",
        chapter: 7,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "King Xerxes",
          3: "Esther",
          4: "Esther",
        },
        callout: {
          kind: "insight",
          label: "Wisdom Over Haste",
          text: "Esther waited, fasted, and spoke calmly at the second banquet—courage often pairs bravery with thoughtful timing.",
        },
      },
      {
        title: "Naming the Enemy",
        bookCode: "EST",
        chapter: 7,
        startVerse: 5,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          5: "King Xerxes",
          6: "Esther",
        },
        callout: {
          kind: "did-you-know",
          label: "The Truth Comes Out",
          text: "Haman had signed up for a royal dinner believing he was the favorite guest—in one clear sentence, Esther exposed his hidden plot.",
        },
        quickCheck: {
          question: "Who did Esther name when King Xerxes asked who planned to destroy her people?",
          options: [
            "Harbonah",
            "Haman",
            "Mordecai",
          ],
          correctIndex: 1,
          feedback:
            "Exactly! Esther gently but boldly pointed straight at Haman, leaving no room for excuses.",
        },
      },
      {
        title: "The Great Reversal",
        bookCode: "EST",
        chapter: 7,
        startVerse: 8,
        endVerse: 10,
        dialogueMode: true,
        speakerOverrides: {
          8: "King Xerxes",
          9: "Harbonah",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Haman fell into the very trap he built for Mordecai—God protects His people and never lets evil get the last word in His promise story.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "EST",
      chapter: 7,
      verse: 6,
      label: "Esther 7:6",
      whyItMatters:
        "One brave, truthful voice changed the fate of an entire nation—and kept the family line leading to Jesus safe.",
    },
    inlineWords: [
      {
        match: "life",
        strongs: "H5315",
        term: "My Life",
        definition:
          "Literally \"my soul\"—Esther bravely tied her own safety directly to the survival of her whole people.",
      },
      {
        match: "adversary",
        strongs: "H6887",
        term: "Adversary",
        definition:
          "A bitter foe who traps and pressures others—Esther refused to sugarcoat Haman's cruelty.",
      },
      {
        match: "gallows",
        term: "Gallows",
        definition:
          "A towering 75-foot pole Haman built to display his pride and crush Mordecai—turned into a dramatic reminder of God's justice.",
      },
    ],
  },

  "beg-e8-nehemiah-wall": {
    beforeYouRead:
      "Catch the lightning-fast prayer Nehemiah slips in between the king's question and his own answer—a habit anyone can try right in the middle of a stressful moment.",
    beats: [
      {
        title: "A Silent Arrow Prayer",
        bookCode: "NEH",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "King Artaxerxes",
          3: "Nehemiah",
          4: "King Artaxerxes",
        },
        callout: {
          kind: "insight",
          label: "One-Second Prayer",
          text: "Looking sad in front of a Persian king could be dangerous—so Nehemiah shot up a quick, silent prayer right before he opened his mouth.",
        },
      },
      {
        title: "Letters and Timber",
        bookCode: "NEH",
        chapter: 2,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          5: "Nehemiah",
          6: "King Artaxerxes",
          7: "Nehemiah",
          8: "Nehemiah",
        },
        callout: {
          kind: "did-you-know",
          label: "Ready to Ask",
          text: "Because Nehemiah had already prayed and thought ahead for months, he knew the exact travel letters and wood he needed when the door opened.",
        },
        quickCheck: {
          question: "What did Nehemiah do right before answering the king's question, \"What is your request?\"",
          options: [
            "He silently prayed to the God of heaven",
            "He asked for a week to think it over",
            "He bowed out of the room to ask Ezra",
          ],
          correctIndex: 0,
          feedback:
            "Yes! That tiny \"arrow prayer\" shows God hears us instantly even in the middle of a busy conversation.",
        },
      },
      {
        title: "Quiet Arrival at Jerusalem",
        bookCode: "NEH",
        chapter: 2,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: false,
        callout: {
          kind: "insight",
          label: "Listening First",
          text: "Not everyone celebrates when God's people heal broken places—Nehemiah rested three days and kept his plans quiet before speaking up.",
        },
      },
      {
        title: "Inspecting the Ruins by Night",
        bookCode: "NEH",
        chapter: 2,
        startVerse: 13,
        endVerse: 15,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Counting the Cost",
          text: "The rubble was so thick his donkey couldn't even pass through—Nehemiah wanted to see every broken gate with his own eyes before rallying anyone.",
        },
      },
      {
        title: "Let Us Start Rebuilding",
        bookCode: "NEH",
        chapter: 2,
        startVerse: 16,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          17: "Nehemiah",
          18: "The People",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "When Nehemiah shared how God's gracious hand had opened impossible doors, tired hearts caught fresh courage and picked up their tools together.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "NEH",
      chapter: 2,
      verse: 4,
      label: "Nehemiah 2:4",
      whyItMatters:
        "You don't need fancy words or a quiet church building to talk to God—He hears a one-heartbeat whisper right where you stand.",
    },
    inlineWords: [
      {
        match: "favor",
        term: "Favor",
        definition:
          "Warm approval and goodwill—Nehemiah humbly asked the king for grace before asking for supplies.",
      },
      {
        match: "gracious hand",
        term: "Gracious Hand",
        definition:
          "Nehemiah's favorite way of saying God Himself was gently guiding, backing, and opening every door.",
      },
      {
        match: "inspected",
        term: "Inspected",
        definition:
          "Looked closely and carefully at the real damage—wise builders face what's broken before starting fresh.",
      },
    ],
  },

  "beg-e8-malachi-sun": {
    beforeYouRead:
      "Read this as the warm final page of the Old Testament—notice how God promises to remember quiet faithfulness and bring healing like sunrise.",
    beats: [
      {
        title: "A Scroll of Remembrance",
        bookCode: "MAL",
        chapter: 3,
        startVerse: 16,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          17: "The LORD of Hosts",
          18: "The LORD of Hosts",
        },
        callout: {
          kind: "did-you-know",
          label: "Never Overlooked",
          text: "Persian kings wrote loyal deeds in a royal record book—God promises He listens in and writes down every person who quietly honors His name.",
        },
      },
      {
        title: "Sunrise With Healing Wings",
        bookCode: "MAL",
        chapter: 4,
        startVerse: 1,
        endVerse: 3,
        dialogueMode: true,
        speakerOverrides: {
          1: "The LORD of Hosts",
          2: "The LORD of Hosts",
          3: "The LORD of Hosts",
        },
        callout: {
          kind: "insight",
          label: "Joy Like Calves",
          text: "Picture young calves bursting out into spring sunshine after a long winter in the barn—that's the freedom God promises His people!",
        },
        quickCheck: {
          question: "What does Malachi compare the coming restoration to for those who honor God?",
          options: [
            "A tall stone tower built on Zion",
            "A calm river crossing the desert",
            "The sun of righteousness rising with healing in its wings",
          ],
          correctIndex: 2,
          feedback:
            "Beautiful—like first light warming a dark valley, God's healing always breaks the night!",
        },
      },
      {
        title: "Turning Hearts Home",
        bookCode: "MAL",
        chapter: 4,
        startVerse: 4,
        endVerse: 6,
        dialogueMode: true,
        speakerOverrides: {
          4: "The LORD of Hosts",
          5: "The LORD of Hosts",
          6: "The LORD of Hosts",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "The Old Testament closes with a tender promise to turn parents' and children's hearts back together—setting the stage for John the Baptist and Jesus.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "MAL",
      chapter: 4,
      verse: 2,
      label: "Malachi 4:2",
      whyItMatters:
        "For anyone who feels like they've waited through a long dark night, Malachi promises God's story ends in sunrise, healing, and joy.",
    },
    inlineWords: [
      {
        match: "treasured possession",
        term: "Treasured Possession",
        definition:
          "Something precious and fiercely prized—God doesn't merely tolerate His people; He treasures them as His own.",
      },
      {
        match: "stubble",
        term: "Stubble",
        definition:
          "Dry leftover straw after harvest—evil looks intimidating now, yet it cannot last when God sets things right.",
      },
      {
        match: "wings",
        term: "Healing Wings",
        definition:
          "A warm poetic picture of golden sunbeams stretching across the morning sky like outstretched wings.",
      },
    ],
  },

  "beg-52-birth-of-jesus": {
    beforeYouRead:
      "Notice who gets invited first to history's greatest royal birth announcement—not kings or priests, just tired shepherds working the night shift.",
    beats: [
      {
        title: "Journey to Bethlehem",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "God Uses an Empire",
          text: "Caesar Augustus thought he was just counting taxpayers, yet God used that Roman census to fulfill a 700-year-old promise that Messiah would be born in Bethlehem.",
        },
      },
      {
        title: "A Baby in a Manger",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: false,
        callout: {
          kind: "insight",
          label: "Humble Welcome",
          text: "The Maker of stars arrived without a palace, trumpet, or guest room—wrapped in simple strips of cloth and laid inside an animal feeding trough.",
        },
        quickCheck: {
          question: "Who were the very first people in Luke's story to hear that Jesus had been born?",
          options: [
            "Roman soldiers guarding the road",
            "Shepherds watching their flocks in the fields at night",
            "The high priest inside the Jerusalem temple",
          ],
          correctIndex: 1,
          feedback:
            "Yes! God sent heaven's loudest choir to ordinary night-shift workers nobody else noticed.",
        },
      },
      {
        title: "Good News for All",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          10: "The Angel",
          11: "The Angel",
          12: "The Angel",
        },
        callout: {
          kind: "did-you-know",
          label: "First Words: Don't Fear",
          text: "The angel opens with reassurance, then announces \"good news of great joy\"—not just for one elite group, but for all the people.",
        },
      },
      {
        title: "Heaven Sings Peace",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          14: "Heavenly Host",
          15: "The Shepherds",
        },
        callout: {
          kind: "insight",
          label: "Hurrying to See",
          text: "The shepherds didn't debate what they heard—they hurried straight to Bethlehem and found the tiny King resting exactly as promised.",
        },
      },
      {
        title: "Treasured in the Heart",
        bookCode: "LUK",
        chapter: 2,
        startVerse: 17,
        endVerse: 20,
        dialogueMode: false,
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "In Bethlehem, God stepped down low enough to be held in human arms—proving He is humble, near, and eager to rescue the overlooked.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "LUK",
      chapter: 2,
      verse: 11,
      label: "Luke 2:11",
      whyItMatters:
        "This single sentence holds the heart of Christmas: the Savior, the promised King, and the Lord Himself has arrived—for you.",
    },
    inlineWords: [
      {
        match: "manger",
        term: "Manger",
        definition:
          "A simple feeding trough for animals—often carved from stone in Bethlehem—showing how humbly Jesus entered our world.",
      },
      {
        match: "good news",
        strongs: "G2097",
        term: "Good News",
        definition:
          "Literally \"gospel\"—a joyful royal announcement that changes everything for everyone who hears it.",
      },
      {
        match: "Savior",
        strongs: "G4990",
        term: "Savior",
        definition:
          "A rescuer and deliverer—Jesus didn't come just to give moral advice, but to save us completely.",
      },
    ],
  },

  "beg-53-baptism-temptation": {
    beforeYouRead:
      "Pay close attention to the order of events: first the Father shouts His delight over Jesus—before Jesus performs a single miracle—and only then comes the desert test.",
    beats: [
      {
        title: "Loved Before a Miracle",
        bookCode: "MAT",
        chapter: 3,
        startVerse: 13,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          14: "John",
          15: "Jesus",
          17: "A Voice From Heaven",
        },
        callout: {
          kind: "did-you-know",
          label: "Father, Son, and Spirit",
          text: "All three Persons of the Trinity appear together right at the start: Jesus stepping out of the water, the Spirit resting like a dove, and the Father speaking love.",
        },
      },
      {
        title: "Stones Into Bread",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          3: "The Tempter",
          4: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Attacking Identity",
          text: "Notice how the tempter echoes the Father's words with a sly \"If\"—trying to make Jesus prove His identity instead of simply trusting it.",
        },
        quickCheck: {
          question: "What did Jesus use to answer every single one of the devil's temptations?",
          options: [
            "Quotes from God's written Word (Scripture)",
            "A loud crowd of disciples shouting back",
            "Fire called down from the sky",
          ],
          correctIndex: 0,
          feedback:
            "Right! Knowing God's Word anchored Jesus cleanly through every shortcut and lie.",
        },
      },
      {
        title: "A Test on the Temple",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 5,
        endVerse: 7,
        dialogueMode: true,
        speakerOverrides: {
          6: "The Devil",
          7: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Twisted Quotes",
          text: "Even the devil can quote a Bible verse out of context—Jesus answered by holding God's whole truth together instead of chasing spectacle.",
        },
      },
      {
        title: "Victory Through God's Word",
        bookCode: "MAT",
        chapter: 4,
        startVerse: 8,
        endVerse: 11,
        dialogueMode: true,
        speakerOverrides: {
          9: "The Devil",
          10: "Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Where humanity and Israel stumbled in the wilderness, Jesus stood firm for us—so in Him, we start every battle already knowing we are beloved.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "MAT",
      chapter: 3,
      verse: 17,
      label: "Matthew 3:17",
      whyItMatters:
        "Before Jesus preached one sermon or healed one person, His Father called Him beloved—love always comes before performance.",
    },
    inlineWords: [
      {
        match: "beloved",
        strongs: "G27",
        term: "Beloved",
        definition:
          "Deeply cherished and treasured—the Father's proud love rested on Jesus before He ever did a single miracle.",
      },
      {
        match: "tempted",
        strongs: "G3985",
        term: "Tempted",
        definition:
          "Tested or pressured to take a shortcut—Jesus faced real hunger and real temptation so He could sympathize with ours.",
      },
      {
        match: "pinnacle",
        term: "Pinnacle",
        definition:
          "The highest edge or peak of the temple wall, towering dramatically above the valley below.",
      },
    ],
  },

  "beg-55-jesus-nicodemus": {
    beforeYouRead:
      "Watch a respected religious teacher tiptoe in after dark with honest questions—and receive the single most famous sentence Jesus ever spoke.",
    beats: [
      {
        title: "A Visitor After Dark",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "Nicodemus",
          3: "Jesus",
          4: "Nicodemus",
        },
        callout: {
          kind: "insight",
          label: "Safe to Ask",
          text: "Nicodemus was a senior teacher who probably felt embarrassed to ask publicly—yet Jesus warmly welcomed his nighttime curiosity.",
        },
      },
      {
        title: "Born of the Spirit",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          5: "Jesus",
          6: "Jesus",
          7: "Jesus",
          8: "Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "Like the Wind",
          text: "In Greek, \"Spirit\" and \"wind\" share the exact same word—you can't trap it in a box, yet you clearly feel the fresh life it brings.",
        },
        quickCheck: {
          question: "What everyday picture did Jesus use to describe someone born of the Spirit?",
          options: [
            "A stone tower built high on a hill",
            "A lamp glowing beside a bed",
            "The wind blowing freely wherever it wishes",
          ],
          correctIndex: 2,
          feedback:
            "Exactly—you can't always see the wind itself, yet you clearly see and feel its effects!",
        },
      },
      {
        title: "Earthly and Heavenly Things",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          9: "Nicodemus",
          10: "Jesus",
          11: "Jesus",
          12: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "More Than Rules",
          text: "Nicodemus had memorized Scripture his whole life, yet Jesus invited him beyond checklists into a brand-new heart made alive by God.",
        },
      },
      {
        title: "Lifted Up Like Moses",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 13,
        endVerse: 15,
        dialogueMode: true,
        speakerOverrides: {
          13: "Jesus",
          14: "Jesus",
          15: "Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "A Rescue Look",
          text: "In Numbers 21, snake-bitten Israelites simply looked up at Moses' bronze serpent to live—Jesus hints He'll be lifted up on a cross so everyone who looks in trust is saved.",
        },
      },
      {
        title: "Love That Sends a Son",
        bookCode: "JHN",
        chapter: 3,
        startVerse: 16,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          16: "Jesus",
          17: "Jesus",
          18: "Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Jesus didn't come to hand the world a failing grade—God's love moved first, giving His one and only Son so everyone who trusts Him can come home alive.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JHN",
      chapter: 3,
      verse: 16,
      label: "John 3:16",
      whyItMatters:
        "If the entire Bible were distilled into one warm sentence, it would be this: God loved us first and gave His very best to save us.",
    },
    inlineWords: [
      {
        match: "born again",
        term: "Born Again",
        definition:
          "Literally \"born from above\"—a fresh spiritual start given by God's Spirit, not trying harder to fix yourself.",
      },
      {
        match: "loved",
        strongs: "G25",
        term: "So Loved",
        definition:
          "Active, giving, unconditional love—God's love isn't just a warm feeling, it gave up His own Son for us.",
      },
      {
        match: "condemn",
        term: "Condemn",
        definition:
          "To declare guilty and cast aside—Jesus made clear His rescue mission was to save the world, not bury it in shame.",
      },
    ],
  },

  "beg-54-beatitudes": {
    beforeYouRead:
      "Read slowly and notice which kinds of people Jesus calls \"blessed\"—not the loudest or richest, but the very folks the world usually skips past.",
    beats: [
      {
        title: "Blessing for the Hurting",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          3: "Jesus",
          4: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Upside-Down Kingdom",
          text: "In God's kingdom, admitting you're empty and grieving doesn't disqualify you—it puts you right in the front row for God's comfort.",
        },
      },
      {
        title: "Hungry Hearts Filled",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: true,
        speakerOverrides: {
          5: "Jesus",
          6: "Jesus",
          7: "Jesus",
          8: "Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "Strength Under Control",
          text: "Biblical \"meek\" never means weak or timid—it describes quiet strength that stays gentle because it trusts God to defend what is right.",
        },
        quickCheck: {
          question: "According to Jesus, what promise belongs to those who mourn?",
          options: [
            "They will quickly forget what happened",
            "They will be comforted",
            "They will become wealthy rulers",
          ],
          correctIndex: 1,
          feedback:
            "Yes! Jesus never tells grieving people to pretend they're fine—He promises real comfort.",
        },
      },
      {
        title: "Peacemakers and Joy",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 9,
        endVerse: 12,
        dialogueMode: true,
        speakerOverrides: {
          9: "Jesus",
          10: "Jesus",
          11: "Jesus",
          12: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Family Resemblance",
          text: "Jesus calls peacemakers \"sons of God\" because building real peace makes you look just like our reconciling Father.",
        },
      },
      {
        title: "Salt and Light",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 13,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          13: "Jesus",
          14: "Jesus",
          15: "Jesus",
          16: "Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Jesus shines His warmth into dark neighborhoods through ordinary kindness—so when people see your good deeds, they feel drawn toward your Father's goodness.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "MAT",
      chapter: 5,
      verse: 14,
      label: "Matthew 5:14",
      whyItMatters:
        "You don't have to shout to make a difference—a single steady lamp lights up an entire dark room.",
    },
    inlineWords: [
      {
        match: "Blessed",
        strongs: "G3107",
        term: "Blessed",
        definition:
          "Deeply favored and flourishing in God—not fragile happiness that fades when life gets rough.",
      },
      {
        match: "meek",
        term: "Meek",
        definition:
          "Gentle, humble, and self-controlled—not pushover weakness, but calm strength anchored in trust.",
      },
      {
        match: "light",
        strongs: "G5457",
        term: "Light",
        definition:
          "Bright warmth that pushes back darkness—Jesus calls everyday followers to reflect His goodness right where they live.",
      },
    ],
  },

  "beg-56-calming-storm": {
    beforeYouRead:
      "Picture a tiny wooden boat tossed by sudden Galilee waves—and ask yourself why Jesus could sleep peacefully right through the chaos.",
    beats: [
      {
        title: "Crossing at Evening",
        bookCode: "MRK",
        chapter: 4,
        startVerse: 35,
        endVerse: 36,
        dialogueMode: true,
        speakerOverrides: {
          35: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Inside the Plan",
          text: "Notice it was Jesus' own idea to cross to the other side—storms can still hit even when you are following Him right where He leads.",
        },
      },
      {
        title: "Asleep in the Storm",
        bookCode: "MRK",
        chapter: 4,
        startVerse: 37,
        endVerse: 38,
        dialogueMode: true,
        speakerOverrides: {
          38: "The Disciples",
        },
        callout: {
          kind: "did-you-know",
          label: "Honest Panic",
          text: "Several disciples were veteran fishermen who knew Galilee's sudden winds—when they woke Jesus crying \"Don't You care?\", they truly thought they were sinking.",
        },
        quickCheck: {
          question: "What was Jesus doing while violent waves broke over the disciples' boat?",
          options: [
            "Sleeping on a cushion in the stern",
            "Helping them bail water out with jars",
            "Rowing hard against the wind",
          ],
          correctIndex: 0,
          feedback:
            "Right! Exhausted from a long day of teaching, Jesus rested peacefully because He held total authority over the sea.",
        },
      },
      {
        title: "Silence! Be Still!",
        bookCode: "MRK",
        chapter: 4,
        startVerse: 39,
        endVerse: 41,
        dialogueMode: true,
        speakerOverrides: {
          39: "Jesus",
          40: "Jesus",
          41: "The Disciples",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "In the Old Testament, only God commands roaring seas—Jesus calmed wind and water with two quiet words so His friends would know who was right in the boat with them.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "MRK",
      chapter: 4,
      verse: 39,
      label: "Mark 4:39",
      whyItMatters:
        "Having Jesus with you doesn't mean the water stays flat—it means no storm ever gets the final say.",
    },
    inlineWords: [
      {
        match: "swamped",
        term: "Swamped",
        definition:
          "Filling rapidly with cold lake water until the boat sat dangerously low beneath the waves.",
      },
      {
        match: "stern",
        term: "Stern",
        definition:
          "The back end of the fishing boat, where the pilot steered—and where Jesus peacefully lay resting His head.",
      },
      {
        match: "calm",
        strongs: "G1055",
        term: "Perfectly Calm",
        definition:
          "Utterly glassy stillness—normally waves keep slapping for an hour after wind stops, yet here they flattened instantly.",
      },
    ],
  },

  "beg-57-feeding-5000": {
    beforeYouRead:
      "Compare how Philip counts the impossible price tag with how Jesus takes one small kid's lunch and turns it into an all-you-can-eat feast.",
    beats: [
      {
        title: "A Crowd on the Hillside",
        bookCode: "JHN",
        chapter: 6,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Passover Context",
          text: "Passover remembered how God fed Israel miraculously in the desert—John mentions it right here as a warm clue to what Jesus is about to do.",
        },
      },
      {
        title: "A Boy's Small Lunch",
        bookCode: "JHN",
        chapter: 6,
        startVerse: 5,
        endVerse: 9,
        dialogueMode: true,
        speakerOverrides: {
          5: "Jesus",
          7: "Philip",
          9: "Andrew",
        },
        callout: {
          kind: "insight",
          label: "Not Enough Math",
          text: "Even nearly eight months of wages couldn't give everyone a nibble—yet Andrew noticed one boy's tiny picnic and brought it straight to Jesus anyway.",
        },
        quickCheck: {
          question: "What did Andrew bring to Jesus to help feed the huge crowd?",
          options: [
            "A cart filled with wheat from nearby fields",
            "Two hundred silver coins collected from the crowd",
            "A boy's lunch of five barley loaves and two small fish",
          ],
          correctIndex: 2,
          feedback:
            "Yes! What looked tiny in human hands became more than enough in Jesus' hands.",
        },
      },
      {
        title: "Twelve Baskets Left Over",
        bookCode: "JHN",
        chapter: 6,
        startVerse: 10,
        endVerse: 13,
        dialogueMode: true,
        speakerOverrides: {
          10: "Jesus",
          12: "Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "Overflowing Plenty",
          text: "Notice Jesus didn't ration scraps—everyone ate as much as they wanted, and they gathered twelve full baskets left over, one for each disciple.",
        },
      },
      {
        title: "Stepping Away From Force",
        bookCode: "JHN",
        chapter: 6,
        startVerse: 14,
        endVerse: 15,
        dialogueMode: true,
        speakerOverrides: {
          14: "The People",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Jesus refuses to be forced into an earthly crown—He came to generously feed hungry hearts and gladly multiplies whatever small gift you place in His hands.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JHN",
      chapter: 6,
      verse: 11,
      label: "John 6:11",
      whyItMatters:
        "Giving thanks over a tiny lunch before passing it around shows us how God's abundance multiplies humble, willing offerings.",
    },
    inlineWords: [
      {
        match: "denarii",
        strongs: "G1220",
        term: "Denarii",
        definition:
          "Roman silver coins—one denarius equaled a full day's pay, so two hundred was roughly eight months' wages.",
      },
      {
        match: "barley",
        term: "Barley",
        definition:
          "Inexpensive everyday grain eaten mostly by poorer families—proving Jesus delights to use ordinary, humble gifts.",
      },
      {
        match: "loaves",
        strongs: "G740",
        term: "Loaves",
        definition:
          "Small flat bread cakes, each about the size of a pancake or dinner roll—just enough for one boy's lunch.",
      },
    ],
  },

  "beg-58-prodigal-son": {
    beforeYouRead:
      "Forget the wayward son for a moment and keep your eyes fixed on the father—watch how he responds before his son can even finish his practiced apology.",
    beats: [
      {
        title: "Demanding His Share",
        bookCode: "LUK",
        chapter: 15,
        startVerse: 11,
        endVerse: 14,
        dialogueMode: true,
        speakerOverrides: {
          12: "The Younger Son",
        },
        callout: {
          kind: "did-you-know",
          label: "A Shocking Request",
          text: "Asking for your inheritance while your dad was still alive was basically wishing him dead—yet the father grieved quietly and let his son go.",
        },
      },
      {
        title: "Coming to His Senses",
        bookCode: "LUK",
        chapter: 15,
        startVerse: 15,
        endVerse: 17,
        dialogueMode: true,
        speakerOverrides: {
          17: "The Younger Son",
        },
        callout: {
          kind: "insight",
          label: "Rock Bottom Clarity",
          text: "Feeding pigs was the lowest imaginable job for a Jewish boy—yet hunger finally woke him up to how good his father's house had always been.",
        },
        quickCheck: {
          question: "What made the father run out to meet his returning son?",
          options: [
            "He wanted to scold him away from the neighbors",
            "He saw him still in the distance and was filled with compassion",
            "The servants told him the son brought back gold",
          ],
          correctIndex: 1,
          feedback:
            "That's the heartbeat of the gospel—the father didn't wait for perfection; love ran first!",
        },
      },
      {
        title: "A Father Who Runs",
        bookCode: "LUK",
        chapter: 15,
        startVerse: 18,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          18: "The Younger Son",
          19: "The Younger Son",
        },
        callout: {
          kind: "did-you-know",
          label: "Joy Over Dignity",
          text: "Proper first-century patriarchs never lifted their robes to sprint in public—God gladly sets aside dignity just to hug returning kids faster.",
        },
      },
      {
        title: "Lost and Found Feast",
        bookCode: "LUK",
        chapter: 15,
        startVerse: 21,
        endVerse: 24,
        dialogueMode: true,
        speakerOverrides: {
          21: "The Younger Son",
          22: "The Father",
          23: "The Father",
          24: "The Father",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Before the son could even ask to be a servant, his father called for the best robe, family ring, and sandals—welcome home as a fully loved child.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "LUK",
      chapter: 15,
      verse: 20,
      label: "Luke 15:20",
      whyItMatters:
        "This single verse is Jesus' favorite portrait of His Father: watching the horizon, moved with deep compassion, running, hugging, and kissing us home.",
    },
    inlineWords: [
      {
        match: "squandered",
        term: "Squandered",
        definition:
          "Scattered recklessly until nothing was left—spending a lifetime's gift in a blur of empty living.",
      },
      {
        match: "compassion",
        strongs: "G4697",
        term: "Compassion",
        definition:
          "Deep, gut-level love and pity—the Greek literally pictures your whole heart turning inside out for someone you love.",
      },
      {
        match: "celebrate",
        strongs: "G2165",
        term: "Celebrate",
        definition:
          "Throw a joyful party full of gladness—heaven itself erupts with joy every time one wandering heart comes home.",
      },
    ],
  },

  "beg-59-last-supper": {
    beforeYouRead:
      "Feel the quiet shift between two unforgettable cups—the cup of joyful promise at the dinner table, and the bitter cup Jesus willingly accepts in the dark garden.",
    beats: [
      {
        title: "An Eagerly Desired Meal",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 14,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          15: "Jesus",
          16: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Love at the Table",
          text: "Even knowing betrayal and suffering waited just hours away, Jesus \"eagerly desired\" one more shared Passover meal with His friends.",
        },
      },
      {
        title: "The New Covenant Cup",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 17,
        endVerse: 20,
        dialogueMode: true,
        speakerOverrides: {
          17: "Jesus",
          18: "Jesus",
          19: "Jesus",
          20: "Jesus",
        },
        callout: {
          kind: "did-you-know",
          label: "Passover Rewritten",
          text: "Every year Passover pointed back to escaping Egypt; that night Jesus revealed the broken bread and poured cup pointed straight to His own rescue for us.",
        },
        quickCheck: {
          question: "What did Jesus call the cup He shared with His disciples after supper?",
          options: [
            "The new covenant in His blood",
            "The old law of Mount Sinai",
            "A farewell toast until harvest",
          ],
          correctIndex: 0,
          feedback:
            "Yes! With that cup, Jesus sealed a brand-new, unbreakable promise of forgiveness forever.",
        },
      },
      {
        title: "Not My Will, But Yours",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 39,
        endVerse: 42,
        dialogueMode: true,
        speakerOverrides: {
          40: "Jesus",
          42: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Honest Surrender",
          text: "Jesus didn't pretend the cross felt easy—He asked honestly if there were another way, then chose loving trust over self-protection.",
        },
      },
      {
        title: "Strength in the Anguish",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 43,
        endVerse: 46,
        dialogueMode: true,
        speakerOverrides: {
          46: "Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "No one dragged Jesus blindly to the cross—out of fierce love for His Father and for us, He felt every ounce of sorrow and walked straight forward anyway.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "LUK",
      chapter: 22,
      verse: 42,
      label: "Luke 22:42",
      whyItMatters:
        "This single honest prayer gives us permission to bring our real fears to God—while trusting His wise heart more than our own.",
    },
    inlineWords: [
      {
        match: "new covenant",
        strongs: "G1242",
        term: "New Covenant",
        definition:
          "A brand-new, lasting promise-agreement sealed not by animal sacrifices, but by Jesus' own love and forgiveness.",
      },
      {
        match: "cup",
        strongs: "G4221",
        term: "Cup",
        definition:
          "At dinner, the cup of rescued joy; in the garden, the bitter cup of suffering Jesus drank so we never have to.",
      },
      {
        match: "anguish",
        term: "Anguish",
        definition:
          "Deep, crushing emotional agony—showing how completely human and compassionate Jesus really is.",
      },
    ],
  },

  "beg-60-the-cross": {
    beforeYouRead:
      "Even in unbearable pain, watch Jesus keep caring for others—making sure His mother has a home and declaring His rescue mission 100% complete.",
    beats: [
      {
        title: "The Place of the Skull",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 16,
        endVerse: 19,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "Mocked as King",
          text: "Pilate meant the wooden sign as a cruel jab at Jerusalem's leaders, yet unknowingly nailed the truest headline in history right above Jesus' head.",
        },
      },
      {
        title: "King in Three Languages",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 20,
        endVerse: 23,
        dialogueMode: true,
        speakerOverrides: {
          21: "Chief Priests",
          22: "Pilate",
        },
        callout: {
          kind: "insight",
          label: "Announced to Every World",
          text: "Hebrew for faith, Latin for Rome, Greek for culture—every passerby could read in their own language that Jesus is King.",
        },
        quickCheck: {
          question: "Why were people from so many nations able to read Pilate's sign above the cross?",
          options: [
            "A Roman herald shouted it from the city wall",
            "The disciples painted it on banners across the road",
            "It was written in three languages: Hebrew, Latin, and Greek",
          ],
          correctIndex: 2,
          feedback:
            "Exactly right—God announced Jesus' kingship to the whole wide world right from Golgotha!",
        },
      },
      {
        title: "Caring for His Mother",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 24,
        endVerse: 27,
        dialogueMode: true,
        speakerOverrides: {
          24: "The Soldiers",
          26: "Jesus",
          27: "Jesus",
        },
        callout: {
          kind: "insight",
          label: "Love in the Middle of Pain",
          text: "Right while carrying the sin of the world, Jesus paused to make sure His widowed mother would be cared for like family.",
        },
      },
      {
        title: "It Is Finished",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 28,
        endVerse: 30,
        dialogueMode: true,
        speakerOverrides: {
          28: "Jesus",
          30: "Jesus",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "\"It is finished\" wasn't a sigh of defeat—it was a shout of victory! Every debt was paid in full, opening the door home completely free.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JHN",
      chapter: 19,
      verse: 30,
      label: "John 19:30",
      whyItMatters:
        "In one triumphant Greek word—Tetelestai—Jesus declared our rescue complete. There is nothing left to earn or pay back.",
    },
    inlineWords: [
      {
        match: "cross",
        strongs: "G4716",
        term: "Cross",
        definition:
          "Rome's cruelest wooden symbol of shame, transformed by Jesus' willing sacrifice into history's greatest symbol of love.",
      },
      {
        match: "hyssop",
        term: "Hyssop",
        definition:
          "The exact leafy branch Israel used to brush Passover lamb's blood on their doorposts—a quiet echo of Exodus right at the cross.",
      },
      {
        match: "finished",
        strongs: "G5055",
        term: "It Is Finished",
        definition:
          "A single Greek victory word (Tetelestai) stamped on old receipts to mean \"Paid in full—mission accomplished!\"",
      },
    ],
  },

  "beg-61-resurrection": {
    beforeYouRead:
      "Watch how Mary Magdalene goes from blinding grief to stunned recognition—all because of one gentle, unmistakable word spoken by the risen Jesus.",
    beats: [
      {
        title: "Running in the Dark",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 1,
        endVerse: 4,
        dialogueMode: true,
        speakerOverrides: {
          2: "Mary Magdalene",
        },
        callout: {
          kind: "insight",
          label: "Early Morning Love",
          text: "Mary arrived before sunrise expecting only a quiet place to grieve—nobody expected the stone to already be rolled away.",
        },
      },
      {
        title: "Folded Linen Cloths",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 5,
        endVerse: 8,
        dialogueMode: false,
        callout: {
          kind: "did-you-know",
          label: "No Grave Robbers",
          text: "Thieves don't pause to unwrap a body and neatly roll up the face cloth—those calm linen cloths whispered that Jesus walked out alive and unhurried.",
        },
        quickCheck: {
          question: "What detail inside the empty tomb caught Peter's eye?",
          options: [
            "A glowing sword lying on the stone floor",
            "The head cloth rolled up separately from the linen cloths",
            "A carved wooden sign announcing Jesus had left",
          ],
          correctIndex: 1,
          feedback:
            "Yes! Everything was left neat and orderly—calm proof that no one stole the body.",
        },
      },
      {
        title: "Two Angels in White",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 9,
        endVerse: 13,
        dialogueMode: true,
        speakerOverrides: {
          13: "Two Angels & Mary",
        },
        callout: {
          kind: "insight",
          label: "Lingering in Grief",
          text: "The disciples headed home puzzled, yet Mary stayed outside weeping—and her staying meant she became the first eyewitness of the risen King.",
        },
      },
      {
        title: "Called by Name",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 14,
        endVerse: 16,
        dialogueMode: true,
        speakerOverrides: {
          15: "Jesus & Mary",
          16: "Jesus & Mary",
        },
        callout: {
          kind: "did-you-know",
          label: "Garden Echo",
          text: "Earlier Jesus taught that the Good Shepherd calls His sheep by name—the instant He said \"Mary,\" her tear-blurred eyes snapped wide open.",
        },
      },
      {
        title: "I Have Seen the Lord",
        bookCode: "JHN",
        chapter: 20,
        startVerse: 17,
        endVerse: 18,
        dialogueMode: true,
        speakerOverrides: {
          17: "Jesus",
          18: "Mary Magdalene",
        },
        callout: {
          kind: "gods-heart",
          label: "God's Heart",
          text: "Notice Jesus calls His frightened friends \"My brothers\" and shares \"My Father and your Father\"—death is beaten, and we're forever part of His family.",
        },
      },
    ],
    spotlightVerse: {
      bookCode: "JHN",
      chapter: 20,
      verse: 16,
      label: "John 20:16",
      whyItMatters:
        "The risen King of the universe isn't distant or rushed—He steps into gardens of grief and gently calls His friends by name.",
    },
    inlineWords: [
      {
        match: "tomb",
        term: "Tomb",
        definition:
          "A cave-like burial chamber carved into limestone rock and sealed shut with a heavy rolling stone.",
      },
      {
        match: "linen cloths",
        term: "Linen Cloths",
        definition:
          "Clean burial strips wrapped with fragrant spices—left neatly behind because Jesus didn't need them anymore.",
      },
      {
        match: "Rabboni",
        strongs: "G4462",
        term: "Rabboni",
        definition:
          "An affectionate Aramaic/Hebrew way of saying \"My beloved Teacher!\"—Mary recognized her Shepherd immediately.",
      },
    ],
  },
};
