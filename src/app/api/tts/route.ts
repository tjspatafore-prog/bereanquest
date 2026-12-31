import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { getLessonBySlug } from "@/data/tracks";
import { getDevotionalById } from "@/data/devotionals";
import { getMoodCard } from "@/data/mood-refuge";
import { getPassage } from "@/lib/bsb";
import { extractSpokenBeatText } from "@/lib/dialogue";

export const dynamic = "force-dynamic";

const MAX_CHUNK_CHARS = 1900;
const DEFAULT_MODEL = "aura-2-thalia-en";

function splitIntoChunks(text: string, maxLen: number): string[] {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.match(/[^.!?]+[.!?]+[\u201D\u2019"')]*\s*|.+$/g) ?? [clean];
  const chunks: string[] = [];
  let current = "";

  for (const s of sentences) {
    const part = s.trim();
    if (!part) continue;
    if (!current) {
      if (part.length <= maxLen) {
        current = part;
      } else {
        const words = part.split(" ");
        for (const w of words) {
          if (current.length + w.length + 1 > maxLen) {
            if (current) chunks.push(current);
            current = w;
          } else {
            current = current ? `${current} ${w}` : w;
          }
        }
      }
    } else if (current.length + part.length + 1 <= maxLen) {
      current = `${current} ${part}`;
    } else {
      chunks.push(current);
      current = part;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function resolveSpokenText(req: NextRequest):
  | { ok: true; text: string; kind: "beat" | "passage" | "devotional" | "mood" }
  | { ok: false; status: number; error: string } {
  const devotionalParam = req.nextUrl.searchParams.get("devotional")?.trim() ?? "";
  if (devotionalParam) {
    const devo = getDevotionalById(devotionalParam);
    if (!devo) {
      return { ok: false, status: 404, error: "Devotional not found" };
    }
    const passage = getPassage(
      devo.anchorRef.bookCode,
      devo.anchorRef.chapter,
      devo.anchorRef.startVerse,
      devo.anchorRef.endVerse
    );
    const verseText = passage ? extractSpokenBeatText(passage.verses) : "";
    const spoken = [
      `${devo.title}.`,
      `${devo.anchorRef.label}.`,
      verseText,
      devo.heartMessage,
      `Let's pray: ${devo.guidedPrayer}`,
    ]
      .filter(Boolean)
      .join(" ");
    return { ok: true, text: spoken, kind: "devotional" };
  }

  const moodParam = req.nextUrl.searchParams.get("mood")?.trim() ?? "";
  if (moodParam) {
    const cardParam = req.nextUrl.searchParams.get("card")?.trim() ?? "0";
    const cardIdx = Number(cardParam);
    if (!Number.isInteger(cardIdx) || cardIdx < 0) {
      return { ok: false, status: 400, error: "Invalid mood card index" };
    }
    const card = getMoodCard(moodParam, cardIdx);
    if (!card) {
      return { ok: false, status: 404, error: "Mood card not found" };
    }
    const passage = getPassage(
      card.anchorRef.bookCode,
      card.anchorRef.chapter,
      card.anchorRef.startVerse,
      card.anchorRef.endVerse
    );
    const verseText = passage ? extractSpokenBeatText(passage.verses) : "";
    const spoken = [
      `${card.headline}.`,
      `${card.anchorRef.label}.`,
      verseText,
      card.godsHeartTruth,
      `A prayer for right now: ${card.honestPrayer}`,
    ]
      .filter(Boolean)
      .join(" ");
    return { ok: true, text: spoken, kind: "mood" };
  }

  const lessonParam = req.nextUrl.searchParams.get("lesson")?.trim() ?? "";
  const passageParam = req.nextUrl.searchParams.get("passage")?.trim() ?? "";
  const beatParam = req.nextUrl.searchParams.get("beat")?.trim() ?? "";

  if (!lessonParam || (!beatParam && !passageParam)) {
    return {
      ok: false,
      status: 400,
      error: "Missing required query params: devotional, mood, or lesson with beat/passage",
    };
  }

  const lesson = getLessonBySlug(lessonParam);
  if (!lesson) {
    return { ok: false, status: 404, error: "Lesson not found" };
  }

  if (passageParam) {
    const passageIndex = Number(passageParam);
    if (!Number.isInteger(passageIndex) || passageIndex < 0 || passageIndex >= lesson.passages.length) {
      return { ok: false, status: 400, error: "Invalid passage index" };
    }
    const p = lesson.passages[passageIndex];
    const passage = getPassage(p.bookCode, p.chapter, p.startVerse, p.endVerse);
    if (!passage || passage.verses.length === 0) {
      return { ok: false, status: 404, error: "Passage verses not found" };
    }
    const spoken = `${p.label}. ${extractSpokenBeatText(passage.verses)}`.trim();
    return { ok: true, text: spoken, kind: "passage" };
  }

  if (!lesson.beginnerGuide) {
    return { ok: false, status: 404, error: "Lesson reading guide not found" };
  }

  const beatIndex = Number(beatParam);
  if (!Number.isInteger(beatIndex) || beatIndex < 0 || beatIndex >= lesson.beginnerGuide.beats.length) {
    return { ok: false, status: 400, error: "Invalid beat index" };
  }

  const beat = lesson.beginnerGuide.beats[beatIndex];
  const passage = getPassage(beat.bookCode, beat.chapter, beat.startVerse, beat.endVerse);
  if (!passage || passage.verses.length === 0) {
    return { ok: false, status: 404, error: "Passage verses not found" };
  }

  const spokenText = extractSpokenBeatText(passage.verses);
  if (!spokenText) {
    return { ok: false, status: 400, error: "Empty beat text" };
  }
  return { ok: true, text: spokenText, kind: "beat" };
}

export async function GET(req: NextRequest) {
  const resolved = resolveSpokenText(req);
  if (!resolved.ok) {
    return Response.json(
      { error: resolved.error },
      { status: resolved.status, headers: { "Cache-Control": "no-store" } }
    );
  }

  const apiKey = process.env.DEEPGRAM_API_KEY?.trim();
  if (!apiKey) {
    metric("tts.request", 1, { outcome: "fallback", provider: "deepgram", kind: resolved.kind });
    return Response.json(
      { fallback: "browser", reason: "DEEPGRAM_API_KEY not configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const model = process.env.DEEPGRAM_TTS_MODEL?.trim() || DEFAULT_MODEL;
  const speakUrl = `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(model)}&encoding=mp3`;
  const startedAt = performance.now();

  try {
    const chunks = splitIntoChunks(resolved.text, MAX_CHUNK_CHARS);
    const buffers: Buffer[] = [];

    for (const chunk of chunks) {
      const res = await fetch(speakUrl, {
        method: "POST",
        headers: {
          Authorization: `Token ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: chunk }),
      });

      if (!res.ok) {
        metric("tts.request", 1, { outcome: "error", provider: "deepgram", kind: resolved.kind });
        metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
          provider: "deepgram",
          kind: resolved.kind,
        });
        return Response.json(
          { fallback: "browser", reason: `Deepgram TTS returned ${res.status}` },
          { status: 503, headers: { "Cache-Control": "no-store" } }
        );
      }

      const arrBuf = await res.arrayBuffer();
      buffers.push(Buffer.from(arrBuf));
    }

    const audio = buffers.length === 1 ? buffers[0] : Buffer.concat(buffers);
    metric("tts.request", 1, { outcome: "success", provider: "deepgram", kind: resolved.kind });
    metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
      provider: "deepgram",
      kind: resolved.kind,
    });

    return new Response(new Uint8Array(audio), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.byteLength),
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
      },
    });
  } catch {
    metric("tts.request", 1, { outcome: "error", provider: "deepgram", kind: resolved.kind });
    metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
      provider: "deepgram",
      kind: resolved.kind,
    });
    return Response.json(
      { fallback: "browser", reason: "TTS request failed" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
