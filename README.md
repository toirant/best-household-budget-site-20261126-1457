# HomeLedger — The Okafor Household Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/toirant/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/toirant/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A working household budget site for a fictional household — the Okafors, November 2026. Static files only, no network requests, no build step: open `app/index.html` in any browser, desktop or phone.

## What it does

- **Dashboard** — month overview: income vs spending, balance kept, upcoming bills, where the money went (SVG donut), recent transactions.
- **Transactions** — the full November ledger. Add a transaction and every total on every page updates; edit an amount or delete a row.
- **Budgets** — one envelope per category with progress bars that reflect real spending, amber near the limit, red over it.
- **Bills & recurring** — nine fixed bills with due dates and auto-pay flags; mark a bill paid and the dashboard updates.
- **Savings goals** — emergency fund, holiday trip and a new car, with progress and a working "add savings" form.
- **Reports** — spending-by-category donut and a six-month income-vs-spending trend chart (inline SVG), plus plain-English takeaways.

All figures are the demo household's own seeded bookkeeping ($6,400 income, $3,589 spending in November). Edits are kept in `localStorage` when the browser allows it; the site always works from the seed alone, and the footer has a reset.

## Layout

- `app/index.html` — the page and navigation
- `app/style.css` — all styling (system fonts only)
- `app/data.js` — seeded figures: income, budgets, bills, goals, transactions
- `app/store.js` — state, totals, add/edit/delete, persistence
- `app/charts.js` — inline SVG donut, trend and income-vs-spending charts
- `app/views.js` — rendering for every section
- `app/main.js` — hash routing and event wiring
- `main.ts` — copies `app/` and `screenshots/` to the output dir and writes `dossier.json`
- `screenshots/` — real browser renders of the site

## Run it

```sh
# Serve the site
python3 -m http.server 8080 --directory app
# then open http://localhost:8080

# Build the hand-in exactly as the grader runs it
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the [make.fun household budget bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).
