import React from 'react';
import { Terminal, Code2, Cpu, GitBranch, CheckCircle, Zap, Bug, Sparkles, Layout, MessageSquare, RefreshCw, Workflow, Server, Shield, Database, Brain, Lock, Layers, FileCode, Globe, Command, FileText, ArrowDown, Users, Clock, AlertOctagon, FileQuestion, Laptop, Network, ShieldCheck, Activity, Cloud, LockKeyhole, Share2, Box, LineChart, TrendingUp, DollarSign, Rocket } from 'lucide-react';
import Button from '../components/Button';

const AutoDevDiagram = () => {
  return (
    <div className="relative p-8 md:p-12 bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto space-y-6">
        
        {/* Step 1: Input */}
        <div className="flex flex-col items-center">
          <div className="bg-white px-6 py-3 rounded-xl border-2 border-slate-200 shadow-sm font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-600" /> Idea / Requirement
          </div>
          <ArrowDown className="h-6 w-6 text-slate-300 mt-2" />
        </div>

        {/* Step 2: Planning Agent */}
        <div className="flex flex-col items-center w-full">
          <div className="bg-brand-50 w-full max-w-md p-4 rounded-xl border border-brand-200 shadow-sm text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-100 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Planning Agent</div>
            <h4 className="font-bold text-brand-900 mb-2 flex items-center justify-center gap-2">
              <Brain className="h-5 w-5 text-brand-600" /> Generates Technical Specs
            </h4>
            <div className="flex justify-center gap-2 flex-wrap">
              {['User Stories', 'Acceptance Criteria', 'Test Coverage'].map((item, i) => (
                <span key={i} className="text-xs bg-white px-2 py-1 rounded border border-brand-100 text-brand-700">{item}</span>
              ))}
            </div>
          </div>
          <ArrowDown className="h-6 w-6 text-slate-300 mt-2" />
        </div>

        {/* Step 3: Execution Engine */}
        <div className="w-full bg-slate-900 rounded-2xl p-6 md:p-8 relative">
          <div className="text-center mb-6">
             <h4 className="text-white font-bold text-lg flex items-center justify-center gap-2">
               <Cpu className="h-5 w-5 text-purple-400" /> Multi-Agent Execution Engine
             </h4>
             <p className="text-slate-400 text-xs mt-1">Orchestrating specialized agents across repositories</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { name: 'Repo A', role: 'Frontend', color: 'bg-blue-500' },
               { name: 'Repo B', role: 'Backend', color: 'bg-green-500' },
               { name: 'Repo C', role: 'Infra', color: 'bg-amber-500' },
               { name: 'Repo N', role: 'Worker', color: 'bg-purple-500' },
             ].map((agent, i) => (
               <div key={i} className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-center group hover:border-slate-500 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-slate-700 mx-auto mb-2 flex items-center justify-center relative">
                    <div className={`absolute top-0 right-0 w-2 h-2 rounded-full ${agent.color} animate-pulse`}></div>
                    <Terminal className="h-4 w-4 text-slate-300" />
                  </div>
                  <div className="text-xs font-bold text-slate-200">{agent.name}</div>
                  <div className="text-[10px] text-slate-500">{agent.role} Agent</div>
               </div>
             ))}
          </div>
        </div>

        <ArrowDown className="h-6 w-6 text-slate-300" />

        {/* Step 4: Sync & QA */}
        <div className="flex flex-col md:flex-row gap-4 w-full justify-center">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex-1 max-w-xs flex items-center gap-3">
             <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><RefreshCw className="h-5 w-5"/></div>
             <div>
               <div className="text-sm font-bold text-slate-900">Synchronized Updates</div>
               <div className="text-xs text-slate-500">Cross-repo consistency</div>
             </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex-1 max-w-xs flex items-center gap-3">
             <div className="bg-green-50 p-2 rounded-lg text-green-600"><ShieldCheck className="h-5 w-5"/></div>
             <div>
               <div className="text-sm font-bold text-slate-900">Quality Enforcement</div>
               <div className="text-xs text-slate-500">Standards & Security</div>
             </div>
          </div>
        </div>

        <ArrowDown className="h-6 w-6 text-slate-300" />

        {/* Step 5: Output */}
        <div className="bg-green-50 px-8 py-4 rounded-full border border-green-200 shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
           <div className="bg-green-500 rounded-full p-1"><CheckCircle className="h-4 w-4 text-white" /></div>
           <span className="font-bold text-green-800">Production-Ready Code</span>
        </div>
      </div>
    </div>
  );
};

const IntegrationDiagram = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto h-[400px] bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 flex items-center justify-center">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/30 to-slate-950"></div>
      
      {/* Central Hub */}
      <div className="relative z-20 w-32 h-32 bg-slate-800 rounded-full border-4 border-purple-500/30 flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.2)]">
        <div className="absolute inset-0 rounded-full border border-purple-500/50 animate-ping opacity-20"></div>
        <div className="text-center">
           <Cpu className="h-10 w-10 text-white mx-auto mb-1" />
           <div className="text-[10px] font-bold text-purple-400 tracking-widest">AUTODEV</div>
        </div>
      </div>

      {/* Orbiting Nodes */}
      
      {/* Top: Issues */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
         <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-2 shadow-lg border border-white/10 hover:scale-110 transition-transform">
            <FileText className="h-6 w-6 text-white" />
         </div>
         <span className="text-xs font-bold text-slate-400">Jira / Linear</span>
         <div className="h-12 w-px bg-gradient-to-b from-blue-600 to-transparent absolute top-full left-1/2 opacity-50"></div>
      </div>

      {/* Bottom: Cloud */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
         <div className="h-12 w-px bg-gradient-to-t from-orange-500 to-transparent absolute bottom-full left-1/2 opacity-50"></div>
         <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mt-2 shadow-lg border border-white/10 hover:scale-110 transition-transform">
            <Cloud className="h-6 w-6 text-white" />
         </div>
         <span className="text-xs font-bold text-slate-400 mt-2">AWS / GCP</span>
      </div>

      {/* Left: SCM */}
      <div className="absolute left-8 md:left-20 top-1/2 -translate-y-1/2 flex flex-row items-center z-10">
         <div className="flex flex-col items-center mr-2">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-2 shadow-lg border border-white/10 hover:scale-110 transition-transform">
               <GitBranch className="h-6 w-6 text-slate-900" />
            </div>
            <span className="text-xs font-bold text-slate-400">GitHub</span>
         </div>
         <div className="w-16 h-px bg-gradient-to-r from-slate-500 to-transparent opacity-50 hidden md:block"></div>
      </div>

      {/* Right: CI/CD */}
      <div className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 flex flex-row items-center z-10">
         <div className="w-16 h-px bg-gradient-to-l from-green-500 to-transparent opacity-50 hidden md:block"></div>
         <div className="flex flex-col items-center ml-2">
            <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-2 shadow-lg border border-white/10 hover:scale-110 transition-transform">
               <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-400">CI / CD</span>
         </div>
      </div>
      
      {/* Connecting Lines / Orbit Ring */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <circle cx="50%" cy="50%" r="140" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" className="opacity-30 animate-spin-slow" />
        <circle cx="50%" cy="50%" r="140" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="20 400" className="opacity-50 animate-spin" />
      </svg>

    </div>
  );
};

const BusinessValueDiagram = () => {
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>
      
      <div className="relative z-10">
        <h4 className="font-bold text-slate-900 mb-8 flex items-center text-lg">
          <div className="p-2 bg-green-100 rounded-lg text-green-600 mr-3">
             <LineChart className="h-5 w-5" />
          </div>
          Impact Analysis
        </h4>
        
        <div className="space-y-8">
          {/* Metric 1: Cycle Time */}
          <div>
            <div className="flex justify-between text-sm mb-2 font-semibold">
              <span className="text-slate-700">Sprint Cycle Time</span>
              <span className="text-green-600">-60% Reduction</span>
            </div>
            <div className="h-10 bg-slate-100 rounded-full flex overflow-hidden relative border border-slate-200">
               {/* Traditional */}
               <div className="absolute top-0 left-0 h-full w-full flex items-center pl-4 text-xs font-bold text-slate-400">
                  Traditional (2 Weeks)
               </div>
               {/* AutoDev */}
               <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-emerald-400 w-[40%] flex items-center justify-end pr-4 text-xs font-bold text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] rounded-r-full">
                  AutoDev (4 Days)
               </div>
            </div>
          </div>

          {/* Metric 2: Bugs */}
          <div>
            <div className="flex justify-between text-sm mb-2 font-semibold">
              <span className="text-slate-700">Production Defects</span>
              <span className="text-green-600">-85% Reduction</span>
            </div>
            <div className="h-10 bg-slate-100 rounded-full flex overflow-hidden relative border border-slate-200">
               <div className="absolute top-0 left-0 h-full w-full flex items-center pl-4 text-xs font-bold text-slate-400">
                  Traditional
               </div>
               <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-indigo-500 w-[15%] flex items-center justify-end pr-4 text-xs font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] rounded-r-full">
               </div>
            </div>
          </div>
          
          {/* Metric 3: ROI Grid */}
          <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                <div className="text-3xl font-black text-slate-900">$24k</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mt-1">Savings / Dev / Year</div>
             </div>
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                <div className="text-3xl font-black text-slate-900">3.5x</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mt-1">Feature Throughput</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AutoDev: React.FC = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="pt-20 pb-20 lg:pt-32 lg:pb-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-slate-900 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-8">
                <Cpu className="h-4 w-4 text-purple-400" />
                <span>AutoDev AI</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
                Your Engineering <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Autopilot</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
                End 6-week planning delays. Automate your entire SDLC with intelligent multi-agent orchestration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button variant="primary" className="!bg-purple-600 hover:!bg-purple-700 !px-8 !py-4 shadow-lg shadow-purple-200">Schedule Demo</Button>
                <Button variant="outline" className="!px-8 !py-4">Start Free Trial</Button>
              </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2 block">The Bottleneck</span>
               <h2 className="text-3xl font-bold text-slate-900">Why Engineering Teams Get Stuck</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 text-red-600">
                     <Clock className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">6-8 Week Delays</h3>
                  <p className="text-slate-600 text-sm">Requirements and specs hold up delivery before code is even written.</p>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4 text-amber-600">
                     <Network className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Multi-Repo Chaos</h3>
                  <p className="text-slate-600 text-sm">Coordination failures and version conflicts across disconnected codebases.</p>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-4 text-orange-600">
                     <AlertOctagon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Inconsistent Quality</h3>
                  <p className="text-slate-600 text-sm">Standards vary across teams, leading to accumulating technical debt.</p>
               </div>

               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                     <FileQuestion className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Lost Tribal Knowledge</h3>
                  <p className="text-slate-600 text-sm">Context disappears when engineers leave or documentation drifts.</p>
               </div>
            </div>
         </div>
      </section>

      {/* The Solution Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-20">
             <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-4">
                <Zap className="h-3 w-3" />
                <span>The Solution</span>
             </div>
             <h2 className="text-4xl font-extrabold text-slate-900 mb-4">The Complete SDLC Platform</h2>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto">
               Automated orchestration from requirements to production, powered by three core engines.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
              {/* Engine 1 */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 group-hover:opacity-75 transition-opacity"></div>
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-purple-600 relative z-10">
                    <Cpu className="h-7 w-7" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Multi-Agent Execution</h3>
                 <p className="text-slate-600 relative z-10">Syncs specialized AI agents across all repositories simultaneously to execute complex feature requests in parallel.</p>
              </div>

              {/* Engine 2 */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 group-hover:opacity-75 transition-opacity"></div>
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-blue-600 relative z-10">
                    <Brain className="h-7 w-7" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Planning Agent</h3>
                 <p className="text-slate-600 relative z-10">From idea to implementation—automatically generates technical specs, user stories, acceptance criteria, and test coverage.</p>
              </div>

              {/* Engine 3 */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-50 -mr-16 -mt-16 group-hover:opacity-75 transition-opacity"></div>
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-green-600 relative z-10">
                    <Workflow className="h-7 w-7" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Orchestrated Intelligence</h3>
                 <p className="text-slate-600 relative z-10">Specialized AI agents work in parallel, maintaining context and enforcing standards across your entire ecosystem.</p>
              </div>
           </div>

           {/* Diagram Component */}
           <div className="mb-20">
              <div className="text-center mb-10">
                 <h3 className="text-2xl font-bold text-slate-900">How It Works</h3>
              </div>
              <AutoDevDiagram />
           </div>

        </div>
      </section>

      {/* Integration Ecosystem Section */}
      <section className="py-24 bg-slate-950 relative overflow-hidden border-y border-slate-800">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                 <div className="inline-flex items-center space-x-2 bg-purple-900/30 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-6">
                    <Share2 className="h-3 w-3" />
                    <span>Seamless Ecosystem</span>
                 </div>
                 <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                    Works Where <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">You Work.</span>
                 </h2>
                 <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                    AutoDev plugs directly into your existing toolchain. Whether you use Jira, GitHub, GitLab, or AWS, our agents orchestrate the workflow without requiring a platform migration.
                 </p>
                 <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                       <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                       <span className="text-slate-300">Bi-directional sync with Issue Trackers</span>
                    </li>
                    <li className="flex items-start">
                       <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                       <span className="text-slate-300">Native integration with CI/CD pipelines</span>
                    </li>
                    <li className="flex items-start">
                       <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1" />
                       <span className="text-slate-300">Real-time notifications in Slack/Teams</span>
                    </li>
                 </ul>
              </div>
              
              <div className="lg:w-1/2 w-full">
                 <IntegrationDiagram />
              </div>
           </div>
        </div>
      </section>

      {/* Business Value Section (New) */}
      <section className="py-24 bg-white relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 order-2 lg:order-1">
                 <BusinessValueDiagram />
              </div>
              <div className="lg:w-1/2 order-1 lg:order-2">
                 <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-6">
                    <TrendingUp className="h-3 w-3" />
                    <span>ROI Focused</span>
                 </div>
                 <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                    Engineering Efficiency = <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Business Growth.</span>
                 </h2>
                 <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Don't just write code faster. Deliver value sooner. AutoDev directly impacts your bottom line by reducing operational waste and accelerating feature delivery.
                 </p>
                 
                 <div className="space-y-6">
                    <div className="flex">
                       <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 mr-4">
                          <Rocket className="h-6 w-6" />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-slate-900">First-Mover Advantage</h4>
                          <p className="text-slate-600 text-sm">Ship features in days, not weeks. Capture market share before competitors leave the planning phase.</p>
                       </div>
                    </div>
                    <div className="flex">
                       <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 mr-4">
                          <Shield className="h-6 w-6" />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-slate-900">Reduce Operational Risk</h4>
                          <p className="text-slate-600 text-sm">Automated quality gates mean fewer late-night fire drills and costly rollback incidents.</p>
                       </div>
                    </div>
                    <div className="flex">
                       <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 mr-4">
                          <Users className="h-6 w-6" />
                       </div>
                       <div>
                          <h4 className="text-lg font-bold text-slate-900">Maximize Senior Talent</h4>
                          <p className="text-slate-600 text-sm">Free your best engineers from boilerplate reviews to focus on strategic architecture.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
         </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">AutoDev AI vs. Developer Assistants</h2>
             <p className="text-slate-400 max-w-2xl mx-auto">We don't just help developers code. We automate your entire engineering pipeline.</p>
          </div>
          
          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-800/50">
            <table className="w-full text-left border-collapse">
               <thead>
                 <tr>
                   <th className="p-6 border-b border-slate-700 text-slate-400 font-medium text-sm uppercase tracking-wider w-1/3">Capabilities</th>
                   <th className="p-6 border-b border-slate-700 text-slate-300 font-bold text-lg bg-slate-800/50 w-1/3">GitHub Copilot & Cursor</th>
                   <th className="p-6 border-b border-slate-700 text-purple-400 font-bold text-lg bg-purple-900/20 w-1/3">AutoDev AI</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-700 text-slate-300">
                 <tr>
                    <td className="p-6 font-semibold">Primary Function</td>
                    <td className="p-6 text-slate-400">Code completion assistant</td>
                    <td className="p-6 text-white font-medium bg-purple-900/10">Engineering Autopilot</td>
                 </tr>
                 <tr>
                    <td className="p-6 font-semibold">Scope</td>
                    <td className="p-6 text-slate-400">Single-developer focused</td>
                    <td className="p-6 text-white font-medium bg-purple-900/10">Full-team orchestration</td>
                 </tr>
                 <tr>
                    <td className="p-6 font-semibold">Interaction</td>
                    <td className="p-6 text-slate-400">Line-by-line suggestions</td>
                    <td className="p-6 text-white font-medium bg-purple-900/10">End-to-end SDLC automation</td>
                 </tr>
                 <tr>
                    <td className="p-6 font-semibold">Planning</td>
                    <td className="p-6 text-slate-400">None</td>
                    <td className="p-6 text-white font-medium bg-purple-900/10">Automated technical specs & planning</td>
                 </tr>
                 <tr>
                    <td className="p-6 font-semibold">Context</td>
                    <td className="p-6 text-slate-400">Single File / Limited Context</td>
                    <td className="p-6 text-white font-medium bg-purple-900/10">Multi-repo coordination & QC</td>
                 </tr>
               </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Key Features List */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Complete SDLC Orchestration</h2>
                  <div className="space-y-6">
                     <div className="flex items-start">
                        <div className="bg-brand-100 p-2 rounded-lg text-brand-600 mr-4 mt-1"><FileText className="h-5 w-5" /></div>
                        <div>
                           <h4 className="font-bold text-slate-900 mb-1">Automated Planning & Spec</h4>
                           <p className="text-slate-600 text-sm">Convert rough ideas into comprehensive technical documentation automatically.</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="bg-brand-100 p-2 rounded-lg text-brand-600 mr-4 mt-1"><ShieldCheck className="h-5 w-5" /></div>
                        <div>
                           <h4 className="font-bold text-slate-900 mb-1">Quality Assurance</h4>
                           <p className="text-slate-600 text-sm">Enforce rigid coding standards and security policies before code is even written.</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="bg-brand-100 p-2 rounded-lg text-brand-600 mr-4 mt-1"><GitBranch className="h-5 w-5" /></div>
                        <div>
                           <h4 className="font-bold text-slate-900 mb-1">Dependency Analysis</h4>
                           <p className="text-slate-600 text-sm">Automatically resolve conflicts and manage dependencies across complex microservices.</p>
                        </div>
                     </div>
                  </div>
               </div>
               
               <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
                  <div className="mb-8">
                     <h3 className="text-2xl font-bold text-slate-900 mb-4">Multi-Repository Mastery</h3>
                     <p className="text-slate-600 mb-6">One platform. Infinite repositories. Perfect coordination.</p>
                     <ul className="space-y-3">
                        <li className="flex items-center text-slate-700"><CheckCircle className="h-5 w-5 text-green-500 mr-3" /> Cross-repo dependency analysis</li>
                        <li className="flex items-center text-slate-700"><CheckCircle className="h-5 w-5 text-green-500 mr-3" /> Synchronized updates everywhere</li>
                        <li className="flex items-center text-slate-700"><CheckCircle className="h-5 w-5 text-green-500 mr-3" /> Unified context and standards</li>
                     </ul>
                  </div>
                  <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 shadow-lg">
                     <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
                        <span>Orchestrator Status</span>
                        <span className="text-green-400">● Active</span>
                     </div>
                     <div className="space-y-1">
                        <div className="flex justify-between"><span>Repo_Core_API</span> <span className="text-blue-400">Updating...</span></div>
                        <div className="flex justify-between"><span>Repo_Web_Client</span> <span className="text-blue-400">Updating...</span></div>
                        <div className="flex justify-between"><span>Repo_Worker_Svc</span> <span className="text-blue-400">Updating...</span></div>
                        <div className="mt-2 text-green-400"> Sync complete. 0 Conflicts.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Enterprise Security Section (New) */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900">Fortified for the Enterprise</h2>
                <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                   Security isn't an afterthought. AutoDev is built to run in the most demanding, regulated environments.
                </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-purple-200 transition-colors">
                   <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                      <LockKeyhole className="h-6 w-6 text-purple-600" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 mb-3">On-Premise & Air-Gapped</h3>
                   <p className="text-slate-600 text-sm leading-relaxed">
                      Deploy AutoDev entirely within your own infrastructure. We support air-gapped environments with zero external connectivity requirements.
                   </p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-purple-200 transition-colors">
                   <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                      <Box className="h-6 w-6 text-purple-600" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 mb-3">Private VPC Deployment</h3>
                   <p className="text-slate-600 text-sm leading-relaxed">
                      Run AutoDev in your private VPC (AWS, Azure, GCP). Your code and intellectual property never leave your controlled network perimeter.
                   </p>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-purple-200 transition-colors">
                   <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                      <FileText className="h-6 w-6 text-purple-600" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 mb-3">Full Audit Trails</h3>
                   <p className="text-slate-600 text-sm leading-relaxed">
                      Every action taken by an AI agent is logged, versioned, and attributed. Maintain full compliance with SOC2, HIPAA, and GDPR standards.
                   </p>
                </div>
             </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-4xl font-extrabold text-white mb-6">Transform Your Engineering Pipeline</h2>
           <p className="text-xl text-brand-100 mb-10 max-w-2xl mx-auto">
             From weeks to hours. AutoDev AI automates planning, execution, and quality—across every repository, every time.
           </p>
           <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Button variant="white" className="text-lg px-8 py-4 font-bold">Schedule Demo</Button>
             <Button variant="outline" className="text-lg px-8 py-4 !text-white !border-white hover:!bg-white/10">Start Free Trial</Button>
           </div>
           <div className="mt-8 text-brand-200 text-sm font-medium">
              Join leading engineering teams at autodev.ai
           </div>
        </div>
      </section>
    </div>
  );
};

export default AutoDev;