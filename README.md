# BereanQuest

A portable, self-contained Bible learning platform built with **Next.js 16 (App Router, TypeScript, Tailwind CSS)**, **Drizzle ORM + Standard PostgreSQL (`pg`)**, **Better Auth (Email/Password + Google OAuth)**, and the complete **66-book public-domain Berean Standard Bible (BSB)** with clickable **Hebrew, Aramaic, and Greek Strong's interlinear data**.

Works seamlessly on **Vercel** AND moves cleanly to **any custom domain or self-hosted server** (Docker, VPS, Coolify, Railway, Render, DigitalOcean) with zero vendor lock-in!

## Highlights

- **526 Live Guided Lessons** (modular architecture scaling toward 1,025+!)
  - **Beginner (`75 / 75` Complete!)**: 10 Story Units walking from Genesis 1 through Revelation 21 in bite-sized (~10–20 verse) lessons with multi-part arcs (*7 Days of Creation*, *Fall*, *Noah*, *Joseph*, *Moses & Exodus*, *Samson*, *Samuel*, *3-part David & Goliath*, *Job*, *Esther*, *Psalms*, *Proverbs*, *Daniel & Lions' Den*, *Jonah*, *Gospels*, *Acts*, *Romans*, *Paul's Letters*, *John's Letters*, *Revelation*). Every lesson ends with a **"What We Learned About God's Character"** faith-foundation recap!
  - **Intermediate (`150 / 150` Complete!)**: 14 complete Units bridging Torah, Leviticus, Wilderness (Water/Rock, Jethro, Lev 19, Deut 8), Conquest & Judges (Caleb, Manoah, Ebenezer, Jonathan, Abigail, Ark to Zion, Zarephath, Widow's Oil), Chronicles/Exile/Psalms/Wisdom (1 Chron 29, Ezra 7:10, Psalms 1/19/27/34/42/46/63/84/90/91/103/119/121/139, Proverbs 3/8/15/18/31, Song 8, Jer 29, Nahum, Haggai, Zeph 3, Zech 4), Gospels in 3D (parables, miracles, healing, encounters), and Acts through Jude!
  - **Advanced (`180 / 300` Live — 60%!)**: 14 Units spanning deep Pentateuch/Covenants/Historical Theology (Cain & Abel, Noahic, Abrahamic, Mamre, Plagues vs. Egypt's Gods, 5 Offerings, Deut 17/32, Judges Spiral, 1 Sam 8, Jeroboam's Calves, Samaria 722 BC, Ezra/Neh), Wisdom & Prophetic Synthesis (Job 1/38, Psalms 2/8/16/22/45/72/73/89/110/118/137–138, Eccl 12, Isa 2/7–8/9/25/55/61, Jer 7, Ezek 1/10/34/47, Obadiah, Micah 5, Amos 9, Mal 4), Synoptic & Johannine Theology, Acts & Pauline Architecture, Pastoral/General Epistles, and a complete 15-lesson Apocalypse unit decoding Revelation 2–22 + Canonical Capstone!
  - **Scholar (`121 / 500` Live)**: 9 Units of original-language Hebrew, Aramaic & Koine Greek exegesis across Torah & Historical Hebrew (`Nepeš Ḥayyāh`, `Rōḇēṣ`, `Bārak`, `Yirʾeh`, `Ḥāšaḇ`, `Pāsaḥ`, `ʿĀz Yāšîr`, `Miškān/Šākan`, `Pānîm`, `Qādōš`, `Dǝrôr/Yôḇēl`, `Sālaḥ`, `Ḥāšaq`, `Gēr`, `Haṣ-Ṣûr`, `Ḥāzaq`, `YHWH-Šālôm`, `Lēḇāḇ`, `ʿÔlām`, `Qôl Dǝmāmāh`, `Kānaʿ`, `Dāraš`, `Mǝpōrāš`, `Tām/Bēraḵ`, `Niḥam`), Psalms/Wisdom/Prophets (`Naššəqû-Bar`, `Mē-ʾĔlōhîm`, `Ḥāsîḏ/Šaḥaṯ`, `Kāʾărî/Kārû`, `Selāh`, `Māʿôn`, `Raḥămîm`, `Nǝʾum`, `Psalm 119`, `Niplēʾṯî`, `ʾĀmôn`, `ʾĒšeṯ Ḥayil`, `ʿAlmāh`, `ʾĒl Gibbôr`, `Yazzeh`, `Bāśar/Peʾēr`, `Ezek 36`, `Aramaic ʾEḇen`, `Šāpaḵ`, `Dāqar`), and Intensive NT Greek (`Makarioi`, `Petros/Petra`, `Schizō/Euthys`, `Lytron/Anti`, `Eudokias`, `Splagchnizomai`, `Diermēneuō`, `Monogenēs/Exēgēsomai`, `Trōgō`, `Egō Eimi`, `Monai`, `Hagiazō`, `Agapaō/Phileō`, `Martyres`, `Logizomai × 11`, `Hypernikaō`, `1 Cor 15 Creed`, `Katoptrizomai`, `Granville Sharp Titus 2:13`, `Sabbatismos`)!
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
