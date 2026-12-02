# A Little Lily for You ♡

A small interactive apology letter with a white-lily theme. It's built with React, TypeScript and Vite, every illustration is SVG/CSS, and there's no backend.

**The flow:** envelope with a lily → letter, one paragraph per page → a lily you bloom → a nervous little lily with a face → final page with a virtual hug.

---

## Run it locally

Requires [Node.js](https://nodejs.org) 20.19+ (LTS recommended).

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

```powershell
npm run build     # type-check + production build into dist/
npm run preview   # serve the built site at http://localhost:4173
```

> Dev-only shortcut: `http://localhost:5173/?scene=bloom` (also `letter`, `surprise`, `final`) jumps straight to a scene. It doesn't exist in the built site.

---

## Edit the words

All text lives in **`src/config/letter.ts`**:

- `letter`: the apology letter. One string per paragraph, and each string becomes one page ("Bagian X dari Y"). The page count follows the array length.
- `opening`, `bloom`, `surprise`, `finale`: the other lines and button labels.
- `music`: optional background-music settings (see below).

The letter is rendered with `white-space: pre-wrap`, so spacing, punctuation and emoticons appear exactly as typed.

---

## Music

- Music starts automatically when **"Buka suratnya"** is tapped (browsers block sound before a tap, so it can't start before that). The round ♪ button (top-right) turns it off or on. Set `music.autoplayOnOpen = false` to start it only from the button.
- By default it plays a gentle **original music-box lullaby** written for this site and generated live with the Web Audio API. There's no audio file and no copyright concern.
- To use your own (licensed or royalty-free) track, put it in `public/music/` (e.g. `public/music/lily.mp3`) and set `music.src = 'music/lily.mp3'` in the config. If the file can't load, it falls back to the music box.

---

## Deploy to GitHub Pages

### Option A: GitHub Actions (recommended)

The workflow is already included at `.github/workflows/deploy.yml`.

1. Create a new, empty repository on GitHub (e.g. `a-little-lily-for-you`).
2. In this folder, run (first time only, set your Git name/email):

   ```powershell
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

   ```powershell
   git init
   git add .
   git commit -m "A little lily for you"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about a minute). If it ran before step 3 and failed, click **Re-run all jobs**.
5. Your link: `https://<your-username>.github.io/<repo-name>/`

Every later `git push` redeploys automatically.

### Option B: upload the built files by hand

1. `npm run build`
2. Create a repository and upload **the contents of `dist/`** (not the folder itself) to the root of the `main` branch.
3. **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

Asset paths are relative (`base: './'` in `vite.config.ts`), so the site works under any repository name.

### Privacy notes

- A GitHub Pages site is public to **anyone who has the link**. The page includes `noindex, nofollow`, so search engines are asked not to list it.
- On a free GitHub plan, Pages needs a **public repository**, which means the letter's source text is visible on GitHub too. To keep the source private, use a paid plan (Pages from a private repo), or use Option B with a separate repo that only contains `dist/`.

---

## Project structure

```
src/
  config/letter.ts      ← all the words (edit here)
  App.tsx               scene flow: opening → letter → bloom → surprise → final
  scenes/               one component + stylesheet per scene
  components/
    Lily.tsx            SVG lily, animatable from bud (0) to full bloom (1)
    LilyBuddy.tsx       the little lily with a face (moods + leaf arms)
    Envelope.tsx        envelope, wax seal, ribbon and lily
    Petals.tsx          falling petals, petal burst, stars, floating hearts
    MusicToggle.tsx     music button (never autoplays)
  lib/musicBox.ts       original Web-Audio music box
  styles/base.css       palette, buttons, shared animations, reduced-motion
```

## Accessibility & motion

- Mobile-first, readable letter typography, large tap targets.
- Letter pages: buttons, ← → arrow keys, or a horizontal swipe on touch screens.
- `prefers-reduced-motion` is respected. Animations become instant fades, there are no falling petals, and the bloom and hug go straight to their final state.
