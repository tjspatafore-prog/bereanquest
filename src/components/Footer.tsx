import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/60 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 font-serif-scripture text-lg font-semibold mb-2">
            <BookOpen className="h-5 w-5 text-[var(--gold)]" />
            BereanQuest
          </div>
          <p className="text-[var(--ink-muted)] leading-relaxed">
            “Now the Bereans were more noble-minded than the Thessalonians, for they received the
            message with great eagerness and examined the Scriptures every day.” — Acts 17:11 (BSB)
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <p className="font-semibold text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-2">
              Study Paths
            </p>
            <Link href="/tracks" className="block hover:text-[var(--gold)]">Difficulty Tracks</Link>
            <Link href="/chronological" className="block hover:text-[var(--gold)]">Chronological Timeline</Link>
            <Link href="/topics" className="block hover:text-[var(--gold)]">Topical Studies</Link>
            <Link href="/categories" className="block hover:text-[var(--gold)]">Scripture Categories</Link>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-xs uppercase tracking-wider text-[var(--ink-muted)] mb-2">
              Tools
            </p>
            <Link href="/bible" className="block hover:text-[var(--gold)]">66-Book BSB Reader</Link>
            <Link href="/reference" className="block hover:text-[var(--gold)]">Reference Lab</Link>
            <Link href="/journal" className="block hover:text-[var(--gold)]">Study Journal</Link>
            <Link href="/dashboard" className="block hover:text-[var(--gold)]">Dashboard & Goals</Link>
          </div>
        </div>
        <div className="text-xs text-[var(--ink-muted)] leading-relaxed">
          <p className="font-semibold text-[var(--ink)] mb-1">Scripture Attribution</p>
          <p>
            Scripture quotations and Hebrew/Aramaic/Greek interlinear alignments are sourced from the{" "}
            <strong className="text-[var(--ink)]">Berean Standard Bible (BSB)</strong> — dedicated
            to the Public Domain (CC0 equivalent) for unlimited, free study and distribution.
          </p>
        </div>
      </div>
    </footer>
  );
}
