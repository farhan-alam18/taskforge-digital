import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Target, Shield, Mail, Code2, Play, Check, ChevronRight, Users, Activity, Building2, Terminal, Plus, Minus, Server, Lock, Database, Filter, Send, MessageSquare, GitPullRequest, ShieldCheck, Rocket, LineChart, Globe, Cpu, Sparkles, Network, Layers, FileKey, RefreshCw, Workflow, TrendingUp, Clock, AlertTriangle, CheckCircle2, Bug, Briefcase, LayoutGrid, Plug, Cloud, Coins, GitBranch, FileText, LockKeyhole, Eye, FileSearch, Split, MoreHorizontal } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    quote: "Taskforge has completely transformed our outbound strategy. The AI precision is unmatched in the industry.",
    author: "Elena Fisher",
    role: "Director of Growth",
    company: "Nexus Corp",
    logo: "N"
  },
  {
    quote: "AutoDev cut our sprint times in half. It's not just code completion; it's architectural intelligence.",
    author: "Marcus Chen",
    role: "CTO",
    company: "Vertex Systems",
    logo: "V"
  },
  {
    quote: "The enterprise features give us the security and scalability we need as a fintech organization.",
    author: "Sarah Williams",
    role: "VP Engineering",
    company: "FinStream",
    logo: "F"
  }
];

const stats = [
  { label: "Leads Generated", value: "10M+", icon: Users },
  { label: "Lines of Code Optimized", value: "2.5M+", icon: Terminal },
  { label: "Enterprise Partners", value: "150+", icon: Building2 },
  { label: "System Uptime", value: "99.99%", icon: Activity },
];

const faqs = [
  {
    question: "How does the credit system work for MarkAssist?",
    answer: "Our credit system is flexible and rollover-friendly. One credit equals one verified lead contact or one AI-generated email sequence. You only pay for successful outcomes, not for searching."
  },
  {
    question: "Is AutoDev secure for enterprise codebases?",
    answer: "Absolutely. AutoDev offers an on-premise deployment option (Enterprise plan) where data never leaves your VPC. Even our cloud version uses SOC2 compliant encryption and ephemeral processing."
  },
  {
    question: "Can I integrate Taskforge tools with my existing stack?",
    answer: "Yes. MarkAssist integrates with Salesforce, HubSpot, and Pipedrive. AutoDev has plugins for VS Code, IntelliJ, and connects with GitHub/GitLab CI pipelines."
  },
  {
    question: "Do you offer custom SLA support?",
    answer: "Yes, our Enterprise plans come with guaranteed response times, dedicated success managers, and 99.99% uptime SLAs tailored to your business needs."
  }
];

const workflowDetails = {
  ingestion: {
    title: "Multi-Source Data Ingestion",
    description: "Our ingestion engine connects to 50+ enterprise tools via native APIs. It handles rate limiting, data normalization, and incremental syncing automatically to ensure your AI always works with fresh context.",
    metrics: [
      { label: "Throughput", value: "10k events/sec" },
      { label: "Freshness", value: "< 50ms" },
      { label: "Integrations", value: "50+" }
    ],
    features: [
      { icon: Plug, text: "Native API Connectors" },
      { icon: RefreshCw, text: "Real-time Webhooks" },
      { icon: Split, text: "Schema Normalization" }
    ],
    color: "blue"
  },
  processing: {
    title: "Neural Core Processing",
    description: "The brain of the system. It uses a mixture-of-experts approach, routing tasks to the most suitable model (GPT-4, Claude, or proprietary Taskforge models) while maintaining strict privacy boundaries via PII redaction.",
    metrics: [
      { label: "Context Window", value: "200k tokens" },
      { label: "Privacy", value: "Redacted PII" },
      { label: "Accuracy", value: "99.2%" }
    ],
    features: [
      { icon: FileSearch, text: "RAG Context Retrieval" },
      { icon: LockKeyhole, text: "Security Guardrails" },
      { icon: Network, text: "Semantic Routing" }
    ],
    color: "purple"
  },
  execution: {
    title: "Deterministic Execution",
    description: "Translates AI intent into safe, verifiable actions. Includes a human-in-the-loop review system for sensitive operations like production deployments or bulk emails, ensuring you maintain full control.",
    metrics: [
      { label: "Success Rate", value: "99.99%" },
      { label: "Audit Log", value: "Immutable" },
      { label: "Rollback", value: "Instant" }
    ],
    features: [
      { icon: ShieldCheck, text: "Transaction Safety" },
      { icon: Eye, text: "Human Approval Flow" },
      { icon: FileKey, text: "Idempotency Keys" }
    ],
    color: "green"
  }
};

const Home: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeRole, setActiveRole] = useState('cro');
  
  // State for Product Suite
  const [activeProduct, setActiveProduct] = useState<'markassist' | 'autodev'>('markassist');
  const [demoProgress, setDemoProgress] = useState({ p1: 5, p2: 5 });

  // State for Architecture Diagram
  const [activeStage, setActiveStage] = useState<'ingestion' | 'processing' | 'execution'>('processing');

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Animate progress bars when active product changes or on loop
  useEffect(() => {
    const runAnimation = () => {
      setDemoProgress({ p1: 5, p2: 5 });
      setTimeout(() => setDemoProgress(p => ({ ...p, p1: 95 })), 300);
      setTimeout(() => setDemoProgress(p => ({ ...p, p2: 98 })), 1200);
    };

    runAnimation();
    const interval = setInterval(runAnimation, 6000); // Loop animation every 6s

    return () => clearInterval(interval);
  }, [activeProduct]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 bg-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-50 rounded-full blur-3xl opacity-70 translate-x-1/3 -translate-y-1/4 pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/4 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in-up shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
              <span className="tracking-wide">TASKFORGE AI LABS PVT LTD</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-brand-900 tracking-tight mb-8 leading-[1.1] animate-fade-in-up [animation-delay:100ms]">
              <span className="text-slate-900">AI Innovation, Built for</span> <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Enterprise Growth.</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-12 leading-relaxed animate-fade-in-up [animation-delay:200ms]">
              Smarter lead generation and intelligent development tools to accelerate your business from concept to conversion.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up [animation-delay:300ms]">
              <Button to="/markassist" variant="secondary" className="!rounded-full !px-8 !py-4 shadow-lg shadow-brand-100" icon={<ArrowRight className="h-5 w-5" />}>
                Explore MarkAssist
              </Button>
              <Button to="/autodev" variant="outline" className="!rounded-full !px-8 !py-4" icon={<Code2 className="h-5 w-5" />}>
                Explore AutoDev
              </Button>
            </div>
          </div>

          {/* Unified Command Center Dashboard */}
          <div className="mt-20 relative animate-fade-in-up [animation-delay:500ms]">
            <div className="bg-slate-950 rounded-2xl p-2 shadow-2xl max-w-6xl mx-auto border border-slate-800/60 ring-4 ring-slate-900/50 backdrop-blur-xl">
              <div className="bg-slate-900/80 rounded-xl overflow-hidden relative border border-slate-800/50">
                
                {/* Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_-30%,#1e293b,transparent)]"></div>

                {/* Dashboard Header */}
                <div className="relative h-14 border-b border-white/5 flex items-center justify-between px-6 bg-white/5 backdrop-blur-sm z-10">
                  <div className="flex items-center space-x-4">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <span className="text-slate-300 font-mono text-xs font-bold tracking-widest flex items-center gap-2">
                       <LayoutGrid className="h-3 w-3 text-brand-400" />
                       TASKFORGE ENTERPRISE OS
                    </span>
                  </div>
                  <div className="flex items-center space-x-6 text-xs text-slate-400 font-mono hidden sm:flex">
                     <span className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        SYSTEM OPTIMAL
                     </span>
                     <span className="text-slate-600">|</span>
                     <span>LATENCY: 14ms</span>
                     <span className="text-slate-600">|</span>
                     <span className="text-brand-400">v2.4.0-release</span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
                  
                  {/* Left Col: Revenue (MarkAssist) */}
                  <div className="lg:col-span-8 space-y-6">
                    {/* Main Chart Card */}
                    <div className="bg-slate-800/40 rounded-xl p-6 border border-white/5 backdrop-blur-sm relative overflow-hidden group hover:border-white/10 transition-colors">
                       <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                         <Target className="h-32 w-32 text-brand-400" />
                       </div>
                       
                       <div className="flex justify-between items-start mb-8 relative">
                         <div>
                           <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
                              <span className="w-1.5 h-1.5 rounded-sm bg-brand-500"></span>
                              Total Pipeline Value
                           </div>
                           <div className="text-4xl md:text-5xl font-black text-white tracking-tight flex items-baseline gap-2">
                             $4,293,000
                             <span className="text-lg font-medium text-slate-500">.00</span>
                           </div>
                         </div>
                         <div className="flex flex-col items-end gap-1">
                             <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20 flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" /> +24.5%
                             </div>
                             <span className="text-[10px] text-slate-500 uppercase font-mono">vs last month</span>
                         </div>
                       </div>
                       
                       {/* Advanced Chart Visual */}
                       <div className="h-48 flex items-end justify-between gap-2 sm:gap-4 relative">
                          {/* Grid Lines */}
                          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                             <div className="w-full h-px bg-white/5 border-t border-dashed border-white/10"></div>
                             <div className="w-full h-px bg-white/5 border-t border-dashed border-white/10"></div>
                             <div className="w-full h-px bg-white/5 border-t border-dashed border-white/10"></div>
                             <div className="w-full h-px bg-white/5"></div>
                          </div>

                          {[35, 42, 38, 55, 63, 58, 72, 68, 85, 92, 88, 100].map((h, i) => (
                            <div key={i} className="w-full relative group/bar h-full flex items-end">
                               <div 
                                 className="w-full rounded-t-sm transition-all duration-500 relative overflow-hidden group-hover/bar:brightness-110" 
                                 style={{
                                    height: `${h}%`, 
                                    background: `linear-gradient(to top, ${i % 2 === 0 ? '#1e40af' : '#2563eb'}, #60a5fa)`,
                                    opacity: 0.8 + (i/60)
                                 }}
                               >
                                  <div className="absolute top-0 inset-x-0 h-px bg-white/50 opacity-50"></div>
                               </div>
                               
                               {/* Tooltip */}
                               <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono py-1.5 px-2.5 rounded border border-white/10 opacity-0 group-hover/bar:opacity-100 transition-all transform translate-y-2 group-hover/bar:translate-y-0 shadow-xl z-20 whitespace-nowrap pointer-events-none">
                                  <div className="text-slate-400 text-[8px] mb-0.5 uppercase">Week {i+1}</div>
                                  <span className="text-brand-300 font-bold">${(h * 42.93).toFixed(1)}k</span>
                                  <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45"></div>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="bg-slate-800/40 rounded-xl p-5 border border-white/5 backdrop-blur-sm flex flex-col justify-between hover:bg-slate-800/60 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                              <Mail className="h-3.5 w-3.5 text-purple-400" />
                              Outreach Efficiency
                            </div>
                            <MoreHorizontal className="h-4 w-4 text-slate-600 cursor-pointer hover:text-white" />
                        </div>
                        <div className="flex items-end gap-3 mb-3">
                           <div className="text-3xl font-bold text-white">92.4%</div>
                           <div className="text-xs text-purple-400 font-mono mb-1.5">▲ 1.2%</div>
                        </div>
                        <div className="w-full bg-slate-700/50 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-purple-600 to-fuchsia-400 h-full rounded-full w-[92%] shadow-[0_0_10px_rgba(192,38,211,0.5)]"></div>
                        </div>
                      </div>

                      <div className="bg-slate-800/40 rounded-xl p-5 border border-white/5 backdrop-blur-sm flex flex-col justify-between hover:bg-slate-800/60 transition-colors">
                         <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                              <Users className="h-3.5 w-3.5 text-blue-400" />
                              Leads Qualified
                            </div>
                            <MoreHorizontal className="h-4 w-4 text-slate-600 cursor-pointer hover:text-white" />
                        </div>
                        <div className="flex items-end gap-3 mb-3">
                           <div className="text-3xl font-bold text-white">1,204</div>
                           <div className="text-xs text-blue-400 font-mono mb-1.5">This Week</div>
                        </div>
                        <div className="flex -space-x-3">
                           {[1,2,3,4].map(x => (
                               <div key={x} className={`w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-[10px] text-white font-bold relative z-[${5-x}] hover:z-10 hover:scale-110 transition-transform`}>
                                  <span className="opacity-50">U{x}</span>
                               </div>
                           ))}
                           <div className="w-8 h-8 rounded-full border-2 border-slate-800 bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold relative z-0">
                               +1k
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Col: Engineering (AutoDev) */}
                  <div className="lg:col-span-4 space-y-6">
                     <div className="bg-slate-800/40 rounded-xl p-6 border border-white/5 h-full backdrop-blur-sm flex flex-col relative overflow-hidden group hover:border-white/10 transition-colors">
                       <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50 pointer-events-none"></div>
                       
                       <div className="flex items-center justify-between mb-6 relative z-10">
                           <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                             <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                             Engineering Velocity
                           </div>
                           <div className="animate-pulse w-2 h-2 rounded-full bg-emerald-500"></div>
                       </div>
                       
                       <div className="space-y-5 flex-grow relative z-10">
                         {/* Build Status Card */}
                         <div className="bg-slate-950/50 rounded-lg p-4 border border-white/5 font-mono text-xs relative overflow-hidden">
                           <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                           <div className="flex justify-between items-center text-slate-400 mb-3">
                             <span className="flex items-center gap-2"><GitBranch className="h-3 w-3" /> Build #2940</span>
                             <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">PASSED</span>
                           </div>
                           <div className="flex space-x-1 mb-2">
                             <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                             <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                             <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                             <div className="h-1 flex-1 bg-emerald-500/30 rounded-full animate-pulse"></div>
                           </div>
                           <div className="text-[10px] text-slate-500 mt-2 flex justify-between">
                              <span>Deploying to Production...</span>
                              <span className="text-slate-400">00:42s</span>
                           </div>
                         </div>

                         {/* Suggestions */}
                         <div className="bg-slate-950/50 rounded-lg p-4 border border-white/5">
                           <div className="flex justify-between items-center mb-3">
                              <span className="text-xs text-slate-300 font-bold">AutoDev Suggestions</span>
                              <span className="text-xs text-brand-400 font-mono font-bold">142 Accepted</span>
                           </div>
                           <div className="flex items-center space-x-3">
                             <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div className="bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500 h-full w-[75%] relative">
                                    <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                                </div>
                             </div>
                             <span className="text-xs text-slate-400 font-mono">75%</span>
                           </div>
                         </div>

                         {/* Security Scan */}
                         <div className="bg-slate-950/50 rounded-lg p-4 border border-white/5">
                           <div className="flex justify-between items-center mb-3">
                              <span className="text-xs text-slate-300 font-bold">Security Scan</span>
                              <span className="text-xs text-emerald-400 font-bold flex items-center bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                  <ShieldCheck className="h-3 w-3 mr-1.5" /> 0 Issues
                              </span>
                           </div>
                           <div className="grid grid-cols-5 gap-1.5">
                             {[1,2,3,4,5].map(x => <div key={x} className="h-1.5 bg-emerald-500/50 rounded-full hover:bg-emerald-400 transition-colors"></div>)}
                           </div>
                         </div>
                       </div>
                     </div>
                  </div>

                </div>
              </div>
            </div>
            
            {/* Overlay Labels */}
            <div className="hidden md:block absolute -right-12 top-[30%] bg-white backdrop-blur-xl border border-slate-200/50 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-xl p-4 animate-float z-20">
               <div className="flex items-center space-x-4">
                  <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-100"><Globe className="h-5 w-5 text-emerald-600" /></div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Active Regions</div>
                    <div className="text-sm font-bold text-slate-900">North America, EMEA</div>
                  </div>
               </div>
               {/* Connector Line */}
               <div className="absolute top-1/2 -left-3 w-3 h-[2px] bg-slate-300"></div>
               <div className="absolute top-1/2 -left-3 w-1.5 h-1.5 rounded-full bg-slate-300 -translate-y-[2px]"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center group cursor-default">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-brand-600 group-hover:scale-110 transition-transform duration-300 border border-slate-100 group-hover:border-brand-100 group-hover:bg-brand-50">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-extrabold text-brand-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Intelligent Product Suite Section */}
      <section className="py-24 bg-slate-50 border-b border-slate-200" id="product-suite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           
           <div className="text-center mb-12">
             <div className="inline-flex items-center space-x-2 bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
                <Sparkles className="h-3 w-3" />
                <span>Our Product Suite</span>
             </div>
             <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Engines of Innovation</h2>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto">
               Select an engine to see how Taskforge AI accelerates your business outcomes.
             </p>

             {/* Tab Switcher */}
             <div className="flex justify-center mt-8">
               <div className="bg-white p-1 rounded-full border border-slate-200 shadow-sm flex items-center space-x-2">
                 <button
                   onClick={() => setActiveProduct('markassist')}
                   className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center ${activeProduct === 'markassist' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                 >
                   <Target className="h-4 w-4 mr-2" /> MarkAssist
                 </button>
                 <button
                   onClick={() => setActiveProduct('autodev')}
                   className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center ${activeProduct === 'autodev' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                 >
                   <Code2 className="h-4 w-4 mr-2" /> AutoDev
                 </button>
               </div>
             </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[500px]">
             {/* Left Column: Text Content */}
             <div className="order-2 lg:order-1 animate-in fade-in slide-in-from-left-8 duration-500 key={activeProduct}">
               {activeProduct === 'markassist' ? (
                 <>
                   <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                     Scale Revenue, <br/>
                     <span className="text-brand-600">Not Headcount.</span>
                   </h2>
                   <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                     Replace brute-force outbound methods with intelligent precision. MarkAssist automates the entire top-of-funnel workflow, allowing your closers to focus on closing.
                   </p>
                   <ul className="space-y-4 mb-8">
                     {[
                       "Eliminate 20+ hours of manual research per week",
                       "Achieve 3x higher reply rates with psychometric matching",
                       "Self-cleaning data ensures zero bounce rates"
                     ].map((item, i) => (
                       <li key={i} className="flex items-start">
                         <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5 mr-3">
                           <Check className="h-3.5 w-3.5 text-green-600" />
                         </div>
                         <span className="text-slate-700 font-medium">{item}</span>
                       </li>
                     ))}
                   </ul>
                    <Button
                      variant="primary"
                      onClick={() => {
                        window.location.href = "https://markassist.taskforge.digital/";
                      }}
                    >
                      Explore MarkAssist
                    </Button>
                 </>
               ) : (
                 <>
                   <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                     Ship Secure Code <br/>
                     <span className="text-purple-600">at Market Speed.</span>
                   </h2>
                   <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                     Engineering teams using AutoDev report a 40% reduction in cycle time. By automating architectural validation and security checks, we remove the friction between 'commit' and 'deploy'.
                   </p>
                   <ul className="space-y-4 mb-8">
                     {[
                       "Zero Technical Debt: Automated refactoring suggests fixes instantly",
                       "Security by Design: Vulnerabilities caught in IDE, not production",
                       "Contextual Knowledge: AI that understands your specific monorepo"
                     ].map((item, i) => (
                       <li key={i} className="flex items-start">
                         <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-0.5 mr-3">
                           <Check className="h-3.5 w-3.5 text-purple-600" />
                         </div>
                         <span className="text-slate-700 font-medium">{item}</span>
                       </li>
                     ))}
                   </ul>
                   <Button to="/autodev" variant="outline">Explore Engineering Suite</Button>
                 </>
               )}
             </div>

             {/* Right Column: Advanced Diagram */}
             <div className="order-1 lg:order-2">
                <div className="relative bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden group min-h-[400px]">
                    {/* Decorative top gradient */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${activeProduct === 'markassist' ? 'from-blue-500 via-brand-500 to-blue-500' : 'from-purple-500 via-pink-500 to-purple-500'}`}></div>

                    <div className="p-8 md:p-10 space-y-10">
                        {/* Traditional Workflow (Same for both but different text) */}
                        <div className="relative pl-8 border-l-[3px] border-slate-200 space-y-5 opacity-60 group-hover:opacity-40 transition-opacity duration-500 filter grayscale">
                            <div className="absolute -left-[10px] top-0 w-5 h-5 rounded-full bg-slate-200 border-4 border-white"></div>
                            <h4 className="font-bold text-slate-400 text-sm uppercase tracking-widest flex items-center">
                                <Clock className="h-4 w-4 mr-2" /> Traditional Workflow
                            </h4>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                <div className="bg-red-50 text-red-400 px-5 py-3 rounded-xl text-xs font-bold border border-red-100 flex items-center shadow-sm">
                                    <AlertTriangle className="h-3.5 w-3.5 mr-2" /> {activeProduct === 'markassist' ? 'Manual Research (4h+)' : 'Manual Code Review'}
                                </div>
                                <ArrowRight className="h-5 w-5 text-slate-300 hidden sm:block" />
                                <div className="bg-red-50 text-red-400 px-5 py-3 rounded-xl text-xs font-bold border border-red-100 shadow-sm">
                                    {activeProduct === 'markassist' ? 'Generic Outreach' : 'Technical Debt'}
                                </div>
                            </div>
                        </div>

                        {/* AI Workflow */}
                        <div className={`relative pl-8 border-l-[3px] ${activeProduct === 'markassist' ? 'border-brand-500' : 'border-purple-500'} space-y-8`}>
                            <div className={`absolute -left-[10px] top-0 w-5 h-5 rounded-full ${activeProduct === 'markassist' ? 'bg-brand-500' : 'bg-purple-500'} shadow-[0_0_0_4px_rgba(59,130,246,0.2)]`}></div>
                            <div className="flex items-center space-x-3">
                                 <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-widest flex items-center">
                                    <Sparkles className={`h-4 w-4 mr-2 ${activeProduct === 'markassist' ? 'text-brand-500' : 'text-purple-500'}`} /> 
                                    {activeProduct === 'markassist' ? 'MarkAssist Autonomous' : 'AutoDev Intelligence'}
                                 </h4>
                                 <span className={`bg-gradient-to-r ${activeProduct === 'markassist' ? 'from-brand-500 to-blue-600' : 'from-purple-500 to-pink-600'} text-white text-[10px] px-2.5 py-1 rounded-full font-bold shadow-lg`}>AI POWERED</span>
                            </div>
                            
                            <div className="space-y-6">
                                {/* Progress Bar 1 */}
                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                                    <div className="flex justify-between items-center mb-2 relative z-10">
                                       <span className={`text-sm font-bold ${activeProduct === 'markassist' ? 'text-brand-700' : 'text-purple-700'}`}>
                                          {activeProduct === 'markassist' ? 'Instant Enrichment' : 'Code Quality Score'}
                                       </span>
                                       <span className={`text-xs font-mono ${activeProduct === 'markassist' ? 'text-brand-400' : 'text-purple-400'}`}>{demoProgress.p1}%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                        <div 
                                           className={`${activeProduct === 'markassist' ? 'bg-brand-500' : 'bg-purple-500'} h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]`} 
                                           style={{ width: `${demoProgress.p1}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Progress Bar 2 */}
                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                                    <div className="flex justify-between items-center mb-2 relative z-10">
                                       <span className={`text-sm font-bold ${activeProduct === 'markassist' ? 'text-purple-700' : 'text-pink-700'}`}>
                                          {activeProduct === 'markassist' ? 'Hyper-Personalization' : 'Vulnerability Protection'}
                                       </span>
                                       <span className={`text-xs font-mono ${activeProduct === 'markassist' ? 'text-purple-400' : 'text-pink-400'}`}>{demoProgress.p2}%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                        <div 
                                           className={`${activeProduct === 'markassist' ? 'bg-purple-500' : 'bg-pink-500'} h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(168,85,247,0.5)]`}
                                           style={{ width: `${demoProgress.p2}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                            {/* ROI Badge */}
                            <div className="bg-slate-900 text-white p-6 rounded-2xl flex items-center justify-between shadow-2xl transform transition-transform duration-500 hover:scale-105 border border-slate-800">
                                <div>
                                    <div className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mb-1">
                                      {activeProduct === 'markassist' ? 'Pipeline Conversion' : 'Deployment Velocity'}
                                    </div>
                                    <div className="text-3xl font-extrabold text-green-400 flex items-baseline">
                                        {activeProduct === 'markassist' ? '+240%' : '10x Faster'} <span className="text-xs text-slate-500 ml-2 font-medium">(vs Industry Avg)</span>
                                    </div>
                                </div>
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 shadow-inner">
                                    <TrendingUp className="h-6 w-6 text-green-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* Product Ecosystem Overview (Simplified for Integration Focus) */}
      <section className="py-24 bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm">Integration</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2 mb-4">Connects With Your Stack</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Taskforge's Neural Core integrates bi-directionally with the tools you already rely on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Sales/CRM */}
             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-brand-500/50 transition-colors group">
               <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Database className="h-6 w-6 text-blue-600" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">CRM & Sales</h3>
               <div className="flex flex-wrap gap-2">
                 {['Salesforce', 'HubSpot', 'Pipedrive', 'ZoomInfo'].map((tool, i) => (
                   <span key={i} className="px-3 py-1 bg-white rounded-full text-xs text-slate-600 font-medium border border-slate-200">{tool}</span>
                 ))}
               </div>
             </div>

             {/* DevOps/Engineering */}
             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-purple-500/50 transition-colors group">
               <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                  <GitPullRequest className="h-6 w-6 text-purple-600" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">DevOps & Engineering</h3>
               <div className="flex flex-wrap gap-2">
                 {['GitHub', 'GitLab', 'Jira', 'VS Code', 'Docker'].map((tool, i) => (
                   <span key={i} className="px-3 py-1 bg-white rounded-full text-xs text-slate-600 font-medium border border-slate-200">{tool}</span>
                 ))}
               </div>
             </div>

             {/* Cloud/Infra */}
             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-emerald-500/50 transition-colors group">
               <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <Cloud className="h-6 w-6 text-emerald-600" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">Cloud & Infrastructure</h3>
               <div className="flex flex-wrap gap-2">
                 {['AWS', 'Google Cloud', 'Azure', 'Kubernetes'].map((tool, i) => (
                   <span key={i} className="px-3 py-1 bg-white rounded-full text-xs text-slate-600 font-medium border border-slate-200">{tool}</span>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Neural Core Architecture (How It Works) */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 opacity-[0.03] pattern-grid-lg"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-20">
             <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 text-brand-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide mb-6 shadow-sm">
                <Network className="h-4 w-4" />
                <span>The Taskforge Engine</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">How the Neural Core Works</h2>
             <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
               A unified intelligence layer that ingests raw data, processes it with context-aware models, and executes autonomous actions. Click a stage to explore.
             </p>
           </div>
           
           <div className="relative mb-20">
              {/* Connector Line Background (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative z-10">
                 
                 {/* INPUT SOURCES COLUMN */}
                  <div className={`hidden xl:flex flex-col gap-6 justify-center mr-8 absolute left-0 top-1/2 -translate-y-1/2 -ml-24 transition-opacity duration-300 ${activeStage === 'ingestion' ? 'opacity-100' : 'opacity-40'}`}>
                     {/* Source 1 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-left-4 delay-100 relative group hover:border-blue-300 transition-colors">
                        <div className="p-2 bg-blue-50 rounded text-blue-600"><Database size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">CRM Data</div>
                        {/* Connector line to Ingestion */}
                        <div className={`absolute right-0 top-1/2 w-8 h-px translate-x-full transition-colors ${activeStage === 'ingestion' ? 'bg-blue-400' : 'bg-slate-200'}`}></div>
                     </div>
                     {/* Source 2 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-left-4 delay-200 relative group hover:border-purple-300 transition-colors">
                        <div className="p-2 bg-purple-50 rounded text-purple-600"><GitBranch size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">Repositories</div>
                        <div className={`absolute right-0 top-1/2 w-8 h-px translate-x-full transition-colors ${activeStage === 'ingestion' ? 'bg-blue-400' : 'bg-slate-200'}`}></div>
                     </div>
                     {/* Source 3 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-left-4 delay-300 relative group hover:border-amber-300 transition-colors">
                        <div className="p-2 bg-amber-50 rounded text-amber-600"><MessageSquare size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">Slack/Teams</div>
                        <div className={`absolute right-0 top-1/2 w-8 h-px translate-x-full transition-colors ${activeStage === 'ingestion' ? 'bg-blue-400' : 'bg-slate-200'}`}></div>
                     </div>
                  </div>

                 {/* Step 1: Ingestion */}
                 <div className="relative group w-full md:w-auto cursor-pointer" onClick={() => setActiveStage('ingestion')}>
                    <div className={`bg-white rounded-2xl p-8 shadow-xl border-2 relative w-full md:w-64 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:-translate-y-2 ${activeStage === 'ingestion' ? 'border-blue-500 shadow-blue-200/50 scale-105 ring-4 ring-blue-50' : 'border-slate-100 hover:border-blue-200 hover:shadow-blue-100/50'}`}>
                       <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
                          {activeStage === 'ingestion' && <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20 duration-1000"></div>}
                          <Database className={`h-8 w-8 ${activeStage === 'ingestion' ? 'text-blue-600' : 'text-slate-400'}`} />
                          
                          {/* Orbiting Icons */}
                          <div className="absolute top-0 right-0 -mr-2 -mt-2 bg-white p-1.5 rounded-full shadow-md border border-slate-100 animate-bounce delay-100">
                             <Mail className="h-3 w-3 text-slate-400" />
                          </div>
                          <div className="absolute bottom-0 left-0 -ml-2 -mb-2 bg-white p-1.5 rounded-full shadow-md border border-slate-100 animate-bounce delay-300">
                             <Code2 className="h-3 w-3 text-slate-400" />
                          </div>
                       </div>
                       <h3 className={`font-bold text-xl mb-2 ${activeStage === 'ingestion' ? 'text-blue-700' : 'text-slate-900'}`}>Ingestion</h3>
                       <p className="text-xs text-slate-500 leading-relaxed">
                          Synchronizes unstructured data in real-time.
                       </p>
                    </div>
                    {/* Mobile Connector */}
                    <div className="md:hidden h-8 w-0.5 bg-slate-200 mx-auto my-2"></div>
                 </div>

                 {/* Step 2: Neural Core */}
                 <div className="relative group w-full md:w-auto cursor-pointer" onClick={() => setActiveStage('processing')}>
                     {/* Glow Effect */}
                     <div className={`absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl blur transition-opacity duration-500 ${activeStage === 'processing' ? 'opacity-40' : 'opacity-0 group-hover:opacity-20'}`}></div>
                     
                     <div className={`relative bg-slate-900 rounded-2xl p-6 border shadow-2xl w-full md:w-80 h-80 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-300 ${activeStage === 'processing' ? 'border-purple-500 scale-105 ring-4 ring-purple-500/20' : 'border-slate-700'}`}>
                        {/* Background Grid inside Card */}
                        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                        
                        {/* Satellites */}
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-800/80 backdrop-blur border border-slate-600 text-[10px] text-brand-300 px-2 py-0.5 rounded-full shadow-lg animate-float">RAG Context</div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-800/80 backdrop-blur border border-slate-600 text-[10px] text-red-300 px-2 py-0.5 rounded-full shadow-lg animate-float [animation-delay:1s]">Security Guardrails</div>

                        <div className="relative z-10">
                            <div className={`w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm border border-white/10 relative mx-auto transition-transform duration-500 ${activeStage === 'processing' ? 'scale-110' : 'group-hover:scale-110'}`}>
                                <div className="absolute inset-0 border-t-2 border-r-2 border-brand-400 rounded-full animate-spin [animation-duration:3s]"></div>
                                <div className="absolute inset-2 border-b-2 border-l-2 border-purple-400 rounded-full animate-spin [animation-duration:5s] direction-reverse"></div>
                                <Cpu className="h-10 w-10 text-white" />
                            </div>
                            
                            <h3 className="text-2xl font-black text-white tracking-widest uppercase mb-3">Neural Core</h3>
                            
                            <div className="inline-flex items-center bg-slate-800 rounded-full px-4 py-1.5 border border-slate-600 mb-6">
                                <span className="relative flex h-2 w-2 mr-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-mono text-green-400 tracking-wider">PROCESSING...</span>
                            </div>
                        </div>
                     </div>
                     {/* Mobile Connector */}
                     <div className="md:hidden h-8 w-0.5 bg-slate-200 mx-auto my-2"></div>
                 </div>

                 {/* Step 3: Action */}
                 <div className="relative group w-full md:w-auto cursor-pointer" onClick={() => setActiveStage('execution')}>
                    <div className={`bg-white rounded-2xl p-8 shadow-xl border-2 relative w-full md:w-64 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:-translate-y-2 ${activeStage === 'execution' ? 'border-green-500 shadow-green-200/50 scale-105 ring-4 ring-green-50' : 'border-slate-100 hover:border-green-200 hover:shadow-green-100/50'}`}>
                       <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6 relative overflow-hidden">
                          <Rocket className={`h-8 w-8 relative z-10 transition-transform ${activeStage === 'execution' ? 'text-green-600 translate-x-1 -translate-y-1' : 'text-slate-400'}`} />
                          {/* Animated Particles */}
                          {activeStage === 'execution' && (
                            <div className="absolute inset-0">
                               <div className="absolute bottom-2 left-1/2 w-1 h-1 bg-green-400 rounded-full animate-[fade-in-up_1s_infinite]"></div>
                               <div className="absolute bottom-1 left-1/3 w-1 h-1 bg-green-400 rounded-full animate-[fade-in-up_1.2s_infinite]"></div>
                            </div>
                          )}
                       </div>
                       <h3 className={`font-bold text-xl mb-2 ${activeStage === 'execution' ? 'text-green-700' : 'text-slate-900'}`}>Execution</h3>
                       <p className="text-xs text-slate-500 leading-relaxed">
                          Executes complex workflows autonomously.
                       </p>
                    </div>
                 </div>

                  {/* OUTPUT ACTIONS COLUMN */}
                  <div className={`hidden xl:flex flex-col gap-6 justify-center ml-8 absolute right-0 top-1/2 -translate-y-1/2 -mr-24 transition-opacity duration-300 ${activeStage === 'execution' ? 'opacity-100' : 'opacity-40'}`}>
                     {/* Output 1 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-right-4 delay-100 relative group hover:border-green-300 transition-colors">
                        <div className="p-2 bg-green-50 rounded text-green-600"><Mail size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">Personalized Email</div>
                        {/* Connector line from Action */}
                        <div className={`absolute left-0 top-1/2 w-8 h-px -translate-x-full transition-colors ${activeStage === 'execution' ? 'bg-green-400' : 'bg-slate-200'}`}></div>
                     </div>
                     {/* Output 2 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-right-4 delay-200 relative group hover:border-purple-300 transition-colors">
                        <div className="p-2 bg-purple-50 rounded text-purple-600"><GitPullRequest size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">Pull Request</div>
                        <div className={`absolute left-0 top-1/2 w-8 h-px -translate-x-full transition-colors ${activeStage === 'execution' ? 'bg-green-400' : 'bg-slate-200'}`}></div>
                     </div>
                     {/* Output 3 */}
                     <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex items-center gap-3 w-48 animate-in fade-in slide-in-from-right-4 delay-300 relative group hover:border-blue-300 transition-colors">
                        <div className="p-2 bg-blue-50 rounded text-blue-600"><FileText size={16}/></div>
                        <div className="text-xs font-bold text-slate-700">Jira Ticket</div>
                        <div className={`absolute left-0 top-1/2 w-8 h-px -translate-x-full transition-colors ${activeStage === 'execution' ? 'bg-green-400' : 'bg-slate-200'}`}></div>
                     </div>
                  </div>

              </div>
              
              {/* Floating Animated Particles on Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-12 -translate-y-1/2 z-0 pointer-events-none">
                 <div className={`absolute top-1/2 left-[30%] w-2 h-2 rounded-full -mt-1 animate-[moveRight_3s_linear_infinite] ${activeStage === 'ingestion' ? 'bg-blue-500 shadow-lg shadow-blue-500' : 'bg-slate-300 opacity-50'}`}></div>
                 <div className={`absolute top-1/2 left-[35%] w-2 h-2 rounded-full -mt-1 animate-[moveRight_3s_linear_infinite_0.5s] ${activeStage === 'ingestion' ? 'bg-blue-500 shadow-lg shadow-blue-500' : 'bg-slate-300 opacity-50'}`}></div>
                 
                 <div className={`absolute top-1/2 right-[30%] w-2 h-2 rounded-full -mt-1 animate-[moveRight_3s_linear_infinite] ${activeStage === 'execution' ? 'bg-green-500 shadow-lg shadow-green-500' : 'bg-slate-300 opacity-50'}`}></div>
              </div>
           </div>

           {/* Detailed Workflow Panel */}
           <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 key={activeStage}">
             <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
               <div className={`h-2 w-full bg-gradient-to-r ${activeStage === 'ingestion' ? 'from-blue-400 to-blue-600' : activeStage === 'processing' ? 'from-purple-400 to-purple-600' : 'from-green-400 to-green-600'}`}></div>
               
               <div className="p-8 md:p-12">
                 <div className="flex flex-col md:flex-row gap-12">
                   <div className="md:w-1/2">
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4 ${activeStage === 'ingestion' ? 'bg-blue-50 text-blue-700' : activeStage === 'processing' ? 'bg-purple-50 text-purple-700' : 'bg-green-50 text-green-700'}`}>
                        {activeStage === 'ingestion' ? <Database size={14}/> : activeStage === 'processing' ? <Cpu size={14}/> : <Rocket size={14}/>}
                        <span>Stage Breakdown</span>
                      </div>
                      
                      <h3 className="text-3xl font-extrabold text-slate-900 mb-4">{workflowDetails[activeStage].title}</h3>
                      <p className="text-lg text-slate-600 leading-relaxed mb-8">
                        {workflowDetails[activeStage].description}
                      </p>

                      <div className="grid grid-cols-3 gap-6">
                         {workflowDetails[activeStage].metrics.map((m, i) => (
                           <div key={i}>
                             <div className="text-2xl font-bold text-slate-900">{m.value}</div>
                             <div className="text-xs text-slate-500 uppercase font-medium mt-1">{m.label}</div>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="md:w-1/2 bg-slate-50 rounded-2xl p-8 border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-6 flex items-center">
                        <Activity className="h-5 w-5 mr-2 text-slate-400" /> Key Capabilities
                      </h4>
                      <div className="space-y-4">
                        {workflowDetails[activeStage].features.map((f, i) => (
                          <div key={i} className="flex items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                             <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${activeStage === 'ingestion' ? 'bg-blue-50 text-blue-600' : activeStage === 'processing' ? 'bg-purple-50 text-purple-600' : 'bg-green-50 text-green-600'}`}>
                               <f.icon className="h-5 w-5" />
                             </div>
                             <span className="font-medium text-slate-700">{f.text}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>

        </div>
      </section>

      {/* Enterprise Security Section (Product Advantage) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <div className="inline-flex items-center space-x-2 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
                <ShieldCheck className="h-3 w-3" />
                <span>Security First</span>
             </div>
             <h2 className="text-3xl font-bold text-brand-900">Enterprise Security & Governance</h2>
             <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Your data never leaves your control. We offer flexible deployment models including private VPC and on-premise air-gapped solutions.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Layer 1 */}
             <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:border-brand-200 transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                   <Layers className="h-24 w-24" />
                </div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-6">
                   <FileKey className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Data Sovereignty</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                   Strict data isolation protocols. Customer data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never train our public models on your proprietary data.
                </p>
             </div>

             {/* Layer 2 */}
             <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:border-brand-200 transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                   <Building2 className="h-24 w-24" />
                </div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-6">
                   <Lock className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">On-Premise Solutions</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                   Complete control over your infrastructure. Deploy on your own servers with full air-gap support, ensuring zero external data connectivity for maximum security.
                </p>
             </div>

             {/* Layer 3 */}
             <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:border-brand-200 transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                   <Workflow className="h-24 w-24" />
                </div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-6">
                   <Server className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Private Deployment</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                   Deploy Taskforge Core directly into your AWS, GCP, or Azure VPC. Zero data egress guarantees for highly regulated industries like Finance and Healthcare.
                </p>
             </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Trusted by Industry Leaders</h2>
          </div>
          
          <div className="bg-brand-800 rounded-2xl p-10 border border-brand-700 relative min-h-[300px] flex flex-col justify-center items-center transition-all duration-500">
             <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-lg border border-brand-500">
                {testimonials[activeTestimonial].logo}
             </div>
             <p className="text-2xl text-white font-medium italic mb-8 leading-relaxed">
               "{testimonials[activeTestimonial].quote}"
             </p>
             <div>
               <div className="text-white font-bold text-lg">{testimonials[activeTestimonial].author}</div>
               <div className="text-brand-300">{testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}</div>
             </div>
             
             <div className="flex space-x-2 mt-8">
               {testimonials.map((_, i) => (
                 <button 
                   key={i}
                   onClick={() => setActiveTestimonial(i)}
                   className={`w-3 h-3 rounded-full transition-all ${i === activeTestimonial ? 'bg-brand-400 w-8' : 'bg-brand-700 hover:bg-brand-600'}`}
                 />
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-slate-600">Common questions about our platform and services.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex justify-between items-center text-left bg-white hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-slate-900">{faq.question}</span>
                  {openFaq === index ? <Minus className="h-5 w-5 text-brand-600" /> : <Plus className="h-5 w-5 text-slate-400" />}
                </button>
                <div 
                  className={`px-6 bg-slate-50 text-slate-600 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-48 py-4 border-t border-slate-200' : 'max-h-0'}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-20 bg-brand-50 border-t border-brand-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-4xl font-bold text-brand-900 mb-6">Ready to Innovate with TASKFORGE?</h2>
           <p className="text-xl text-slate-600 mb-10">Join the thousands of companies building the future with our AI solutions.</p>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Button variant="primary" className="text-lg px-8 py-4">Get Started Now</Button>
             <Button variant="white" className="text-lg px-8 py-4">Contact Enterprise Sales</Button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;