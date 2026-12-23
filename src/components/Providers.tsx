"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  computeStreakUpdate,
  evaluateNewBadges,
  getLevelInfo,
  INITIAL_PROGRESS_STATE,
  type BereanProgressState,
  type TrackId,
} from "@/lib/gamification";
import { getLessonById } from "@/data/tracks";
import { GOAL_PATHS } from "@/data/goals";
import { getTodayIso } from "@/lib/utils";
import { Award, CheckCircle2, Sparkles, Trophy, X } from "lucide-react";

const STORAGE_KEY = "bereanquest_progress_v1";
const THEME_KEY = "bereanquest_theme";

// ===================== THEME =====================
interface ThemeCtx {
  theme: "light" | "dark";
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeCtx>({ theme: "light", toggleTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

// ===================== TOAST =====================
interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  kind: "xp" | "level" | "goal" | "badge" | "info";
}

// ===================== PROGRESS =====================
interface AuthUserInfo {
  id: string;
  name: string;
  email: string;
}

interface ProgressCtx {
  state: BereanProgressState;
  loaded: boolean;
  databaseConfigured: boolean;
  authSecretConfigured: boolean;
  googleAuthEnabled: boolean;
  user: AuthUserInfo | null;
  refreshFromServer: () => Promise<void>;
  setActiveTrack: (trackId: TrackId) => Promise<void>;
  completeLesson: (lessonId: string, quizScore: number, quizTotal: number) => Promise<void>;
  claimGoal: (goalId: string) => Promise<void>;
  toggleTopicComplete: (topicId: string, xpReward: number, pillar: string) => Promise<void>;
  toggleCategoryComplete: (categoryId: string, xpReward: number, pillar: string) => Promise<void>;
  toggleEraComplete: (eraId: string, xpReward: number) => Promise<void>;
  unlockFieldGuideEntry: (entryId: string) => Promise<void>;
  setWeeklyGoalDays: (days: number) => Promise<void>;
  toggleBookmark: (bookCode: string, chapter: number, verse: number, label: string) => Promise<void>;
  saveNote: (refKey: string, title: string, content: string, id?: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  recordReviewSession: (cardsReviewed: number, correctCount: number) => Promise<number>;
  resetGuestProgress: () => void;
}

const ProgressContext = createContext<ProgressCtx | null>(null);

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside Providers");
  return ctx;
}

function loadGuestState(): BereanProgressState {
  if (typeof window === "undefined") return INITIAL_PROGRESS_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS_STATE;
    const parsed = JSON.parse(raw) as Partial<BereanProgressState>;
    return {
      ...INITIAL_PROGRESS_STATE,
      ...parsed,
      mode: "guest",
      completedCategories: parsed.completedCategories ?? [],
      earnedBadges: parsed.earnedBadges ?? [],
      dailyLessonCounts: parsed.dailyLessonCounts ?? {},
      perfectQuizzesCount: parsed.perfectQuizzesCount ?? 0,
      unlockedFieldGuide: Array.from(
        new Set([...INITIAL_PROGRESS_STATE.unlockedFieldGuide, ...(parsed.unlockedFieldGuide ?? [])])
      ),
    };
  } catch {
    return INITIAL_PROGRESS_STATE;
  }
}

function persistGuestState(next: BereanProgressState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota issues
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [state, setState] = useState<BereanProgressState>(INITIAL_PROGRESS_STATE);
  const [loaded, setLoaded] = useState(false);
  const [databaseConfigured, setDatabaseConfigured] = useState(false);
  const [authSecretConfigured, setAuthSecretConfigured] = useState(true);
  const [googleAuthEnabled, setGoogleAuthEnabled] = useState(false);
  const [user, setUser] = useState<AuthUserInfo | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((toast: Omit<ToastMessage, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4800);
  }, []);

  const announceNewBadges = useCallback(
    (newBadges?: { id: string; name: string; bonusXp: number }[]) => {
      if (!newBadges || newBadges.length === 0) return;
      for (const b of newBadges.slice(0, 2)) {
        pushToast({
          kind: "badge",
          title: `Badge Unlocked: ${b.name}!`,
          subtitle: `Bonus +${b.bonusXp} XP awarded toward your level.`,
        });
      }
    },
    [pushToast]
  );

  // Init theme
  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_KEY);
    const initial: "light" | "dark" = saved === "dark" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", initial === "dark");
    if (initial === "dark") {
      const id = window.requestAnimationFrame(() => setTheme("dark"));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      window.localStorage.setItem(THEME_KEY, next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  const refreshFromServer = useCallback(async () => {
    try {
      const res = await fetch("/api/progress", { cache: "no-store" });
      if (!res.ok) throw new Error("progress fetch failed");
      const data = await res.json();
      setDatabaseConfigured(Boolean(data.databaseConfigured));
      setAuthSecretConfigured(data.authSecretConfigured ?? true);
      setGoogleAuthEnabled(Boolean(data.googleAuthEnabled));
      if (data.mode === "cloud" && data.user && data.state) {
        setUser(data.user);
        setState(data.state);
      } else {
        setUser(null);
        setState(loadGuestState());
      }
    } catch {
      setUser(null);
      setState(loadGuestState());
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/progress", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fetch failed"))))
      .then((data) => {
        if (!active) return;
        setDatabaseConfigured(Boolean(data.databaseConfigured));
        setAuthSecretConfigured(data.authSecretConfigured ?? true);
        setGoogleAuthEnabled(Boolean(data.googleAuthEnabled));
        if (data.mode === "cloud" && data.user && data.state) {
          setUser(data.user);
          setState(data.state);
        } else {
          setUser(null);
          setState(loadGuestState());
        }
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setState(loadGuestState());
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const applyGuestUpdate = useCallback(
    (updater: (prev: BereanProgressState) => BereanProgressState, checkBadges = true) => {
      setState((prev) => {
        let next = updater(prev);
        if (checkBadges) {
          const { newBadges, totalBonusXp } = evaluateNewBadges(next);
          if (newBadges.length > 0) {
            next = {
              ...next,
              xp: next.xp + totalBonusXp,
              earnedBadges: Array.from(new Set([...next.earnedBadges, ...newBadges.map((b) => b.id)])),
            };
            window.setTimeout(() => announceNewBadges(newBadges), 50);
          }
        }
        persistGuestState(next);
        return next;
      });
    },
    [announceNewBadges]
  );

  const setActiveTrack = useCallback(
    async (trackId: TrackId) => {
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "set_track", trackId }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          return;
        }
      }
      applyGuestUpdate((prev) => ({ ...prev, activeTrack: trackId }), false);
    },
    [user, applyGuestUpdate]
  );

  const setWeeklyGoalDays = useCallback(
    async (days: number) => {
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "set_weekly_goal", days }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          return;
        }
      }
      applyGuestUpdate((prev) => ({ ...prev, weeklyGoalDays: days }), false);
    },
    [user, applyGuestUpdate]
  );

  const completeLesson = useCallback(
    async (lessonId: string, quizScore: number, quizTotal: number) => {
      const lesson = getLessonById(lessonId);
      if (!lesson) return;

      const prevLevel = getLevelInfo(state.xp).level;
      const alreadyDone = Boolean(state.completedLessons[lessonId]);
      const isPerfect = quizTotal > 0 && quizScore === quizTotal;
      const quizBonus = isPerfect ? 25 : quizScore * 5;
      const earned = alreadyDone ? 0 : lesson.xpReward + quizBonus;

      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "complete_lesson", lessonId, quizScore, quizTotal }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) {
            setState(d.state);
            const nextLevel = getLevelInfo(d.state.xp).level;
            if (nextLevel > prevLevel) {
              pushToast({
                kind: "level",
                title: `Level Up! Level ${nextLevel} — ${getLevelInfo(d.state.xp).title}`,
                subtitle: `You earned +${earned} XP from ${lesson.title}.`,
              });
            } else {
              pushToast({
                kind: "xp",
                title: alreadyDone ? "Lesson reviewed!" : `+${earned} XP earned!`,
                subtitle: alreadyDone
                  ? `Quiz score: ${quizScore}/${quizTotal}`
                  : `${lesson.title} completed (${quizScore}/${quizTotal} quiz).`,
              });
            }
            announceNewBadges(d.newBadges);
          }
          return;
        }
      }

      const today = getTodayIso();
      applyGuestUpdate((prev) => {
        const streak = computeStreakUpdate(prev, today);
        const pillarXp = { ...prev.pillarXp };
        if (earned > 0) {
          pillarXp[lesson.pillar] = (pillarXp[lesson.pillar] ?? 0) + earned;
          if (lesson.featuredStrongs.length > 0) pillarXp.languages = (pillarXp.languages ?? 0) + 20;
          if (lesson.contextChips.length > 0) pillarXp.context = (pillarXp.context ?? 0) + 15;
        }
        const dailyLessonCounts = { ...prev.dailyLessonCounts };
        if (!alreadyDone) {
          dailyLessonCounts[today] = (dailyLessonCounts[today] ?? 0) + 1;
        }
        const newXp = prev.xp + earned;
        const nextLevel = getLevelInfo(newXp).level;
        window.setTimeout(() => {
          if (nextLevel > getLevelInfo(prev.xp).level) {
            pushToast({
              kind: "level",
              title: `Level Up! Level ${nextLevel} — ${getLevelInfo(newXp).title}`,
              subtitle: `+${earned} XP from ${lesson.title}`,
            });
          } else {
            pushToast({
              kind: "xp",
              title: alreadyDone ? "Lesson reviewed!" : `+${earned} XP earned!`,
              subtitle: alreadyDone
                ? `Quiz score: ${quizScore}/${quizTotal}`
                : `${lesson.title} complete!`,
            });
          }
        }, 0);
        return {
          ...prev,
          ...streak,
          xp: newXp,
          pillarXp,
          dailyLessonCounts,
          perfectQuizzesCount:
            prev.perfectQuizzesCount + (!alreadyDone && isPerfect ? 1 : 0),
          completedLessons: {
            ...prev.completedLessons,
            [lesson.id]: {
              lessonId: lesson.id,
              trackId: lesson.track,
              quizScore,
              quizTotal,
              xpEarned: lesson.xpReward + quizBonus,
              completedAt: new Date().toISOString(),
            },
          },
          unlockedFieldGuide: Array.from(
            new Set([...prev.unlockedFieldGuide, ...lesson.unlocksFieldGuideIds])
          ),
        };
      });
    },
    [state.xp, state.completedLessons, user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const claimGoal = useCallback(
    async (goalId: string) => {
      const goal = GOAL_PATHS.find((g) => g.id === goalId);
      if (!goal || state.claimedGoals.includes(goalId)) return;

      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "claim_goal", goalId }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          pushToast({
            kind: "goal",
            title: `Goal Reward Claimed: +${goal.bonusXp} XP!`,
            subtitle: `Badge unlocked: ${goal.badgeName}`,
          });
          announceNewBadges(d.newBadges);
          return;
        }
      }

      applyGuestUpdate((prev) => ({
        ...prev,
        xp: prev.xp + goal.bonusXp,
        claimedGoals: [...prev.claimedGoals, goalId],
      }));
      pushToast({
        kind: "goal",
        title: `Goal Reward Claimed: +${goal.bonusXp} XP!`,
        subtitle: `Badge unlocked: ${goal.badgeName}`,
      });
    },
    [state.claimedGoals, user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const toggleTopicComplete = useCallback(
    async (topicId: string, xpReward: number, pillar: string) => {
      const already = state.completedTopics.includes(topicId);
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_topic", topicId, xpReward, pillar }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Topical study completed." });
          announceNewBadges(d.newBadges);
          return;
        }
      }
      const today = getTodayIso();
      applyGuestUpdate((prev) => {
        if (prev.completedTopics.includes(topicId)) return prev;
        const streak = computeStreakUpdate(prev, today);
        return {
          ...prev,
          ...streak,
          xp: prev.xp + xpReward,
          pillarXp: { ...prev.pillarXp, [pillar]: (prev.pillarXp[pillar] ?? 0) + xpReward },
          completedTopics: [...prev.completedTopics, topicId],
        };
      });
      if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Topical study completed." });
    },
    [state.completedTopics, user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const toggleCategoryComplete = useCallback(
    async (categoryId: string, xpReward: number, pillar: string) => {
      const already = state.completedCategories.includes(categoryId);
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_category", categoryId, xpReward, pillar }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Category study completed." });
          announceNewBadges(d.newBadges);
          return;
        }
      }
      const today = getTodayIso();
      applyGuestUpdate((prev) => {
        if (prev.completedCategories.includes(categoryId)) return prev;
        const streak = computeStreakUpdate(prev, today);
        return {
          ...prev,
          ...streak,
          xp: prev.xp + xpReward,
          pillarXp: { ...prev.pillarXp, [pillar]: (prev.pillarXp[pillar] ?? 0) + xpReward },
          completedCategories: [...prev.completedCategories, categoryId],
        };
      });
      if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Category study completed." });
    },
    [state.completedCategories, user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const toggleEraComplete = useCallback(
    async (eraId: string, xpReward: number) => {
      const already = state.completedEras.includes(eraId);
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle_era", eraId, xpReward }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Timeline era completed." });
          announceNewBadges(d.newBadges);
          return;
        }
      }
      const today = getTodayIso();
      applyGuestUpdate((prev) => {
        if (prev.completedEras.includes(eraId)) return prev;
        const streak = computeStreakUpdate(prev, today);
        return {
          ...prev,
          ...streak,
          xp: prev.xp + xpReward,
          pillarXp: {
            ...prev.pillarXp,
            history: (prev.pillarXp.history ?? 0) + xpReward,
            context: (prev.pillarXp.context ?? 0) + 20,
          },
          completedEras: [...prev.completedEras, eraId],
        };
      });
      if (!already) pushToast({ kind: "xp", title: `+${xpReward} XP!`, subtitle: "Timeline era completed." });
    },
    [state.completedEras, user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const unlockFieldGuideEntry = useCallback(
    async (entryId: string) => {
      if (state.unlockedFieldGuide.includes(entryId)) return;
      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "unlock_field_guide", entryId }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          return;
        }
      }
      applyGuestUpdate(
        (prev) => ({
          ...prev,
          unlockedFieldGuide: Array.from(new Set([...prev.unlockedFieldGuide, entryId])),
        }),
        false
      );
    },
    [state.unlockedFieldGuide, user, applyGuestUpdate]
  );

  const toggleBookmark = useCallback(
    async (bookCode: string, chapter: number, verse: number, label: string) => {
      if (user) {
        const res = await fetch("/api/bookmarks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookCode, chapter, verse, label }),
        });
        if (res.ok) {
          const d = await res.json();
          setState((prev) => {
            if (d.removed) {
              return { ...prev, bookmarks: prev.bookmarks.filter((b) => b.id !== d.id) };
            }
            return { ...prev, bookmarks: [d.bookmark, ...prev.bookmarks] };
          });
          pushToast({
            kind: "info",
            title: d.removed ? "Bookmark removed" : "Verse bookmarked",
            subtitle: label,
          });
          return;
        }
      }
      applyGuestUpdate((prev) => {
        const exists = prev.bookmarks.find(
          (b) => b.bookCode === bookCode && b.chapter === chapter && b.verse === verse
        );
        if (exists) {
          window.setTimeout(() => pushToast({ kind: "info", title: "Bookmark removed", subtitle: label }), 0);
          return { ...prev, bookmarks: prev.bookmarks.filter((b) => b.id !== exists.id) };
        }
        window.setTimeout(() => pushToast({ kind: "info", title: "Verse bookmarked", subtitle: label }), 0);
        return {
          ...prev,
          bookmarks: [
            {
              id: `${bookCode}.${chapter}.${verse}`,
              bookCode,
              chapter,
              verse,
              label,
              createdAt: new Date().toISOString(),
            },
            ...prev.bookmarks,
          ],
        };
      }, false);
    },
    [user, applyGuestUpdate, pushToast]
  );

  const saveNote = useCallback(
    async (refKey: string, title: string, content: string, id?: string) => {
      if (user) {
        const res = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, refKey, title, content }),
        });
        if (res.ok) {
          const d = await res.json();
          setState((prev) => {
            const filtered = prev.notes.filter((n) => n.id !== d.note.id);
            return { ...prev, notes: [d.note, ...filtered] };
          });
          pushToast({ kind: "info", title: "Saved to Study Journal", subtitle: title });
          return;
        }
      }
      const noteId = id || `note-${Date.now()}`;
      const note = { id: noteId, refKey, title, content, updatedAt: new Date().toISOString() };
      applyGuestUpdate((prev) => ({
        ...prev,
        notes: [note, ...prev.notes.filter((n) => n.id !== noteId)],
      }));
      pushToast({ kind: "info", title: "Saved to Study Journal", subtitle: title });
    },
    [user, applyGuestUpdate, pushToast]
  );

  const deleteNote = useCallback(
    async (id: string) => {
      if (user) {
        await fetch(`/api/notes?id=${encodeURIComponent(id)}`, { method: "DELETE" });
        setState((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }));
        return;
      }
      applyGuestUpdate((prev) => ({ ...prev, notes: prev.notes.filter((n) => n.id !== id) }), false);
    },
    [user, applyGuestUpdate]
  );

  const recordReviewSession = useCallback(
    async (cardsReviewed: number, correctCount: number): Promise<number> => {
      if (cardsReviewed <= 0) return 0;
      const earned = Math.min(cardsReviewed * 15, 150);
      const bonusGrace = cardsReviewed >= 5;

      if (user) {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "complete_review", cardsReviewed, correctCount }),
        });
        if (res.ok) {
          const d = await res.json();
          if (d.state) setState(d.state);
          pushToast({
            kind: "xp",
            title: `Review Complete: +${earned} XP!`,
            subtitle: bonusGrace
              ? `${cardsReviewed} cards reviewed · +1 Grace Day earned.`
              : `${cardsReviewed} cards reviewed (${correctCount} recalled).`,
          });
          announceNewBadges(d.newBadges);
          return earned;
        }
      }

      const today = getTodayIso();
      applyGuestUpdate((prev) => {
        const streak = computeStreakUpdate(prev, today);
        const pillarXp = { ...prev.pillarXp };
        const half = Math.round(earned / 2);
        pillarXp.context = (pillarXp.context ?? 0) + half;
        pillarXp.languages = (pillarXp.languages ?? 0) + (earned - half);
        return {
          ...prev,
          ...streak,
          graceDays: bonusGrace ? Math.min(5, streak.graceDays + 1) : streak.graceDays,
          xp: prev.xp + earned,
          pillarXp,
        };
      });
      pushToast({
        kind: "xp",
        title: `Review Complete: +${earned} XP!`,
        subtitle: bonusGrace
          ? `${cardsReviewed} cards reviewed · +1 Grace Day earned.`
          : `${cardsReviewed} cards reviewed (${correctCount} recalled).`,
      });
      return earned;
    },
    [user, applyGuestUpdate, pushToast, announceNewBadges]
  );

  const resetGuestProgress = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_PROGRESS_STATE);
    pushToast({ kind: "info", title: "Local guest progress reset" });
  }, [pushToast]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ProgressContext.Provider
        value={{
          state,
          loaded,
          databaseConfigured,
          authSecretConfigured,
          googleAuthEnabled,
          user,
          refreshFromServer,
          setActiveTrack,
          completeLesson,
          claimGoal,
          toggleTopicComplete,
          toggleCategoryComplete,
          toggleEraComplete,
          unlockFieldGuideEntry,
          setWeeklyGoalDays,
          toggleBookmark,
          saveNote,
          deleteNote,
          recordReviewSession,
          resetGuestProgress,
        }}
      >
        {children}

        {/* Celebration Toast Stack */}
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto scholar-card shadow-lg p-3.5 flex items-start gap-3 border-l-4"
              style={{
                borderLeftColor:
                  t.kind === "level" || t.kind === "goal" || t.kind === "badge"
                    ? "var(--gold)"
                    : "var(--emerald)",
              }}
            >
              <div className="mt-0.5 shrink-0">
                {t.kind === "level" ? (
                  <Sparkles className="h-5 w-5 text-[var(--gold)]" />
                ) : t.kind === "badge" ? (
                  <Trophy className="h-5 w-5 text-[var(--gold)]" />
                ) : t.kind === "goal" ? (
                  <Award className="h-5 w-5 text-[var(--gold)]" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-[var(--emerald)]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{t.title}</p>
                {t.subtitle && <p className="text-xs text-[var(--ink-muted)] mt-0.5">{t.subtitle}</p>}
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </ProgressContext.Provider>
    </ThemeContext.Provider>
  );
}
