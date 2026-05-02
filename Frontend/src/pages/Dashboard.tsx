import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { setReportSaved, resetAudit } from '../store/slices/auditSlice';
import { Button, Card, CardContent, CardHeader, Input } from '../components/ui';
import { CheckCircle2, Copy, Mail, Linkedin, Twitter, Info, X, Sparkles, TrendingDown, ArrowRight, Download, RotateCcw } from 'lucide-react';
import { createReport, saveLead, AuditResult, PublicReport } from '../lib/api';

export default function Dashboard() {
  const { tools, companySize, useCase, reportSaved } = useSelector((state: RootState) => state.audit);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reportCacheKey = 'aiAuditLastReport';
  const [showModal, setShowModal] = useState(false);
  const [emailDetails, setEmailDetails] = useState({ email: '', company: '', role: '' });
  const [isAnnualView, setIsAnnualView] = useState(false);
  const [report, setReport] = useState<PublicReport | null>(() => {
    try {
      const cached = localStorage.getItem(reportCacheKey);
      return cached ? JSON.parse(cached) as PublicReport : null;
    } catch {
      return null;
    }
  });
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [isLoadingReport, setIsLoadingReport] = useState(true);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const loadReport = async () => {
      setIsLoadingReport(true);
      setReportError(null);

      try {
        const payload = await createReport({ tools, companySize, useCase });
        if (!active) return;

        setReport(payload.report);
        setReportId(payload.reportId);
        setShareUrl(`${window.location.origin}${payload.publicUrl}`);
        localStorage.setItem(reportCacheKey, JSON.stringify(payload.report));
      } catch (error) {
        if (!active || controller.signal.aborted) return;

        try {
          const cached = localStorage.getItem(reportCacheKey);
          if (cached) {
            const parsed = JSON.parse(cached) as PublicReport;
            setReport(parsed);
            setReportId(parsed.id);
            setShareUrl(`${window.location.origin}/share/${parsed.id}`);
            setReportError('Showing your last saved audit because the backend is unavailable.');
            return;
          }
        } catch {
          // ignore cache parse issues and fall through to empty state
        }

        setReportError('Using a local fallback because the backend is unavailable.');
        setReport({
          id: 'local-fallback',
          createdAt: new Date().toISOString(),
          input: { tools, companySize, useCase },
          result: {
            toolAudits: tools.map((tool) => ({ ...tool, recommendedAction: 'Keep current plan', savings: 0, reason: 'Backend unavailable, showing a safe fallback view.', status: 'Optimal' })),
            monthlySavings: 0,
            annualSavings: 0,
            totalSpend: tools.reduce((sum, tool) => sum + tool.spend, 0),
            summary: 'The backend is offline right now, so this dashboard is showing a local fallback.',
          },
        });
      } finally {
        if (active) {
          setIsLoadingReport(false);
        }
      }
    };

    if (tools.length > 0) {
      loadReport();
    } else {
      if (!report) {
        setIsLoadingReport(false);
        setReport(null);
      } else {
        setIsLoadingReport(false);
        setReportId(report.id);
        setShareUrl(`${window.location.origin}/share/${report.id}`);
      }
    }

    return () => {
      active = false;
      controller.abort();
    };
  }, [tools, companySize, useCase]);

  const toolAudits = report?.result.toolAudits ?? [];
  const monthlySavings = report?.result.monthlySavings ?? 0;
  const annualSavings = report?.result.annualSavings ?? 0;
  const totalSpend = report?.result.totalSpend ?? 0;
  const summary = report?.result.summary ?? '';

  const displayMultiplier = isAnnualView ? 12 : 1;
  const timeSuffix = isAnnualView ? '/ yr' : '/ mo';

  const handleSaveReport = async () => {
    if (!reportId) {
      return;
    }

    await saveLead(reportId, {
      email: emailDetails.email,
      company: emailDetails.company,
      role: emailDetails.role,
      teamSize: companySize,
      honeypot: '',
    });

    dispatch(setReportSaved(true));
    setShowModal(false);
  };

  const handleExportCSV = () => {
    if (!toolAudits.length) return;

    const headers = ['Tool Name', 'Status', 'Spend (Monthly)', 'Recommended Action', 'Savings', 'Reason'];
    const csvContent = [
      headers.join(','),
      ...toolAudits.map((t: PublicReport['result']['toolAudits'][number]) =>
        `"${t.name}","${t.status}","${t.spend}","${t.recommendedAction}","${t.savings}","${t.reason.replace(/"/g, '""')}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'ai_audit_pro_report.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusTooltip = (status: string) => {
    switch (status) {
      case 'Optimal': return 'Spend is aligned with your team size and use case.';
      case 'Optimize': return 'Minor changes recommended to improve ROI.';
      case 'Review': return 'Significant overspending detected. Take immediate action.';
      default: return '';
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 p-4 md:p-8 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-8">

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex justify-between items-end">
            <div>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1 flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Savings Hero</p>
              <h1 className="text-3xl font-bold tracking-tight">AI Audit Pro Results Dashboard</h1>
              {reportError && <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">{reportError}</p>}
            </div>
            <div className="hidden sm:flex items-center space-x-3 bg-[hsl(var(--card))] dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
              <span className={`text-sm px-3 font-medium cursor-pointer transition-colors ${!isAnnualView ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`} onClick={() => setIsAnnualView(false)}>Monthly</span>
              <div
                className="bg-blue-600 rounded-full w-10 h-5 relative cursor-pointer"
                onClick={() => setIsAnnualView(!isAnnualView)}
              >
                <div className={`absolute top-1 bg-white w-3 h-3 rounded-full shadow-sm transition-all ${isAnnualView ? 'right-1' : 'left-1'}`}></div>
              </div>
              <span className={`text-sm px-3 font-medium cursor-pointer transition-colors ${isAnnualView ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`} onClick={() => setIsAnnualView(true)}>Annual</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 border border-emerald-100 dark:border-emerald-800/50">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Total {isAnnualView ? 'Annual' : 'Monthly'} Savings</p>
                <TrendingDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="text-5xl font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
                ${(monthlySavings * displayMultiplier).toLocaleString()} <span className="text-lg text-emerald-600/70 dark:text-emerald-400/70">{timeSuffix}</span>
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/50">
              <div className="flex justify-between items-start mb-2">
                <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">Projected Value (10x ROI)</p>
                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
                ${(monthlySavings * displayMultiplier * 10).toLocaleString()} <span className="text-lg text-blue-600/70 dark:text-blue-400/70">impact</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[hsl(var(--card))] dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Total {isAnnualView ? 'Annual' : 'Monthly'} Spend</p>
              <p className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">${(totalSpend * displayMultiplier).toLocaleString()} <span className="text-sm text-slate-400">{timeSuffix}</span></p>
            </div>
            <div className="bg-[hsl(var(--card))] dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Efficiency Score</p>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-bold font-mono text-slate-800 dark:text-slate-100">{totalSpend === 0 ? '-' : Math.round(((totalSpend - monthlySavings) / totalSpend) * 100)}<span className="text-sm text-slate-400">%</span></p>
                <p className="text-xs text-emerald-500 font-medium mb-1 tracking-wide">Optimal Range</p>
              </div>
            </div>
            <div className="bg-[hsl(var(--card))] dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Est. Recovery Time</p>
              <p className="text-2xl font-bold font-sans text-slate-800 dark:text-slate-100">Immediate <span className="text-sm text-slate-400 font-normal">ROI</span></p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <Card className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-100 dark:border-blue-800 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f61a_1px,transparent_1px),linear-gradient(to_bottom,#3b82f61a_1px,transparent_1px)] bg-size-[24px_24px]"></div>
              <CardContent className="p-6 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide text-sm uppercase">
                    <Sparkles className="w-4 h-4" /> AI Insights Summary
                  </div>
                  <p className="text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {isLoadingReport ? 'Generating the report...' : summary}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <AnimatePresence>
            {monthlySavings > 500 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                <div className="bg-indigo-600 text-white rounded-2xl p-6 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Wait, you're overpaying by ${monthlySavings}/mo?</h3>
                    <p className="text-indigo-100 text-sm max-w-xl">
                      Credex secures massive infrastructure credits from companies who over-forecasted. Buy unused Enterprise credits below retail and instantly slash your runway burn.
                    </p>
                  </div>
                  <Button className="bg-white text-indigo-700 hover:bg-slate-100 whitespace-nowrap px-6">
                    Book Credex Consultation
                  </Button>
                </div>
              </motion.div>
            )}

            {monthlySavings < 100 && monthlySavings > 0 && tools.length > 0 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                <div className="bg-slate-100 dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-lg font-bold mb-1">You're spending reasonably well.</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl">
                      We found some minor optimizations, but you aren't bleeding cash. Get notified when your stack setup hits our new volume discounts.
                    </p>
                  </div>
                  <Button variant="outline" className="bg-white dark:bg-slate-900 whitespace-nowrap">
                    Notify Me of New Discounts
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {tools.length === 0 ? (
            <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed border-2 dark:border-slate-800 bg-transparent shadow-none">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">No Tools Analyzed</h2>
              <p className="text-slate-500 mb-6 max-w-md">Go back to the wizard to input your stack and discover hidden savings.</p>
              <Button onClick={() => window.history.back()} variant="outline">Run New Audit</Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {toolAudits.map((tool, idx) => (
                <Card key={tool.id} className={`overflow-hidden transition-all hover:shadow-md ${tool.savings > 0 ? 'border-indigo-200 dark:border-indigo-800 ring-1 ring-indigo-500/20' : ''}`}>
                  <CardHeader className={`p-4 border-b dark:border-slate-700 bg-[hsl(var(--card))] dark:bg-slate-800 ${tool.savings > 0 ? 'border-indigo-100 dark:border-indigo-800' : 'border-slate-100'}`}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">{tool.name}</h3>
                      <span title={getStatusTooltip(tool.status)} className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-help
                          ${tool.status === 'Review' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          : tool.status === 'Optimize' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                        {tool.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-5 bg-[hsl(var(--card))] dark:bg-slate-800">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Current Spend</span>
                        <span className="font-bold font-mono">${(tool.spend * displayMultiplier).toLocaleString()} <span className="text-xs text-slate-400 font-sans font-normal">{timeSuffix}</span></span>
                      </div>

                      <div className={`p-3 rounded-lg border text-sm ${tool.savings > 0 ? 'bg-indigo-50/80 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800/50' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}>
                        <div className="flex items-center gap-2 mb-2 font-semibold">
                          <ArrowRight className="w-4 h-4" /> Recommended Action
                        </div>
                        <p className="font-medium text-slate-900 dark:text-slate-100 leading-snug mb-2">{tool.recommendedAction}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{tool.reason}</p>
                      </div>

                      {tool.savings > 0 && (
                        <div className="flex justify-between items-center text-sm pt-2 border-t dark:border-slate-700">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">Potential Savings</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">+${(tool.savings * displayMultiplier).toLocaleString()} <span className="text-xs font-sans font-normal">{timeSuffix}</span></span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {tools.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
              <Card className="mt-8 overflow-hidden">
                <CardHeader className="border-b dark:border-slate-800 bg-[hsl(var(--card))] dark:bg-slate-800 flex flex-row items-center justify-between py-4">
                  <h3 className="font-bold text-xl m-0">Tool-by-Tool Breakdown</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExportCSV}
                    aria-label="Export audit results to CSV file"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                </CardHeader>
                <CardContent className="p-0 bg-[hsl(var(--card))] dark:bg-slate-800">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-900/50 border-b dark:border-slate-800">
                      <tr>
                        <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Tool Name</th>
                        <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Status</th>
                        <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Spend ({isAnnualView ? 'Annual' : 'Monthly'})</th>
                        <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Potential Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {toolAudits.map(tool => (
                        <tr key={tool.id} className="border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="p-4 font-medium">{tool.name}</td>
                          <td className="p-4">
                            <span title={getStatusTooltip(tool.status)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide cursor-help
                              ${tool.status === 'Review' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                : tool.status === 'Optimize' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                              {tool.status}
                            </span>
                          </td>
                          <td className="p-4 text-right font-mono text-slate-700 dark:text-slate-300 font-medium">${(tool.spend * displayMultiplier).toLocaleString()}</td>
                          <td className="p-4 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">{tool.savings > 0 ? `-$${(tool.savings * displayMultiplier).toLocaleString()}` : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-4 text-xs text-slate-500 bg-slate-50 dark:bg-slate-900/80 border-t dark:border-slate-800 flex items-center gap-2">
                    <Info className="w-4 h-4" /> Validation Logic: Recommendations based on industry standards and reported usage vs plan tier features.
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

        </div>

        {/* Sidebar */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="space-y-6">
          <Card>
            <CardHeader className="border-b dark:border-slate-800 pb-4 mb-4">
              <h3 className="font-bold flex items-center gap-2"><Sparkles className="w-4 h-4 text-emerald-500" /> Quick Actions</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start text-slate-600 dark:text-slate-300"
                onClick={() => shareUrl && navigator.clipboard.writeText(shareUrl)}
                aria-label="Share audit report on Twitter"
              >
                <Twitter className="w-4 h-4 mr-2 text-blue-400" /> Share on Twitter
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-slate-600 dark:text-slate-300"
                aria-label="Share audit report on LinkedIn"
              >
                <Linkedin className="w-4 h-4 mr-2 text-blue-600" /> Share on LinkedIn
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-slate-600 dark:text-slate-300"
                onClick={() => window.print()}
                aria-label="Download audit report as PDF"
              >
                <Download className="w-4 h-4 mr-2" /> Download PDF Report
              </Button>
              <div className="pt-2 flex flex-col gap-3">
                <Button
                  className="w-full font-bold"
                  onClick={() => shareUrl && navigator.clipboard.writeText(shareUrl)}
                  aria-label="Copy share link to clipboard"
                >
                  <Copy className="w-4 h-4 mr-2" /> Copy Link
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => { dispatch(resetAudit()); navigate('/audit'); }}
                  aria-label="Reset audit and create new one"
                >
                  <RotateCcw className="w-4 h-4 mr-2" /> Reset & Start Over
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <h3 className="font-bold">Spend Breakdown</h3>
              <p className="text-xs text-slate-500">How your budget is distributed</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Coding & Dev Tools</span>
                    <span>{tools.length > 0 ? '65%' : '0%'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: tools.length > 0 ? '65%' : '0%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Generative Content</span>
                    <span>{tools.length > 0 ? '25%' : '0%'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: tools.length > 0 ? '25%' : '0%' }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Research & API</span>
                    <span>{tools.length > 0 ? '10%' : '0%'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: tools.length > 0 ? '10%' : '0%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {!reportSaved && (
            <Card className="bg-linear-to-br from-blue-600 to-indigo-700 text-white border-none relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20"><Info className="w-24 h-24" /></div>
              <CardContent className="p-6 relative z-10 flex flex-col items-start gap-4">
                <h3 className="text-xl font-bold leading-tight">Get your full detailed report!</h3>
                <p className="text-blue-100 text-sm">We've identified potential savings. Export the full breakdown to share with your finance team.</p>
                <Button className="bg-white text-blue-700 hover:bg-slate-100 self-stretch mt-2" onClick={() => setShowModal(true)} disabled={!reportId || isLoadingReport}>
                  Save Report
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Modal - Save Report */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <Card className="w-full max-w-md shadow-2xl scale-100 animate-in zoom-in-95 fade-in">
            <CardHeader className="relative border-b dark:border-slate-800 mb-4">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-4"
                onClick={() => setShowModal(false)}
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </Button>
              <h2 className="text-xl font-bold">Save Your AI Audit Report</h2>
              <p className="text-sm text-slate-500">Get your personalized results and next steps sent directly to your inbox.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Email Address</label>
                <Input className="border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white" placeholder="e.g., name@company.com" value={emailDetails.email} onChange={(e) => setEmailDetails({ ...emailDetails, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Company Name</label>
                <Input className="border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white" placeholder="Your Company" value={emailDetails.company} onChange={(e) => setEmailDetails({ ...emailDetails, company: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Role</label>
                <Input className="border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white" placeholder="Your Job Title" value={emailDetails.role} onChange={(e) => setEmailDetails({ ...emailDetails, role: e.target.value })} />
              </div>
              <div className="flex items-center gap-3 pt-4">
                <Button className="bg-blue-600 hover:bg-blue-700 flex-1" onClick={handleSaveReport}>
                  <Mail className="w-4 h-4 mr-2" /> Email My Report
                </Button>
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Continue to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
