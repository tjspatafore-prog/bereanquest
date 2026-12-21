# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **166 Live Guided Lessons** (modular architecture ready to grow to 1,025+)
  - **Beginner (`75 / 75` Live!)**: 10 Story Units walking from Genesis 1 through Revelation 21 in bite-sized (~10–20 verse) lessons with multi-part arcs (*7 Days of Creation*, *Fall*, *Noah*, *Joseph*, *Moses & Exodus*, *Samson*, *Samuel*, *3-part David & Goliath*, *Job*, *Esther*, *Psalms*, *Proverbs*, *Daniel & Lions' Den*, *Jonah*, *Gospels*, *Acts*, *Romans*, *Paul's Letters*, *John's Letters*, *Revelation*). Every lesson ends with a **"What We Learned About God's Character"** faith-foundation recap!
  - **Intermediate (`45 / 150` Live)**: Expanded Torah & Leviticus laws (Tabernacle, Golden Calf, Kosher/Clean laws, Jubilee, Bronze Serpent, Cities of Refuge, Shema), Judges & Kings (Gideon, Ruth, Hannah's Song, En-Gedi, Mephibosheth, Psalm 51, Solomon, Elijah, Elisha & Naaman), Prophets & Wisdom (Hezekiah, Josiah, Psalm 1, Ecclesiastes 3, Amos, Micah, Hosea, Ezra, Malachi), and Gospels & Acts (Woman at the Well, Centurion, Good Samaritan, Transfiguration, Widow's Mite, Zacchaeus, Foot Washing, Emmaus, Stephen, Jerusalem Council, Areopagus, Ephesians 2).
  - **Advanced (`36 / 300` Live)**: Deep prophetic & theological synthesis across Isaiah 11/40/53, Jeremiah 31, Ezekiel 36/37, Daniel 2/7, Jonah, Joel 2, Habakkuk, Zechariah 9/12, Matthew 1, Temple Cleansing, AD 70 Olivet Discourse, John 6/10/15/17, Romans 3/4/5/11, 1 Cor 15, 2 Cor 3, Gal 3, Eph 6, Col 1, Hebrews 4/7/9/11, James 2, 1 Peter 2, and Revelation 1/12.
  - **Scholar (`10 / 500` Target)**: Hebrew & Greek exegesis (*Bārāʾ*, *Ḥesed*, Ketef Hinnom Aaronic Blessing, Isaiah 6 *Qādōš*, *Logos*, *Hilastērion*, *Kenosis*, *Katallagē*, *Charaktēr*, New Creation Temple-City).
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
