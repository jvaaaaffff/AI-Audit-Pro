import { calculateAudit } from '../lib/auditEngine.js';
import { generateSummary } from '../lib/summary.js';
export async function buildAuditResult(input) {
    const result = calculateAudit(input);
    result.summary = await generateSummary(input, result);
    return result;
}
