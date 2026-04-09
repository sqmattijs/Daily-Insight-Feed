# STAS Daily Intelligence Newsletter

## Overview

A premium B2B intelligence newsletter platform for STAS — a Belgian aluminum trailer manufacturer. Built for leadership and sales teams to consume daily intelligence on macro-economic trends, trailer industry news, and voice of the customer insights.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/stas-newsletter) — STAS Navy/Green brand theme
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Charts**: Recharts (price trend charts)

## Key Features

1. **STAS Dagelijkse Briefing (John's Briefing)** — STAS mascot John gives 3 daily highlights directly based on "The 3 Things Your Customers Worry About" from the STAS Sales Insight Report (April 2026): brandstof (+€10-14K/year), aluminium TCO (€0.004/km vs €0.08/km diesel), financiering (EURIBOR 2.10%, 80-90% gefinancierd).
2. **Departementsbriefing** — Tabbed section (Sales/Marketing/Procurement/HR) with concrete actions per department. Sales tab shows per-country cost/km table (BE/NL/DE/FR/UK/PL) with exact PDF data. All content based on STAS Sales Insight Report.
3. **Market Price Trends** — 3-month charts for Aluminum (LME €2,685→€3,259 +21%), Steel HRC (MEPS), Diesel (BE/NL/FR/DE — exact PDF values), Oil (ICE Brent), Gas (TTF €33→€50 +52%), EURIBOR 3M (2.05%→2.10%). All prices calibrated to STAS Sales Insight Report April 2026.
4. **Macro Economic Block** — 4 curated articles (only STAS-relevant): CBAM + BCG trailer market + Schmitz Romania + ACEA -8.2%.
5. **Transport & Trailer Block** — Same 4-article selection as macro.
6. **Stem van de Dag (Voice Section)** — Social media insights from 6 countries (BE, NL, DE, FR, UK, PL) with per-country flags, transporter quotes, STAS klantenperspectief, and Sales & Marketing aanpak tip block (navy gradient header). External post link.
7. **Daily Rating System** — Thumbs up/down on each article (Relevant/Overslaan), buttons turn solid on click.
8. **Article Cards** — Cards with Unsplash images, bullet summaries, always-visible STAS Impact section, publishedAt date badge with real dates.
9. **Multi-language UI** — Dutch (default), English, German, French — toggle in header switches all UI labels instantly. Articles served in language matching current selection (NL primary, EN fallback).

## Brand Colors

- **Navy**: `#002856`
- **Green**: `#3fa535`
- **White**: `#ffffff`
- **Borders**: `#ebeff5`
- **Section headers**: `linear-gradient(135deg, #002856 0%, #003d80 100%)`
- **STAS Logo**: `@assets/stas_1775767406880.png` with `mixBlendMode:'multiply'`
- **John Mascot**: `@assets/JOHN_for_web_clean_1775766400063.png`

## Database Schema

### articles
- `id`, `title`, `summary`, `bullets` (jsonb), `keywords` (jsonb), `source`, `sourceUrl`, `category` (macro|transport|voice), `language` (nl|en|de|fr), `stasImpact`, `publishedAt`, `likeCount`, `skipCount`, `imageUrl`
- Strategic keyword themes: Geopolitiek, Sustainability, Customer shift, Datagebruik, Technologie, Refurbishment, Circulaire economie, Cybersecurity

### voice_posts
- `id`, `brand`, `country`, `countryCode`, `content`, `sentiment` (positive|negative|neutral), `platform`, `postedAt`, `engagement`, `stasRelevance`, `postUrl`, `salesTip`

### prices
- `id`, `type`, `value`, `unit`, `currency`, `priceDate` — 90 days of trading day data with realistic spike patterns

### highlights
- `id`, `rank`, `title`, `message`, `category`, `importance` (critical|high|medium), `relatedArticleId`, `highlightDate`

## Seed Data

- **8 articles**: 4 NL + 4 EN (CBAM, BCG trailer market, Schmitz Romania, ACEA -8.2% only)
  - Real April 2026 publication dates and specific source URLs (deep links)
  - Strategic STAS-aligned keywords
  - EN fallback when requested language has no matching articles
- **715 price data points**: 90 days of trading data across 10 price types (incl. diesel_nl)
  - All calibrated to STAS Sales Insight Report April 2026:
  - Aluminum: €2,685→€3,259/t (+21%), Gas TTF: €33→€50/MWh (+52%)
  - Diesel BE: €1.72→€2.14/L (+24%), NL: €1.89→€2.46 (+30%), DE: €1.68→€2.11 (+26%), FR: €1.73→€2.17 (+25%)
  - EURIBOR: 2.05%→2.10% (flat)
- **3 highlights**: Directly from PDF "3 Things Customers Worry About" — brandstof, aluminium TCO, financiering
- **6 voice posts**: Per-country personas (BE, DE, UK, PL, FR, NL) all with `postUrl` and `salesTip`

## Key Files

- `artifacts/api-server/src/seed.ts` — Main seed file
- `artifacts/api-server/src/routes/articles.ts` — Articles API with language filter
- `artifacts/api-server/src/routes/voice.ts` — Voice posts API
- `lib/db/src/schema/voice.ts` — Voice posts table schema
- `artifacts/stas-newsletter/src/i18n/index.ts` — All 4-language translations
- `artifacts/stas-newsletter/src/components/VoiceGrid.tsx` — Voice section with per-country filter
- `artifacts/stas-newsletter/src/components/DeptBriefing.tsx` — Dept tabs (Sales/Marketing/Procurement/HR) with per-country cost/km table
- `artifacts/stas-newsletter/src/components/ArticleGrid.tsx` — Article section with language passthrough
- `artifacts/stas-newsletter/src/components/MarketPrices.tsx` — Price charts with source badges (diesel NL added)
- `artifacts/stas-newsletter/src/utils/articleImages.ts` — Image URL helpers

## Re-seeding the Database

```
pnpm --filter @workspace/db push
pnpm --filter @workspace/api-server exec tsx src/seed.ts
```

## STAS Strategic Context (for content curation)

- Market shrinking: STAS targets ~75-100% market recovery; brand loyalty declining; overcapacity post-COVID
- Strategy: **profitable growth over volume** — choose the right customers
- Core product strength: aluminum trailer (1.8t lighter than steel), corrosion resistance, 15-year lifecycle, >40m³ capacity
- Key markets: Belgium (home), Netherlands, Germany, France, UK, Poland
- Core segments: kipper (tipper), zelflosser (moving floor), circulaire economie, agro, recycling, bouw
- Dual manufacturing: Waregem (Belgium, aluminum) + Medias (Romania, steel chassis = EU, CBAM-proof)
