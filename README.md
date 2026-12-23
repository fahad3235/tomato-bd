# Tomato BD — টমেটো

Offline bilingual (English / বাংলা) field guide to tomato (*tometo*, *Solanum lycopersicum*) in Bangladesh: BBS production totals, the Rajshahi–Godagari belt, BARI Tomato varieties, a problem helper, a yield estimator, a grow log, and a quiz. No build step, no tracking, zero network requests — open `index.html` and it works.

**Repo:** https://github.com/fahad3235/tomato-bd
**Live:** https://fahad3235.github.io/tomato-bd/ (GitHub Pages, to be enabled)

MUSE Project Factory Ω run #720 (2026-12-23, 11:00 slot, Asia/Dhaka).

## Problem

Tomato is Bangladesh's winter vegetable with the wildest price swing: BBS 2025 monthly retail averages ran from about Tk 18.28/kg in the March glut to about Tk 148.71/kg in the import-dependent August off-season. Growers also face a confusing yield gap — farm average ~17.3 t/ha (BBS 2024-25: 538,693 t on ~77,000 acres) vs a 75 ±7.5 t/ha FRG 2024 goal and 90–95 t/ha research plots — plus TYLCV pressure. This app keeps dated, sourced figures apart and labels trial results as such.

## Features

- **Guide** — 7 sourced fact cards (national crop and trend, Rajshahi/Godagari belt, season calendar and seed rate, farm-average vs research yield gap, March–August price swing, drainage/staking/TYLCV, nutrition), each with its source named.
- **Varieties** — 8 searchable/filterable profiles: BARI Tomato-11, -14, -15, -16, -19, BARI Tomato-5, the Binatomato series (BINA, as a group), and local Khattabegun; favourites persisted. Only verified trial numbers are attached; where none are verified it says to see BARI/DAE.
- **Problem helper** — tick observed signs (12 clues) and get weighted likely problems: TYLCV, bacterial wilt, fruit borer, blossom-end rot, late blight, damping-off. General guidance only, no pesticide dosage recommendations, confirm with DAE.
- **Planner** — yield estimator (decimal/acre/hectare × farm-average vs FRG-goal vs research-plot benchmarks, optional value at your price), seed & seedlings planner (50–70 g and 6,000–8,000 seedlings per acre), nutrition scaler (typical raw-tomato reference values).
- **Grow log** — buy/sow/harvest/sell entries by variety with validation (no future dates), totals, JSON export/import with strict validation, typed-DELETE erase. Ships empty; data stays in your browser (localStorage).
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI. No dependencies, no secrets, no network calls.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/tomato-bd.git
cd tomato-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` (data/calculators) or `js/app.js` (UI strings/rendering) and reload. Keep EN and বাংলা strings in step.

## Environment

None. No API keys, no `.env`, no backend.

## Testing

```sh
node tests/run-tests.js   # unit tests for calculators/validation/data shape
node tests/smoke.mjs      # headless-Chromium smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site: GitHub Pages from `main` branch root. Any static host works the same way.

## Limitations

- Figures are dated snapshots from the cited sources (BBS Yearbook 2025 and 2025 monthly retail averages, FRG 2024 / BARC, BSMRAU Digital Herbarium HRC BARI table, published variety trials, BAMIS/DAE guidance); there are no live prices and no market data.
- Trial and research-station yields (e.g. BARI Tomato-14 at 90–95 t/ha) are potential under research care and vary widely by site and season — they are not promises for any farm. The farm average (~17.3 t/ha) is the honest planning baseline.
- The problem helper is general information, not a diagnosis and not agronomic or medical advice; it gives no pesticide dosage recommendations. Confirm problems with your local DAE office.

## Status

Factory run #720 — see the factory ledger for the verified publication status. Facts web-verified 2026-12-23 against BBS Yearbook 2025, FRG 2024, BARI/BINA variety sources and published trials.
