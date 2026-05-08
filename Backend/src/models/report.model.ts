export type { StoredReport } from '../lib/types.js';

export interface PublicLead {
  company?: string;
  role?: string;
  teamSize?: string;
  createdAt: string;
}

export interface PublicReport {
  id: string;
  createdAt: string;
  input: {
    tools: Array<{
      id: string;
      name: string;
      plan: string;
      seats: number;
      spend: number;
    }>;
    companySize: string;
    useCase: string;
  };
  result: {
    toolAudits: Array<{
      id: string;
      name: string;
      plan: string;
      seats: number;
      spend: number;
      recommendedAction: string;
      savings: number;
      reason: string;
      status: 'Optimal' | 'Optimize' | 'Review';
    }>;
    monthlySavings: number;
    annualSavings: number;
    totalSpend: number;
    summary: string;
  };
  lead?: PublicLead;
}