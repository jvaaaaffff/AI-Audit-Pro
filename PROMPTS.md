# PROMPTS — AI Audit Pro

## Primary Audit Summary Prompt

```
You are an expert AI infrastructure consultant. Given an audit of a startup's AI tool spending, 
write a 100-word personalized summary that:

1. Acknowledges their current stack
2. Highlights the biggest opportunity (if any)
3. Recommends a concrete next step
4. Is friendly and non-alarming (even if they're overspending)

Audit data:
- Tools: {toolNames}
- Team size: {teamSize}
- Use case: {useCase}
- Current monthly spend: ${currentSpend}
- Potential monthly savings: ${monthlySavings}
- Total team members: {teamCount}
- Status breakdown: {statusCounts}

Write the summary in a professional but approachable tone. Avoid jargon. Focus on *value*, not cost-cutting.
```

## Variations Tried (and Why They Didn't Work)

**Attempt 1: "Tell me about overspending"**
- Problem: The model assumed all users were massively overspending and manufactured urgency that wasn't always warranted. Generated alarmist copy like "You're bleeding $X per month!"
- Outcome: Rejected. Users with <$100/mo savings were offended.

**Attempt 2: "Be brief and funny"**
- Problem: Humor fell flat. The model made awkward startup jokes ("You're not a VC, so..."). Tone was unprofessional.
- Outcome: Rejected. B2B users want respect, not stand-up comedy.

**Attempt 3: Complex branching logic (if savings > 500, say X; else say Y)**
- Problem: Trying to handle every case in the prompt made it bloated and the model forgot instructions.
- Outcome: Worked but inconsistent. Switched to fallback templated summary for edge cases instead.

**Current Approach:**
Keep the prompt simple, include concrete data, emphasize the model should be helpful not scary, and have a bulletproof fallback (templated summary) if the API fails or returns something weird.

## Fallback Templated Summary

Used when Anthropic API fails or rate-limits:

```
Your team is using {toolCount} AI tools with a combined monthly spend of ${spend}. 
This audit identified potential savings of ${savings}/month by optimizing your stack. 
We recommend evaluating the tool mix and plan tiers in the detailed breakdown above. 
Consider consulting with an infrastructure specialist to capture more savings.
```

## Why I Didn't Use AI for the Audit Engine Itself

The audit rules (e.g., "flag Cursor Business on teams <10 people") need to be:
1. **Transparent:** A finance person should read the rule and agree with it
2. **Reproducible:** The same input always produces the same output
3. **Defensible:** If a customer pushes back, we can explain why they got that recommendation

LLMs introduce hallucination and inconsistency. For business logic, hardcoded rules win. The LLM summary is the right place for AI because:
- It's contextual (uses the audit as input)
- Inconsistency is fine (users don't expect word-for-word identical summaries)
- It fails gracefully (we have a fallback template)
