# NAMANGAN STEEL

Premium B2B industrial website for a steel rebar manufacturer & sales company based in Namangan, Uzbekistan.

**Core message:** "Namangandan — O'zbekiston bo'ylab sifatli armatura."

## Tech Stack

### Frontend (`client/`)
- React 18 + TypeScript
- Vite
- Tailwind CSS (dark luxury industrial theme)
- Framer Motion (premium micro-interactions)
- i18n: Uzbek (primary) / Russian / English

### Backend (`server/`) — backend-ready
- Node.js + Express
- PostgreSQL (via `pg`)
- Zod validation-ready
- REST API for products, orders, regions, reviews, stats

## Features
- Cinematic hero with quick-order panel & particles
- Animated trust metrics
- Product catalog with filters (Ø8–Ø20 mm)
- Smart price table (admin-editable)
- Rebar calculator (kg / tonna / metr / dona)
- About factory, production process timeline
- Why choose us, Uzbekistan sales map
- Customer types, certificates & quality
- Reviews carousel
- CTA + contact + footer
- AI "Steel Assistant" chat widget
- Order flow (conversion-optimized)
- SEO (meta, Open Graph, LocalBusiness + Product JSON-LD)
- Fully responsive (mobile-first, extremely polished on phones)

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development (client + server)
```bash
npm run dev
```
- Frontend: http://localhost:5173
- API: http://localhost:4000

Run only client:
```bash
npm run dev:client
```

### 3. Production build
```bash
npm run build
```

## Backend Setup (PostgreSQL)

1. Create a PostgreSQL database:
```sql
CREATE DATABASE namangan_steel;
```

2. Configure environment:
```bash
cp server/.env.example server/.env
# edit server/.env with your DATABASE_URL
```

3. Apply schema:
```bash
psql -d namangan_steel -f server/src/db/schema.sql
```

4. Start API:
```bash
npm run dev:server
```

## Admin Dashboard (future)
The architecture is ready for an admin panel to manage:
- Products, prices, stock
- Orders (new → processing → confirmed → completed → cancelled)
- Customers, regions, reviews, certificates
- Company statistics

Prices are stored in the database (not hard-coded), so admin can change them without touching code.

## Project Structure
```
Armatura/
├── client/               # React frontend
│   └── src/
│       ├── components/   # UI sections & widgets
│       ├── context/      # Order & language context
│       ├── data/         # Products, regions, seeds
│       ├── i18n/         # UZ / RU / EN translations
│       └── lib/          # Utilities
└── server/               # Express + PostgreSQL API
    └── src/
        ├── db/           # schema, migrations
        └── index.ts      # REST routes
```

## Mobile-First
The design is mobile-first and extremely polished on phones, with responsive grids, touch-friendly controls, and performant rendering.
