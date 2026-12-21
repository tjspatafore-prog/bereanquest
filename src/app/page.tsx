import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Compass,
  Languages,
  Layers,
  MapPin,
  Ruler,
  ScrollText,
} from "lucide-react";
import { TRACKS, LESSONS } from "@/data/tracks";
import { GOAL_PATHS } from "@/data/goals";
import { TOPICAL_STUDIES } from "@/data/topics";
import { HomeProgressCard } from "@/components/HomeProgressCard";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--gold-soft)] text-[var(--gold)] text-xs font-semibold tracking-wide">
            <Languages className="h-3.5 w-3.5" />
            Full 66-Book BSB + Hebrew & Greek Interlinear
          </div>
          <h1 className="font-serif-scripture text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight">
            Understand the Bible in its{" "}
            <span className="text-[var(--gold)] italic">story, language & world.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl">
            BereanQuest guides you from foundational stories to original-language exegesis—complete
            with difficulty tracks, chronological timelines, topical studies, ancient measurements,
            archaeology, XP, levels, and goal rewards.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/tracks" className="btn-primary px-6 py-3 text-sm inline-flex items-center gap-2">
              Explore Study Tracks <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/bible/GEN/1" className="btn-outline px-6 py-3 text-sm inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Open BSB Reader
            </Link>
            <Link href="/chronological" className="btn-outline px-6 py-3 text-sm inline-flex items-center gap-2">
              <Clock className="h-4 w-4" /> Chronological Timeline
            </Link>
          </div>
          <div className="flex flex-wrap gap-6 pt-2 text-xs text-[var(--ink-muted)]">
            <span><strong className="text-[var(--ink)]">66</strong> Books</span>
            <span><strong className="text-[var(--ink)]">31,102</strong> BSB Verses</span>
            <span><strong className="text-[var(--ink)]">13,800+</strong> Strong&apos;s Roots</span>
            <span><strong className="text-[var(--ink)]">{LESSONS.length}</strong> Guided Lessons</span>
            <span><strong className="text-[var(--ink)]">12</strong> Timeline Eras</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HomeProgressCard />
        </div>
      </section>

      {/* Four Difficulty Tracks */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
              Choose Your Pace
            </p>
            <h2 className="font-serif-scripture text-3xl font-semibold mt-1">
              Four Difficulty Study Tracks
            </h2>
          </div>
          <Link
            href="/tracks"
            className="text-sm font-medium text-[var(--primary)] dark:text-[var(--gold)] hover:underline inline-flex items-center gap-1"
          >
            Compare all tracks <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                      {track.badge}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {count} lessons
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif-scripture text-2xl font-semibold group-hover:text-[var(--gold)] transition">
                      {track.name}
                    </h3>
                    <p className="text-xs font-medium text-[var(--ink-muted)] mt-0.5">
                      {track.pacing}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                    {track.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold">
                  <span>{track.xpPerLessonRange}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--primary)] dark:text-[var(--gold)]">
                    Start <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Feature Pillars Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            href: "/chronological",
            icon: Clock,
            title: "Chronological Layout",
            desc: "Read Scripture in the order events actually unfolded—see Isaiah, Hosea & Micah side-by-side with kings and empires.",
          },
          {
            href: "/topics",
            icon: Compass,
            title: "Topical Studies",
            desc: "Trace Righteousness, the Blood, the Cross, Faith, Covenant & the Kingdom across both Testaments.",
          },
          {
            href: "/categories",
            icon: Layers,
            title: "Scripture Categories",
            desc: "Master the Law, Judges & Monarchy, Wisdom, Major & Minor Prophets, Gospels, and Epistles with genre guides.",
          },
          {
            href: "/reference",
            icon: Ruler,
            title: "Reference & Field Lab",
            desc: "Interactive cubits/denarii/watch-of-night converter, archaeology artifacts, geography elevations & Strong's vault.",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="scholar-surface p-5 hover:border-[var(--gold)] transition group space-y-2.5"
          >
            <item.icon className="h-6 w-6 text-[var(--gold)]" />
            <h3 className="font-serif-scripture text-xl font-semibold group-hover:text-[var(--gold)] transition">
              {item.title}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{item.desc}</p>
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
            <Link href="/dashboard" className="text-xs font-semibold text-[var(--primary)] dark:text-[var(--gold)] hover:underline">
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
              Topical Studies
            </h2>
          </div>
          <div className="space-y-2.5">
            {TOPICAL_STUDIES.slice(0, 5).map((topic) => (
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
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--ink-muted)] pt-1">
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Geography & Elevations</span>
            <span className="inline-flex items-center gap-1"><ScrollText className="h-3.5 w-3.5" /> Archaeology Cards</span>
          </div>
        </div>
      </section>
    </div>
  );
}
