import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, HelpCircle, ShieldCheck, Sparkles, X, Zap } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'project'

  const pricingTiers = [
    {
      name: 'Digital Presence',
      tagline: 'Ideal for custom web development & design systems.',
      price: { monthly: '$1,999', project: '$4,999' },
      period: { monthly: '/mo', project: ' starting' },
      features: [
        '1 Custom React Web Platform',
        'Tailwind CSS & Plus Jakarta typography',
        'SEO & Speed Optimization (95+ score)',
        'Direct Slack communication line',
        '1 developer dedicated to your project',
        'Weekly audit reports & reviews',
      ],
      nonFeatures: [
        'n8n / Make workflow automations',
        'WhatsApp AI bot custom pipelines',
        'CRM synchronizations',
        'Priority support SLA (4hr)'
      ],
      btnText: 'Choose Web Dev',
      highlighted: false,
      accent: 'purple-glow'
    },
    {
      name: 'The Automator',
      tagline: 'Best for scaling sales processes & removing manual work.',
      price: { monthly: '$3,499', project: '$8,999' },
      period: { monthly: '/mo', project: ' starting' },
      features: [
        'Everything in Digital Presence',
        'Unlimited workflow connections (n8n/Make)',
        'CRM sync (HubSpot, Salesforce, Pipedrive)',
        'Payment gateway notification routers',
        'Automated lead qualification pipelines',
        'Direct Slack channel with 2 developers',
        '24-hour support response SLA',
      ],
      nonFeatures: [
        'WhatsApp AI bot custom pipelines',
        'Weekly architecture consultation calls'
      ],
      btnText: 'Deploy Automations',
      highlighted: true,
      accent: 'cyan-glow'
    },
    {
      name: 'Full-Stack AI Partner',
      tagline: 'Ultimate setup for enterprise scale with custom AI.',
      price: { monthly: '$5,999', project: '$14,999' },
      period: { monthly: '/mo', project: ' starting' },
      features: [
        'Everything in The Automator',
        'Custom WhatsApp Business chatbots',
        'AI Assistant & knowledgebase setups (OpenAI)',
        'Advanced database schemas (Postgres, vector DBs)',
        'Full-scale API custom integration',
        'Direct support channel with all 5 experts',
        'Priority 4-hour support response SLA',
        'Weekly 1-on-1 architecture review calls',
      ],
      nonFeatures: [],
      btnText: 'Scale My Business',
      highlighted: false,
      accent: 'purple-glow'
    }
  ];

  const faqs = [
    {
      q: "Why shouldn't I just hire a full-time senior developer?",
      a: "Hiring a senior developer costs upwards of $120,000/year plus benefits. Additionally, they might only specialize in front-end or back-end. With Fluxian, you get the combined skills of a team of 5 specialized developers (web, integration, database, and bot experts) at a fraction of the cost, with no hiring friction."
    },
    {
      q: "How fast can we expect delivery on projects?",
      a: "We work in agile weekly sprints. Custom web platform pages or integration blueprints are usually ready for review within 3-5 business days. Full automated system deployment typically takes 2-4 weeks depending on the CRM configuration."
    },
    {
      q: "Can we pause or cancel our subscription?",
      a: "Yes! If you choose our monthly retainer billing, you can pause or cancel anytime. If your system is complete and you don't need additional integrations, simply pause and resume when you want to build the next module."
    },
    {
      q: "Which billing option is right for me?",
      a: "Our monthly subscription model is perfect for businesses looking to continuously build and optimize platforms, adding features weekly. The project-based option is best for companies with a fixed scope of work and a set timeline."
    }
  ];

  return (
    <div className="relative w-full pt-32 pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-glow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-glow/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-16">
        <Reveal>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-glow/10 border border-cyan-glow/20 text-xs font-semibold text-cyan-glow mb-4">
            Pricing Plans
          </div>
        </Reveal>
        <Reveal delay={150}>
          <h1 className="text-4xl md:text-6xl font-extrabold font-sans tracking-tight text-white mb-6">
            Transparent, <span className="text-gradient-purple-cyan">Scalable</span> Tiers
          </h1>
        </Reveal>
        <Reveal delay={300}>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Choose the subscription tier or project model that fits your operational roadmap. Cancel or pause anytime.
          </p>
        </Reveal>
      </div>

      {/* Billing Selector */}
      <div className="flex justify-center mb-16 relative z-10">
        <Reveal>
          <div className="bg-white/[0.03] border border-white/5 rounded-full p-1 flex items-center">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-to-r from-purple-glow to-cyan-glow text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Retainer
            </button>
            <button
              onClick={() => setBillingPeriod('project')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                billingPeriod === 'project'
                  ? 'bg-gradient-to-r from-purple-glow to-cyan-glow text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Fixed Project
            </button>
          </div>
        </Reveal>
      </div>

      {/* Pricing Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {pricingTiers.map((tier, index) => (
          <Reveal key={tier.name} delay={index * 150} className="flex">
            <div 
              className={`w-full glass rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                tier.highlighted 
                  ? 'border-glow-cyan bg-cyan-glow/[0.01] scale-[1.02] shadow-[0_15px_35px_-5px_rgba(0,245,212,0.1)]' 
                  : 'border-white/5 bg-black/40 hover:border-white/10 hover:scale-[1.01]'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-glow to-cyan-glow text-black font-extrabold text-[10px] tracking-wider uppercase shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-black" />
                  Most Popular
                </div>
              )}

              <div>
                {/* Title */}
                <h3 className="text-xl font-bold font-sans text-white mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 min-h-[32px]">{tier.tagline}</p>
                
                {/* Price */}
                <div className="flex items-baseline gap-1.5 border-b border-white/5 pb-6 mb-6">
                  <span className="text-4xl md:text-5xl font-extrabold text-white font-sans tracking-tight">
                    {billingPeriod === 'monthly' ? tier.price.monthly : tier.price.project}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {billingPeriod === 'monthly' ? tier.period.monthly : tier.period.project}
                  </span>
                </div>

                {/* Features Checklist */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-200">
                      <Check className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {tier.nonFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-500">
                      <X className="w-4 h-4 text-red-500/30 shrink-0 mt-0.5" />
                      <span className="line-through">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action Button */}
              <Link
                to="/contact"
                className={`w-full py-4 rounded-xl font-extrabold text-xs tracking-wider uppercase text-center transition-all ${
                  tier.highlighted
                    ? 'bg-cyan-glow text-black glow-btn-cyan'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {tier.btnText}
              </Link>

            </div>
          </Reveal>
        ))}
      </div>

      {/* No contract assurance block */}
      <Reveal className="mt-16 text-center max-w-xl mx-auto px-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.02] border border-white/5 text-gray-400 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 text-purple-glow" /> 100% Satisfaction Guarantee. Pause or cancel your subscription at any time.
        </div>
      </Reveal>

      {/* FAQs Section */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 mt-36 relative z-10">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold font-sans text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Got questions about our onboarding, retainers, or tech experts? We have answers.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {faqs.map((faq, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="glass rounded-3xl p-6 border-white/5 hover:border-purple-glow/10 transition-all duration-300 min-h-[160px] flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                    {faq.q}
                  </h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed mt-3">
                    {faq.a}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
}
