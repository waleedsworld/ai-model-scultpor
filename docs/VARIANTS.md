# Landing hero A/B variants

The landing page ships two interchangeable hero treatments so the
above-the-fold message and call-to-action can be A/B tested without touching
the generate / pricing flows underneath.

## How to switch

The active variant is selected from the URL query string:

| URL | Variant | Description |
| --- | --- | --- |
| `/` | **A** (control) | Default experience — always used when no valid `variant` param is present. |
| `/?variant=b` | **B** (challenger) | Alternate hero. Any `variant` value other than `b` falls back to A. |

The choice is resolved once per page load by the `useVariant()` hook
(`src/hooks/useVariant.ts`), which reads `?variant=` and normalises it to
`'a' | 'b'`. It is SSR-safe (returns `'a'` when `window` is undefined).

## What differs between the two

Both variants call the exact same `onGetStarted` (scrolls to the prompt input)
and `onViewPricing` (scrolls to the pricing section) handlers, so only the
presentation changes — the funnel is identical.

| | Variant A (`HeroA.tsx`) | Variant B (`HeroB.tsx`) |
| --- | --- | --- |
| **Headline** | "Create amazing 3D characters instantly" | "Turn a sentence into a game-ready 3D character" |
| **Framing** | Feature-first | Benefit / speed-first ("prompt to 3D in under a minute") |
| **Layout** | Two-column split (copy left, render right) | Single centered column with a 3-step pipeline strip + floating render below |
| **Primary CTA** | "Get Started" | "Start creating free" (free-trial emphasis) |
| **Secondary CTA** | "View Pricing" (outline) | "See pricing" (ghost) |

## Files

- `src/hooks/useVariant.ts` — reads and normalises the `?variant=` toggle.
- `src/components/hero/HeroSection.tsx` — switcher; picks A or B from the hook.
- `src/components/hero/HeroA.tsx` — control hero (original markup, extracted).
- `src/components/hero/HeroB.tsx` — challenger hero.

`src/pages/Index.tsx` renders a single `<HeroSection />` in place of the old
inline hero markup; no other page logic changed.

## Adding another variant

1. Add a new component under `src/components/hero/` (e.g. `HeroC.tsx`).
2. Extend the `HeroVariant` union and the parser in `useVariant.ts`.
3. Add the branch in `HeroSection.tsx`.

## Verification

Built with `npm run build` and served with `vite preview --port 6885`. Both
`/` and `/?variant=b` were rendered in headless Chromium and confirmed to show
their respective, non-overlapping headlines and CTAs.
