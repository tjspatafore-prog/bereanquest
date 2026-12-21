export interface BibleCategory {
  id: string;
  name: string;
  testament: "OT" | "NT";
  subtitle: string;
  description: string;
  hermeneuticTips: string[];
  keyThemes: string[];
  bookCodes: string[];
}

export const BIBLE_CATEGORIES: BibleCategory[] = [
  {
    id: "law",
    name: "The Law (Pentateuch / Torah)",
    testament: "OT",
    subtitle: "Genesis – Deuteronomy",
    description:
      "Israel's founding story and covenant charter—explaining Creation, the Fall, the patriarchs, deliverance from Egypt, and the holiness laws that shaped Jewish life.",
    hermeneuticTips: [
      "Read laws inside their covenant relationship: grace (Exodus 1–19) always precedes law (Exodus 20+).",
      "Distinguish narrative description from divine command—not every action recorded is endorsed.",
      "Watch how ritual holiness (clean/unclean, sacrifices) teaches moral and theological truth about God's presence.",
    ],
    keyThemes: ["Creation", "Covenant", "Deliverance", "Holiness", "Atonement"],
    bookCodes: ["GEN", "EXO", "LEV", "NUM", "DEU"],
  },
  {
    id: "judges-monarchy",
    name: "Judges & Monarchy",
    testament: "OT",
    subtitle: "Judges – 2 Kings",
    description:
      "The dramatic rise and fall of Israel's leaders—from flawed judges and kinsman-redeemers to King Saul, David, Solomon, and the divided kingdoms.",
    hermeneuticTips: [
      "Look for repeating cycles in Judges and theological evaluations of kings in 1–2 Kings.",
      "Compare parallel passages in 1–2 Chronicles to see what later editors emphasized.",
      "Read the Psalms alongside 1–2 Samuel to hear David's inner prayers during historical events.",
    ],
    keyThemes: ["Leadership", "Loyalty (Chesed)", "Davidic Promise", "Idolatry vs. Faithfulness"],
    bookCodes: ["JDG", "RUT", "1SA", "2SA", "1KI", "2KI"],
  },
  {
    id: "history",
    name: "Conquest, Chronicles & Return",
    testament: "OT",
    subtitle: "Joshua, Chronicles, Ezra–Esther",
    description:
      "God's covenant faithfulness fulfilling land promises, preserving the royal line, and restoring Jerusalem after the Babylonian exile.",
    hermeneuticTips: [
      "Note the imperial backdrop: Egypt, Assyria, Babylon, and Persia each shape the narrative.",
      "Trace temple worship and genealogies in Chronicles—they anchor hope for a returning Messiah.",
      "Even where God is not named (Esther), look for quiet providence reversing evil plots.",
    ],
    keyThemes: ["Promise Fulfilled", "Temple Renewal", "Providence", "Restoration"],
    bookCodes: ["JOS", "1CH", "2CH", "EZR", "NEH", "EST"],
  },
  {
    id: "wisdom",
    name: "Wisdom & Poetry",
    testament: "OT",
    subtitle: "Job – Song of Solomon",
    description:
      "Songs, laments, proverbs, and poetic reflections wrestling with suffering, reverence, joy, love, and the mystery of living wisely in God's world.",
    hermeneuticTips: [
      "Hebrew poetry rhymes *ideas* (parallelism), not sounds—notice how line 2 repeats, deepens, or contrasts line 1.",
      "Proverbs express general wisdom patterns, not unconditional legal guarantees.",
      "Keep Job, Proverbs, and Ecclesiastes in conversation: together they reflect life's full complexity.",
    ],
    keyThemes: ["Fear of the LORD", "Lament & Trust", "Human Suffering", "Covenant Love"],
    bookCodes: ["JOB", "PSA", "PRO", "ECC", "SNG"],
  },
  {
    id: "major-prophets",
    name: "Major Prophets",
    testament: "OT",
    subtitle: "Isaiah – Daniel",
    description:
      "Called 'Major' for their length rather than greater importance, these expansive scrolls announce judgment, exile, comfort, the Suffering Servant, and a New Covenant.",
    hermeneuticTips: [
      "Locate each prophet on the timeline—pre-exilic, exilic, or post-exilic changes what they warn and promise.",
      "Notice 'near and far' prophetic horizons: immediate historical deliverance often foreshadows Christ.",
      "Pay close attention to symbolic visions (Ezekiel, Daniel) as apocalyptic encouragement to persecuted believers.",
    ],
    keyThemes: ["Holiness of God", "Suffering Servant", "New Covenant", "Everlasting Kingdom"],
    bookCodes: ["ISA", "JER", "LAM", "EZK", "DAN"],
  },
  {
    id: "minor-prophets",
    name: "Minor Prophets (Book of the Twelve)",
    testament: "OT",
    subtitle: "Hosea – Malachi",
    description:
      "Twelve concise prophetic messages spanning four centuries—calling Israel and the nations to justice, mercy, repentance, and hope in the Day of the LORD.",
    hermeneuticTips: [
      "In Hebrew Bibles these twelve books were kept on one scroll ('The Twelve')—look for shared motifs like the Day of the LORD.",
      "Read prophets alongside 2 Kings and Ezra–Nehemiah to know which king or empire they addressed.",
      "Don't miss the grace tucked inside judgment: every minor prophet ends in hope or points to God's mercy.",
    ],
    keyThemes: ["Justice & Mercy", "Day of the LORD", "Remnant Hope", "Nations Included"],
    bookCodes: ["HOS", "JOL", "AMO", "OBA", "JON", "MIC", "NAM", "HAB", "ZEP", "HAG", "ZEC", "MAL"],
  },
  {
    id: "gospels",
    name: "The Gospels",
    testament: "NT",
    subtitle: "Matthew – John",
    description:
      "Four distinct eyewitness-rooted portraits of Jesus Christ—His life, parables, miracles, sacrificial death, and bodily resurrection.",
    hermeneuticTips: [
      "Let each Gospel speak with its own voice before harmonizing them—Matthew highlights fulfillment, Mark urgency, Luke compassion, John divine identity.",
      "Ask what Old Testament echoes a miracle or parable activates for first-century Jewish listeners.",
      "Notice the weight given to Passion Week: nearly a third of every Gospel focuses on the cross and resurrection.",
    ],
    keyThemes: ["Kingdom of God", "Messiahship", "The Cross", "Resurrection", "Eternal Life"],
    bookCodes: ["MAT", "MRK", "LUK", "JHN"],
  },
  {
    id: "acts",
    name: "Early Church History",
    testament: "NT",
    subtitle: "Acts of the Apostles",
    description:
      "Luke's sequel following the ascended Jesus at work through the Holy Spirit—from Pentecost in Jerusalem across Judea, Samaria, and into Rome.",
    hermeneuticTips: [
      "Follow Acts 1:8 as the book's built-in table of contents (Jerusalem → Judea/Samaria → ends of the earth).",
      "Read Acts' missionary journeys side-by-side with Paul's letters written to those very cities.",
      "Note Roman geography, travel distances, and synagogues—they explain why Paul moved the way he did.",
    ],
    keyThemes: ["Holy Spirit", "Gospel Expansion", "Jew-Gentile Unity", "Bold Witness"],
    bookCodes: ["ACT"],
  },
  {
    id: "pauline",
    name: "Pauline Epistles",
    testament: "NT",
    subtitle: "Romans – Philemon",
    description:
      "Thirteen pastoral letters applying the death and resurrection of Jesus to real churches—wrestling with justification, unity, ethics, suffering, and leadership.",
    hermeneuticTips: [
      "Remember every letter is a half-conversation addressing specific pastoral questions in its city.",
      "Follow Paul's logic flow ('therefore', 'for', 'because')—doctrinal indicatives always ground ethical imperatives.",
      "Study key Greek terms (pistis, dikaiosyne, charis) carefully in context.",
    ],
    keyThemes: ["Justification by Faith", "Union with Christ", "Grace", "Church Unity"],
    bookCodes: ["ROM", "1CO", "2CO", "GAL", "EPH", "PHP", "COL", "1TH", "2TH", "1TI", "2TI", "TIT", "PHM"],
  },
  {
    id: "general-revelation",
    name: "General Epistles & Revelation",
    testament: "NT",
    subtitle: "Hebrews – Revelation",
    description:
      "Letters written to the wider Christian world encouraging perseverance, sound living, Christ's supremacy—culminating in John's unveiling of the New Creation.",
    hermeneuticTips: [
      "Hebrews reads like a sermon rooted in Leviticus and Psalms—keep those OT chapters open beside it.",
      "Read James alongside Paul as complementary angles: faith saves alone, yet living faith produces visible fruit.",
      "In Revelation, trace OT imagery (Exodus, Daniel, Ezekiel) rather than forcing modern newspaper timelines.",
    ],
    keyThemes: ["High Priesthood", "Living Faith", "Hope in Exile", "New Creation"],
    bookCodes: ["HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN", "JUD", "REV"],
  },
];

export function getCategoryById(id: string): BibleCategory | undefined {
  return BIBLE_CATEGORIES.find((c) => c.id === id);
}
