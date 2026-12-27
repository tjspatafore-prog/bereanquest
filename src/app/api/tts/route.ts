import { NextRequest } from "next/server";
import { metric } from "@vercel/functions";
import { getLessonBySlug } from "@/data/tracks";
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
        // Fallback word-level split for extremely long sentences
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

export async function GET(req: NextRequest) {
  const lessonParam = req.nextUrl.searchParams.get("lesson")?.trim() ?? "";
  const beatParam = req.nextUrl.searchParams.get("beat")?.trim() ?? "";

  if (!lessonParam || !beatParam) {
    return Response.json(
      { error: "Missing required query params: lesson and beat" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const lesson = getLessonBySlug(lessonParam);
  if (!lesson || !lesson.beginnerGuide) {
    return Response.json(
      { error: "Lesson reading guide not found" },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  const beatIndex = Number(beatParam);
  if (!Number.isInteger(beatIndex) || beatIndex < 0 || beatIndex >= lesson.beginnerGuide.beats.length) {
    return Response.json(
      { error: "Invalid beat index" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const beat = lesson.beginnerGuide.beats[beatIndex];
  const passage = getPassage(beat.bookCode, beat.chapter, beat.startVerse, beat.endVerse);
  if (!passage || passage.verses.length === 0) {
    return Response.json(
      { error: "Passage verses not found" },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  const apiKey = process.env.DEEPGRAM_API_KEY?.trim();
  if (!apiKey) {
    metric("tts.request", 1, { outcome: "fallback", provider: "deepgram" });
    return Response.json(
      { fallback: "browser", reason: "DEEPGRAM_API_KEY not configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const spokenText = extractSpokenBeatText(passage.verses);
  if (!spokenText) {
    return Response.json(
      { error: "Empty beat text" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const model = process.env.DEEPGRAM_TTS_MODEL?.trim() || DEFAULT_MODEL;
  const speakUrl = `https://api.deepgram.com/v1/speak?model=${encodeURIComponent(model)}&encoding=mp3`;
  const startedAt = performance.now();

  try {
    const chunks = splitIntoChunks(spokenText, MAX_CHUNK_CHARS);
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
        metric("tts.request", 1, { outcome: "error", provider: "deepgram" });
        metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
          provider: "deepgram",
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
    metric("tts.request", 1, { outcome: "success", provider: "deepgram" });
    metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
      provider: "deepgram",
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
    metric("tts.request", 1, { outcome: "error", provider: "deepgram" });
    metric("tts.duration_ms", Math.round(performance.now() - startedAt), {
      provider: "deepgram",
    });
    return Response.json(
      { fallback: "browser", reason: "TTS request failed" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
