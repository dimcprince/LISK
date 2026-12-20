# LISK — Premium Custom Menswear

A clickable, mobile-first web prototype for LISK premium custom menswear. Built with React, TypeScript, Tailwind CSS and Vite. All data is mocked — state lives in React context and `localStorage`. No backend, no real authentication, no real payments.

## Screens

1. **Catalogue** — browse garments with search, category filters, and a currency switcher (NGN / USD / GBP / EUR).
2. **Garment Customizer** — fabric, colour, lapel, pockets, vents, buttons, lining, monogram, tailor notes, and a mock reference photo upload. Save designs as drafts.
3. **Guided Measurements** — cm/inches toggle with conversion, per-field guides, out-of-range warnings (flagged for tailor review), fit preference, occasion date, delivery details, and quantity.
4. **Cart & Checkout** — full order summary, Pay in Full vs 50% deposit, and a mock payment that generates a demo receipt.
5. **Order Tracker** — five stages from Order Confirmed to Dispatched & Delivered, with Confirm Fit / Request Adjustment actions and a demo stage-advance control.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## GitHub Pages

The production build uses the `/LISK/` base path and hash routing so the app works at `https://dimcprince.github.io/LISK/`.

`.github/workflows/pages.yml` builds and deploys the app on pushes to `main` and manual workflow dispatches. In repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.

## Project structure

- `src/data/mockData.ts` — all mock data (garments, options, currencies, measurement ranges, stages)
- `src/store/AppContext.tsx` — global state with `localStorage` persistence
- `src/pages/` — the five screens
- `src/components/` — layout, currency switcher, stage tracker
