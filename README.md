# Commute Time Calculator

A tiny, dependency-free web app that compares three commute routes from **2609 Fox Ridge Dr, Castro Valley, CA → the Cursor office at 295 Bay St, San Francisco** and projects how much time each one costs per day, week, month, and year.

Times reflect typical **9-5 traffic** (AM arrival ~9 AM, PM departure ~5 PM) and are stubbed constants — no live data is fetched.

All commute times are **stubbed constants** — the app makes **no external API calls** and contains **no secrets**, so it's safe to publish publicly.

## Routes compared

All routes start at **2609 Fox Ridge Dr, Castro Valley, CA** and end at the Cursor SF office, **295 Bay St, San Francisco**.

1. **Drive only** — door-to-door drive.
2. **Drive + BART + Bus** — drive to Bay Fair BART, BART into SF, Muni bus to the office.
3. **Drive + BART + Bike** — drive to Bay Fair BART, BART into SF, Bay Wheels bike to the office.

See [`prd.md`](./prd.md) for the full product requirements doc.

## Run it

No build step. Just open `index.html` in any modern browser:

```bash
open index.html        # macOS
# or
xdg-open index.html    # Linux
```

If your browser is strict about ES modules over `file://`, serve the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tweak the numbers

All commute estimates live in [`data.js`](./data.js). Each leg has an `am` and `pm` minute value (round-trip = `am + pm`). Edit and reload — no other changes required.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page shell |
| `styles.css` | Styling |
| `app.js` | Render + projection logic |
| `data.js` | Stubbed route + leg data (edit this) |
| `prd.md` | Product requirements doc |
| `LICENSE` | MIT |

## License

[MIT](./LICENSE)
