export type MoodId =
  | "anxious"
  | "alone"
  | "angry"
  | "ashamed"
  | "exhausted"
  | "confused"
  | "hopeless"
  | "tempted"
  | "grieving"
  | "grateful";

export interface MoodResponseCard {
  id: string;
  headline: string;
  anchorRef: {
    label: string;
    bookCode: string;
    chapter: number;
    startVerse: number;
    endVerse: number;
  };
  godsHeartTruth: string;
  honestPrayer: string;
  groundingStep: string;
  relatedLessonSlug: string;
  godAttributeId: string;
}

export interface MoodRefugeItem {
  id: MoodId;
  label: string;
  shortPrompt: string;
  accentColor: string;
  cards: MoodResponseCard[];
}

/**
 * 10 Safe-Refuge Mood categories × 3 distinct cards each (30 total).
 * Built especially for teens & at-risk youth needing 60 seconds with God
 * on hard nights—zero preachiness, 100% honest grace.
 */
export const MOOD_REFUGE_ITEMS: MoodRefugeItem[] = [
  {
    id: "anxious",
    label: "Anxious",
    shortPrompt: "When thoughts won't slow down",
    accentColor: "#3C5A99",
    cards: [
      {
        id: "anxious-1",
        headline: "Let God Stand Guard Over Your Mind",
        anchorRef: { label: "Philippians 4:6–7", bookCode: "PHP", chapter: 4, startVerse: 6, endVerse: 7 },
        godsHeartTruth: "God isn't annoyed by your anxious thoughts. He invites you to dump every fear straight into His hands, and He promises peace that guards your chest like armor.",
        honestPrayer: "God, my mind is racing right now—please stand guard over my thoughts and lend me Your peace.",
        groundingStep: "Inhale 4 seconds, hold 4, exhale 6—do that three times while loosening your shoulders.",
        relatedLessonSlug: "philippians-4-peace-and-contentment",
        godAttributeId: "peace-maker",
      },
      {
        id: "anxious-2",
        headline: "Jesus Speaks to Loud Storms",
        anchorRef: { label: "Mark 4:39–40", bookCode: "MRK", chapter: 4, startVerse: 39, endVerse: 40 },
        godsHeartTruth: "You don't have to calm the storm yourself. Jesus is right inside the boat with you, and His voice is louder than whatever feels terrifying tonight.",
        honestPrayer: "Jesus, say 'Peace, be still' to the storm inside me right now.",
        groundingStep: "Name 3 solid things you can see in the room right now to remind your brain you are safe.",
        relatedLessonSlug: "jesus-calms-the-storm",
        godAttributeId: "peace-maker",
      },
      {
        id: "anxious-3",
        headline: "You Only Have to Carry Today",
        anchorRef: { label: "Exodus 16:4", bookCode: "EXO", chapter: 16, startVerse: 4, endVerse: 4 },
        godsHeartTruth: "God gives fresh strength one morning at a time—never all ten years at once. You don't have to solve next month tonight.",
        honestPrayer: "Lord, give me just enough grace for the next hour and hold tomorrow for me.",
        groundingStep: "Write down one worry on paper, fold it over, and set it away from your bed or desk.",
        relatedLessonSlug: "manna-in-the-wilderness",
        godAttributeId: "provider",
      },
    ],
  },
  {
    id: "alone",
    label: "Alone",
    shortPrompt: "When nobody seems to get it",
    accentColor: "#6B4E71",
    cards: [
      {
        id: "alone-1",
        headline: "Nowhere You Go Is Out of Reach",
        anchorRef: { label: "Psalm 139:7–10", bookCode: "PSA", chapter: 139, startVerse: 7, endVerse: 10 },
        godsHeartTruth: "Even in a quiet room where nobody checks on you, God is closer than your own breath. His right hand stays steady on yours.",
        honestPrayer: "God, I feel really alone right now—let me feel how close You actually are.",
        groundingStep: "Place one hand over your chest and whisper, 'God is right here with me.'",
        relatedLessonSlug: "psalm-139-wonderfully-made",
        godAttributeId: "immanuel-near",
      },
      {
        id: "alone-2",
        headline: "The Shepherd Walks the Valley With You",
        anchorRef: { label: "Psalm 23:4", bookCode: "PSA", chapter: 23, startVerse: 4, endVerse: 4 },
        godsHeartTruth: "Dark valleys make everyone feel isolated, yet Jesus refuses to leave you behind. He walks beside you through every shadow.",
        honestPrayer: "Good Shepherd, thank You that I never actually walk into a dark night by myself.",
        groundingStep: "Send a simple emoji or 'hey' to one safe friend, mentor, or family member.",
        relatedLessonSlug: "the-shepherd-psalm",
        godAttributeId: "good-shepherd",
      },
      {
        id: "alone-3",
        headline: "Nothing Can Rip You Out of His Love",
        anchorRef: { label: "Romans 8:38–39", bookCode: "ROM", chapter: 8, startVerse: 38, endVerse: 39 },
        godsHeartTruth: "Loneliness is a loud feeling, not a final truth. Jesus tethered Himself to you with a love nothing in heaven or earth can break.",
        honestPrayer: "Jesus, remind my heart that I am deeply loved and never forgotten by You.",
        groundingStep: "Wrap up in a blanket or grab a warm drink and listen to the audio read-aloud above.",
        relatedLessonSlug: "life-in-the-spirit",
        godAttributeId: "eternal-unchanging",
      },
    ],
  },
  {
    id: "angry",
    label: "Angry",
    shortPrompt: "When everything feels unfair or boiling",
    accentColor: "#8C4A32",
    cards: [
      {
        id: "angry-1",
        headline: "Slow Down With the God Who Gets It",
        anchorRef: { label: "Psalm 34:17–18", bookCode: "PSA", chapter: 34, startVerse: 17, endVerse: 18 },
        godsHeartTruth: "God isn't scared of your frustration—He cares deeply when things are unfair. You can vent honestly to Him before taking it out on someone else.",
        honestPrayer: "God, I am mad right now and don't want to explode—hear me out and steady my heart.",
        groundingStep: "Take 60 seconds away from the person or screen making you angry and drink cold water.",
        relatedLessonSlug: "joseph-forgives-his-brothers",
        godAttributeId: "prayer-hearing",
      },
      {
        id: "angry-2",
        headline: "Evil Doesn't Get the Final Word",
        anchorRef: { label: "Genesis 50:20", bookCode: "GEN", chapter: 50, startVerse: 20, endVerse: 20 },
        godsHeartTruth: "When people cross the line, God sees it clearly—and He is way better at bringing justice and healing than revenge ever is.",
        honestPrayer: "Just God, I hand this unfair situation to You because You see every detail clearly.",
        groundingStep: "Write out what made you angry in 2 blunt sentences in My Stones, then take one deep exhale.",
        relatedLessonSlug: "joseph-meant-for-good",
        godAttributeId: "just-judge",
      },
      {
        id: "angry-3",
        headline: "Mercy Stronger Than Our Temper",
        anchorRef: { label: "Exodus 34:6", bookCode: "EXO", chapter: 34, startVerse: 6, endVerse: 6 },
        godsHeartTruth: "God Himself is slow to anger and overflowing with steady love. Asking Him for a cool head turns fire into strength instead of regret.",
        honestPrayer: "Father, give me Your patience right now so I don't say something I'll regret tonight.",
        groundingStep: "Wait 5 full minutes before hitting send on any heated text or reply.",
        relatedLessonSlug: "galatians-5-fruit-of-the-spirit",
        godAttributeId: "patient",
      },
    ],
  },
  {
    id: "ashamed",
    label: "Ashamed",
    shortPrompt: "When regret or guilt feels crushing",
    accentColor: "#B68A35",
    cards: [
      {
        id: "ashamed-1",
        headline: "The Father Runs Toward You",
        anchorRef: { label: "Luke 15:20", bookCode: "LUK", chapter: 15, startVerse: 20, endVerse: 20 },
        godsHeartTruth: "Shame tells you to hide; Jesus tells you to come home. God isn't waiting to lecture you—He sprints down the road with open arms.",
        honestPrayer: "Father, I messed up and feel embarrassed, yet I'm coming straight back into Your arms.",
        groundingStep: "Stop replaying the mistake for 30 seconds and picture the Father running toward you smiling.",
        relatedLessonSlug: "parable-of-the-prodigal-son",
        godAttributeId: "running-father",
      },
      {
        id: "ashamed-2",
        headline: "Zero Condemnation Over You",
        anchorRef: { label: "Romans 8:1", bookCode: "ROM", chapter: 8, startVerse: 1, endVerse: 1 },
        godsHeartTruth: "Jesus already stepped in front of the punishment you feared. If you belong to Him, the court stamp over your life reads: Not Guilty.",
        honestPrayer: "Jesus, quiet the shame accusing me and let me breathe inside Your forgiveness.",
        groundingStep: "Say quietly: 'In Christ, there is NO condemnation for me today.'",
        relatedLessonSlug: "life-in-the-spirit",
        godAttributeId: "justifier-defender",
      },
      {
        id: "ashamed-3",
        headline: "Clean Slate, Every Single Time",
        anchorRef: { label: "1 John 1:9", bookCode: "1JN", chapter: 1, startVerse: 9, endVerse: 9 },
        godsHeartTruth: "Bringing mistakes into God's light doesn't get you kicked out—it gets you washed clean. God's forgiveness is bigger than your repeat struggles.",
        honestPrayer: "God, I'm honest about what I did—thank You for washing me clean and giving me a fresh start.",
        groundingStep: "Wash your face with cool water as a simple physical reminder that grace makes things fresh.",
        relatedLessonSlug: "1-john-god-is-light-and-love",
        godAttributeId: "forgiving-redeemer",
      },
    ],
  },
  {
    id: "exhausted",
    label: "Exhausted",
    shortPrompt: "When you have zero energy left",
    accentColor: "#2D6A4F",
    cards: [
      {
        id: "exhausted-1",
        headline: "Warm Bread and a Gentle Whisper",
        anchorRef: { label: "1 Kings 19:5–8", bookCode: "1KI", chapter: 19, startVerse: 5, endVerse: 8 },
        godsHeartTruth: "Even prophets hit empty. When Elijah collapsed, God didn't scold him—He let him nap, fed him, and spoke softly. Rest isn't laziness; it's human.",
        honestPrayer: "Gentle God, I'm running on empty—thank You for letting me rest and caring for my tired body.",
        groundingStep: "Grab a glass of water, stretch your neck, and give yourself permission to stop pushing tonight.",
        relatedLessonSlug: "beg-e6-elijah-gentle-whisper-horeb",
        godAttributeId: "rest-giving",
      },
      {
        id: "exhausted-2",
        headline: "Come Drop the Heavy Bag",
        anchorRef: { label: "Matthew 11:28–30", bookCode: "MAT", chapter: 11, startVerse: 28, endVerse: 30 },
        godsHeartTruth: "Jesus literally invites worn-out people to stop pretending they can carry everything alone. His heart is gentle, not harsh.",
        honestPrayer: "Jesus, I'm setting my heavy backpack at Your feet—give my soul real rest.",
        groundingStep: "Close your eyes for 30 seconds and picture handing off your heaviest stressor to Jesus.",
        relatedLessonSlug: "creation-days-5-7",
        godAttributeId: "rest-giving",
      },
      {
        id: "exhausted-3",
        headline: "Strength Inside Weakness",
        anchorRef: { label: "Philippians 4:13", bookCode: "PHP", chapter: 4, startVerse: 13, endVerse: 13 },
        godsHeartTruth: "You don't need superhero energy to make it through today. When your tank reads zero, Christ supplies enough steady grace for one more step.",
        honestPrayer: "Lord, carry me through the rest of today because my own battery is drained.",
        groundingStep: "Cut one non-essential task off your to-do list today—leave it for tomorrow.",
        relatedLessonSlug: "philippians-4-peace-and-contentment",
        godAttributeId: "mighty-deliverer",
      },
    ],
  },
  {
    id: "confused",
    label: "Confused",
    shortPrompt: "When you don't know what to do next",
    accentColor: "#2C3E6B",
    cards: [
      {
        id: "confused-1",
        headline: "One Lit Step at a Time",
        anchorRef: { label: "Proverbs 3:5–6", bookCode: "PRO", chapter: 3, startVerse: 5, endVerse: 6 },
        godsHeartTruth: "God rarely hands out a 10-year blueprint—He hands out enough light for the next honest step. You don't have to untangle everything right now.",
        honestPrayer: "All-Wise God, show me just the next right step and quiet my overthinking.",
        groundingStep: "Write down the 1 thing you KNOW is right to do next, and ignore the other 9 'what ifs.'",
        relatedLessonSlug: "proverbs-3-trust-in-the-lord",
        godAttributeId: "all-wise",
      },
      {
        id: "confused-2",
        headline: "Speak, Lord, I'm Listening",
        anchorRef: { label: "1 Samuel 3:10", bookCode: "1SA", chapter: 3, startVerse: 10, endVerse: 10 },
        godsHeartTruth: "Honest questions never offend God. Like Samuel, it's totally normal to need help sorting out what is noise and what is God's steady voice.",
        honestPrayer: "Lord, help me tell Your quiet wisdom apart from loud fear and pressure.",
        groundingStep: "Sit still for 30 seconds without music or screens and just ask God for clarity.",
        relatedLessonSlug: "god-calls-young-samuel",
        godAttributeId: "truth-speaker",
      },
      {
        id: "confused-3",
        headline: "God Sees Above the Storm",
        anchorRef: { label: "Job 38:4–7", bookCode: "JOB", chapter: 38, startVerse: 4, endVerse: 7 },
        godsHeartTruth: "Even when life makes zero sense from ground level, God sees the entire sky. You can trust His heart even when His math confuses you.",
        honestPrayer: "God, I don't understand this chapter, yet I choose to trust that You see the whole picture.",
        groundingStep: "Ask a trusted counselor, pastor, or safe adult to pray with you about this decision.",
        relatedLessonSlug: "god-answers-job",
        godAttributeId: "sovereign-king",
      },
    ],
  },
  {
    id: "hopeless",
    label: "Hopeless",
    shortPrompt: "When things feel stuck or pointless",
    accentColor: "#3D6B59",
    cards: [
      {
        id: "hopeless-1",
        headline: "Every Dark Night Has a Sunrise",
        anchorRef: { label: "Malachi 4:2", bookCode: "MAL", chapter: 4, startVerse: 2, endVerse: 2 },
        godsHeartTruth: "Even when this season feels locked in winter, God already promised the sunrise is coming with healing. Don't judge the whole book by one heavy chapter.",
        honestPrayer: "God of Hope, plant even one tiny spark of tomorrow inside my heart today.",
        groundingStep: "Look at a bright light or window for 20 seconds and reach out to someone safe if things feel too heavy.",
        relatedLessonSlug: "beg-e8-malachi-sun-of-righteousness",
        godAttributeId: "encouraging-hope",
      },
      {
        id: "hopeless-2",
        headline: "He Makes Broken Things New",
        anchorRef: { label: "Revelation 21:4–5", bookCode: "REV", chapter: 21, startVerse: 4, endVerse: 5 },
        godsHeartTruth: "Pain doesn't get to stay forever. Jesus promises to wipe away every tear and rebuild what felt permanently ruined.",
        honestPrayer: "Jesus, remind me that my story isn't finished and You make all things new.",
        groundingStep: "Open My Stones and read one past note or promise God already brought you through.",
        relatedLessonSlug: "revelation-21-all-things-new",
        godAttributeId: "healer-restorer",
      },
      {
        id: "hopeless-3",
        headline: "Nobody Is Too Far Gone",
        anchorRef: { label: "Revelation 22:17", bookCode: "REV", chapter: 22, startVerse: 17, endVerse: 17 },
        godsHeartTruth: "If you still have breath, God still has an open invitation with your name on it. His mercy never runs out of dry wells.",
        honestPrayer: "Lord, keep my feet moving one small step toward Your light today.",
        groundingStep: "If you feel unsafe or hopeless tonight, please text or call a trusted adult, pastor, or 988 (in the US/Canada).",
        relatedLessonSlug: "beg-e12-revelation-22-river-of-life-grace",
        godAttributeId: "gracious-giver",
      },
    ],
  },
  {
    id: "tempted",
    label: "Tempted",
    shortPrompt: "When old habits pull hard",
    accentColor: "#8C4A32",
    cards: [
      {
        id: "tempted-1",
        headline: "There Is Always a Way Out",
        anchorRef: { label: "Matthew 4:1–4", bookCode: "MAT", chapter: 4, startVerse: 1, endVerse: 4 },
        godsHeartTruth: "Being tempted isn't a sin—even Jesus faced fierce temptation in the desert. God stands right beside you with truth stronger than any craving.",
        honestPrayer: "Jesus, pull me out of this tug-of-war and show me the exit door right now.",
        groundingStep: "Physically move to another room or put your phone face-down in another spot for 5 minutes.",
        relatedLessonSlug: "jesus-baptism-and-temptation",
        godAttributeId: "mighty-deliverer",
      },
      {
        id: "tempted-2",
        headline: "You Aren't Defined by One Pull",
        anchorRef: { label: "Galatians 5:16", bookCode: "GAL", chapter: 5, startVerse: 16, endVerse: 16 },
        godsHeartTruth: "Walking by the Spirit isn't white-knuckling perfection—it's trading a cheap shortcut for something way better that actually lasts.",
        honestPrayer: "Holy Spirit, fill my head with something cleaner and stronger than what's pulling at me.",
        groundingStep: "Text a safe friend or play a song that reminds you who you want to become.",
        relatedLessonSlug: "galatians-5-fruit-of-the-spirit",
        godAttributeId: "indwelling-spirit",
      },
      {
        id: "tempted-3",
        headline: "Grace Still Has Second Chances",
        anchorRef: { label: "Judges 16:28", bookCode: "JDG", chapter: 16, startVerse: 28, endVerse: 28 },
        godsHeartTruth: "Even after huge failures, Samson called out one last honest prayer—and God answered. Never believe the lie that slipping once ruins everything.",
        honestPrayer: "God, strengthen me right here in this moment—I want to belong to You.",
        groundingStep: "Tell God one honest sentence about what feels tempting instead of hiding it.",
        relatedLessonSlug: "samson-final-prayer",
        godAttributeId: "patient",
      },
    ],
  },
  {
    id: "grieving",
    label: "Grieving",
    shortPrompt: "When your heart really hurts",
    accentColor: "#6B4E71",
    cards: [
      {
        id: "grieving-1",
        headline: "Jesus Knows Your Tears by Name",
        anchorRef: { label: "John 20:15–16", bookCode: "JHN", chapter: 20, startVerse: 15, endVerse: 16 },
        godsHeartTruth: "Jesus never tells grieving people to 'just get over it.' He calls you gently by name and sits right beside your broken heart.",
        honestPrayer: "Jesus, my chest aches—just sit with me here and hold what I can't fix.",
        groundingStep: "Let yourself cry if you need to—tears aren't weakness; they're love with nowhere else to go.",
        relatedLessonSlug: "he-is-risen-john-20",
        godAttributeId: "healer-restorer",
      },
      {
        id: "grieving-2",
        headline: "Honest Worship Inside the Ashes",
        anchorRef: { label: "Job 1:20–21", bookCode: "JOB", chapter: 1, startVerse: 20, endVerse: 21 },
        godsHeartTruth: "It is completely okay to grieve loudly and still belong to God. He catches every single tear you cry.",
        honestPrayer: "God, I miss what I lost—stay close to me in the middle of this ache.",
        groundingStep: "Write one honest memory or prayer in My Stones so you don't carry it alone in your head.",
        relatedLessonSlug: "job-faith-in-loss",
        godAttributeId: "shield-refuge",
      },
      {
        id: "grieving-3",
        headline: "Tears Have an Expiration Date",
        anchorRef: { label: "Revelation 7:17", bookCode: "REV", chapter: 7, startVerse: 17, endVerse: 17 },
        godsHeartTruth: "One day Jesus Himself will wipe away every tear from your eyes. Death and goodbye never get to write the ending.",
        honestPrayer: "Lamb of God, comfort my hurting heart today with the promise of reunion and peace.",
        groundingStep: "Hold onto something comforting—a pillow, pet, or blanket—and breathe slowly.",
        relatedLessonSlug: "beg-e12-revelation-7-every-nation-throne",
        godAttributeId: "encouraging-hope",
      },
    ],
  },
  {
    id: "grateful",
    label: "Grateful",
    shortPrompt: "When something good happened today",
    accentColor: "#B68A35",
    cards: [
      {
        id: "grateful-1",
        headline: "Remember This Good Gift",
        anchorRef: { label: "Ephesians 2:8–10", bookCode: "EPH", chapter: 2, startVerse: 8, endVerse: 10 },
        godsHeartTruth: "Good days deserve to be celebrated! Every laugh, answered prayer, and peaceful moment is God's fingerprints reminding you He is good.",
        honestPrayer: "God, thank You for this bright spot today—I don't want to rush past Your kindness.",
        groundingStep: "Save this moment in My Stones so future-you can read it on a rainy week.",
        relatedLessonSlug: "beginner-ephesians-2-grace",
        godAttributeId: "gracious-giver",
      },
      {
        id: "grateful-2",
        headline: "Sing Like Heaven",
        anchorRef: { label: "Revelation 5:12–13", bookCode: "REV", chapter: 5, startVerse: 12, endVerse: 13 },
        godsHeartTruth: "Gratitude turns ordinary moments into worship. When you thank Jesus out loud, joy multiplies inside your heart.",
        honestPrayer: "Jesus, You are worthy—thank You for walking with me and bringing good into my story.",
        groundingStep: "Share one good thing that happened today with a friend, parent, or counselor.",
        relatedLessonSlug: "revelation-5-worthy-is-the-lamb",
        godAttributeId: "worship-worthy",
      },
      {
        id: "grateful-3",
        headline: "Pass the Warmth Forward",
        anchorRef: { label: "1 Corinthians 13:4–7", bookCode: "1CO", chapter: 13, startVerse: 4, endVerse: 7 },
        godsHeartTruth: "The best thank-you gift to God is spilling His kindness onto someone else who might be having a hard day.",
        honestPrayer: "Lord, let my thankfulness overflow into real kindness toward someone else today.",
        groundingStep: "Text one encouraging sentence to someone you appreciate right now.",
        relatedLessonSlug: "1-corinthians-13-love",
        godAttributeId: "merciful",
      },
    ],
  },
];

export function getMoodById(moodId: string): MoodRefugeItem | undefined {
  return MOOD_REFUGE_ITEMS.find((m) => m.id === moodId);
}

export function getMoodCard(moodId: string, cardIndex = 0): MoodResponseCard | undefined {
  const mood = getMoodById(moodId);
  if (!mood || mood.cards.length === 0) return undefined;
  const idx = ((cardIndex % mood.cards.length) + mood.cards.length) % mood.cards.length;
  return mood.cards[idx];
}
