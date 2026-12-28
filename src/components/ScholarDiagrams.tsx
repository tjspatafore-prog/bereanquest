"use client";

import React from "react";
import { ArrowLeftRight, BarChart3, Layers, Sparkles } from "lucide-react";
import type { ScholarVisualDiagram } from "@/data/tracks";
import type { ParsedScriptureRef } from "@/lib/scripture-ref";
import { RichText } from "./RichText";

export function ScholarDiagramCard({
  diagram,
  onOpenRef,
}: {
  diagram: ScholarVisualDiagram;
  onOpenRef?: (ref: ParsedScriptureRef) => void;
}) {
  if (diagram.kind === "chiasm") {
    return (
      <section className="scholar-card overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/70 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
          <Layers className="h-3.5 w-3.5" />
          <span>Literary Symmetry · {diagram.title}</span>
        </div>
        <div className="p-5 space-y-2">
          {diagram.lines.map((line, i) => {
            const pad = Math.min(Math.max(line.indent, 0), 4) * 18;
            return (
              <div
                key={i}
                style={{ marginLeft: `${pad}px` }}
                className={`rounded-xl px-3.5 py-2.5 border transition flex flex-wrap items-baseline gap-x-2.5 gap-y-1 ${
                  line.isPivot
                    ? "border-2 border-[var(--gold)] bg-[var(--gold-soft)]/70 shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)]/55"
                }`}
              >
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    line.isPivot
                      ? "bg-[var(--gold)] text-[#16130d]"
                      : "bg-[var(--card)] border border-[var(--border)] text-[var(--primary)] dark:text-[#93aee8]"
                  }`}
                >
                  {line.isPivot ? `★ ${line.tier}` : line.tier}
                </span>
                <span className="text-[11px] font-semibold text-[var(--ink-muted)] shrink-0">
                  <RichText text={line.ref} onScriptureRefClick={onOpenRef} />
                </span>
                <span
                  className={`text-sm leading-snug ${
                    line.isPivot ? "font-semibold text-[var(--ink)]" : "text-[var(--ink)]/90"
                  }`}
                >
                  <RichText text={line.text} onScriptureRefClick={onOpenRef} />
                </span>
              </div>
            );
          })}
          <p className="text-xs italic text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]/70 leading-relaxed">
            <Sparkles className="h-3 w-3 inline text-[var(--gold)] mr-1" />
            <RichText text={diagram.takeaway} onScriptureRefClick={onOpenRef} />
          </p>
        </div>
      </section>
    );
  }

  if (diagram.kind === "wordplay") {
    return (
      <section className="scholar-card overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/70 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
          <ArrowLeftRight className="h-3.5 w-3.5" />
          <span>Consonant Mirror &amp; Wordplay · {diagram.title}</span>
        </div>
        <div className="p-5 space-y-4">
          {diagram.pairs.map((p, i) => {
            const isRtl = (p.dir ?? "rtl") === "rtl";
            return (
              <div
                key={i}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/45 p-4 space-y-2.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-center">
                  {/* Left Word */}
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-center space-y-1">
                    <div
                      className={`text-2xl font-semibold text-[var(--primary)] dark:text-[#93aee8] ${
                        isRtl ? "font-hebrew" : "font-serif-scripture"
                      }`}
                      dir={isRtl ? "rtl" : "ltr"}
                    >
                      <bdi>{p.leftWord}</bdi>
                    </div>
                    <div className="text-xs italic text-[var(--ink-muted)]">{p.leftTranslit}</div>
                    <div className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] tracking-wider">
                      {p.leftRoots}
                    </div>
                    <div className="text-xs font-medium text-[var(--ink)]">{p.leftGloss}</div>
                  </div>

                  {/* Mirror Connector */}
                  <div className="flex sm:flex-col items-center justify-center gap-1 text-[var(--gold)] px-1">
                    <ArrowLeftRight className="h-5 w-5" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-center max-w-[90px] leading-tight text-[var(--ink-muted)]">
                      {p.relation}
                    </span>
                  </div>

                  {/* Right Word */}
                  <div className="rounded-lg border border-[var(--gold)]/55 bg-[var(--gold-soft)]/35 p-3 text-center space-y-1">
                    <div
                      className={`text-2xl font-semibold text-[var(--ink)] ${
                        isRtl ? "font-hebrew" : "font-serif-scripture"
                      }`}
                      dir={isRtl ? "rtl" : "ltr"}
                    >
                      <bdi>{p.rightWord}</bdi>
                    </div>
                    <div className="text-xs italic text-[var(--ink-muted)]">{p.rightTranslit}</div>
                    <div className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--card)] border border-[var(--gold)]/45 text-[var(--gold)] tracking-wider">
                      {p.rightRoots}
                    </div>
                    <div className="text-xs font-medium text-[var(--ink)]">{p.rightGloss}</div>
                  </div>
                </div>
              </div>
            );
          })}
          <p className="text-xs italic text-[var(--ink-muted)] pt-1 leading-relaxed">
            <Sparkles className="h-3 w-3 inline text-[var(--gold)] mr-1" />
            <RichText text={diagram.takeaway} onScriptureRefClick={onOpenRef} />
          </p>
        </div>
      </section>
    );
  }

  // Acrostic / Word-Count Meter
  const maxW = Math.max(1, ...diagram.rows.map((r) => r.barWeight));
  return (
    <section className="scholar-card overflow-hidden">
      <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface)]/70 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
        <BarChart3 className="h-3.5 w-3.5" />
        <span>Poetic Structure Meter · {diagram.title}</span>
      </div>
      <div className="p-5 space-y-3">
        {diagram.rows.map((row, i) => {
          const pct = Math.max(10, Math.round((row.barWeight / maxW) * 100));
          const isRtl = (row.dir ?? "rtl") === "rtl";
          return (
            <div key={i} className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono font-bold text-[10px] px-2 py-0.5 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] shrink-0">
                    {row.badge}
                  </span>
                  {row.script && (
                    <span
                      className={`text-base font-semibold text-[var(--primary)] dark:text-[#93aee8] shrink-0 ${
                        isRtl ? "font-hebrew" : "font-serif-scripture"
                      }`}
                      dir={isRtl ? "rtl" : "ltr"}
                    >
                      <bdi>{row.script}</bdi>
                    </span>
                  )}
                  <span className="text-[var(--ink)] truncate sm:whitespace-normal">
                    <RichText text={row.text} onScriptureRefClick={onOpenRef} />
                  </span>
                </div>
                {row.ref && (
                  <span className="text-[11px] text-[var(--ink-muted)] shrink-0">
                    <RichText text={row.ref} onScriptureRefClick={onOpenRef} />
                  </span>
                )}
              </div>
              <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--gold)]/80 to-[var(--gold)] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
        <p className="text-xs italic text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]/70 leading-relaxed">
          <Sparkles className="h-3 w-3 inline text-[var(--gold)] mr-1" />
          <RichText text={diagram.takeaway} onScriptureRefClick={onOpenRef} />
        </p>
      </div>
    </section>
  );
}
