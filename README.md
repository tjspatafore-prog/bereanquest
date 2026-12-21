# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **326 Live Guided Lessons** (modular architecture ready to grow to 1,025+)
  - **Beginner (`75 / 75` Live!)**: 10 Story Units walking from Genesis 1 through Revelation 21 in bite-sized (~10–20 verse) lessons with multi-part arcs (*7 Days of Creation*, *Fall*, *Noah*, *Joseph*, *Moses & Exodus*, *Samson*, *Samuel*, *3-part David & Goliath*, *Job*, *Esther*, *Psalms*, *Proverbs*, *Daniel & Lions' Den*, *Jonah*, *Gospels*, *Acts*, *Romans*, *Paul's Letters*, *John's Letters*, *Revelation*). Every lesson ends with a **"What We Learned About God's Character"** faith-foundation recap!
  - **Intermediate (`105 / 150` Live)**: 10 Units covering Torah & Leviticus laws, Judges & Kings, Prophets & Wisdom, Parables & Miracles, Acts & Epistles, plus *Wave 4* additions: Genesis-to-Conquest foundations (Ark cubits, Babel ziggurat, Bethel, Jabbok, Song of the Sea, Manna omer, 70 Elders, Rahab, 12 Stones, Shechem), Chronicles/Exile/Minor Prophets (Jehoshaphat, Dothan, Psalms 34/139, Proverbs 3, Fiery Furnace, Esther, Haggai, Zephaniah 3, Zechariah 4), and Acts/Letters (Ethiopian Official, Cornelius, Lydia/Philippi, Ephesus riot, Gal 5, Phil 4, Col 3, 1 Tim 6, Jas 1, 1 Pet 1).
  - **Advanced (`90 / 300` Live)**: 8 Units of deep prophetic, typological & theological synthesis across Pentateuch & OT Typology, Prophecy & Gospels, Early Church & New Creation, plus *Wave 4* additions: Covenant History/Kings/Poetry (Gen 15 & 22, Exod 33, Lev 16 scapegoat, Num 24 Deir Alla, 2 Sam 7, 1 Ki 8, Job 38, Psalms 8/16/72/118, Isa 7–8 & 55, Amos 9) and Deep Gospel/Epistle/Revelation synthesis (Matt 5 & 25, Mark 10:45, Luke 15, John 1:29 & 14, Rom 8, 1 Cor 11, Gal 4, Eph 4, 2 Thess 2, Heb 12, 1 Pet 3:15, Rev 4–5 & 7).
  - **Scholar (`56 / 500` Live)**: 6 Units of deep Hebrew, Aramaic & Koine Greek exegesis across Creation, Sinai, Prophets, Gospels & Epistles, plus *Wave 4* additions: Hebrew Lexicography & ANE context (`Ṣelem/Dǝmûṯ`, `ʿĒzer`, `Sǝgullāh`, `Kāpar`, `Nāḥam`, `Kānāp/Gōʾēl`, `Hāgāh`, `Tāmîm`, `Rēʾšîṯ`, `Heḇel`, `Naḥămû`, `ʾĀraś`, `ʾĔmûnāh`) and Advanced Greek Syntax (`Epiousios`, `Zygos/Chrēstos`, `Mathēteusate`, `Kecharitōmenē`, `Kalos Poimēn`, `Koinōnia`, `Prosagōgē`, `Metamorphoō`, `Aparchē`, `Prōtotokos`, `Hypostasis`, `Ho Ōn/Pantokratōr`).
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

1. Provision **any** PostgreSQL database (self-hosted Postgres, Docker, Railway, Render, DigitalOcean, Supabase, or Neon).
2. Set environment variables (see `.env.example`):
   ```env
   DATABASE_URL=postgres://user:pass@host:5432/bereanquest
   BETTER_AUTH_SECRET=<random-32-byte-base64url>
   BETTER_AUTH_URL=https://your-custom-domain.com
   NEXT_PUBLIC_APP_URL=https://your-custom-domain.com
   # Optional Google Sign-In:
   GOOGLE_CLIENT_ID=<from-google-cloud-console>
   GOOGLE_CLIENT_SECRET=<from-google-cloud-console>
   ```
3. In Google Cloud Console → *OAuth 2.0 Credentials*, add the authorized redirect URI:
   `https://your-custom-domain.com/api/auth/callback/google`
4. Push the database schema:
   ```bash
   npm run db:push
   ```
5. Start the server anywhere: `npm run build && npm run start`.

## Rebuilding the BSB Dataset

```bash
# Place bsb_tables.tsv in data/raw/bsb_tables.tsv, then:
npm run data:bsb
```

## Scripture Attribution

Scripture text and Hebrew/Aramaic/Greek interlinear alignments come from the **Berean Standard Bible (BSB)** (`https://bereanbible.com/bsb_tables.tsv`), dedicated to the **Public Domain** (CC0 equivalent) for unlimited free use and distribution.
