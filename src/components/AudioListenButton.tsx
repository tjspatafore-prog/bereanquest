"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Pause, Play, Square, Volume2 } from "lucide-react";

type PlaybackRate = 0.9 | 1 | 1.15;
type AudioSource = "idle" | "loading" | "mp3" | "browser";

interface AudioListenButtonProps {
  ttsUrl: string;
  fallbackText: string;
  label?: string;
  compact?: boolean;
  autoHighlight?: boolean;
  onListened?: () => void;
}

export function AudioListenButton({
  ttsUrl,
  fallbackText,
  label = "Listen",
  compact = false,
  autoHighlight = false,
  onListened,
}: AudioListenButtonProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const runIdRef = useRef(0);
  const firedListenedRef = useRef(false);

  const [source, setSource] = useState<AudioSource>("idle");
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState<PlaybackRate>(1);

  const notifyListened = useCallback(() => {
    if (!firedListenedRef.current && onListened) {
      firedListenedRef.current = true;
      onListened();
    }
  }, [onListened]);

  const stop = useCallback(() => {
    runIdRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utterRef.current = null;
    setSource("idle");
    setIsPaused(false);
  }, []);

  // Reset cached audio cleanly when the TTS URL changes
  useEffect(() => {
    runIdRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utterRef.current = null;
    firedListenedRef.current = false;
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    const id = window.requestAnimationFrame(() => {
      setSource("idle");
      setIsPaused(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [ttsUrl]);

  useEffect(() => {
    const runRef = runIdRef;
    return () => {
      runRef.current++;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate]);

  const playBrowserSpeech = useCallback(
    (runId: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setSource("idle");
        setIsPaused(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(fallbackText);
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            /en[-_]US/i.test(v.lang) &&
            /(natural|neural|google|samantha|aria|ava)/i.test(v.name)
        ) ?? voices.find((v) => /^en[-_]/i.test(v.lang));
      if (preferred) utter.voice = preferred;

      utter.onend = () => {
        if (runIdRef.current === runId) {
          setSource("idle");
          setIsPaused(false);
        }
      };
      utter.onerror = () => {
        if (runIdRef.current === runId) {
          setSource("idle");
          setIsPaused(false);
        }
      };

      utterRef.current = utter;
      setSource("browser");
      setIsPaused(false);
      notifyListened();
      window.speechSynthesis.speak(utter);
    },
    [fallbackText, rate, notifyListened]
  );

  const handleToggle = useCallback(async () => {
    if (source === "mp3" && audioRef.current) {
      if (isPaused) {
        await audioRef.current.play().catch(() => {});
        setIsPaused(false);
      } else {
        audioRef.current.pause();
        setIsPaused(true);
      }
      return;
    }
    if (
      source === "browser" &&
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
      return;
    }
    if (source === "loading") return;

    stop();
    const runId = runIdRef.current;
    setSource("loading");
    setIsPaused(false);

    const startBlobPlayback = async (url: string) => {
      if (runIdRef.current !== runId) return;
      const audio = audioRef.current ?? new Audio();
      audioRef.current = audio;
      audio.src = url;
      audio.playbackRate = rate;
      audio.onended = () => {
        if (runIdRef.current === runId) {
          setSource("idle");
          setIsPaused(false);
        }
      };
      audio.onerror = () => {
        if (runIdRef.current === runId) {
          playBrowserSpeech(runId);
        }
      };
      setSource("mp3");
      setIsPaused(false);
      notifyListened();
      await audio.play();
    };

    if (blobUrlRef.current) {
      try {
        await startBlobPlayback(blobUrlRef.current);
        return;
      } catch {
        // Fall through to browser speech
      }
    }

    try {
      const res = await fetch(ttsUrl);
      if (!res.ok || !res.headers.get("content-type")?.includes("audio")) {
        throw new Error("TTS fallback");
      }
      const blob = await res.blob();
      if (runIdRef.current !== runId) return;
      const url = URL.createObjectURL(blob);
      blobUrlRef.current = url;
      await startBlobPlayback(url);
    } catch {
      if (runIdRef.current === runId) {
        playBrowserSpeech(runId);
      }
    }
  }, [source, isPaused, rate, ttsUrl, stop, playBrowserSpeech, notifyListened]);

  const cycleRate = () => {
    setRate((prev) => (prev === 0.9 ? 1 : prev === 1 ? 1.15 : 0.9));
  };

  const isActive = source === "mp3" || source === "browser";

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 rounded-full border font-semibold transition cursor-pointer ${
          compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-xs sm:text-sm"
        } ${
          isActive || autoHighlight
            ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
            : "border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gold)]"
        }`}
        aria-label={isActive && !isPaused ? "Pause audio" : `Play audio: ${label}`}
      >
        {source === "loading" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--gold)]" />
        ) : isActive && !isPaused ? (
          <Pause className="h-3.5 w-3.5 text-[var(--gold)]" />
        ) : isActive && isPaused ? (
          <Play className="h-3.5 w-3.5 text-[var(--gold)]" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[var(--gold)]" />
        )}
        <span>
          {source === "loading"
            ? "Loading audio..."
            : isActive && !isPaused
            ? "Pause"
            : isActive && isPaused
            ? "Resume"
            : label}
        </span>
      </button>

      {isActive && (
        <>
          <button
            type="button"
            onClick={stop}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:text-[var(--terracotta)] hover:border-[var(--terracotta)] transition cursor-pointer"
            aria-label="Stop audio"
            title="Stop"
          >
            <Square className="h-3 w-3 fill-current" />
          </button>
          <button
            type="button"
            onClick={cycleRate}
            className="inline-flex h-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[11px] font-bold text-[var(--ink-muted)] hover:border-[var(--gold)] hover:text-[var(--ink)] transition cursor-pointer"
            title="Playback speed"
          >
            {rate}x
          </button>
        </>
      )}
    </div>
  );
}
