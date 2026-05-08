import { attachLead, createReport, getReport, listReports } from '../lib/store.js';
import { AuditInput, AuditResult, StoredLead, StoredReport } from '../lib/types.js';

export async function createStoredReport(input: AuditInput, result: AuditResult) {
  return createReport({ input, result });
}

export async function getStoredReport(id: string) {
  return getReport(id);
}

export async function listStoredReports() {
  return listReports();
}

export async function saveStoredLead(reportId: string, lead: StoredLead) {
  return attachLead(reportId, lead);
}

export function toPublicReport(report: StoredReport) {
  return {
    id: report.id,
    createdAt: report.createdAt,
    input: report.input,
    result: report.result,
    lead: report.lead
      ? {
        company: report.lead.company,
        role: report.lead.role,
        teamSize: report.lead.teamSize,
        createdAt: report.lead.createdAt,
      }
      : undefined,
  };
}