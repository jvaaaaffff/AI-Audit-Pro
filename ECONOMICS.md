# ECONOMICS — Unit Economics for AI Audit Pro

## Lead Value to Credex

**Assumption:** A "high-savings" lead (monthly savings >$500) is worth more to Credex than a "low-savings" lead.

**Conversion path:**
1. User completes audit (free, no friction)
2. High-savings users see Credex CTA; some book a consultation
3. Credex has a conversation, qualifies the opportunity
4. If qualified, they offer credits

**High-savings lead value:**
- Average deal size: $3,000 (12-month commitment of saved credits)
- Credex margin on credits: 20–30% (they buy bulk, resell at discount)
- Gross profit per deal: $600–$900
- Probability this lead converts to a deal: 30% (not all consultations close)
- **Expected value per high-savings lead: $180–$270 (being conservative: $200)**

**Medium-savings lead value ($200–$500/mo savings):**
- Average deal size: $1,200
- Margin: 25%
- Gross profit: $300
- Probability: 20%
- **Expected value: $60**

**Low-savings lead value (<$100/mo savings):**
- No Credex opportunity (savings too small)
- Value is in brand lift + data (Credex learns market trends)
- **Expected value: $10** (goodwill)

---

## CAC (Customer Acquisition Cost) by Channel

From GTM plan above:

| Channel | Cost (organic) | Leads per 100 audits | CAC |
|---------|---|---|---|
| Direct outreach | $0 (time) | 15–20 | ~$0 (time cost) |
| Product Hunt | $0 | 30–40 | $0 |
| IndieHackers | $0 | 10–15 | $0 |
| Slack communities | $0 | 5–10 | $0 |
| **Blended organic** | ~$50 (equivalent time value at $50/hr × 1 hr per 2 leads) | 15–18/100 | **~$3–5 per lead** |

**If paid (future):** Google Ads for "AI tool cost audit" estimated at $0.50/click, 5% conversion = $10/lead. Facebook Ads estimated at $1/click, 5% conversion = $20/lead.

---

## Conversion Rates & Path to Profitability

**Audit → Lead capture:** 20% (users trust after seeing results + Credex CTA present)

**Lead → Consultation booked:** 25% of leads (high-savings ones book; low-savings ignore)

**Consultation → Credit purchase:** 40% of booked consultations (Credex closes ~40% of qualified opportunities)

**Overall:** 100 audits → 20 leads → 5 consultations → 2 deals (average $2K each)

---

## Monthly P&L at Scale (Month 6)

Assume: 500 audits/month (organic + paid blend)

| Line item | Value |
|---|---|
| **Audits submitted** | 500 |
| **Leads captured** | 100 (20%) |
| **High-savings leads** | 60 (60% of leads) |
| **Medium-savings leads** | 30 |
| **Low-savings leads** | 10 |
| | |
| **Consultation bookings** | 16 (15% of high-savings, 10% of medium) |
| **Deals closed** | 6.4 (40% of consultations) |
| | |
| **Revenue to Credex (6 deals × $2K avg)** | $12,000 |
| **Credex margin (25% avg)** | $3,000 |
| | |
| **Operating costs** | |
| - Server/DB (Vercel + Render) | $200 |
| - API calls (Anthropic, Postmark) | $300 |
| - Payment processing (Stripe if bonus features) | $100 |
| - Paid ads (if any) | $1,000 |
| - Salaries (1 person, part-time in month 6) | $3,000 |
| **Total OpEx** | $4,600 |
| | |
| **Gross profit** | $3,000 – $4,600 = **-$1,600 (break-even approaching)** |

**Note:** Break-even is close because organic CAC is near-zero. If this tool drives 500 audits/month with a blended CAC of $5 and lead value of $150–$250, the unit economics work.

---

## What Would Have to Be True for $1M ARR in 18 Months

**Target:** $1M ARR from Credex credit deals

**Working backward:**
- At $2,000 average deal → need 500 deals/year → 42/month
- At 40% consultation-to-deal conversion → need 105 consultations/month
- At 25% lead-to-consultation conversion → need 420 leads/month
- At 20% audit-to-lead conversion → need **2,100 audits/month**

**Can we reach 2,100 audits/month?**

Option 1 (Organic): Not feasible without becoming viral (>10x current trajectory)

Option 2 (Paid ads): 
- 2,100 audits ÷ 5% conversion rate = 42,000 clicks needed
- At $0.50 CPC (low end for SaaS) = $21,000/month spend
- Revenue needed to cover: $3,000/month OpEx + $21,000 ads = $24,000/month
- At $3,000 avg Credex deal margin per deal, and 42 deals closed = ~$125K/month revenue
- **Feasible if: (a) paid ads work well, (b) deal size averages $3K, (c) conversion stays at 40%**

Option 3 (Credex partnership):
- If Credex embeds the tool in their partner ecosystem (AWS, etc.), distribution is 10x cheaper
- They reach 5,000 potential leads/month with zero incremental ad spend
- Leads → consultations → deals follows the same conversion path
- **More plausible path to $1M ARR**

---

## Sensitivity Analysis

| Scenario | Audits/mo | Leads/mo | Deals/mo | Annual Revenue (Credex) |
|---|---|---|---|---|
| Conservative (organic only) | 500 | 100 | 6 | $72K |
| Moderate (some paid ads) | 1,500 | 300 | 20 | $240K |
| Aggressive (heavy paid ads) | 3,500 | 700 | 50 | $600K |
| Optimistic (Credex partnership + ads) | 5,000 | 1,000 | 67 | **$1M** |

**Conclusion:** $1M ARR is achievable if Credex leverages their distribution advantage. Without it, organic + paid ads gets to ~$600K ARR.

---

## Key Assumptions Laid Out

- Average Credex deal: $2,000 (range: $500–$5,000)
- Credex margin: 25% (they buy credits at volume discount, resell)
- Consultation → deal conversion: 40% (Credex historical close rate)
- Lead → consultation booking: 25% (high-savings leads more likely)
- Audit → lead: 20% (depends on copy + CTA quality)
- CAC (organic): $3–5 per lead
- Customer lifetime value: $200–$300 per lead (low, because tool is transactional)
