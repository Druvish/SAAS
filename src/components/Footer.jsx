import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#050505] overflow-hidden pt-20 pb-12">
      {/* Background gradients */}
      <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-purple-glow/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 translate-x-1/2 w-96 h-96 bg-cyan-glow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Mini CTA Section */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
          <div className="absolute -right-24 -top-24 w-60 h-60 bg-gradient-to-tr from-purple-glow/20 to-cyan-glow/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-60 h-60 bg-gradient-to-br from-cyan-glow/10 to-purple-glow/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="text-center md:text-left relative z-10">
            <h3 className="text-2xl md:text-3xl font-extrabold font-sans tracking-tight text-white mb-3">
              Ready to stop doing manual tasks?
            </h3>
            <p className="text-gray-400 text-sm md:text-base max-w-lg">
              Let's build your automated future together. Partner with our specialized team of tech experts.
            </p>
          </div>
          
          <div className="shrink-0 relative z-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-sm tracking-wider uppercase glow-btn-cyan hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
            >
              Get a Free Audit
              <Sparkles className="w-4 h-4 fill-black" />
            </Link>
          </div>
        </div>

        {/* Footer Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & Info */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-3 group self-start">
              <Logo className="w-8 h-8" />
              <div className="flex flex-col">
                <span className="font-sans font-extrabold text-base tracking-wider text-white leading-none">
                  FLUXIAN
                </span>
                <span className="text-[8px] font-semibold text-cyan-glow tracking-[0.2em] leading-none mt-1">
                  AI AGENCY
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are a dedicated team of 5 tech experts building high-performance digital platforms and automating your business operations.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-white font-sans font-semibold text-sm tracking-wider uppercase mb-6 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-glow" /> Navigation
            </h4>
            <ul className="flex flex-col gap-3.5">
              {['Home', 'Services', 'Pricing', 'Contact'].map((name) => (
                <li key={name}>
                  <Link 
                    to={name === 'Home' ? '/' : `/${name.toLowerCase()}`}
                    className="text-gray-400 text-sm hover:text-cyan-glow transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-white font-sans font-semibold text-sm tracking-wider uppercase mb-6 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" /> Connect
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a 
                  href="mailto:fluxianagency@gmail.com"
                  className="text-gray-400 text-sm hover:text-purple-glow transition-colors duration-200 flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-glow/30 group-hover:bg-purple-glow/5 transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="break-all">fluxianagency@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+919370029155"
                  className="text-gray-400 text-sm hover:text-cyan-glow transition-colors duration-200 flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-glow/30 group-hover:bg-cyan-glow/5 transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+91 93700 29155</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Technology & Integrations */}
          <div>
            <h4 className="text-white font-sans font-semibold text-sm tracking-wider uppercase mb-6 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-glow" /> Integrations
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'WhatsApp API', 'n8n', 'CRMs', 'OpenAI', 'Vite'].map((tech) => (
                <span 
                  key={tech} 
                  className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Bottom / Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-sans text-center md:text-left">
            &copy; {currentYear} Fluxian AI Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-500 text-xs hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-gray-500 text-xs hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
