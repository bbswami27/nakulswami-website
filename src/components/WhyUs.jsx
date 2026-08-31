import React from 'react';
import { Zap, ShieldCheck, Clock, DollarSign, Code, Headset, CheckCircle2 } from 'lucide-react';

export default function WhyUs({ darkMode }) {
  const reasons = [
    {
      title: 'Fast Turnaround & On-Time Delivery',
      description: 'We adhere strictly to milestones and launch schedules. Standard websites ready in 7-12 days; mobile apps & ERPs in 2-4 weeks.',
      icon: Clock,
      badge: 'Guaranteed Timelines'
    },
    {
      title: 'Full Source Code Ownership',
      description: '100% full intellectual property ownership. No vendor lock-in; clean, modular Git repository transferred directly to you.',
      icon: Code,
      badge: '100% Ownership'
    },
    {
      title: 'Transparent Flat-Rate Pricing',
      description: 'Upfront detailed project quotes with no hidden charges, unexpected invoices, or surprise maintenance fees.',
      icon: DollarSign,
      badge: 'Zero Hidden Costs'
    },
    {
      title: 'Free 30-Day Post-Launch SLA',
      description: 'Every project includes 30 days of complimentary bug fixes, performance monitoring, and content updates after going live.',
      icon: ShieldCheck,
      badge: 'Free SLA Support'
    },
    {
      title: 'Direct 1-on-1 Developer Access',
      description: 'Speak directly with Nakul Swami (Owner & Lead Dev). No project managers or account reps slowing down communication.',
      icon: Headset,
      badge: 'Direct Contact'
    },
    {
      title: 'Google Core Web Vitals 95+ Score',
      description: 'Sub-second page load speeds engineered with image optimization, code-splitting, and caching for higher SEO rankings.',
      icon: Zap,
      badge: 'SEO & Speed Optimized'
    }
  ];

  return (
    <section className={`py-20 relative ${darkMode ? 'bg-slate-950/70' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            Why Choose nakulswami.com
          </div>

          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Why Clients Trust Nakul Swami For Web & App Projects
          </h2>
          
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            We bridge the gap between creative design, high-performance code, and business revenue growth.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, idx) => {
            const Icon = r.icon;
            return (
              <div
                key={idx}
                className={`p-8 rounded-3xl relative flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'glass-card border-slate-800 hover:border-brand-500/40 shadow-xl'
                    : 'bg-white border-slate-200 shadow-md hover:shadow-2xl'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      darkMode ? 'bg-slate-800 text-brand-400 border border-slate-700' : 'bg-brand-50 text-brand-700'
                    }`}>
                      {r.badge}
                    </span>
                  </div>

                  <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {r.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {r.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Standard on all nakulswami.com builds</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
