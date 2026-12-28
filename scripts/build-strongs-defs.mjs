import fs from "node:fs";
import path from "node:path";

const HEBREW_URL =
  "https://raw.githubusercontent.com/openscriptures/strongs/master/hebrew/strongs-hebrew-dictionary.js";
const GREEK_URL =
  "https://raw.githubusercontent.com/openscriptures/strongs/master/greek/strongs-greek-dictionary.js";

const OUT_PATH = path.resolve(process.cwd(), "data/bsb/strongs-defs.json");
const LEX_PATH = path.resolve(process.cwd(), "data/bsb/lexicon.json");

function parseDictionaryJs(source) {
  const start = source.indexOf("{");
  const end = source.lastIndexOf("};");
  const lastBrace = end !== -1 ? end + 1 : source.lastIndexOf("}") + 1;
  if (start === -1 || lastBrace <= start) {
    throw new Error("Could not locate dictionary JSON object in JS source");
  }
  const objText = source.slice(start, lastBrace);
  return JSON.parse(objText);
}

function cleanText(raw, isUsage = false) {
  if (!raw || typeof raw !== "string") return "";
  let s = raw
    // Unwrap {H1234} or {G5678} references to bare clickable codes H1234 / G5678
    .replace(/\{([HG]\d{1,5}[a-z]?)\}/gi, (_, code) => code.toUpperCase())
    // Remove leftover curly braces
    .replace(/[{}]/g, "")
    // Strip leading Strong's formatting markers
    .replace(/^[\s:;,\-×+]+/, "")
    // Normalize weird unicode spaces & whitespace
    .replace(/[\u00A0\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (isUsage) {
    s = s
      .replace(/\[\s*(?:idiom|phrase)\s*\]\s*/gi, "")
      .replace(/(?:×|\bX)\s*/g, "")
      .replace(/\s*\+\s*/g, ", ")
      .replace(/\(\s*-\s+/g, "(-")
      .replace(/\s{2,}/g, " ")
      .replace(/,\s*,+/g, ", ")
      .replace(/^[,;\s]+|[,;\s.]+$/g, "")
      .trim();
  } else {
    s = s
      .replace(/^:\s*/, "")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/\(\s+/g, "(")
      .replace(/\s+\)/g, ")")
      .replace(/[;,]+\s*$/g, "")
      .trim();
    if (s.length > 0 && /^[a-z]/.test(s)) {
      s = s[0].toUpperCase() + s.slice(1);
    }
    if (s.length > 0 && !/[.!?]$/.test(s)) {
      s += ".";
    }
  }
  return s;
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  return res.text();
}

async function readSource(filePathOrUrl) {
  if (/^https?:\/\//i.test(filePathOrUrl)) {
    return fetchText(filePathOrUrl);
  }
  const buf = fs.readFileSync(filePathOrUrl);
  // Detect UTF-16LE BOM (common from PowerShell 5.1 '>' redirection)
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.toString("utf16le");
  }
  return buf.toString("utf8");
}

async function main() {
  const hebSrc = process.argv[2] || HEBREW_URL;
  const grkSrc = process.argv[3] || GREEK_URL;
  console.log("Loading OpenScriptures Strong's Hebrew & Greek Dictionaries...");
  const [hebJs, grkJs] = await Promise.all([
    readSource(hebSrc),
    readSource(grkSrc),
  ]);

  const hebDict = parseDictionaryJs(hebJs);
  const grkDict = parseDictionaryJs(grkJs);

  const out = {};
  const addDict = (dict) => {
    for (const [rawKey, entry] of Object.entries(dict)) {
      const code = rawKey.trim().toUpperCase();
      if (!/^[HG]\d{1,5}$/.test(code) || !entry || typeof entry !== "object") continue;
      const d = cleanText(entry.strongs_def, false);
      const u = cleanText(entry.kjv_def, true);
      const e = cleanText(entry.derivation, false);
      const p = typeof entry.pron === "string" ? entry.pron.trim() : "";

      if (!d && !u && !e && !p) continue;
      const compact = {};
      if (d) compact.d = d;
      if (u) compact.u = u;
      if (e) compact.e = e;
      if (p) compact.p = p;
      out[code] = compact;
    }
  };

  addDict(hebDict);
  addDict(grkDict);

  fs.writeFileSync(OUT_PATH, JSON.stringify(out), "utf8");
  const sizeBytes = fs.statSync(OUT_PATH).size;
  console.log(
    `Wrote ${Object.keys(out).length} entries to ${OUT_PATH} (${(sizeBytes / 1024 / 1024).toFixed(2)} MB)`
  );

  // Measure coverage against BSB lexicon.json
  const lex = JSON.parse(fs.readFileSync(LEX_PATH, "utf8"));
  const lexCodes = Object.keys(lex);
  let hTotal = 0;
  let hHit = 0;
  let gTotal = 0;
  let gHit = 0;
  for (const code of lexCodes) {
    const base = code.replace(/[A-Z]+$/, "");
    const has = Boolean(out[code] || out[base]);
    if (code.startsWith("H")) {
      hTotal++;
      if (has) hHit++;
    } else if (code.startsWith("G")) {
      gTotal++;
      if (has) gHit++;
    }
  }
  console.log(
    `BSB coverage: Total ${hHit + gHit}/${lexCodes.length} (${(((hHit + gHit) / lexCodes.length) * 100).toFixed(1)}%) | ` +
      `Hebrew ${hHit}/${hTotal} (${((hHit / hTotal) * 100).toFixed(1)}%) | ` +
      `Greek ${gHit}/${gTotal} (${((gHit / gTotal) * 100).toFixed(1)}%)`
  );

  for (const sample of ["H1254", "H2617", "H7965", "H5551", "G26", "G3056", "G5485", "G2435"]) {
    console.log(sample, "->", JSON.stringify(out[sample]));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
