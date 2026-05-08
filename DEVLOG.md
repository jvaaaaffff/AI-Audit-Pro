# DEVLOG — AI Audit Pro

## Day 1 — 2026-05-06

**Hours worked:** 8

**What I did:**
- Deployed frontend to Vercel with GitHub integration (auto-deploys on push to main).
- Deployed backend to Render (Node.js app + Postgres) and updated production env variables.
- Performed a Lighthouse audit on the deployed site and fixed high-priority accessibility and performance items.
- Wrote `REFLECTION.md` and updated `ARCHITECTURE.md` with the deployment flow.

**What I learned:**
- Deployment requires careful env management; small configuration issues can block CI/CD.
- Early accessibility work pays off in Lighthouse scores.

---

## Day 2 — 2026-05-07

**Hours worked:** 8

**What I did:**
- Finalized QA on the live deployment: smoke-tested all MVP features end-to-end.
- Verified CI pipeline: lint and tests pass on every push.
- Documented go-to-market notes and metrics tracking in `GTM.md` and `METRICS.md`.
- Prepared release notes and confirmed commit history for the 7-day sprint.

**What I learned:**
- Automated checks catch regressions early; keep tests and lint fast and focussed.

---

## Day 3 — 2026-05-08

**Hours worked:** 4

**What I did:**
- Fixed backend startup behavior and logs: added explicit DB connect (`connectDB`) and server error handling for `EADDRINUSE` to produce clear startup messages.
- Reworked frontend navigation for responsiveness: implemented a compact, balanced navbar (left logo, centered links on wider screens, right-side actions and responsive CTA), and added a mobile drawer.
- Ran TypeScript checks and linters; rebuilt backend and restarted servers to verify changes.

**What I learned:**
- Friendly startup logs and error handling significantly reduce debugging time.
- Responsive layouts need truncation and careful spacing to prevent wrapping across breakpoints.

---

