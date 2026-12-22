# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **1,025 Live Guided Lessons (All 4 Tracks 100% Complete!)**
  - **Beginner (`75 / 75` Complete!)**: 10 Story Units walking from Genesis 1 through Revelation 21 in bite-sized (~10–20 verse) lessons with multi-part arcs (*7 Days of Creation*, *Fall*, *Noah*, *Joseph*, *Moses & Exodus*, *Samson*, *Samuel*, *3-part David & Goliath*, *Job*, *Esther*, *Psalms*, *Proverbs*, *Daniel & Lions' Den*, *Jonah*, *Gospels*, *Acts*, *Romans*, *Paul's Letters*, *John's Letters*, *Revelation*). Every lesson ends with a **"What We Learned About God's Character"** faith-foundation recap!
  - **Intermediate (`150 / 150` Complete!)**: 14 complete Units bridging Torah, Leviticus, Wilderness (Water/Rock, Jethro, Lev 19, Deut 8), Conquest & Judges (Caleb, Manoah, Ebenezer, Jonathan, Abigail, Ark to Zion, Zarephath, Widow's Oil), Chronicles/Exile/Psalms/Wisdom (1 Chron 29, Ezra 7:10, Psalms 1/19/27/34/42/46/63/84/90/91/103/119/121/139, Proverbs 3/8/15/18/31, Song 8, Jer 29, Nahum, Haggai, Zeph 3, Zech 4), Gospels in 3D (parables, miracles, healing, encounters), and Acts through Jude!
  - **Advanced (`300 / 300` Complete!)**: 22 complete Units spanning deep Torah & Sanctuary Cosmology, Conquest/Monarchy/Temple & Chronicles, Wisdom/Lament/Psalter Architecture, Major & Minor Prophets, Synoptic & Johannine Kingdom Christology, Acts & Pauline Ethics, Hermeneutics/Biblical Theology/Intertestamental World (typology, genres, prophetic foreshortening, suzerain treaties, temple cosmology, priesthood, kingship, Second Exodus, Jubilee, Gentile mission, LXX, honor/shame, divine council, canon), General Epistles, all of Revelation, Cross-Canonical Synthesis, and the 300-Lesson Unbroken-Thread Capstone!
  - **Scholar (`500 / 500` Complete!)**: 25 complete Units of original-language Hebrew, Aramaic & Koine Greek exegesis from Genesis 1:1 (*Bǝrēʾšîṯ*) through Revelation 22:21 (*Erchou, Kyrie Iēsou!*): Pentateuch & Historical Hebrew narrative/ritual syntax, Psalter poetics & structure, Wisdom/Isaiah/Jeremiah/Ezekiel/Aramaic Daniel/Twelve Minor Prophets, Synoptic Gospels Greek syntax & redaction, Johannine literature & Acts, Romans through Philemon Pauline Greek exegesis, Pastoral & General Epistles, Revelation exegesis & textual criticism (*P115 616/666, echōmen/echomen, Colwell's Rule, Granville Sharp's Rule*), and cross-canonical Hebrew–Greek synthesis culminating in the 500-Lesson Grand Capstone (`1,025 / 1,025 Complete!`).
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
