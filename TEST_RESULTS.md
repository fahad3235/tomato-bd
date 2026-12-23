# Test results — tomato-bd (factory run #720, 2026-12-23)

- `node tests/run-tests.js` — **131/131 unit tests passed** (data shape EN/বাংলা, calculators incl. invalid inputs, diagnosis ranking, log/import validation).
- `node tests/smoke.mjs` — **42/42 headless-Chromium smoke tests passed** at 1280px and 390px (6 tabs, 7 fact cards, search/empty state, problem helper, calculators, validation, log persistence, quiz, বাংলা toggle, 0 errors, 0 network, no overflow).

No repairs needed; both suites passed on first run.
