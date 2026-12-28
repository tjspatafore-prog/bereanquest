/**
 * Pure TypeScript helpers for the Scholar Track Digital Exegesis Lab.
 * Safe for both client components and server/PDF utilities (no Node-only imports).
 */

const HEB_STEM_LABELS: Record<string, string> = {
  Qal: "Qal",
  Nifal: "Niphal",
  Piel: "Piel",
  Pual: "Pual",
  Hifil: "Hiphil",
  Hofal: "Hophal",
  Hitpael: "Hithpael",
  Peal: "Peal",
  Pael: "Pael",
  Haphel: "Haphel",
  Hithpeel: "Hithpeel",
};

const HEB_CONJ_LABELS: Record<string, string> = {
  Perf: "Perf",
  Imperf: "Impf",
  ConsecImperf: "Wayy",
  Ptcpl: "Ptcp",
  Imp: "Impv",
  Inf: "Inf",
};

const GRK_TENSE_LABELS: Record<string, string> = {
  P: "Pres",
  I: "Impf",
  F: "Fut",
  A: "Aor",
  R: "Perf",
  L: "Plup",
};

const GRK_VOICE_LABELS: Record<string, string> = {
  A: "Act",
  M: "Mid",
  P: "Pass",
  "M/P": "M/P",
  D: "Dep",
};

const GRK_MOOD_LABELS: Record<string, string> = {
  I: "Ind",
  S: "Subj",
  O: "Opt",
  M: "Impv",
  N: "Inf",
  P: "Ptcp",
};

/**
 * Produces a crisp 1–2 word grammar/stem tag for Interlinear Ribbon word cards,
 * plus a `isHapax` boolean when a lemma occurs only once (`count === 1`) in BSB.
 */
export function shortGrammarTag(
  morph: string | undefined,
  lang: "he" | "arc" | "el",
  count?: number
): { tag: string; isHapax: boolean } {
  const isHapax = count === 1;
  if (!morph || !morph.trim()) {
    return { tag: isHapax ? "Hapax" : "Word", isHapax };
  }

  const m = morph.trim();

  if (lang === "el") {
    const parts = m.split("-");
    const pos = parts[0];
    if (pos === "V" && parts[1] && parts[1].length >= 2) {
      const t = GRK_TENSE_LABELS[parts[1][0]] ?? "";
      const v = GRK_VOICE_LABELS[parts[1][1]] ?? "";
      const md = parts[1][2] === "P" || parts[1][2] === "N" || parts[1][2] === "M" ? GRK_MOOD_LABELS[parts[1][2]] ?? "" : "";
      const label = [t, v, md].filter(Boolean).join(" ");
      return { tag: label || "Verb", isHapax };
    }
    if (pos === "N") {
      const c = parts[1]?.[0];
      const caseTag = c === "N" ? "Nom" : c === "G" ? "Gen" : c === "D" ? "Dat" : c === "A" ? "Acc" : c === "V" ? "Voc" : "";
      return { tag: caseTag ? `Noun ${caseTag}` : "Noun", isHapax };
    }
    if (pos === "Adj" || pos === "A") return { tag: "Adj", isHapax };
    if (pos === "Adv") return { tag: "Adv", isHapax };
    if (pos === "Prep") return { tag: "Prep", isHapax };
    if (pos === "Conj" || pos === "C") return { tag: "Conj", isHapax };
    if (pos === "Art" || pos === "T") return { tag: "Art", isHapax };
    if (pos === "P" || pos === "R" || pos === "D") return { tag: "Pron", isHapax };
    if (pos === "Prt") return { tag: "Prt", isHapax };
    return { tag: pos, isHapax };
  }

  // Hebrew / Aramaic BSB morphology (take the primary head segment if pipe-joined)
  const segments = m.split("|").map((s) => s.trim());
  const head = segments[segments.length - 1] ?? segments[0];
  const tokens = head.split("-");

  if (tokens.includes("DirObjM")) return { tag: "Obj Marker", isHapax };
  if (tokens[0] === "V") {
    const stem = tokens.find((t) => HEB_STEM_LABELS[t]);
    const conj = tokens.find((t) => HEB_CONJ_LABELS[t]);
    const out = [stem ? HEB_STEM_LABELS[stem] : "", conj ? HEB_CONJ_LABELS[conj] : ""]
      .filter(Boolean)
      .join(" ");
    return { tag: out || "Verb", isHapax };
  }
  if (tokens[0] === "N") {
    const isCst = tokens.some((t) => t.endsWith("c"));
    return { tag: isCst ? "Noun Cst" : "Noun", isHapax };
  }
  if (tokens[0] === "Adj") return { tag: "Adj", isHapax };
  if (tokens[0] === "Adv") return { tag: "Adv", isHapax };
  if (tokens[0] === "Prep") return { tag: "Prep", isHapax };
  if (tokens[0] === "Conj") return { tag: "Conj", isHapax };
  if (tokens[0] === "Pro") return { tag: "Pron", isHapax };
  if (tokens[0] === "Art") return { tag: "Art", isHapax };
  if (tokens[0] === "Prt") return { tag: "Prt", isHapax };
  if (tokens[0] === "Interj") return { tag: "Interj", isHapax };

  return { tag: tokens[0] || "Word", isHapax };
}

/**
 * Deterministic hash-based shuffle so server and client render identical
 * initial column order in Match-the-Stem / Witness Detective challenges.
 */
export function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const hashStr = (s: string): number => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  return [...items]
    .map((item, idx) => ({ item, score: hashStr(`${seed}:${idx}:${String(item)}`) }))
    .sort((a, b) => a.score - b.score)
    .map((x) => x.item);
}
