import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Sparkles, Check } from 'lucide-react';
import { RootState } from '../store';
import { setCompanyDetails, addTool, updateTool, removeTool, setStep as setAuditStep, ToolOption } from '../store/slices/auditSlice';
import { Button, Input, Card, CardContent } from '../components/ui';

const PRESET_TOOLS = ['Cursor', 'GitHub Copilot', 'Claude', 'ChatGPT', 'Anthropic API', 'OpenAI API', 'Gemini', 'Windsurf'];
const PLAN_TYPES = ['Free', 'Hobby', 'Basic', 'Standard', 'Pro', 'Plus', 'Team', 'Business', 'Enterprise', 'API Direct'];
const USE_CASES = ['Coding', 'Writing', 'Data', 'Research', 'Mixed'];

export default function Wizard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tools, companySize, useCase, step } = useSelector((state: RootState) => state.audit);

  const [tempToolName, setTempToolName] = useState(PRESET_TOOLS[0]);

  const handleNext = () => {
    if (step < 3) {
      dispatch(setAuditStep(step + 1));
    } else {
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      dispatch(setAuditStep(step - 1));
    } else {
      navigate('/');
    }
  };

  const addNewTool = (toolName?: string) => {
    const nameToAdd = toolName || tempToolName;
    if (!nameToAdd) return;

    // Prevent duplicates
    if (tools.some(t => t.name.toLowerCase() === nameToAdd.toLowerCase())) {
      // Simple visually non-obtrusive alert or simply return
      // For now we will just return to prevent double add
      return;
    }

    const newTool: ToolOption = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: nameToAdd,
      plan: 'Pro',
      seats: 1,
      spend: 20
    };
    dispatch(addTool(newTool));
    if (!toolName) setTempToolName(PRESET_TOOLS[0]);
  };

  const addQuickStack = (stack: string[]) => {
    stack.forEach(tool => addNewTool(tool));
  };

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 flex-1 flex flex-col text-slate-900 dark:text-slate-100 relative">
      <div className="max-w-3xl mx-auto w-full">
        {/* Progress Bar */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center space-x-2 text-sm font-medium w-full max-w-lg">
            <div className={`flex-1 h-1 rounded ${step >= 1 ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
            <span className={`px-2 ${step === 1 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>1. Tools</span>
            <div className={`flex-1 h-1 rounded ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
            <span className={`px-2 ${step === 2 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>2. Usage</span>
            <div className={`flex-1 h-1 rounded ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
            <span className={`px-2 ${step === 3 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>3. Results</span>
          </div>
        </div>

        <Card className="bg-[hsl(var(--card))] dark:bg-slate-800 shadow-xl border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/50 p-2.5 rounded-xl">
                      <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Let's start with your AI stack</h2>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold tracking-tight text-slate-700 dark:text-slate-300">Company Team Size</label>
                        <select
                          className="flex h-11 w-full rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm text-slate-900 dark:text-white transition-all focus-visible:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-300 dark:hover:border-slate-600"
                          value={companySize}
                          onChange={(e) => dispatch(setCompanyDetails({ size: e.target.value, useCase }))}
                        >
                          <option value="1-10">1-10 Employees</option>
                          <option value="11-50">11-50 Employees</option>
                          <option value="51-200">51-200 Employees</option>
                          <option value="200+">200+ Employees</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold tracking-tight text-slate-700 dark:text-slate-300">Primary Use Case</label>
                        <select
                          className="flex h-11 w-full rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm text-slate-900 dark:text-white transition-all focus-visible:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-300 dark:hover:border-slate-600"
                          value={useCase}
                          onChange={(e) => dispatch(setCompanyDetails({ size: companySize, useCase: e.target.value }))}
                        >
                          <option value="" disabled>Select your primary use case</option>
                          {USE_CASES.map(uc => <option key={uc} value={uc}>{uc}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <h2 className="text-lg font-bold tracking-tight">Select AI Tools</h2>
                        <p className="text-sm text-slate-500">Add the tools your team currently uses.</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                      <div className="relative flex-1">
                        <select
                          className="flex h-12 w-full rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm text-slate-900 dark:text-white transition-all focus-visible:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-300 dark:hover:border-slate-600"
                          value={tempToolName}
                          onChange={(e) => setTempToolName(e.target.value)}
                        >
                          <option value="" disabled>Select a tool</option>
                          {PRESET_TOOLS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                      <Button
                        onClick={() => addNewTool(tempToolName)}
                        size="lg"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 h-12 px-6 shadow-sm border-0"
                        aria-label="Add selected tool to AI stack"
                      >
                        <Plus className="w-5 h-5" /> Add Tool
                      </Button>
                    </div>

                    <div className="flex items-center gap-2 mb-6 flex-wrap">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">Quick Stacks:</span>
                      <button onClick={() => addQuickStack(['Cursor', 'GitHub Copilot', 'ChatGPT'])} className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-medium transition-colors">
                        🚀 Developer Stack
                      </button>
                      <button onClick={() => addQuickStack(['Claude', 'ChatGPT', 'Midjourney'])} className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-medium transition-colors">
                        ✍️ Content & Marketing
                      </button>
                      <button onClick={() => addQuickStack(['OpenAI API', 'Anthropic API'])} className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-medium transition-colors">
                        ⚙️ API Integration
                      </button>
                    </div>

                    <div className="bg-slate-50/50 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800 rounded-xl p-2 min-h-[120px]">
                      {tools.length > 0 ? (
                        <div className="space-y-2">
                          <AnimatePresence>
                            {tools.map(tool => (
                              <motion.div
                                key={tool.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-[hsl(var(--card))] dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-md">
                                    <Check className="w-4 h-4 text-emerald-500" />
                                  </div>
                                  <span className="font-semibold text-slate-800 dark:text-slate-200">{tool.name}</span>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => dispatch(removeTool(tool.id))}
                                  className="text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-lg"
                                  aria-label={`Remove ${tool.name} from stack`}
                                >
                                  <Trash2 className="w-5 h-5" />
                                </Button>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8">
                          <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-3">
                            <Plus className="w-6 h-6 text-slate-400" />
                          </div>
                          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No tools added yet</p>
                          <p className="text-xs text-slate-400 mt-1">Select a tool from the dropdown above to get started.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-10">
                    <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-semibold px-3 py-1 rounded-full text-sm inline-block mb-4">Step 2 of 3</span>
                    <h2 className="text-3xl font-bold tracking-tight mb-2">Refine Usage Details</h2>
                    <p className="text-slate-500 dark:text-slate-400">Configure seats and spend to get an accurate audit.</p>
                  </div>

                  <div className="space-y-6">
                    {tools.length === 0 && (
                      <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                        <p className="text-slate-500 font-medium mb-4">No tools selected</p>
                        <Button variant="outline" onClick={handleBack}>Go back and add tools</Button>
                      </div>
                    )}
                    {tools.map((tool, idx) => (
                      <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl overflow-hidden bg-[hsl(var(--card))] dark:bg-slate-800/80"
                      >
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-6">
                            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                              <span className="font-mono text-sm font-bold text-slate-700 dark:text-slate-300">{tool.name.charAt(0)}</span>
                            </div>
                            <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{tool.name}</h3>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between gap-1">Number of Seats <span>{tool.seats}</span></label>
                              <div className="flex items-center gap-3">
                                <input
                                  type="range"
                                  min={1} max={500}
                                  value={tool.seats}
                                  className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                                  onChange={(e) => dispatch(updateTool({ id: tool.id, updates: { seats: Number(e.target.value) } }))}
                                />
                                <Input
                                  type="number"
                                  min={1}
                                  className="h-11 w-20 border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg px-2 text-center focus-visible:ring-blue-500 focus-visible:border-blue-500"
                                  value={tool.seats}
                                  onChange={(e) => dispatch(updateTool({ id: tool.id, updates: { seats: Number(e.target.value) } }))}
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Plan Type</label>
                              <select
                                className="flex h-11 w-full rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                value={tool.plan}
                                onChange={(e) => dispatch(updateTool({ id: tool.id, updates: { plan: e.target.value } }))}
                              >
                                {PLAN_TYPES.map(p => <option key={p} value={p}>{p}</option>)}
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between">Monthly Spend <span>${tool.spend}</span></label>
                              <div className="relative flex items-center gap-3">
                                <input
                                  type="range"
                                  min={0} max={5000} step={10}
                                  value={tool.spend}
                                  className="w-full accent-blue-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                                  onChange={(e) => dispatch(updateTool({ id: tool.id, updates: { spend: Number(e.target.value) } }))}
                                />
                                <div className="relative w-28">
                                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
                                  <Input
                                    type="number"
                                    min={0}
                                    className="h-11 pl-8 pr-2 w-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus-visible:ring-blue-500 focus-visible:border-blue-500 font-mono"
                                    value={tool.spend}
                                    onChange={(e) => dispatch(updateTool({ id: tool.id, updates: { spend: Number(e.target.value) } }))}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex flex-col items-center justify-center py-12"
                >
                  <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/50 rounded-full animate-ping opacity-75"></div>
                    <div className="relative bg-blue-600 rounded-full w-24 h-24 flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white animate-pulse" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight mb-2 text-center">Analyzing Your Stack...</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-center max-w-sm">
                    We're comparing your usage and spend against industry benchmarks to find savings.
                  </p>
                  <div className="w-full max-w-md bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-6 overflow-hidden relative">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                      className="h-full bg-blue-600 rounded-full"
                      onAnimationComplete={() => setTimeout(() => navigate('/dashboard'), 500)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between mt-10 pt-6 border-t border-slate-200 dark:border-slate-700">
              <Button variant="outline" onClick={handleBack} disabled={step === 3}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={step === 3} className="bg-blue-600 hover:bg-blue-700 text-white min-w-[120px]">
                {step === 2 ? 'Analyze Results' : step === 3 ? 'Finish' : 'Next Step'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
