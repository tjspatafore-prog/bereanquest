import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const DEFAULT_INPUT = path.resolve(process.cwd(), "data/raw/bsb_tables.tsv");
const INPUT_PATH = process.argv[2] || DEFAULT_INPUT;
const OUT_DIR = path.resolve(process.cwd(), "data/bsb");
const BOOKS_DIR = path.join(OUT_DIR, "books");
const INTERLINEAR_DIR = path.join(OUT_DIR, "interlinear");

// Complete 66-book canonical metadata with chronological eras & categories
const BOOK_META = [
  // Law / Pentateuch
  { name: "Genesis", raw: "Genesis", code: "GEN", slug: "genesis", t: "OT", cat: "law", era: "creation-patriarchs", author: "Moses (trad.)", date: "c. 1445–1405 BC", sum: "Creation, the Fall, the Flood, and the covenant promises to Abraham, Isaac, Jacob, and Joseph." },
  { name: "Exodus", raw: "Exodus", code: "EXO", slug: "exodus", t: "OT", cat: "law", era: "exodus-wilderness", author: "Moses", date: "c. 1445–1405 BC", sum: "Israel's deliverance from Egypt, the Passover, Sinai covenant, and the tabernacle." },
  { name: "Leviticus", raw: "Leviticus", code: "LEV", slug: "leviticus", t: "OT", cat: "law", era: "exodus-wilderness", author: "Moses", date: "c. 1445–1405 BC", sum: "Sacrifices, priesthood, holiness laws, and the Day of Atonement shaping Israel's worship." },
  { name: "Numbers", raw: "Numbers", code: "NUM", slug: "numbers", t: "OT", cat: "law", era: "exodus-wilderness", author: "Moses", date: "c. 1445–1405 BC", sum: "Israel's census, wilderness wanderings, testing, and God's faithfulness on the way to Canaan." },
  { name: "Deuteronomy", raw: "Deuteronomy", code: "DEU", slug: "deuteronomy", t: "OT", cat: "law", era: "exodus-wilderness", author: "Moses", date: "c. 1406 BC", sum: "Moses' farewell sermons renewing the covenant before Israel enters the Promised Land." },
  // History
  { name: "Joshua", raw: "Joshua", code: "JOS", slug: "joshua", t: "OT", cat: "history", era: "conquest-judges", author: "Joshua (trad.)", date: "c. 1400–1370 BC", sum: "Conquest and allotment of Canaan as God fulfills His promises to Abraham." },
  { name: "Judges", raw: "Judges", code: "JDG", slug: "judges", t: "OT", cat: "judges-monarchy", era: "conquest-judges", author: "Samuel (trad.)", date: "c. 1050–1000 BC", sum: "Cycles of rebellion, oppression, repentance, and deliverance through Israel's judges." },
  { name: "Ruth", raw: "Ruth", code: "RUT", slug: "ruth", t: "OT", cat: "judges-monarchy", era: "conquest-judges", author: "Anonymous", date: "c. 1000 BC", sum: "Covenant loyalty (chesed) and the kinsman-redeemer in the lineage of King David." },
  { name: "1 Samuel", raw: "1 Samuel", code: "1SA", slug: "1-samuel", t: "OT", cat: "judges-monarchy", era: "united-kingdom", author: "Samuel / Nathan / Gad", date: "c. 930 BC", sum: "Transition from judges to monarchy through Samuel, King Saul, and the anointing of David." },
  { name: "2 Samuel", raw: "2 Samuel", code: "2SA", slug: "2-samuel", t: "OT", cat: "judges-monarchy", era: "united-kingdom", author: "Nathan / Gad (trad.)", date: "c. 930 BC", sum: "King David's reign, the Davidic covenant promise, triumphs, sin, and restoration." },
  { name: "1 Kings", raw: "1 Kings", code: "1KI", slug: "1-kings", t: "OT", cat: "judges-monarchy", era: "divided-kingdom", author: "Jeremiah (trad.)", date: "c. 560 BC", sum: "Solomon's temple, the division of the kingdom, and the prophetic stand of Elijah." },
  { name: "2 Kings", raw: "2 Kings", code: "2KI", slug: "2-kings", t: "OT", cat: "judges-monarchy", era: "divided-kingdom", author: "Jeremiah (trad.)", date: "c. 560 BC", sum: "Elisha's ministry, the fall of Israel to Assyria, and Judah's exile to Babylon." },
  { name: "1 Chronicles", raw: "1 Chronicles", code: "1CH", slug: "1-chronicles", t: "OT", cat: "history", era: "united-kingdom", author: "Ezra (trad.)", date: "c. 450–425 BC", sum: "Genealogies and David's reign viewed through the lens of temple worship and hope." },
  { name: "2 Chronicles", raw: "2 Chronicles", code: "2CH", slug: "2-chronicles", t: "OT", cat: "history", era: "divided-kingdom", author: "Ezra (trad.)", date: "c. 450–425 BC", sum: "Judah's kings, revivals, temple faithfulness, exile, and the decree of Cyrus." },
  { name: "Ezra", raw: "Ezra", code: "EZR", slug: "ezra", t: "OT", cat: "history", era: "return-restoration", author: "Ezra", date: "c. 440 BC", sum: "Return of Jewish exiles, rebuilding of the Second Temple, and renewal under the Law." },
  { name: "Nehemiah", raw: "Nehemiah", code: "NEH", slug: "nehemiah", t: "OT", cat: "history", era: "return-restoration", author: "Nehemiah", date: "c. 430 BC", sum: "Rebuilding Jerusalem's walls and restoring covenant community life." },
  { name: "Esther", raw: "Esther", code: "EST", slug: "esther", t: "OT", cat: "history", era: "return-restoration", author: "Anonymous", date: "c. 460–400 BC", sum: "God's unseen providence rescuing the Jewish people in Persia." },
  // Wisdom & Poetry
  { name: "Job", raw: "Job", code: "JOB", slug: "job", t: "OT", cat: "wisdom", era: "creation-patriarchs", author: "Anonymous", date: "Patriarchal setting", sum: "Faithful endurance amid suffering and the majestic sovereignty of God." },
  { name: "Psalms", raw: "Psalm", code: "PSA", slug: "psalms", t: "OT", cat: "wisdom", era: "united-kingdom", author: "David, Asaph, Sons of Korah & others", date: "c. 1440–500 BC", sum: "Israel's prayerbook and hymnbook of praise, lament, trust, kingship, and messianic hope." },
  { name: "Proverbs", raw: "Proverbs", code: "PRO", slug: "proverbs", t: "OT", cat: "wisdom", era: "united-kingdom", author: "Solomon, Agur, Lemuel", date: "c. 970–700 BC", sum: "Practical wisdom for daily life rooted in the fear of the LORD." },
  { name: "Ecclesiastes", raw: "Ecclesiastes", code: "ECC", slug: "ecclesiastes", t: "OT", cat: "wisdom", era: "united-kingdom", author: "Qoheleth (Solomon trad.)", date: "c. 935 BC", sum: "Searching reflection on meaning 'under the sun' culminating in reverence for God." },
  { name: "Song of Solomon", raw: "Song of Solomon", code: "SNG", slug: "song-of-solomon", t: "OT", cat: "wisdom", era: "united-kingdom", author: "Solomon", date: "c. 960 BC", sum: "Lyric poetry celebrating covenant love, delight, and faithfulness." },
  // Major Prophets
  { name: "Isaiah", raw: "Isaiah", code: "ISA", slug: "isaiah", t: "OT", cat: "major-prophets", era: "divided-kingdom", author: "Isaiah son of Amoz", date: "c. 740–680 BC", sum: "Judgment and radiant comfort, the Holy One of Israel, and the Suffering Servant." },
  { name: "Jeremiah", raw: "Jeremiah", code: "JER", slug: "jeremiah", t: "OT", cat: "major-prophets", era: "exile", author: "Jeremiah", date: "c. 627–585 BC", sum: "Warnings before Jerusalem's fall and the promise of a New Covenant." },
  { name: "Lamentations", raw: "Lamentations", code: "LAM", slug: "lamentations", t: "OT", cat: "major-prophets", era: "exile", author: "Jeremiah (trad.)", date: "c. 586 BC", sum: "Poetic grief over Jerusalem's destruction anchored by God's great faithfulness." },
  { name: "Ezekiel", raw: "Ezekiel", code: "EZK", slug: "ezekiel", t: "OT", cat: "major-prophets", era: "exile", author: "Ezekiel", date: "c. 593–571 BC", sum: "Visions of God's glory departing and returning, dry bones restored, and a new temple." },
  { name: "Daniel", raw: "Daniel", code: "DAN", slug: "daniel", t: "OT", cat: "major-prophets", era: "exile", author: "Daniel", date: "c. 605–536 BC", sum: "Faithfulness in exile and apocalyptic visions of the everlasting Kingdom of God." },
  // Minor Prophets
  { name: "Hosea", raw: "Hosea", code: "HOS", slug: "hosea", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Hosea", date: "c. 755–715 BC", sum: "God's pursuing, steadfast covenant love for an unfaithful Israel." },
  { name: "Joel", raw: "Joel", code: "JOL", slug: "joel", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Joel", date: "c. 835–500 BC", sum: "The Day of the LORD, repentance, and the promised outpouring of the Spirit." },
  { name: "Amos", raw: "Amos", code: "AMO", slug: "amos", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Amos", date: "c. 760–750 BC", sum: "A shepherd-prophet calling Israel to let justice roll on like a river." },
  { name: "Obadiah", raw: "Obadiah", code: "OBA", slug: "obadiah", t: "OT", cat: "minor-prophets", era: "exile", author: "Obadiah", date: "c. 586 BC", sum: "Judgment against Edom's pride and the triumph of the LORD's kingdom." },
  { name: "Jonah", raw: "Jonah", code: "JON", slug: "jonah", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Anonymous / Jonah", date: "c. 780–750 BC", sum: "God's surprising mercy extending even to Nineveh, Israel's dreaded rival." },
  { name: "Micah", raw: "Micah", code: "MIC", slug: "micah", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Micah", date: "c. 735–700 BC", sum: "Justice, mercy, humility, and the coming ruler born in Bethlehem." },
  { name: "Nahum", raw: "Nahum", code: "NAM", slug: "nahum", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Nahum", date: "c. 663–612 BC", sum: "Comfort to Judah as God judges oppressive Nineveh." },
  { name: "Habakkuk", raw: "Habakkuk", code: "HAB", slug: "habakkuk", t: "OT", cat: "minor-prophets", era: "exile", author: "Habakkuk", date: "c. 609–598 BC", sum: "Honest lament turning to trust: 'the righteous shall live by faith.'" },
  { name: "Zephaniah", raw: "Zephaniah", code: "ZEP", slug: "zephaniah", t: "OT", cat: "minor-prophets", era: "divided-kingdom", author: "Zephaniah", date: "c. 640–621 BC", sum: "The coming Day of the LORD purifying a remnant over whom God rejoices." },
  { name: "Haggai", raw: "Haggai", code: "HAG", slug: "haggai", t: "OT", cat: "minor-prophets", era: "return-restoration", author: "Haggai", date: "520 BC", sum: "Urging the returned exiles to prioritize rebuilding the temple of God." },
  { name: "Zechariah", raw: "Zechariah", code: "ZEC", slug: "zechariah", t: "OT", cat: "minor-prophets", era: "return-restoration", author: "Zechariah", date: "c. 520–480 BC", sum: "Night visions and rich prophecies of the humble coming King and pierced Shepherd." },
  { name: "Malachi", raw: "Malachi", code: "MAL", slug: "malachi", t: "OT", cat: "minor-prophets", era: "return-restoration", author: "Malachi", date: "c. 435–420 BC", sum: "Closing call to covenant fidelity and promise of Elijah's forerunner before the Messiah." },
  // Gospels
  { name: "Matthew", raw: "Matthew", code: "MAT", slug: "matthew", t: "NT", cat: "gospels", era: "life-of-christ", author: "Matthew", date: "c. AD 55–65", sum: "Jesus as the promised Son of David, fulfillment of the Law and Prophets, and Teacher of the Kingdom." },
  { name: "Mark", raw: "Mark", code: "MRK", slug: "mark", t: "NT", cat: "gospels", era: "life-of-christ", author: "John Mark", date: "c. AD 55–65", sum: "Fast-paced Gospel portraying Jesus as the mighty, suffering Servant-King." },
  { name: "Luke", raw: "Luke", code: "LUK", slug: "luke", t: "NT", cat: "gospels", era: "life-of-christ", author: "Luke", date: "c. AD 60–62", sum: "Carefully investigated account highlighting Jesus' compassion for outsiders and all nations." },
  { name: "John", raw: "John", code: "JHN", slug: "john", t: "NT", cat: "gospels", era: "life-of-christ", author: "John the Apostle", date: "c. AD 85–95", sum: "The eternal Word made flesh, seven miraculous signs, and eternal life through belief." },
  // Early Church
  { name: "Acts", raw: "Acts", code: "ACT", slug: "acts", t: "NT", cat: "acts", era: "early-church", author: "Luke", date: "c. AD 62–64", sum: "Pentecost and the Spirit-empowered spread of the Gospel from Jerusalem to Rome." },
  // Pauline Epistles
  { name: "Romans", raw: "Romans", code: "ROM", slug: "romans", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 57", sum: "Paul's sweeping exposition of the Gospel, righteousness by faith, and life in the Spirit." },
  { name: "1 Corinthians", raw: "1 Corinthians", code: "1CO", slug: "1-corinthians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 55", sum: "Gospel wisdom addressing unity, ethics, love, spiritual gifts, and the resurrection." },
  { name: "2 Corinthians", raw: "2 Corinthians", code: "2CO", slug: "2-corinthians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 55–56", sum: "Strength perfected in weakness, the ministry of reconciliation, and generous giving." },
  { name: "Galatians", raw: "Galatians", code: "GAL", slug: "galatians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 49", sum: "Passionate defense of justification by faith apart from works of the Law." },
  { name: "Ephesians", raw: "Ephesians", code: "EPH", slug: "ephesians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 60–62", sum: "God's eternal plan uniting Jew and Gentile into one body in Christ." },
  { name: "Philippians", raw: "Philippians", code: "PHP", slug: "philippians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 61", sum: "Joyful partnership in the Gospel modeled on Christ's humble self-emptying." },
  { name: "Colossians", raw: "Colossians", code: "COL", slug: "colossians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 60–62", sum: "The supremacy and sufficiency of Christ over all powers and creation." },
  { name: "1 Thessalonians", raw: "1 Thessalonians", code: "1TH", slug: "1-thessalonians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 50–51", sum: "Encouragement in holiness and hope awaiting the Lord's return." },
  { name: "2 Thessalonians", raw: "2 Thessalonians", code: "2TH", slug: "2-thessalonians", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 51", sum: "Steadfastness, discernment, and faithful work until Christ comes." },
  { name: "1 Timothy", raw: "1 Timothy", code: "1TI", slug: "1-timothy", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 63–65", sum: "Guidance for sound doctrine, prayer, and godly church leadership." },
  { name: "2 Timothy", raw: "2 Timothy", code: "2TI", slug: "2-timothy", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 67", sum: "Paul's final charge to guard the Gospel and endure with Scripture." },
  { name: "Titus", raw: "Titus", code: "TIT", slug: "titus", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 63–65", sum: "Sound teaching producing visible good works across Cretan churches." },
  { name: "Philemon", raw: "Philemon", code: "PHM", slug: "philemon", t: "NT", cat: "pauline", era: "epistles-mission", author: "Paul", date: "c. AD 60–62", sum: "A brief letter demonstrating Gospel reconciliation and brotherhood in Christ." },
  // General Epistles & Revelation
  { name: "Hebrews", raw: "Hebrews", code: "HEB", slug: "hebrews", t: "NT", cat: "general-revelation", era: "epistles-mission", author: "Anonymous", date: "c. AD 65–69", sum: "Jesus as superior to angels, Moses, and the Levitical priesthood—our eternal High Priest." },
  { name: "James", raw: "James", code: "JAS", slug: "james", t: "NT", cat: "general-revelation", era: "early-church", author: "James (brother of Jesus)", date: "c. AD 45–49", sum: "Practical New Testament wisdom showing living faith expressed through action." },
  { name: "1 Peter", raw: "1 Peter", code: "1PE", slug: "1-peter", t: "NT", cat: "general-revelation", era: "epistles-mission", author: "Peter", date: "c. AD 62–64", sum: "Living hope for exiles enduring suffering in Christ's footsteps." },
  { name: "2 Peter", raw: "2 Peter", code: "2PE", slug: "2-peter", t: "NT", cat: "general-revelation", era: "epistles-mission", author: "Peter", date: "c. AD 65–68", sum: "Warning against false teachers and steadfast hope for the new heavens and earth." },
  { name: "1 John", raw: "1 John", code: "1JN", slug: "1-john", t: "NT", cat: "general-revelation", era: "consummation", author: "John the Apostle", date: "c. AD 85–95", sum: "Assurance of eternal life rooted in truth, obedience, and love." },
  { name: "2 John", raw: "2 John", code: "2JN", slug: "2-john", t: "NT", cat: "general-revelation", era: "consummation", author: "John the Apostle", date: "c. AD 85–95", sum: "Walking in truth and love while guarding against deception." },
  { name: "3 John", raw: "3 John", code: "3JN", slug: "3-john", t: "NT", cat: "general-revelation", era: "consummation", author: "John the Apostle", date: "c. AD 85–95", sum: "Commending hospitality for faithful Gospel workers." },
  { name: "Jude", raw: "Jude", code: "JUD", slug: "jude", t: "NT", cat: "general-revelation", era: "epistles-mission", author: "Jude (brother of Jesus)", date: "c. AD 65–80", sum: "Earnestly contending for the faith once for all delivered to the saints." },
  { name: "Revelation", raw: "Revelation", code: "REV", slug: "revelation", t: "NT", cat: "general-revelation", era: "consummation", author: "John the Apostle", date: "c. AD 95", sum: "Apocalyptic unveiling of the Lamb's victory, judgment, and the New Creation." },
];

const RAW_TO_META = new Map(BOOK_META.map((b, i) => [b.raw, { ...b, order: i + 1 }]));

function stripHtml(s) {
  if (!s) return "";
  return s
    .replace(/<span class=\|reftext\|>.*?<\/span>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanWordText(raw) {
  if (!raw) return "";
  let s = raw.replace(/<[^>]*>/g, "").trim();
  // Remove alignment-only markers in BSB TSV
  s = s.replace(/\bvvv\b/g, "").trim();
  if (
    s === "-" ||
    s === "--" ||
    s === "—" ||
    s === "..." ||
    s === "…" ||
    s === "^^" ||
    s === "^^^" ||
    s === ". . ."
  ) {
    return "";
  }
  // Remove brackets wrapping supplied words like [the] -> the
  s = s.replace(/\[([^\]]+)\]/g, "$1");
  return s.trim();
}

function cleanGloss(raw) {
  return cleanWordText(raw).replace(/\s+/g, " ").trim();
}

function parseCrossRefs(raw) {
  if (!raw) return [];
  const text = stripHtml(raw).replace(/^\(|\)$/g, "").trim();
  if (!text) return [];
  return text
    .split(";")
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 6);
}

function joinTokensToText(tokens) {
  let out = "";
  for (const tk of tokens) {
    const piece = `${tk.begQ}${tk.txt}${tk.pnc}${tk.endQ}${tk.endTxt}`.replace(/\s+/g, " ").trim();
    if (!piece) continue;
    if (!out) {
      out = piece;
    } else if (/^[,.;:!?\u201d\u2019)\]—]/.test(piece)) {
      out += piece;
    } else if (/[\u201c\u2018(\[]$/.test(out)) {
      out += piece;
    } else {
      out += " " + piece;
    }
  }
  return out
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([“‘(])\s+/g, "$1")
    .replace(/\s+([”’)])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

async function run() {
  if (!fs.existsSync(INPUT_PATH)) {
    throw new Error(`Input TSV not found at: ${INPUT_PATH}`);
  }
  console.log(`Reading ${INPUT_PATH}...`);
  fs.mkdirSync(BOOKS_DIR, { recursive: true });
  fs.mkdirSync(INTERLINEAR_DIR, { recursive: true });

  const rl = readline.createInterface({
    input: fs.createReadStream(INPUT_PATH, "utf8"),
    crlfDelay: Infinity,
  });

  // bookCode -> Map(chapterNum -> Map(verseNum -> { heading, xrefs, rows[] }))
  const booksData = new Map();
  // strongsKey -> { lang, lemma, translit, morph, glossCounts: Map, count, sampleRefs: string[] }
  const lexiconMap = new Map();

  let curMeta = null;
  let curCh = 0;
  let curV = 0;
  let lineNo = 0;
  let totalVerses = 0;

  for await (const line of rl) {
    lineNo++;
    if (lineNo === 1 || !line) continue;
    const cols = line.split("\t");
    if (cols.length < 19) continue;

    const verseIdRaw = (cols[12] || "").trim();
    if (verseIdRaw) {
      const m = verseIdRaw.match(/^(.+?)\s+(\d+):(\d+)$/);
      if (m) {
        const meta = RAW_TO_META.get(m[1]);
        if (meta) {
          curMeta = meta;
          curCh = Number(m[2]);
          curV = Number(m[3]);
          totalVerses++;
        }
      }
    }
    if (!curMeta || !curCh || !curV) continue;

    const langRaw = (cols[4] || "").trim();
    const origWord = (cols[5] || "").trim();
    const translit = (cols[7] || "").trim();
    const morphShort = (cols[8] || "").trim();
    const morphFull = (cols[9] || "").trim();
    const strHeb = (cols[10] || "").trim().replace(/[^0-9]/g, "");
    const strGrk = (cols[11] || "").trim().replace(/[^0-9]/g, "");
    const headingRaw = (cols[13] || "").trim();
    const xrefRaw = (cols[14] || "").trim();
    const begQRaw = (cols[17] || "").trim();
    const engRaw = (cols[18] || "").trim();
    const pncRaw = (cols[19] || "").trim();
    const endQRaw = (cols[20] || "").trim();
    const endTxtRaw = (cols[22] || "").trim();

    // Skip empty filler rows
    if (!origWord && !engRaw && !pncRaw && !begQRaw && !endQRaw && !endTxtRaw && !headingRaw) {
      continue;
    }

    let bMap = booksData.get(curMeta.code);
    if (!bMap) {
      bMap = new Map();
      booksData.set(curMeta.code, bMap);
    }
    let chMap = bMap.get(curCh);
    if (!chMap) {
      chMap = new Map();
      bMap.set(curCh, chMap);
    }
    let vObj = chMap.get(curV);
    if (!vObj) {
      vObj = { h: "", x: [], rows: [] };
      chMap.set(curV, vObj);
    }

    if (headingRaw && !vObj.h) {
      vObj.h = stripHtml(headingRaw);
    }
    if (xrefRaw && vObj.x.length === 0) {
      vObj.x = parseCrossRefs(xrefRaw);
    }

    const bsbSort = Number(cols[2]) || 0;
    const isSuperscriptionSplit = /reftext/i.test(begQRaw);
    const begQ = stripHtml(begQRaw);
    const txt = cleanWordText(engRaw);
    const pnc = stripHtml(pncRaw);
    const endQ = stripHtml(endQRaw);
    const endTxt = stripHtml(endTxtRaw);

    let strongs = "";
    let lang = "";
    if (strHeb) {
      strongs = `H${strHeb}`;
      lang = langRaw.toLowerCase().includes("aram") ? "arc" : "he";
    } else if (strGrk) {
      strongs = `G${strGrk}`;
      lang = "el";
    }

    if (strongs && origWord) {
      let lx = lexiconMap.get(strongs);
      if (!lx) {
        lx = {
          lang,
          lemma: origWord,
          translit: translit || "",
          morph: morphFull || morphShort || "",
          glossCounts: new Map(),
          count: 0,
          sampleRefs: [],
        };
        lexiconMap.set(strongs, lx);
      }
      lx.count++;
      const refStr = `${curMeta.code}.${curCh}.${curV}`;
      if (lx.sampleRefs.length < 6 && !lx.sampleRefs.includes(refStr)) {
        lx.sampleRefs.push(refStr);
      }
      const g = cleanGloss(engRaw);
      if (g && g.length <= 36) {
        lx.glossCounts.set(g.toLowerCase(), (lx.glossCounts.get(g.toLowerCase()) || 0) + 1);
      }
      if (!lx.translit && translit) lx.translit = translit;
    }

    vObj.rows.push({
      bs: bsbSort,
      begQ,
      txt,
      pnc,
      endQ,
      endTxt,
      s: strongs,
      sup: isSuperscriptionSplit,
    });
  }

  console.log(`Parsed ${lineNo} lines, ${totalVerses} verses, ${booksData.size} books, ${lexiconMap.size} Strong's entries.`);

  const manifestBooks = [];
  let writtenVerses = 0;

  for (const meta of BOOK_META) {
    const bMap = booksData.get(meta.code);
    if (!bMap) {
      console.warn(`Missing book in TSV: ${meta.code}`);
      continue;
    }
    const chaptersObj = {};
    const interlinearObj = {};
    const chNums = [...bMap.keys()].sort((a, b) => a - b);
    let bookVerseCount = 0;

    for (const ch of chNums) {
      const chMap = bMap.get(ch);
      const vNums = [...chMap.keys()].sort((a, b) => a - b);
      const chVerses = [];
      const chInter = {};

      for (const v of vNums) {
        const vObj = chMap.get(v);
        vObj.rows.sort((a, b) => a.bs - b.bs);

        let superscription = "";
        let verseRows = vObj.rows;
        const supIdx = vObj.rows.findIndex((r) => r.sup);
        if (supIdx > 0) {
          superscription = joinTokensToText(vObj.rows.slice(0, supIdx));
          verseRows = vObj.rows.slice(supIdx);
        }

        const text = joinTokensToText(verseRows);
        const entry = { v, t: text };
        if (vObj.h) entry.h = vObj.h;
        if (superscription) entry.sub = superscription;
        if (vObj.x.length > 0) entry.x = vObj.x;
        chVerses.push(entry);

        // Compact interlinear tuple: [displayWordWithPunc, strongsCode]
        const tokens = [];
        for (const r of verseRows) {
          const disp = `${r.txt}${r.pnc}`.trim();
          if (!disp) continue;
          tokens.push(r.s ? [disp, r.s] : [disp]);
        }
        chInter[String(v)] = tokens;
        bookVerseCount++;
        writtenVerses++;
      }

      chaptersObj[String(ch)] = chVerses;
      interlinearObj[String(ch)] = chInter;
    }

    fs.writeFileSync(
      path.join(BOOKS_DIR, `${meta.code}.json`),
      JSON.stringify({ code: meta.code, name: meta.name, chapters: chaptersObj })
    );
    fs.writeFileSync(
      path.join(INTERLINEAR_DIR, `${meta.code}.json`),
      JSON.stringify(interlinearObj)
    );

    manifestBooks.push({
      code: meta.code,
      slug: meta.slug,
      name: meta.name,
      testament: meta.t,
      category: meta.cat,
      chapters: chNums.length,
      verses: bookVerseCount,
      order: BOOK_META.indexOf(meta) + 1,
      chronologicalEra: meta.era,
      author: meta.author,
      dateRange: meta.date,
      summary: meta.sum,
    });
  }

  // Finalize compact lexicon JSON
  const lexiconOut = {};
  for (const [code, lx] of lexiconMap.entries()) {
    let topGloss = "";
    let topCount = 0;
    for (const [g, c] of lx.glossCounts.entries()) {
      if (c > topCount) {
        topCount = c;
        topGloss = g;
      }
    }
    lexiconOut[code] = {
      l: lx.lang, // "he" | "arc" | "el"
      w: lx.lemma,
      tr: lx.translit,
      g: topGloss || "",
      m: lx.morph,
      n: lx.count,
      r: lx.sampleRefs,
    };
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify(
      {
        translation: "Berean Standard Bible (BSB)",
        license: "Public Domain (CC0 equivalent)",
        source: "https://bereanbible.com/bsb_tables.tsv",
        generatedAt: new Date().toISOString(),
        totalBooks: manifestBooks.length,
        totalVerses: writtenVerses,
        totalStrongs: Object.keys(lexiconOut).length,
        books: manifestBooks,
      },
      null,
      2
    )
  );
  fs.writeFileSync(path.join(OUT_DIR, "lexicon.json"), JSON.stringify(lexiconOut));

  // Verify output stats & spot-check key verses
  const dirSize = (dir) => {
    let sum = 0;
    let maxFile = { name: "", size: 0 };
    const walk = (d) => {
      for (const f of fs.readdirSync(d, { withFileTypes: true })) {
        const fp = path.join(d, f.name);
        if (f.isDirectory()) walk(fp);
        else {
          const sz = fs.statSync(fp).size;
          sum += sz;
          if (sz > maxFile.size) maxFile = { name: path.relative(OUT_DIR, fp), size: sz };
        }
      }
    };
    walk(dir);
    return { sumMB: (sum / 1024 / 1024).toFixed(2), maxFile: maxFile.name, maxMB: (maxFile.size / 1024 / 1024).toFixed(2) };
  };

  console.log("Dataset stats:", dirSize(OUT_DIR));
  const check = (code, ch, v) => {
    const d = JSON.parse(fs.readFileSync(path.join(BOOKS_DIR, `${code}.json`), "utf8"));
    const found = (d.chapters[String(ch)] || []).find((x) => x.v === v);
    console.log(`${code} ${ch}:${v} ->`, JSON.stringify(found));
  };
  check("GEN", 1, 1);
  check("LEV", 16, 30);
  check("1SA", 17, 45);
  check("PSA", 23, 1);
  check("JHN", 3, 16);
  check("REV", 22, 21);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
