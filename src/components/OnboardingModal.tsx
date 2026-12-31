"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Headphones,
  Languages,
  Map,
  Sparkles,
  X,
} from "lucide-react";
import { useProgress } from "./Providers";
import type { LearningStyle, TrackId } from "@/lib/gamification";

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

const FAMILIARITY_OPTIONS: {
  trackId: TrackId;
  title: string;
  desc: string;
  tag: string;
  color: string;
}[] = [
  {
    trackId: "beginner",
    title: "Brand new to the Bible",
    desc: "Warm, bite-sized stories that show who God is from Genesis to Revelation.",
    tag: "Beginner · 84 quests",
    color: "#2D6A4F",
  },
  {
    trackId: "intermediate",
    title: "I know the big stories",
    desc: "Connect the timeline, covenants, history, and how the whole Bible fits together.",
    tag: "Intermediate · 157 quests",
    color: "#2C3E6B",
  },
  {
    trackId: "advanced",
    title: "Ready for deep theology",
    desc: "Trace prophecy, typology, cultural contrasts, and cross-testament threads.",
    tag: "Advanced · 303 quests",
    color: "#8C4A32",
  },
  {
    trackId: "scholar",
    title: "Pastoral & original-language exegesis",
    desc: "6-part deep studies with Hebrew, Aramaic, Greek, and manuscript witnesses.",
    tag: "Scholar · 166 studies",
    color: "#B68A35",
  },
  {
    trackId: "word-study",
    title: "Give me focused Hebrew & Greek words",
    desc: "Unlock Scripture one unforgettable original-language root at a time.",
    tag: "Word Study · 282 roots",
    color: "#6B4E71",
  },
];

const TIME_OPTIONS: { minutes: number; label: string; desc: string }[] = [
  {
    minutes: 5,
    label: "5 min a day",
    desc: "Morning Spark devotional or a bite-sized reading beat—easy to keep up on busy days.",
  },
  {
    minutes: 10,
    label: "10 min a day",
    desc: "A comfortable daily rhythm for one full quest, audio listen, and quick reflection.",
  },
  {
    minutes: 20,
    label: "20+ min a day",
    desc: "Space to dive deep into context, cross-references, word studies, and prayer.",
  },
];

const STYLE_OPTIONS: {
  id: LearningStyle;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "listen",
    label: "Listening first",
    desc: "Highlights Audio Read-Aloud across lessons, devotionals, and check-ins automatically.",
    icon: Headphones,
  },
  {
    id: "read",
    label: "Reading stories",
    desc: "Clean, calm pacing with spacious text and gentle reflection prompts.",
    icon: BookOpen,
  },
  {
    id: "visual",
    label: "Timelines & big-picture maps",
    desc: "Connects eras, geography, and visual threads as you walk through Scripture.",
    icon: Map,
  },
  {
    id: "deep",
    label: "Digging into original words",
    desc: "Quick access to Hebrew/Greek lemmas, Strong's roots, and Phanerosis unveilings.",
    icon: Languages,
  },
];

export function OnboardingModal({ open, onClose }: OnboardingModalProps) {
  const { state, saveOnboarding } = useProgress();
  const [step, setStep] = useState(0);
  const [trackId, setTrackId] = useState<TrackId>(state.activeTrack || "beginner");
  const [dailyMinutes, setDailyMinutes] = useState<number>(state.dailyMinutes || 10);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(
    state.learningStyle || "read"
  );
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const handleFinish = async () => {
    setSaving(true);
    try {
      await saveOnboarding(trackId, learningStyle, dailyMinutes);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="scholar-card w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top bar */}
        <div className="px-6 pt-5 pb-4 border-b border-[var(--border)] flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" /> Find Your Path · Step {step + 1} of 3
            </div>
            <h2
              id="onboarding-title"
              className="font-serif-scripture text-2xl font-semibold leading-tight"
            >
              {step === 0
                ? "How familiar are you with the Bible?"
                : step === 1
                ? "How much time feels doable each day?"
                : "How do you learn best?"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] shrink-0 cursor-pointer"
            aria-label="Close onboarding"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress strip */}
        <div className="h-1.5 w-full bg-[var(--surface)]">
          <div
            className="h-full bg-[var(--gold)] transition-all duration-300"
            style={{ width: `${((step + 1) / 3) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {step === 0 && (
            <>
              <p className="text-sm text-[var(--ink-muted)] mb-2">
                No pressure—you can switch tracks anytime without losing a single XP or note.
              </p>
              <div className="space-y-2.5">
                {FAMILIARITY_OPTIONS.map((opt) => {
                  const selected = trackId === opt.trackId;
                  return (
                    <button
                      type="button"
                      key={opt.trackId}
                      onClick={() => setTrackId(opt.trackId)}
                      className={`w-full text-left rounded-xl border p-4 transition cursor-pointer ${
                        selected
                          ? "border-[var(--gold)] bg-[var(--gold-soft)]/55 shadow-sm"
                          : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm sm:text-base">{opt.title}</span>
                        <span
                          className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full text-white shrink-0"
                          style={{ backgroundColor: opt.color }}
                        >
                          {opt.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <p className="text-sm text-[var(--ink-muted)] mb-2">
                Even two quiet minutes with God counts. We&apos;ll pace your daily recommendations around you.
              </p>
              <div className="space-y-2.5">
                {TIME_OPTIONS.map((opt) => {
                  const selected = dailyMinutes === opt.minutes;
                  return (
                    <button
                      type="button"
                      key={opt.minutes}
                      onClick={() => setDailyMinutes(opt.minutes)}
                      className={`w-full text-left rounded-xl border p-4 flex items-start gap-3.5 transition cursor-pointer ${
                        selected
                          ? "border-[var(--gold)] bg-[var(--gold-soft)]/55 shadow-sm"
                          : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)]/60"
                      }`}
                    >
                      <div className="h-10 w-10 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5 text-[var(--gold)]" />
                      </div>
                      <div>
                        <div className="font-semibold text-base">{opt.label}</div>
                        <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <p className="text-sm text-[var(--ink-muted)] mb-2">
                Pick what feels most natural—we&apos;ll tailor audio and study tools around it.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STYLE_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const selected = learningStyle === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setLearningStyle(opt.id)}
                      className={`text-left rounded-xl border p-4 space-y-2 transition cursor-pointer ${
                        selected
                          ? "border-[var(--gold)] bg-[var(--gold-soft)]/55 shadow-sm"
                          : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)]/60"
                      }`}
                    >
                      <div className="h-9 w-9 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                        <Icon className="h-5 w-5 text-[var(--gold)]" />
                      </div>
                      <div className="font-semibold text-sm sm:text-base">{opt.label}</div>
                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[var(--border)] bg-[var(--surface)]/50 flex items-center justify-between gap-3">
          {step === 0 ? (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Skip for now
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          )}

          {step < 2 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(2, s + 1))}
              className="btn-primary px-5 py-2.5 text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={saving}
              className="btn-gold px-6 py-2.5 text-sm inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {saving ? "Saving..." : "Start Today's Quest"} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
