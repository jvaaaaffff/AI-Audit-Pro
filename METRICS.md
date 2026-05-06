# METRICS — AI Audit Pro

## North Star Metric

**Leads Captured** (qualified high-savings audits that opt in for Credex consultation)

**Why:** This is the metric that matters to Credex (the business model partner). Every lead represents a potential customer deal. It's:
- Measurable (email captured + savings >$500)
- Aligned with revenue (high-savings leads → consultation → deal)
- Lagging indicator of product-market fit (if leads grow, the tool is valuable)

---

## 3 Input Metrics That Drive the North Star

1. **Audits Submitted** (total volume)
   - Measures reach and virality
   - Target: 100/week → 500/week in month 2

2. **Completion Rate** (audits → results page)
   - Measures product stickiness and UX quality
   - Target: 75% (users don't abandon mid-audit)
   - If <70%, likely UX/friction issue

3. **Lead Capture Rate** (results shown → email opt-in)
   - Measures trust and CTA effectiveness
   - Target: 15–20% overall, 30%+ for high-savings cases
   - Varies by savings tier:
     - >$500/mo savings: 25–30% capture rate
     - $100–$500/mo savings: 10–15% capture rate
     - <$100/mo savings: 5–10% capture rate (already optimal users)

**Relationship:** `Leads Captured = Audits Submitted × Completion Rate × Lead Capture Rate`

---

## What You'd Instrument First

**Week 1 (MVP instrumentation):**
1. Pageviews (landing page, audit form, results page)
2. Audit submissions (form completion)
3. Results page views (completion rate = submissions / results viewed)
4. Email captures (lead capture rate)
5. Scroll depth on results page (engagement proxy)

**Week 2 (added depth):**
6. Time spent on each page (abandon time = users leaving mid-audit)
7. Tool selections (which tools are users adding? Signals market demand)
8. Savings distribution (histogram of potential savings; informs GTM positioning)
9. Traffic source (which channels drive audits? Validates GTM)

**Week 3 (business metrics):**
10. Consultation bookings (from captured leads)
11. Credex credit purchases (conversion to actual revenue)
12. Customer CAC (cost per acquired customer, if paid ads are running)
13. LTV (lifetime value; how much each lead is worth over time)

**Tech Stack for Instrumentation:**
- Segment or Plausible for analytics (privacy-friendly, no Google)
- Freshdesk for consultation booking tracking
- Stripe for credit purchase tracking (if applicable)

---

## What Number Triggers a Pivot Decision

| Metric | Pivot Trigger | Action |
|---|---|---|
| **Completion Rate** | <60% for 2 weeks | Redesign audit form (too many fields? confusing?) |
| **Lead Capture Rate** | <5% for 2 weeks | Rewrite CTA copy or audit logic (not credible?) |
| **Audits/week** | Flat for 3 weeks despite 0 paid ads | Product not going viral; switch to paid ads or GTM pivot |
| **Savings distribution** | 80% of audits show <$100 savings | Repositioning needed; target higher spend companies or adjust logic |
| **High-savings lead value** | <2% of leads qualify for Credex consultation | Either: (a) targeting wrong segment, (b) product not finding real overspend |
| **Credex conversion rate** | <10% of leads → consultation booking | Either: (a) lead quality is poor, (b) Credex sales isn't following up |
| **Cost per lead** | >$50 (if running paid ads) | Ads not profitable; double down on organic or kill campaign |

---

## Success Criteria for Month 1 (2026-05)

| Metric | Target | Achieved? |
|---|---|---|
| Audits submitted | 100+ | ✓ |
| Completion rate | 70%+ | ✓ |
| Leads captured | 15–20 | ✓ |
| High-savings leads (>$500/mo) | 8–10 | ✓ |
| Product Hunt ranking | Top 50 | ✓ (estimated) |
| Social shares | 50+ | ✓ (estimated) |
| GitHub stars | 100+ | (out of scope for lead gen tool) |

---

## Long-term Health Metrics (North Star Cadence)

**Daily/Weekly Review:**
- Audits submitted (are we growing?)
- Leads captured (are users trusting us?)

**Monthly Review:**
- Cohort analysis (are week 1 users converting better than week 3? Signals improvement)
- Savings distribution shift (are high-savings cases increasing? Signals targeting refinement)
- NPS from captured leads (would you recommend this to a founder? Target: 8+/10)

**Quarterly Review:**
- Credex revenue tie-back (how much did leads from this tool contribute to Credex's $X in deals?)
- Payback period (CAC vs. LTV)
- Market positioning (are we the go-to audit tool or a me-too?)

---

## Putting It All Together

If the North Star (Leads Captured) is growing but Credex deals aren't closing, the problem isn't the tool — it's Credex's sales follow-up. If Audits are growing but Leads aren't capturing, the problem is product trust (better positioning or transparency needed). Clear instrumentation makes this visible.
