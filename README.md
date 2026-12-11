# Jayedul Market Intelligence

A dark, responsive market-research workspace built with React, TypeScript, and Vite. Its five-section navigation includes a home dashboard, real-forex market list, screenshot analyzer workspace, future watchlist, and profile/settings view.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Data integrity

This repository currently contains the UI foundation only. It has no connected identity provider, database, market-data feed, or chart-analysis service. The interface deliberately shows unavailable states instead of fabricated quotes, charts, or signals. Screenshot selection is previewed locally in the browser; it is not uploaded or analyzed.

Before enabling account access or market analysis, configure trusted server-side services, validate real-market versus OTC instrument metadata, and keep provider credentials out of browser code. Do not treat generated research as financial advice or a guarantee of future performance.

## Brand assets

The interface uses an original typographic identity and abstract market-inspired artwork. Character artwork supplied as One Piece imagery is not included in the repository.
