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

export interface PublicReport {
  id: string;
  createdAt: string;
  input: AuditInput;
  result: AuditResult;
  lead?: {
    company?: string;
    role?: string;
    teamSize?: string;
    createdAt: string;
  };
}

const apiBase = import.meta.env.VITE_API_BASE_URL ?? '';

const requestJson = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${apiBase}${path}`, {
    headers: {
      'content-type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

export const createReport = (input: AuditInput) => requestJson<{ reportId: string; publicUrl: string; report: PublicReport }>('/api/reports', {
  method: 'POST',
  body: JSON.stringify(input),
});

export const getReport = (reportId: string) => requestJson<PublicReport>(`/api/reports/${reportId}`);

export const saveLead = (reportId: string, lead: { email: string; company?: string; role?: string; teamSize?: string; honeypot?: string }) => requestJson<{ ok: boolean }>(`/api/reports/${reportId}/leads`, {
  method: 'POST',
  body: JSON.stringify(lead),
});
