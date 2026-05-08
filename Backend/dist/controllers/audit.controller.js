import { buildAuditResult } from '../services/audit.service.js';
import { createStoredReport } from '../services/report.service.js';
export async function createAuditReportController(req, res) {
    const input = req.body;
    if (!input?.tools || !Array.isArray(input.tools)) {
        res.status(400).json({ error: 'Invalid audit input' });
        return;
    }
    const result = await buildAuditResult(input);
    const report = await createStoredReport(input, result);
    res.json({
        reportId: report.id,
        publicUrl: `/share/${report.id}`,
        report,
    });
}
