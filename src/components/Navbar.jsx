import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 px-4 md:px-8' 
          : 'py-5 px-4 md:px-8'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <nav className={`w-full transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between glass ${
          scrolled ? 'bg-black/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] border-white/5' : 'bg-black/30 border-white/10'
        }`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Logo className="w-9 h-9" />
            <div className="flex flex-col">
              <span className="font-sans font-extrabold text-base md:text-lg tracking-wider text-white leading-none">
                FLUXIAN
              </span>
              <span className="text-[9px] font-semibold text-cyan-glow tracking-[0.2em] leading-none mt-1">
                AI AGENCY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `font-sans font-medium text-sm transition-all duration-300 relative py-1 hover:text-white ${
                    isActive 
                      ? 'text-cyan-glow font-semibold drop-shadow-[0_0_8px_rgba(0,245,212,0.5)]' 
                      : 'text-gray-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-glow to-cyan-glow rounded-full shadow-[0_0_8px_rgba(0,245,212,0.8)]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Link 
              to="/contact" 
              className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-white bg-black group overflow-hidden border border-purple-glow/30 shadow-[0_0_15px_rgba(157,78,221,0.15)] hover:border-cyan-glow/50 transition-all duration-300"
            >
              {/* Button gradient background overlay on hover */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-glow to-cyan-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              <span className="relative flex items-center gap-1.5 z-10">
                Book a Free Audit
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-20 left-4 right-4 z-40 transition-all duration-300 transform origin-top ${
          isOpen 
            ? 'opacity-100 scale-y-100 pointer-events-auto' 
            : 'opacity-0 scale-y-95 pointer-events-none'
        }`}
      >
        <div className="glass rounded-3xl p-6 flex flex-col gap-5 bg-black/90 shadow-[0_20px_50px_rgba(0,0,0,0.7)] border-white/10">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `font-sans font-medium text-lg py-2 px-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-glow/20 to-cyan-glow/20 text-cyan-glow border-l-4 border-cyan-glow pl-4' 
                      : 'text-gray-300 hover:bg-white/5 hover:pl-4'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="h-[1px] bg-white/10 my-1" />

          <Link 
            to="/contact" 
            className="w-full text-center py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-sm tracking-wider uppercase glow-btn-cyan flex items-center justify-center gap-2"
          >
            Book a Free Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
