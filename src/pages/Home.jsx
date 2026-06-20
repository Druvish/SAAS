import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import ParticleBg from '../components/ParticleBg';
import Marquee from '../components/Marquee';
import BentoGrid from '../components/BentoGrid';
import Typewriter from '../components/Typewriter';
import Reveal from '../components/Reveal';

export default function Home() {
  const [contactSuccess, setContactSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setContactSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="relative w-full bg-black">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-28 pb-20 overflow-hidden">
        {/* Interactive Particle Overlay */}
        <ParticleBg />

        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-glow/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-cyan-glow/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-semibold text-gray-300 mb-8 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-glow animate-pulse-slow" />
              Fluxian AI Agency
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-sans tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
              Scale your business with <br className="hidden md:inline" />
              <Typewriter 
                words={["Modern Web Apps.", "Smart Automations.", "AI Workflows."]} 
                typeSpeed={80}
                deleteSpeed={40}
                delay={2200}
              />
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-gray-400 text-sm md:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              We are a specialized 5-member engineering team building high-performance web platforms and autonomous workflows. We automate your manual heavy lifting so you can focus on growth.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link 
                to="/contact" 
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-xs tracking-wider uppercase hover:opacity-95 transition-all duration-300 shadow-[0_0_20px_rgba(0,245,212,0.15)] hover:shadow-[0_0_25px_rgba(0,245,212,0.3)] glow-btn-cyan"
              >
                Book a Free Audit
              </Link>
              <Link 
                to="/services" 
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs tracking-wider uppercase hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Tech Stack Marquee Section */}
      <section className="relative z-20">
        <Marquee />
      </section>

      {/* 3. Core Services / Bento Grid Section */}
      <section className="relative py-28 bg-black z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 text-xs font-semibold text-cyan-glow mb-4">
              Capabilities
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none mb-6">
              Our Core Pillars
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              From instant-loading React frontends to complex workflow loops and WhatsApp-integrated AI chatbots, we engineer systems that scale.
            </p>
          </Reveal>
        </div>
        
        <BentoGrid />
      </section>

      {/* 4. Bottom Form Section */}
      <section className="relative py-28 border-t border-white/5 bg-black z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Box: Text CTA & Info */}
            <div className="space-y-12">
              <Reveal>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 text-xs font-semibold text-cyan-glow mb-4">
                  Let's Connect
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none mb-6">
                  Ready to upgrade your infrastructure? <br />
                  <span className="text-gradient-purple-cyan">Let's talk.</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-lg">
                  Let our engineering team build an automated ecosystem for your business. We replace bottleneck workflows, connect SaaS platforms, and build modern React frontends.
                </p>
              </Reveal>

              {/* Direct Info list */}
              <Reveal delay={150}>
                <div className="space-y-4">
                  <a 
                    href="mailto:fluxianagency@gmail.com" 
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-cyan-glow/30 transition-all duration-300 group max-w-md block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center text-cyan-glow group-hover:scale-105 transition-transform duration-300 shrink-0">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Email Us</span>
                      <span className="text-xs font-bold text-white group-hover:text-cyan-glow transition-colors">
                        fluxianagency@gmail.com
                      </span>
                    </div>
                  </a>

                  <a 
                    href="tel:+919370029155" 
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:border-purple-glow/30 transition-all duration-300 group max-w-md block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center text-purple-glow group-hover:scale-105 transition-transform duration-300 shrink-0">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">WhatsApp / Direct Call</span>
                      <span className="text-xs font-bold text-white group-hover:text-purple-glow transition-colors">
                        +91 93700 29155
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] max-w-md cursor-default">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 shrink-0">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Timezone Hub</span>
                      <span className="text-xs font-bold text-white">
                        IST Operations (UTC +5:30) | Remote
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Box: Minimalist Form */}
            <Reveal delay={200}>
              <div className="glass rounded-3xl p-8 border-white/5 relative overflow-hidden bg-black/40">
                <div className="absolute -left-10 -top-10 w-40 h-40 bg-purple-glow/10 rounded-full blur-3xl pointer-events-none" />
                
                <h3 className="text-xl font-bold text-white mb-2">Request an Integration Audit</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-6">
                  Briefly specify your CRM, stack, or database setup. One of our 5 developers will follow up within 24 hours.
                </p>

                {contactSuccess ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Audit Request Received!</h4>
                    <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed">
                      We have received your problem description. One of our developers will reach out to you via email shortly.
                    </p>
                    <button 
                      onClick={() => setContactSuccess(false)}
                      className="mt-4 text-xs font-semibold text-cyan-glow hover:underline uppercase"
                    >
                      Submit another query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-[10px] font-semibold text-gray-300 uppercase tracking-wider pl-0.5">
                        Your Name
                      </label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        placeholder="E.g., Alex Mercer"
                        className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-cyan-glow focus:outline-none rounded-xl px-4 py-3 text-xs text-white placeholder-gray-700 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-[10px] font-semibold text-gray-300 uppercase tracking-wider pl-0.5">
                        Business Email
                      </label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        placeholder="E.g., alex@company.com"
                        className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-cyan-glow focus:outline-none rounded-xl px-4 py-3 text-xs text-white placeholder-gray-700 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-[10px] font-semibold text-gray-300 uppercase tracking-wider pl-0.5">
                        What system bottleneck needs automation?
                      </label>
                      <textarea 
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleFormChange}
                        required
                        rows="4"
                        placeholder="E.g., We manually enter billing details from Stripe to HubSpot. We need a workflow loop and a client dashboard."
                        className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-purple-glow focus:outline-none rounded-xl px-4 py-3 text-xs text-white placeholder-gray-700 transition-all resize-none leading-relaxed"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 glow-btn-cyan cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          Submit Audit Request <Send className="w-3 h-3" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-600">
                      <ShieldCheck className="w-3.5 h-3.5 text-purple-glow" /> Full NDA safety. We never share client workflows.
                    </div>

                  </form>
                )}
              </div>
            </Reveal>

          </div>

        </div>
      </section>

    </div>
  );
}