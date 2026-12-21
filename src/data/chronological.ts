export interface ChronologicalReading {
  label: string;
  bookCode: string;
  chapter: number;
  note: string;
}

export interface ChronologicalEra {
  id: string;
  order: number;
  title: string;
  dateRange: string;
  empireContext: string;
  summary: string;
  keyFigures: string[];
  overlappingNote: string;
  books: string[];
  readings: ChronologicalReading[];
  xpReward: number;
}

export const CHRONOLOGICAL_ERAS: ChronologicalEra[] = [
  {
    id: "creation-patriarchs",
    order: 1,
    title: "Creation & Patriarchs",
    dateRange: "Before c. 1800 BC",
    empireContext: "Ancient Near East (Sumer, Ur, Early Egypt)",
    summary:
      "From 'In the beginning' through Eden, the Flood, Babel, and God's covenant promises to Abraham, Isaac, Jacob, and Joseph in Egypt. Job likely lives in this patriarchal world.",
    keyFigures: ["Adam & Eve", "Noah", "Abraham & Sarah", "Job", "Isaac", "Jacob", "Joseph"],
    overlappingNote: "Job mirrors the patriarchal lifespan, family-altar worship, and wealth measured in livestock.",
    books: ["GEN", "JOB"],
    readings: [
      { label: "Genesis 1 — Creation", bookCode: "GEN", chapter: 1, note: "God speaks order and life into being." },
      { label: "Genesis 12 — Call of Abraham", bookCode: "GEN", chapter: 12, note: "Promise to bless all families of the earth." },
      { label: "Job 38 — The LORD Answers", bookCode: "JOB", chapter: 38, note: "Wisdom and sovereignty beyond human sight." },
    ],
    xpReward: 75,
  },
  {
    id: "exodus-wilderness",
    order: 2,
    title: "Exodus & Sinai Covenant",
    dateRange: "c. 1446–1406 BC",
    empireContext: "New Kingdom Egypt",
    summary:
      "Israel's rescue through the Passover and Red Sea, receiving the Ten Commandments and tabernacle plans at Sinai, and forty years of shaping in the wilderness.",
    keyFigures: ["Moses", "Aaron", "Miriam", "Joshua", "Caleb", "Pharaoh"],
    overlappingNote: "Psalm 90 ('A Prayer of Moses') was composed during this era—long before David!",
    books: ["EXO", "LEV", "NUM", "DEU"],
    readings: [
      { label: "Exodus 12 — The Passover", bookCode: "EXO", chapter: 12, note: "Deliverance under the blood of the lamb." },
      { label: "Leviticus 16 — Day of Atonement", bookCode: "LEV", chapter: 16, note: "Yom Kippur cleansing of sanctuary & people." },
      { label: "Psalm 90 — Moses' Prayer", bookCode: "PSA", chapter: 90, note: "The oldest psalm in the Bible." },
    ],
    xpReward: 75,
  },
  {
    id: "conquest-judges",
    order: 3,
    title: "Conquest & Judges",
    dateRange: "c. 1406–1050 BC",
    empireContext: "Canaanite City-States & Philistine Coast",
    summary:
      "Joshua leads Israel into Canaan; after his generation, cycles of apostasy and rescue unfold across tribal regions. Ruth unfolds during these dark days as a bright story of chesed.",
    keyFigures: ["Joshua", "Rahab", "Deborah", "Gideon", "Samson", "Ruth", "Boaz"],
    overlappingNote: "Ruth lives 'in the days when the judges ruled' (Ruth 1:1), quietly establishing David's ancestry.",
    books: ["JOS", "JDG", "RUT"],
    readings: [
      { label: "Joshua 1 — Be Strong & Courageous", bookCode: "JOS", chapter: 1, note: "Crossing into the promised inheritance." },
      { label: "Judges 4 — Deborah & Barak", bookCode: "JDG", chapter: 4, note: "Faithful leadership amid tribal crisis." },
      { label: "Ruth 2 — Meeting Boaz", bookCode: "RUT", chapter: 2, note: "Gleaning laws in action." },
    ],
    xpReward: 75,
  },
  {
    id: "united-kingdom",
    order: 4,
    title: "United Kingdom (Saul, David & Solomon)",
    dateRange: "c. 1050–931 BC",
    empireContext: "Regional Power Vacuum (Egypt & Assyria Weak)",
    summary:
      "Samuel anoints Saul, then David; Jerusalem becomes the capital; Solomon builds the First Temple. Most Psalms and wisdom literature originate in this golden era.",
    keyFigures: ["Samuel", "King Saul", "King David", "Jonathan", "Nathan", "Solomon"],
    overlappingNote: "Many Psalms tie directly to 1–2 Samuel (e.g., Psalm 51 with 2 Samuel 12; Psalm 57 with David fleeing Saul).",
    books: ["1SA", "2SA", "1CH", "PSA", "PRO", "ECC", "SNG"],
    readings: [
      { label: "1 Samuel 16 — David Anointed", bookCode: "1SA", chapter: 16, note: "The LORD looks at the heart." },
      { label: "2 Samuel 7 — Davidic Covenant", bookCode: "2SA", chapter: 7, note: "Promise of an eternal throne." },
      { label: "Psalm 23 — The Shepherd", bookCode: "PSA", chapter: 23, note: "David's hymn of covenant trust." },
    ],
    xpReward: 85,
  },
  {
    id: "divided-kingdom",
    order: 5,
    title: "Divided Kingdom & Classical Prophets",
    dateRange: "c. 931–586 BC",
    empireContext: "Rise of Neo-Assyria & Later Neo-Babylon",
    summary:
      "After Solomon, Israel splits into North (Israel, capital Samaria) and South (Judah, capital Jerusalem). God sends prophets warning of coming Assyria (722 BC) and Babylon.",
    keyFigures: ["Elijah", "Elisha", "Jonah", "Amos", "Hosea", "Isaiah", "Micah", "Hezekiah", "Josiah"],
    overlappingNote: "Isaiah, Hosea, and Micah prophesied simultaneously during Assyria's threat (c. 740–700 BC); Jonah preached to Assyria's capital Nineveh!",
    books: ["1KI", "2KI", "2CH", "JON", "AMO", "HOS", "ISA", "MIC", "JOL", "NAM", "ZEP"],
    readings: [
      { label: "1 Kings 18 — Mount Carmel", bookCode: "1KI", chapter: 18, note: "Elijah confronts the prophets of Baal." },
      { label: "Isaiah 53 — Suffering Servant", bookCode: "ISA", chapter: 53, note: "Messianic prophecy during Judah's turmoil." },
      { label: "Micah 6 — Justice & Mercy", bookCode: "MIC", chapter: 6, note: "Contemporary of Isaiah addressing covenant life." },
    ],
    xpReward: 95,
  },
  {
    id: "exile",
    order: 6,
    title: "Fall of Jerusalem & Babylonian Exile",
    dateRange: "c. 605–539 BC",
    empireContext: "Neo-Babylonian Empire (Nebuchadnezzar)",
    summary:
      "Jerusalem and the First Temple fall in 586 BC. Jeremiah laments from Judea while Ezekiel and Daniel minister to captives in Babylon, promising return and a New Covenant.",
    keyFigures: ["Jeremiah", "Habakkuk", "Ezekiel", "Daniel", "Shadrach, Meshach & Abednego"],
    overlappingNote: "Jeremiah stayed in Judah while Ezekiel prophesied by the Kebar River and Daniel served in Babylon's royal court—all at the same time!",
    books: ["JER", "LAM", "HAB", "OBA", "EZK", "DAN"],
    readings: [
      { label: "Jeremiah 31 — New Covenant", bookCode: "JER", chapter: 31, note: "Law written upon the heart." },
      { label: "Ezekiel 37 — Valley of Dry Bones", bookCode: "EZK", chapter: 37, note: "Resurrection hope for an exiled nation." },
      { label: "Daniel 7 — Son of Man", bookCode: "DAN", chapter: 7, note: "Four earthly beasts vs. an everlasting kingdom." },
    ],
    xpReward: 90,
  },
  {
    id: "return-restoration",
    order: 7,
    title: "Return & Second Temple Restoration",
    dateRange: "c. 538–420 BC",
    empireContext: "Achaemenid Persian Empire (Cyrus, Darius, Artaxerxes)",
    summary:
      "Cyrus permits Jews to return (cf. Cyrus Cylinder). Zerubbabel rebuilds the temple, Ezra restores the Law, Nehemiah rebuilds the walls, and Esther saves the diaspora.",
    keyFigures: ["Zerubbabel", "Haggai", "Zechariah", "Esther", "Ezra", "Nehemiah", "Malachi"],
    overlappingNote: "Haggai & Zechariah urged the temple rebuild (520 BC) while Esther unfolded in Persia between the first and second returns.",
    books: ["EZR", "HAG", "ZEC", "EST", "NEH", "MAL"],
    readings: [
      { label: "Ezra 1 — Decree of Cyrus", bookCode: "EZR", chapter: 1, note: "Prophecy fulfilled as exiles head home." },
      { label: "Nehemiah 8 — Reading the Law", bookCode: "NEH", chapter: 8, note: "Public Scripture renewal with Ezra." },
      { label: "Malachi 4 — Dawn of Righteousness", bookCode: "MAL", chapter: 4, note: "Final OT promise before the intertestamental period." },
    ],
    xpReward: 85,
  },
  {
    id: "intertestamental",
    order: 8,
    title: "Between the Testaments (Bridge Era)",
    dateRange: "c. 420–4 BC",
    empireContext: "Greece (Alexander), Maccabees, & Rise of Rome",
    summary:
      "Four centuries of Greek language expansion, translation of the OT into Greek (Septuagint), synagogues, Pharisees & Sadducees, and Roman roads setting the stage for the Gospel.",
    keyFigures: ["Septuagint Translators", "Maccabees", "Herod the Great"],
    overlappingNote: "No canonical books were written here, yet these developments explain synagogues, Koine Greek, and Roman rule in the Gospels!",
    books: [],
    readings: [
      { label: "Daniel 8 — Prophetic Preview", bookCode: "DAN", chapter: 8, note: "Anticipating Greece & the Seleucid crisis." },
      { label: "Galatians 4 — Fullness of Time", bookCode: "GAL", chapter: 4, note: "Paul reflects on history converging in Christ." },
    ],
    xpReward: 60,
  },
  {
    id: "life-of-christ",
    order: 9,
    title: "Life, Cross & Resurrection of Jesus",
    dateRange: "c. 4 BC – AD 30",
    empireContext: "Roman Empire (Augustus, Tiberius; Pilate)",
    summary:
      "The eternal Word becomes flesh in Bethlehem, ministers across Galilee and Judea, teaches the Kingdom, dies as the Passover Lamb under Pilate, and rises bodily from the dead.",
    keyFigures: ["Jesus Christ", "Mary & Joseph", "John the Baptist", "Peter", "John", "Mary Magdalene"],
    overlappingNote: "Read Matthew, Mark, Luke, and John side-by-side to see four complementary angles on Jesus' ministry and Passion Week.",
    books: ["MAT", "MRK", "LUK", "JHN"],
    readings: [
      { label: "John 1 — The Word Made Flesh", bookCode: "JHN", chapter: 1, note: "Creation echoes in Jesus' incarnation." },
      { label: "Matthew 5 — Sermon on the Mount", bookCode: "MAT", chapter: 5, note: "The manifesto of Kingdom righteousness." },
      { label: "John 19 — The Cross", bookCode: "JHN", chapter: 19, note: "'It is finished' (tetelestai)." },
    ],
    xpReward: 100,
  },
  {
    id: "early-church",
    order: 10,
    title: "Pentecost & Early Jerusalem Church",
    dateRange: "AD 30–49",
    empireContext: "Roman Judea & Syria",
    summary:
      "The Spirit falls at Pentecost, the Gospel leaps cultural barriers to Samaritans and Cornelius, Stephen is martyred, Saul is converted, and James likely pens the earliest NT letter.",
    keyFigures: ["Peter", "John", "Stephen", "Barnabas", "James (brother of Jesus)", "Saul / Paul"],
    overlappingNote: "James (c. AD 45–49) and Galatians (c. AD 49) appear early—long before the four Gospels were circulated widely.",
    books: ["ACT", "JAS", "GAL"],
    readings: [
      { label: "Acts 2 — Pentecost", bookCode: "ACT", chapter: 2, note: "Reversal of Babel as nations hear God's wonders." },
      { label: "Acts 10 — Cornelius", bookCode: "ACT", chapter: 10, note: "The Gospel opens wide to the Gentiles." },
      { label: "James 2 — Faith in Action", bookCode: "JAS", chapter: 2, note: "Living trust demonstrated in love." },
    ],
    xpReward: 85,
  },
  {
    id: "epistles-mission",
    order: 11,
    title: "Missionary Journeys & Epistles",
    dateRange: "AD 50–68",
    empireContext: "Roman Mediterranean (Claudius, Nero)",
    summary:
      "Paul plants churches in Thessalonica, Corinth, Ephesus, and Philippi, writing letters in real time as Acts unfolds—followed by Hebrews, 1–2 Peter, Jude, and Paul's farewell to Timothy.",
    keyFigures: ["Paul", "Silas", "Timothy", "Priscilla & Aquila", "Luke", "Peter"],
    overlappingNote: "Romans was written from Corinth (Acts 20) while Philippians, Colossians, Ephesians & Philemon came from Roman imprisonment (Acts 28)!",
    books: ["1TH", "2TH", "1CO", "2CO", "ROM", "EPH", "PHP", "COL", "PHM", "1TI", "TIT", "1PE", "2PE", "HEB", "2TI", "JUD"],
    readings: [
      { label: "Acts 17 — The Bereans", bookCode: "ACT", chapter: 17, note: "Examining the Scriptures every day!" },
      { label: "Romans 8 — Life in the Spirit", bookCode: "ROM", chapter: 8, note: "No condemnation, unbreakable love." },
      { label: "Ephesians 2 — By Grace Through Faith", bookCode: "EPH", chapter: 2, note: "Jew and Gentile reconciled as one temple." },
    ],
    xpReward: 100,
  },
  {
    id: "consummation",
    order: 12,
    title: "Johannine Letters & New Creation",
    dateRange: "AD 85–95+",
    empireContext: "Roman Empire (Domitian; Island of Patmos)",
    summary:
      "The aging Apostle John calls churches to abide in love and truth, and receives the grand unveiling of Christ's victory and God dwelling with humanity forever.",
    keyFigures: ["John the Apostle", "The Seven Churches of Asia"],
    overlappingNote: "Revelation 21–22 deliberately completes Genesis 1–2: tree of life restored, curse removed, God and humanity together.",
    books: ["1JN", "2JN", "3JN", "REV"],
    readings: [
      { label: "1 John 4 — God Is Love", bookCode: "1JN", chapter: 4, note: "Assurance grounded in the cross." },
      { label: "Revelation 21 — All Things New", bookCode: "REV", chapter: 21, note: "Heaven and earth united forever." },
      { label: "Revelation 22 — Come, Lord Jesus", bookCode: "REV", chapter: 22, note: "The closing benediction of Scripture." },
    ],
    xpReward: 100,
  },
];
