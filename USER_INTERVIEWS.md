# USER INTERVIEWS — AI Audit Pro

## Interview 1: Maya Chen, VP of Engineering | Series A SaaS Startup (~15 people)

**Background:** 15-person fintech startup, been using AI tools for 2 years, high technical team.

**Direct quotes:**
1. *"We have Cursor for 8 people, ChatGPT Plus for 12, Claude Pro for 4, and someone accidentally signed up for GitHub Copilot and we don't even know who's using it. We're probably spending $500/month and I have no visibility."*
2. *"I want to know: are we on the right plan for our size? Is Cursor Team worth it vs. just Pro for everyone? And honestly, I'd want to know what other companies our size spend, because I don't have a benchmark."*
3. *"If someone told me I could save $200/month and it's actually true, I'd listen. But I don't trust marketing copy. I'd want to see the math."*

**Most surprising thing:** She thought the audit *should* cost money (as a service). Didn't expect it to be free. When I explained it's lead gen for Credex, she said: *"Oh, that makes sense. You're saying 'audit for free, and if we're way overspending, someone from Credex sells us the fix.' I'd feel good about that — no hidden agenda because you're just trying to help me see the problem."*

**What it changed about the design:**
- Emphasized transparency in the audit results (show the reasoning, not just the savings)
- Added a "benchmark" note in the design backlog (users want to know if they're normal)
- Made sure the Credex CTA appears only for high-savings cases (avoid being pushy for people spending $50/month)

---

## Interview 2: James Rodriguez, CTO | Indie Game Studio (~4 people)

**Background:** 4-person indie game studio, bootstrapped, $80K/year revenue. Uses ChatGPT + Claude for narrative generation.

**Direct quotes:**
1. *"We spend like $60 a month on ChatGPT Plus and $20 on Claude Pro. It's not much, but we're bootstrapped so every dollar matters. I don't know if there's a cheaper way to do this."*
2. *"Honestly, I don't want to switch tools because I'm used to them. I just want to know if I could save money without learning something new."*
3. *"If you told me 'stick with what you have but downgrade to free tier and buy API credits instead,' I'd be like 'prove it to me with numbers.'"*

**Most surprising thing:** He didn't care about premium plans at all. He wanted to know if he was *eligible* for free tiers or if API direct was cheaper. The audit was less about "you're overspending" and more about "what's the minimum I need to pay for my use case?"

**What it changed about the design:**
- Added a "downgrade path" section to the results (if you're only using 10% of the feature, here's a cheaper plan)
- Realized that for early-stage users, we shouldn't assume they need to spend more; sometimes the recommendation is "you're already optimal, just stick with it"
- Confirmed that honesty is more valuable than manufactured savings

---

## Interview 3: Priya Kapoor, Engineering Manager | Series B Enterprise SaaS (~40 people)

**Background:** 40-person B2B SaaS company, hyper-growth, sophisticated infrastructure. Team is spread across US/EU.

**Direct quotes:**
1. *"We have like 50 Cursor Business seats because the founder thought every engineer should have one. We also have ChatGPT Team at 15 seats, and obviously OpenAI API for inference. This is probably $2K+/month and I should know for sure."*
2. *"The thing I'm nervous about is switching tools mid-project. Like, if we downgrade Cursor, engineers complain. If we consolidate to ChatGPT Team, I have to retrain people. So the savings have to be worth the friction."*
3. *"What I'd really want is to see 'here's your current setup vs. optimized setup,' and the per-developer cost. Is it $50/person? $100/person? Compared to... I don't know, like, what's normal at our stage?"*

**Most surprising thing:** She wanted cohort comparisons ("companies 30–50 people in SaaS spending..."). I expected her to focus on total savings, but she focused on *per-developer* normalized metrics. That's a much more actionable benchmark for a manager.

**What it changed about the design:**
- Added "efficiency score" to the design backlog (spend per developer)
- Realized that for Series B+ users, they're thinking about scale: "If we hire 10 more people, what's our AI budget going to be?"
- The Credex CTA is strongest here because a $500/month savings is meaningful but not transformative; a Credex deal that unlocks $2K+ in credits is real impact

---

## Patterns Across All 3

1. **Transparency > aggressive selling:** All three wanted to understand the reasoning. They didn't want to be sold; they wanted to be informed.
2. **Benchmarking is table stakes:** All three asked "is this normal?" at some point. The tool needs to answer that, even if initially it's "we don't have enough data yet."
3. **Switching cost is real:** Even for small teams, changing tools has friction. Recommendations must account for this.
4. **Honesty about "no savings" is valued:** When I said to Maya "you might actually be optimized already," she said "I appreciate that — it means I trust the tool."

---

## Next Steps (Bonus Features Informed by Interviews)

- Week 2 build: Add industry/stage cohort benchmarking (anonymized)
- Long-term: Build switching cost calculator ("if you move from X to Y, you save $Z but lose Z hours of retraining")
- Survey: Collect aggregate anonymized data so real benchmarks can power the tool
