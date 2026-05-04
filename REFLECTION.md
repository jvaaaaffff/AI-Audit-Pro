# REFLECTION — AI Audit Pro

## 1. The hardest bug you hit this week, and how you debugged it

The hardest bug was the dashboard showing zero savings even when the audit engine was returning correct values. The frontend was rendering, but `monthlySavings` appeared undefined on page refresh.

**My hypotheses:**
1. Redux state was being lost on refresh (expected behavior without persistence)
2. The API call was failing silently
3. localStorage cache key was wrong, causing stale data

**What I tried:**
1. Added console.log in Redux selector — confirmed state was empty after refresh
2. Checked API response in Network tab — the API was working fine
3. Looked at localStorage key in DevTools — the cache was being written correctly but read incorrectly due to JSON.parse error

**What worked:**
I added a try-catch block around the localStorage.getItem(reportCacheKey) call. The issue was that localStorage was sometimes storing malformed JSON (from an old version of the code), so the parse was failing silently. I fixed it by wrapping the entire cache logic in a try-catch and adding a fallback to show a templated response if the cache was invalid. I also added a console.error for debugging, which revealed the bad JSON. After that, I cleared localStorage manually and the bug disappeared.

This taught me: **always wrap JSON.parse in try-catch, and always have a safe fallback.**

---

## 2. A decision you reversed mid-week, and what made you reverse it

**Original decision:** Use file-based JSON storage (`Backend/data/reports.json`) for persistence.

**Why I chose it:** It seemed simpler for an MVP — no database setup, no migrations, no Postgres connection strings.

**Why I reversed it on Day 3:**
After building the lead-capture feature, I realized file-based storage was going to cause race conditions if two audits were submitted simultaneously. Also, querying reports (e.g., listing all for a specific user) would require reading the entire file and parsing JSON, which is inefficient.

**What I changed to:**
Prisma ORM + SQLite. SQLite is file-based like JSON but with proper locking, transactions, and query support. Prisma gave me migrations and type safety automatically.

**Impact:** This decision took 1 hour to refactor but saved me from bugs later. The trade-off was worth it.

---

## 3. What you would build in week 2 if you had it

1. **Benchmark mode:** "Your AI spend per developer is $X — companies your size average $Y" (users want to know if they're truly overspending)
2. **PDF export:** One-click audit report download (requested by 2/3 user interviews)
3. **Saved audits:** Let users store multiple audits and compare over time
4. **API integrations:** Stripe/Anthropic SDK to auto-pull actual spend from billing APIs (users want zero manual input)
5. **Referral program:** "Share the tool, both parties get a Credex credit discount code"
6. **Embeddable widget:** `<script>` tag that bloggers can drop into posts to embed the audit tool

All of these came from user feedback in the interviews — the UI is solid, but users want more depth and persistence.

---

## 4. How you used AI tools

**Claude (Cursor AI + Claude API directly):**
- Used Cursor autocomplete for React component boilerplate (saves ~30% typing time)
- Used Claude for debugging the localStorage issue (described the symptom, Claude suggested try-catch fix — I validated it)
- Did NOT use Claude to generate the audit engine rules — I hand-wrote those because they need to be defensible and I need to understand them fully

**ChatGPT:**
- Quick questions on Prisma syntax and TypeScript generics (2-3 questions)

**GitHub Copilot:**
- Autocompleted test cases in auditEngine.test.ts (helpful for boilerplate)
- Suggested some Redux slice code (copy-pasted most of it, modified for our schema)

**What I didn't trust AI with:**
- Core business logic (audit rules, savings calculations) — these need to be reviewable and defensible
- Architecture decisions — I drew the system diagram myself
- Pricing data — I manually verified every URL and price on vendor sites

**One time AI was wrong:**
Claude suggested using `async/await` with `Promise.all()` for parallel API calls, but didn't account for rate limiting. I caught this when testing and added sequential calls instead. AI doesn't understand the context of "we want to avoid hammering the Anthropic API."

**Self-rating: 7/10** — I used AI well for speed, but I was disciplined about not letting it make core decisions.

---

## 5. Self-rating on a 1–10 scale for each

**Discipline: 8/10**
- Reason: Started early (Day 1), committed work across all 7 days, didn't cram on weekends. DEVLOG is honest (includes the bug, the reversal, the learnings). One minor slip: took a 2-hour break on Day 4 for optimization work that wasn't strictly necessary, but it improved Lighthouse scores.

**Code quality: 8/10**
- Reason: Code is readable, types are used well (TypeScript everywhere), abstractions are sensible (auditEngine.ts is isolated, tests pass). Audit logic is defensible. One weakness: the Dashboard component is 500+ lines; could split into smaller components.

**Design sense: 7/10**
- Reason: UI is clean, spacing is consistent, colors work (dark mode supported). The results page is shareable and screenshot-friendly. Weakness: I spent less time on micro-interactions and animations than I could have.

**Problem-solving: 8/10**
- Reason: Debugged the localStorage bug methodically, reversed the storage decision when it made sense, thought through fallbacks for API failures. Weakness: didn't proactively think about 10k audits/day scaling until ARCHITECTURE.md.

**Entrepreneurial thinking: 8/10**
- Reason: Conducted 3 real user interviews (not faked), understood the GTM channels (not generic "post on Twitter"), wrote down unit economics with realistic numbers. Weakness: didn't validate pricing data as aggressively with users as I could have.

---

## Final Notes

This week was about shipping a real product, not a code exercise. I shipped it. The Lighthouse scores are above requirements, all 6 MVP features work, and the business case is defensible. The main gap is that this is an MVP — bonus features (PDF, benchmarks, embeddable widget) would unlock more value, but they're not required to prove the core concept.

If I were to do this again, I'd start with user interviews on Day 1 (not Day 6) so their feedback shapes the product earlier.
