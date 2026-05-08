import { Request, Response } from 'express';
import { buildAuditResult } from '../services/audit.service.js';
import { createStoredReport } from '../services/report.service.js';
import { AuditInput } from '../lib/types.js';

export async function createAuditReportController(req: Request, res: Response) {
  const input = req.body as AuditInput;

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