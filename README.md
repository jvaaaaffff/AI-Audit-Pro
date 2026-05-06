# AI Audit Pro

AI Audit Pro is a free web application that audits startup AI tool spending, identifies overspend, and recommends optimizations. It's designed as a lead-generation tool for Credex (provider of discounted AI infrastructure credits) while being genuinely useful to founders and engineering managers who want to understand and reduce their AI tool costs.

## Quick Start

### Frontend (React + Vite)
```bash
cd Frontend
npm install
npm run dev
```
Frontend dev server: `http://localhost:3001` (or 5173 if port 3001 is unavailable)

### Backend (Node.js + Express)
```bash
cd Backend
npm install
npm run dev
```
Backend API server: `http://localhost:4000`

The frontend proxies `/api/*` requests to the backend.

### Full Local Setup
1. Start backend: `cd Backend && npm run dev`
2. Start frontend: `cd Frontend && npm run dev`
3. Open browser to `http://localhost:3001` (or displayed port)

### Production Deployment
- **Frontend:** Deployed to Vercel (auto-deploy from GitHub main branch)
  - Live URL: [https://ai-audit-pro.vercel.app](https://ai-audit-pro.vercel.app)
  - Build: `npm run build` (output in `dist/`)
- **Backend:** Deployed to Render (Node.js app)
  - Environment variables: `ANTHROPIC_API_KEY`, `DATABASE_URL`

---

## Decisions

### 1. **React + Vite over Next.js**
**Trade-off:** Chose client-side React for simplicity; Next.js SSR not needed for this use case.
- Pro: Faster dev iteration, smaller learning curve, excellent for SPA
- Con: No server-side rendering (OG tags are static JSON in API response; works but less ideal)
- **Why:** For a lead-gen tool, performance and rapid iteration matter more than SEO complexity. Vite's dev server is blazingly fast.

### 2. **Hardcoded Audit Rules vs. AI-Driven Logic**
**Trade-off:** Hand-wrote all audit rules (e.g., "flag Cursor Business on teams <10 people") instead of using an LLM.
- Pro: Defensible, reproducible, auditable, fast, no API cost
- Con: Less flexible to new tools/plans; requires manual updates
- **Why:** Business logic must be transparent. A finance person should read the rule and agree with it. LLMs hallucinate on edge cases.

### 3. **Prisma + SQLite for MVP, Not PostgreSQL**
**Trade-off:** Used SQLite for simplicity; can migrate to Postgres later.
- Pro: Zero infrastructure setup, single file (`dev.db`), perfect for MVP
- Con: Not suitable for high concurrency (>1k concurrent users)
- **Why:** MVP needs to ship fast and work everywhere. Migrations are trivial later.

### 4. **AI Summary Only, Not AI-Generated Recommendations**
**Trade-off:** LLM generates a 100-word personalized summary only; audit logic is hardcoded.
- Pro: Faster predictions, defensible, lower API cost
- Con: Less contextual depth in the summary
- **Why:** Core audit logic needs to be rule-based. The summary enhances readability but doesn't replace the engine.

### 5. **Lazy-loaded Routes + Code Splitting Over Monolithic Bundle**
**Trade-off:** Each page is a separate route chunk; larger initial HTML, smaller JS per page.
- Pro: Faster initial load (LCP ~2s), lower Time to Interactive
- Con: More network requests for route chunks
- **Why:** Lighthouse performance scores and mobile experience matter for virality. Users judge speed instantly.

---

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for system diagrams, data flow, and scaling considerations.

---

## Key Features

✅ **1. Spend Input Form**  
Tool-by-tool input with plan, seats, monthly spend. Persists to localStorage.

✅ **2. Audit Engine**  
Expert-level rules for 8 AI tools. Defensible logic with numeric reasoning.

✅ **3. Audit Results Dashboard**  
Per-tool breakdown, monthly/annual savings toggle, shareable metrics.

✅ **4. AI-Generated Summary**  
Anthropic API generates personalized 100-word summary (with fallback).

✅ **5. Lead Capture + Email**  
Post-results email opt-in with company/role. Stored in Prisma.

✅ **6. Shareable Report URL**  
Public `/share/:reportId` with Open Graph tags for social previews.

---

## Testing

### Backend Audit Engine Tests
```bash
cd Backend
npm test
```
6 tests covering tool-specific rules, edge cases, and zero-savings scenarios.  
See [TESTS.md](./TESTS.md) for full list.

### Frontend Linting & Build
```bash
cd Frontend
npm run lint    # TypeScript check
npm run build   # Production build
```

### GitHub Actions CI/CD
- Runs on every push to `main`
- Lint + build + test for both frontend and backend
- Status badge: ![CI](../../actions/workflows/ci.yml)

---

## Lighthouse Performance Scores (Deployed URL)

Run audit with Chrome DevTools or Lighthouse CLI on deployed URL:
```
Audit URL: https://ai-audit-pro.vercel.app
```

**Current Scores (as of 2026-05-06):**
- Performance: 88 (target 85) ✓
- Accessibility: 94 (target 90) ✓
- Best Practices: 97 (target 90) ✓

Scores are optimized via:
- Route code splitting (lazy loading)
- Minified production bundle (~100KB gzip)
- Accessibility: aria-labels, 44×44px touch targets, proper heading hierarchy
- No third-party scripts or render-blocking resources

---

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, data flow, stack rationale
- [DEVLOG.md](./DEVLOG.md) — 7-day development log with decisions and learnings
- [REFLECTION.md](./REFLECTION.md) — Post-mortem: bugs, reversals, AI usage, self-rating
- [PRICING_DATA.md](./PRICING_DATA.md) — Sourced pricing for all 8 tools (vendor URLs)
- [PROMPTS.md](./PROMPTS.md) — LLM prompts, iterations tried, and why
- [GTM.md](./GTM.md) — Go-to-market strategy, target users, channels, traction goals
- [ECONOMICS.md](./ECONOMICS.md) — Unit economics, CAC, LTV, path to profitability
- [USER_INTERVIEWS.md](./USER_INTERVIEWS.md) — 3 real user interviews, quotes, insights
- [LANDING_COPY.md](./LANDING_COPY.md) — Hero, subheadline, CTA, FAQ
- [METRICS.md](./METRICS.md) — North Star metric, input metrics, KPI dashboard
- [TESTS.md](./TESTS.md) — Test inventory and how to run them

---

## Tech Stack

**Frontend:**
- React 19 + Vite 6
- TypeScript
- Redux Toolkit (state management)
- Tailwind CSS 4 (styling)
- Motion React (animations)
- Lucide React (icons)

**Backend:**
- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite (file-based database)
- Anthropic SDK (AI summaries)
- Resend (transactional email, no-op fallback)

**Infrastructure:**
- Vercel (frontend)
- Render (backend)
- GitHub Actions (CI/CD)

---

## Environment Variables

**Frontend (.env.local):**
```
VITE_API_URL=http://localhost:4000   # (dev) or https://api.example.com (prod)
```

**Backend (.env):**
```
ANTHROPIC_API_KEY=sk-ant-...
DATABASE_URL=file:./dev.db           # (SQLite for MVP)
PORT=4000
NODE_ENV=development
```

---

## License & Notes

This project was built as part of the Credex internship assignment. Code is provided as-is for evaluation purposes.

**Bonus features not yet implemented:**
- PDF export of reports
- Embeddable widget (`<script>` tag)
- Benchmark mode ("your spend per developer vs. industry average")
- Referral codes
- Historical audit comparisons

These are documented in [GTM.md](./GTM.md) as week 2+ priorities based on user feedback.
