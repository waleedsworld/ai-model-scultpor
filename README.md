# AI 3D Model Creator 🧊✨

> Describe a character in plain English. Watch AI sculpt it into a rotatable 3D model. No modelling software, no polygon-pushing, no design degree required — just words.

**AI 3D Model Creator** turns a short prompt like _"a warrior with glowing armor and cosmic energy"_ into a generated character image, then lifts that image into a full 3D model you can spin, preview, and download. It's a Vite + React + TypeScript app with a shadcn/ui interface, Supabase auth, and a clean two-step generate flow (image first, model second) so you can tweak before you commit compute.

![Home](docs/media/home-desktop.png)

---

## ✨ Features

- **Prompt → image → 3D, in two clear steps.** Name your character, describe it, pick a primary color, and generate. Like the image? Turn it into a 3D model. Don't? Regenerate before spending a model credit.
- **Rotatable model viewer** with zoom controls and an "open in full viewer" escape hatch, plus gaussian-splat / GLB outputs from the generation API.
- **Your Collection, saved locally.** Every character you create is now persisted to `localStorage`, so your gallery survives reloads. Remove ones you don't want with a hover-to-delete control. _(New — the original demo forgot everything on refresh.)_
- **Accounts & auth** via Supabase — sign in, keep your creations, track your subscription state.
- **Free-trial + subscription flow** with a friendly pricing section and payment redirect handling.
- **Fully responsive** — the header collapses into a tidy mobile menu, and every section reflows cleanly down to phone widths.
- **Handsome, on-brand placeholder art.** The showcase characters and hero are self-contained SVGs (no more dead third-party image links).

| Gallery & pricing | Sign in | Mobile |
|---|---|---|
| ![Gallery](docs/media/gallery-desktop.png) | ![Auth](docs/media/auth-desktop.png) | ![Mobile](docs/media/home-mobile.png) |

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

### 4. Build for production

```bash
npm run build     # outputs static files to dist/
npm run preview   # serve the production build locally to sanity-check it
```

---

## 🔌 Configuration notes

This app talks to a few external services out of the box:

- **Supabase** — client config lives in `src/integrations/supabase/client.ts` (public anon key; safe to ship). Swap in your own project URL + anon key to run your own auth/database backend. There's a `verify-payment` edge function under `supabase/functions/`.
- **Character generation API** — `src/services/characterAPI.ts` points at the image + model generation backend.
- **Payments** — `src/services/paymentAPI.ts` handles the subscription payment creation and verification.

The UI renders and is fully browsable without any of these configured — the generate buttons simply need a live backend to return real models. Point the service base URLs at your own infrastructure to make it end-to-end.

---

## 🧰 Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives) for the component layer
- **React Router** for navigation, **TanStack Query** for data fetching
- **Supabase** for auth and the payment-verification edge function
- **lucide-react** icons, **sonner** toasts

## 🗂️ Project layout

```
src/
├─ components/       UI: Header, PromptInput, ModelViewer, ModelGallery, PricingSection…
│  └─ ui/            shadcn/ui primitives
├─ context/          AuthContext (Supabase session state)
├─ pages/            Index, Auth, AccountsPage, PaymentRedirect, NotFound
├─ services/         characterAPI (image+model gen), paymentAPI
├─ utils/            modelUtils (collection persistence + samples)
└─ integrations/     supabase client + types
```

## 🌐 Live demo

Live demo — deploying soon.

## 📄 License

Released under the MIT License. Sculpt freely.
