export type {
  AuditInput,
  AuditRecommendation,
  AuditResult,
  LeadCapture,
  StoredLead,
  StoredReport,
  ToolOption,
} from '../lib/types.js';

export interface CreateAuditReportRequest {
  tools: Array<{
    id: string;
    name: string;
    plan: string;
    seats: number;
    spend: number;
  }>;
  companySize: string;
  useCase: string;
}

export interface SaveLeadRequest {
  email: string;
  company?: string;
  role?: string;
  teamSize?: string;
  honeypot?: string;
}