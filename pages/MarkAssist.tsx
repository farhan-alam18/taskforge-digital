import React, { useState } from 'react';
import { Mail, Search, Users, BarChart2, Check, ArrowRight, Filter, Send, Loader2 } from 'lucide-react';
import Button from '../components/Button';

const features = [
  {
    icon: Search,
    title: "AI-Powered Discovery",
    desc: "Simply describe your ideal customer profile, and our AI scans millions of sources to find high-intent prospects matching your criteria."
  },
  {
    icon: Mail,
    title: "Automated Outreach",
    desc: "Generate hyper-personalized email sequences that adapt based on recipient behavior, open rates, and replies."
  },
  {
    icon: Users,
    title: "Dynamic Segmentation",
    desc: "Automatically group leads based on industry, company size, and engagement level to tailor your messaging perfectly."
  },
  {
    icon: BarChart2,
    title: "Conversion Analytics",
    desc: "Track every interaction. Understand what messaging works best and optimize your funnel in real-time."
  }
];

const InteractiveDemo = () => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const startDemo = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(1);
    }, 1500);
  };

  const sendEmail = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const reset = () => setStep(0);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden relative min-h-[400px]">
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">MarkAssist Live Demo</div>
      </div>
      
      <div className="p-8">
        {step === 0 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h4 className="text-lg font-bold text-slate-900 mb-4">Find your ideal customer</h4>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Target Industry</label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 flex items-center">
                   <Filter className="h-4 w-4 mr-2 text-brand-500" /> SaaS, Fintech
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Company Size</label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700">
                   50-200 Employees
                </div>
              </div>
            </div>
            <Button onClick={startDemo} variant="primary" className="w-full flex items-center justify-center">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Find Leads'}
            </Button>
          </div>
        )}

        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex justify-between items-center mb-4">
               <h4 className="text-lg font-bold text-slate-900">3 Leads Found</h4>
               <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">High Match</span>
             </div>
             <div className="space-y-3 mb-6">
               {[
                 { name: "Jane Cooper", role: "VP Sales", co: "TechGlobal" },
                 { name: "Wade Warren", role: "Marketing Director", co: "AdsPro" },
                 { name: "Esther Howard", role: "CEO", co: "StartUp Inc" }
               ].map((l, i) => (
                 <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                   <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs">{l.name[0]}</div>
                     <div>
                       <div className="text-sm font-bold text-slate-900">{l.name}</div>
                       <div className="text-xs text-slate-500">{l.role}, {l.co}</div>
                     </div>
                   </div>
                   <input type="checkbox" defaultChecked className="text-brand-600 rounded" />
                 </div>
               ))}
             </div>
             <Button onClick={sendEmail} variant="primary" className="w-full">
               {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Generate Outreach Sequence'}
             </Button>
          </div>
        )}

        {step === 2 && (
          <div className="text-center py-8 animate-in fade-in zoom-in duration-500">
             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <Send className="h-8 w-8 text-green-600" />
             </div>
             <h4 className="text-xl font-bold text-slate-900 mb-2">Campaign Launched!</h4>
             <p className="text-slate-600 text-sm mb-6">Your personalized emails are scheduled for optimal delivery times.</p>
             <button onClick={reset} className="text-brand-600 text-sm font-medium hover:underline">Start Over</button>
          </div>
        )}
      </div>
    </div>
  );
};

const MarkAssist: React.FC = () => {
  return (
    <div className="bg-slate-50">
      {/* Product Hero */}
      <section className="pt-20 pb-20 lg:pt-32 lg:pb-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 skew-x-12 transform origin-top-right pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h1 className="text-4xl lg:text-6xl font-extrabold text-brand-900 mb-6 leading-tight">
                MarkAssist <br />
                <span className="text-brand-500">AI Prospecting Engine</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                Find, engage, and convert leads with precision and scale. Stop wasting time on manual research and start closing more deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="primary" 
                  className="!rounded-full !px-8 !py-4 shadow-lg shadow-brand-200 !bg-brand-400 hover:!bg-brand-500 text-white"
                  icon={<ArrowRight className="h-5 w-5" />}
                  onClick={() => window.location.href = 'https://markassist.taskforge.digital/'}
                >
                  Start Prospecting Smarter
                </Button>
                <Button variant="outline" className="!rounded-full !px-8 !py-4">View Full Features</Button>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
               <InteractiveDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-900">Built for High-Velocity Sales</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Complete toolkit for the modern SDR and Account Executive.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center mb-6">
                  <f.icon className="h-7 w-7 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 flex flex-col justify-center relative">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
               
               <div className="relative z-10">
                 <div className="flex items-center space-x-3 mb-8">
                   <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                     <span className="text-2xl font-bold text-brand-900">TF</span>
                   </div>
                   <span className="text-2xl font-bold text-white">TechFlow</span>
                 </div>
                 
                 <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                   "MarkAssist didn't just automate our outreach; it reinvented how we connect with enterprise clients."
                 </h3>
                 
                 <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 rounded-full bg-brand-700 border-2 border-brand-500 flex items-center justify-center text-white font-bold">
                     JD
                   </div>
                   <div>
                     <div className="text-white font-bold">James Dalton</div>
                     <div className="text-brand-300 text-sm">VP of Sales, TechFlow</div>
                   </div>
                 </div>
               </div>
            </div>
            
            <div className="lg:w-1/2 bg-slate-50 p-12 flex flex-col justify-center">
               <h4 className="text-brand-900 font-bold text-xl mb-6">The Challenge</h4>
               <p className="text-slate-600 mb-8 leading-relaxed">
                 TechFlow's sales team was spending 15+ hours weekly on manual lead scraping, resulting in generic outreach and a stagnant 12% email open rate. They needed a way to scale without losing personalization.
               </p>
               
               <h4 className="text-brand-900 font-bold text-xl mb-6">The MarkAssist Solution</h4>
               <ul className="space-y-4 mb-8">
                 <li className="flex items-start">
                   <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                   <span className="text-slate-700">Automated ICP scanning across 50+ data sources</span>
                 </li>
                 <li className="flex items-start">
                   <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                   <span className="text-slate-700">AI-generated "Icebreaker" intros based on recent news</span>
                 </li>
                 <li className="flex items-start">
                   <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                   <span className="text-slate-700">Dynamic sending schedule to match prospect timezones</span>
                 </li>
               </ul>

               <div className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
                 <div>
                   <div className="text-3xl font-extrabold text-brand-600">3x</div>
                   <div className="text-xs text-slate-500 font-medium uppercase mt-1">Qualified Meetings</div>
                 </div>
                 <div>
                   <div className="text-3xl font-extrabold text-brand-600">45%</div>
                   <div className="text-xs text-slate-500 font-medium uppercase mt-1">Open Rate</div>
                 </div>
                 <div>
                   <div className="text-3xl font-extrabold text-brand-600">20h</div>
                   <div className="text-xs text-slate-500 font-medium uppercase mt-1">Saved Weekly</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Pricing Table */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-brand-900">Simple, Credit-Based Pricing</h2>
             <p className="mt-4 text-slate-600">Unused credits roll over. No hidden fees.</p>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr>
                   <th className="p-4 bg-slate-50 border-b-2 border-slate-200"></th>
                   <th className="p-6 bg-white border-b-2 border-brand-100 text-center w-1/4">
                     <div className="text-xl font-bold text-brand-900">Starter</div>
                     <div className="text-2xl font-bold text-slate-800 mt-2">$49<span className="text-sm font-normal text-slate-500">/mo</span></div>
                   </th>
                   <th className="p-6 bg-brand-50 border-b-2 border-brand-500 text-center w-1/4 relative">
                     <div className="absolute top-0 right-0 left-0 bg-brand-500 text-white text-[10px] uppercase font-bold py-1">Best Value</div>
                     <div className="text-xl font-bold text-brand-900 mt-2">Growth</div>
                     <div className="text-2xl font-bold text-slate-800 mt-2">$149<span className="text-sm font-normal text-slate-500">/mo</span></div>
                   </th>
                   <th className="p-6 bg-white border-b-2 border-brand-100 text-center w-1/4">
                     <div className="text-xl font-bold text-brand-900">Enterprise</div>
                     <div className="text-2xl font-bold text-slate-800 mt-2">Custom</div>
                   </th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 <tr>
                   <td className="p-4 font-medium text-slate-700">Credits / Month</td>
                   <td className="p-4 text-center text-slate-600">100</td>
                   <td className="p-4 text-center text-brand-700 font-bold bg-brand-50/30">500</td>
                   <td className="p-4 text-center text-slate-600">Unlimited</td>
                 </tr>
                 <tr>
                   <td className="p-4 font-medium text-slate-700">Verified Emails</td>
                   <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                   <td className="p-4 text-center bg-brand-50/30"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                   <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                 </tr>
                 <tr>
                   <td className="p-4 font-medium text-slate-700">AI Personalization</td>
                   <td className="p-4 text-center text-slate-400">Basic</td>
                   <td className="p-4 text-center bg-brand-50/30 font-semibold text-brand-600">Advanced</td>
                   <td className="p-4 text-center font-semibold text-brand-600">Custom Models</td>
                 </tr>
                 <tr>
                   <td className="p-4 font-medium text-slate-700">CRM Integration</td>
                   <td className="p-4 text-center text-slate-400">-</td>
                   <td className="p-4 text-center bg-brand-50/30"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                   <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                 </tr>
                 <tr>
                   <td className="p-4"></td>
                   <td className="p-4"><Button variant="outline" className="w-full text-sm py-2">Select</Button></td>
                   <td className="p-4 bg-brand-50/30"><Button variant="primary" className="w-full text-sm py-2">Select</Button></td>
                   <td className="p-4"><Button variant="outline" className="w-full text-sm py-2">Contact Sales</Button></td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
      </section>
    </div>
  );
};

export default MarkAssist;