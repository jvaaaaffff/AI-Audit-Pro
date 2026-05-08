export interface ToolOption {
  id: string;
  name: string;
  plan: string;
  seats: number;
  spend: number;
}

export interface AuditInput {
  tools: ToolOption[];
  companySize: string;
  useCase: string;
}

export interface AuditRecommendation extends ToolOption {
  recommendedAction: string;
  savings: number;
  reason: string;
  status: 'Optimal' | 'Optimize' | 'Review';
}

export interface AuditResult {
  toolAudits: AuditRecommendation[];
  monthlySavings: number;
  annualSavings: number;
  totalSpend: number;
  summary: string;
}

export interface LeadCapture {
  email: string;
  company?: string;
  role?: string;
  teamSize?: string;
  honeypot?: string;
}

export interface StoredLead {
  email: string;
  company?: string;
  role?: string;
  teamSize?: string;
  createdAt: string;
}

export interface StoredReport {
  id: string;
  createdAt: string;
  input: AuditInput;
  result: AuditResult;
  lead?: StoredLead;
}