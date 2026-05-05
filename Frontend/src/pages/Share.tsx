import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getReport, PublicReport } from '../lib/api';
import { Card, CardContent, CardHeader, Button } from '../components/ui';

export default function Share() {
  const { reportId } = useParams();
  const [report, setReport] = useState<PublicReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!reportId) {
      setError('Missing report id');
      return;
    }

    getReport(reportId)
      .then(setReport)
      .catch(() => setError('This report could not be loaded.'));
  }, [reportId]);

  if (error) {
    return (
      <div className="min-h-full flex items-center justify-center p-8">
        <Card className="max-w-lg w-full">
          <CardHeader>
            <h1 className="text-2xl font-bold">Report unavailable</h1>
          </CardHeader>
          <CardContent>
            <p className="text-slate-500 mb-4">{error}</p>
            <Link to="/" className="inline-flex h-10 items-center justify-center rounded-md bg-[hsl(var(--primary))] px-4 text-sm font-medium text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))]/90">
              Return home
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!report) {
    return <div className="min-h-full flex items-center justify-center p-8">Loading report...</div>;
  }

  return (
    <div className="min-h-full bg-slate-50 dark:bg-[#0f172a] p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold">Public Audit</p>
            <h1 className="text-3xl font-bold">AI Spend Audit</h1>
            <p className="text-slate-500">This public view hides personal lead details and only shows the audit result.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border p-4 bg-[hsl(var(--card))] dark:bg-slate-900">
                <p className="text-xs uppercase text-slate-500">Monthly Savings</p>
                <p className="text-2xl font-bold text-emerald-600">${report.result.monthlySavings}</p>
              </div>
              <div className="rounded-xl border p-4 bg-[hsl(var(--card))] dark:bg-slate-900">
                <p className="text-xs uppercase text-slate-500">Annual Savings</p>
                <p className="text-2xl font-bold text-emerald-600">${report.result.annualSavings}</p>
              </div>
              <div className="rounded-xl border p-4 bg-[hsl(var(--card))] dark:bg-slate-900">
                <p className="text-xs uppercase text-slate-500">Tools Reviewed</p>
                <p className="text-2xl font-bold">{report.input.tools.length}</p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300">{report.result.summary}</p>
            <div className="flex gap-3">
              <Link to="/" className="inline-flex h-10 items-center justify-center rounded-md bg-[hsl(var(--primary))] px-4 text-sm font-medium text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))]/90">
                Run your own audit
              </Link>
              <Link to="/audit" className="inline-flex h-10 items-center justify-center rounded-md border border-[hsl(var(--border))] px-4 text-sm font-medium hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]">
                Edit stack
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}