# True Cost of Living

Interactive lifestyle cost calculator by **Denis Lop**.

Live site (after Pages deploy): https://denislopdev.github.io/true-cost-of-living/

Repository: https://github.com/denislopdev/true-cost-of-living

## Features

- **My Lifestyle** — presets, household config, categorized expenses with period normalization and double-count guards
- **Live dashboard** — monthly/annual/daily totals, balances, category donut, income vs expenses
- **Compare Cities** — Edmonton, Calgary, Vancouver, Toronto, Ottawa, Montreal, NYC, LA, Miami, London, Paris, Berlin, Tel Aviv, Dubai, Tokyo, Custom
- **Verified StatCan asking rents (CAD, 2BR, Q3 2026)** — Vancouver 3050, Toronto 2680, Victoria 2630, Ottawa-Gatineau ON 2380 ([source](https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm))
- **Share Card** — dedicated screenshot-friendly result card with category donut, monthly/annual totals, Save PNG / Share, privacy opt-in for income
- **Moving Simulator**, **Salary Calculator** (user-entered deduction %), **My Time**, **What-if**, saved scenarios, CSV/PNG/print, share links
- Static SPA — no backend, no API keys; data in `localStorage`

## Stack

React + TypeScript + Vite. Base path: `/true-cost-of-living/`.

## Local development

```bash
npm ci
npm run dev
```

Open the URL Vite prints (app is served under `/true-cost-of-living/`).

```bash
npm test
npm run build
npm run preview
```

## City reference data

JSON files live in `src/data/cities/`. Each reference includes city, country, amount, currency, category, source URL, period, date, type, and qualifications. Cities without verified figures ship empty `references` and instruct users to enter their own estimate.

## GitHub Pages deploy

1. Create the GitHub repository `DenisLopDev/true-cost-of-living` (if it does not exist).
2. Push `main`.
3. In the repo **Settings → Pages**, set Source to **GitHub Actions**.
4. The workflow `.github/workflows/deploy-pages.yml` runs tests, builds, and deploys `dist/`.
5. Post-build `scripts/spa-fallback.mjs` copies `index.html` to `404.html` and to each deep route (`share/`, `compare/`, …) so GitHub Pages returns HTTP 200 for direct links.

### If this machine has no GitHub remote yet

From the project root (after `git init` if needed):

```bash
# Create the repo (requires gh auth as DenisLopDev)
gh repo create DenisLopDev/true-cost-of-living --public --source=. --remote=origin --push

# Or create empty then push:
# gh repo create DenisLopDev/true-cost-of-living --public
git init
git branch -M main
git remote add origin https://github.com/DenisLopDev/true-cost-of-living.git
git add .
git commit -m "Initial release: True Cost of Living"
git push -u origin main
```

Then enable Pages → GitHub Actions as above. Site URL:

https://denislopdev.github.io/true-cost-of-living/

## License

Source © Denis Lop. Reference statistics remain subject to their original publishers’ terms.
