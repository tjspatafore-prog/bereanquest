# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **1,055 Total Playable Lessons (`992` Active Chronological + `63` Full-XP Archive Bonus Lessons)**
  - **Every single track flows chronologically from Genesis 1:1 through Revelation 22:21** across clean Biblical Eras (including Job in the Patriarchal Era, Psalm 90 in the Wilderness, Ruth in the Judges Era, Jonah before Daniel, Esther in Persian Return, a **"Between the Testaments"** bridge leading into the harmonized Life of Christ Gospels, and Acts + Epistles in historical order):
  - **Beginner (`84` Chronological)**: Warm stories and God's Character recaps across 12 Chronological Eras from Creation through Revelation 22 (with expanded Prophets, Post-Exilic Return, and Revelation stories; Strong's IDs simplified on Beginner cards & PDFs).
  - **Intermediate (`157` Chronological)**: Basic revelation, covenant foundations, Leviticus laws, Judges, Monarchy, Prophets, expanded Exile hope (Jer 31, Ezk 37, Dan 9), a 2-lesson **Between the Testaments** bridge, Gospels, and Early Church.
  - **Advanced (`303` Chronological)**: Deep theology, cosmic temple cosmology, typology, prophecy, apocalyptic architecture, a 2-lesson **Between the Testaments** bridge, and Era 13 Cross-Canonical Synthesis.
  - **Scholar (`448` Chronological)**: Slow-paced, measured original-language Hebrew, Aramaic & Koine Greek exegesis opening with Genesis 1:1 (*Bǝrēʾšîṯ*, direct-object marker *ʾēṯ*, *ʾôṯ*, and canonical echoes), *Tōhû wā-Ḇōhû*, Days of Creation, Eden's Sanctuary, Fall & Curse, Genesis 5's ten names & 969-year chronology, Noah's *Tēḇāh* Ark & *Kōper* pitch, through Revelation 22:21.
  - **Lesson Archive (`/archive` — `63` Bonus XP Lessons)**: Superseded and merged duplicate/alternate-angle lessons preserved so students can still complete every single one for full XP, quizzes, streaks, and badges toward Level 100.
- **100 Progressive Levels & 22 Achievement Badges**
  - Level XP increases progressively from Level 1 (`Seeker I`) all the way to **Level 100 (`Grand Berean Scholar`)**.
  - Auto-awarded badges with bonus XP for streaks (`3–100 days`), daily study bursts (`2/5/10 lessons in one day`), lesson milestones, perfect quizzes, Topical Studies, Categorical Studies, Chronological Eras, and Journal Notes!
- **Full 66-Book BSB Reader & Search** (`31,102` verses, `13,876` Strong's Hebrew/Aramaic/Greek entries)
- **Chronological Timeline (12 Eras)**, **Topical Studies (6)**, **Categorical Studies (10, XP-enabled)**, **Reference Lab** (cubits/denarii/watches converter, archaeology & geography atlas, Strong's vault), and **Study Journal & Bookmarks**.

## Local Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — works immediately in local guest mode even without a database!

## Portable PostgreSQL + Google Sign-In (Any Host or Custom Domain)

Because BereanQuest uses **standard `pg` + Drizzle ORM + Better Auth** (not tied to Neon), you can host it anywhere:

1. Provision **any** PostgreSQL database (Supabase, Prisma Postgres, Railway, Render, DigitalOcean, self-hosted Postgres, or Docker).
2. Set environment variables (see `.env.example`):
   ```env
   DATABASE_URL=postgres://user:pass@host:5432/bereanquest
   # (POSTGRES_URL / DATABASE_URL_POOLED set by Vercel Marketplace integrations are also auto-detected!)
   BETTER_AUTH_SECRET=<random-32-byte-base64url>
   # Set BETTER_AUTH_URL to your custom domain when self-hosting; leave unset on Vercel previews.
   BETTER_AUTH_URL=https://your-custom-domain.com
   NEXT_PUBLIC_APP_URL=https://your-custom-domain.com
   # Optional Google Sign-In:
   GOOGLE_CLIENT_ID=<from-google-cloud-console>
   GOOGLE_CLIENT_SECRET=<from-google-cloud-console>
   ```
3. In Google Cloud Console → *OAuth 2.0 Credentials*, add the authorized redirect URI:
   `https://your-custom-domain.com/api/auth/callback/google`
4. Tables initialize **automatically** on the very first request with SSL handled for cloud poolers! (You can also run `npm run db:push` optionally for manual CLI schema pushes.)
5. Start the server anywhere: `npm run build && npm run start`.

## Rebuilding the BSB Dataset

```bash
# Place bsb_tables.tsv in data/raw/bsb_tables.tsv, then:
npm run data:bsb
```

## Scripture Attribution

Scripture text and Hebrew/Aramaic/Greek interlinear alignments come from the **Berean Standard Bible (BSB)** (`https://bereanbible.com/bsb_tables.tsv`), dedicated to the **Public Domain** (CC0 equivalent) for unlimited free use and distribution.
