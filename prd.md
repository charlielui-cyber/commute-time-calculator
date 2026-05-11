# PRD — Commute Time Calculator

> A simple, no-API tool that estimates how much time I will lose commuting from **2609 Fox Ridge Dr, Castro Valley, CA** to the Cursor office across three realistic route options, so I can pick the least-painful one and quantify the lifetime cost of the commute.

## 1. Overview

I just started a new job at Cursor and will be commuting from **2609 Fox Ridge Dr, Castro Valley, California**. I want a lightweight, public, dependency-free tool that lets me compare three commute options head-to-head and projects the time "wasted" per day, week, month, and year. The MVP uses stubbed (hard-coded) timing data for each leg — no Google Maps, BART, or 511 API calls — so it can be opened by anyone with a browser and forked publicly without secrets.

## 2. Problem statement

Moving to a new job means committing to a daily commute pattern, but the true cost only becomes obvious when expressed across a year. I currently have three plausible routes and only rough intuition about each. I need a side-by-side comparison that:

- Surfaces total door-to-door time per route
- Aggregates that time over a configurable work-year
- Highlights the "least bad" option so I can commit to it

## 3. Goals & non-goals

### Goals

- Compare **three** specific commute routes from 2609 Fox Ridge Dr, Castro Valley, CA to the Cursor office
- Show **per-leg** and **total** one-way time for each route
- Project **time wasted** per day, week, month, and year
- Run **fully client-side** with **no external API calls** and **no secrets**
- Be **public** and forkable (MIT-licensed, no private data)

### Non-goals

- Live traffic, BART schedules, or weather data
- Cost estimation (gas, parking, fares) — out of scope for v1
- Routing optimization or alternate-route discovery
- Mobile-native app or backend service

## 4. Target user

Primary user: me (and any new Cursor hire commuting from the East Bay who wants a quick gut-check). Secondary user: anyone evaluating multi-modal commutes who wants a tiny, hackable reference implementation.

## 5. Routes in scope

| # | Route | Description |
|---|-------|-------------|
| 1 | Drive only | Drive door-to-door from 2609 Fox Ridge Dr, Castro Valley to the Cursor office. |
| 2 | Drive + BART + Bus | Drive from 2609 Fox Ridge Dr to Bay Fair BART, take BART into the city, then a Muni bus to the Cursor office. |
| 3 | Drive + BART + Bike | Drive from 2609 Fox Ridge Dr to Bay Fair BART, take BART into the city, then a Bay Wheels (city bike) to the Cursor office. |

## 6. Functional requirements

1. The app **must** display all three routes simultaneously in a side-by-side comparison.
2. Each route **must** show its individual legs (drive, BART, bus, bike, walk) with stubbed minute estimates.
3. The app **must** compute total **one-way** and **round-trip** times per route.
4. The user **must** be able to set the **number of working days per year** (default: 240).
5. The app **must** project the round-trip time across day / week (5 days) / month (≈20 days) / year.
6. The app **must** clearly mark the **fastest** route.
7. All numbers **must** be derived from a single editable data file so updating estimates requires no UI changes.

## 7. Non-functional requirements

- **No external APIs.** All commute estimates are stubbed constants.
- **No build step.** Open `index.html` in any browser and it works.
- **No secrets.** Repo is safe to publish publicly.
- **License:** MIT.
- **Accessibility:** semantic HTML, sufficient color contrast, keyboard-operable inputs.

## 8. Stubbed data assumptions (v1)

These are rough, illustrative estimates baked into the app — not measured. They live in one file (`data.js`) so they're easy to tweak.

| Route | Leg | Minutes (one-way) |
|-------|-----|-------------------|
| 1. Drive only | 2609 Fox Ridge Dr → Cursor office (driving, typical AM traffic) | 55 |
| 2. Drive + BART + Bus | 2609 Fox Ridge Dr → Bay Fair BART (drive + park) | 12 |
|   | Bay Fair → Embarcadero (BART, incl. wait) | 40 |
|   | Embarcadero → Cursor office (Muni bus, incl. wait) | 15 |
| 3. Drive + BART + Bike | 2609 Fox Ridge Dr → Bay Fair BART (drive + park) | 12 |
|   | Bay Fair → Embarcadero (BART, incl. wait) | 40 |
|   | Embarcadero → Cursor office (Bay Wheels bike) | 10 |

## 9. UX flow

1. User opens `index.html` in a browser.
2. Three route cards render side-by-side, each showing legs, one-way total, and round-trip total.
3. The fastest route is visually highlighted.
4. A "Working days per year" input lets the user tune the projection.
5. A summary table shows daily / weekly / monthly / yearly time cost per route.

## 10. Success metrics

- I can answer "which commute is fastest?" in under 5 seconds of opening the page.
- I can quote the **annual** cost of each route from a single glance.
- Updating any leg's estimate takes editing exactly one constant in one file.

## 11. Risks & open questions

- Stubbed times are guesses; real-world variance (traffic, BART delays) is not modeled.
- Cursor office address is treated as a single fixed point; if the office moves, constants need updating.
- v1 deliberately omits cost — may matter more than time for some decisions.

## 12. Out of scope for v1 (possible v2)

- Live BART / 511 / Google Maps integrations
- Cost estimation (fares, gas, parking)
- Variance bands (e.g., p50 vs p90 commute time)
- Persisted user preferences
- Mobile-first responsive polish beyond "it works on a phone"

## 13. Deliverables

- A public project folder at `~/Desktop/projects/commute-time-calculator/`
- `prd.md` — local Markdown copy of this PRD
- `index.html`, `styles.css`, `app.js`, `data.js` — the static app
- `README.md` — quickstart
- `LICENSE` — MIT
