import Link from "next/link";
import { BookOpen, Compass, Sparkles } from "lucide-react";
import { BIBLE_CATEGORIES } from "@/data/categories";
import { getManifest } from "@/lib/bsb";

export default function CategoriesPage() {
  const manifest = getManifest();
  const byCode = new Map(manifest.books.map((b) => [b.code, b]));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--gold)] font-semibold">
          Genres & Divisions of Scripture
        </p>
        <h1 className="font-serif-scripture text-4xl font-semibold">
          Categorical Bible Studies
        </h1>
        <p className="text-[var(--ink-muted)] leading-relaxed">
          Understanding *what kind* of book you&apos;re reading transforms how you interpret it.
          Explore all 10 major biblical divisions—Law, Judges & Monarchy, Wisdom, Major & Minor
          Prophets, Gospels, Acts, and Epistles—with practical hermeneutic guides.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {BIBLE_CATEGORIES.map((cat) => (
          <div key={cat.id} className="scholar-card p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                  style={{
                    backgroundColor: cat.testament === "OT" ? "var(--primary)" : "var(--gold)",
                  }}
                >
                  {cat.testament === "OT" ? "Old Testament" : "New Testament"} · {cat.bookCodes.length}{" "}
                  {cat.bookCodes.length === 1 ? "book" : "books"}
                </span>
                <h2 className="font-serif-scripture text-2xl font-semibold mt-2">{cat.name}</h2>
                <p className="text-xs font-medium text-[var(--ink-muted)]">{cat.subtitle}</p>
              </div>
              <Compass className="h-5 w-5 text-[var(--gold)] shrink-0 mt-1" />
            </div>

            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{cat.description}</p>

            <div className="scholar-surface p-4 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> How to Read This Category Well
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] list-disc pl-4">
                {cat.hermeneuticTips.map((tip, i) => (
                  <li key={i} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cat.keyThemes.map((theme) => (
                <span
                  key={theme}
                  className="text-[11px] px-2 py-0.5 rounded bg-[var(--gold-soft)] text-[var(--gold)] font-medium"
                >
                  {theme}
                </span>
              ))}
            </div>

            <div className="pt-2 border-t border-[var(--border)]">
              <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold mb-2">
                Open Any Book in BSB Reader
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.bookCodes.map((code) => {
                  const meta = byCode.get(code);
                  return (
                    <Link
                      key={code}
                      href={`/bible/${code}/1`}
                      className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--gold)] transition inline-flex items-center gap-1"
                    >
                      <BookOpen className="h-3 w-3 text-[var(--gold)]" />
                      {meta?.name ?? code}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
