# London Climate Tracker for Visiting Families

A one-city site for families with children visiting London. It shows today's heat, air quality and rain, says whether it's an outdoor day or an indoor day, checks whether it's clear enough for a view, gives the same call for the next few days, and matches verified family actions to today's conditions.

The project brief is `BRIEF.md`. Read it before starting any step; it is the source of truth for audience, features, sources and checks.

Reference (study material only): https://github.com/Terra-do/terra-studio-template-build-2. Read files there with raw.githubusercontent.com URLs. Never clone it, add it as a remote, or push to it. Write this project's code fresh.

## Stack
- Next.js (App Router) with TypeScript. Tailwind v4 via `@tailwindcss/postcss`. No UI library, no database. npm.
- Hosted on Vercel later. Every push to `main` will redeploy.
- Live feeds are fetched on the server and cached with `next: { revalidate }`. Nothing is fetched from the browser.

## Files
- `BRIEF.md`: the project brief.
- `data/city.json`: London (name, lat/long, timezone).
- `data/verified.json`: actions that passed all three checks. The only actions the site shows.
- `data/flagged.json`: actions that failed a check, with a `flag_reason`. Shown on the "How it's checked" page, never as advice.
- `lib/types.ts`: the data schema (same as the reference repo's). Don't change it without saying so.
- `lib/feeds.ts`: one function per live feed. Each returns `null` on failure. No keys.
- `lib/conditions.ts`: turns readings into levels and conditions. Thresholds are documented there.

## Project-specific decisions (from BRIEF.md)
- Air quality is shown on the UK Daily Air Quality Index (1–10), calculated from Open-Meteo pollutant readings using Defra's banding. It is an estimate; say so on the "How it's checked" page. `air-moderate` = DAQI 4–6, `air-high` = DAQI 7–10.
- Heat levels are the site's own "feels like" levels (30°C hot, 35°C warning territory, 40°C extreme), labelled on the site as its own, not an official alert. Link to the official UKHSA heat-health alerts.
- View check uses Open-Meteo hourly visibility.
- "All actions" page, place suggestions, best time of day, best viewpoint day and home-city comparison are "Later". Don't build them unless asked.

## Design brief (keep for the whole build)
The design system is in `DESIGN.md` (colours named by job, usage notes, contrast ratios, fonts: Oswald for headings, Source Sans 3 for body, IBM Plex Mono for labels, body text 16px or larger, and the warp utilities). Online copy: https://claude.ai/artifact/TcHr8z8F3X2CmSKzm4CtWf. Follow it for every visual change.

Look and feel: scary and dystopian (changed from the earlier BBC look on 2026-12-10, at the owner's request). London at night under smog, seen from a slightly wrong angle:
- Near-black page, pale grey-green text, one toxic acid-green accent, fog and film grain over everything.
- Ghosts with burning red eyes drifting behind the cards, and one that sweeps across the top every 30 seconds (`components/Ghosts.tsx`). Always behind content; text on the open page gets the `legible` halo.
- Warped perspective on the frame only: a receding page heading over a vanishing-point grid, a skewed top bar, tilted slabs behind cards.
- The frame bends, the content doesn't: readings, the verdict, advice, sources and chips always stay flat and easy to read. Families still need to read "Indoor day" at a glance.
- Respect `prefers-reduced-motion`: no drift, no flicker, flat heading.
- Card grid and a forecast strip for the next few days (a row of days with icon, temperature and rain chance).
Also borrow:
- Met Office: explain warning levels with colours and what each level means.
- Visit London: how things to do are presented to visitors.
Keep the level colours clearly different from each other.

## Rules
- The default feeds need no keys. If a feed ever needs one, it goes in `.env.local` (git-ignored) and in Vercel's environment variables. Never in code, never in `NEXT_PUBLIC_*`.
- Feeds are server-side only. A failed feed shows an "unavailable" panel and never crashes the page.
- No public AI or chat feature. The site has no runtime AI on purpose.
- Style with Tailwind classes only. Colour tokens live in `app/globals.css`; add new ones there rather than hardcoding hex values.
- Keep the schema. If a feature needs a new field, say so and stop.
- Run `npm run build` before pushing.

## Local
`npm install`, then `npm run dev` and open http://localhost:3000.

## Learning mode
The owner of this project is new to building websites.
- Before each step, say in two or three lines what you're about to do and why, then wait for the go-ahead.
- After each step, name the files you created or changed, and ask one short question that checks they understood the step. Don't quiz more than once per step.
- If asked to just do it, do it, and still name what changed.
- Use plain words, and explain any technical term the first time you use it.
- Tell them the command to start the dev server and let them run it in their own terminal.
