# Bode Market Day Tracker

A small, offline-first PWA that answers one question instantly: is today Bode
Market Day, and if not, when's the next one?

## Getting started

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>. On your Android phone (same Wi-Fi network, or deployed to Vercel), open the URL in Chrome and use **⋮ Add to Home screen** to install it as a standalone app.

Serwist's service worker only builds in production, so to test true offline behavior:

```bash
pnpm build
pnpm start
```

Then load the app once, turn on airplane mode, and reload, it should still work.

## How the schedule math works

Everything lives in `src/features/market-schedule/lib/marketDays.ts`, a set of pure functions with no dependencies on React, Dexie, or the DOM. The rule: a date is a market day if the number of calendar days between it and the active **reference date** is an exact multiple of 4.

Manually verified before building the UI, against the brief's own example:

| Date                        | Expected              | Computed |
| --------------------------- | --------------------- | -------- |
| Tue 28 Jul 2026 (reference) | Market day            | ✅       |
| Sat 1 Aug 2026              | Market day            | ✅       |
| Wed 5 Aug 2026              | Market day            | ✅       |
| Sun 9 Aug 2026              | Market day            | ✅       |
| Fri 24 Jul 2026             | Market day (previous) | ✅       |
| Mon 27 Jul 2026             | Not a market day      | ✅       |
| Year boundary (Dec - Jan)   | No off-by-one         | ✅       |

## Editing the reference date

A manual correction should **re-anchor the whole cycle** (not just shift one occurrence), there's no separate "exception" system. Updating the reference date in Settings is the same operation as correcting a shift, and every past/future date recalculates from it automatically.

## What's intentionally not here

- **No backend, no network calls anywhere.** Reference date and settings live in IndexedDB (via Dexie) on-device only.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Dexie.js (IndexedDB) ·
date-fns · Serwist (offline caching only)
