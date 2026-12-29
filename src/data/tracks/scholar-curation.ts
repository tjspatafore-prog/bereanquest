/**
 * Curated partition of BereanQuest's original-language curriculum into:
 * 1) Master Scholar Track (166 Cornerstones across all 13 chronological eras)
 * 2) Word Study Track (~247 focused Hebrew, Aramaic & Greek root studies)
 * 3) Archived near-duplicates (35 redundant pairs preserved with full XP in /archive)
 */

export const SCHOLAR_DUPLICATE_ARCHIVE_REASONS: Record<string, string> = {
  "sch-job-1-tam":
    "Merged duplicate Job 1 study (kept Job 1:1–12 Haś-Śāṭān & Ḥinnām courtroom cornerstone active) — still awards full XP!",
  "sch-w7-num-23-lo-ish":
    "Merged duplicate Numbers 23:19 study (kept Lōʾ ʾÎš ʾĒl immutability lesson active) — still awards full XP!",
  "sch-w7-psa-90-maon":
    "Merged duplicate Psalm 90 Māʿôn study (kept Psalm 90:1–4 active) — still awards full XP!",
  "sch-w7-deu-10-ger":
    "Merged duplicate Deuteronomy 10 Gēr study (kept ʿOrlaṯ Lēḇ & Gēr active) — still awards full XP!",
  "sch-deu-32-tsur":
    "Merged duplicate Deuteronomy 32 Haṣ-Ṣûr study (kept Deut 32:1–14 Rock & Eagle active) — still awards full XP!",
  "sch-w7-jdg-6-gideon":
    "Merged duplicate Judges 6 Gideon study (kept Gibbôr Ḥayil & YHWH-Šālôm active) — still awards full XP!",
  "sch-rut-2-kanaph":
    "Merged duplicate Ruth 2 Kānāp study (kept Ruth 2:10–12 Kǝnāpāyw & Gōʾēl active) — still awards full XP!",
  "sch-2sa-7-olam":
    "Merged duplicate 2 Samuel 7 study (kept Bayiṯ × 15 cornerstone active) — still awards full XP!",
  "sch-w7-psa-8-enosh":
    "Merged duplicate Psalm 8 study (kept Mē-ʾĔlōhîm MT/LXX/Heb 2:7 cornerstone active) — still awards full XP!",
  "sch-w7-psa-19-tamim":
    "Merged duplicate Psalm 19 Tāmîm study (kept Psalm 19:7–11 Torah symphony cornerstone active) — still awards full XP!",
  "sch-psa-22-kaari":
    "Merged duplicate Psalm 22:16 study (kept Psalm 22:1–18 Kāʾărî/Kārû cornerstone active) — still awards full XP!",
  "sch-psa-139-pala":
    "Merged duplicate Psalm 139 study (kept Psalm 139:1–16 Ḥāqar & Rāqam cornerstone active) — still awards full XP!",
  "sch-w7-pro-1-yirat":
    "Merged duplicate Proverbs 1:7 study (kept Proverbs 1:1–7 Yirʾaṯ YHWH active) — still awards full XP!",
  "sch-pro-31-chayil":
    "Merged duplicate Proverbs 31 study (kept Proverbs 31:10–31 ʾĒšeṯ Ḥayil active) — still awards full XP!",
  "sch-w7-2ch-7-kana":
    "Merged duplicate 2 Chronicles 7:14 study (kept 2 Chron 7:13–15 active) — still awards full XP!",
  "sch-w7-hos-2-aras":
    "Merged duplicate Hosea 2 study (kept Hosea 2:14–20 ʾĀraś × 3 cornerstone active) — still awards full XP!",
  "sch-w7-isa-7-almah":
    "Merged duplicate Isaiah 7:14 study (kept ʿAlmāh vs. Bǝṯûlāh cornerstone active) — still awards full XP!",
  "sch-w7-isa-40-comfort":
    "Merged duplicate Isaiah 40:1 study (kept Isaiah 40:1–8 Naḥămû cornerstone active) — still awards full XP!",
  "sch-w7-isa-53-asham":
    "Merged duplicate Isaiah 53 ʾĀšām study (kept Isaiah 53:4–12 cornerstone active) — still awards full XP!",
  "sch-w7-mic-6-tsana":
    "Merged duplicate Micah 6:8 study (kept Micah 6:6–8 cornerstone active) — still awards full XP!",
  "sch-w7-hab-2-emunah":
    "Merged duplicate Habakkuk 2:4 study (kept Habakkuk 2:2–4 cornerstone active) — still awards full XP!",
  "sch-dan-2-aramaic":
    "Merged duplicate Daniel 2 Aramaic ʾEḇen study (kept Dan 2:34–45 active) — still awards full XP!",
  "sch-w7-dan-7-bar-enash":
    "Merged duplicate Daniel 7 Bar ʾĔnāš study (kept Dan 7:9–14 cornerstone active) — still awards full XP!",
  "sch-w7-neh-8-mephorash":
    "Merged duplicate Nehemiah 8:8 study (kept Neh 8:8–10 Mǝpōrāš cornerstone active) — still awards full XP!",
  "sch-w7-jhn-1-pros":
    "Merged duplicate John 1:1 study (kept John 1:1–18 Logos Prologue cornerstone active) — still awards full XP!",
  "sch-w7-luk-15-ran":
    "Merged duplicate Luke 15 study (kept Luke 15:20–24 Splagchnizomai cornerstone active) — still awards full XP!",
  "sch-w7-act-1-martyres":
    "Merged duplicate Acts 1:8 study (kept Acts 1:7–8 Martyres cornerstone active) — still awards full XP!",
  "sch-gal-2-synestauromai":
    "Merged duplicate Galatians 2 study (kept Gal 2:15–21 Synestaurōmai cornerstone active) — still awards full XP!",
  "sch-1cor-13-agape":
    "Merged duplicate 1 Corinthians 13 study (kept 15 Action Verbs of Agapē active) — still awards full XP!",
  "sch-1co-15-aparche":
    "Merged duplicate 1 Corinthians 15:20 study (kept Aparchē Firstfruits active) — still awards full XP!",
  "sch-w7-rom-3-hilasterion":
    "Merged duplicate Romans 3:25 study (kept Rom 3:21–26 Hilastērion cornerstone active) — still awards full XP!",
  "sch-w7-rom-4-logizomai":
    "Merged duplicate Romans 4 study (kept Rom 4:3–8 Logizomai × 11 cornerstone active) — still awards full XP!",
  "sch-w7-col-1-prototokos":
    "Merged duplicate Colossians 1 study (kept Col 1:15–20 Prōtotokos cornerstone active) — still awards full XP!",
  "sch-w7-heb-4-sabbatismos":
    "Merged duplicate Hebrews 4 study (kept Heb 4:9–16 Sabbatismos cornerstone active) — still awards full XP!",
  "sch-w7-rev-21-kainos":
    "Merged duplicate Revelation 21 study (kept Rev 21:1–8 Temple-City cornerstone active) — still awards full XP!",
};

export const MASTER_SCHOLAR_IDS: Set<string> = new Set([
  // Era 1: Creation & Primeval History (12)
  "sch-deep-gen-1-aleph-tav",
  "sch-deep-gen-1-tohu-bohu",
  "sch-deep-gen-1-days-1-3",
  "sch-deep-gen-1-days-4-6",
  "sch-deep-gen-2-sanctuary",
  "sch-gen-2-nephesh",
  "sch-deep-gen-3-fall",
  "sch-deep-gen-3-curse-blood",
  "sch-deep-gen-5-ten-names",
  "sch-deep-gen-6-tebah-ark",
  "sch-deep-gen-6-koper-kippur",
  "sch-w6-gen-11-balal",

  // Era 2: The Patriarchs & Job (13)
  "sch-gen-12-barak",
  "sch-w7-gen-14-elyon",
  "sch-gen-15-aman",
  "sch-w7-gen-18-shophet",
  "sch-gen-22-yireh",
  "sch-w6-gen-28-sullam",
  "sch-w6-gen-32-abaq",
  "sch-w6-gen-49-shiloh",
  "sch-gen-50-chashab",
  "sch-w7-job-1-satan",
  "sch-w6-job-19-goel",
  "sch-w6-job-38-searah",
  "sch-job-42-nicham",

  // Era 3: Exodus, Sinai & Wilderness (20)
  "sch-exo-3-ehyeh",
  "sch-w6-exo-6-four-verbs",
  "sch-w7-exo-12-seh",
  "sch-exo-12-pasach",
  "sch-exo-15-ozzi",
  "sch-exo-19-segullah",
  "sch-w6-exo-24-dam-berith",
  "sch-exo-25-mishkan",
  "sch-w7-exo-25-kapporeth",
  "sch-exo-34-chesed",
  "sch-w6-lev-16-azazel",
  "sch-lev-17-kaphar",
  "sch-w7-lev-23-spring",
  "sch-w7-lev-23-autumn",
  "sch-num-6-aaronic",
  "sch-w6-num-21-nachash",
  "sch-deut-6-shema",
  "sch-w6-deu-18-nabi",
  "sch-w7-deu-21-curse",
  "sch-w6-deu-30-rom-10",

  // Era 4: Conquest, Judges & Ruth (5)
  "sch-jos-1-chazaq",
  "sch-w6-jos-24-abad",
  "sch-w7-jdg-5-archaic",
  "sch-jdg-6-shalom",
  "sch-w7-rut-2-wings",

  // Era 5: United Kingdom & Wisdom (20)
  "sch-w6-1sa-2-qeren",
  "sch-1sa-16-lebab",
  "sch-w7-2sa-7-bayith",
  "sch-psa-1-hagah",
  "sch-psa-2-nashaq",
  "sch-psa-8-elohim",
  "sch-psa-16-chasid",
  "sch-psa-19-raqia",
  "sch-w7-psa-22-kaari",
  "sch-psalm-23-shepherd",
  "sch-psalm-51-sin",
  "sch-w7-psa-67-menorah",
  "sch-w7-psa-89-crisis",
  "sch-psa-110-neum",
  "sch-w6-psa-118-pinnah",
  "sch-w7-psa-139-raqam",
  "sch-w7-psa-145-nun",
  "sch-pro-8-amon",
  "sch-ecc-1-hevel",
  "sch-w6-sng-8-flame",

  // Era 6: Divided Kingdom & Pre-Exilic Prophets (15)
  "sch-w6-1ki-8-name-theology",
  "sch-1ki-19-demamah",
  "sch-jol-2-shaphak",
  "sch-w7-amo-9-edom",
  "sch-hos-2-aras",
  "sch-w6-hos-11-racham",
  "sch-isa-6-holy",
  "sch-isa-7-almah",
  "sch-isa-9-gibbor",
  "sch-isa-40-nacham",
  "sch-w6-isa-42-mishpat",
  "sch-isaiah-53-asham",
  "sch-isa-61-bashar",
  "sch-micah-6-chesed",
  "sch-hab-2-emunah",

  // Era 7: Fall of Jerusalem & Babylonian Exile (8)
  "sch-w6-jer-23-tsidqenu",
  "sch-jeremiah-31-karath",
  "sch-w6-lam-3-chasde",
  "sch-ezk-36-leb",
  "sch-w6-ezk-37-ruach",
  "sch-w7-ezk-47-river",
  "sch-daniel-7-aramaic",
  "sch-w6-dan-9-shavuim",

  // Era 8: Return from Exile & Persian Era (5)
  "sch-ezr-7-darash",
  "sch-w7-zec-9-ani",
  "sch-zec-12-daqar",
  "sch-neh-8-mephorash",
  "sch-w6-mal-3-malak",

  // Era 9: The Gospels — Life, Cross & Resurrection of Jesus (20)
  "sch-jhn-1-logos",
  "sch-jhn-1-monogenes",
  "sch-w6-luk-1-prologue",
  "sch-luk-2-eudokia",
  "sch-w6-luk-4-aphesis",
  "sch-john-3-anothen",
  "sch-mat-5-makarioi",
  "sch-matt-5-pleroo",
  "sch-mat-6-epiousios",
  "sch-mat-16-petra",
  "sch-w6-mrk-2-exousia",
  "sch-jhn-8-ego-eimi",
  "sch-mrk-10-lytron",
  "sch-luk-15-splagchna",
  "sch-w6-jhn-14-parakletos",
  "sch-w6-mat-26-touto",
  "sch-john-19-tetelestai",
  "sch-mat-28-matheteuo",
  "sch-luk-24-diermeneuo",
  "sch-w6-jhn-20-thomas",

  // Era 10: Acts & the Early Apostolic Church (20)
  "sch-act-1-martyres",
  "sch-w7-act-2-glossais",
  "sch-w7-act-15-laos",
  "sch-acts-17-bereans",
  "sch-w6-jas-2-dikaioo",
  "sch-w7-gal-2-synestauromai",
  "sch-w7-gal-3-exegorasen",
  "sch-w6-1th-4-apantesis",
  "sch-w6-1co-1-skandalon",
  "sch-w6-1co-8-shema",
  "sch-1co-15-creed",
  "sch-w7-1co-15-soma",
  "sch-2co-5-reconcile",
  "sch-rom-1-dynamis",
  "sch-rom-3-hilasterion",
  "sch-rom-4-logizomai",
  "sch-w6-rom-5-epho",
  "sch-rom-8-hypernikao",
  "sch-w7-rom-10-yhwh-jesus",
  "sch-w6-rom-11-doxology",

  // Era 11: Prison, Pastoral & General Epistles (14)
  "sch-w6-eph-1-eulogy",
  "sch-eph-2-poiema",
  "sch-w6-eph-2-mesotoichon",
  "sch-php-2-kenosis",
  "sch-col-1-prototokos",
  "sch-w6-col-2-cheirographon",
  "sch-tit-2-sharp",
  "sch-2tim-3-theopneustos",
  "sch-heb-1-exegesis",
  "sch-heb-4-sabbatismos",
  "sch-w7-heb-9-ephapax",
  "sch-heb-11-hypostasis",
  "sch-w6-1pe-2-lithoi",
  "sch-1john-4-hilasmos",

  // Era 12: Revelation & New Creation (8)
  "sch-rev-1-pantokrator",
  "sch-w7-rev-4-thronos",
  "sch-w6-rev-5-arnion",
  "sch-w7-rev-7-skenosei",
  "sch-w7-rev-13-gematria",
  "sch-w7-rev-15-song",
  "sch-rev-21-temple",
  "sch-w7-rev-22-face",

  // Era 13: Cross-Canonical Synthesis & Graduation Capstones (6)
  "sch-w7-cap-gen-jhn",
  "sch-w7-cap-hesed-agape",
  "sch-w7-cap-isa-1pe",
  "sch-w7-cap-psa-110-heb",
  "sch-w7-cap-hermeneutics",
  "sch-w7-grand-capstone-500",
]);
