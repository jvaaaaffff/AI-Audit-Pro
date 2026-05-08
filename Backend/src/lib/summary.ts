import { AuditInput, AuditResult } from './types.js';

const buildFallbackSummary = (input: AuditInput, result: AuditResult) => {
  if (result.monthlySavings > 500) {
    return `Your ${input.tools.length}-tool stack has clear optimization opportunities. The strongest savings come from right-sizing org plans and reducing retail API spend.`;
  }

  if (result.monthlySavings > 0) {
    return `Your AI spend is mostly reasonable, but a few subscriptions can be tuned for a ${input.companySize} team working on ${input.useCase}.`;
  }

  return 'The stack is already fairly efficient. Keep monitoring usage as the team grows.';
};

export async function generateSummary(input: AuditInput, result: AuditResult) {
  // Always use the local, deterministic summary implementation.
  // External LLM integrations removed to keep the project independent.
  return buildFallbackSummary(input, result);
}