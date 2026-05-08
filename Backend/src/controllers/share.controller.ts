import { Request, Response } from 'express';
import { getStoredReport } from '../services/report.service.js';

const getReportId = (value: string | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value[0] ?? '';
  }

  return value ?? '';
};

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export async function shareController(req: Request, res: Response) {
  const reportId = getReportId(req.params.id);
  const report = await getStoredReport(reportId);

  if (!report) {
    res.status(404).send('Report not found');
    return;
  }

  const publicUrl = `${req.protocol}://${req.get('host')}/share/${report.id}`;
  const title = `AI Spend Audit: $${report.result.monthlySavings}/mo savings`;
  const description = report.result.summary;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeUrl = escapeHtml(publicUrl);

  res.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${safeTitle}</title>
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${safeUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDescription}" />
    <meta http-equiv="refresh" content="0; url=${safeUrl}?view=html" />
    <style>body{font-family:system-ui,sans-serif;margin:0;padding:40px;background:#0f172a;color:#e2e8f0}main{max-width:720px;margin:0 auto;background:#111827;border:1px solid #334155;border-radius:24px;padding:32px}a{color:#93c5fd}</style>
  </head>
  <body>
    <main>
      <p>AI Spend Audit</p>
      <h1>${safeTitle}</h1>
      <p>${safeDescription}</p>
      <p>Open the interactive report in the app or share this URL.</p>
      <a href="/">Back to the app</a>
    </main>
  </body>
</html>`);
}