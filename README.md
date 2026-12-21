# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **241 Live Guided Lessons** (modular architecture ready to grow to 1,025+)
  - **Beginner (`75 / 75` Live!)**: 10 Story Units walking from Genesis 1 through Revelation 21 in bite-sized (~10–20 verse) lessons with multi-part arcs (*7 Days of Creation*, *Fall*, *Noah*, *Joseph*, *Moses & Exodus*, *Samson*, *Samuel*, *3-part David & Goliath*, *Job*, *Esther*, *Psalms*, *Proverbs*, *Daniel & Lions' Den*, *Jonah*, *Gospels*, *Acts*, *Romans*, *Paul's Letters*, *John's Letters*, *Revelation*). Every lesson ends with a **"What We Learned About God's Character"** faith-foundation recap!
  - **Intermediate (`75 / 150` Live)**: Expanded Torah & Leviticus laws, Judges & Kings, Prophets & Wisdom (Psalms 19/46/90/103/121, Proverbs 8/15/18/31, Job 19, Lamentations 3), Jesus' Parables & Miracles in Context (Sower, Unforgiving Servant / 10,000 Talents, Vineyard Workers, Rich Man & Lazarus, Pharisee & Tax Collector, Cana, Lazarus, Bartimaeus, Bethesda, Peter Restored), and Paul's Letters & NT Living (Noble-Minded Bereans, Shipwreck & 20 Fathoms, Romans 12, 1 Cor 12, 2 Cor 12, Philippians 3, 1 Thess 4, 2 Tim 3, Philemon, James 3).
  - **Advanced (`60 / 300` Live)**: Deep prophetic, typological & theological synthesis across Pentateuch & OT Typology (Melchizedek, Scepter of Judah, Sinai Covenant Meal, Seven Feasts, Prophet Like Moses, Circumcised Heart, Psalms 2/22/110, Isaiah 9, Ezekiel 47, Daniel 9), Prophecy & Gospels (Isaiah 11/40/53, Jeremiah 31, Ezekiel 36/37, Daniel 2/7, Jonah, Joel 2, Habakkuk, Zechariah 9/12, Luke 4 Nazareth Manifesto, Caesarea Philippi, Olivet AD 70, John 6/10/15/17), and Early Church Mission, Ethics & New Creation (Acts 1:8, Romans 3–8/11, 1 Cor 1/15, 2 Cor 3/4, Gal 3, Eph 1/6, Col 1/2, Hebrews 4/7/9/11, James 2, 1 Peter 2, 2 Peter 3, 1 John 3, Revelation 1/12/22).
  - **Scholar (`31 / 500` Live)**: Deep Hebrew, Aramaic & Koine Greek exegesis across *Bārāʾ*, *Ḥesed*, Ketef Hinnom, *Qādōš*, *Zeraʿ/Šûp*, *Heʾĕmîn/Ḥāšaḇ*, *ʾEhyeh/YHWH*, *ʾEḥād/Mǝʾōd*, *Ṣalmāweṯ/Rādap*, Psalm 51 sin triad, *ʾĀšām/Nāśāʾ*, *Kāraṯ Bǝrîṯ*, Aramaic *Bar ʾĕnāš*, *Mišpāṭ/Ḥesed*, *Logos*, *Plēroō/Katalyō*, *Anōthen/Pneuma*, *Tetelestai*, *Eugenesteroi/Anakrinō*, *Dynamis*, *Hilastērion*, *Ouden Katakrima*, *Agapē* 15 verbs, *Synestaurōmai*, *Kenosis*, *Katallagē*, *Poiēma*, *Charaktēr*, *Theopneustos*, *Hilasmos*, and New Creation Temple-City.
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
