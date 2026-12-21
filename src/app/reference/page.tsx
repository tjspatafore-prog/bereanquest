"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Landmark,
  Languages,
  Loader2,
  MapPin,
  Ruler,
  Search,
} from "lucide-react";
import {
  BIBLICAL_UNITS,
  FEATURED_WORD_STUDIES,
  FIELD_GUIDE_ENTRIES,
  type MeasurementUnit,
} from "@/data/reference";
import type { LexiconEntry } from "@/lib/bsb";
import { useProgress } from "@/components/Providers";
import { WordStudyDrawer } from "@/components/WordStudyDrawer";

type Tab = "measures" | "atlas" | "words";

function formatConversion(unit: MeasurementUnit, amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 1;
  if (unit.category === "time") {
    return `${unit.baseLabel} (${unit.approxMetric})`;
  }
  const val = safe * unit.toBaseFactor;
  if (unit.category === "length") {
    const ft = val * 3.28084;
    return `${val.toFixed(1)} m  ·  ${ft.toFixed(1)} ft`;
  }
  if (unit.category === "distance") {
    const mi = val * 0.621371;
    return `${val.toFixed(2)} km  ·  ${mi.toFixed(2)} mi`;
  }
  if (unit.category === "weight") {
    const lb = val / 453.592;
    if (val >= 1000) return `${(val / 1000).toFixed(2)} kg  ·  ${lb.toFixed(2)} lb`;
    return `${val.toFixed(1)} g  ·  ${(val / 28.3495).toFixed(2)} oz`;
  }
  if (unit.category === "volume") {
    const gal = val * 0.264172;
    return `${val.toFixed(1)} L  ·  ${gal.toFixed(1)} gal`;
  }
  if (unit.category === "currency") {
    if (val >= 365) return `~${(val / 365).toFixed(1)} years of labor (${Math.round(val).toLocaleString()} days)`;
    if (val < 0.25) return `~${Math.round(val * 480)} minutes of an 8-hour workday`;
    return `~${val.toFixed(1)} days' wages`;
  }
  return `${val.toFixed(2)} ${unit.baseUnitName}`;
}

export default function ReferencePage() {
  const { state, unlockFieldGuideEntry } = useProgress();
  const [tab, setTab] = useState<Tab>("measures");

  // Converter state
  const [unitFilter, setUnitFilter] = useState<string>("ALL");
  const [selectedUnitId, setSelectedUnitId] = useState(BIBLICAL_UNITS[0].id);
  const [quantity, setQuantity] = useState("10");

  // Word search state
  const [selectedStrongs, setSelectedStrongs] = useState<string | null>(null);
  const [lexQuery, setLexQuery] = useState("");
  const [lexLoading, setLexLoading] = useState(false);
  const [lexResults, setLexResults] = useState<LexiconEntry[]>([]);

  const selectedUnit =
    BIBLICAL_UNITS.find((u) => u.id === selectedUnitId) ?? BIBLICAL_UNITS[0];
  const filteredUnits = useMemo(
    () =>
      unitFilter === "ALL"
        ? BIBLICAL_UNITS
        : BIBLICAL_UNITS.filter((u) => u.category === unitFilter),
    [unitFilter]
  );

  const handleLexSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lexQuery.trim()) return;
    setLexLoading(true);
    try {
      const res = await fetch(
        `/api/bible/search?q=${encodeURIComponent(lexQuery.trim())}&mode=strongs&limit=30`
      );
      if (res.ok) {
        const d = await res.json();
        setLexResults(d.results ?? []);
      }
    } finally {
      setLexLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Biblical Field Guide
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">
          Context, Measures & Word Vault
        </h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Convert cubits, shekels, talents, stadia, denarii, and Roman night watches instantly;
          explore archaeological discoveries and elevation notes; and search all 13,800+ Hebrew,
          Aramaic, and Greek roots from the BSB.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-3">
        {[
          { id: "measures" as Tab, label: "Weights, Measures & Time", icon: Ruler },
          { id: "atlas" as Tab, label: "Geography & Archaeology", icon: Landmark },
          { id: "words" as Tab, label: "Hebrew & Greek Vault", icon: Languages },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition border"
            style={
              tab === t.id
                ? {
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-fg)",
                    borderColor: "var(--primary)",
                  }
                : {
                    backgroundColor: "var(--card)",
                    color: "var(--ink-muted)",
                    borderColor: "var(--border)",
                  }
            }
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CONVERTER */}
      {tab === "measures" && (
        <div className="space-y-6">
          <div className="scholar-card p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                Interactive Converter
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="col-span-1 px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm font-semibold"
                />
                <select
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                  className="col-span-2 px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm font-medium"
                >
                  {BIBLICAL_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="md:col-span-7 scholar-surface p-4 space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Modern Equivalent
              </div>
              <div className="font-serif-scripture text-2xl sm:text-3xl font-semibold text-[var(--primary)] dark:text-[var(--gold)]">
                {formatConversion(selectedUnit, Number(quantity) || 1)}
              </div>
              <p className="text-xs text-[var(--ink-muted)] pt-1">{selectedUnit.notes}</p>
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {["ALL", "length", "distance", "weight", "volume", "currency", "time"].map((cat) => (
              <button
                key={cat}
                onClick={() => setUnitFilter(cat)}
                className="px-3 py-1 rounded-full text-xs font-semibold capitalize border transition"
                style={
                  unitFilter === cat
                    ? { backgroundColor: "var(--gold-soft)", borderColor: "var(--gold)" }
                    : { backgroundColor: "var(--surface)", borderColor: "var(--border)" }
                }
              >
                {cat === "ALL" ? "All Units" : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUnits.map((u) => (
              <div
                key={u.id}
                onClick={() => setSelectedUnitId(u.id)}
                className="scholar-card p-5 space-y-2 cursor-pointer hover:border-[var(--gold)] transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--gold)]">
                    {u.category}
                  </span>
                  <span className="text-xs font-semibold">{u.baseLabel}</span>
                </div>
                <h3 className="font-serif-scripture text-xl font-semibold">{u.name}</h3>
                <div className="text-xs text-[var(--ink-muted)]">
                  {u.approxImperial} · {u.approxMetric}
                </div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{u.notes}</p>
                <Link
                  href={`/bible/${u.refBook}/${u.refChapter}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] pt-1 hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" /> {u.scriptureExample}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ARCHAEOLOGY & GEOGRAPHY */}
      {tab === "atlas" && (
        <div className="space-y-4">
          <p className="text-xs text-[var(--ink-muted)]">
            Entries unlock automatically as you complete lessons—or click any card to inspect and add
            it to your personal Field Guide!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FIELD_GUIDE_ENTRIES.map((entry) => {
              const unlocked = state.unlockedFieldGuide.includes(entry.id);
              return (
                <div
                  key={entry.id}
                  onClick={() => unlockFieldGuideEntry(entry.id)}
                  className="scholar-card p-6 space-y-3 cursor-pointer hover:border-[var(--gold)] transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                      {entry.kind === "archaeology" ? (
                        <Landmark className="h-3.5 w-3.5" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" />
                      )}
                      {entry.kind} · {entry.era}
                    </span>
                    {unlocked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--emerald)]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Collected
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif-scripture text-2xl font-semibold">{entry.title}</h3>
                    <p className="text-xs font-medium text-[var(--primary)] dark:text-[var(--gold)] mt-0.5">
                      {entry.region} · {entry.elevationOrDate}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{entry.summary}</p>
                  <div className="scholar-surface p-3 text-xs leading-relaxed">
                    <strong className="text-[var(--ink)]">Why it matters:</strong>{" "}
                    {entry.significance}
                  </div>
                  <Link
                    href={`/bible/${entry.refBook}/${entry.refChapter}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Read {entry.scriptureRef}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: HEBREW & GREEK VAULT */}
      {tab === "words" && (
        <div className="space-y-6">
          <form onSubmit={handleLexSearch} className="scholar-card p-4 flex gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={lexQuery}
                onChange={(e) => setLexQuery(e.target.value)}
                placeholder="Search all 13,800+ Strong's entries (e.g. 'H7965', 'shalom', 'agape', 'mercy')…"
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
              />
            </div>
            <button type="submit" disabled={lexLoading} className="btn-primary px-5 py-2 text-sm">
              {lexLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </button>
          </form>

          {lexResults.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {lexResults.map((lx) => (
                <button
                  key={lx.code}
                  onClick={() => setSelectedStrongs(lx.code)}
                  className="text-left scholar-surface p-4 hover:border-[var(--gold)] transition flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono font-bold text-[var(--gold)]">
                      {lx.code} · {lx.count}×
                    </div>
                    <div className="text-sm font-semibold capitalize truncate">
                      {lx.gloss || "—"}
                    </div>
                    <div className="text-xs italic text-[var(--ink-muted)] truncate">
                      {lx.translit}
                    </div>
                  </div>
                  <span
                    className={`text-2xl shrink-0 ${
                      lx.lang === "el" ? "font-serif-scripture" : "font-hebrew"
                    }`}
                    dir={lx.lang === "el" ? "ltr" : "rtl"}
                  >
                    {lx.lemma}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div>
            <h2 className="font-serif-scripture text-2xl font-semibold mb-4">
              Essential Theological Word Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURED_WORD_STUDIES.map((w) => (
                <button
                  key={w.strongs}
                  onClick={() => setSelectedStrongs(w.strongs)}
                  className="text-left scholar-card p-5 space-y-2 hover:border-[var(--gold)] transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[var(--gold)]">
                      {w.language} · {w.strongs}
                    </span>
                    <span
                      className={
                        w.language === "Greek"
                          ? "text-2xl font-serif-scripture"
                          : "text-2xl font-hebrew"
                      }
                      dir={w.language === "Greek" ? "ltr" : "rtl"}
                    >
                      {w.original}
                    </span>
                  </div>
                  <div className="font-serif-scripture text-xl font-semibold">{w.term}</div>
                  <div className="text-xs font-medium text-[var(--primary)] dark:text-[var(--gold)]">
                    {w.shortGloss}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{w.theology}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <WordStudyDrawer strongsCode={selectedStrongs} onClose={() => setSelectedStrongs(null)} />
    </div>
  );
}
