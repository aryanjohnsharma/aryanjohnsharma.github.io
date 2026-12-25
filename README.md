# Portfolio by Aryan Sharma ~ [@aryanjohnsharma](https://github.com/aryanjohnsharma)

An AMOLED-dark (and light-mode) React portfolio built to feel fast, minimal, and intentional from the first scroll.
No gimmicks, no bloat — sharp grid panels, monochrome brand iconography, subtle synthesized UI audio, and a dedicated showcase for shipped local-first apps.

## Highlights

- **Shipped Projects page (`/projects`)** — Showcases **SRT Sidecar** and **HushMux** with initial-viewport screenshots, live links, GitHub source links, and tech-stack badges. Driven by a single array in `src/data/projects.js` so adding new apps takes seconds.
- **One-click Email Copy & `E` keyboard shortcut** — Press `E` anywhere on the site (or hit **Copy Email** on Home / Contact) to copy `aryanjohnsharma@gmail.com` with a subtle toast and chime.
- **Tasteful zero-asset Web Audio feedback** — `src/utils/playPressSound.js` reuses a single lazy `AudioContext` with distinct synthesized cues (`nav`, `soft`, `toggle`, `copy`, `open`, `close`, `link`).
- **Enhanced Diet Coke UPI modal** — Supports `Any`, `₹40`, `₹80`, and `₹150` preset chips, dynamic `upi://pay` QR generation (`aryanjohnsharma@okhdfcbank`), one-click UPI ID copy, and direct app launch.
- **Monochrome Brand & Software Logos** — `BrandIcon` renders verified brand SVGs stored in `public/assets/icons/` as CSS masks so every logo inherits theme colors cleanly across dark and light mode.
- **Polished SPA routing & 404** — Paired `public/404.html` + `index.html` decode script for GitHub Pages deep links, plus a custom brutalist `NotFound` page.
- **Ambient WebGL2 ASCII background** — Powered by `GradientASCII` with `clickEffect="none"`, reduced-motion support, and a CSS fallback on WebGL context loss.
- **Route-level code splitting** — Lazy-loaded routes with `React.lazy` + `Suspense`, shared `ThemeContext`, and synchronous `useIsMobile` hook.

## Tech Stack

- **React 18** + **Vite 5**
- **React Router v6** (with GitHub Pages SPA fallback)
- **Framer Motion** (wrapped in `<MotionConfig reducedMotion="user">`)
- **[Pikaicons](https://pikaicons.com/free-icons)** + monochrome **[Simple Icons](https://simpleicons.org/)** brand marks
- **Cal.com Embed (`@calcom/embed-react`)** — in-page 15-minute call scheduling (theme-synced)
- **`qrcode.react`** — dynamic SVG QR codes for UPI support
- **ESLint** — configured via `.eslintrc.cjs`
- **GitHub Pages + `gh-pages`**

## Routes

- `/` — Hero, bio (synced with GitHub profile), Dhanbad map, current focus
- `/projects` — Shipped apps (**SRT Sidecar**, **HushMux**)
- `/skills` — Filterable skill & tool matrix with brand logos
- `/setup` — Hardware, dev tools, audio gear, and creative tools
- `/contact` — Direct email + copy, open channels, Cal.com modal, UPI QR modal
- `*` — Custom 404 page

## Getting Started

```bash
git clone https://github.com/aryanjohnsharma/aryanjohnsharma.github.io.git
cd aryanjohnsharma.github.io
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

```bash
npm run dev      # Start local dev server
npm run lint     # Run ESLint across src/
npm run build    # Production build into dist/
npm run preview  # Preview production build
npm run deploy   # Build and publish dist/ via gh-pages
```

## Updating Content

- `src/data/projects.js` — add or edit shipped apps (screenshots go in `public/assets/projects/`)
- `src/components/Skills.jsx` — update `skillsData`
- `src/components/Setup.jsx` — update `hardware`, `devTools`, `audio`, and `creative`
- `src/utils/constants.js` — email, UPI ID, Cal.com link, and Spotify username
