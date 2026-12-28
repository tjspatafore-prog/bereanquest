import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import {
  decodeMorphology,
  getLexiconEntry,
  getStrongsConcordance,
  getStrongsDefinition,
  getVerseByRef,
} from "@/lib/bsb";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const startedAt = performance.now();
  const { code } = await context.params;
  const entry = getLexiconEntry(code);
  if (!entry) {
    metric("bereanquest.lexicon.lookup_ms", Math.round(performance.now() - startedAt), {
      outcome: "not_found",
    });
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
  const definition = getStrongsDefinition(entry.code);
  const concordance = getStrongsConcordance(entry.code, {
    testament,
    bookCode,
    limit,
  });

  const samples = entry.sampleRefs
    .map((r) => getVerseByRef(r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  metric("bereanquest.lexicon.lookup_ms", Math.round(performance.now() - startedAt), {
    outcome: "success",
  });

  return Response.json(
    {
      entry,
      definition,
      decodedMorph,
      stats: {
        total: concordance.total,
        otCount: concordance.otCount,
        ntCount: concordance.ntCount,
        books: concordance.books,
      },
      occurrences: concordance.occurrences,
      samples,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
