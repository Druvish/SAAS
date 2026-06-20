import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Laptop, 
  Cpu, 
  Workflow, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  ShieldCheck 
} from 'lucide-react';

export default function BentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4 md:px-8">
      
      {/* Card 1: Web Development (Col-Span 2) */}
      <div className="glass rounded-3xl p-8 relative overflow-hidden group hover:border-purple-glow/30 transition-all duration-300 md:col-span-2 flex flex-col justify-between min-h-[300px]">
        {/* Glow overlay */}
        <div className="absolute -right-20 -top-20 w-60 h-60 bg-purple-glow/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div>
          <div className="w-12 h-12 rounded-2xl bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center mb-6 text-purple-glow">
            <Laptop className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-purple-glow tracking-wider uppercase bg-purple-glow/10 px-3 py-1 rounded-full">
            Development
          </span>
          <h3 className="text-2xl font-extrabold font-sans text-white mt-4 mb-3">
            High-Conversion Web Platforms
          </h3>
          <p className="text-gray-400 text-sm max-w-xl leading-relaxed">
            We engineer lightning-fast, highly responsive websites designed for B2B conversion. Using React, Vite, and cutting-edge design systems to build platforms that turn visitors into paying customers.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow" /> SEO Optimized</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow" /> Mobile First</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow" /> Speed Optimized</span>
          </div>
          <Link 
            to="/services" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-glow hover:underline"
          >
            Explore Dev Services
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Card 2: Business Autopilot (Col-Span 1) */}
      <div className="glass rounded-3xl p-8 relative overflow-hidden group hover:border-cyan-glow/30 transition-all duration-300 flex flex-col justify-between min-h-[300px]">
        {/* Glow overlay */}
        <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-cyan-glow/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center mb-6 text-cyan-glow">
            <Workflow className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-cyan-glow tracking-wider uppercase bg-cyan-glow/10 px-3 py-1 rounded-full">
            Workflows
          </span>
          <h3 className="text-2xl font-extrabold font-sans text-white mt-4 mb-3">
            Business Autopilot
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Connect apps, sync CRMs, track payment gateways, and route leads automatically. We handle your heavy lifting.
          </p>
        </div>

        <div className="mt-8">
          <Link 
            to="/services" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-glow hover:underline"
          >
            Automations
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Card 3: Intelligent Engagement (Col-Span 1) */}
      <div className="glass rounded-3xl p-8 relative overflow-hidden group hover:border-cyan-glow/30 transition-all duration-300 flex flex-col justify-between min-h-[300px]">
        {/* Glow overlay */}
        <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-cyan-glow/15 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center mb-6 text-cyan-glow">
            <MessageSquare className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-cyan-glow tracking-wider uppercase bg-cyan-glow/10 px-3 py-1 rounded-full">
            AI Assistants
          </span>
          <h3 className="text-2xl font-extrabold font-sans text-white mt-4 mb-3">
            Intelligent Engagement
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            WhatsApp bots and custom AI assistants that engage clients, capture leads, and support users 24/7.
          </p>
        </div>

        <div className="mt-8">
          <Link 
            to="/services" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-glow hover:underline"
          >
            AI Integrations
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Card 4: Team size (Col-Span 2) */}
      <div className="glass rounded-3xl p-8 relative overflow-hidden group hover:border-purple-glow/30 transition-all duration-300 md:col-span-2 flex flex-col justify-between min-h-[300px]">
        {/* Glow overlay */}
        <div className="absolute -left-20 -top-20 w-60 h-60 bg-purple-glow/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div>
          <div className="w-12 h-12 rounded-2xl bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center mb-6 text-purple-glow">
            <Cpu className="w-6 h-6" />
          </div>
          <span className="text-xs font-semibold text-purple-glow tracking-wider uppercase bg-purple-glow/10 px-3 py-1 rounded-full">
            Our Edge
          </span>
          <h3 className="text-2xl font-extrabold font-sans text-white mt-4 mb-3">
            Startup Agility. Enterprise-Grade Build.
          </h3>
          <p className="text-gray-400 text-sm max-w-xl leading-relaxed">
            Fluxian AI is run by a tight-knit core group of 5 specialized developers. We don't hire account managers or layers of middle management. You work directly with the developers building your systems, enabling maximum iteration speed, clean codebases, and custom integrations.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-glow" /> Direct Developer Communication</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-glow" /> Iterative Feedback Loops</span>
          </div>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-glow hover:underline"
          >
            Meet the Team
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
