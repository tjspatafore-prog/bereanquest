import { NextRequest } from "next/server";
import { getLexiconEntry, getVerseByRef } from "@/lib/bsb";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const entry = getLexiconEntry(code);
  if (!entry) {
    return Response.json({ error: "Strong's entry not found" }, { status: 404 });
  }

  const samples = entry.sampleRefs
    .map((r) => getVerseByRef(r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return Response.json({ entry, samples });
}
