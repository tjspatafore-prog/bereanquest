import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { searchBible, searchLexicon } from "@/lib/bsb";

export async function GET(req: NextRequest) {
  const startedAt = performance.now();
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const mode = searchParams.get("mode") === "strongs" ? "strongs" : "text";
  const testament = searchParams.get("testament") || "ALL";
  const category = searchParams.get("category") || "ALL";
  const limit = Number(searchParams.get("limit") || "40");

  if (q.length < 1) {
    return Response.json({ mode, query: q, results: [], totalMatches: 0 });
  }

  try {
    if (mode === "strongs") {
      const results = searchLexicon(q, Number.isFinite(limit) ? limit : 30);
      metric("bereanquest.bible.search_ms", performance.now() - startedAt, {
        outcome: "success",
        mode: "strongs",
      });
      return Response.json({ mode, query: q, results, totalMatches: results.length });
    }

    const { results, totalMatches } = searchBible(q, {
      testament,
      category,
      limit: Number.isFinite(limit) ? limit : 40,
    });

    metric("bereanquest.bible.search_ms", performance.now() - startedAt, {
      outcome: "success",
      mode: "text",
    });
    return Response.json({ mode, query: q, results, totalMatches });
  } catch (err) {
    metric("bereanquest.bible.search_ms", performance.now() - startedAt, { outcome: "error", mode });
    console.error("Search API error:", err);
    return Response.json({ error: "Search failed" }, { status: 500 });
  }
}
