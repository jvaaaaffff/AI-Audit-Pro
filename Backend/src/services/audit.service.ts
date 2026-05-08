import { calculateAudit } from '../lib/auditEngine.js';
import { generateSummary } from '../lib/summary.js';
import { AuditInput, AuditResult } from '../lib/types.js';

export async function buildAuditResult(input: AuditInput): Promise<AuditResult> {
  const result = calculateAudit(input);
  result.summary = await generateSummary(input, result);
  return result;
}