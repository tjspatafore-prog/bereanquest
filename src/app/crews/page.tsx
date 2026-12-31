"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  Copy,
  Flame,
  Heart,
  Plus,
  Shield,
  Sparkles,
  Sun,
  UserPlus,
  Users,
} from "lucide-react";
import { useProgress } from "@/components/Providers";
import { CREW_ENCOURAGEMENT_PRESETS, type CrewPresetKey } from "@/data/crews";
import { formatDateShort } from "@/lib/utils";

interface CrewMemberSummary {
  id: string;
  displayName: string;
  role: string;
  isMe: boolean;
  weeklyQuests: number;
}

interface CrewEncouragementItem {
  id: string;
  fromName: string;
  toName: string;
  presetKey: string;
  label: string;
  message: string;
  createdAt: string;
}

interface CrewItem {
  id: string;
  name: string;
  inviteCode: string;
  weeklyGoalQuests: number;
  weeklyTotalQuests: number;
  myRole: string;
  memberCount: number;
  members: CrewMemberSummary[];
  encouragements: CrewEncouragementItem[];
  createdAt: string;
}

function PresetIcon({ icon }: { icon: string }) {
  if (icon === "heart") return <Heart className="h-3.5 w-3.5" />;
  if (icon === "flame") return <Flame className="h-3.5 w-3.5" />;
  if (icon === "shield") return <Shield className="h-3.5 w-3.5" />;
  if (icon === "award") return <Award className="h-3.5 w-3.5" />;
  if (icon === "sun") return <Sun className="h-3.5 w-3.5" />;
  return <Sparkles className="h-3.5 w-3.5" />;
}

export default function CrewsPage() {
  const { user, databaseConfigured } = useProgress();
  const [crews, setCrews] = useState<CrewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Create form
  const [newName, setNewName] = useState("");
  const [newDisplay, setNewDisplay] = useState("");
  const [newGoal, setNewGoal] = useState(15);
  const [creating, setCreating] = useState(false);

  // Join form
  const [joinCode, setJoinCode] = useState("");
  const [joinDisplay, setJoinDisplay] = useState("");
  const [joining, setJoining] = useState(false);

  const loadCrews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/crews", { cache: "no-store" });
      if (res.ok) {
        const d = await res.json();
        setCrews(Array.isArray(d.crews) ? d.crews : []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      const id = window.requestAnimationFrame(() => setLoading(false));
      return () => window.cancelAnimationFrame(id);
    }
    let active = true;
    fetch("/api/crews", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (active && d && Array.isArray(d.crews)) {
          setCrews(d.crews);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDisplay.trim()) return;
    setCreating(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/crews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName.trim(),
          displayName: newDisplay.trim(),
          weeklyGoalQuests: newGoal,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setFeedback({ kind: "err", text: d.error ?? "Could not create Crew." });
        return;
      }
      setNewName("");
      setNewDisplay("");
      setFeedback({
        kind: "ok",
        text: `Crew created! Share invite code ${d.crew.inviteCode} with your cabin or group.`,
      });
      await loadCrews();
    } finally {
      setCreating(false);
    }
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim() || !joinDisplay.trim()) return;
    setJoining(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/crews/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inviteCode: joinCode.trim(),
          displayName: joinDisplay.trim(),
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setFeedback({ kind: "err", text: d.error ?? "Could not join Crew." });
        return;
      }
      setJoinCode("");
      setJoinDisplay("");
      setFeedback({ kind: "ok", text: `Joined ${d.crew.name}!` });
      await loadCrews();
    } finally {
      setJoining(false);
    }
  };

  const handleSendCheer = async (crewId: string, presetKey: CrewPresetKey) => {
    setFeedback(null);
    const res = await fetch("/api/crews/encourage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ crewId, presetKey }),
    });
    const d = await res.json();
    if (!res.ok) {
      setFeedback({ kind: "err", text: d.error ?? "Could not send encouragement." });
      return;
    }
    setFeedback({ kind: "ok", text: `Sent "${d.encouragement.label}" to your crew.` });
    await loadCrews();
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
          <Users className="h-3.5 w-3.5" /> Camp to Home · Safe Small Groups
        </div>
        <h1 className="font-serif-scripture text-3xl sm:text-4xl font-semibold">
          Camp &amp; Small-Group Crews
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
          Stay connected after camp with a private invite code, shared weekly goals, and safe 1-tap preset encouragements—zero open chat rooms, zero email addresses shown.
        </p>
      </div>

      {/* Safety badge strip */}
      <div className="scholar-surface p-4 flex flex-wrap items-center gap-3 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--emerald)]">
          <Shield className="h-4 w-4" /> Youth-Safe by Design
        </span>
        <span className="text-[var(--ink-muted)]">
          First-name aliases only · Preset encouragements only · Private invite codes
        </span>
      </div>

      {!user ? (
        <div className="scholar-card p-8 text-center space-y-4">
          <Users className="h-10 w-10 text-[var(--gold)] mx-auto" />
          <h2 className="font-serif-scripture text-2xl font-semibold">
            Sign In to Join or Lead a Crew
          </h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto leading-relaxed">
            {databaseConfigured
              ? "Crews sync securely through your free BereanQuest account so your cabin or youth group can track progress together all year."
              : "Cloud accounts aren't configured in this preview yet. Connect PostgreSQL to enable live Camp Crews."}
          </p>
          {databaseConfigured && (
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link href="/sign-in" className="btn-primary px-5 py-2.5 text-sm">
                Sign In
              </Link>
              <Link href="/sign-up" className="btn-outline px-5 py-2.5 text-sm">
                Create Free Account
              </Link>
            </div>
          )}
        </div>
      ) : (
        <>
          {feedback && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                feedback.kind === "ok"
                  ? "border-[var(--emerald)]/40 bg-[var(--emerald-soft)] text-[var(--emerald)]"
                  : "border-[var(--terracotta)]/40 bg-red-500/10 text-[var(--terracotta)]"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Create / Join Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <form onSubmit={handleJoin} className="scholar-card p-5 space-y-3">
              <h2 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-[var(--gold)]" /> Join With Invite Code
              </h2>
              <input
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Invite code (e.g. CABIN-7K4M)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm uppercase tracking-wider focus:outline-none focus:border-[var(--gold)]"
              />
              <input
                value={joinDisplay}
                onChange={(e) => setJoinDisplay(e.target.value)}
                placeholder="Your first name or cabin nickname"
                maxLength={40}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
              />
              <button
                type="submit"
                disabled={joining || !joinCode.trim() || !joinDisplay.trim()}
                className="w-full btn-primary py-2.5 text-sm disabled:opacity-40 cursor-pointer"
              >
                {joining ? "Joining..." : "Join Crew"}
              </button>
            </form>

            <form onSubmit={handleCreate} className="scholar-card p-5 space-y-3">
              <h2 className="font-serif-scripture text-xl font-semibold flex items-center gap-2">
                <Plus className="h-4 w-4 text-[var(--gold)]" /> Start a Cabin / Group Crew
              </h2>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Crew name (e.g. Summer 2027 – Cabin 4)"
                maxLength={60}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  value={newDisplay}
                  onChange={(e) => setNewDisplay(e.target.value)}
                  placeholder="Your display name"
                  maxLength={40}
                  className="col-span-2 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
                />
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={newGoal}
                  onChange={(e) => setNewGoal(Math.max(1, Number(e.target.value) || 15))}
                  title="Weekly group quest goal"
                  className="px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 text-sm focus:outline-none focus:border-[var(--gold)]"
                />
              </div>
              <button
                type="submit"
                disabled={creating || !newName.trim() || !newDisplay.trim()}
                className="w-full btn-gold py-2.5 text-sm disabled:opacity-40 cursor-pointer"
              >
                {creating ? "Creating..." : "Create Crew & Get Code"}
              </button>
            </form>
          </div>

          {/* My Crews */}
          {loading ? (
            <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
              Loading your Crews...
            </div>
          ) : crews.length === 0 ? (
            <div className="scholar-surface p-8 text-center text-sm text-[var(--ink-muted)]">
              You haven&apos;t joined a Crew yet. Enter your cabin&apos;s invite code or create one above!
            </div>
          ) : (
            <div className="space-y-6">
              {crews.map((crew) => {
                const pct = Math.min(
                  100,
                  Math.round((crew.weeklyTotalQuests / Math.max(crew.weeklyGoalQuests, 1)) * 100)
                );
                return (
                  <section key={crew.id} className="scholar-card p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--gold)]">
                          {crew.myRole === "leader" ? "Crew Leader" : "Crew Member"} · {crew.memberCount}{" "}
                          {crew.memberCount === 1 ? "member" : "members"}
                        </span>
                        <h2 className="font-serif-scripture text-2xl font-semibold mt-0.5">
                          {crew.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(crew.inviteCode)}
                        className="btn-outline px-3 py-1.5 text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        title="Copy invite code"
                      >
                        <span>{crew.inviteCode}</span>
                        {copiedCode === crew.inviteCode ? (
                          <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Shared weekly progress bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>
                          Our Crew completed {crew.weeklyTotalQuests} of {crew.weeklyGoalQuests} quests this week
                        </span>
                        <span className="text-[var(--gold)]">{pct}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-[var(--surface)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--emerald)] transition-all duration-500"
                          style={{ width: `${Math.max(crew.weeklyTotalQuests > 0 ? 4 : 0, pct)}%` }}
                        />
                      </div>
                    </div>

                    {/* Members */}
                    <div className="flex flex-wrap gap-2">
                      {crew.members.map((m) => (
                        <div
                          key={m.id}
                          className={`px-3 py-1.5 rounded-full text-xs border flex items-center gap-2 ${
                            m.isMe
                              ? "border-[var(--gold)] bg-[var(--gold-soft)]/50 font-semibold"
                              : "border-[var(--border)] bg-[var(--surface)]/70"
                          }`}
                        >
                          <span>{m.displayName}</span>
                          <span className="text-[var(--ink-muted)] font-normal">
                            {m.weeklyQuests} wk
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* 1-Tap Preset Encouragements */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                        Send a 1-Tap Encouragement
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CREW_ENCOURAGEMENT_PRESETS.map((preset) => (
                          <button
                            type="button"
                            key={preset.key}
                            onClick={() => handleSendCheer(crew.id, preset.key)}
                            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]/40 transition inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <span style={{ color: preset.accentColor }}>
                              <PresetIcon icon={preset.icon} />
                            </span>
                            <span>{preset.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Recent Cheers Feed */}
                    {crew.encouragements.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                          Recent Encouragements
                        </p>
                        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                          {crew.encouragements.map((e) => (
                            <div
                              key={e.id}
                              className="scholar-surface px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <span>
                                <strong>{e.fromName}</strong>: {e.message}
                              </span>
                              <span className="text-[10px] text-[var(--ink-muted)]">
                                {formatDateShort(e.createdAt)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
