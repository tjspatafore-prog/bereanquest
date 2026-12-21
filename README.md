# BereanQuest

A full-featured Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Neon Postgres**, **Better Auth**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

## Features

- **4 Difficulty Study Tracks (22 Guided Lessons)**
  - **Beginner**: Curated landmark chapters (*Creation*, *Abraham*, *Saul & David in 1 Samuel 16–17*, *Psalm 23*, *John 3*, *Romans 8*)
  - **Intermediate**: Covenant, Law & context (*Passover*, *Major Laws of Leviticus 16 & 19*, *Deborah*, *Elijah on Carmel*, *Sermon on the Mount*, *Ephesians 2*)
  - **Advanced**: Prophecy & cross-testament links (*Isaiah 53*, *Daniel 7*, *Jonah*, *Hebrews 9*, *Romans 3*)
  - **Scholar**: Original-language exegesis (*Bārāʾ & Tōhū wā-Bōhū*, *Ḥesed & ʾĕmeṯ*, *Logos Prologue*, *Hilastērion & Dikaiosynē*, *New Creation Temple-City*)
- **Full 66-Book BSB Reader & Search** (`31,102` verses, `13,876` Strong's Hebrew/Aramaic/Greek entries)
  - Instant offline-ready full-text search & Strong's lexicon lookup
  - Clickable word-by-word interlinear inspector drawer showing original script, transliteration, gloss, morphology, occurrence count, and sample verses
  - Verse bookmarking and inline study note capture
- **Chronological Timeline**: 12 eras in historical sequence showing overlapping prophets, kings, empires, and harmonized readings
- **Topical Studies**: Deep threads tracing *Righteousness*, *The Blood & Atonement*, *The Cross*, *Faith*, *Covenant & Chesed*, and *The Kingdom of God*
- **Categorical Studies**: 10 biblical divisions with genre guides, hermeneutic tips, and direct book links
- **Reference Lab & Field Guide**:
  - Interactive Biblical Weights, Measures, Currency & Time converter (cubits, spans, stadia, shekels, talents, denarii, Jewish hours, Roman night watches)
  - Archaeology & Geography cards with unlock tracking
  - Hebrew & Greek Word Vault
- **Gamification & Persistence**
  - 10 Scholarly Levels (`Seeker` → `Master Scholar`), 8-Pillar Mastery breakdown, Grace-Friendly Streaks, and 6 Goal Paths with bonus XP & badges
  - Seamless **dual persistence**: cloud sync via Neon Postgres + Better Auth when configured, and instant local-storage guest preview out of the box

## Local Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — all 66 books, interlinear tools, lessons, quizzes, goals, and journal work immediately in local guest mode even before connecting Postgres!

### Connecting Neon Postgres & Better Auth (Cloud Accounts)

1. Deploy this repository to **Vercel**.
2. In your Vercel project, go to **Storage / Marketplace → Neon** and attach a Postgres database (auto-provisions `DATABASE_URL`).
3. Add `BETTER_AUTH_SECRET` in Vercel Environment Variables:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
   ```
4. Set `BETTER_AUTH_URL` to your production domain (leave unset on Preview deployments so Better Auth infers the preview host).
5. Pull env vars locally and push the Drizzle schema:
   ```bash
   vercel env pull .env.local
   npm run db:push
   ```

### Rebuilding the BSB Dataset

The compiled JSON dataset lives in `data/bsb/` (~15 MB total, git-committed for zero-latency Vercel builds). To regenerate it from the official Berean Bible TSV table:

```bash
# Place bsb_tables.tsv in data/raw/bsb_tables.tsv, then:
npm run data:bsb
```

## Scripture Attribution

Scripture text and Hebrew/Aramaic/Greek interlinear alignments are sourced from the **Berean Standard Bible (BSB)** (`https://bereanbible.com/bsb_tables.tsv`), dedicated to the **Public Domain** (CC0 equivalent) for unlimited free use and distribution.

## Custom Observability Metrics

Server API routes emit low-cardinality Vercel Custom Metrics via `@vercel/functions`:
- `bereanquest.bible.chapter_ms` (`outcome`, `mode`)
- `bereanquest.bible.search_ms` (`outcome`, `mode`)
- `bereanquest.lesson.completed` (`outcome`, `track`)
- `bereanquest.progress.sync` (`outcome`, `mode`)
- `bereanquest.journal.saved` (`outcome`)
