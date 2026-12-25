# Bunker Clearance: 5 Rungs Down

An interactive narrative, engineering puzzle, and escalating trivia descent set beneath the cratered ferro-concrete carapace of **Fort Douaumont-IX**.

Descend 130 meters through five distinct rungs—dodging automated 155mm turret sweeps, balancing a live steam manifold, routing a 90-amp closed-loop power bus, handling a submarine sump surge under pressure, and answering undercover gatekeeper "Cletus's" trivia interrogations—to earn passage into the Deep Core Sanctuary.

## Features

- **5 Handcrafted SVG Rungs** with clickable (and keyboard-accessible) field-observation clues and an architectural cross-section depth map.
- **Tactical & Engineering Trials**: Turret timing dashes with a harmonic strobe override, real-time 3-valve steam PSI stabilization, 4-circuit sub-bus amperage routing, and a timed submarine damage-control sequence.
- **42 Escalating Trivia Questions** across 6 disciplines (*Star Trek*, *Military History*, *Weather & Meteorology*, *Submarines & Naval Engineering*, *Sci-Fi Literature*, and *Cinema & Film Theory*) plus an **Endless Lounge Trivia** mode.
- **Zero-Asset Web Audio Synthesizer**: Real-time generated Arctic wind, steam hiss, Morse-code wrench taps, geothermal sub-bass, and warm Sanctuary ambience.
- **Auto-Save Progress**: Automatically saves your descent in browser `localStorage` so refreshing never loses your run.
- **Zero Build Step**: Pure HTML, Vanilla CSS, and Vanilla JavaScript—no bundler, backend, or runtime CDN framework required.

## Controls & Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Sprint to next cover during Rung 1 turret sweep |
| `A`–`D` or `1`–`4` | Select a trivia option at any checkpoint or Lounge Table |
| `Enter` | Advance to the next rung or question after answering |
| `Esc` | Close the scanner inspection drawer |
| `M` | Toggle synthesized audio on/off |

## Project Structure

```text
.
├── index.html                                         # Main entry point
├── bunker_clearance_5_rungs_down_tactical_edition.html # Redirect to index.html for legacy links
├── favicon.svg                                        # Custom bunker cupola favicon
├── css/
│   └── styles.css                                     # Self-contained Brutalist & Sanctuary themes
├── js/
│   ├── data.js                                        # Trivia banks, checkpoints, rungs, and clue catalog
│   ├── audio.js                                       # Web Audio API soundscape & SFX synthesizer
│   ├── scenes.js                                      # Interactive SVG viewports & live animations
│   └── game.js                                        # Game state machine, auto-save, puzzles & shortcuts
├── tests/
│   └── data.test.mjs                                  # Zero-dependency Node.js validation tests
└── .github/workflows/
    └── deploy-pages.yml                               # Automatic GitHub Pages deployment workflow
```

---

## How to Deploy (Easy Step-by-Step)

Because this app is 100% static HTML/CSS/JS with **no build step**, you can put it live on the internet for free in under 2 minutes. Pick whichever option you prefer:

### Option 1: GitHub Pages (Recommended — Free & Automatic)

This repository already includes an automatic deployment workflow at `.github/workflows/deploy-pages.yml`.

1. Push your latest code to the `main` branch on GitHub.
2. Open your repository on GitHub and click **Settings** (top tab).
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Go to the **Actions** tab, open **Deploy to GitHub Pages**, and click **Run workflow** (or push any commit to `main`).
6. Wait ~30 seconds. Your live game URL will appear right in **Settings → Pages**:
   `https://<your-github-username>.github.io/Bunker-Clearance/`

Every future push to `main` will automatically redeploy the site.

### Option 2: Netlify Drop (Fastest — 30 Seconds, No CLI)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop your `Bunker-Clearance` project folder onto the page.
3. Netlify immediately publishes it and gives you a live `https://...netlify.app` link.

*(To auto-deploy on every GitHub push instead, click **Add new site → Import an existing project → GitHub**, select `Bunker-Clearance`, leave **Build command** blank, and set **Publish directory** to `.`.)*

### Option 3: Vercel (Free & Automatic)

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Select the `Bunker-Clearance` repository and click **Import**.
3. Keep the defaults (**Framework Preset: Other**, no build command, output directory `.`).
4. Click **Deploy**—your live `https://...vercel.app` URL will be ready in ~20 seconds.

### Option 4: Cloudflare Pages

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `Bunker-Clearance`.
3. Set **Framework preset** to **None**, leave **Build command** empty, and set **Build output directory** to `/`.
4. Click **Save and Deploy**.

---

## Run Locally on Your Computer

You can play or edit locally in any of three ways:

- **Direct file open**: Double-click `index.html` to open it straight in your browser.
- **With Python** (built into macOS/Linux):
  ```bash
  python3 -m http.server 3000
  ```
  Then open `http://localhost:3000`.
- **With Node.js**:
  ```bash
  npm start
  ```
  Then open `http://localhost:3000`.

## Run Automated Tests

Requires Node.js 18+ (no `npm install` needed):

```bash
npm test
```
