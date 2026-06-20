import React from 'react';
import { 
  Cpu, 
  MessageSquare, 
  Layers, 
  Shuffle, 
  Database, 
  Code, 
  CreditCard, 
  Flame, 
  Workflow, 
  Sparkles,
  Bot
} from 'lucide-react';

export default function Marquee() {
  const techs = [
    { name: 'React.js', icon: <Code className="w-4 h-4 text-cyan-400" /> },
    { name: 'Node.js', icon: <Flame className="w-4 h-4 text-green-400" /> },
    { name: 'WhatsApp API', icon: <MessageSquare className="w-4 h-4 text-emerald-400" /> },
    { name: 'n8n Automation', icon: <Shuffle className="w-4 h-4 text-orange-400" /> },
    { name: 'HubSpot CRM', icon: <Layers className="w-4 h-4 text-amber-500" /> },
    { name: 'OpenAI GPT-4o', icon: <Cpu className="w-4 h-4 text-purple-400" /> },
    { name: 'Stripe Payments', icon: <CreditCard className="w-4 h-4 text-indigo-400" /> },
    { name: 'PostgreSQL', icon: <Database className="w-4 h-4 text-blue-400" /> },
    { name: 'Vector Databases', icon: <Bot className="w-4 h-4 text-cyan-300" /> },
    { name: 'Make.com', icon: <Workflow className="w-4 h-4 text-pink-400" /> },
    { name: 'Salesforce Sync', icon: <Sparkles className="w-4 h-4 text-sky-400" /> },
  ];

  // Double the array for seamless scrolling loop
  const marqueeItems = [...techs, ...techs, ...techs];

  return (
    <div className="relative w-full overflow-hidden py-10 bg-black/40 border-y border-white/5 backdrop-blur-sm">
      {/* Side gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee whitespace-nowrap gap-6">
        {marqueeItems.map((tech, index) => (
          <div 
            key={`${tech.name}-${index}`}
            className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.02] border border-white/[0.06] hover:border-white/10 hover:bg-white/[0.04] transition-colors duration-300 group cursor-default"
          >
            <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              {tech.icon}
            </div>
            <span className="font-sans text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
