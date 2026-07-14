# AI 3D Model Creator 🧊✨

[![License: MIT](https://img.shields.io/badge/License-MIT-3b82f6.svg)](./LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/tests-Vitest%20%2B%20Playwright-6E9F18?logo=vitest&logoColor=white)](#-run-the-tests)
[![Node](https://img.shields.io/badge/node-%E2%89%A518-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/waleedsworld/ai-model-scultpor/pulls)

> Describe a character in plain English. Watch AI sculpt it into a rotatable 3D model. No modelling software, no polygon-pushing, no design degree required — just words.

<p align="center">
  <img src="docs/media/demo.gif" alt="AI 3D Model Creator — prompt to character to 3D walkthrough" width="880" />
</p>

<p align="center">
  <em>Prompt → curated Prompt Studio → command palette → pricing. One flow, zero friction.</em>
</p>

**Try it locally in one line:**

```bash
git clone https://github.com/waleedsworld/ai-model-scultpor.git && cd ai-model-scultpor && npm install && npm run dev
```

**AI 3D Model Creator** turns a short prompt like _"a crystalline guardian wreathed in cosmic light"_ into a generated character image, then lifts that image into a full 3D model you can spin, preview, and download. It's a Vite + React 18 + TypeScript app with a hand-tuned shadcn/ui interface, Supabase auth, and a deliberate two-step generate flow (image first, model second) so you can tweak before you commit compute.

---

## 🖼️ Look at it

| Desktop · Light | Desktop · Dark |
|---|---|
| ![Desktop light](docs/media/screenshot-desktop-light.png) | ![Desktop dark](docs/media/screenshot-desktop-dark.png) |

<p align="center">
  <img src="docs/media/screenshot-mobile.png" alt="Mobile layout" width="300" />
  <br/><em>Fully responsive — the whole studio folds down to a phone without losing its polish.</em>
</p>

---

## ✨ What's new in this release

This round was a deep, end-to-end glow-up. The headliners:

- 🪄 **Prompt Studio** — a guided prompt builder. Pick an archetype (Warrior, Mage, Robot, Cyborg…), an art style (Realistic, Low-poly, Cyberpunk, Toon…), and distinctive traits from curated building blocks, hit **Surprise Me** for a random spark, and drop a polished prompt straight into the form. Better prompts, better characters.
- ⌘ **Command palette (Cmd/Ctrl + K)** — a power-user surface to jump anywhere, run common actions, and re-open one of your saved characters without hunting the page. A floating "Quick actions" trigger keeps it discoverable for everyone else.
- 🎨 **Premium design system** — a rebuilt visual language with self-hosted display type (Bricolage Grotesque + Instrument + JetBrains Mono), an ambient studio backdrop (grid + drifting aurora), glass surfaces, refined states, and a first-class **dark theme**.
- 🧪 **A/B hero variants** — two landing heroes behind a `?variant=b` toggle so the marketing story can be tested without a redeploy. See [`docs/VARIANTS.md`](docs/VARIANTS.md).
- ♿ **Accessibility & performance pass** — visible keyboard-focus rings, a skip-to-content link, `prefers-reduced-motion` support, ARIA-correct controls, plus route-level **code-splitting** so the landing page ships a smaller bundle.
- 📱 **Robust responsiveness** — the header collapses into a tidy mobile menu and every control reflows cleanly, with touch-friendly targets, down to phone widths.
- ✅ **Real test suite + CI** — Vitest unit/component tests and a Playwright end-to-end smoke suite, wired to run on every push.
- 🔎 **Discoverability & packaging** — `sitemap.xml`, `robots.txt`, a PWA `site.webmanifest`, a full favicon/app-icon set, canonical + Open Graph + Twitter cards, and `WebApplication` JSON-LD structured data.

---

## 🧩 Core features

- **Prompt → image → 3D, in two clear steps.** Name your character, describe it, pick a primary color, and generate. Like the image? Turn it into a 3D model. Don't? Regenerate before spending a model credit.
- **Rotatable model viewer** with zoom controls and an "open in full viewer" escape hatch, plus gaussian-splat / GLB outputs from the generation API.
- **Your Collection, saved locally.** Every character you create is persisted to `localStorage`, so your gallery survives reloads. Remove ones you don't want with a hover-to-delete control.
- **Accounts & auth** via Supabase — sign in, keep your creations, track your subscription state.
- **Free-trial + subscription flow** with a friendly pricing section and payment-redirect handling.

---

## 🚀 Quick start (beginner-friendly)

You'll be up and running in about two minutes. Promise.

### 1. Prerequisites

You only need **Node.js 18+** and **npm**. Check what you have:

```bash
node -v   # should print v18.x or newer
npm -v
```

Don't have Node? The easiest route is [nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
# reopen your terminal, then:
nvm install 20
nvm use 20
```

### 2. Get the code and install

```bash
git clone https://github.com/waleedsworld/ai-model-scultpor.git
cd ai-model-scultpor
npm install
```

### 3. Run it

```bash
npm run dev
```

Vite will print a local URL (usually **http://localhost:8080**). Open it and start sculpting. 🎉

> **Pro tip:** press **⌘K / Ctrl+K** anywhere to open the command palette, or click **Prompt Studio** to build a prompt from curated blocks.

### 4. Build for production

```bash
npm run build     # outputs static files to dist/
npm run preview   # serve the production build locally to sanity-check it
```

---

## 🧪 Run the tests

```bash
npm test              # unit + component tests (Vitest, jsdom)
npm run test:watch    # re-run on change while developing
npm run test:coverage # coverage report for services / utils / lib
npm run test:e2e      # end-to-end smoke tests (Playwright, builds + serves the app)
```

Unit and component specs live next to the code they cover (`src/**/*.test.ts[x]`) and run headless in jsdom. The Playwright smoke suite under `e2e/` builds the production bundle, serves it, and drives it in real Chromium to verify the app boots, renders its shell, shows the prompt form, and handles unknown routes. Everything runs automatically on every push via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

---

## 🅰️🅱️ Hero A/B variants

The landing hero ships in two flavours so you can test messaging without touching the deploy pipeline:

| URL | Hero |
|---|---|
| `/` | Variant **A** (control) |
| `/?variant=b` | Variant **B** (alternate) |

The switch is a tiny URL-driven hook (`src/hooks/useVariant.ts`) that always falls back to the control, so the default experience is never undefined. Details in [`docs/VARIANTS.md`](docs/VARIANTS.md).

---

## 🔌 Configuration notes

This app talks to a few external services out of the box:

- **Supabase** — client config lives in `src/integrations/supabase/client.ts` (public anon key; safe to ship). Swap in your own project URL + anon key to run your own auth/database backend. There's a `verify-payment` edge function under `supabase/functions/`.
- **Character generation API** — `src/services/characterAPI.ts` points at the image + model generation backend.
- **Payments** — `src/services/paymentAPI.ts` handles subscription payment creation and verification.

The UI renders and is fully browsable without any of these configured — the generate buttons simply need a live backend to return real models. Point the service base URLs at your own infrastructure to make it end-to-end.

---

## 🧰 Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives) for the component layer
- **React Router** (lazy-loaded routes) for navigation, **TanStack Query** for data fetching
- **Supabase** for auth and the payment-verification edge function
- **Vitest** + **Testing Library** + **Playwright** for tests
- **lucide-react** icons, **sonner** toasts, self-hosted variable fonts

## 🗂️ Project layout

```
src/
├─ components/       UI: Header, PromptInput, PromptStudio, CommandPalette,
│  │                 ModelViewer, ModelGallery, PricingSection…
│  ├─ hero/          A/B landing hero variants (HeroA, HeroB, HeroSection)
│  └─ ui/            shadcn/ui primitives
├─ context/          AuthContext (Supabase session state)
├─ hooks/            useVariant (A/B), use-mobile, use-toast
├─ pages/            Index, Auth, AccountsPage, PaymentRedirect, NotFound
├─ services/         characterAPI (image+model gen), paymentAPI
├─ utils/            modelUtils (collection persistence + samples)
└─ integrations/     supabase client + types
e2e/                 Playwright smoke tests
```

## 🚢 Deploy

The build output in `dist/` is fully static — host it anywhere. It ships with SEO essentials baked in: `sitemap.xml`, `robots.txt`, a PWA `site.webmanifest`, a full favicon/app-icon set, canonical + Open Graph + Twitter cards, and `WebApplication` JSON-LD structured data.

```bash
npm run build         # → dist/
```

- **Cloudflare Pages / Netlify / Vercel** — build command `npm run build`, output directory `dist`.
- **GitHub Pages / any static host** — upload the contents of `dist/`.
- **SPA routing** — the app uses client-side routing, so configure a catch-all rewrite to `/index.html` (e.g. a `_redirects` file with `/* /index.html 200`).

After deploying, update the domain in `index.html` (`<link rel="canonical">`, `og:url`), `public/sitemap.xml`, and `public/robots.txt` to point at your live URL.

## 🌐 Live demo

Live demo — deploying soon.

## 📄 License

Released under the MIT License. Sculpt freely.
