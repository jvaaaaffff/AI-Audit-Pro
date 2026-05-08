import { getStoredReport, saveStoredLead, toPublicReport } from '../services/report.service.js';
import { notifyLead } from '../services/notification.service.js';
const getReportId = (value) => {
    if (Array.isArray(value)) {
        return value[0] ?? '';
    }
    return value ?? '';
};
const sanitizeLead = (body) => {
    if (!body.email || typeof body.email !== 'string' || !body.email.includes('@')) {
        return null;
    }
    if (body.honeypot?.trim()) {
        return null;
    }
    return {
        email: body.email.trim(),
        company: body.company?.trim() || undefined,
        role: body.role?.trim() || undefined,
        teamSize: body.teamSize?.trim() || undefined,
        honeypot: undefined,
    };
};
export async function getReportController(req, res) {
    const reportId = getReportId(req.params.id);
    const report = await getStoredReport(reportId);
    if (!report) {
        res.status(404).json({ error: 'Report not found' });
        return;
    }
    res.json(toPublicReport(report));
}
export async function saveLeadController(req, res) {
    const lead = sanitizeLead(req.body);
    if (!lead) {
        res.status(400).json({ error: 'Invalid lead data' });
        return;
    }
    const reportId = getReportId(req.params.id);
    const report = await getStoredReport(reportId);
    if (!report) {
        res.status(404).json({ error: 'Report not found' });
        return;
    }
    const storedLead = {
        email: lead.email,
        company: lead.company,
        role: lead.role,
        teamSize: lead.teamSize,
        createdAt: new Date().toISOString(),
    };
    await saveStoredLead(report.id, storedLead);
    await notifyLead(storedLead, report.input, report.result, `${req.protocol}://${req.get('host')}/share/${report.id}`);
    res.json({ ok: true });
}
