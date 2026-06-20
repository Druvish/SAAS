import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Laptop, 
  Workflow, 
  MessageSquare, 
  Cpu, 
  Check, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Activity, 
  ChevronRight, 
  Terminal, 
  TrendingUp, 
  PhoneCall, 
  Database,
  Search,
  Maximize2,
  FileCode2,
  GitMerge,
  Send,
  Lock,
  Gauge
} from 'lucide-react';
import Reveal from '../components/Reveal';

export default function Services() {
  const [activeTab, setActiveTab] = useState('web-dev');

  const categories = [
    {
      id: 'web-dev',
      letter: 'A',
      title: 'High-Conversion Web & App Development',
      description: 'Lightning-fast, modern frontends built to capture leads and scale.',
      icon: <Laptop className="w-5 h-5" />,
      colorClass: 'text-cyan-glow',
      bgGlow: 'bg-cyan-glow/5',
      borderGlow: 'border-cyan-glow/30',
      subFeatures: [
        { name: 'React/Next.js Architectures', desc: 'Blazing-fast client frameworks optimizing core web vitals, speed performance, and search ranking.' },
        { name: 'Dynamic Landing Pages', desc: 'Conversion-driven landing grids designed to direct traffic to your highest-value call-to-actions.' },
        { name: 'Headless CMS Integration', desc: 'Decoupled content hubs (Sanity, Strapi) allowing editors to publish updates without code builds.' },
        { name: 'Tailored UI/UX Design', desc: 'High-fidelity layouts utilizing clean, bespoke typography, hover states, and geometric frames.' }
      ],
      mockup: (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
            </div>
            <span className="text-[10px] text-gray-500 font-mono">Chrome / Web Audits</span>
            <Maximize2 className="w-3 h-3 text-gray-600" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col justify-between">
              <span className="text-[9px] text-gray-500 uppercase tracking-widest font-sans">Core Web Vitals</span>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-10 h-10 rounded-full border-2 border-cyan-glow flex items-center justify-center text-xs font-bold text-cyan-glow shadow-[0_0_10px_rgba(0,245,212,0.2)]">
                  99
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-white">Performance</h5>
                  <span className="text-[8px] text-emerald-400">Excellent</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col justify-between">
              <span className="text-[9px] text-gray-500 uppercase tracking-widest font-sans">Lead Conversion</span>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-10 h-10 rounded-full border-2 border-purple-glow flex items-center justify-center text-xs font-bold text-purple-glow shadow-[0_0_10px_rgba(157,78,221,0.2)]">
                  +42%
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-white">Opt-In Rate</h5>
                  <span className="text-[8px] text-emerald-400">Increase</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-black/60 rounded-xl border border-white/5 font-mono text-[9px] text-purple-300 leading-normal">
            <div className="text-gray-500">// Static optimization configuration</div>
            <div><span className="text-cyan-400">export default</span> defineConfig(&#123;</div>
            <div className="pl-4">build: &#123;</div>
            <div className="pl-8">minify: <span className="text-yellow-400">'terser'</span>,</div>
            <div className="pl-8">cssCodeSplit: <span className="text-cyan-400">true</span></div>
            <div className="pl-4">&#125;</div>
            <div>&#125;);</div>
          </div>
        </div>
      )
    },
    {
      id: 'automations',
      letter: 'B',
      title: 'Intelligent Workflow Automation',
      description: 'Replacing manual data entry and repetitive tasks with seamless, invisible backend loops.',
      icon: <Workflow className="w-5 h-5" />,
      colorClass: 'text-purple-glow',
      bgGlow: 'bg-purple-glow/5',
      borderGlow: 'border-purple-glow/30',
      subFeatures: [
        { name: 'Complex n8n Architectures', desc: 'Deploying multi-step loops linking webhook hooks, conditional routers, and databases.' },
        { name: 'Multi-App API Integrations', desc: 'Syncing details instantly across Slack, Gmail, HubSpot CRM, and internal databases.' },
        { name: 'Automated Payment Tracking', desc: 'Plugging Stripe webhooks into ledger sheets and billing routers for real-time tracking.' },
        { name: 'Dynamic Lead Routing', desc: 'Assigning inbound leads to appropriate account execs based on company size or budget.' }
      ],
      mockup: (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-[10px] text-purple-glow font-bold flex items-center gap-1"><GitMerge className="w-3.5 h-3.5" /> n8n Workflow Active</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold font-mono">LIVE</span>
          </div>

          <div className="relative pl-6 space-y-3 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
            <div className="relative flex items-center gap-3">
              <div className="absolute -left-5 w-2 h-2 rounded-full bg-cyan-glow border-4 border-black" />
              <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg text-[9px] text-gray-300 w-full flex items-center justify-between">
                <span>Webhook Trigger (Contact Form)</span>
                <span className="text-[8px] text-gray-500">200 OK</span>
              </div>
            </div>
            
            <div className="relative flex items-center gap-3">
              <div className="absolute -left-5 w-2 h-2 rounded-full bg-cyan-glow border-4 border-black" />
              <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg text-[9px] text-gray-300 w-full flex items-center justify-between">
                <span>HubSpot Sync (Create/Update Contact)</span>
                <span className="text-[8px] text-gray-500">Synced</span>
              </div>
            </div>

            <div className="relative flex items-center gap-3">
              <div className="absolute -left-5 w-2 h-2 rounded-full bg-purple-glow border-4 border-black" />
              <div className="p-2 bg-white/[0.01] border border-white/5 rounded-lg text-[9px] text-gray-300 w-full flex items-center justify-between">
                <span>Stripe Router (Generate Customer ID)</span>
                <span className="text-[8px] text-gray-500">Completed</span>
              </div>
            </div>
          </div>

          <div className="p-2 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between text-[9px] text-gray-400">
            <span>Average processing latency:</span>
            <span className="font-bold text-white">45ms</span>
          </div>
        </div>
      )
    },
    {
      id: 'chatbots',
      letter: 'C',
      title: 'Conversational AI & Chatbots',
      description: '24/7 autonomous agents that talk to your customers like a human.',
      icon: <MessageSquare className="w-5 h-5" />,
      colorClass: 'text-cyan-glow',
      bgGlow: 'bg-cyan-glow/5',
      borderGlow: 'border-cyan-glow/30',
      subFeatures: [
        { name: 'WhatsApp Business API Bots', desc: 'Building official automated channels to communicate with clients in their favorite messaging app.' },
        { name: 'Custom Support Agents', desc: 'Deploying LLM-driven agents trained on your technical documentation and knowledge base.' },
        { name: 'Automated Meeting Booking', desc: 'Integrating chatbot flows with Calendly or Cal.com to schedule discovery calls instantly.' },
        { name: 'Real-Time Lead Qualification', desc: 'Asking high-value questions to sort out low-budget requests before pinging sales.' }
      ],
      mockup: (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-glow to-cyan-glow flex items-center justify-center text-[10px] text-black font-extrabold font-sans">
              AI
            </div>
            <div>
              <h5 className="text-[10px] font-bold text-white">Fluxian WhatsApp Agent</h5>
              <span className="text-[8px] text-gray-500">Connected to GPT-4o</span>
            </div>
          </div>

          <div className="space-y-2 text-[10px]">
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none p-2.5 text-gray-300 max-w-[85%]">
                Hi! I can schedule your systems audit. What is your company size and current stack?
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-purple-glow/20 border border-purple-glow/30 rounded-xl rounded-tr-none p-2.5 text-white max-w-[85%]">
                25 employees, we use Salesforce and Slack.
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/5 rounded-xl rounded-tl-none p-2.5 text-gray-300 max-w-[85%] animate-pulse">
                Excellent. Let's sync. I can book a developer call for Monday at 10 AM EST?
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[9px] text-gray-500">
            <span>Conversational state:</span>
            <span className="font-bold text-emerald-400">Qualifying</span>
          </div>
        </div>
      )
    },
    {
      id: 'ml-solutions',
      letter: 'D',
      title: 'Custom Data & Machine Learning Solutions',
      description: 'Turning your raw data into actionable insights and predictive actions.',
      icon: <Cpu className="w-5 h-5" />,
      colorClass: 'text-purple-glow',
      bgGlow: 'bg-purple-glow/5',
      borderGlow: 'border-purple-glow/30',
      subFeatures: [
        { name: 'Custom Sentiment Analysis Tools', desc: 'Scanning incoming support tickets and reviews to tag client moods and route priority files.' },
        { name: 'Dynamic Market Data Scraping', desc: 'Writing automated scripts to extract pricing details or sales leads from public pages.' },
        { name: 'Content Generation Pipelines', desc: 'Connecting OpenAI API templates to automatically outline, draft, and optimize newsletters.' },
        { name: 'Internal Business Dashboards', desc: 'Structuring responsive panels showing database statistics, KPI charts, and bot analytics.' }
      ],
      mockup: (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1"><Database className="w-3.5 h-3.5 text-purple-glow" /> ML Dashboard Data</span>
            <span className="text-[8px] text-gray-600">Updated 1m ago</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-lg bg-white/[0.01] border border-white/5 text-center">
              <span className="text-[8px] text-gray-500 block uppercase">Scraped</span>
              <span className="text-xs font-bold text-white block mt-0.5">14,284</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white/[0.01] border border-white/5 text-center">
              <span className="text-[8px] text-gray-500 block uppercase">Sentiment</span>
              <span className="text-xs font-bold text-cyan-glow block mt-0.5">94% +</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white/[0.01] border border-white/5 text-center">
              <span className="text-[8px] text-gray-500 block uppercase">API Cost</span>
              <span className="text-xs font-bold text-purple-glow block mt-0.5">$1.45</span>
            </div>
          </div>

          {/* Bar Chart Mimic */}
          <div className="p-3 rounded-xl bg-white/[0.01] border border-white/5 space-y-2">
            <div className="flex justify-between text-[8px] text-gray-500">
              <span>Token Throughput</span>
              <span>120k / hr</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden flex gap-1">
              <div className="h-full bg-cyan-glow rounded-full w-[65%]" />
              <div className="h-full bg-purple-glow rounded-full w-[25%]" />
            </div>
          </div>
        </div>
      )
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Discovery & Process Audit',
      desc: 'We trace your manual tasks and database maps to identify workflow bottlenecks.'
    },
    {
      num: '02',
      title: 'Architecture & Prototyping',
      desc: 'We draft the system integration maps, schema blueprints, and Figma components.'
    },
    {
      num: '03',
      title: 'Development & API Wiring',
      desc: 'Our squad of 5 codes your frontend in React and binds backend automation microservices.'
    },
    {
      num: '04',
      title: 'Deployment & Handoff',
      desc: 'We execute testing protocols, host administrative handoff, and monitor runtime.'
    }
  ];

  const techBadges = [
    'React', 'Tailwind', 'n8n', 'OpenAI', 'Python', 'Node.js', 'WhatsApp API',
    'React', 'Tailwind', 'n8n', 'OpenAI', 'Python', 'Node.js', 'WhatsApp API'
  ];

  return (
    <div className="relative w-full pt-32 pb-24 bg-[#050505] overflow-x-hidden font-sans">
      
      {/* 1. Dynamic Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pb-12">
        {/* Gradient Mesh / Ambient Lights */}
        <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-purple-glow/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-cyan-glow/5 rounded-full blur-[130px] pointer-events-none" />
        
        {/* Subtle grid line background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.06] text-xs font-semibold text-gray-300 mb-8 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-purple-glow" />
              High-Fidelity Engineering
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
              Intelligent Solutions for <br />
              <span className="text-gradient-purple-cyan">Modern Scaling.</span>
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-gray-400 text-base md:text-lg lg:text-xl max-w-3xl mx-auto font-sans leading-relaxed mb-10">
              From high-performance web platforms to autonomous backend workflows, our team of 5 engineers builds the digital infrastructure your business needs to operate flawlessly.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#architecture" 
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold text-sm tracking-wide hover:bg-white/10 hover:border-white/20 transition-all text-center"
              >
                Explore Services
              </a>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-sm tracking-wider uppercase glow-btn-cyan text-center"
              >
                Book a Technical Audit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Solutions Architecture Section */}
      <section id="architecture" className="relative py-24 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center md:text-left mb-16">
            <Reveal>
              <span className="text-xs font-bold text-cyan-glow tracking-widest uppercase mb-4 block">
                System Catalog
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                Solutions Architecture
              </h2>
            </Reveal>
          </div>

          {/* Desktop Sticky Tab System (Hidden on Mobile) */}
          <div className="hidden md:grid grid-cols-3 gap-12 items-start relative min-h-[500px]">
            
            {/* Left Sticky Navigation */}
            <div className="col-span-1 space-y-4 sticky top-28">
              {categories.map((cat) => {
                const isSelected = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 group flex items-start gap-4 ${
                      isSelected 
                        ? `${cat.borderGlow} ${cat.bgGlow} shadow-[0_4px_20px_-2px_rgba(0,245,212,0.05)]`
                        : 'border-white/5 bg-transparent hover:border-white/10 hover:bg-white/[0.01]'
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition-all duration-300 ${
                      isSelected 
                        ? 'bg-gradient-to-tr from-purple-glow to-cyan-glow text-black' 
                        : 'bg-white/5 text-gray-400 group-hover:text-white'
                    }`}>
                      {cat.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-bold uppercase tracking-wider ${isSelected ? cat.colorClass : 'text-gray-500'}`}>
                          Category {cat.letter}
                        </span>
                      </div>
                      <h4 className={`text-sm font-extrabold mt-1 transition-colors ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                        {cat.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Deep-Dive Panel */}
            <div className="col-span-2 space-y-8">
              {categories.map((cat) => {
                if (activeTab !== cat.id) return null;
                return (
                  <div key={cat.id} className="space-y-8 animate-fadeIn">
                    
                    {/* Header */}
                    <div>
                      <h3 className="text-2xl font-extrabold text-white mb-3">
                        {cat.title}
                      </h3>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    {/* Content Columns: Feature grid (Left), Mockup panel (Right) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                      
                      {/* Left: Detailed Sub-features */}
                      <div className="space-y-6">
                        {cat.subFeatures.map((feat) => (
                          <div key={feat.name} className="flex gap-3">
                            <div className="w-5 h-5 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center text-cyan-glow shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <h5 className="text-xs font-bold text-white">{feat.name}</h5>
                              <p className="text-[11px] text-gray-500 mt-1 leading-normal">{feat.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Right: Mockup Graphic Box */}
                      <div className="glass rounded-2xl p-6 border-white/10 relative overflow-hidden bg-black/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
                        {cat.mockup}
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>

          </div>

          {/* Mobile Accordion System (Hidden on Desktop) */}
          <div className="md:hidden space-y-4">
            {categories.map((cat) => {
              const isSelected = activeTab === cat.id;
              return (
                <div 
                  key={cat.id} 
                  className={`glass rounded-2xl overflow-hidden transition-all duration-300 border ${
                    isSelected ? cat.borderGlow : 'border-white/5'
                  }`}
                >
                  <button
                    onClick={() => setActiveTab(isSelected ? '' : cat.id)}
                    className="w-full p-5 text-left flex items-center justify-between bg-black/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${isSelected ? 'bg-cyan-glow text-black' : 'bg-white/5 text-gray-400'}`}>
                        {cat.icon}
                      </div>
                      <div>
                        <span className={`text-[8px] font-bold uppercase tracking-wider block ${isSelected ? cat.colorClass : 'text-gray-500'}`}>
                          Category {cat.letter}
                        </span>
                        <h4 className="text-xs font-extrabold text-white mt-0.5">
                          {cat.title}
                        </h4>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${isSelected ? 'rotate-90 text-cyan-glow' : ''}`} />
                  </button>

                  {isSelected && (
                    <div className="p-5 border-t border-white/5 bg-black/70 space-y-6">
                      <p className="text-gray-400 text-xs leading-relaxed">
                        {cat.description}
                      </p>

                      {/* Visual Mockup Box */}
                      <div className="glass rounded-xl p-5 border-white/10 bg-black/80">
                        {cat.mockup}
                      </div>

                      {/* Sub-features list */}
                      <div className="space-y-4">
                        {cat.subFeatures.map((feat) => (
                          <div key={feat.name} className="flex gap-2.5">
                            <div className="w-4 h-4 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center text-cyan-glow shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </div>
                            <div>
                              <h5 className="text-[11px] font-bold text-white">{feat.name}</h5>
                              <p className="text-[10px] text-gray-500 mt-0.5 leading-normal">{feat.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. The Fluxian Advantage (Why Us Bento Grid) */}
      <section className="relative py-24 bg-gradient-to-b from-[#050505] to-[#09090e]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <Reveal>
              <span className="text-xs font-bold text-purple-glow tracking-widest uppercase mb-4 block">
                Why Us
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                The Fluxian Advantage
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Column 1: Tool Agnostic */}
            <Reveal>
              <div className="glass rounded-3xl p-8 h-full relative overflow-hidden group hover:border-purple-glow/20 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-glow/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center mb-6 text-purple-glow">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">Tool Agnostic</h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    We never force a specific library. Our team selects the optimal framework (React, Next.js, Node, Python, n8n, OpenAI, Vector DBs) based on your budget, traffic levels, and scaling timeline.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Column 2: Security First */}
            <Reveal delay={150}>
              <div className="glass rounded-3xl p-8 h-full relative overflow-hidden group hover:border-cyan-glow/20 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-glow/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center mb-6 text-cyan-glow">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">Security First</h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    Enterprise-grade API credentials management. We configure SSL policies, data encryption layers, secure database triggers, and strict system routing to guarantee your B2B logs remain private.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Column 3: Continuous Optimization */}
            <Reveal delay={300}>
              <div className="glass rounded-3xl p-8 h-full relative overflow-hidden group hover:border-purple-glow/20 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
                <div className="absolute top-0 left-0 w-32 h-32 bg-purple-glow/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center mb-6 text-purple-glow">
                    <Gauge className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">Continuous Optimization</h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    We don't just ship code and vanish. We deploy active runtime alerting (Slack webhook notifications), run latency testing, monitor page index scores, and continually optimize database queries.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* 4. Engagement Process Stepper Section */}
      <section className="relative py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-20">
            <Reveal>
              <span className="text-xs font-bold text-cyan-glow tracking-widest uppercase mb-4 block">
                Workflow Track
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                The Engagement Process
              </h2>
            </Reveal>
          </div>

          {/* Desktop Stepper Track (Horizontal) */}
          <div className="hidden lg:grid grid-cols-4 gap-8 relative">
            {/* Background line */}
            <div className="absolute top-[28px] left-[50px] right-[50px] h-[1px] bg-gradient-to-r from-purple-glow/40 via-cyan-glow/40 to-purple-glow/40 border-dashed border-t border-white/10 -z-10" />

            {steps.map((step, idx) => (
              <Reveal key={idx} delay={idx * 150} className="relative text-center">
                {/* Numeric node circle */}
                <div className="w-14 h-14 rounded-full bg-black border-2 border-cyan-glow/50 flex items-center justify-center text-xs font-extrabold text-cyan-glow shadow-[0_0_15px_rgba(0,245,212,0.15)] mx-auto mb-6">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-white font-sans mb-2">{step.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
              </Reveal>
            ))}
          </div>

          {/* Mobile Stepper (Vertical Stack) */}
          <div className="lg:hidden relative pl-8 space-y-12 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
            {steps.map((step, idx) => (
              <Reveal key={idx} delay={idx * 100} className="relative">
                {/* Numeric node */}
                <div className="absolute -left-8 -translate-x-1/2 w-8 h-8 rounded-full bg-black border-2 border-cyan-glow flex items-center justify-center text-[10px] font-extrabold text-cyan-glow shadow-[0_0_8px_rgba(0,245,212,0.3)]" />
                <h4 className="text-sm font-extrabold text-white mb-2">{step.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Tech Stack Marquee Ticker */}
      <section className="relative py-12 bg-black/20 overflow-hidden border-y border-white/5">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
        
        <div className="flex w-max animate-marquee whitespace-nowrap gap-8">
          {techBadges.map((tech, index) => (
            <div 
              key={`${tech}-${index}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.01] border border-white/[0.04] text-xs font-semibold text-gray-400 hover:text-white hover:border-white/10 transition-colors cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Final Call to Action Block */}
      <section className="relative py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <Reveal>
            <div className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden border-purple-glow/20 text-center shadow-[0_12px_45px_rgba(0,0,0,0.7)] bg-gradient-to-b from-[#0c0c12]/80 to-black">
              {/* Overlay lights */}
              <div className="absolute -left-20 -top-20 w-72 h-72 bg-purple-glow/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-cyan-glow/5 rounded-full blur-[80px] pointer-events-none" />

              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 relative z-10">
                Stop bottlenecking your own growth.
              </h2>
              
              <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-10 relative z-10 leading-relaxed">
                Let our engineering team build an automated ecosystem for your business. Integrate APIs, build React apps, and let automation handles the routine work.
              </p>

              <div className="relative z-10">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-xs tracking-wider uppercase glow-btn-cyan hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                >
                  Schedule Free Workflow Audit <PhoneCall className="w-4 h-4 text-black" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
