# 🏎️ PADDOCK — Beyond the Race

[![Next.js 16](https://img.shields.io/badge/Next.js-16.2.10%20(Webpack)-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Vitest-199%20Passing%20(18%20Suites)-3ECF8E?style=for-the-badge&logo=vitest)](./docs/09_TESTING_STRATEGY.md)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Postgres-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Circuits](https://img.shields.io/badge/F1%20Circuits-78%20Tracks-FF1801?style=for-the-badge&logo=formula1)](https://www.formula1.com/)

**PADDOCK — Beyond the Race** is an all-in-one Formula 1 platform featuring live telemetry standby/streaming, circuit reconnaissance, strategy analysis, post-qualifying ML race predictions, editorial news, and a personal workspace. Built with **Next.js 16.2.10 (App Router, `--webpack`)**, **React 19.2.4**, **TypeScript 5**, **Tailwind CSS v4**, **Chart.js**, **Three.js** (library installed; 3D viewer mount pending), **Python 3.10 + LightGBM**, and **Supabase**.

---

## 📘 Engineering Documentation Suite

| Document | Focus Area | Description |
| :--- | :--- | :--- |
| **[DESIGN.md](./DESIGN.md)** | Design System, Motion & Skeletons | Color tokens, typography, Hybrid Motion System, Skeleton Shader System, and SVG canvas standards |
| **[AGENTS.md](./AGENTS.md)** | Agent Rules & Invariants | Data integrity rules, Tailwind v4 gotchas, 2027 grid & motion system invariants |
| **[CLAUDE.md](./CLAUDE.md)** | Developer Cheat Sheet | Common commands, architecture summary, API routes, and testing conventions |
| **[01_PRD.md](./docs/01_PRD.md)** | Product Requirements | Product vision, target personas, problem statement, and roadmap |
| **[02_SRS.md](./docs/02_SRS.md)** | Software Requirements | Functional & non-functional system requirements and SLAs |
| **[03_USER_STORIES.md](./docs/03_USER_STORIES.md)** | User Stories & BDD | Agile epics, user stories, and Gherkin acceptance criteria |
| **[04_SYSTEM_ARCHITECTURE.md](./docs/04_SYSTEM_ARCHITECTURE.md)** | System Architecture | Next.js 16 + FastF1/Python + Supabase architecture diagrams |
| **[05_DATABASE_DESIGN.md](./docs/05_DATABASE_DESIGN.md)** | Database Design | PostgreSQL schema, ERD diagrams, triggers, and RLS policies |
| **[06_API_SPECIFICATION.md](./docs/06_API_SPECIFICATION.md)** | API Specification | All 13 live route handlers, validation rules, error codes, and caching |
| **[07_UI_UX_SPECIFICATION.md](./docs/07_UI_UX_SPECIFICATION.md)** | UI/UX Specification | Dark pit-wall design tokens, tire palettes, and canvas rules |
| **[08_SECURITY.md](./docs/08_SECURITY.md)** | Security Architecture | PKCE auth, hardened CSP, JWT cookies, and rate limiting |
| **[09_TESTING_STRATEGY.md](./docs/09_TESTING_STRATEGY.md)** | QA & Benchmarks | 18 Vitest suites (199 tests), Playwright config, benchmarks, and build status |
| **[10_DEPLOYMENT.md](./docs/10_DEPLOYMENT.md)** | Deployment & Ops | Environment matrix, Vercel/Docker deployment, and smoke tests |
| **[PREDICTOR_DATA_QUALITY_REPORT.md](./docs/PREDICTOR_DATA_QUALITY_REPORT.md)** | Predictor Data Quality | Dataset integrity verification |
| **[PREDICTOR_MODEL_EVALUATION.md](./docs/PREDICTOR_MODEL_EVALUATION.md)** | Predictor Evaluation | Model evaluation report (mirrors `models/predictor/v1.0.0/EVALUATION_REPORT.md`) |
| **[STRATEGY_LAB_REDESIGN_PLAN.md](./docs/STRATEGY_LAB_REDESIGN_PLAN.md)** | Strategy Lab Plan | Strategy Lab architecture and Clean Tabbed Cockpit specs |

---

## 🧭 Navigation & Core Tabs

| # | Tab | Route | Highlights |
| :---: | :--- | :--- | :--- |
| 1 | **Home** | `/` | Active real-time season lock (auto-rolls over to next season after the finale), countdown, live race intelligence, standings, news, and paddock insight |
| 2 | **Race Centre** | `/standings` | Full season calendar (including **2027**), driver & constructor standings, session schedules, race results, and year/filter controls |
| 3 | **Live & Replay** | `/live` & `/replay` | Honest live standby state (no demo data leakage), FastF1 GPS circuit tracks, URL-synced module sub-tabs (`?tab=...#live-module-...`), timing tower, tyre strategy, telemetry, and replay controls |
| 4 | **Analytics** | `/lab` | Strategy Lab cockpit: Pit Stop Review, Race Pace & Lap Deltas (`WhereWasTimeLost`), Tyre Stints & Wear Slopes, Circuit Demands, plus shape-matched skeleton loaders |
| 5 | **Predictor** | `/predictor` | Post-qualifying LightGBM/ensemble race win probabilities, pre-qualifying gating, **22-driver** 2027 dropdown podium picks, saved picks ledger, and SHA-256 audit history |
| 6 | **News** | `/news` | RSS/Atom aggregation with feed-first + batched `og:image`/`twitter:image` real photo extraction, category filtering, search, sorting, and hybrid publisher reading |
| 7 | **Explore** | `/gallery` | **78 F1 circuits** (26 modern calendar IDs + 52 historic/heritage venues), **386 core corner entries**, searchable `OriginMenu` circuit switcher, interactive 2D `CircuitMap`, and corner reconnaissance modal |
| 8 | **My Paddock** | `/account` | Profile settings, avatar presets, favourites, saved bookmarks, recent activity, submitted podium picks (clearly labeled browser-local `localStorage`), and cloud-synced Supabase `telemetry_presets` CRUD |

Additional routes include `/drivers`, `/teammates`, `/compare`, `/schedule`, `/tracker`, `/forgot-password`, `/update-password`, `/auth/callback`, `/unauthorized`, and legal/support pages (`/privacy`, `/terms`, `/cookies`, `/security`, `/accessibility`, `/acceptable-use`, `/disclaimer`, `/support`).

---

## ✨ Platform Engineering Highlights

### 1. Confirmed 2027 FIA Formula 1 Grid (11 Teams, 22 Drivers)
Updated across driver media, teammate comparisons, predictor pickers, tracker fallbacks, auth team selection, and account preferences — including **Audi** (`#27` Hülkenberg, `#5` Bortoleto), **Cadillac** (`#11` Pérez, `#77` Bottas), **Haas** (`#87` Bearman, `#50` Rafael Câmara), **Racing Bulls** (`#30` Lawson, `#41` Lindblad), and **Red Bull** (`#3` Verstappen, `#6` Hadjar), alongside automatic post-finale season rollover (`app/lib/seasonRollover.ts`).

### 2. Strict Data Integrity (No Demo Leakage)
- **Live & Replay (`/live`)**: `DEMO PREVIEW` mode removed; live timing starts genuinely empty and shows honest standby/unavailable states when no live session is streaming.
- **Tracks Registry (`app/lib/tracksRegistry.ts`)**: All 9 former synthetic placeholder paths replaced with downsampled FastF1 GPS coordinates. `CircuitMap.tsx` surfaces honest `CIRCUIT DATA UNAVAILABLE` + retry instead of stub fallback geometry.
- **API Honesty**: `/api/weather` returns HTTP `400` when `lat`/`lon` are missing/invalid (no Baku fallback). `/api/auth/login` returns `400` on malformed JSON. `/api/auth/register` returns `502`/`503` if Supabase registration fails (no fake-success local JWT).
- **Storage Transparency (`/account`)**: Browser-local features (`localStorage` — saved items, activity, interests, avatar, compact density, submitted picks) are explicitly separated from Supabase cloud-synced data (`telemetry_presets`, `race_prediction_snapshots`).

### 3. Paddock Hybrid Motion System (Zero External Animation Libraries)
Implemented in [`app/components/ui/Motion.tsx`](./app/components/ui/Motion.tsx), [`app/components/ui/Toast.tsx`](./app/components/ui/Toast.tsx), and `.pk-*` utilities in [`app/globals.css`](./app/globals.css) with zero external animation dependencies:
- **Primitives**: `PageTransition`, `GlideSegmented` / `useGlideIndicator`, `OriginMenu`, `MagneticButton` / `MagneticLink`, `ProgressButton`, `InteractiveCard` (tilt + spotlight), `ParallaxMedia` (with `onError` support), `SquashToggle`, `RollingCounter`, `ChartDrawReveal`, `ProgressRing`, modal backdrop/panel transitions (`.pk-modal-backdrop`, `.pk-modal-panel`), staggered card/row reveals (`.pk-stagger`, `.pk-row-enter`), and spring toasts (`.pk-spring-toast`).
- **Accessibility**: Cursor-reactive effects are strictly gated behind `(any-hover: hover) and (any-pointer: fine)` and all animations/transitions respect `prefers-reduced-motion: reduce`.
- **Tailwind CSS v4 Note**: Use inline `style` for dynamic state overrides or suffix `!` (`absolute!`) — prefix `!` modifiers from Tailwind v3 are ignored in v4.

### 4. Global Skeleton Shader System
Centralized shimmer placeholders in [`app/components/ui/Skeleton.tsx`](./app/components/ui/Skeleton.tsx) matching component layouts across all tabs (including `SkeletonChartPanel` and `SkeletonStandingsTable`).

### 5. Real Editorial Photo Extraction (`/api/news`)
[`app/api/news/route.ts`](./app/api/news/route.ts) prioritizes feed XML media tags (`<media:content>`, `<media:thumbnail>`, `<enclosure>`, `<img>`), inspects both `twitter:image` and `og:image`, caches resolved URLs in memory (`ogImageCache`, capped at 200), and scrapes missing images politely in batches of 4 (`6000ms` timeout).

---

## 🛠️ Environment Setup (`.env.local`)

Copy `.env.example` to `.env.local` and supply your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
JWT_SECRET=your-secure-jwt-secret-key
```

> Local dev auth bypass is **never** enabled by default and is strictly gated behind `localhost`/`127.0.0.1`, `NODE_ENV=development`, and explicit `ENABLE_DEV_AUTH_BYPASS=true` + `NEXT_PUBLIC_ENABLE_DEV_AUTH_BYPASS=true`.

---

## 🚀 Running Locally

**Requirement**: Node.js **22+** (for `@supabase/supabase-js`) and Python **3.10+** (for ML model inference checks).

```bash
# 1. Install dependencies
npm install

# 2. Start Next.js development server (webpack)
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🧪 Testing & Verification

```bash
# TypeScript check (strict zero-error policy)
npx tsc --noEmit

# Unit & integration tests (18 suites, 199 tests)
npm test

# Benchmark suite (1,000-op throughput)
npm run test:benchmark

# Production build (38/38 routes)
npm run build

# ESLint check
npm run lint
```

Playwright configuration lives at [`playwright.config.ts`](./playwright.config.ts) with specs under `tests/e2e/paddock.spec.ts` (excluded from Vitest and TypeScript `tsconfig.json`).

---

## 📋 Known Deferred Items

- **Explore 3D WebGL viewer**: [`app/lib/circuitMesh.ts`](./app/lib/circuitMesh.ts) defines `buildCircuitMesh` using `three`, but no WebGL `<canvas>` viewer is mounted on `/gallery` yet.
- **Pre-existing ESLint findings**: `npm run lint` currently reports pre-existing warnings/errors (15 errors / 36 warnings, e.g., `react-hooks/refs`, `react-hooks/immutability`) outside the motion rollout.
- **Live Supabase profile/presets**: `GET /api/profile` and `telemetry_presets` CRUD require a real signed-in Supabase Auth session (they report errors honestly under the local dev bypass).
- **Housekeeping**: Explore top header badges still display legacy `24 CIRCUITS` / `1950–2026` copy, and `app/gallery/components/CircuitSelector.tsx` is unused.
