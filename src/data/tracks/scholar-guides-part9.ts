import type { ScholarStudyGuide } from "./types";

export const SCHOLAR_GUIDES_PART_9: Record<string, ScholarStudyGuide> = {
  // 361
  "sch-w7-rom-4-logizomai": {
    focalVerse: { bookCode: "ROM", chapter: 4, verse: 5 },
    discoveryHook:
      "Paul borrows bank-ledger Greek to explain salvation so no one mistakes grace for vague sentiment. The commercial verb logizomai fires eleven times across Romans 4, contrasting wages owed to a worker with righteousness credited to an ungodly debtor who simply trusts.",
    grammarPoints: [
      {
        tag: "G3049 · logizomai (Accounting Verb)",
        detail:
          "Egyptian papyrus receipts use `λογίζομαι` for posting entries to a ledger. In Rom 4:5 the aorist passive `λογίζεται` marks a forensic transfer credited straight to faith rather than earned wages.",
      },
      {
        tag: "G765 · ton asebē (Shocking Direct Object)",
        detail:
          "Paul pairs the present active participle `δικαιοῦντα` with `τὸν ἀσεβῆ`—the God who justifies *the ungodly*, not the already reformed.",
      },
      {
        tag: "G3783 · opheilēma vs. G5485 · charis",
        detail:
          "In Rom 4:4 pay owed to a laborer is `ὀφείλημα` (legal debt), whereas pure `χάρις` cancels the paycheck metaphor altogether.",
      },
    ],
    cognates: [
      { language: "Hebrew", term: "ḥāšaḇ (חָשַׁב)", meaning: "to reckon, impute, charge to account (Gen 15:6; Ps 32:2)" },
      { language: "Koine Papyri", term: "logizomai", meaning: "post a sum in a merchant or bank ledger" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the commercial accounting verb in Romans 4:5 that Paul uses eleven times in this chapter to describe faith being posted to a ledger as righteousness.",
      targetStrongs: "G3049",
      explanation:
        "Yes! `ἐλογίσθη` / `λογίζεται` (`logizomai`, G3049) is Paul's signature accounting term for imputation—crediting righteousness to the believer's account as pure gift.",
    },
  },

  // 362
  "sch-rom-4-logizomai": {
    focalVerse: { bookCode: "ROM", chapter: 4, verse: 3 },
    discoveryHook:
      "Romans 4 opens and closes on the exact same quotation from Genesis 15:6, anchoring Abraham's story in an unbroken double ledger. God both declines to credit sin against the forgiven and positively credits righteousness apart from wages.",
    grammarPoints: [
      {
        tag: "LXX Fusion · Gen 15:6 & Ps 32:2",
        detail:
          "Rabbinic `gezerah shavah` links two texts sharing the same keyword: LXX `λογίζομαι` translates Hebrew `חָשַׁב` in both Gen 15:6 and Ps 32:2.",
      },
      {
        tag: "G1519 · eis dikaiosynēn",
        detail:
          "The preposition `εἰς` plus accusative `δικαιοσύνην` expresses equivalence or reckoning toward a status—faith is credited *as* righteousness, not earned *instead of* justice.",
      },
      {
        tag: "Rom 4:25 · Parallel dia Clauses",
        detail:
          "Paul sums up Easter in symmetric `διά` phrases: delivered over *because of* our transgressions and raised *for* our justification.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 4:3 (quoting Gen 15:6)",
      cruxTitle: "Hebrew Active vs. LXX Passive Imputation",
      columns: [
        {
          witness: "MT · Gen 15:6",
          reading: "וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה",
          dir: "rtl",
          translation: "And He reckoned it to him as righteousness.",
          note: "Qal wayyiqtol active: YHWH is the explicit subject actively crediting Abraham's trust.",
        },
        {
          witness: "LXX · Gen 15:6",
          reading: "καὶ ἐλογίσθη αὐτῷ εἰς δικαιοσύνην",
          dir: "ltr",
          translation: "And it was credited to him as righteousness.",
          note: "Divine passive (`elogisthē`): Greek shifts focus onto the credited gift itself, with God as implied agent.",
        },
        {
          witness: "Paul · Rom 4:3 (P46, ℵ, B)",
          reading: "ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ, καὶ ἐλογίσθη αὐτῷ εἰς δικαιοσύνην",
          dir: "ltr",
          translation: "Abraham believed God, and it was credited to him as righteousness.",
          note: "Follows LXX verbatim, framing Abraham's faith as the empty-handed channel of imputed righteousness.",
        },
      ],
      verdict:
        "By quoting the LXX divine passive in Rom 4:3 and pairing it with Ps 32:2 in Rom 4:8, Paul proves that justification by imputation stands at the heart of both Torah and Psalms.",
    },
    diagram: {
      kind: "wordplay",
      title: "The Double Ledger of Romans 4:4–8",
      pairs: [
        {
          leftWord: "μισθός",
          leftTranslit: "misthos",
          leftRoots: "wage / pay",
          leftGloss: "Earned paycheck owed by contract",
          rightWord: "χάρις",
          rightTranslit: "charis",
          rightRoots: "grace / gift",
          rightGloss: "Unearned favor given freely",
          relation: "Contrast (v. 4)",
          dir: "ltr",
        },
        {
          leftWord: "οὐ μὴ λογίσηται ἁμαρτίαν",
          leftTranslit: "ou mē logisētai hamartian",
          leftRoots: "debt erased",
          leftGloss: "Sin not charged (Ps 32:2)",
          rightWord: "λογίζεται δικαιοσύνην",
          rightTranslit: "logizetai dikaiosynēn",
          rightRoots: "asset posted",
          rightGloss: "Righteousness credited (Gen 15:6)",
          relation: "Double Ledger (vv. 6, 8)",
          dir: "ltr",
        },
      ],
      takeaway:
        "Grace does not merely erase the red ink of debt; it posts Christ's positive righteousness into the believer's ledger.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek accounting term from Romans 4 with its exact ledger role.",
      pairs: [
        { left: "λογίζομαι (logizomai)", right: "Post or credit to an account" },
        { left: "μισθός (misthos)", right: "Earned wages owed to a worker" },
        { left: "ὀφείλημα (opheilēma)", right: "Legal obligation or debt due" },
        { left: "χάρις (charis)", right: "Unearned gift apart from wages" },
      ],
      explanation:
        "Paul stacks real commercial Greek terms to make imputation unmistakable: salvation is credited as `charis` (gift), never paid out as `misthos` (wages).",
    },
  },

  // 363
  "sch-rom-5-eirene": {
    focalVerse: { bookCode: "ROM", chapter: 5, verse: 2 },
    discoveryHook:
      "Justification does not leave believers nervously waiting in the palace lobby. Paul chains three Greek tense shifts into a royal escort scene: once-for-all acquittal opens permanent standing in grace and floods our hearts with God's love.",
    grammarPoints: [
      {
        tag: "Aorist → Perfect → Present Chain",
        detail:
          "`δικαιωθέντες` (aorist passive participle, completed acquittal) produces `ἐσχήκαμεν` / `ἑστήκαμεν` (perfects: settled access and permanent standing).",
      },
      {
        tag: "G4318 · prosagōgē (Courtroom Escort)",
        detail:
          "Used only three times in the NT, `προσαγωγή` describes the imperial usher who personally escorts an honored guest before the king.",
      },
      {
        tag: "G1632 · ekkechytai (Perfect Passive)",
        detail:
          "In Rom 5:5 God's love *stands poured out* (`ἐκκέχυται`)—not rationed by eyedropper, but flooding the heart through the Spirit.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 5:1",
      cruxTitle: "One Vowel Changes Statement Into Command",
      columns: [
        {
          witness: "ℵ*, A, B*, C, D, K, L, P, 33, Latt",
          reading: "εἰρήνην ἔχωμεν πρὸς τὸν θεόν",
          dir: "ltr",
          translation: "Let us have peace with God.",
          note: "Omega (`ω`) forms a hortatory subjunctive. Externally strong across early uncials because omicron and omega sounded identical in Koine pronunciation.",
        },
        {
          witness: "0220 (3rd c.), ℵ¹, B², F, G, Ψ, 1739",
          reading: "εἰρήνην ἔχομεν πρὸς τὸν θεόν",
          dir: "ltr",
          translation: "We have peace with God.",
          note: "Omicron (`ο`) forms a present indicative. Fits Paul's unbroken indicative declarations in Rom 5:1–11 describing the believer's settled status.",
        },
      ],
      verdict:
        "Although early uncials slightly favor `ἔχωμεν`, most critical editions adopt `ἔχομεν` on internal grounds: in Rom 5:1 Paul states the objective result of `δικαιωθέντες` before issuing commands in ch. 6. Homophony explains how either vowel slipped during dictation.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek royal-court noun in Romans 5:2 that pictures Jesus personally escorting believers into the Father's throne room.",
      targetStrongs: "G4318",
      explanation:
        "Right on target! `προσαγωγήν` (`prosagōgē`, G4318) occurs only in Rom 5:2, Eph 2:18, and Eph 3:12—depicting an official introduction straight into the King's presence.",
    },
  },

  // 364
  "sch-w6-rom-5-epho": {
    focalVerse: { bookCode: "ROM", chapter: 5, verse: 17 },
    discoveryHook:
      "Paul refuses to treat Adam and Christ as evenly matched rivals on a seesaw. Using the rabbinic light-to-heavy escalation, he hammers 'how much more' four times until super-abounding grace dwarfs Eden's trespass.",
    grammarPoints: [
      {
        tag: "G4183 + G3123 · pollō mallon (Qal Wa-Ḥōmer)",
        detail:
          "`πολλῷ μᾶλλον` ('much more') drives a classic rabbinic argument from lesser to greater: if one sinner's fall unleashed death, the righteous Son's obedience overwhelmingly reigns in life.",
      },
      {
        tag: "G5248 · hypereperisseusen (v. 20)",
        detail:
          "Paul prefixes `ὑπέρ-` onto `περισσεύω` to coin a burst-the-banks verb: where sin increased, grace *super-overflowed* past every rim.",
      },
      {
        tag: "G936 · basileusousin (Future Active)",
        detail:
          "Death reigned as tyrant through Adam, yet believers do not merely survive under Christ—they *will reign* (`βασιλεύσουσιν`) in life.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 5:12",
      cruxTitle: "How Should We Translate ἐφ᾽ ᾧ?",
      columns: [
        {
          witness: "Greek NT (P46, ℵ, B, A)",
          reading: "ἐφ᾽ ᾧ πάντες ἥμαρτον",
          dir: "ltr",
          translation: "because all sinned",
          note: "In Koine Greek `ἐφ᾽ ᾧ` functions as a causal conjunction ('because / on the basis that'), with no nearby masculine noun antecedent for a relative reading.",
        },
        {
          witness: "Latin Vulgate (followed by Augustine)",
          reading: "in quo omnes peccaverunt",
          dir: "ltr",
          translation: "in whom all sinned",
          note: "Translated literally as a masculine relative referring back to Adam (`ἑνὸς ἀνθρώπου`), shaping Western theology's reading of original sin.",
        },
      ],
      verdict:
        "Lexically, `ἐφ᾽ ᾧ` most naturally means 'because' in Koine Greek, though vv. 15–19 make unmistakably clear that all humanity suffers real solidarity in Adam's single trespass—and far greater solidarity in Christ's single act of righteousness.",
    },
    diagram: {
      kind: "meter",
      title: "Adam vs. Christ Escalation in Romans 5:15–21",
      rows: [
        { badge: "v. 12", ref: "Rom 5:12", text: "One man's trespass brings death to all", barWeight: 30 },
        { badge: "v. 15", ref: "Rom 5:15", text: "HOW MUCH MORE grace abounds to many", barWeight: 65 },
        { badge: "v. 17", ref: "Rom 5:17", text: "HOW MUCH MORE receivers reign in life", barWeight: 82 },
        { badge: "v. 20", ref: "Rom 5:20", text: "Grace HYPER-ABOUNDS past every sin", barWeight: 100 },
      ],
      takeaway:
        "The cross is not a narrow tie-breaker with Adam; it multiplies life infinitely beyond the scale of the Fall.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek keyword in Romans 5:12–21 with its exact theological weight.",
      pairs: [
        { left: "πολλῷ μᾶλλον (pollō mallon)", right: "How much more (light-to-heavy logic)" },
        { left: "ἐφ᾽ ᾧ (eph' hō)", right: "Because / Latin Vulgate 'in whom'" },
        { left: "ὑπερπερισσεύω (hyperperisseuō)", right: "Super-abound far past the rim" },
        { left: "βασιλεύσουσιν (basileusousin)", right: "Believers will reign in life" },
      ],
      explanation:
        "Every phrase tilts the scale violently toward Christ's victory—moving from death's tyranny under Adam to believers reigning in life through Jesus.",
    },
  },

  // 365
  "sch-w6-rom-6-syn": {
    focalVerse: { bookCode: "ROM", chapter: 6, verse: 5 },
    discoveryHook:
      "Romans runs for five and a half full chapters before issuing its first moral command. Paul stacks dense syn- compounds to fuse believers with Christ's death and resurrection, and only in 6:11 tells us to reckon that finished reality true.",
    grammarPoints: [
      {
        tag: "G4854 · symphytoi (NT Hapax)",
        detail:
          "`σύμφυτοι` appears nowhere else in the NT, picturing two shoots grafted so tightly together that they share one root system and sap.",
      },
      {
        tag: "G4916 · synetaphēmen & G4957 · synestaurōthē",
        detail:
          "Aorist indicatives anchor union with Christ in history: we *were* co-buried (v. 4) and co-crucified (v. 6) before we ever obeyed a command.",
      },
      {
        tag: "Indicative Before Imperative (6:11)",
        detail:
          "`λογίζεσθε` is the very first imperative in Romans, borrowing the accounting verb from ch. 4 to treat Christ's death to sin as your lived reality.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "Four Syn- ('With Christ') Fusions in Romans 6:4–8",
      rows: [
        { badge: "v. 4", ref: "Rom 6:4", script: "συνετάφημεν", dir: "ltr", text: "Co-buried with Him in baptism", barWeight: 70 },
        { badge: "v. 5", ref: "Rom 6:5", script: "σύμφυτοι", dir: "ltr", text: "Grafted / grown together with Him (hapax)", barWeight: 85 },
        { badge: "v. 6", ref: "Rom 6:6", script: "συνεσταυρώθη", dir: "ltr", text: "Co-crucified so sin's mastery ends", barWeight: 90 },
        { badge: "v. 8", ref: "Rom 6:8", script: "συζήσομεν", dir: "ltr", text: "Co-alive with Him forever", barWeight: 100 },
      ],
      takeaway:
        "Christian obedience never tries to manufacture union with Christ; it walks out from a fusion God already completed.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax legomenon in Romans 6:5 that pictures believers grafted together with Christ like plants sharing a single life.",
      targetStrongs: "G4854",
      explanation:
        "Spot on! `σύμφυτοι` (`symphytoi`, G4854) combines `σύν` (with) and `φύω` (grow)—used only here in the entire NT to describe organic union with Christ.",
    },
  },

  // 366
  "sch-w7-rom-7-ego": {
    focalVerse: { bookCode: "ROM", chapter: 7, verse: 23 },
    discoveryHook:
      "At Romans 7:14 the entire grammar abruptly pivots from past-tense memory to vivid present combat. Paul packs war imagery into the divided ego so every reading—regenerate or pre-Christian under Torah—lands on the exact same rescue cry in verse 25.",
    grammarPoints: [
      {
        tag: "Aorist → Present Pivot (7:14)",
        detail:
          "Verses 7–13 narrate in past aorists (`ἔζων`, `ἀνέζησεν`), while vv. 14–25 shift abruptly into present verbs (`εἰμί`, `κατεργάζομαι`, `θέλω`) pulling the struggle straight into the now.",
      },
      {
        tag: "G497 · antistrateuomenon (NT Hapax)",
        detail:
          "`ἀντιστρατευόμενον` is a military hapax picturing a rebel force actively launching counter-campaigns against the law of the mind.",
      },
      {
        tag: "G4560 · sarkinos vs. G4561 · sarx",
        detail:
          "In v. 14 `σάρκινος` ('made of flesh / unspiritual') signals human frailty, highlighting why Torah can diagnose sin accurately yet lacks the Spirit's power to cure it.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the military NT hapax participle in Romans 7:23 describing another law actively waging war against the mind.",
      targetStrongs: "G497",
      explanation:
        "Found it! `ἀντιστρατευόμενον` (`antistrateuomenon`, G497) occurs once in the NT, picturing guerrilla warfare waged inside human members until Christ rescues us.",
    },
  },

  // 367
  "sch-rom-8-katakrima": {
    focalVerse: { bookCode: "ROM", chapter: 8, verse: 3 },
    discoveryHook:
      "Romans 8 explodes open by throwing the word 'none' into the very first slot of the sentence for maximum thunder. Then verse 3 slips in a subtle Septuagint sacrifice label explaining why the gavel never falls on those in Christ.",
    grammarPoints: [
      {
        tag: "Fronted Ouden + Nyn (8:1)",
        detail:
          "Placing `Οὐδὲν` first in `Οὐδὲν ἄρα νῦν κατάκριμα` leaves zero room for lingering guilt, while `νῦν` brings final-day acquittal straight into the present.",
      },
      {
        tag: "G2631 · katakrima (Rare Legal Noun)",
        detail:
          "Appearing only three times in the NT (all in Romans: 5:16, 5:18, 8:1), `κατάκριμα` denotes the actual *penal sentence* carried out—not merely an accusation.",
      },
      {
        tag: "G3667 · en homoiōmati sarkos (8:3)",
        detail:
          "Paul steers a razor-sharp Christological line: the Son came in real flesh (`σάρξ`), yet in the *likeness* (`ὁμοίωμα`) of *sinful* flesh—fully human without sharing our sin.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 8:3 (cf. Lev 4–5 LXX)",
      cruxTitle: "Why 'Concerning Sin' Means Sin Offering",
      columns: [
        {
          witness: "MT · Lev 5:6–7",
          reading: "לְחַטָּאת / חַטָּאתוֹ",
          dir: "rtl",
          translation: "as his sin offering",
          note: "Hebrew `ḥaṭṭāʾṯ` serves double duty for both the offense itself and the sacrificial animal that bears it away.",
        },
        {
          witness: "LXX · Lev 4:3; 5:6–7",
          reading: "περὶ ἁμαρτίας",
          dir: "ltr",
          translation: "concerning sin (sin offering)",
          note: "Septuagint translators standardize `περὶ ἁμαρτίας` as the technical Greek phrase for the Levitical sin offering.",
        },
        {
          witness: "Paul · Rom 8:3",
          reading: "πέμψας τὸν ἑαυτοῦ υἱὸν ... καὶ περὶ ἁμαρτίας",
          dir: "ltr",
          translation: "sending His own Son ... as an offering for sin",
          note: "Paul embeds the exact LXX sanctuary shorthand so readers hear the Day of Atonement fulfilled inside the Incarnation.",
        },
      ],
      verdict:
        "Recognizing `περὶ ἁμαρτίας` as technical LXX sacrifice vocabulary unlocks Rom 8:3's closing clause: God condemned sin *in the flesh of the Son* so its sentence can never land on us.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek phrase in Romans 8:1–4 with its exact legal or sacrificial meaning.",
      pairs: [
        { left: "οὐδὲν κατάκριμα (ouden katakrima)", right: "Zero penal sentence remains" },
        { left: "περὶ ἁμαρτίας (peri hamartias)", right: "LXX shorthand for sin offering" },
        { left: "δικαίωμα (dikaiōma)", right: "Righteous standard fulfilled by the Spirit" },
        { left: "ὁμοίωμα (homoiōma)", right: "True human likeness without personal sin" },
      ],
      explanation:
        "Every term fits like clockwork: Christ steps into real human likeness as our `peri hamartias` sacrifice, leaving `ouden katakrima` for everyone in Him.",
    },
  },

  // 368
  "sch-w7-rom-8-huiothesia": {
    focalVerse: { bookCode: "ROM", chapter: 8, verse: 15 },
    discoveryHook:
      "Roman adult adoption wiped away old debts and handed an adopted son permanent, irrevocable heirship to the family estate. Paul applies that exact legal term to every believer, then erupts in a bilingual family cry uniting Aramaic and Greek.",
    grammarPoints: [
      {
        tag: "G5206 · huiothesia (Roman Adoptio)",
        detail:
          "Literally 'placement as son,' `υἱοθεσία` conveys full legal heir status—granted equally to sons and daughters in Christ, permanently cancelling prior obligations.",
      },
      {
        tag: "G5 · Abba + G3962 · ho patēr",
        detail:
          "Aramaic `Ἀββᾶ` sits right beside Greek `ὁ πατήρ`, preserving Jesus' own Gethsemane address (Mark 14:36) as the birthright cry of Jew and Gentile alike.",
      },
      {
        tag: "G4828 · symmartyreō (Co-Witness)",
        detail:
          "In v. 16 the Spirit *testifies alongside* (`συμμαρτυρεῖ`) our spirit—echoing Deuteronomy's rule of two witnesses confirming true adoption.",
      },
    ],
    cognates: [
      { language: "Aramaic", term: "ʾabbāʾ (אַבָּא)", meaning: "warm, reverent family address for 'Father'" },
      { language: "Latin", term: "adoptio", meaning: "legal placement as irrevocable heir canceling old debts" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Roman legal noun in Romans 8:15 that denotes irrevocable placement as a full-rights heir.",
      targetStrongs: "G5206",
      explanation:
        "Yes! `υἱοθεσίας` (`huiothesia`, G5206) is a Pauline favorite found five times in the NT, naming legal adoption into God's family with full inheritance rights.",
    },
  },

  // 369
  "sch-w6-rom-8-apokaradokia": {
    focalVerse: { bookCode: "ROM", chapter: 8, verse: 20 },
    discoveryHook:
      "Paul paints the cosmos as a crowd standing on tiptoes, craning its neck down the road for liberation day. Even more remarkable, he names creation's frustration with the exact Septuagint word Ecclesiastes uses for hebel vapor.",
    grammarPoints: [
      {
        tag: "G603 · apokaradokia (v. 19)",
        detail:
          "`ἀποκαραδοκία` joins `ἀπό` (away), `κάρα` (head), and `δοκέω` (watch)—literally craning the neck with laser-focused expectation for God's revealed children.",
      },
      {
        tag: "G3153 · mataiotēs (LXX Eccl 1:2)",
        detail:
          "In Rom 8:20 `ματαιότητι` repeats the Septuagint rendering of Qoheleth's `הֶבֶל` ('vapor / futility'), promising creation's temporary curse will end.",
      },
      {
        tag: "G4944 · synōdinō (v. 22)",
        detail:
          "Creation groans *together in childbirth* (`συνωδίνει`)—not a funeral death-rattle, but labor pains anticipating new creation birth.",
      },
    ],
    cognates: [
      { language: "Hebrew", term: "heḇel (הֶבֶל)", meaning: "vapor, fleeting futility (Eccl 1:2 → LXX mataiotēs)" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek noun in Romans 8:20 that directly translates Ecclesiastes' famous Hebrew word hebel ('vapor / futility').",
      targetStrongs: "G3153",
      explanation:
        "Nailed it! `ματαιότητι` (`mataiotēs`, G3153) is the exact LXX word for `heḇel`—proving Romans 8 promises the cosmic reversal of Ecclesiastes' frustration.",
    },
  },

  // 370
  "sch-w7-rom-8-golden-chain": {
    focalVerse: { bookCode: "ROM", chapter: 8, verse: 30 },
    discoveryHook:
      "When we run out of words in prayer, the Spirit grabs the opposite end of our heavy beam and intercedes with wordless groans. Then Paul forges five unbroken aorist links from foreknowledge straight to final glory, writing our future glorification as already sealed.",
    grammarPoints: [
      {
        tag: "G4878 · synantilambanomai (v. 26)",
        detail:
          "A rare triple compound (`σύν` + `ἀντί` + `λαμβάνομαι`) depicting the Spirit stepping directly across from us to lift our heavy load together.",
      },
      {
        tag: "G5241 & G215 · Two Prayer Hapaxes (v. 26)",
        detail:
          "`ὑπερεντυγχάνει` ('super-intercedes') and `ἀλαλήτοις` ('unutterable') occur nowhere else in the NT, capturing depth beyond human syllables.",
      },
      {
        tag: "Proleptic Aorist · edoxasen (v. 30)",
        detail:
          "Every verb in the chain stands in the aorist indicative—even future glorification (`ἐδόξασεν`)—signaling absolute certainty in God's settled decree.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Unbroken Five-Link Aorist Chain (Rom 8:29–30)",
      rows: [
        { badge: "Link 1", ref: "Rom 8:29", script: "προέγνω", dir: "ltr", text: "Foreknew (set covenant love upon)", barWeight: 60 },
        { badge: "Link 2", ref: "Rom 8:29", script: "προώρισεν", dir: "ltr", text: "Predestined (conformed to the Son)", barWeight: 70 },
        { badge: "Link 3", ref: "Rom 8:30", script: "ἐκάλεσεν", dir: "ltr", text: "Called (summoned effectively)", barWeight: 80 },
        { badge: "Link 4", ref: "Rom 8:30", script: "ἐδικαίωσεν", dir: "ltr", text: "Justified (declared righteous)", barWeight: 90 },
        { badge: "Link 5", ref: "Rom 8:30", script: "ἐδόξασεν", dir: "ltr", text: "Glorified (proleptic aorist — guaranteed)", barWeight: 100 },
      ],
      takeaway:
        "Not one believer slips out between links: the same God who initiates salvation carries every link all the way to glory.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term from Romans 8:26–30 with its vivid meaning or grammatical force.",
      pairs: [
        { left: "συναντιλαμβάνομαι (synantilambanomai)", right: "Lifts the load right across from us" },
        { left: "ἀλάλητος (alalētos)", right: "Wordless / beyond human syllables (hapax)" },
        { left: "προώρισεν (proōrisen)", right: "Marked out beforehand for Christlikeness" },
        { left: "ἐδόξασεν (edoxasen)", right: "Proleptic aorist: future glory treated as done" },
      ],
      explanation:
        "Notice how Paul's grammar turns comfort into ironclad assurance—both in our weakest silent prayers and in our guaranteed future glory.",
    },
  },

  // 371
  "sch-rom-8-hypernikao": {
    focalVerse: { bookCode: "ROM", chapter: 8, verse: 37 },
    discoveryHook:
      "Romans 8 ends like a symphony erupting, bookending 'no condemnation' with 'no separation.' Rather than promising an escape hatch from hardship, Paul coins a thrilling hapax verb to say believers overwhelmingly conquer right inside suffering.",
    grammarPoints: [
      {
        tag: "G5245 · hypernikōmen (NT Hapax)",
        detail:
          "`ὑπερνικῶμεν` (`ὑπέρ` + `νικάω`) appears only here in the NT—literally 'we hyper-conquer' or win a crushing surplus victory.",
      },
      {
        tag: "Contextual Sphere · en toutois pasin",
        detail:
          "Victory arrives *in* all these hardships (`ἐν τούτοις πᾶσιν`), not by skipping famine, distress, peril, or sword quoted from Ps 44:22.",
      },
      {
        tag: "G5563 · chōrizō (vv. 35, 39)",
        detail:
          "Repeated at the opening and climax of the crescendo, `χωρίζω` frames ten cosmic forces unable to sever Christ's grip—powered by the aorist `ἀγαπήσαντος` (the cross).",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Fortress Bookends of Romans 8",
      lines: [
        { tier: "A", indent: 0, ref: "Rom 8:1", text: "NO condemnation (`ouden katakrima`) in Christ Jesus" },
        { tier: "B", indent: 1, ref: "Rom 8:15", text: "Adopted heirs crying Abba! Father!" },
        { tier: "C", indent: 2, ref: "Rom 8:26", text: "Spirit interceding inside present weakness" },
        { tier: "X", indent: 3, ref: "Rom 8:32", text: "God did not spare His own Son—how will He not give us all things?", isPivot: true },
        { tier: "C'", indent: 2, ref: "Rom 8:34", text: "Risen Christ interceding at God's right hand" },
        { tier: "B'", indent: 1, ref: "Rom 8:37", text: "Hyper-conquerors through Him who loved us" },
        { tier: "A'", indent: 0, ref: "Rom 8:39", text: "NO separation from God's love in Christ Jesus" },
      ],
      takeaway:
        "The cross of God's own Son anchors both ends of the fortress—so neither guilt inside nor cosmic powers outside can ever break in.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax legomenon in Romans 8:37 that literally means 'we hyper-conquer' inside hardship.",
      targetStrongs: "G5245",
      explanation:
        "Yes! `ὑπερνικῶμεν` (`hypernikōmen`, G5245) fuses `hyper` (over/beyond) with `nikaō` (conquer)—a victory so decisive that hardship itself serves Christ's love.",
    },
  },

  // 372
  "sch-w7-rom-9-doxology": {
    focalVerse: { bookCode: "ROM", chapter: 9, verse: 5 },
    discoveryHook:
      "After listing six priceless covenant privileges entrusted to Israel, Paul lands on the ultimate prize: the Messiah himself. A single editorial comma in Greek syntax decides whether the closing blessing names Jesus Christ as 'God over all.'",
    grammarPoints: [
      {
        tag: "Doxology Word-Order Rule",
        detail:
          "Independent Pauline doxologies always front the predicate adjective `εὐλογητός` first. Here `εὐλογητός` sits *after* `ὁ ὢν ἐπὶ πάντων θεός`, pointing `ὁ ὤν` straight back to `ὁ Χριστός`.",
      },
      {
        tag: "to kata sarka (Dual-Nature Clue)",
        detail:
          "Paul explicitly restricts Israel's ancestry to `τὸ κατὰ σάρκα` ('according to the flesh'), echoing Rom 1:3–4 and inviting the balancing truth of Christ's divine nature.",
      },
      {
        tag: "G3548 · nomothesia (NT Hapax, v. 4)",
        detail:
          "In Israel's privilege list, `νομοθεσία` ('giving of the law') is an NT hapax alongside plural `διαθῆκαι` ('covenants') and `λατρεία` ('temple liturgy').",
      },
    ],
    witnessCard: {
      verseRef: "Rom 9:5",
      cruxTitle: "Ancient Script Had No Commas—Where Does the Pause Fall?",
      columns: [
        {
          witness: "Early Uncials (P46, ℵ, B, A, C)",
          reading: "ΟΧΡϹΤΟϹΤΟΚΑΤΑϹΑΡΚΑΟΩΝΕΠΙΠΑΝΤΩΝΘϹΕΥΛΟΓΗΤΟϹ",
          dir: "ltr",
          translation: "(continuous scriptio continua — punctuation added later)",
          note: "Greek uncials ran letters together without modern commas or periods, requiring syntax and Pauline style to decide the clause break.",
        },
        {
          witness: "Comma Reading (BSB, ESV, NIV, NASB)",
          reading: "τὸ κατὰ σάρκα, ὁ ὢν ἐπὶ πάντων θεὸς εὐλογητός",
          dir: "ltr",
          translation: "...of Christ, who is God over all, forever praised!",
          note: "Follows standard Greek antecedent syntax (`ho ōn` → `ho Christos`), matches the `kata sarka` contrast, and preserves Pauline doxology order.",
        },
        {
          witness: "Period Reading (NRSV alt., older RSV)",
          reading: "τὸ κατὰ σάρκα. ὁ ὢν ἐπὶ πάντων θεὸς εὐλογητός",
          dir: "ltr",
          translation: "...of the Christ. May God, who is over all, be blessed!",
          note: "Creates an abrupt independent doxology breaking Paul's invariable habit of placing `eulogētos` first in standalone blessings.",
        },
      ],
      verdict:
        "Both syntax and Pauline style strongly favor the comma reading, yielding one of the clearest explicit declarations of Christ's full deity in the New Testament.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each syntactic clue in Romans 9:4–5 with its exegetical significance.",
      pairs: [
        { left: "τὸ κατὰ σάρκα (to kata sarka)", right: "Qualifies Messiah's human lineage, inviting contrast" },
        { left: "ὁ ὤν (ho ōn)", right: "Participle pointing back to 'the Christ'" },
        { left: "εὐλογητός (eulogētos)", right: "Sits late—breaking standalone doxology order" },
        { left: "νομοθεσία (nomothesia)", right: "NT hapax for Israel's law-giving privilege" },
      ],
      explanation:
        "Every grammatical marker locks together: the Messiah who springs from Israel according to the flesh is simultaneously God over all, forever praised.",
    },
  },

  // 373
  "sch-w7-rom-10-yhwh-jesus": {
    focalVerse: { bookCode: "ROM", chapter: 10, verse: 13 },
    discoveryHook:
      "In five swift verses Paul performs one of the boldest theological moves in all of Scripture. He quotes Joel 2:32's promise to everyone who calls on YHWH's name and points that covenant title directly at Jesus the risen Lord.",
    grammarPoints: [
      {
        tag: "G2962 · Kyrios Iēsous (v. 9)",
        detail:
          "`Κύριον Ἰησοῦν` places the Septuagint divine title squarely on Jesus, directly rivaling the Roman imperial slogan `Κύριος Καῖσαρ`.",
      },
      {
        tag: "G1941 · epikaleō (Covenant Invocation)",
        detail:
          "Used in vv. 12 and 13, `ἐπικαλέομαι` is the LXX worship verb for praying directly to Israel's God—now addressed without hesitation to Jesus.",
      },
      {
        tag: "G4147 · ploutōn (v. 12)",
        detail:
          "The participle `πλουτῶν` ('abounding in wealth') stresses that the same Lord never runs dry regardless of how many Jew and Greek callers cry out simultaneously.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 10:13 (quoting Joel 3:5 MT / 2:32 Eng)",
      cruxTitle: "Tracing the Divine Name YHWH → Kyrios → Jesus",
      columns: [
        {
          witness: "MT · Joel 3:5",
          reading: "כֹּל אֲשֶׁר־יִקְרָא בְּשֵׁם יְהוָה יִמָּלֵט",
          dir: "rtl",
          translation: "Everyone who calls on the name of YHWH will be saved.",
          note: "Uses the sacred Tetragrammaton `YHWH` for Israel's one Creator and Redeemer.",
        },
        {
          witness: "LXX · Joel 3:5",
          reading: "πᾶς ὃς ἂν ἐπικαλέσηται τὸ ὄνομα κυρίου σωθήσεται",
          dir: "ltr",
          translation: "Everyone who calls on the name of the Lord will be saved.",
          note: "Renders `YHWH` with Greek `κυρίου` (Lord), establishing the bridge Paul inherits.",
        },
        {
          witness: "Paul · Rom 10:13",
          reading: "πᾶς γὰρ ὃς ἂν ἐπικαλέσηται τὸ ὄνομα κυρίου σωθήσεται",
          dir: "ltr",
          translation: "Everyone who calls on the name of the Lord will be saved.",
          note: "In immediate context (vv. 9, 12), `Kyrios` unmistakably identifies Jesus Christ—early, explicit YHWH-Christology.",
        },
      ],
      verdict:
        "Paul does not blur monotheism; he reveals that Jesus Himself shares the unique covenant identity and saving Name of YHWH.",
    },
    diagram: {
      kind: "chiasm",
      title: "Mouth & Heart Chiasm in Romans 10:9–10",
      lines: [
        { tier: "A", indent: 0, ref: "Rom 10:9a", text: "Confess with your MOUTH: 'Jesus is Lord'" },
        { tier: "B", indent: 1, ref: "Rom 10:9b", text: "Believe in your HEART: God raised Him" },
        { tier: "B'", indent: 1, ref: "Rom 10:10a", text: "With your HEART you believe → justified" },
        { tier: "A'", indent: 0, ref: "Rom 10:10b", text: "With your MOUTH you confess → saved" },
      ],
      takeaway:
        "Notice the natural inner-to-outer order of v. 10: trusting faith in the heart overflows into bold confession from the mouth.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Greek title in Romans 10:13 that translates the Hebrew Tetragrammaton YHWH from Joel 2:32 and applies it directly to Jesus.",
      targetStrongs: "G2962",
      explanation:
        "Exact hit! `Κυρίου` (`Kyrios`, G2962) carries the Septuagint weight of `YHWH`, making Rom 10:13 a breathtaking claim of Jesus' divine identity.",
    },
  },

  // 374
  "sch-w6-rom-11-doxology": {
    focalVerse: { bookCode: "ROM", chapter: 11, verse: 33 },
    discoveryHook:
      "After eleven dense chapters tracing God's mercy across Israel and the nations, Paul sets down his argument and bursts into song. Blending Isaiah 40:13 with Job 41:11, he proves no creature ever lent God a dime before crowning everything with three prepositions.",
    grammarPoints: [
      {
        tag: "G419 & G421 · Twin Unsearchable Words (v. 33)",
        detail:
          "`ἀνεξεραύνητα` (NT hapax: 'unsearchable' decrees) pairs with `ἀνεξιχνίαστοι` ('untraceable' footprints—only here and Eph 3:8) to humble human arrogance.",
      },
      {
        tag: "Three Prepositions · ex, dia, eis (v. 36)",
        detail:
          "`ἐξ αὐτοῦ` (from Him, Source), `δι᾽ αὐτοῦ` (through Him, Sustainer), and `εἰς αὐτόν` (to Him, Goal) adapt a Stoic cosmic formula to a personal Covenant God.",
      },
      {
        tag: "G4272 · proedōken (NT Hapax, v. 35)",
        detail:
          "Paul uses the hapax `προέδωκεν` ('gave in advance') to declare that grace leaves zero unpaid IOUs owed to human pride.",
      },
    ],
    witnessCard: {
      verseRef: "Rom 11:34–35 (Isa 40:13 & Job 41:11)",
      cruxTitle: "Why Paul Follows the Hebrew MT in Job 41:11",
      columns: [
        {
          witness: "MT · Job 41:3 (Eng 41:11)",
          reading: "מִי הִקְדִּימַנִי וַאֲשַׁלֵּם",
          dir: "rtl",
          translation: "Who has given to Me first, that I should repay him?",
          note: "Clear rhetorical question: no creature ever places God in debt.",
        },
        {
          witness: "LXX · Job 41:3",
          reading: "τίς ἀντιστήσεταί μοι καὶ ὑπομενεῖ",
          dir: "ltr",
          translation: "Who will withstand Me and endure?",
          note: "Diverges significantly from the Hebrew phrasing about advance payment and repayment.",
        },
        {
          witness: "Paul · Rom 11:35",
          reading: "τίς προέδωκεν αὐτῷ, καὶ ἀνταποδοθήσεται αὐτῷ;",
          dir: "ltr",
          translation: "Who has first given to Him, that it should be repaid to him?",
          note: "Aligns closely with the Hebrew MT meaning rather than LXX Job, revealing Paul's direct command of Hebrew Scripture.",
        },
      ],
      verdict:
        "Paul pairs LXX Isa 40:13 (v. 34) with a fresh rendering of MT Job 41:11 (v. 35), clinching the point that salvation is 100% unilateral grace.",
    },
    diagram: {
      kind: "meter",
      title: "The Three-Preposition Doxology (Rom 11:36)",
      rows: [
        { badge: "Source", ref: "Rom 11:36", script: "ἐξ αὐτοῦ", dir: "ltr", text: "FROM Him — Creator and Origin of all things", barWeight: 82 },
        { badge: "Means", ref: "Rom 11:36", script: "δι᾽ αὐτοῦ", dir: "ltr", text: "THROUGH Him — Sustainer and Mediator of all things", barWeight: 91 },
        { badge: "Goal", ref: "Rom 11:36", script: "εἰς αὐτόν", dir: "ltr", text: "TO Him — Ultimate End and Glory of all things", barWeight: 100 },
      ],
      takeaway:
        "Rigorous biblical exegesis never ends in smug trivia; it lands on its knees singing doxology.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax adjective in Romans 11:33 declaring that God's judicial verdicts are utterly 'unsearchable.'",
      targetStrongs: "G419",
      explanation:
        "Yes! `ἀνεξεραύνητα` (`anexeraunēta`, G419) appears nowhere else in the NT, pairing with `ἀνεξιχνίαστοι` (untraceable tracks) to evoke awe before God's wisdom.",
    },
  },

  // 375
  "sch-rom-12-metamorphoo": {
    focalVerse: { bookCode: "ROM", chapter: 12, verse: 1 },
    discoveryHook:
      "At Romans 12:1 the letter turns from soaring doctrine to Monday-morning worship. Paul reclaims temple liturgy for everyday bodies and commands a continuous inside-out transformation using the exact verb of Jesus' Transfiguration.",
    grammarPoints: [
      {
        tag: "G3050 · logikē + G2999 · latreia (v. 1)",
        detail:
          "`λατρεία` names priestly temple service, while `λογική` means 'rational, thoughtful, truly spiritual'—elevating ordinary obedience above mindless animal ritual.",
      },
      {
        tag: "G4964 · syschēmatizō vs. G3339 · metamorphoō (v. 2)",
        detail:
          "Outer costume pressure (`συσχηματίζεσθε`) contrasts sharply with inner essence change (`μεταμορφοῦσθε`), the exact verb of Matt 17:2.",
      },
      {
        tag: "Present Passive Imperative",
        detail:
          "Both imperatives in v. 2 are present passive: *stop being pressed into* this age's mold, and *keep being transformed* by the Spirit renewing your `νοῦς` (mind).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek worship or transformation term in Romans 12:1–2 with its core contrast.",
      pairs: [
        { left: "λογικὴ λατρεία (logikē latreia)", right: "Whole-life thoughtful priestly worship" },
        { left: "συσχηματίζεσθε (syschēmatizesthe)", right: "Outer conformity to this age's mold" },
        { left: "μεταμορφοῦσθε (metamorphousthe)", right: "Inside-out transfiguration (cf. Matt 17:2)" },
        { left: "ἀνακαίνωσις τοῦ νοός (anakainōsis)", right: "Ongoing Spirit-led renewal of the mind" },
      ],
      explanation:
        "Paul refuses to separate Sunday sanctuary from Monday vocation—renewed minds turn ordinary bodies into living altars.",
    },
  },

  // 376
  "sch-w6-eph-1-eulogy": {
    focalVerse: { bookCode: "EPH", chapter: 1, verse: 14 },
    discoveryHook:
      "Ephesians 1:3–14 is one breathless, 202-word Greek sentence without a single period. Like a pianist refusing to lift his hands, Paul pours out a Trinitarian blessing—Father, Son, and Spirit—sealing each movement with the same refrain of glory.",
    grammarPoints: [
      {
        tag: "Hebrew Berakah Pattern (v. 3)",
        detail:
          "`Εὐλογητὸς ὁ θεός` opens with the classic Jewish `bǝrāḵāh` benediction, stacking triple root wordplay: `εὐλογητός` · `εὐλογήσας` · `εὐλογία`.",
      },
      {
        tag: "G728 · arrabōn (Commercial Down Payment)",
        detail:
          "A Semitic loanword from Hebrew `עֵרָבוֹן`, `ἀρραβών` means a legally binding earnest-money pledge—still used in modern Greek for an engagement ring.",
      },
      {
        tag: "G340 · anakephalaiōsasthai (v. 10)",
        detail:
          "Literally 'to gather/re-head together,' Christ unites scattered cosmic fragments back under one living Head.",
      },
    ],
    cognates: [
      { language: "Hebrew", term: "ʿērābôn (עֵרָבוֹן)", meaning: "pledge, earnest deposit (Gen 38:17 → Greek arrabōn)" },
      { language: "Modern Greek", term: "arravōnas (αρραβώνας)", meaning: "engagement ring guaranteeing the coming wedding" },
    ],
    diagram: {
      kind: "meter",
      title: "One 202-Word Trinitarian Symphony (Eph 1:3–14)",
      rows: [
        { badge: "vv. 3–6", ref: "Eph 1:3-6", text: "FATHER: chose, predestined, adopted → 'praise of His glorious grace'", barWeight: 82 },
        { badge: "vv. 7–12", ref: "Eph 1:7-12", text: "SON: redeemed, forgave, united cosmos → 'praise of His glory'", barWeight: 92 },
        { badge: "vv. 13–14", ref: "Eph 1:13-14", text: "SPIRIT: sealed as arrabōn pledge → 'praise of His glory'", barWeight: 100 },
      ],
      takeaway:
        "All three Persons of the Trinity collaborate from eternity past to eternity future so our whole existence echoes back in praise.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the Semitic loanword in Ephesians 1:14 meaning a legally binding down-payment pledge guaranteeing our coming inheritance.",
      targetStrongs: "G728",
      explanation:
        "Right! `ἀρραβῶνα` (`arrabōn`, G728) carries forward Hebrew `ʿērābôn`—a real first installment of the wedding inheritance, not a refundable deposit.",
    },
  },

  // 377
  "sch-eph-2-poiema": {
    focalVerse: { bookCode: "EPH", chapter: 2, verse: 10 },
    discoveryHook:
      "Tiny Greek prepositions carry the entire weight of the gospel in Ephesians 2:8–10. Salvation flows by grace, through faith, never from works—so that God can display believers as His custom-crafted poem built for good works.",
    grammarPoints: [
      {
        tag: "G4161 · poiēma (Masterpiece / Poem)",
        detail:
          "The root of English 'poem,' `ποίημα` appears only twice in the NT: God's physical cosmos in Rom 1:20 and His redeemed people in Eph 2:10.",
      },
      {
        tag: "Periphrastic Perfect · este sesōsmenoi (v. 8)",
        detail:
          "`ἐστὲ σεσωσμένοι` fuses present `are` with a perfect passive participle, describing a past rescue whose safe status remains permanently in effect.",
      },
      {
        tag: "G4282 · proētoimasen (v. 10)",
        detail:
          "Appearing only here and Rom 9:23, `προητοίμασεν` depicts good works prepared ahead of time like a custom path laid out for us to walk into.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word or preposition in Ephesians 2:8–10 with its exact gospel role.",
      pairs: [
        { left: "χάριτι (chariti)", right: "By grace — the ultimate fountainhead" },
        { left: "διὰ πίστεως (dia pisteōs)", right: "Through faith — the receiving channel" },
        { left: "οὐκ ἐξ ἔργων (ouk ex ergōn)", right: "Not from works — zero room for boasting" },
        { left: "ποίημα (poiēma)", right: "Handcrafted masterpiece / poem (only 2× NT)" },
      ],
      explanation:
        "Good works never buy the ticket in v. 9; they are the artistic masterpiece purpose designed in v. 10 for everyone already saved by grace.",
    },
  },

  // 378
  "sch-w6-eph-2-mesotoichon": {
    focalVerse: { bookCode: "EPH", chapter: 2, verse: 14 },
    discoveryHook:
      "Paul turns Herod's lethal stone barrier between Jews and Gentiles into rubble inside a single Greek sentence. With one NT hapax word he announces that Christ demolished the dividing wall and built both peoples together into the Holy of Holies itself.",
    grammarPoints: [
      {
        tag: "G3320 · mesotoichon (NT Hapax, v. 14)",
        detail:
          "`μεσότοιχον` ('middle dividing wall') occurs nowhere else in the NT, evoking the stone `soreg` balustrade warning Gentiles off pain of death.",
      },
      {
        tag: "G2936 · ktisē (New Creation, v. 15)",
        detail:
          "God does not merely patch old factions together; He *creates* (`κτίσῃ`, Genesis 1 echo) one brand-new humanity (`ἕνα καινὸν ἄνθρωπον`) in Christ.",
      },
      {
        tag: "G3485 · naos vs. hieron (v. 21)",
        detail:
          "Paul uses `ναός`—the inner sanctuary / Holy of Holies—not outer temple courts, granting Gentiles full indwelling status equally with Israel.",
      },
    ],
    cognates: [
      { language: "Mishnaic Hebrew", term: "sôrēḡ (סוֹרֵג)", meaning: "lattice barrier fence separating Gentile and Israelite courts" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax noun in Ephesians 2:14 that echoes Herod's stone dividing wall torn down by Christ.",
      targetStrongs: "G3320",
      explanation:
        "Bullseye! `μεσότοιχον` (`mesotoichon`, G3320) appears only here in the entire NT—recalling the inscribed limestone barrier discovered in Jerusalem threatening death to crossing Gentiles.",
    },
  },

  // 379
  "sch-w7-eph-3-patria": {
    focalVerse: { bookCode: "EPH", chapter: 3, verse: 19 },
    discoveryHook:
      "Dropping to his knees—unusual for a Jewish rabbi who normally prayed standing—Paul opens with an untranslatable Greek pun linking Father and every family. He closes with a stunning paradox: praying we would know a love that permanently outruns knowledge.",
    grammarPoints: [
      {
        tag: "Paronomasia · patēr → patria (vv. 14–15)",
        detail:
          "Every earthly `πατριά` (family/lineage) takes its name from the original archetypal `πατήρ` (Father)—reversing the idea that God is merely a projection of human dads.",
      },
      {
        tag: "G2730 · katoikēsai (Permanent Residence, v. 17)",
        detail:
          "Unlike `παροικέω` (temporary visitor), `κατοικῆσαι` means settling in to own the house—deeply rooted (`ἐρριζωμένοι`) and founded (`τεθεμελιωμένοι`).",
      },
      {
        tag: "G1097 + G1108 · Paradox of Knowing (v. 19)",
        detail:
          "Paul pairs `γνῶναι` (experientially know) with `ὑπερβάλλουσαν τῆς γνώσεως` (surpassing knowledge), inviting lifelong exploration rather than finished mastery.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Twin Greek Wordplays in Ephesians 3:14–19",
      pairs: [
        {
          leftWord: "Πατήρ",
          leftTranslit: "Patēr",
          leftRoots: "π-τ-ρ (Father)",
          leftGloss: "Original Divine Archetype",
          rightWord: "πατριά",
          rightTranslit: "patria",
          rightRoots: "π-τ-ρ (family)",
          rightGloss: "Every earthly lineage named from Him",
          relation: "Origin Pun (vv. 14–15)",
          dir: "ltr",
        },
        {
          leftWord: "γνῶναι",
          leftTranslit: "gnōnai",
          leftRoots: "know (verb)",
          leftGloss: "Real experiential knowing",
          rightWord: "τῆς γνώσεως",
          rightTranslit: "tēs gnōseōs",
          rightRoots: "knowledge (noun)",
          rightGloss: "What love infinitely surpasses",
          relation: "Paradox (v. 19)",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul's prayer stretches language to its breaking point so our hearts stop settling for shallow measures of Christ's love.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek verb or metaphor in Ephesians 3:14–19 with its architectural or relational picture.",
      pairs: [
        { left: "πατήρ → πατριά", right: "Every human family echoes the true Father" },
        { left: "κατοικῆσαι (katoikēsai)", right: "Settle in permanently as homeowner" },
        { left: "ἐρριζωμένοι (errizōmenoi)", right: "Deeply rooted like a mature tree" },
        { left: "τεθεμελιωμένοι (tethemeliōmenoi)", right: "Solidly founded on bedrock stone" },
      ],
      explanation:
        "Botanical roots and temple foundations work together inside love so believers can absorb the fullness of God.",
    },
  },

  // 380
  "sch-w7-eph-4-seven-ones": {
    focalVerse: { bookCode: "EPH", chapter: 4, verse: 3 },
    discoveryHook:
      "Paul never tells the church to invent unity—he commands believers to guard a unity the Spirit already forged. To prove how unbreakable it is, he builds a seven-pillar cathedral climbing from Spirit to Son to one God and Father over all.",
    grammarPoints: [
      {
        tag: "G5083 · tērein (Keep, Not Create, v. 3)",
        detail:
          "`σπουδάζοντες τηρεῖν` urges eager diligence to *preserve* existing Spirit-forged unity inside the belt/bond of peace (`σύνδεσμος`).",
      },
      {
        tag: "G5012 · tapeinophrosynē (Redeemed Word, v. 2)",
        detail:
          "Greco-Roman elites mocked `ταπεινός` as cowardly slave-mindedness. Paul redeems humility into the foundational glue of Christian community.",
      },
      {
        tag: "Sevenfold heis/mia/hen (vv. 4–6)",
        detail:
          "Three gender forms of 'one' hammer seven realities in a 3 + 3 + 1 Trinitarian ascent, crowned by triple prepositions: over all, through all, in all.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "The Seven 'Ones' Trinitarian Cathedral (Eph 4:4–6)",
      rows: [
        { badge: "1–3 · Spirit", ref: "Eph 4:4", text: "One BODY · One SPIRIT · One HOPE", barWeight: 70 },
        { badge: "4–6 · Son", ref: "Eph 4:5", text: "One LORD · One FAITH · One BAPTISM", barWeight: 85 },
        { badge: "7 · Father", ref: "Eph 4:6", text: "One GOD & FATHER — over all · through all · in all", barWeight: 100 },
      ],
      takeaway:
        "Christian unity is not fragile organizational branding; it rests directly on the indivisible Trinity.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in Ephesians 4:1–6 with its exact role in Paul's unity cathedral.",
      pairs: [
        { left: "ταπεινοφροσύνη (tapeinophrosynē)", right: "Humility — redeemed from slave insult to virtue" },
        { left: "τηρεῖν (tērein)", right: "Guard/keep existing unity, not invent it" },
        { left: "ἑνότητα (henotēta)", right: "Oneness forged by the Spirit (only 2× NT)" },
        { left: "σύνδεσμος (syndesmos)", right: "Bond/belt of peace holding the body together" },
      ],
      explanation:
        "Notice Paul's humility-first foundation: believers do not manufacture unity—we eagerly preserve (`tērein`) the `henotēs` the Spirit already created.",
    },
  },

  // 381
  "sch-w7-eph-4-katartismos": {
    focalVerse: { bookCode: "EPH", chapter: 4, verse: 12 },
    discoveryHook:
      "A single editorial comma in Ephesians 4:12 separates a spectator-pew church from an every-member ministry. Using a surgical bone-setting word found nowhere else in the NT, Paul shows leaders mend the saints so the whole body does the work.",
    grammarPoints: [
      {
        tag: "G2677 · katartismon (NT Hapax, v. 12)",
        detail:
          "From `καταρτίζω`—used for mending fishing nets in Matt 4:21 and setting broken bones in medical Greek—`καταρτισμόν` equips damaged saints back to full function.",
      },
      {
        tag: "G2940 · kybeia & G2831 · klydōnizomai (v. 14)",
        detail:
          "Two vivid hapaxes warn against immaturity: storm-tossed waves (`κλυδωνιζόμενοι`) and crooked dice-play (`κυβείᾳ`, from `κύβος`, cube/die).",
      },
      {
        tag: "G226 · alētheuontes (v. 15)",
        detail:
          "A verbal form of truth (`ἀληθεύοντες ἐν ἀγάπῃ`) means not merely stating accurate facts, but *speaking, acting, and living truth* inside love.",
      },
    ],
    witnessCard: {
      verseRef: "Eph 4:12",
      cruxTitle: "Three Parallel Tasks or One Equipping Chain?",
      columns: [
        {
          witness: "Greek Syntax (P46, ℵ, B, A)",
          reading: "πρὸς τὸν καταρτισμὸν τῶν ἁγίων εἰς ἔργον διακονίας, εἰς οἰκοδομὴν τοῦ σώματος",
          dir: "ltr",
          translation: "for the equipping of the saints, into work of ministry, into building up the body",
          note: "Notice the preposition shift from `πρός` (immediate aim) to `εἰς` (resulting purpose)—creating a unified forward chain, not three equal `καί` items.",
        },
        {
          witness: "KJV (with added comma)",
          reading: "For the perfecting of the saints, for the work of the ministry, for the edifying...",
          dir: "ltr",
          translation: "Lists three separate clerical jobs done by pastors alone.",
          note: "Flattens the Greek `pros → eis` distinction into three identical English 'for' clauses.",
        },
      ],
      verdict:
        "Removing the comma restores Paul's bold ecclesiology: gifted teachers mend and train ordinary saints, and every ligament in the body performs the work of ministry.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each rare Greek term in Ephesians 4:12–15 with its vivid concrete image.",
      pairs: [
        { left: "καταρτισμόν (katartismon)", right: "Setting fractured bones / mending torn nets" },
        { left: "κυβείᾳ (kybeia)", right: "Crooked dice-cheating sleight of hand" },
        { left: "κλυδωνιζόμενοι (klydōnizomenoi)", right: "Helplessly tossed by shifting waves" },
        { left: "ἀληθεύοντες (alētheuontes)", right: "Living and speaking truth in love" },
      ],
      explanation:
        "Every image exposes why mature equipping matters: it turns gullible spectators into resilient, truth-living builders of Christ's body.",
    },
  },

  // 382
  "sch-w7-eph-5-plerousthe": {
    focalVerse: { bookCode: "EPH", chapter: 5, verse: 19 },
    discoveryHook:
      "One main verb in Ephesians 5:18 launches five trailing participles that sketch a healthy, Spirit-filled church in motion. Rather than Dionysiac frenzy, being continuously filled by the Spirit overflows into singing hearts, unceasing gratitude, and humble mutual deference.",
    grammarPoints: [
      {
        tag: "4-Fold Grammar · plērousthe (v. 18)",
        detail:
          "`πληροῦσθε` packs four signals into one word: imperative (commanded), plural (whole church), passive (yield to Him), and present (continuous lifestyle).",
      },
      {
        tag: "G810 · asōtia (Contrast With Wine, v. 18)",
        detail:
          "Drunkenness breeds `ἀσωτία` (reckless waste / lack of restraint), mirroring pagan Ephesian banquets; Spirit-filling sharpens clarity and joy.",
      },
      {
        tag: "Five Modal/Result Participles (vv. 19–21)",
        detail:
          "`λαλοῦντες`, `ᾄδοντες`, `ψάλλοντες`, `εὐχαριστοῦντες`, and `ὑποτασσόμενοι` all hang directly off `πληροῦσθε`, bridging smoothly into Eph 5:22–6:9.",
      },
    ],
    diagram: {
      kind: "meter",
      title: "One Command → Five Spirit-Filled Participles (Eph 5:18–21)",
      rows: [
        { badge: "Main", ref: "Eph 5:18", script: "πληροῦσθε", dir: "ltr", text: "Keep being filled by the Spirit (pres. pass. impv.)", barWeight: 100 },
        { badge: "1–3", ref: "Eph 5:19", text: "Speaking · Singing · Making melody (`psallontes`)", barWeight: 82 },
        { badge: "4", ref: "Eph 5:20", text: "Always giving thanks (`eucharistountes`) to the Father", barWeight: 82 },
        { badge: "5", ref: "Eph 5:21", text: "Submitting to one another (`hypotassomenoi`) in Christ", barWeight: 82 },
      ],
      takeaway:
        "Paul measures Spirit-filling not by spectacle, but by worshipful community, deep gratitude, and humble service.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each participle trailing off πληροῦσθε in Ephesians 5:18–21 with its fruit in community.",
      pairs: [
        { left: "λαλοῦντες (lalountes)", right: "Speaking psalms & truth to one another" },
        { left: "ψάλλοντες (psallontes)", right: "Plucking heart-strings in melody to the Lord" },
        { left: "εὐχαριστοῦντες (eucharistountes)", right: "Always giving thanks for everything" },
        { left: "ὑποτασσόμενοι (hypotassomenoi)", right: "Deferring to one another in reverence of Christ" },
      ],
      explanation:
        "Every participle flows from one passive command (`πληροῦσθε`): a Spirit-filled church sings, thanks, and serves with mutual humility.",
    },
  },

  // 383
  "sch-w7-eph-6-panoplia": {
    focalVerse: { bookCode: "EPH", chapter: 6, verse: 12 },
    discoveryHook:
      "Chained beside a Praetorian guard, Paul looked at iron plates and saw straight into Isaiah's prophecies of the Divine Warrior. By putting God's own armor onto ordinary believers, he tells the church to stand firm on ground Jesus has already conquered.",
    grammarPoints: [
      {
        tag: "G3823 & G2888 · Twin Spiritual-Warfare Hapaxes (v. 12)",
        detail:
          "`πάλη` (close-quarters wrestling) and `κοσμοκράτορας` (cosmic rulers of darkness) appear nowhere else in the NT, unmasking the true arena of conflict.",
      },
      {
        tag: "Isaianic Armor Echoes (vv. 14–17)",
        detail:
          "Paul borrows LXX Isaiah directly: belt of truth (Isa 11:5), breastplate of righteousness and helmet of salvation (Isa 59:17), and feet fitted for peace (Isa 52:7).",
      },
      {
        tag: "G4343 · proskarterēsis (v. 18) & 3× stēnai",
        detail:
          "The triple command to *stand* (`στῆναι`) defends won territory, sealed by the NT hapax `προσκαρτέρησις` (steadfast perseverance in prayer).",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the athletic NT hapax noun in Ephesians 6:12 that frames spiritual conflict as close-quarters wrestling rather than distant spectating.",
      targetStrongs: "G3823",
      explanation:
        "Great eye! `πάλη` (`palē`, G3823) occurs only here in the NT, describing hand-to-hand grappling—which is why Paul insists believers lock shields and stay alert in prayer.",
    },
  },

  // 384
  "sch-w7-php-1-epitelesei": {
    focalVerse: { bookCode: "PHP", chapter: 1, verse: 6 },
    discoveryHook:
      "From a Roman prison Paul sends Philippi unshakeable joy built on a pair of liturgical verbs. God does not leave half-built towers abandoned—the same Hand that began the good work is pledged to carry it all the way to completion.",
    grammarPoints: [
      {
        tag: "G1728 & G2005 · Paired Sacrificial Verbs",
        detail:
          "`ἐναρξάμενος` (only here and Gal 3:3) and `ἐπιτελέσει` functioned in Greek religion as technical bookends for initiating and fully completing a sacrifice.",
      },
      {
        tag: "G2842 · koinōnia (Partnership Equity, v. 5)",
        detail:
          "More than warm friendliness, `κοινωνία` in business papyri denoted active financial and mission partnership in a shared venture.",
      },
      {
        tag: "G891 · achri hēmeras Christou Iēsou",
        detail:
          "The completion guarantee runs not merely until next setback, but `ἄχρι`—right up to the Day Christ Jesus returns.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek keyword in Philippians 1:3–6 with its historical or theological nuance.",
      pairs: [
        { left: "ἐναρξάμενος (enarxamenos)", right: "Initiated the work (ritual opening verb)" },
        { left: "ἐπιτελέσει (epitelesei)", right: "Carries straight to radiant completion" },
        { left: "κοινωνία (koinōnia)", right: "Active shared equity in the gospel mission" },
        { left: "ἄχρι ἡμέρας (achri hēmeras)", right: "All the way until Christ Jesus' return" },
      ],
      explanation:
        "Paul's confidence rests squarely on God's faithfulness from opening stroke (`enarxamenos`) to final finish (`epitelesei`).",
    },
  },

  // 385
  "sch-w7-php-1-christos": {
    focalVerse: { bookCode: "PHP", chapter: 1, verse: 21 },
    discoveryHook:
      "Paul distills his entire philosophy of life and death into six verbless Greek syllables that disarm every executioner on earth. Living equals Christ, dying equals commercial profit, and casting off anchor simply sails straight home.",
    grammarPoints: [
      {
        tag: "Verbless Nominal Clause (v. 21)",
        detail:
          "`ἐμοὶ γὰρ τὸ ζῆν Χριστὸς καὶ τὸ ἀποθανεῖν κέρδος` drops the linking verb `ἐστίν` completely—fusing subject and predicate with aphoristic lightning.",
      },
      {
        tag: "G2771 · kerdos (Ledger Profit)",
        detail:
          "`κέρδος` (only 3× NT) names net financial gain—meaning death cannot subtract anything from Paul when Christ is the whole equation.",
      },
      {
        tag: "G360 · analysai (v. 23) & Triple Comparative",
        detail:
          "Used for untying a harbor mooring line or pulling tent pegs, `ἀναλῦσαι` pairs with stacked comparison `πολλῷ μᾶλλον κρεῖσσον` ('very much better indeed').",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the commercial Greek noun in Philippians 1:21 meaning 'net profit / gain' that turns death into a win.",
      targetStrongs: "G2771",
      explanation:
        "Yes! `κέρδος` (`kerdos`, G2771) appears only three times in the NT (Php 1:21; 3:7; Tit 1:11)—recasting martyrdom itself as pure ledger profit in Christ.",
    },
  },

  // 386
  "sch-php-2-kenosis": {
    focalVerse: { bookCode: "PHP", chapter: 2, verse: 6 },
    discoveryHook:
      "Barely twenty-five years after Calvary, Christians were already singing a hymn that places Jesus on Yahweh's own throne from Isaiah 45:23. Its sweeping V-curve descends from divine form to cross-shame before soaring to the Name above every name.",
    grammarPoints: [
      {
        tag: "G3444 · morphē vs. G4976 · schēma",
        detail:
          "`μορφή` denotes essential, enduring nature—used both for `μορφὴ θεοῦ` and `μορφὴ δούλου`—while `σχῆμα` (v. 8) marks outward recognizable form.",
      },
      {
        tag: "G725 · harpagmon (NT Hapax, v. 6)",
        detail:
          "Rarely 'snatching something missing,' `ἁρπαγμόν` means exploiting a status already possessed for selfish advantage—which Christ refused to do.",
      },
      {
        tag: "G5251 · hyperypsōsen (NT Hapax, v. 9)",
        detail:
          "The Father answers self-emptying with the hapax `ὑπερύψωσεν` ('super-exalted'), granting `τὸ ὄνομα`—YHWH's own `Kyrios` title (Isa 45:23).",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "The Kenosis Hymn V-Curve (Phil 2:6–11)",
      lines: [
        { tier: "A", indent: 0, ref: "Php 2:6", text: "Existing in the very form (`morphē`) of God" },
        { tier: "B", indent: 1, ref: "Php 2:7a", text: "Emptied Himself (`ekenōsen`) — took form of a servant" },
        { tier: "C", indent: 2, ref: "Php 2:7b", text: "Born in human likeness, recognized as man" },
        { tier: "X", indent: 3, ref: "Php 2:8", text: "Obedient unto death—even death on a CROSS", isPivot: true },
        { tier: "C'", indent: 2, ref: "Php 2:9", text: "God super-exalted Him & gave the Name above all names" },
        { tier: "B'", indent: 1, ref: "Php 2:10", text: "Every knee bows — heaven, earth, under the earth" },
        { tier: "A'", indent: 0, ref: "Php 2:11", text: "Every tongue confesses Jesus Christ is LORD (Isa 45:23)" },
      ],
      takeaway:
        "The lowest step of Roman shame becomes the exact launchpad to Yahweh's universal throne—showing humility is the true shape of God's glory.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each towering Greek word in the Philippians 2 hymn with its precise theological nuance.",
      pairs: [
        { left: "μορφή (morphē)", right: "Essential nature (both divine and servant)" },
        { left: "ἁρπαγμόν (harpagmon)", right: "Exploiting privilege for selfish gain (hapax)" },
        { left: "ἐκένωσεν (ekenōsen)", right: "Emptied Himself by addition, not loss of deity" },
        { left: "ὑπερύψωσεν (hyperypsōsen)", right: "Super-exalted to the highest Name (hapax)" },
      ],
      explanation:
        "Christ never surrendered divine essence; He veiled privilege in a servant's apron and climbed from Golgotha to receive every knee's bow.",
    },
  },

  // 387
  "sch-w7-php-3-skybala": {
    focalVerse: { bookCode: "PHP", chapter: 3, verse: 8 },
    discoveryHook:
      "Paul slides a flawless seven-line religious résumé straight off the assets column and dumps the entire stack into the trash. Using one startlingly blunt street word, he prices knowing Christ Jesus far above every trophy he once treasured.",
    grammarPoints: [
      {
        tag: "G4657 · skybala (NT Hapax, v. 8)",
        detail:
          "`σκύβαλα` carries raw, unvarnished grit—table scraps tossed to dogs, refuse, or dung—dramatizing how radically Damascus re-priced self-righteousness.",
      },
      {
        tag: "Perfect → Present · hēgēmai → hēgoumai",
        detail:
          "Paul flipped the ledger once in the past (v. 7, perfect `ἥγημαι`) and *keeps on* counting all else loss today (v. 8, present `ἡγοῦμαι`).",
      },
      {
        tag: "G4833 & G1815 · Twin Hapaxes (vv. 10–11)",
        detail:
          "Intimate knowing includes `συμμορφιζόμενος` (being conformed to His death) toward `ἐξανάστασιν` (the decisive 'out-resurrection' from the dead).",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Paul's Re-Priced Balance Sheet (Phil 3:7–8)",
      pairs: [
        {
          leftWord: "κέρδη",
          leftTranslit: "kerdē",
          leftRoots: "gains (plural)",
          leftGloss: "7-line pedigree & blameless trophies",
          rightWord: "ζημία",
          rightTranslit: "zēmia",
          rightRoots: "loss (singular)",
          rightGloss: "One combined liability next to Christ",
          relation: "Asset Flip (v. 7)",
          dir: "ltr",
        },
        {
          leftWord: "σκύβαλα",
          leftTranslit: "skybala",
          leftRoots: "rubbish / scraps",
          leftGloss: "Thrown out to gain Christ",
          rightWord: "γνῶσις Χριστοῦ",
          rightTranslit: "gnōsis Christou",
          rightRoots: "knowing Christ",
          rightGloss: "Surpassing personal treasure",
          relation: "Value Gap (v. 8)",
          dir: "ltr",
        },
      ],
      takeaway:
        "Paul does not call his Jewish heritage evil; he discovers that beside the blinding brilliance of Jesus, every boast turns to pocket lint.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the blunt NT hapax street word in Philippians 3:8 meaning 'refuse, table scraps, or dung' compared to knowing Christ.",
      targetStrongs: "G4657",
      explanation:
        "Found it! `σκύβαλα` (`skybala`, G4657) shocks polite ears on purpose—nothing polite captures how decisively Christ eclipses every human résumé.",
    },
  },

  // 388
  "sch-w7-php-4-phrouresei": {
    focalVerse: { bookCode: "PHP", chapter: 4, verse: 7 },
    discoveryHook:
      "Writing to a proud Roman veteran colony, Paul turns anxiety into a military garrison scene. When believers trade anxious distraction for prayer soaked in gratitude, God's peace steps onto sentry duty over both heart and racing thoughts.",
    grammarPoints: [
      {
        tag: "G5432 · phrourēsei (Garrison Verb, v. 7)",
        detail:
          "`φρουρήσει` (future active of `φρουρέω`) describes armed Roman troops guarding a fortress gate—turning God's peace into an active sentinel.",
      },
      {
        tag: "G3309 · merimnate vs. G2169 · eucharistia (v. 6)",
        detail:
          "Stop being *pulled in anxious pieces* (`μεριμνᾶτε`) by pairing every specific ask (`αἴτημα`) with thanksgiving (`εὐχαριστία`) for past rescues.",
      },
      {
        tag: "G2588 · kardia & G3540 · noēmata (v. 7)",
        detail:
          "The sentry shields both the emotional center (`καρδίαι`) and swirling mental schemes (`νοήματα`), outranking (`ὑπερέχουσα`) anxious calculations.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek prayer or garrison term in Philippians 4:6–7 with its exact image.",
      pairs: [
        { left: "μεριμνᾶτε (merimnate)", right: "Anxious distraction that tears attention apart" },
        { left: "προσευχή (proseuchē)", right: "Reverent prayer turned toward God" },
        { left: "αἴτημα (aitēma)", right: "Specific, concrete request laid on the table" },
        { left: "φρουρήσει (phrourēsei)", right: "Stands armed military sentry over heart & mind" },
      ],
      explanation:
        "Paul's peace is never passive detachment; it is an armed garrison patrolling your emotions and thoughts in Christ Jesus.",
    },
  },

  // 389
  "sch-w7-col-1-prototokos": {
    focalVerse: { bookCode: "COL", chapter: 1, verse: 18 },
    discoveryHook:
      "If Paul wanted to say Christ was the first created being, Greek handed him a crisp word: prōtoktistos. Instead he chose prōtotokos—the royal rank title of Psalm 89—and proved Christ stands outside creation by declaring all things were made in, through, and for Him.",
    grammarPoints: [
      {
        tag: "G4416 · prōtotokos ≠ prōtoktistos",
        detail:
          "Because v. 16 affirms *all things* (`τὰ πάντα`) were created in Him, `πρωτότοκος` cannot mean 'first creature.' It echoes David's supreme royal rank in Ps 89:27.",
      },
      {
        tag: "G4921 · synestēken (Perfect Tense, v. 17)",
        detail:
          "In Him all things *stand held together* (`συνέστηκεν`)—Christ actively keeps every atom and orbit coherent from moment to moment.",
      },
      {
        tag: "G4409 · prōteuōn (NT Hapax, v. 18)",
        detail:
          "Used only here in the NT, `πρωτεύων` crowns the stanza so Christ holds *undisputed first place* in both creation and resurrection.",
      },
    ],
    diagram: {
      kind: "chiasm",
      title: "Two Cosmic Spheres of the Son (Col 1:15–18)",
      lines: [
        { tier: "A", indent: 0, ref: "Col 1:15a", text: "Image (`eikōn`) of the invisible God" },
        { tier: "B", indent: 1, ref: "Col 1:15b", text: "Firstborn (`prōtotokos`) over ALL creation" },
        { tier: "X", indent: 2, ref: "Col 1:17", text: "He is before all things; in Him all things hold together", isPivot: true },
        { tier: "B'", indent: 1, ref: "Col 1:18b", text: "Firstborn (`prōtotokos`) from among the dead" },
        { tier: "A'", indent: 0, ref: "Col 1:18c", text: "Holding first place (`prōteuōn`) in everything" },
      ],
      takeaway:
        "Old creation and new creation pivot around the exact same Christ—leaving zero secondary throne for angels or rivals.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax participle at the climax of Colossians 1:18 meaning 'to hold supreme first place / preeminence' in everything.",
      targetStrongs: "G4409",
      explanation:
        "Spot on! `πρωτεύων` (`prōteuōn`, G4409) appears only once in the entire NT—sealing Christ's unrivaled supremacy over both cosmos and church.",
    },
  },

  // 390
  "sch-col-1-prototokos": {
    focalVerse: { bookCode: "COL", chapter: 1, verse: 15 },
    discoveryHook:
      "Colossians 1:15–20 is one of the earliest surviving hymns of the church, guarding Jesus' full deity against every claim that shrinks Him into a lofty angel. Its very first titles anchor Genesis 1's image and Psalm 89's firstborn crown directly on the Son.",
    grammarPoints: [
      {
        tag: "G1504 · eikōn (Exact Image, v. 15)",
        detail:
          "More than a faded mirror copy, `εἰκών` echoes Gen 1:27 and Wisdom literature: the Son is the exact visible manifestation of the invisible God.",
      },
      {
        tag: "Triple Prepositional Arc · en / di' / eis (v. 16)",
        detail:
          "All things—including visible (`ὁρατά`, hapax) and invisible powers—were created *in* Him (sphere), *through* Him (agent), and *for* Him (goal).",
      },
      {
        tag: "G1517 · eirēnopoiēsas (NT Hapax, v. 20)",
        detail:
          "The hymn resolves cosmic warfare with a hapax participle: *having made peace* through the blood of His cross.",
      },
    ],
    witnessCard: {
      verseRef: "Col 1:15 (echoing Ps 89:28 MT / 88:28 LXX)",
      cruxTitle: "Why 'Firstborn' Means Royal Supremacy, Not First Created",
      columns: [
        {
          witness: "MT · Ps 89:28 (Eng 89:27)",
          reading: "אַף־אָנִי בְּכוֹר אֶתְּנֵהוּ עֶלְיוֹן לְמַלְכֵי־אָרֶץ",
          dir: "rtl",
          translation: "I will appoint him firstborn, the highest of the kings of the earth.",
          note: "David was the *youngest* of eight sons, proving `bǝḵôr` conveys supreme royal status and inheritance.",
        },
        {
          witness: "LXX · Ps 88:28",
          reading: "κἀγὼ πρωτότοκον θήσομαι αὐτόν, ὑψηλὸν παρὰ τοῖς βασιλεῦσιν",
          dir: "ltr",
          translation: "And I will set him as firstborn, lofty above the kings.",
          note: "Translates Hebrew `בְּכוֹר` directly with Greek `πρωτότοκος`.",
        },
        {
          witness: "Paul · Col 1:15",
          reading: "πρωτότοκος πάσης κτίσεως",
          dir: "ltr",
          translation: "firstborn over all creation",
          note: "Genitive of subordination ('over all creation'), confirmed immediately by v. 16 naming Him Creator of *all things*.",
        },
      ],
      verdict:
        "Reading `πρωτότοκος` through Psalm 89:27 dissolves every Arian misreading: Christ is the royal Heir and Creator standing supreme over creation.",
    },
    diagram: {
      kind: "meter",
      title: "Two Balanced Stanzas of the Colossians 1 Hymn",
      rows: [
        { badge: "Stanza 1", ref: "Col 1:15-17", text: "FIRST CREATION — Image · Firstborn · All things IN / THROUGH / FOR Him", barWeight: 90 },
        { badge: "Hinge", ref: "Col 1:18a", text: "HEAD OF THE BODY — bridging cosmos and church", barWeight: 65 },
        { badge: "Stanza 2", ref: "Col 1:18b-20", text: "NEW CREATION — Firstborn from dead · Fullness · Peace by cross-blood", barWeight: 100 },
      ],
      takeaway:
        "The exact same prepositions bind creation and redemption together: the One who built the universe is the One who reconciles it.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each key Greek word in the Colossians 1:15–20 hymn with its precise sense.",
      pairs: [
        { left: "εἰκών (eikōn)", right: "Exact visible manifestation of invisible God" },
        { left: "πρωτότοκος (prōtotokos)", right: "Supreme royal heir (Ps 89:27)" },
        { left: "συνέστηκεν (synestēken)", right: "Continuously holds all things together" },
        { left: "εἰρηνοποιήσας (eirēnopoiēsas)", right: "Made peace via cross-blood (hapax)" },
      ],
      explanation:
        "Every single title protects Jesus' full creator-identity and celebrates His reconciling victory at the cross.",
    },
  },

  // 391
  "sch-w7-col-1-apokatallasso": {
    focalVerse: { bookCode: "COL", chapter: 1, verse: 20 },
    discoveryHook:
      "Rival teachers in Colossae claimed believers needed extra angels and strict rituals to climb up to divine 'fullness.' Paul sweeps that ladder aside in two verses: all God's fullness gladly settled in Jesus, who reconciled every realm through the blood of His cross.",
    grammarPoints: [
      {
        tag: "G604 · apokatallaxai (Double Compound)",
        detail:
          "`ἀποκαταλλάσσω` occurs only three times in the NT (Eph 2:16; Col 1:20, 22), intensifying `ἀλλάσσω` to describe total, root-to-tip reconciliation.",
      },
      {
        tag: "G4138 · plērōma + G2730 · katoikēsai (v. 19)",
        detail:
          "`κατοικῆσαι` means permanent dwelling—leaving zero missing sliver of divine fullness outside Jesus Christ.",
      },
      {
        tag: "G1517 · eirēnopoiēsas (Scope vs. Response)",
        detail:
          "Peace spans earth and heaven (`ἐπίγεια`/`οὐράνια`), while v. 23 keeps personal reception tethered to continuing steadfast in faith.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek keyword in Colossians 1:19–20 with its cosmic-reconciliation force.",
      pairs: [
        { left: "πλήρωμα (plērōma)", right: "All divine fullness without a single gap" },
        { left: "κατοικῆσαι (katoikēsai)", right: "Permanently settle down and dwell in Christ" },
        { left: "ἀποκαταλλάξαι (apokatallaxai)", right: "Double-compound: reconcile completely" },
        { left: "εἰρηνοποιήσας (eirēnopoiēsas)", right: "Forged peace via cross-blood (hapax)" },
      ],
      explanation:
        "No secondary angels or secret ascetic ladders remain: all divine fullness dwells in Christ, who sealed cosmic peace in the blood of His cross.",
    },
  },

  // 392
  "sch-w6-col-2-cheirographon": {
    focalVerse: { bookCode: "COL", chapter: 2, verse: 14 },
    discoveryHook:
      "Paul flips Roman crucifixion completely upside down, turning an instrument of shame into history's most shocking victory parade. First our signed debt-note gets wiped blank and nailed to the cross; then the cosmic powers are stripped and marched behind the victor's chariot.",
    grammarPoints: [
      {
        tag: "G5498 · cheirographon (NT Hapax, v. 14)",
        detail:
          "Literally 'handwriting,' `χειρόγραφον` was the standard Greek papyrus term for a debtor's personally signed IOU bond.",
      },
      {
        tag: "G1813 · exaleipsas & G4338 · prosēlōsas (v. 14)",
        detail:
          "First ink is *wiped completely clean* (`ἐξαλείψας`), then the bond is permanently *nailed* (`προσηλώσας`, NT hapax) straight onto the cross.",
      },
      {
        tag: "G2358 · thriambeusas (v. 15)",
        detail:
          "`θριαμβεύω` borrows the Roman *triumphus* parade, showcasing defeated cosmic rulers stripped (`ἀπεκδυσάμενος`) in open view.",
      },
    ],
    cognates: [
      { language: "Latin", term: "chirographum", meaning: "signed personal IOU debt certificate" },
      { language: "Latin", term: "triumphus", meaning: "public victory parade displaying disarmed captives" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax noun in Colossians 2:14 naming the signed debt certificate ('handwriting') that stood against us.",
      targetStrongs: "G5498",
      explanation:
        "Right on target! `χειρόγραφον` (`cheirographon`, G5498) occurs once in the NT—naming the exact IOU wiped clean and nailed to Jesus' cross.",
    },
  },

  // 393
  "sch-w7-col-2-somatikos": {
    focalVerse: { bookCode: "COL", chapter: 2, verse: 9 },
    discoveryHook:
      "Colossians 2:9–10 packs two blistering hapax legomena into one short sentence, then hooks them straight into our identity. Every atom of deity dwells continuously in Christ's risen human body—and because He is full, believers already stand filled inside Him.",
    grammarPoints: [
      {
        tag: "G2320 · theotēs vs. G2305 · theiotēs",
        detail:
          "Rom 1:20 uses `θειότης` (divine attributes reflected in nature). Here the NT hapax `θεότητος` designates the very *essence of God Himself*.",
      },
      {
        tag: "G4985 · sōmatikōs (NT Hapax) + Present katoikei",
        detail:
          "Present tense `κατοικεῖ` plus `σωματικῶς` ('bodily') affirms that the risen, ascended Christ *still* possesses a real human body today.",
      },
      {
        tag: "Root Hook · plērōma → peplērōmenoi (vv. 9–10)",
        detail:
          "Because Christ holds all `πλήρωμα` (fullness), believers stand `πεπληρωμένοι` (perfect passive: permanently filled/complete) in Him.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Fullness Root-Link (Col 2:9–10)",
      pairs: [
        {
          leftWord: "πλήρωμα",
          leftTranslit: "plērōma",
          leftRoots: "π-λ-ρ (fullness)",
          leftGloss: "All Deity dwelling bodily in Christ (v. 9)",
          rightWord: "πεπληρωμένοι",
          rightTranslit: "peplērōmenoi",
          rightRoots: "π-λ-ρ (filled)",
          rightGloss: "Believers standing complete in Him (v. 10)",
          relation: "Same Root (vv. 9–10)",
          dir: "ltr",
        },
      ],
      takeaway:
        "You never need to chase secret spiritual upgrades outside Christ: His permanent fullness overflows directly into your permanent completeness.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek keyword in Colossians 2:9–12 with its exact Christological force.",
      pairs: [
        { left: "θεότητος (theotētos)", right: "Very essence of Deity itself (hapax)" },
        { left: "σωματικῶς (sōmatikōs)", right: "In real bodily form even now (hapax)" },
        { left: "πεπληρωμένοι (peplērōmenoi)", right: "Perfect passive: permanently made complete" },
        { left: "ἀχειροποίητος (acheiropoiētos)", right: "Circumcision done without human hands" },
      ],
      explanation:
        "Full divine essence in real risen humanity produces complete, Spirit-sealed identity for everyone buried and raised with Him.",
    },
  },

  // 394
  "sch-w7-col-3-brabeuo": {
    focalVerse: { bookCode: "COL", chapter: 3, verse: 15 },
    discoveryHook:
      "Paul steps out of the temple and straight into a Greek stadium for Colossians 3:15. Telling the church to let Christ's peace 'rule,' he selects a hapax athletic verb picturing the head umpire blowing the whistle to settle every inner and communal dispute.",
    grammarPoints: [
      {
        tag: "G1018 · brabeuetō (NT Hapax, v. 15)",
        detail:
          "From `βραβεύς` (stadium referee/arbiter), `βραβευέτω` commands Christ's peace to act as final umpire inside our hearts whenever conflict flares.",
      },
      {
        tag: "G2170 · eucharistoi (NT Hapax, v. 15)",
        detail:
          "The adjective `εὐχάριστοι` ('thankful') occurs only here in the NT, pairing immediately with `σύνδεσμος` (love as the outer belt binding virtues together, v. 14).",
      },
      {
        tag: "G1774 + G4146 · enoikeitō plousiōs (v. 16)",
        detail:
          "Christ's word moves in *richly* (`πλουσίως`), overflowing into wise teaching, admonishing, and singing across the congregation.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax athletic verb in Colossians 3:15 meaning 'let act as umpire / referee' in your hearts.",
      targetStrongs: "G1018",
      explanation:
        "Nailed it! `βραβευέτω` (`brabeuetō`, G1018) occurs only here in the entire NT—making Christ's peace the decisive referee over anxious thoughts and church rivalries.",
    },
  },

  // 395
  "sch-w7-phm-1-elloga": {
    focalVerse: { bookCode: "PHM", chapter: 1, verse: 11 },
    discoveryHook:
      "In twenty-five tactful verses Paul quietly dismantles Roman slavery from the inside out—calling a runaway slave 'my own heart' and 'beloved brother.' He weaves a triple pun on Onesimus's name and mirrors Christ's cross in writing: 'charge his debt to my account.'",
    grammarPoints: [
      {
        tag: "Triple Name Pun · Onēsimos (vv. 11, 20)",
        detail:
          "`Ὀνήσιμος` means 'useful/beneficial.' Paul contrasts `ἄχρηστον` (hapax: useless) with `εὔχρηστον` (doubly useful) and closes with `ὀναίμην` (hapax: 'let me benefit').",
      },
      {
        tag: "G1677 · elloga (Commercial Billing, v. 18)",
        detail:
          "Found only here and Rom 5:13, `ἐλλόγα` means 'bill this straight to my ledger'—followed by Paul's handwritten signature (v. 19).",
      },
      {
        tag: "G1595 · hekousion (NT Hapax, v. 14)",
        detail:
          "Refusing coercion (`ἀνάγκη`), Paul appeals strictly for `ἑκούσιον` (free-will generosity) because love loses its fragrance when forced.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "The Triple Onesimus Pun (Philemon 11 & 20)",
      pairs: [
        {
          leftWord: "ἄχρηστος",
          leftTranslit: "achrēstos",
          leftRoots: "α- (un-) + χρῆστος",
          leftGloss: "Formerly useless (hapax, v. 11)",
          rightWord: "εὔχρηστος",
          rightTranslit: "euchrēstos",
          rightRoots: "εὐ- (well-) + χρῆστος",
          rightGloss: "Now doubly useful (v. 11; echoes Christos)",
          relation: "Reversal (v. 11)",
          dir: "ltr",
        },
        {
          leftWord: "Ὀνήσιμος",
          leftTranslit: "Onēsimos",
          leftRoots: "ὀν- (profit / benefit)",
          leftGloss: "Name: 'Useful'",
          rightWord: "ὀναίμην",
          rightTranslit: "onaimēn",
          rightRoots: "ὀν- (optative verb)",
          rightGloss: "May I have benefit from you! (hapax, v. 20)",
          relation: "Echo Pun (v. 20)",
          dir: "ltr",
        },
      ],
      takeaway:
        "The gospel transforms a condemned runaway from a liability into a beloved brother—and bills the debt straight to the mediator's account.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek term in Philemon with its clever pun or substitution image.",
      pairs: [
        { left: "ἄχρηστον (achrēston)", right: "Formerly useless runaway (hapax)" },
        { left: "εὔχρηστον (euchrēston)", right: "Now doubly useful (echoing Christos)" },
        { left: "ἐλλόγα (elloga)", right: "Charge that debt straight to my ledger" },
        { left: "ἑκούσιον (hekousion)", right: "Willingly chosen, never forced (hapax)" },
      ],
      explanation:
        "Philemon puts Romans' imputation theology on living parchment: welcome the former debtor as you would welcome Paul—a tiny icon of Christ welcoming us.",
    },
  },

  // 396
  "sch-w7-1ti-3-hymn": {
    focalVerse: { bookCode: "1TI", chapter: 3, verse: 16 },
    discoveryHook:
      "First Timothy 3:16 preserves a jewel of early Christian worship: six crisp lines all ending in the exact same -thē rhyme. Every line alternates between earth and heaven, celebrating a Mystery who is not an abstract riddle but the living Person of Christ.",
    grammarPoints: [
      {
        tag: "G3672 · homologoumenōs (NT Hapax, v. 16)",
        detail:
          "`ὁμολογουμένως` ('confessedly / by common confession') occurs only here, introducing a well-known congregational hymn.",
      },
      {
        tag: "Six Rhyming Aorist Passives (-thē)",
        detail:
          "`ἐφανερώθη · ἐδικαιώθη · ὤφθη · ἐκηρύχθη · ἐπιστεύθη · ἀνελήμφθη` create memorable oral rhythm grouped in three contrasting couplets.",
      },
      {
        tag: "G1344 · edikaiōthē (Vindicated)",
        detail:
          "Paired with `ἐν πνεύματι`, Easter publicly *vindicated* Jesus against every false charge—answering His appearing in flesh.",
      },
    ],
    witnessCard: {
      verseRef: "1 Tim 3:16",
      cruxTitle: "One Tiny Crossbar: ΟC ('Who') vs. ΘC ('God')",
      columns: [
        {
          witness: "ℵ*, A*vid, C*, F, G, 33, 1739",
          reading: "ΟϹ ΕΦΑΝΕΡΩΘΗ ΕΝ ϹΑΡΚΙ",
          dir: "ltr",
          translation: "He who appeared in the flesh",
          note: "Masculine relative `ὅς` jumps directly off neuter `μυστήριον`—a striking constructio ad sensum proving Christ *is* the Mystery.",
        },
        {
          witness: "ℵ², A², C², D², Ψ, Byz (TR / KJV)",
          reading: "ΘϹ ΕΦΑΝΕΡΩΘΗ ΕΝ ϹΑΡΚΙ",
          dir: "ltr",
          translation: "God was manifested in the flesh",
          note: "Nomina sacra `ΘϹ` adds only a horizontal crossbar inside `Ο` and a bar overhead—likely an accidental misread or clarifying gloss.",
        },
      ],
      verdict:
        "Modern critical editions prefer `ὅς` (the harder reading explaining how `θεός` arose). Remarkably, doctrine remains fully intact either way: *who* appeared in flesh unambiguously presupposes Christ's pre-existence.",
    },
    diagram: {
      kind: "chiasm",
      title: "Three Earth ↔ Heaven Couplets (1 Tim 3:16)",
      lines: [
        { tier: "1A · Earth", indent: 0, ref: "1Ti 3:16a", text: "Appeared (`ephanerōthē`) in flesh" },
        { tier: "1B · Heaven", indent: 1, ref: "1Ti 3:16b", text: "Vindicated (`edikaiōthē`) by the Spirit" },
        { tier: "2A · Heaven", indent: 1, ref: "1Ti 3:16c", text: "Seen (`ōphthē`) by angels" },
        { tier: "2B · Earth", indent: 0, ref: "1Ti 3:16d", text: "Proclaimed (`ekērychthē`) among the nations" },
        { tier: "3A · Earth", indent: 0, ref: "1Ti 3:16e", text: "Believed on (`episteuthē`) throughout the world" },
        { tier: "3B · Heaven", indent: 1, ref: "1Ti 3:16f", text: "Taken up (`anelēmphthē`) in glory" },
      ],
      takeaway:
        "Notice the crisp A–B / B–A / A–B crisscross pattern—interweaving earthly humility and heavenly triumph across the entire story of redemption.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax adverb opening 1 Timothy 3:16 that introduces the six-line hymn as 'by common confession.'",
      targetStrongs: "G3672",
      explanation:
        "Yes! `ὁμολογουμένως` (`homologoumenōs`, G3672) appears only once in the NT, flagging an established early creed sung across the churches.",
    },
  },

  // 397
  "sch-tit-2-sharp": {
    focalVerse: { bookCode: "TIT", chapter: 2, verse: 13 },
    discoveryHook:
      "One missing definite article in Titus 2:13 unlocks the most famous Greek grammar rule in New Testament studies. Following Granville Sharp's rule, 'our great God and Savior' does not name two separate beings—it identifies Jesus Christ as both.",
    grammarPoints: [
      {
        tag: "Granville Sharp Rule (TSKS)",
        detail:
          "Article + singular personal noun + `καί` + singular personal noun (no second article, neither proper/plural) binds both titles to one Person: `τοῦ μεγάλου θεοῦ καὶ σωτῆρος` = Jesus Christ.",
      },
      {
        tag: "G2015 · epiphaneia (Imperial Word)",
        detail:
          "Used in Hellenistic cities for a king's royal arrival, `ἐπιφάνεια` matches `ἐπεφάνη` (v. 11)—pairing Christ's first coming in grace with His glorious return.",
      },
      {
        tag: "G4041 · periousion (NT Hapax, v. 14)",
        detail:
          "Borrowed from LXX Exod 19:5 (`segullâ`), the hapax `περιούσιον` calls redeemed believers Christ's own treasured possession.",
      },
    ],
    witnessCard: {
      verseRef: "Titus 2:13 (cf. 2 Pet 1:1)",
      cruxTitle: "One Article Locks 'God' and 'Savior' Onto Jesus",
      columns: [
        {
          witness: "Titus 2:13 (P32, ℵ, A, C, D)",
          reading: "τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ",
          dir: "ltr",
          translation: "of our great God and Savior, Jesus Christ",
          note: "Exact TSKS syntax: one governing article `τοῦ` spans both `θεοῦ` and `σωτῆρος`, pointing both titles to Jesus.",
        },
        {
          witness: "2 Peter 1:1 (Parallel Witness)",
          reading: "τοῦ θεοῦ ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ",
          dir: "ltr",
          translation: "of our God and Savior, Jesus Christ",
          note: "Identical grammatical construction from Peter—confirming shared apostolic high Christology across authors.",
        },
      ],
      verdict:
        "Across hundreds of tested NT occurrences, singular personal non-proper nouns joined by `καί` under one article always share a single referent—making Titus 2:13 a rock-solid witness to Jesus' deity.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each Greek element in Titus 2:11–14 with its grammatical or biblical link.",
      pairs: [
        { left: "τοῦ ... θεοῦ καὶ σωτῆρος", right: "Single article binds both titles to Jesus" },
        { left: "ἐπιφάνεια (epiphaneia)", right: "Royal arrival echoing 'grace appeared' (v. 11)" },
        { left: "λαὸν περιούσιον (periousion)", right: "NT hapax echoing Exod 19:5 treasured people" },
        { left: "λυτροῦσθαι (lytrousthai)", right: "Redeem by ransom price from lawlessness" },
      ],
      explanation:
        "Granville Sharp's rule does not stand alone—the entire paragraph applies OT royal/covenant imagery straight to Jesus Christ.",
    },
  },

  // 398
  "sch-w7-tit-3-palingenesia": {
    focalVerse: { bookCode: "TIT", chapter: 3, verse: 5 },
    discoveryHook:
      "Paul borrows a rare word for cosmic reboot and drops it straight inside a believer's heart. Appearing only twice in the whole New Testament, palingenesia links the future rebirth of the universe with the Spirit's washing renewal inside us right now.",
    grammarPoints: [
      {
        tag: "G3824 · palingenesia (Only 2× NT)",
        detail:
          "`παλιγγενεσία` ('re-genesis / new birth') describes the cosmic new creation in Matt 19:28 and personal spiritual rebirth here in Titus 3:5.",
      },
      {
        tag: "G5363 · philanthrōpia (v. 4)",
        detail:
          "Used for emperors dispensing civic relief, `φιλανθρωπία` appears only twice in the NT—here naming God's fierce love for undeserving humanity.",
      },
      {
        tag: "G1632 + G4146 · poured out richly (v. 6)",
        detail:
          "`ἐξέχεεν ... πλουσίως` recalls Joel 2:28 and Ezek 36:25—never a cautious trickle, always an abundant outpouring of the Spirit.",
      },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the rare Greek compound noun in Titus 3:5—literally 're-genesis'—used elsewhere only for the renewal of the cosmos in Matthew 19:28.",
      targetStrongs: "G3824",
      explanation:
        "Yes! `παλινγενεσίᾳ` (`palingenesia`, G3824) ties your personal new birth directly to God's coming rebirth of the entire cosmos.",
    },
  },

  // 399
  "sch-2tim-3-theopneustos": {
    focalVerse: { bookCode: "2TI", chapter: 3, verse: 16 },
    discoveryHook:
      "In his final surviving letter before execution, Paul coins a single hapax word to anchor Scripture's divine origin. Rather than romantic poetic inspiration, theopneustos literally means 'God-breathed'—pointing outward from the mouth of God Himself.",
    grammarPoints: [
      {
        tag: "G2315 · theopneustos (NT Hapax, v. 16)",
        detail:
          "Fusing `θεός` (God) and `πνέω` (breathe out), `θεόπνευστος` occurs nowhere else in the Greek Bible—stressing divine *out-breathing*, not human genius.",
      },
      {
        tag: "G1882 · epanorthōsis (NT Hapax, v. 16)",
        detail:
          "Paired with `ἐλεγμός` (conviction), `ἐπανόρθωσιν` means setting something upright again after a fall—restorative correction, not cruel shaming.",
      },
      {
        tag: "G739 & G1822 · artios & exērtismenos (v. 17)",
        detail:
          "The hapax `ἄρτιος` ('complete / well-fitted') and `ἐξηρτισμένος` ('fully outfitted,' like a provisioned ship) show Scripture prepares believers for every good work.",
      },
    ],
    witnessCard: {
      verseRef: "2 Tim 3:16",
      cruxTitle: "Where Does the Implied Verb 'Is' Belong?",
      columns: [
        {
          witness: "Greek Text (ℵ, A, C, D)",
          reading: "πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος",
          dir: "ltr",
          translation: "(no explicit 'is' — two adjectives joined by καί)",
          note: "Greek verbless clauses allow `καί` either as coordinate ('is God-breathed AND useful') or ascensive ('every God-breathed Scripture is also useful').",
        },
        {
          witness: "Predicative (BSB, ESV, NIV, NASB)",
          reading: "All Scripture is God-breathed and is useful...",
          dir: "ltr",
          translation: "Affirms both origin and usefulness as co-equal predicates.",
          note: "Best reflects `πᾶσα γραφή` referencing the sacred canon just named in v. 15 (`ἱερὰ γράμματα`).",
        },
      ],
      verdict:
        "Even the alternative attributive rendering ('every God-breathed Scripture is also useful') still presupposes the divine out-breathing of Scripture—making both options affirm full authority.",
    },
    detective: {
      kind: "match-pairs",
      prompt: "Match each rare Greek term in 2 Timothy 3:16–17 with its exact image.",
      pairs: [
        { left: "θεόπνευστος (theopneustos)", right: "Breathed out by God (hapax)" },
        { left: "ἐπανόρθωσιν (epanorthōsin)", right: "Setting upright again / restoration (hapax)" },
        { left: "ἄρτιος (artios)", right: "Complete and well-fitted (hapax)" },
        { left: "ἐξηρτισμένος (exērtismenos)", right: "Fully outfitted like a provisioned ship" },
      ],
      explanation:
        "Notice how Paul links divine origin (`theopneustos`) straight to practical restoration and equipping (`artios` / `exērtismenos`) for every good work.",
    },
  },

  // 400
  "sch-heb-1-exegesis": {
    focalVerse: { bookCode: "HEB", chapter: 1, verse: 3 },
    discoveryHook:
      "Hebrews opens with a single towering Greek sentence that stacks seven declarations about the Son without catching its breath. Two NT hapaxes capture Christ's relationship to the Father like light radiating from the sun and a metal die stamping its exact imprint on wax.",
    grammarPoints: [
      {
        tag: "G541 · apaugasma (NT Hapax, v. 3)",
        detail:
          "`ἀπαύγασμα` (only here in the NT) names the beaming radiance streaming directly from God's glory—distinct from the source, yet never separable from it.",
      },
      {
        tag: "G5481 · charaktēr + G5287 · hypostasis (v. 3)",
        detail:
          "The hapax `χαρακτήρ` describes an engraved metal stamp leaving an exact coin impression of God's essential being (`ὑπόστασις`).",
      },
      {
        tag: "G5342 · pherōn (Dynamic Sustaining, v. 3)",
        detail:
          "More active than merely holding up static weight, `φέρων` carries the universe purposefully forward toward its appointed goal—before the Son sits down (`ἐκάθισεν`), work finished.",
      },
    ],
    witnessCard: {
      verseRef: "Heb 1:3",
      cruxTitle: "The Famous 'Fool and Knave' Marginalia in Codex Vaticanus",
      columns: [
        {
          witness: "P46, ℵ, A, B², D, Byz",
          reading: "φέρων τε τὰ πάντα τῷ ῥήματι",
          dir: "ltr",
          translation: "upholding / carrying all things by His word",
          note: "Overwhelming early manuscript support (including P46 c. AD 200) favors `φέρων`—Christ dynamically sustains and steers the cosmos.",
        },
        {
          witness: "Codex Vaticanus (B*, B³)",
          reading: "φανερῶν τε τὰ πάντα",
          dir: "ltr",
          translation: "manifesting / revealing all things",
          note: "Original scribe wrote `φανερῶν` by slip. After B² fixed it to `φέρων`, B³ restored `φανερῶν` with an angry margin note: 'Fool and knave, leave the old reading alone!'",
        },
      ],
      verdict:
        "Despite that vivid medieval rebuke in Vaticanus's margin, textual critics side with `φέρων` ('upholding') backed by P46, Sinaiticus, Alexandrinus, and the wider tradition.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax noun in Hebrews 1:3—originally describing an engraved coin-die—that gives English its word 'character.'",
      targetStrongs: "G5481",
      explanation:
        "Bullseye! `χαρακτήρ` (`charaktēr`, G5481) occurs nowhere else in the NT, picturing Christ as the exact stamp-impression of God's own `hypostasis`.",
    },
  },

  // 401
  "sch-w7-heb-2-hilaskesthai": {
    focalVerse: { bookCode: "HEB", chapter: 2, verse: 14 },
    discoveryHook:
      "Why did the eternal Son take on real flesh and blood? Hebrews stacks surgical rescue verbs to answer: He entered our humanity to pull the firing pin out of the devil's death-weapon, make atonement like the Mercy Seat, and sprint straight to our cry when temptation hits.",
    grammarPoints: [
      {
        tag: "G2673 · katargēō (Disarm / Render Idle, v. 14)",
        detail:
          "`καταργήσῃ` does not merely nick Satan's sword; it strips away its power and renders death's reign legally unemployed.",
      },
      {
        tag: "G2433 · hilaskesthai (Atonement, v. 17)",
        detail:
          "Sharing the root of `ἱλαστήριον` (Mercy Seat, Rom 3:25), `ἱλάσκεσθαι` removes sin and turns away righteous wrath through priestly mediation.",
      },
      {
        tag: "G997 · boēthēsai (Run to a Cry, v. 18)",
        detail:
          "Compounding `βοή` (cry for help) and `θέω` (run), our merciful (`ἐλεήμων`) and faithful (`πιστός`) High Priest *sprints* straight toward the tempted.",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each surgical Greek rescue verb in Hebrews 2:14–18 with its concrete picture.",
      pairs: [
        { left: "καταργέω (katargeō)", right: "Strip power / pull the firing pin on death" },
        { left: "ἀπαλλάσσω (apallassō)", right: "Release lifelong slaves from fear of death" },
        { left: "ἱλάσκομαι (hilaskomai)", right: "Priestly atonement removing sin's barrier" },
        { left: "βοηθέω (boētheō)", right: "Hear a cry and sprint straight to help" },
      ],
      explanation:
        "Incarnation gives us not a distant theorizer, but a Brother who felt real flesh and blood, disarmed death, and sprints to our rescue.",
    },
  },

  // 402
  "sch-w7-heb-4-sabbatismos": {
    focalVerse: { bookCode: "HEB", chapter: 4, verse: 12 },
    discoveryHook:
      "Hebrews 4 coins the first surviving occurrence of sabbatismos in Greek literature to turn ordinary rest into joyful Sabbath-festival worship. Then the author unveils the living Word as a double-edged scalpel—reversing the critic's chair so Scripture reads us before grace catches us.",
    grammarPoints: [
      {
        tag: "G4520 · sabbatismos (Coined NT Hapax, v. 9)",
        detail:
          "Shifting from `κατάπαυσις` (ceasing movement), `σαββατισμός` pictures active, celebratory Sabbath worship echoing God's seventh day.",
      },
      {
        tag: "G5114 & G2924 · Scalpel Hapaxes (v. 12)",
        detail:
          "`τομώτερος` (sharper than a double-edged `μάχαιρα`) and `κριτικός` (source of 'critic'—here *judging us*) expose hidden motives with surgical precision.",
      },
      {
        tag: "G5136 · tetrachēlismena (NT Hapax, v. 13)",
        detail:
          "Either a wrestler pinning back a neck or a priest exposing a sacrifice cleanly, `τετραχηλισμένα` leaves nothing hidden—yet drives us straight to 4:16's throne of grace.",
      },
    ],
    diagram: {
      kind: "wordplay",
      title: "Rest & Reading Reversed in Hebrews 4:9–12",
      pairs: [
        {
          leftWord: "κατάπαυσις",
          leftTranslit: "katapausis",
          leftRoots: "ceasing work",
          leftGloss: "Ordinary rest (vv. 1–8)",
          rightWord: "σαββατισμός",
          rightTranslit: "sabbatismos",
          rightRoots: "Sabbath-keeping",
          rightGloss: "Joyful Day-7 festival rest (hapax, v. 9)",
          relation: "Upgrade (v. 9)",
          dir: "ltr",
        },
        {
          leftWord: "κριτικός",
          leftTranslit: "kritikos",
          leftRoots: "discern / judge",
          leftGloss: "Normally: reader critiques a book",
          rightWord: "καρδίας",
          rightTranslit: "kardias",
          rightRoots: "of the heart",
          rightGloss: "Here: God's Word diagnoses US (v. 12)",
          relation: "Reversal (v. 12)",
          dir: "ltr",
        },
      ],
      takeaway:
        "Scripture's scalpel cuts only to heal—clearing away frantic self-effort so we step straight into God's celebratory rest.",
    },
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the NT hapax adjective in Hebrews 4:12—root of English 'critic'—showing that God's living Word reads and judges the heart's intentions.",
      targetStrongs: "G2924",
      explanation:
        "Spot on! `κριτικός` (`kritikos`, G2924) appears only once in the entire NT—reversing our reading posture so Scripture becomes the discerning surgeon.",
    },
  },

  // 403
  "sch-heb-4-sabbatismos": {
    focalVerse: { bookCode: "HEB", chapter: 4, verse: 9 },
    discoveryHook:
      "Exhausted pilgrims do not earn Sabbath rest by grinding harder; they enter it by clocking out from self-justification. Hebrews 4:9–16 bridges that coined Sabbath-festival word directly to a throne of grace where our High Priest welcomes weary hearts.",
    grammarPoints: [
      {
        tag: "G4520 · sabbatismos (First Known Greek Use)",
        detail:
          "Appearing only here in the NT, `σαββατισμός` models God's own Day-7 joy—ceasing frantic works to celebrate what has already been accomplished (v. 10).",
      },
      {
        tag: "G2362 · thronos tēs charitos (v. 16)",
        detail:
          "What should be a terrifying tribunal becomes a *throne of grace*, because Jesus passed through the heavens carrying real human empathy.",
      },
      {
        tag: "G3954 · parrhēsia (Democratic Boldness, v. 16)",
        detail:
          "`παρρησία` (`πᾶν` + `ῥῆσις`) means freedom to speak everything openly without rehearsed court flattery or terror.",
      },
    ],
    cognates: [
      { language: "Hebrew", term: "šabbātôn (שַׁבָּתוֹן)", meaning: "solemn, celebratory Sabbath observance (Exod 16:23; Lev 23:39)" },
    ],
    detective: {
      kind: "tap-word",
      prompt:
        "Tap the coined NT hapax noun in Hebrews 4:9 meaning a joyful 'Sabbath-celebration rest' that still remains for God's people.",
      targetStrongs: "G4520",
      explanation:
        "Yes! `σαββατισμός` (`sabbatismos`, G4520) stands as one of the signature hapaxes of Hebrews—calling weary pilgrims into God's own Day-7 celebration.",
    },
  },

  // 404
  "sch-w7-heb-4-parrhesia": {
    focalVerse: { bookCode: "HEB", chapter: 4, verse: 15 },
    discoveryHook:
      "Most ancient throne rooms threatened execution if you stepped inside uninvited. Hebrews 4:14–16 flips that terror inside out with an emphatic double-negative litotes—assuring us our High Priest deeply sympathizes and dispenses right-on-time help to anyone walking in speaking honestly.",
    grammarPoints: [
      {
        tag: "Double-Negative Litotes (v. 15)",
        detail:
          "`οὐ γὰρ ἔχομεν ἀρχιερέα μὴ δυνάμενον συμπαθῆσαι` ('not unable to sympathize') uses classic Greek understatement to emphasize the *opposite*: He feels deeply *with* us.",
      },
      {
        tag: "G4834 · sympathēsai (Only 2× NT)",
        detail:
          "Sharing our weakness (`ἀσθένεια`) in every way `χωρὶς ἁμαρτίας` (without sin), Jesus endured full temptation's pressure to its peak—never caving.",
      },
      {
        tag: "G1656 · eleos vs. G5485 · charis & G2121 · eukairos (v. 16)",
        detail:
          "Mercy (`ἔλεος`) forgives past failure; grace (`χάρις`) empowers future battles—arriving `εὔκαιρον` (calibrated to the exact hinge-second of need).",
      },
    ],
    detective: {
      kind: "match-pairs",
      prompt: "Match each golden Greek phrase in Hebrews 4:14–16 with its exact gift or rhetorical force.",
      pairs: [
        { left: "οὐ ... μὴ δυνάμενον συμπαθῆσαι", right: "Litotes: deeply able to feel with us" },
        { left: "παρρησία (parrhēsia)", right: "Free, unscripted honesty before the King" },
        { left: "ἔλεος (eleos)", right: "Mercy covering past failures and weakness" },
        { left: "εὔκαιρον βοήθειαν (eukairon)", right: "Help arriving at the exact right moment" },
      ],
      explanation:
        "Because our sinless High Priest truly felt the heat of temptation, the throne of grace stays permanently open with mercy for yesterday and right-on-time help for tomorrow.",
    },
  },
};
