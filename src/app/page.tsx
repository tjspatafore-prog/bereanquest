import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  Compass,
  Heart,
  Layers,
  MapPin,
  Ruler,
  ScrollText,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import { TRACKS, LESSONS } from "@/data/tracks";
import { GOAL_PATHS } from "@/data/goals";
import { TOPICAL_STUDIES } from "@/data/topics";
import { HomeProgressCard } from "@/components/HomeProgressCard";
import { HomeTodayHub } from "@/components/HomeTodayHub";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Today's Quest Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <HomeTodayHub />
        </div>
        <div className="lg:col-span-5">
          <HomeProgressCard />
        </div>
      </section>

      {/* Daily Academy Pillars (Warm Student-First Entry Points) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            href: "/devotional",
            icon: Sun,
            eyebrow: "2 Min Daily",
            title: "Morning Spark",
            desc: "One anchor verse with audio, God's heart today, and a 1-sentence guided prayer.",
          },
          {
            href: "/codex",
            icon: Sparkles,
            eyebrow: "Collectible Cards",
            title: "Who God Is Codex",
            desc: "Unlock 30 character cards—Running Father, Shield, Healer, Promise-Keeper—as you read.",
          },
          {
            href: "/journal",
            icon: Heart,
            eyebrow: "Joshua 4",
            title: "My Stones Journal",
            desc: "Keep reflections, highlights, bookmarked verses, and answered prayers all in one safe place.",
          },
          {
            href: "/crews",
            icon: Users,
            eyebrow: "Camp to Home",
            title: "Camp Crews",
            desc: "Join your cabin or youth group with safe, 1-tap preset encouragements—zero open chat.",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="scholar-card p-5 hover:border-[var(--gold)] transition group space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <item.icon className="h-5 w-5 text-[var(--gold)]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                  {item.eyebrow}
                </span>
              </div>
              <h3 className="font-serif-scripture text-xl font-semibold group-hover:text-[var(--gold)] transition">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                {item.desc}
              </p>
            </div>
            <div className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] inline-flex items-center gap-1 pt-2">
              Open <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </section>

      {/* Five Study Tracks */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
              Every Level Welcome
            </p>
            <h2 className="font-serif-scripture text-3xl font-semibold mt-1">
              Five Study Tracks
            </h2>
          </div>
          <Link
            href="/tracks"
            className="text-sm font-medium text-[var(--primary)] dark:text-[var(--gold)] hover:underline inline-flex items-center gap-1"
          >
            Compare all tracks <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {TRACKS.map((track) => {
            const count = LESSONS.filter((l) => l.track === track.id).length;
            return (
              <Link
                key={track.id}
                href={`/tracks/${track.id}`}
                className="scholar-card p-5 flex flex-col justify-between hover:border-[var(--gold)] transition group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: track.color }}
                    >
                      {count} quests
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif-scripture text-xl font-semibold group-hover:text-[var(--gold)] transition">
                      {track.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[var(--ink-muted)] mt-0.5">
                      {track.xpPerLessonRange}
                    </p>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed line-clamp-4">
                    {track.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--ink-muted)] truncate">{track.badge}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--primary)] dark:text-[var(--gold)] shrink-0">
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Deep Scholar & Exploration Library */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            href: "/chronological",
            icon: Clock,
            title: "Chronological Timeline",
            desc: "Read Scripture in the order events actually unfolded—12 eras side-by-side.",
          },
          {
            href: "/topics",
            icon: Compass,
            title: "Topical Studies",
            desc: "Trace Righteousness, the Blood, the Cross, Faith, Covenant & the Kingdom.",
          },
          {
            href: "/categories",
            icon: Layers,
            title: "Scripture Categories",
            desc: "Master Law, Judges, Wisdom, Prophets, Gospels, and Epistles with genre guides.",
          },
          {
            href: "/reference",
            icon: Ruler,
            title: "Reference & Field Lab",
            desc: "Cubits, denarii, night watches, archaeology artifacts & Strong's vault.",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="scholar-surface p-5 hover:border-[var(--gold)] transition group space-y-2.5"
          >
            <item.icon className="h-5 w-5 text-[var(--gold)]" />
            <h3 className="font-serif-scripture text-lg font-semibold group-hover:text-[var(--gold)] transition">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">{item.desc}</p>
          </Link>
        ))}
      </section>

      {/* Goal Paths & Topical Highlights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
                Extra Rewards
              </p>
              <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold mt-0.5">
                Featured Goal Paths
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline"
            >
              View all goals →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {GOAL_PATHS.slice(0, 4).map((goal) => (
              <Link
                key={goal.id}
                href={goal.href}
                className="scholar-card p-4 hover:border-[var(--gold)] transition space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
                    <Award className="h-3.5 w-3.5" /> +{goal.bonusXp} XP Bonus
                  </span>
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    {goal.requiredIds.length} steps
                  </span>
                </div>
                <h3 className="font-semibold text-sm">{goal.title}</h3>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{goal.description}</p>
                <div className="text-[11px] font-medium pt-1 text-[var(--primary)] dark:text-[var(--gold)]">
                  Badge: {goal.badgeName}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
              Deep Threads
            </p>
            <h2 className="font-serif-scripture text-2xl sm:text-3xl font-semibold mt-0.5">
              Topical Studies &amp; Phanerosis
            </h2>
          </div>
          <div className="space-y-2.5">
            {TOPICAL_STUDIES.slice(0, 4).map((topic) => (
              <Link
                key={topic.id}
                href={`/topics/${topic.slug}`}
                className="scholar-card px-4 py-3 flex items-center justify-between gap-3 hover:border-[var(--gold)] transition"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm">{topic.title}</div>
                  <div className="text-xs text-[var(--ink-muted)] truncate">{topic.subtitle}</div>
                </div>
                <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)]">
                  +{topic.xpReward} XP
                </span>
              </Link>
            ))}
            <Link
              href="/phanerosis"
              className="scholar-card px-4 py-3 flex items-center justify-between gap-3 border-[var(--gold)]/50 bg-[var(--gold-soft)]/35 hover:border-[var(--gold)] transition"
            >
              <div className="min-w-0">
                <div className="font-semibold text-sm">Phanerosis Deep Unveilings</div>
                <div className="text-xs text-[var(--ink-muted)] truncate">
                  Embedded live Hebrew, Aramaic &amp; Greek discovery engine
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--gold)] shrink-0" />
            </Link>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--ink-muted)] pt-1">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Geography &amp; Elevations
            </span>
            <span className="inline-flex items-center gap-1">
              <ScrollText className="h-3.5 w-3.5" /> Archaeology Cards
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
