import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  ShieldAlert, 
  ChevronRight, 
  Phone, 
  Mail, 
  ExternalLink,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock,
  ArrowRight,
  Shield,
  Building2,
  FileText,
  Download
} from 'lucide-react';
import { routeHelpRequest } from './services/geminiService';
import { RoutingResult } from './types.ts';
import Markdown from 'react-markdown';

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RoutingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setError(null);
    try {
      const data = await routeHelpRequest(input);
      setResult(data);
    } catch (err) {
      setError('Failed to analyze the request. Please try again with more detail.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setInput('');
    setError(null);
  };

  const priorityColors = {
    Low: 'border-blue-200 bg-blue-50 text-blue-700',
    Medium: 'border-yellow-200 bg-yellow-50 text-yellow-700',
    High: 'border-orange-200 bg-orange-50 text-orange-700',
    Emergency: 'border-red-200 bg-red-50 text-red-700',
  };

  const priorityIcons = {
    Low: <Info className="w-3 h-3" />,
    Medium: <Clock className="w-3 h-3" />,
    High: <AlertTriangle className="w-3 h-3" />,
    Emergency: <ShieldAlert className="w-3 h-3" />,
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans overflow-hidden">
      {/* Header Navigation */}
      <nav className="bg-indigo-900 text-white px-8 py-4 flex justify-between items-center shrink-0 shadow-md z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-400 rounded flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">CivicPath Router</h1>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-indigo-100">
          <span className="hover:text-white cursor-pointer transition-colors">Service Directory</span>
          <span className="hover:text-white cursor-pointer transition-colors">Emergency Contacts</span>
          <span className="hover:text-white cursor-pointer transition-colors">Report Hub</span>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: Process Tracker */}
        <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 p-6 flex-col gap-8 shrink-0">
          <div className="space-y-6">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Assistance Workflow</h2>
            <div className="flex flex-col gap-6">
              {/* Step 1 */}
              <div className="flex items-start gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${!result && !loading ? 'bg-indigo-600 text-white ring-4 ring-indigo-50' : 'bg-emerald-500 text-white'}`}>
                  {!result && !loading ? '1' : <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${!result && !loading ? 'text-slate-800' : 'text-slate-500'}`}>Describe Issue</p>
                  <p className="text-xs text-slate-400">User input phase</p>
                </div>
              </div>
              
              {/* Step 2 */}
              <div className={`flex items-start gap-4 transition-opacity ${loading || result ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${loading ? 'bg-indigo-600 text-white animate-pulse' : result ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : result ? <CheckCircle2 className="w-4 h-4" /> : '2'}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${loading || result ? 'text-slate-800' : 'text-slate-500'}`}>Department Match</p>
                  <p className={`text-xs ${result ? 'text-emerald-600' : 'text-slate-400'}`}>{result ? 'Analysis complete' : 'AI Analysis'}</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className={`flex items-start gap-4 transition-opacity ${result ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 font-bold transition-all ${result ? 'border-indigo-600 text-indigo-600 bg-indigo-50' : 'border-slate-200 text-slate-400'}`}>
                  3
                </div>
                <div>
                  <p className={`text-sm font-semibold ${result ? 'text-indigo-600' : 'text-slate-500'}`}>Action Plan</p>
                  <p className="text-xs text-slate-400">Step-by-step guidance</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto bg-slate-50 p-4 rounded-lg border border-slate-100">
            <p className="text-xs leading-relaxed text-slate-500 font-medium italic">
              "AI-powered routing ensures minimal redirection for citizen municipal requests."
            </p>
          </div>
        </aside>

        {/* Right: Workspace */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50 scrollbar-hide">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-3xl mx-auto space-y-6"
              >
                <div className="professional-card p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <FileText className="w-5 h-5 text-indigo-600" />
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Problem Description</label>
                  </div>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                    Explain your situation in plain language. For example: "I noticed a broken street light on 5th Ave that's been flickering for three nights."
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                      <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your concern here..."
                        className="w-full min-h-[200px] p-6 text-lg rounded-xl border-2 border-slate-100 bg-slate-50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-hidden resize-none"
                        disabled={loading}
                        id="request-input"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4">
                      <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="w-full md:w-auto px-10 h-14 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-3 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
                        id="submit-button"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Analyzing...</span>
                          </>
                        ) : (
                          <>
                            <span>Match Department</span>
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>
                      {error && (
                        <p className="text-red-500 text-sm font-medium flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          {error}
                        </p>
                      )}
                    </div>
                  </form>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 professional-card flex gap-4">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                      <Search className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Semantic Routing</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Uses LLM processing to understand intent beyond simple keywords.</p>
                    </div>
                  </div>
                  <div className="p-5 professional-card flex gap-4">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Direct Guidance</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Provides immediate actionable steps and contact information.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="max-w-5xl mx-auto space-y-6 pb-12"
              >
                <button 
                  onClick={handleReset}
                  className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors mb-4 group"
                  id="back-button"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  <span className="text-sm uppercase tracking-wider">Start New Analysis</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: Department & Analysis */}
                  <div className="space-y-6">
                    <div className="professional-card overflow-hidden">
                      <div className="p-4 bg-slate-50 border-b border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary Route Match</span>
                      </div>
                      <div className="p-8">
                        <div className="flex items-start gap-5">
                          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                            <Building2 className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-2">{result.department}</h3>
                            <div className="flex items-center gap-3">
                              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                {result.category}
                              </span>
                              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border ${priorityColors[result.priority]}`}>
                                {priorityIcons[result.priority]}
                                {result.priority}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-8 space-y-3 pt-6 border-t border-slate-50">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 font-display">Routing Summary</h4>
                          <p className="text-slate-600 italic text-sm leading-relaxed">"{result.summary}"</p>
                        </div>
                      </div>
                    </div>

                    <div className="professional-card p-8">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-display flex items-center gap-2">
                        <Info className="w-3.5 h-3.5" />
                        Analysis Rationale
                      </h4>
                      <div className="prose prose-slate prose-sm text-slate-600 max-w-none">
                        <Markdown>{result.explanation}</Markdown>
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Plan & Contacts */}
                  <div className="space-y-6">
                    <div className="professional-card overflow-hidden">
                      <div className="p-4 bg-emerald-50 border-b border-emerald-100">
                        <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Recommended Actions</span>
                      </div>
                      <div className="p-8">
                        <ul className="space-y-6">
                          {result.nextSteps.map((step, idx) => (
                            <li key={idx} className="flex gap-4 items-start">
                              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white shrink-0 mt-0.5 flex items-center justify-center shadow-sm shadow-emerald-100">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-800 leading-tight mb-1">Step {idx + 1}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{step}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-8 pt-6 border-t border-slate-100">
                          <button className="text-indigo-600 text-sm font-bold hover:underline inline-flex items-center gap-2 transition-all">
                            Download Action Guide PDF
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {result.contactInfo.map((contact, idx) => (
                        <div key={idx} className="professional-card p-6 group hover:border-indigo-200 transition-all hover:bg-indigo-50/10">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {contact.label}
                            </span>
                            <div className="p-2 rounded-lg bg-slate-50 text-slate-400 group-hover:text-indigo-600 transition-colors">
                              {contact.type.toLowerCase().includes('phone') ? <Phone className="w-3.5 h-3.5" /> : contact.type.toLowerCase().includes('email') ? <Mail className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                            </div>
                          </div>
                          <p className="font-bold text-base text-slate-800 break-all">{contact.value}</p>
                          <button className="mt-4 text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                            Initiate {contact.type} <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer Status Bar */}
      <footer className="bg-white border-t border-slate-200 px-8 py-3 flex justify-between items-center shrink-0 z-20">
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="text-xs text-slate-500 font-semibold tracking-wide">AI Engine Online</span>
          </div>
          <span className="text-xs text-slate-200">|</span>
          <span className="text-xs text-slate-400 font-medium italic">Instance: CP-8122-AI</span>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          © 2026 Civic Services Division
        </div>
      </footer>
    </div>
  );
}
