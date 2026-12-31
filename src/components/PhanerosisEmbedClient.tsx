"use client";

import React, { useState } from "react";
import { Bookmark, BookOpen, ExternalLink, Sparkles } from "lucide-react";
import { useTheme } from "./Providers";
import { getPhanerosisEmbedUrl, type PhanerosisDailySummary } from "@/lib/phanerosis";

type EmbedView = "daily" | "vault" | "engine" | "saved";

export function PhanerosisEmbedClient({ daily }: { daily: PhanerosisDailySummary }) {
  const { theme } = useTheme();
  const [view, setView] = useState<EmbedView>("daily");
  const [loaded, setLoaded] = useState(false);

  const iframeSrc = getPhanerosisEmbedUrl({
    view,
    revelationId: view === "daily" ? daily.revelation.id : undefined,
    theme,
  });

  const tabs: { id: EmbedView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "daily", label: "Today's Daily", icon: Sparkles },
    { id: "vault", label: "The Vault", icon: BookOpen },
    { id: "engine", label: "Live Discovery Engine", icon: Sparkles },
    { id: "saved", label: "My Unveiled", icon: Bookmark },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            Scholar &amp; Advanced Companion · Live Embed
          </p>
          <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
            Phanerosis <span className="text-[var(--gold)] italic font-normal">φανέρωσις</span>
          </h1>
          <p className="text-sm text-[var(--ink-muted)] max-w-2xl">
            Embedded live from <strong className="text-[var(--ink)]">phanerosis.vercel.app</strong>—every revelation, PDF download, and analytics event runs directly on Phanerosis.
          </p>
        </div>

        <a
          href={daily.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 self-start"
        >
          Open Full Site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* View Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = view === t.id;
          return (
            <button
              type="button"
              key={t.id}
              onClick={() => {
                if (t.id !== view) {
                  setLoaded(false);
                  setView(t.id);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition inline-flex items-center gap-1.5 cursor-pointer ${
                active
                  ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[var(--ink)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--ink-muted)] hover:border-[var(--gold)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-[var(--gold)]" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Embedded Live Frame */}
      <div className="scholar-card overflow-hidden">
        <div className="relative bg-[var(--bg)] min-h-[780px]">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-[var(--ink-muted)] p-6 text-center">
              <Sparkles className="h-6 w-6 text-[var(--gold)] animate-pulse" />
              <span>Connecting live to Phanerosis...</span>
            </div>
          )}
          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title="Phanerosis — Unveiling Scripture"
            onLoad={() => setLoaded(true)}
            className="w-full h-[840px] border-0"
            allow="clipboard-write"
          />
        </div>
      </div>
    </div>
  );
}
