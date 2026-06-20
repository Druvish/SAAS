import React, { useState } from 'react';
import { Mail, Phone, MapPin, Sparkles, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    problem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.problem) return;
    
    setIsSubmitting(true);
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', problem: '' });
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative w-full pt-32 pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-cyan-glow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-purple-glow/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Reveal>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-glow/10 border border-purple-glow/20 text-xs font-semibold text-purple-glow mb-4">
              Get In Touch
            </div>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-sans tracking-tight text-white mb-6">
              Ready to stop doing manual tasks? <br />
              <span className="text-gradient-purple-cyan">Let's build your automated future.</span>
            </h1>
          </Reveal>
        </div>

        {/* Two Column Grid: About + Contact Details (Left), Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: About & Details */}
          <div className="space-y-12">
            
            {/* About Us Snippet */}
            <Reveal>
              <div className="glass rounded-3xl p-8 border-purple-glow/10 relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-glow/10 rounded-full blur-3xl pointer-events-none" />
                
                <h3 className="text-xl font-bold font-sans text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-glow" />
                  About Fluxian AI Agency
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Fluxian AI is run by a tight-knit, specialized team of 5 members, delivering agency-level power with startup agility.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  We don't deal in layers of account managers, salespeople, or corporate bloat. You work directly with the developers writing your React code and configuring your n8n pipelines, ensuring complete project transparency and high-speed execution.
                </p>
              </div>
            </Reveal>

            {/* Direct Contact Cards */}
            <Reveal delay={150}>
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4 pl-1">
                  Direct Inquiries
                </h4>

                {/* Email Card */}
                <a 
                  href="mailto:fluxianagency@gmail.com"
                  className="glass rounded-2xl p-5 border-white/5 hover:border-cyan-glow/30 flex items-center gap-4 transition-all duration-300 group block"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center text-cyan-glow group-hover:scale-105 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Email Us</span>
                    <span className="text-sm font-semibold text-white group-hover:text-cyan-glow transition-colors">
                      fluxianagency@gmail.com
                    </span>
                  </div>
                </a>

                {/* Phone Card */}
                <a 
                  href="tel:+919370029155"
                  className="glass rounded-2xl p-5 border-white/5 hover:border-purple-glow/30 flex items-center gap-4 transition-all duration-300 group block"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-glow/10 border border-purple-glow/20 flex items-center justify-center text-purple-glow group-hover:scale-105 transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Call / WhatsApp</span>
                    <span className="text-sm font-semibold text-white group-hover:text-purple-glow transition-colors">
                      +91 93700 29155
                    </span>
                  </div>
                </a>

                {/* Availability Card */}
                <div className="glass rounded-2xl p-5 border-white/5 flex items-center gap-4 cursor-default">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Operations Hub</span>
                    <span className="text-sm font-semibold text-white">
                      IST Timezone (UTC +5:30) | Remote First
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Right Column: Contact Form */}
          <Reveal delay={200}>
            <div className="glass rounded-3xl p-8 border-white/5 relative overflow-hidden">
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-cyan-glow/10 rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="text-2xl font-extrabold font-sans text-white mb-2">Book Your Free Audit</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-8">
                Briefly describe your systems setup. One of our 5 tech experts will review and coordinate an audit call within 24 hours.
              </p>

              {submitSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Audit Requested!</h4>
                  <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
                    Thank you. We have received your query. One of our senior engineers will email you shortly at the address provided.
                  </p>
                  <button 
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-4 text-xs font-semibold text-cyan-glow hover:underline uppercase"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-300 uppercase tracking-wider pl-1">
                      Full Name
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-cyan-glow focus:shadow-[0_0_15px_rgba(0,245,212,0.1)] focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-gray-300 uppercase tracking-wider pl-1">
                      Business Email
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="john@company.com"
                      className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-cyan-glow focus:shadow-[0_0_15px_rgba(0,245,212,0.1)] focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-all"
                    />
                  </div>

                  {/* Problem field */}
                  <div className="space-y-2">
                    <label htmlFor="problem" className="text-xs font-semibold text-gray-300 uppercase tracking-wider pl-1">
                      What is your business problem or bottleneck?
                    </label>
                    <textarea 
                      id="problem"
                      name="problem"
                      value={formData.problem}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      placeholder="E.g., We are manually copy-pasting lead contacts from our website forms to HubSpot, then copying invoicing data into Stripe. We need a sync automation and a new custom portal."
                      className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-purple-glow focus:shadow-[0_0_15px_rgba(157,78,221,0.1)] focus:outline-none rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 transition-all resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 glow-btn-cyan cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span>Sending Query...</span>
                    ) : (
                      <>
                        Request Audit Call <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-glow" /> Direct NDA covered submissions. We respect your data privacy.
                  </div>

                </form>
              )}
            </div>
          </Reveal>

        </div>

      </div>
    </div>
  );
}
