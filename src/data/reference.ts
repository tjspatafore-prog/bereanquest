export interface MeasurementUnit {
  id: string;
  name: string;
  category: "length" | "distance" | "weight" | "volume" | "currency" | "time";
  baseLabel: string;
  approxImperial: string;
  approxMetric: string;
  /** Conversion factor relative to base unit within its category (for calculator) */
  toBaseFactor: number;
  baseUnitName: string;
  notes: string;
  scriptureExample: string;
  refBook: string;
  refChapter: number;
}

export const BIBLICAL_UNITS: MeasurementUnit[] = [
  // Length
  { id: "unit-cubit", name: "Cubit (Standard)", category: "length", baseLabel: "~18 inches", approxImperial: "1.5 ft (18 in)", approxMetric: "0.457 m", toBaseFactor: 0.4572, baseUnitName: "meters", notes: "Distance from elbow to tip of middle finger; standard building unit for Noah's ark and the tabernacle.", scriptureExample: "Genesis 6:15 (Ark: 300 cubits ≈ 450 ft)", refBook: "GEN", refChapter: 6 },
  { id: "unit-royal-cubit", name: "Royal Cubit", category: "length", baseLabel: "~21 inches", approxImperial: "1.75 ft (21 in)", approxMetric: "0.525 m", toBaseFactor: 0.525, baseUnitName: "meters", notes: "A standard cubit plus a handbreadth; used in Ezekiel's temple vision and royal architecture.", scriptureExample: "Ezekiel 40:5", refBook: "EZK", refChapter: 40 },
  { id: "unit-span", name: "Span", category: "length", baseLabel: "~9 inches", approxImperial: "0.75 ft (9 in)", approxMetric: "0.228 m", toBaseFactor: 0.2286, baseUnitName: "meters", notes: "Width of an outstretched hand from thumb to little finger (half a cubit). Goliath was 'six cubits and a span' (~9 ft 9 in in MT, or ~6 ft 9 in in LXX).", scriptureExample: "1 Samuel 17:4", refBook: "1SA", refChapter: 17 },
  { id: "unit-fathom", name: "Fathom", category: "length", baseLabel: "~6 feet", approxImperial: "6 ft", approxMetric: "1.83 m", toBaseFactor: 1.8288, baseUnitName: "meters", notes: "Outstretched arm span used by sailors measuring water depth.", scriptureExample: "Acts 27:28 (20 fathoms ≈ 120 ft deep)", refBook: "ACT", refChapter: 27 },
  // Distance
  { id: "unit-stadium", name: "Stadium (Stadia)", category: "distance", baseLabel: "~607 feet", approxImperial: "0.115 mi (202 yd)", approxMetric: "185 m", toBaseFactor: 0.185, baseUnitName: "kilometers", notes: "Greek footrace distance (~1/8 of a Roman mile). Emmaus was 60 stadia (~7 miles) from Jerusalem.", scriptureExample: "Luke 24:13 (60 stadia ≈ 7 miles)", refBook: "LUK", refChapter: 24 },
  { id: "unit-roman-mile", name: "Roman Mile", category: "distance", baseLabel: "1,000 paces", approxImperial: "0.92 mi (4,854 ft)", approxMetric: "1.48 km", toBaseFactor: 1.48, baseUnitName: "kilometers", notes: "1,000 double-steps (mille passuum). Roman law allowed soldiers to compel civilians to carry gear for one mile.", scriptureExample: "Matthew 5:41 ('go with him two')", refBook: "MAT", refChapter: 5 },
  { id: "unit-sabbath-journey", name: "Sabbath Day's Journey", category: "distance", baseLabel: "~2,000 cubits", approxImperial: "0.57 mi (~3,000 ft)", approxMetric: "0.91 km", toBaseFactor: 0.914, baseUnitName: "kilometers", notes: "Rabbinic limit derived from Numbers 35:5 and Joshua 3:4—roughly the distance from the Mount of Olives to Jerusalem.", scriptureExample: "Acts 1:12", refBook: "ACT", refChapter: 1 },
  // Weight
  { id: "unit-shekel", name: "Shekel (Weight)", category: "weight", baseLabel: "~11.4 grams", approxImperial: "0.4 oz", approxMetric: "11.4 g", toBaseFactor: 11.4, baseUnitName: "grams", notes: "Standard Near Eastern weight before coinage existed; silver was weighed out on balances.", scriptureExample: "Genesis 23:16 (400 shekels ≈ 10 lb)", refBook: "GEN", refChapter: 23 },
  { id: "unit-talent", name: "Talent", category: "weight", baseLabel: "3,000 shekels", approxImperial: "~75 lb", approxMetric: "34.2 kg", toBaseFactor: 34200, baseUnitName: "grams", notes: "Enormous unit of weight—roughly a man's load or ~20 years of a laborer's wages in silver!", scriptureExample: "Matthew 18:24 (10,000 talents ≈ astronomical debt)", refBook: "MAT", refChapter: 18 },
  // Volume
  { id: "unit-omer", name: "Omer (Dry)", category: "volume", baseLabel: "~2 quarts", approxImperial: "2 qt", approxMetric: "2.2 L", toBaseFactor: 2.2, baseUnitName: "liters", notes: "One-tenth of an ephah; the daily portion of manna gathered per person in the wilderness.", scriptureExample: "Exodus 16:16", refBook: "EXO", refChapter: 16 },
  { id: "unit-ephah", name: "Ephah (Dry)", category: "volume", baseLabel: "~20 quarts", approxImperial: "0.62 bushels (20 qt)", approxMetric: "22 L", toBaseFactor: 22, baseUnitName: "liters", notes: "Ruth gleaned a full ephah of barley in one day (~30 lb)—extraordinary generosity from Boaz!", scriptureExample: "Ruth 2:17", refBook: "RUT", refChapter: 2 },
  { id: "unit-bath", name: "Bath (Liquid)", category: "volume", baseLabel: "~5.8 gallons", approxImperial: "5.8 gal", approxMetric: "22 L", toBaseFactor: 22, baseUnitName: "liters", notes: "Liquid equivalent of an ephah; often used for olive oil and wine storage.", scriptureExample: "1 Kings 7:26", refBook: "1KI", refChapter: 7 },
  // Currency (expressed in days' wages for vivid context)
  { id: "unit-denarius", name: "Denarius", category: "currency", baseLabel: "1 day's wage", approxImperial: "1 day's labor", approxMetric: "~3.9 g silver", toBaseFactor: 1, baseUnitName: "days' wages", notes: "Standard Roman silver coin for a day's manual labor; paid to workers in Jesus' vineyard parable.", scriptureExample: "Matthew 20:2", refBook: "MAT", refChapter: 20 },
  { id: "unit-lepton", name: "Lepton (Widow's Mite)", category: "currency", baseLabel: "1/128 denarius", approxImperial: "~5 min of labor", approxMetric: "Tiny bronze coin", toBaseFactor: 0.0078, baseUnitName: "days' wages", notes: "Smallest Jewish copper coin; two lepta equaled one Roman quadrans—showing the widow's total sacrifice.", scriptureExample: "Mark 12:42", refBook: "MRK", refChapter: 12 },
  { id: "unit-silver-talent", name: "Talent of Silver (Value)", category: "currency", baseLabel: "~6,000 denarii", approxImperial: "~20 years' wages", approxMetric: "~34 kg silver", toBaseFactor: 6000, baseUnitName: "days' wages", notes: "In Jesus' parable of the Unforgiving Servant, 10,000 talents equals ~200,000 years of wages—highlighting infinite grace.", scriptureExample: "Matthew 25:15", refBook: "MAT", refChapter: 25 },
  // Time
  { id: "unit-third-hour", name: "Third Hour (Jewish)", category: "time", baseLabel: "~9:00 AM", approxImperial: "3 hrs after sunrise", approxMetric: "09:00", toBaseFactor: 9, baseUnitName: "clock hour", notes: "Daytime hours counted from sunrise (~6:00 AM). The Holy Spirit fell at the third hour at Pentecost.", scriptureExample: "Acts 2:15", refBook: "ACT", refChapter: 2 },
  { id: "unit-sixth-hour", name: "Sixth Hour (Jewish)", category: "time", baseLabel: "~12:00 PM (Noon)", approxImperial: "Midday heat", approxMetric: "12:00", toBaseFactor: 12, baseUnitName: "clock hour", notes: "The Samaritan woman came to draw water alone at the sixth hour—noon—avoiding the village crowd.", scriptureExample: "John 4:6", refBook: "JHN", refChapter: 4 },
  { id: "unit-ninth-hour", name: "Ninth Hour (Jewish)", category: "time", baseLabel: "~3:00 PM", approxImperial: "Afternoon prayer", approxMetric: "15:00", toBaseFactor: 15, baseUnitName: "clock hour", notes: "Time of the daily afternoon temple sacrifice, when Jesus breathed His last and when Peter and John went to pray.", scriptureExample: "Mark 15:34; Acts 3:1", refBook: "ACT", refChapter: 3 },
  { id: "unit-fourth-watch", name: "Fourth Watch (Roman)", category: "time", baseLabel: "3:00–6:00 AM", approxImperial: "Darkest pre-dawn", approxMetric: "03:00–06:00", toBaseFactor: 3, baseUnitName: "clock hour", notes: "Romans divided night into 4 three-hour watches. Jesus walked on water in the exhausting fourth watch.", scriptureExample: "Matthew 14:25", refBook: "MAT", refChapter: 14 },
];

export interface FieldGuideEntry {
  id: string;
  title: string;
  kind: "archaeology" | "geography";
  region: string;
  era: string;
  elevationOrDate: string;
  summary: string;
  significance: string;
  scriptureRef: string;
  refBook: string;
  refChapter: number;
}

export const FIELD_GUIDE_ENTRIES: FieldGuideEntry[] = [
  {
    id: "geo-jerusalem-jericho",
    title: "Jerusalem-to-Jericho Ascent",
    kind: "geography",
    region: "Judean Wilderness",
    era: "All Eras",
    elevationOrDate: "17 miles · Drop of ~3,300 ft",
    summary: "Jerusalem sits at ~2,500 ft above sea level while Jericho lies ~825 ft *below* sea level—one of the steepest ancient roads in the Mediterranean world.",
    significance: "Explains why the Bible always says people went 'down' from Jerusalem to Jericho and 'up' to Jerusalem—and why its rocky ravines sheltered bandits in the Parable of the Good Samaritan.",
    scriptureRef: "Luke 10:30",
    refBook: "LUK",
    refChapter: 10,
  },
  {
    id: "arch-tel-dan",
    title: "Tel Dan Stele",
    kind: "archaeology",
    region: "Northern Galilee (Dan)",
    era: "Divided Kingdom",
    elevationOrDate: "c. 840 BC · Basalt Monument",
    summary: "An Aramaic victory inscription erected by King Hazael of Aram-Damascus boasting of defeating kings of Israel and the 'House of David' (bytdwd).",
    significance: "The earliest known extra-biblical archaeological reference to King David's royal dynasty—confirming David was a real historical founder.",
    scriptureRef: "2 Samuel 7:16; 2 Kings 8",
    refBook: "2SA",
    refChapter: 7,
  },
  {
    id: "arch-siloam",
    title: "Hezekiah's Tunnel & Siloam Inscription",
    kind: "archaeology",
    region: "City of David, Jerusalem",
    era: "Divided Kingdom",
    elevationOrDate: "c. 701 BC · 1,750 ft rock tunnel",
    summary: "Two teams of stonecutters chiseled through solid limestone from opposite ends to redirect the Gihon Spring inside Jerusalem's walls before Sennacherib's siege.",
    significance: "Still walkable today! Remarkably confirms 2 Kings 20:20 and 2 Chronicles 32:30 down to the engineering feat.",
    scriptureRef: "2 Kings 20:20",
    refBook: "2KI",
    refChapter: 20,
  },
  {
    id: "arch-cyrus-cylinder",
    title: "Cyrus Cylinder",
    kind: "archaeology",
    region: "Babylon / British Museum",
    era: "Return & Restoration",
    elevationOrDate: "c. 539 BC · Baked Clay Barrel",
    summary: "Records Persian King Cyrus the Great's policy of liberating captive peoples, returning sacred vessels, and permitting local temples to be rebuilt.",
    significance: "Corroborates the exact imperial policy described in Ezra 1:1–4 and Isaiah 44–45.",
    scriptureRef: "Ezra 1:1–4",
    refBook: "EZR",
    refChapter: 1,
  },
  {
    id: "arch-dead-sea-scrolls",
    title: "Dead Sea Scrolls (Qumran)",
    kind: "archaeology",
    region: "Northwestern Dead Sea Caves",
    era: "Intertestamental / 1st Century",
    elevationOrDate: "c. 250 BC – AD 68 · 900+ manuscripts",
    summary: "Discovered by Bedouin shepherds in 1947, including the nearly complete Great Isaiah Scroll—1,000 years older than previously surviving Hebrew manuscripts.",
    significance: "Demonstrates astonishing textual stability in the Old Testament transmission, especially in Isaiah 53.",
    scriptureRef: "Isaiah 53",
    refBook: "ISA",
    refChapter: 53,
  },
  {
    id: "arch-pilate-stone",
    title: "Pontius Pilate Stone",
    kind: "archaeology",
    region: "Caesarea Maritima",
    era: "Life of Christ",
    elevationOrDate: "c. AD 26–36 · Limestone Block",
    summary: "Latin dedication inscription found in a Roman theater naming 'Pontius Pilate, Prefect of Judea.'",
    significance: "Direct physical evidence confirming Pilate's exact title and governorship during Jesus' crucifixion.",
    scriptureRef: "John 19:1–16",
    refBook: "JHN",
    refChapter: 19,
  },
  {
    id: "geo-mount-carmel",
    title: "Mount Carmel Ridge",
    kind: "geography",
    region: "Northern Coast / Jezreel Valley",
    era: "Divided Kingdom",
    elevationOrDate: "1,791 ft peak · Mediterranean moisture",
    summary: "A lush coastal mountain range overlooking the Mediterranean Sea and the Jezreel Valley—long considered the lush stronghold of Baal, the storm/rain god.",
    significance: "Makes Elijah's drought-ending showdown all the more dramatic: the LORD answered by fire right on Baal's supposed home turf!",
    scriptureRef: "1 Kings 18:19–40",
    refBook: "1KI",
    refChapter: 18,
  },
  {
    id: "geo-galilee-basin",
    title: "Sea of Galilee Basin",
    kind: "geography",
    region: "Northern Israel",
    era: "Life of Christ",
    elevationOrDate: "~690 ft BELOW sea level · 13×8 mi",
    summary: "A deep freshwater lake surrounded by steep hills. Cool air rushing down from Mount Hermon collides with warm humid air, spawning violent sudden storms.",
    significance: "Explains why experienced fishermen like Peter and John panicked during squalls in Mark 4 and Matthew 14.",
    scriptureRef: "Mark 4:35–41",
    refBook: "MRK",
    refChapter: 4,
  },
  {
    id: "geo-elah-valley",
    title: "Valley of Elah",
    kind: "geography",
    region: "Shephelah Foothills (Judah)",
    era: "United Kingdom",
    elevationOrDate: "~15 miles SW of Jerusalem",
    summary: "A natural east-west highway linking the Philistine coastal plain (Gath) straight into Judah's hill country—bisected by a dry pebble-filled streambed (wadi).",
    significance: "Shows the military stakes of 1 Samuel 17: holding the Elah Valley meant defending the road up to Bethlehem and Jerusalem!",
    scriptureRef: "1 Samuel 17:1–50",
    refBook: "1SA",
    refChapter: 17,
  },
  {
    id: "geo-nineveh",
    title: "Ancient Nineveh",
    kind: "geography",
    region: "Upper Tigris River (Modern Mosul, Iraq)",
    era: "Divided Kingdom",
    elevationOrDate: "~550 miles NE of Samaria",
    summary: "Capital of the feared Neo-Assyrian Empire, famed for brutal warfare, massive double walls, and the sprawling palace library of Ashurbanipal.",
    significance: "Explains why Jonah ran the opposite direction toward Tarshish (~2,000+ miles west!) rather than preaching mercy to Israel's fiercest enemy.",
    scriptureRef: "Jonah 1:1–3; 3:1–5",
    refBook: "JON",
    refChapter: 3,
  },
];

export interface FeaturedWordStudy {
  strongs: string;
  term: string;
  original: string;
  translit: string;
  language: "Hebrew" | "Greek";
  shortGloss: string;
  theology: string;
  keyRefs: string[];
}

export const FEATURED_WORD_STUDIES: FeaturedWordStudy[] = [
  {
    strongs: "H1254",
    term: "Bara",
    original: "בָּרָא",
    translit: "bārāʾ",
    language: "Hebrew",
    shortGloss: "To create (uniquely divine action)",
    theology: "In the Old Testament, God is *always* the subject of bara—never a human artisan. It emphasizes bringing something astonishingly new into being, setting Genesis 1:1 apart from ancient rival myths.",
    keyRefs: ["GEN.1.1", "GEN.1.27", "PSA.51.10"],
  },
  {
    strongs: "H2617",
    term: "Chesed",
    original: "חֶסֶד",
    translit: "ḥesed",
    language: "Hebrew",
    shortGloss: "Steadfast love, covenant loyalty",
    theology: "Arguably the richest untranslatable word in Hebrew—combining warmth, faithfulness, mercy, and committed promise-keeping. It anchors Ruth, Exodus 34, and Psalm 136.",
    keyRefs: ["EXO.34.6", "PSA.23.6", "RUT.2.20"],
  },
  {
    strongs: "H7965",
    term: "Shalom",
    original: "שָׁלוֹם",
    translit: "šālôm",
    language: "Hebrew",
    shortGloss: "Wholeness, flourishing peace",
    theology: "Far deeper than the absence of war, shalom describes everything restored to its right relationship—with God, self, neighbor, and creation itself.",
    keyRefs: ["NUM.6.26", "ISA.53.5", "JER.29.7"],
  },
  {
    strongs: "H1285",
    term: "Berith",
    original: "בְּרִית",
    translit: "bərîṯ",
    language: "Hebrew",
    shortGloss: "Covenant, binding oath-bond",
    theology: "Hebrew idioms literally say to 'cut a covenant' (karath berith), pointing to the solemn blood oath symbolizing the seriousness of God's promised relationship.",
    keyRefs: ["GEN.15.18", "EXO.24.8", "JER.31.31"],
  },
  {
    strongs: "H3722",
    term: "Kaphar",
    original: "כָּפַר",
    translit: "kāphar",
    language: "Hebrew",
    shortGloss: "To atone, cover, ransom, purge",
    theology: "Root of Yom Kippur (Day of Atonement). Conveys wiping away defilement and paying a ransom price so a holy God can dwell among sinful people.",
    keyRefs: ["LEV.16.30", "LEV.17.11", "PSA.79.9"],
  },
  {
    strongs: "H7307",
    term: "Ruach",
    original: "רוּחַ",
    translit: "rûaḥ",
    language: "Hebrew",
    shortGloss: "Spirit, breath, wind",
    theology: "Links God's hovering Spirit over primordial waters (Gen 1:2), the breath animating Adam (Gen 2:7), and the regenerating wind reviving dry bones (Ezek 37).",
    keyRefs: ["GEN.1.2", "EZK.37.9", "JOL.2.28"],
  },
  {
    strongs: "G3056",
    term: "Logos",
    original: "λόγος",
    translit: "logos",
    language: "Greek",
    shortGloss: "Word, divine reason, self-expression",
    theology: "Bridges both Jewish and Greek worlds: echoing God's creative spoken Word in Genesis 1 AND Greek philosophy's cosmic ordering principle—unveiled as a living Person in Jesus.",
    keyRefs: ["JHN.1.1", "JHN.1.14", "REV.19.13"],
  },
  {
    strongs: "G5485",
    term: "Charis",
    original: "χάρις",
    translit: "charis",
    language: "Greek",
    shortGloss: "Grace, unearned favor, generous gift",
    theology: "In Roman culture charis described generous patron favor; Paul elevates it to God's radical, unearned gift of salvation in Christ apart from merit.",
    keyRefs: ["EPH.2.8", "JHN.1.16", "2CO.12.9"],
  },
  {
    strongs: "G4102",
    term: "Pistis",
    original: "πίστις",
    translit: "pistis",
    language: "Greek",
    shortGloss: "Faith, trust, steadfast allegiance",
    theology: "Not blind guesswork—active, relational reliance upon the proven character and finished work of Christ.",
    keyRefs: ["ROM.3.22", "EPH.2.8", "HEB.11.1"],
  },
  {
    strongs: "G1343",
    term: "Dikaiosyne",
    original: "δικαιοσύνη",
    translit: "dikaiosynē",
    language: "Greek",
    shortGloss: "Righteousness, justification",
    theology: "Translates Hebrew tzedaqah in the Greek OT (LXX). Describes God's own faithfulness to save and the right standing granted to believers in Christ.",
    keyRefs: ["MAT.5.6", "ROM.1.17", "ROM.3.21"],
  },
  {
    strongs: "G2435",
    term: "Hilasterion",
    original: "ἱλαστήριον",
    translit: "hilastērion",
    language: "Greek",
    shortGloss: "Mercy seat / propitiation",
    theology: "Used in the Greek OT for the golden lid of the Ark of the Covenant where blood was sprinkled on Yom Kippur! Paul applies it directly to Jesus in Romans 3:25.",
    keyRefs: ["ROM.3.25", "HEB.9.5"],
  },
  {
    strongs: "G26",
    term: "Agape",
    original: "ἀγάπη",
    translit: "agapē",
    language: "Greek",
    shortGloss: "Self-giving covenant love",
    theology: "A rare word in classical Greek that the New Testament fills with Calvary meaning: deliberate, sacrificial love seeking the good of another even at personal cost.",
    keyRefs: ["JHN.3.16", "ROM.5.8", "1JN.4.8"],
  },
];
