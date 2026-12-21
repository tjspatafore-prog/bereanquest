import type { PillarId } from "@/lib/gamification";

export interface TopicalStop {
  refLabel: string;
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  insight: string;
}

export interface TopicalStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  pillar: PillarId;
  xpReward: number;
  estimatedMinutes: number;
  keyWords: {
    term: string;
    original: string;
    strongs: string;
    lang: "Hebrew" | "Greek";
    meaning: string;
  }[];
  stops: TopicalStop[];
  synthesis: string;
  reflectionPrompt: string;
}

export const TOPICAL_STUDIES: TopicalStudy[] = [
  {
    id: "righteousness",
    slug: "righteousness",
    title: "Righteousness",
    subtitle: "Right standing, covenant faithfulness, and justice from Genesis to Romans",
    description:
      "Trace how 'righteousness' evolves from faithful covenant relationship (tzedaqah) in the Old Testament to the gift of God's righteousness received through faith in Christ (dikaiosyne).",
    pillar: "epistles",
    xpReward: 120,
    estimatedMinutes: 15,
    keyWords: [
      { term: "Tzedaqah", original: "צְדָקָה", strongs: "H6666", lang: "Hebrew", meaning: "Rightness, covenant faithfulness, restorative justice" },
      { term: "Dikaiosyne", original: "δικαιοσύνη", strongs: "G1343", lang: "Greek", meaning: "Righteousness, justification, right standing before God" },
    ],
    stops: [
      {
        refLabel: "Genesis 15:1–6",
        bookCode: "GEN",
        chapter: 15,
        startVerse: 1,
        endVerse: 6,
        insight: "Before Sinai or the Law ever existed, Abraham trusted God's promise and it was credited to him as righteousness.",
      },
      {
        refLabel: "Isaiah 53:10–11",
        bookCode: "ISA",
        chapter: 53,
        startVerse: 10,
        endVerse: 11,
        insight: "The Righteous Servant justifies many by bearing their iniquities—righteousness is accomplished through substitution.",
      },
      {
        refLabel: "Matthew 5:17–20",
        bookCode: "MAT",
        chapter: 5,
        startVerse: 17,
        endVerse: 20,
        insight: "Jesus calls for a righteousness deeper than external rule-keeping—one rooted in a transformed heart.",
      },
      {
        refLabel: "Romans 3:21–26",
        bookCode: "ROM",
        chapter: 3,
        startVerse: 21,
        endVerse: 26,
        insight: "God remains both 'just and the justifier' by demonstrating His righteousness at the cross of Christ.",
      },
      {
        refLabel: "2 Corinthians 5:21",
        bookCode: "2CO",
        chapter: 5,
        startVerse: 21,
        endVerse: 21,
        insight: "The 'Great Exchange': Christ takes our sin so that in Him we might become the righteousness of God.",
      },
    ],
    synthesis:
      "Biblical righteousness is never self-earned perfection. It begins as God's own covenant integrity, is given as a gift of grace through faith in Jesus, and then overflows into merciful, just living toward our neighbors.",
    reflectionPrompt:
      "Where are you tempted to earn your own standing before God instead of receiving Christ's righteousness as a gift?",
  },
  {
    id: "the-blood",
    slug: "the-blood",
    title: "The Blood & Atonement",
    subtitle: "Why Scripture says 'the life of the flesh is in the blood'",
    description:
      "In the ancient world, blood wasn't morbid—it represented life itself. Walk from Passover doorposts to Leviticus 16 and into Hebrews 9 to see how Christ's blood seals the New Covenant.",
    pillar: "law",
    xpReward: 130,
    estimatedMinutes: 16,
    keyWords: [
      { term: "Dam", original: "דָּם", strongs: "H1818", lang: "Hebrew", meaning: "Blood, lifeblood" },
      { term: "Kaphar", original: "כָּפַר", strongs: "H3722", lang: "Hebrew", meaning: "To cover, ransom, purge, make atonement" },
      { term: "Haima", original: "αἷμα", strongs: "G129", lang: "Greek", meaning: "Blood, poured-out covenant life" },
    ],
    stops: [
      {
        refLabel: "Exodus 12:7–13",
        bookCode: "EXO",
        chapter: 12,
        startVerse: 7,
        endVerse: 13,
        insight: "The blood of an unblemished lamb marks Israel's homes for deliverance during judgment.",
      },
      {
        refLabel: "Leviticus 17:11",
        bookCode: "LEV",
        chapter: 17,
        startVerse: 11,
        endVerse: 11,
        insight: "Scripture's own explanation of sacrifice: life is in the blood, given on the altar to make atonement for souls.",
      },
      {
        refLabel: "Matthew 26:26–28",
        bookCode: "MAT",
        chapter: 26,
        startVerse: 26,
        endVerse: 28,
        insight: "At the Passover meal, Jesus identifies the cup as 'My blood of the covenant, poured out for many for the forgiveness of sins.'",
      },
      {
        refLabel: "Hebrews 9:11–14",
        bookCode: "HEB",
        chapter: 9,
        startVerse: 11,
        endVerse: 14,
        insight: "Animal sacrifices repeated yearly could only symbolize cleansing; Christ's blood secures eternal redemption and cleanses the conscience.",
      },
      {
        refLabel: "Revelation 5:9–10",
        bookCode: "REV",
        chapter: 5,
        startVerse: 9,
        endVerse: 10,
        insight: "In heaven's song, the slain Lamb purchases a kingdom and priests from every tribe, tongue, people, and nation.",
      },
    ],
    synthesis:
      "Because life resides in the blood, atonement always involves a life given for a life. The repeated OT sacrifices taught Israel the weight of sin and pointed forward to the one willing, perfect sacrifice of the Lamb of God.",
    reflectionPrompt:
      "How does understanding 'life is in the blood' deepen your gratitude the next time you read or take Communion?",
  },
  {
    id: "the-cross",
    slug: "the-cross",
    title: "The Cross",
    subtitle: "Foolishness to empires, wisdom and power of God to those being saved",
    description:
      "Rome designed crucifixion for maximum shame and political terror. Discover how Scripture transforms the ultimate instrument of humiliation into the throne of God's redeeming love.",
    pillar: "gospels",
    xpReward: 130,
    estimatedMinutes: 15,
    keyWords: [
      { term: "Stauros", original: "σταυρός", strongs: "G4716", lang: "Greek", meaning: "Cross, upright wooden stake of Roman execution" },
      { term: "Tetelestai", original: "τετέλεσται", strongs: "G5055", lang: "Greek", meaning: "It is finished / paid in full (perfect tense)" },
    ],
    stops: [
      {
        refLabel: "Psalm 22:14–18",
        bookCode: "PSA",
        chapter: 22,
        startVerse: 14,
        endVerse: 18,
        insight: "Written a thousand years before Jesus, David's lament vividly echoes the suffering and mockery of the cross.",
      },
      {
        refLabel: "John 19:28–30",
        bookCode: "JHN",
        chapter: 19,
        startVerse: 28,
        endVerse: 30,
        insight: "John records Jesus' triumphant single-word cry in Greek: tetelestai—'It is finished'—debt paid, mission accomplished.",
      },
      {
        refLabel: "1 Corinthians 1:18–25",
        bookCode: "1CO",
        chapter: 1,
        startVerse: 18,
        endVerse: 25,
        insight: "The cross overturns human pride and worldly power, revealing God's upside-down wisdom.",
      },
      {
        refLabel: "Colossians 2:13–15",
        bookCode: "COL",
        chapter: 2,
        startVerse: 13,
        endVerse: 15,
        insight: "The certificate of debt is nailed to the cross, and hostile spiritual powers are publicly disarmed.",
      },
    ],
    synthesis:
      "At the cross, justice and mercy kiss. It is simultaneously the substitutionary payment for sin, the defeat of death and evil powers, and the pattern of sacrificial love for every disciple.",
    reflectionPrompt:
      "What does Colossians 2:14 ('canceling the record of debt') speak directly into your own life today?",
  },
  {
    id: "faith",
    slug: "faith",
    title: "Faith",
    subtitle: "Trust, allegiance, and confident hope anchored in God's character",
    description:
      "In the Bible, faith (emunah / pistis) is far more than intellectual agreement. It is active trust, steadfast faithfulness, and relying on God's promises when sight runs out.",
    pillar: "wisdom",
    xpReward: 120,
    estimatedMinutes: 14,
    keyWords: [
      { term: "Emunah", original: "אֱמוּנָה", strongs: "H530", lang: "Hebrew", meaning: "Steadfastness, trustworthiness, faithful loyalty" },
      { term: "Pistis", original: "πίστις", strongs: "G4102", lang: "Greek", meaning: "Faith, trust, belief, faithful allegiance" },
    ],
    stops: [
      {
        refLabel: "Habakkuk 2:2–4",
        bookCode: "HAB",
        chapter: 2,
        startVerse: 2,
        endVerse: 4,
        insight: "Facing Babylon's invasion, God promises: 'the righteous will live by his faith' (quoted three times in the NT!).",
      },
      {
        refLabel: "Mark 9:22–24",
        bookCode: "MRK",
        chapter: 9,
        startVerse: 22,
        endVerse: 24,
        insight: "A desperate father models honest biblical faith: 'I do believe; help my unbelief!'",
      },
      {
        refLabel: "Hebrews 11:1–6",
        bookCode: "HEB",
        chapter: 11,
        startVerse: 1,
        endVerse: 6,
        insight: "Faith is the assurance of things hoped for and the conviction of realities not yet seen—pleasing God because we trust His reward.",
      },
      {
        refLabel: "James 2:14–18",
        bookCode: "JAS",
        chapter: 2,
        startVerse: 14,
        endVerse: 18,
        insight: "Authentic trust inevitably takes visible shape in compassion, courage, and obedience.",
      },
    ],
    synthesis:
      "Biblical faith rests not in the size of our willpower, but in the trustworthiness of its object—God Himself. Honest doubt brought to Jesus is still faith reaching out to the right Person.",
    reflectionPrompt:
      "Where is God inviting you to move from passive agreement to active, trusting obedience this week?",
  },
  {
    id: "covenant-chesed",
    slug: "covenant-chesed",
    title: "Covenant & Chesed",
    subtitle: "The unbreakable thread of steadfast love running through all 66 books",
    description:
      "Explore how God binds Himself to His people through sacred covenants—from Noah and Abraham to Sinai, David, and the New Covenant sealed in Jesus.",
    pillar: "law",
    xpReward: 125,
    estimatedMinutes: 15,
    keyWords: [
      { term: "Chesed", original: "חֶסֶד", strongs: "H2617", lang: "Hebrew", meaning: "Steadfast love, covenant loyalty, faithful mercy" },
      { term: "Berith", original: "בְּרִית", strongs: "H1285", lang: "Hebrew", meaning: "Binding covenant agreement sealed by oath" },
    ],
    stops: [
      {
        refLabel: "Genesis 12:1–3",
        bookCode: "GEN",
        chapter: 12,
        startVerse: 1,
        endVerse: 3,
        insight: "God commits to bless Abraham—and through him, every family on earth.",
      },
      {
        refLabel: "Exodus 34:6–7",
        bookCode: "EXO",
        chapter: 34,
        startVerse: 6,
        endVerse: 7,
        insight: "God's self-revelation: compassionate, gracious, slow to anger, abounding in steadfast love (chesed) and faithfulness.",
      },
      {
        refLabel: "Jeremiah 31:31–34",
        bookCode: "JER",
        chapter: 31,
        startVerse: 31,
        endVerse: 34,
        insight: "The New Covenant promises an internal transformation—God's law written directly on human hearts.",
      },
      {
        refLabel: "Luke 22:19–20",
        bookCode: "LUK",
        chapter: 22,
        startVerse: 19,
        endVerse: 20,
        insight: "Jesus inaugurates Jeremiah's New Covenant at the Last Supper with His own body and blood.",
      },
    ],
    synthesis:
      "A covenant is far deeper than a business contract: it is a sworn family bond. Even when Israel breaks faith, God keeps pursuing His people in chesed until Jesus fulfills both sides of the covenant on our behalf.",
    reflectionPrompt:
      "Which part of God's character in Exodus 34:6–7 gives you the most peace today?",
  },
  {
    id: "kingdom-of-god",
    slug: "kingdom-of-god",
    title: "The Kingdom of God",
    subtitle: "Already inaugurated in Jesus, not yet consummated in New Creation",
    description:
      "The central message of Jesus' preaching wasn't just escaping earth—it was God's healing reign breaking into our broken world right now and forever.",
    pillar: "gospels",
    xpReward: 125,
    estimatedMinutes: 14,
    keyWords: [
      { term: "Malkuth", original: "מַלְכוּת", strongs: "H4438", lang: "Hebrew", meaning: "Kingship, sovereign reign, royal domain" },
      { term: "Basileia", original: "βασιλεία", strongs: "G932", lang: "Greek", meaning: "Kingdom, rule, reign of God" },
    ],
    stops: [
      {
        refLabel: "Daniel 7:13–14",
        bookCode: "DAN",
        chapter: 7,
        startVerse: 13,
        endVerse: 14,
        insight: "One 'like a son of man' receives an everlasting dominion that will never be destroyed.",
      },
      {
        refLabel: "Mark 1:14–15",
        bookCode: "MRK",
        chapter: 1,
        startVerse: 14,
        endVerse: 15,
        insight: "Jesus' opening proclamation: 'The time is fulfilled, and the kingdom of God is near. Repent and believe the gospel!'",
      },
      {
        refLabel: "Luke 17:20–21",
        bookCode: "LUK",
        chapter: 17,
        startVerse: 20,
        endVerse: 21,
        insight: "The Kingdom doesn't arrive with imperial spectacle—it is already present in the King standing in their midst.",
      },
      {
        refLabel: "Revelation 11:15",
        bookCode: "REV",
        chapter: 11,
        startVerse: 15,
        endVerse: 15,
        insight: "The final symphony: the kingdom of the world becomes the kingdom of our Lord and of His Christ.",
      },
    ],
    synthesis:
      "We live in the 'already and not yet' of the Kingdom: Christ already reigns and transforms hearts today, while we eagerly await the day His justice and peace cover the entire cosmos.",
    reflectionPrompt:
      "What is one tangible way you can reflect Jesus' upside-down Kingdom values in your neighborhood or workplace?",
  },
];

export function getTopicBySlug(slug: string): TopicalStudy | undefined {
  return TOPICAL_STUDIES.find((t) => t.slug === slug || t.id === slug);
}
