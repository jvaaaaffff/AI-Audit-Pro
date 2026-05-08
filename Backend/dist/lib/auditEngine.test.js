import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAudit } from './auditEngine.js';
test('Cursor Business is flagged for small teams', () => {
    const result = calculateAudit({
        companySize: '1-10',
        useCase: 'coding',
        tools: [
            { id: '1', name: 'Cursor', plan: 'Business', seats: 3, spend: 120 },
        ],
    });
    assert.equal(result.toolAudits[0].status, 'Optimize');
    assert.equal(result.toolAudits[0].recommendedAction, 'Downgrade to Cursor Pro');
    assert.equal(result.toolAudits[0].savings, 60);
});
test('ChatGPT Plus with multiple seats is consolidated', () => {
    const result = calculateAudit({
        companySize: '11-50',
        useCase: 'mixed',
        tools: [
            { id: '1', name: 'ChatGPT', plan: 'Plus', seats: 4, spend: 80 },
        ],
    });
    assert.equal(result.toolAudits[0].status, 'Optimize');
    assert.equal(result.toolAudits[0].savings, 0);
    assert.match(result.toolAudits[0].recommendedAction, /Team/);
});
test('High API spend produces a review recommendation', () => {
    const result = calculateAudit({
        companySize: '51-200',
        useCase: 'research',
        tools: [
            { id: '1', name: 'OpenAI API', plan: 'API Direct', seats: 1, spend: 1200 },
        ],
    });
    assert.equal(result.toolAudits[0].status, 'Review');
    assert.ok(result.toolAudits[0].savings > 0);
    assert.match(result.toolAudits[0].recommendedAction, /credits/i);
});
test('Generic overspend gets optimized', () => {
    const result = calculateAudit({
        companySize: '1-10',
        useCase: 'writing',
        tools: [
            { id: '1', name: 'Unknown SaaS', plan: 'Pro', seats: 1, spend: 250 },
        ],
    });
    assert.equal(result.toolAudits[0].status, 'Optimize');
    assert.ok(result.toolAudits[0].savings > 0);
});
test('Healthy stack returns zero savings and an honest summary', () => {
    const result = calculateAudit({
        companySize: '1-10',
        useCase: 'coding',
        tools: [
            { id: '1', name: 'GitHub Copilot', plan: 'Individual', seats: 1, spend: 10 },
        ],
    });
    assert.equal(result.monthlySavings, 0);
    assert.match(result.summary, /efficient|healthy|monitor/i);
});
test('Wizard-style capitalized use cases are handled correctly', () => {
    const result = calculateAudit({
        companySize: '11-50',
        useCase: 'Writing',
        tools: [
            { id: '1', name: 'Claude', plan: 'Pro', seats: 1, spend: 35 },
        ],
    });
    assert.equal(result.monthlySavings, 0);
    assert.equal(result.toolAudits[0].status, 'Optimal');
    assert.match(result.toolAudits[0].reason, /writing/i);
});
