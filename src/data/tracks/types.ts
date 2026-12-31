import type { PillarId, TrackId } from "@/lib/gamification";

export interface TrackMeta {
  id: TrackId;
  name: string;
  tagline: string;
  pacing: string;
  description: string;
  idealFor: string;
  color: string;
  badge: string;
  xpPerLessonRange: string;
  targetLessonCount: number;
}

export const TRACKS: TrackMeta[] = [
  {
    id: "beginner",
    name: "Beginner",
    tagline: "Chronological Stories & God's Character (Genesis → Revelation)",
    pacing: "Surface Level · Bite-Sized (~10–20 Verses)",
    description:
      "84 chronological lessons walking from Genesis 1 through Revelation 22—getting to know the great Bible stories and the character and nature of God in an approachable, faith-building way.",
    idealFor: "New readers, returning learners, families, and anyone building a warm faith foundation.",
    color: "#2D6A4F",
    badge: "84 Chronological",
    xpPerLessonRange: "100–130 XP",
    targetLessonCount: 84,
  },
  {
    id: "intermediate",
    name: "Intermediate",
    tagline: "Chronological Covenant, Law & Basic Revelation",
    pacing: "Basic Revelation · Multi-Chapter Context",
    description:
      "Connect the dots chronologically from Creation through the Patriarchs, Passover, Leviticus laws, Judges, Kings, Prophets, Gospels, and Early Church with clear historical and cultural context.",
    idealFor: "Students familiar with core stories who want covenant, geographic, and basic revelation clarity.",
    color: "#2C3E6B",
    badge: "157 Chronological",
    xpPerLessonRange: "145–175 XP",
    targetLessonCount: 157,
  },
  {
    id: "advanced",
    name: "Advanced",
    tagline: "Chronological Prophecy, Typology & Deep Theology",
    pacing: "Deep · Theological Synthesis",
    description:
      "Trace cosmic temple theology, typology, messianic prophecy, apocalyptic symbolism, and New Testament arguments chronologically from Genesis 1:1 through Revelation 22 and cross-canonical synthesis.",
    idealFor: "Committed students ready for deep theological synthesis, cross-testament links, and hermeneutics.",
    color: "#8C4A32",
    badge: "303 Chronological",
    xpPerLessonRange: "185–220 XP",
    targetLessonCount: 303,
  },
  {
    id: "scholar",
    name: "Scholar",
    tagline: "Master Chronological Deep Exegesis (Genesis → Revelation)",
    pacing: "Profound · 6-Part Deep Study (Micro-Zoom & Macro-Context)",
    description:
      "166 landmark chronological studies walking from Genesis 1:1 to Revelation 22:21 with our 6-part deep exegesis blueprint: word-by-word Hebrew, Aramaic & Greek unpacking, inline companion BSB Scriptures, ANE & manuscript witnesses, and Christian faith synthesis.",
    idealFor: "Deep-dive learners, teachers, and theologians hungry for profound original-text revelation.",
    color: "#B68A35",
    badge: "166 Cornerstones",
    xpPerLessonRange: "245–275 XP",
    targetLessonCount: 166,
  },
  {
    id: "word-study",
    name: "Word Study",
    tagline: "Chronological Hebrew, Aramaic & Greek Word Studies",
    pacing: "Focused · Original-Language Root Mastery",
    description:
      "Explore pivotal Hebrew, Aramaic, and Greek words chronologically from Genesis through Revelation—each with an interactive Interlinear Ribbon, Strong's dictionary definitions, literary diagrams, and Textual Detective challenges.",
    idealFor: "Students wanting deep, focused single-word studies that unlock key concepts across Scripture.",
    color: "#6B4E71",
    badge: "282 Word Studies",
    xpPerLessonRange: "225–265 XP",
    targetLessonCount: 282,
  },
];

export interface LessonContextChip {
  label: string;
  kind: "measure" | "geography" | "culture" | "archaeology" | "word";
  detail: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  kind?: "context" | "connection" | "typology" | "hermeneutics";
  connectionRef?: string;
}

export interface LessonPassageRef {
  label: string;
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
}

export interface GodCharacterRecap {
  headline: string;
  attributes: string[];
  summary: string;
}

export interface StoryBeatQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface StoryBeatCallout {
  kind: "insight" | "did-you-know" | "gods-heart";
  label: string;
  text: string;
}

export interface StoryBeat {
  title: string;
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  dialogueMode?: boolean;
  speakerOverrides?: Record<number, string>;
  callout?: StoryBeatCallout;
  quickCheck?: StoryBeatQuickCheck;
}

export interface SpotlightVerseRef {
  bookCode: string;
  chapter: number;
  verse: number;
  label: string;
  whyItMatters: string;
}

export interface InlineWordDef {
  match: string;
  strongs?: string;
  term: string;
  definition: string;
}

export interface BeginnerReadingGuide {
  beforeYouRead: string;
  beats: StoryBeat[];
  spotlightVerse: SpotlightVerseRef;
  inlineWords: InlineWordDef[];
}

export interface PoetryStanza {
  label: string;
  bookCode?: string;
  chapter?: number;
  startVerse: number;
  endVerse: number;
}

export interface PairedPassageMeta {
  leftLabel: string;
  rightLabel: string;
  connectionNote: string;
}

export interface ContextHighlight {
  match: string;
  label: string;
  kind: LessonContextChip["kind"];
  detail: string;
}

export interface IntermediateStudyGuide {
  eraShort: string;
  dateShort: string;
  chronologicalCue: string;
  isPoetry?: boolean;
  stanzas?: PoetryStanza[];
  pairedMeta?: PairedPassageMeta;
  contextHighlights: ContextHighlight[];
  connectionQuestion: QuizQuestion;
}

export interface CanonicalThreadNode {
  ref: string;
  stage: string;
  summary: string;
  isCurrent?: boolean;
}

export interface CanonicalThread {
  arcTitle: string;
  nodes: CanonicalThreadNode[];
}

export interface TheologicalMovement {
  label: string;
  fulfillmentTag?: string;
  tone?: "gold" | "navy" | "emerald" | "terracotta";
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
}

export interface CultureContrastCard {
  cultureLabel: string;
  cultureView: string;
  scriptureLabel: string;
  scriptureSubversion: string;
}

export interface AdvancedStudyGuide {
  canonicalThread: CanonicalThread;
  movements: TheologicalMovement[];
  cultureContrast: CultureContrastCard;
  hermeneuticsQuestion: QuizQuestion;
}

export interface FocalVerseRef {
  bookCode: string;
  chapter: number;
  verse: number;
}

export interface ManuscriptWitnessColumn {
  witness: string;
  reading: string;
  dir?: "rtl" | "ltr";
  translation: string;
  note: string;
}

export interface ManuscriptWitnessCard {
  verseRef: string;
  cruxTitle: string;
  columns: ManuscriptWitnessColumn[];
  verdict: string;
}

export interface ChiasmDiagram {
  kind: "chiasm";
  title: string;
  lines: {
    tier: string;
    indent: number;
    ref: string;
    text: string;
    isPivot?: boolean;
  }[];
  takeaway: string;
}

export interface WordplayDiagram {
  kind: "wordplay";
  title: string;
  pairs: {
    leftWord: string;
    leftTranslit: string;
    leftRoots: string;
    leftGloss: string;
    rightWord: string;
    rightTranslit: string;
    rightRoots: string;
    rightGloss: string;
    relation: string;
    dir?: "rtl" | "ltr";
  }[];
  takeaway: string;
}

export interface MeterDiagram {
  kind: "meter";
  title: string;
  rows: {
    badge: string;
    ref?: string;
    script?: string;
    dir?: "rtl" | "ltr";
    text: string;
    barWeight: number;
  }[];
  takeaway: string;
}

export type ScholarVisualDiagram = ChiasmDiagram | WordplayDiagram | MeterDiagram;

export interface GrammarPoint {
  tag: string;
  detail: string;
}

export interface CognateNote {
  language: string;
  term: string;
  meaning: string;
}

export interface TapWordDetective {
  kind: "tap-word";
  prompt: string;
  targetStrongs: string;
  explanation: string;
}

export interface MatchPairsDetective {
  kind: "match-pairs";
  prompt: string;
  pairs: { left: string; right: string }[];
  explanation: string;
}

export type ScholarDetectiveChallenge = TapWordDetective | MatchPairsDetective;

export interface ScholarWordUnpackingItem {
  heading: string;
  originalScript?: string;
  dir?: "rtl" | "ltr";
  translit?: string;
  strongs?: string;
  lens: "grammar" | "structure" | "canonical-echo";
  body: string;
}

export interface CompanionScriptureRef {
  ref: string;
  bookCode: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  role: string;
  insight: string;
}

export interface ScholarAncientDepth {
  headline: string;
  body: string;
}

export interface ScholarFaithSignificance {
  headline: string;
  gospelConnection: string;
  whyItMatters: string;
  livingApplication: string;
}

export interface ScholarStudyGuide {
  focalVerse: FocalVerseRef;
  scopeKind?: "micro-zoom" | "macro-context";
  scopeSummary?: string;
  discoveryHook: string;
  wordUnpacking?: ScholarWordUnpackingItem[];
  companionScriptures?: CompanionScriptureRef[];
  ancientWorldDepth?: ScholarAncientDepth;
  faithSignificance?: ScholarFaithSignificance;
  grammarPoints: GrammarPoint[];
  cognates?: CognateNote[];
  witnessCard?: ManuscriptWitnessCard;
  diagram?: ScholarVisualDiagram;
  detective: ScholarDetectiveChallenge;
}

export interface ScholarDeepUpgrade {
  title?: string;
  subtitle?: string;
  estimatedMinutes?: number;
  passages?: LessonPassageRef[];
  scopeKind: "micro-zoom" | "macro-context";
  scopeSummary: string;
  discoveryHook: string;
  wordUnpacking: ScholarWordUnpackingItem[];
  companionScriptures: CompanionScriptureRef[];
  ancientWorldDepth: ScholarAncientDepth;
  faithSignificance: ScholarFaithSignificance;
  godCharacterRecap?: GodCharacterRecap;
  quiz?: QuizQuestion[];
  reflectionPrompt?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  track: TrackId;
  unit: string;
  order: number;
  arcName?: string;
  arcPart?: string;
  title: string;
  subtitle: string;
  xpReward: number;
  pillar: PillarId;
  estimatedMinutes: number;
  passages: LessonPassageRef[];
  historicalContext: {
    era: string;
    date: string;
    author: string;
    region: string;
    setting: string;
    archaeologyNote: string;
    culturalInsights: string[];
  };
  contextChips: LessonContextChip[];
  verseCommentary: { ref: string; note: string }[];
  featuredStrongs: string[];
  lookCloserPrompt?: string;
  beginnerGuide?: BeginnerReadingGuide;
  intermediateGuide?: IntermediateStudyGuide;
  advancedGuide?: AdvancedStudyGuide;
  scholarGuide?: ScholarStudyGuide;
  godCharacterRecap: GodCharacterRecap;
  quiz: QuizQuestion[];
  reflectionPrompt: string;
  liveItOut?: string;
  unlocksFieldGuideIds: string[];
  archived?: boolean;
  archiveReason?: string;
}
