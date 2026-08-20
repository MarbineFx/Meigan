# Lóng — Mandarin Learning App

A polished, mobile-first Mandarin learning prototype built for GitHub Pages with optional Supabase authentication + cloud progress.

## What already works

- Premium landing page
- Sign up / login UI
- Guest mode with local saved progress
- Optional Supabase email/password authentication
- Cloud progress sync with Supabase
- Mandarin learning dashboard
- XP, streak, daily goal, level and lesson progression
- Interactive first lesson
- Listening exercises using browser Chinese speech synthesis
- Tone Lab
- Sentence building
- Pinyin typing exercise
- Conversation exercise
- Speak Mode using browser speech recognition when available
- Smart review screen
- Practice modes
- Achievement/profile page
- Responsive mobile app navigation

## Run locally

Because it is plain HTML/CSS/JS, you can open `index.html`, but a local server is better:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Add real accounts + cloud progress

1. Create a project at Supabase.
2. Open the Supabase SQL Editor and run `schema.sql`.
3. In Supabase > Authentication > Providers, make sure Email is enabled.
4. Open `config.js` and paste your Project URL and anon/public key:

```js
window.LONG_CONFIG = {
  SUPABASE_URL: "https://YOUR_PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "YOUR_ANON_KEY"
};
```

Do **not** put a Supabase service-role key in this frontend. The anon/public key is the correct browser key.

## Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files in this folder to the repository root.
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)`.
6. Save.

GitHub will give you a public URL for the app.

## Recommended next production upgrades

- Replace browser text-to-speech with high-quality native Mandarin audio recordings.
- Add a proper lesson/content database instead of hardcoded lesson data.
- Add spaced-repetition scheduling (SM-2/FSRS-style queue).
- Add HSK 1–6 curriculum mapping.
- Add tone-pair training and pronunciation scoring.
- Add stroke-order animations and handwriting practice.
- Add conversation worlds (restaurant, taxi, airport, university, business).
- Add server-side AI conversation feedback through a protected backend/edge function.
- Add PWA manifest + offline lesson cache.
- Add analytics, error monitoring and content authoring tools.

## File structure

- `index.html` — app shell/templates
- `styles.css` — full responsive UI
- `app.js` — app state, lessons, auth, progress and interactions
- `config.js` — Supabase public config
- `schema.sql` — progress database + RLS policies
