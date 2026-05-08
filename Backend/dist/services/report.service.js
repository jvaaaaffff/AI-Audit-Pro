import { attachLead, createReport, getReport, listReports } from '../lib/store.js';
export async function createStoredReport(input, result) {
    return createReport({ input, result });
}
export async function getStoredReport(id) {
    return getReport(id);
}
export async function listStoredReports() {
    return listReports();
}
export async function saveStoredLead(reportId, lead) {
    return attachLead(reportId, lead);
}
export function toPublicReport(report) {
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
