export interface PhanerosisDailySummary {
  date: string;
  isFreshToday: boolean;
  totalVaultCount: number;
  revelation: {
    id: string;
    title: string;
    subtitle: string;
    epigraph: string;
    summary: string;
    languages: string[];
    depthTier: string;
    phanerosisReflection?: string;
    topicalThemes?: string[];
  };
  embedUrl: string;
  siteUrl: string;
}

const PHANEROSIS_BASE_URL = "https://phanerosis.vercel.app";

export const FALLBACK_PHANEROSIS_DAILY: PhanerosisDailySummary = {
  date: new Date().toISOString().slice(0, 10),
  isFreshToday: false,
  totalVaultCount: 9,
  revelation: {
    id: "bronze-serpent-lifted-banner",
    title: "The Likeness Without the Venom",
    subtitle: "The Bronze Serpent, the Rejected Bread, the Lifted Banner & the Restored Face",
    epigraph:
      "What if the very instrument humanity expected to bear poison was stripped of its venom—and lifted high so dying eyes could look into the Face they once hid from?",
    summary:
      "Explore how Hebrew root plays, Septuagint bridges, and an overlooked complaint about bread knit Eden, the wilderness, Isaiah 52, John 3 & 12, and Revelation 22 into a single unveiling.",
    languages: ["Hebrew", "Greek"],
    depthTier: "Unsearchable",
    topicalThemes: ["Christ", "Prophecy", "Righteousness", "The Tree & The Cross"],
  },
  embedUrl: `${PHANEROSIS_BASE_URL}/?embed=1&view=daily`,
  siteUrl: PHANEROSIS_BASE_URL,
};

export async function fetchPhanerosisDaily(): Promise<PhanerosisDailySummary> {
  try {
    const res = await fetch(`${PHANEROSIS_BASE_URL}/api/daily`, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return FALLBACK_PHANEROSIS_DAILY;
    const data = (await res.json()) as Partial<PhanerosisDailySummary>;
    if (!data?.revelation?.id || !data?.revelation?.title) {
      return FALLBACK_PHANEROSIS_DAILY;
    }
    return {
      date: data.date ?? new Date().toISOString().slice(0, 10),
      isFreshToday: Boolean(data.isFreshToday),
      totalVaultCount: typeof data.totalVaultCount === "number" ? data.totalVaultCount : 9,
      revelation: {
        id: data.revelation.id,
        title: data.revelation.title,
        subtitle: data.revelation.subtitle ?? "",
        epigraph: data.revelation.epigraph ?? "",
        summary: data.revelation.summary ?? "",
        languages: Array.isArray(data.revelation.languages) ? data.revelation.languages : ["Hebrew", "Greek"],
        depthTier: data.revelation.depthTier ?? "Deep",
        phanerosisReflection: data.revelation.phanerosisReflection,
        topicalThemes: data.revelation.topicalThemes,
      },
      embedUrl:
        data.embedUrl ??
        `${PHANEROSIS_BASE_URL}/?embed=1&view=daily&revelation=${encodeURIComponent(data.revelation.id)}`,
      siteUrl: data.siteUrl ?? PHANEROSIS_BASE_URL,
    };
  } catch {
    return FALLBACK_PHANEROSIS_DAILY;
  }
}

export function getPhanerosisEmbedUrl(options?: {
  view?: "daily" | "vault" | "engine" | "saved";
  revelationId?: string;
  theme?: "light" | "dark";
}): string {
  const params = new URLSearchParams({ embed: "1" });
  if (options?.view) params.set("view", options.view);
  if (options?.revelationId) params.set("revelation", options.revelationId);
  if (options?.theme) params.set("theme", options.theme);
  return `${PHANEROSIS_BASE_URL}/?${params.toString()}`;
}
