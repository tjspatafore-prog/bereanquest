import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { fetchPhanerosisDaily } from "@/lib/phanerosis";

export const dynamic = "force-dynamic";

export async function GET() {
  const daily = await fetchPhanerosisDaily();
  metric("bereanquest.phanerosis.daily", 1, {
    fresh: daily.isFreshToday ? "yes" : "fallback",
  });
  return NextResponse.json(daily, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
    },
  });
}
