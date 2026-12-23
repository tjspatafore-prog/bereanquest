import { NextRequest } from "next/server";
import {
  decodeMorphology,
  getLexiconEntry,
  getStrongsConcordance,
  getVerseByRef,
} from "@/lib/bsb";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const entry = getLexiconEntry(code);
  if (!entry) {
    return Response.json({ error: "Strong's entry not found" }, { status: 404 });
  }

  const sp = req.nextUrl.searchParams;
  const testamentParam = (sp.get("testament") ?? "ALL").toUpperCase();
  const testament =
    testamentParam === "OT" || testamentParam === "NT" ? testamentParam : "ALL";
  const bookCode = sp.get("book") ?? undefined;
  const limitRaw = Number(sp.get("limit") ?? "40");
  const limit = Number.isFinite(limitRaw) ? limitRaw : 40;

  const decodedMorph = decodeMorphology(entry.morph, entry.lang);
  const concordance = getStrongsConcordance(entry.code, {
    testament,
    bookCode,
    limit,
  });

  const samples = entry.sampleRefs
    .map((r) => getVerseByRef(r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return Response.json({
    entry,
    decodedMorph,
    stats: {
      total: concordance.total,
      otCount: concordance.otCount,
      ntCount: concordance.ntCount,
      books: concordance.books,
    },
    occurrences: concordance.occurrences,
    samples,
  });
}
