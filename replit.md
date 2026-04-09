# STAS Daily Intelligence Newsletter

## Overview

A premium B2B intelligence newsletter platform for STAS — a Belgian aluminum trailer manufacturer. Built for leadership and sales teams to consume daily intelligence on macro-economic trends, trailer industry news, and voice of the customer insights.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/stas-newsletter) — dark navy/amber STAS brand theme
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Charts**: Recharts (price trend charts)

## Key Features

1. **John's Morning Briefing** — STAS mascot character gives 3 daily highlights (critical/high/medium importance) with colored importance badges
2. **Macro Economic Block** — Articles from De Tijd, VRT NWS, Bloomberg with STAS impact analysis, source filter pills
3. **Transport & Trailer Block** — Articles from Global Trailer, TIMOCOM, BCG, ACEA with STAS impact, source filter pills
4. **Voice of the Customer** — Social media insights from trailer brand Facebook/LinkedIn pages (Benalu, Schmitz, Knapen, Wielton, etc.) — quote-style cards with brand images
5. **Market Price Trends** — 3-month charts for Aluminum, Diesel (BE/FR/DE/UK), Steel HRC, Oil, Gas, EURIBOR with auto-scaled Y-axes
6. **Daily Rating System** — Thumbs up/down on each article (Relevant/Overslaan), buttons turn solid on click
7. **Article Cards** — 5-per-row cards with Unsplash images, bullet summaries, always-visible STAS Impact section
8. **Multi-language UI** — Dutch (default), English, German, French — toggle in header switches all UI labels instantly
9. **Brand/Country Filters** — Voice section has brand and country filter pills

## Database Schema

- `articles` — curated news articles with summaries, bullets, keywords, STAS impact analysis
- `ratings` — user thumbs up/down ratings per article
- `prices` — 90 days of market price data (10 commodities, daily)
- `highlights` — John's 3 daily highlights
- `voice_posts` — social media posts from trailer brand communities

## API Endpoints

- `GET /api/articles` — filter by category (macro/transport/voice), date, source
- `GET /api/articles/stats` — counts by category
- `POST /api/ratings` — rate an article (1=up, -1=down)
- `GET /api/ratings/preferences` — learned user preferences from ratings
- `GET /api/prices` — 3-month price history by type
- `GET /api/prices/summary` — current price tickers with trend direction
- `GET /api/highlights` — John's daily 3 highlights
- `GET /api/voice` — voice of customer posts, filter by country/brand

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Seeding

To re-seed the database:
```bash
pnpm --filter @workspace/api-server add -D tsx
pnpm --filter @workspace/api-server exec tsx src/seed.ts
```

## Content Sources Monitored

**General News:** De Tijd, VRT NWS, Bloomberg Europe

**Trailer Industry:** Global Trailer Magazine, TIMOCOM, BCG, ACEA, INSEE

**Tippers:** Benalu, Legras, Reisch, Mega, Kempf, Schmitz Cargobull, Wielton, Langendorf, Schwarzmüller, Krone Group, Tisvol, Freuhauf

**Moving Floors:** Knapen, Krone Group, Schwarzmüller, Kraker, Legras, Reisch, TMT, TrailerTex Polska, Mtrax SRL

**Price Data Sources:** Ariva.de (Aluminum LME), Regional diesel averages (BE/FR/DE/UK), MEPS (Steel HRC), Energy exchanges (Oil/Gas), ECB/financial markets (EURIBOR/IRS)
