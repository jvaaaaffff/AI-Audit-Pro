const normalizeText = (value) => value.trim().toLowerCase();
const parseCompanySize = (companySize) => {
    const match = companySize.match(/\d+/);
    if (!match) {
        return 10;
    }
    const value = Number(match[0]);
    return Number.isNaN(value) || value === 0 ? 10 : value;
};
const clampSavings = (candidate, spend) => Math.max(0, Math.min(Math.round(candidate), spend));
const makeRecommendation = (tool, action, reason, savings, status) => ({
    ...tool,
    recommendedAction: action,
    reason,
    savings,
    status,
});
export function calculateAudit({ tools, companySize, useCase }) {
    const teamSize = parseCompanySize(companySize);
    const normalizedUseCase = normalizeText(useCase);
    let monthlySavings = 0;
    const toolAudits = tools.map((tool) => {
        let savings = 0;
        let action = 'Keep current plan';
        let reason = 'Your plan fits your stated team size and use case.';
        let status = 'Optimal';
        const nameLower = normalizeText(tool.name);
        const planLower = normalizeText(tool.plan);
        const seats = Math.max(tool.seats, 1);
        const isSmallTeam = teamSize <= 10;
        const isVerySmallTeam = teamSize <= 8;
        if (nameLower.includes('cursor')) {
            if ((planLower.includes('business') || planLower.includes('enterprise')) && isSmallTeam) {
                savings = clampSavings(Math.max(seats * 20, tool.spend * 0.5), tool.spend);
                action = 'Downgrade to Cursor Pro';
                reason = 'Cursor Business and Enterprise are best when centralized admin or security controls are required across a larger team.';
                status = 'Optimize';
            }
            else if (planLower.includes('hobby') && seats > 1) {
                action = 'Upgrade to Cursor Pro';
                reason = 'Multi-seat developer teams generally outgrow Hobby once collaboration and higher usage limits matter.';
                status = 'Review';
            }
        }
        else if (nameLower.includes('github') || nameLower.includes('copilot')) {
            if ((planLower.includes('business') || planLower.includes('enterprise')) && seats === 1) {
                savings = clampSavings(Math.max(seats * 9, tool.spend * 0.4), tool.spend);
                action = 'Use Copilot Individual';
                reason = 'The org plan only pays off when you need centralized billing, policy controls, or enterprise security features.';
                status = 'Optimize';
            }
        }
        else if (nameLower.includes('claude')) {
            if ((planLower.includes('team') || planLower.includes('enterprise')) && isVerySmallTeam) {
                savings = clampSavings(Math.max(seats * 15, tool.spend * 0.35), tool.spend);
                action = 'Move to Claude Pro or Max only where needed';
                reason = 'Team and Enterprise tiers make sense when multiple users need shared admin controls and billing, not for tiny teams.';
                status = 'Review';
            }
            else if (planLower.includes('pro') && normalizedUseCase === 'writing') {
                reason = 'Claude Pro is a sensible fit for writing-heavy workflows; there is no obvious downgrade without losing utility.';
            }
        }
        else if (nameLower.includes('chatgpt')) {
            if (planLower.includes('enterprise') && isSmallTeam) {
                savings = clampSavings(Math.max(seats * 30, tool.spend * 0.4), tool.spend);
                action = 'Switch to ChatGPT Team';
                reason = 'Enterprise is typically overkill for smaller teams unless you need advanced governance and procurement terms.';
                status = 'Review';
            }
            else if (planLower.includes('plus') && seats >= 3) {
                action = 'Consolidate to ChatGPT Team';
                reason = 'Three or more separate Plus seats often cost more operationally than a pooled team subscription.';
                status = 'Optimize';
            }
        }
        else if (nameLower.includes('anthropic') || nameLower.includes('openai') || nameLower.includes('gemini') || planLower.includes('api')) {
            if (tool.spend > 500) {
                savings = clampSavings(tool.spend * 0.25, tool.spend);
                action = 'Source discounted infrastructure credits';
                reason = 'At this spend level, credits and committed-volume negotiations can unlock immediate savings without changing the workflow.';
                status = 'Review';
            }
            else if (tool.spend > 100) {
                savings = clampSavings(tool.spend * 0.12, tool.spend);
                action = 'Add caching and batch processing';
                reason = 'Prompt caching, batching, and token reduction usually beat retail API pricing once usage grows.';
                status = 'Optimize';
            }
        }
        else if (nameLower.includes('windsurf') || nameLower.includes('v0')) {
            if (planLower.includes('team') || planLower.includes('enterprise')) {
                savings = clampSavings(Math.max(seats * 12, tool.spend * 0.25), tool.spend);
                action = 'Trim to individual seats or a lighter plan';
                reason = 'These tools are often used as individual productivity multipliers, so a shared org tier should earn its keep.';
                status = 'Optimize';
            }
        }
        else if (tool.spend > seats * 50) {
            const overspend = tool.spend - (seats * 50);
            savings = clampSavings(Math.max(tool.spend * 0.15, overspend * 0.5), tool.spend);
            action = 'Audit idle accounts and consolidate';
            reason = `You are spending about $${Math.round(tool.spend / seats)}/seat, which is expensive for this category.`;
            status = 'Optimize';
        }
        monthlySavings += savings;
        return makeRecommendation(tool, action, reason, savings, status);
    });
    let summary = '';
    if (monthlySavings > 500) {
        summary = `Your ${tools.length}-tool AI stack shows meaningful overage. The strongest savings come from re-tiering enterprise plans that are too large for your current team size and using discounted credits for high-volume API usage.`;
    }
    else if (monthlySavings > 0) {
        summary = `This stack is mostly healthy, but a few plans appear slightly heavier than needed for a ${companySize} team working on ${useCase}. Small plan changes can still unlock steady monthly savings.`;
    }
    else {
        summary = 'Your current stack is close to efficient. No obvious downgrade stands out, so the best move is to keep monitoring spend as usage grows.';
    }
    return {
        toolAudits,
        monthlySavings,
        annualSavings: monthlySavings * 12,
        totalSpend: tools.reduce((acc, tool) => acc + tool.spend, 0),
        summary,
    };
}
