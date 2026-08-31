import React from 'react';
import { ArrowRight, CheckCircle2, Code2, Sparkles, ShieldCheck, Zap, Laptop, MessageCircle } from 'lucide-react';

export default function Hero({ darkMode }) {
  const stats = [
    { label: 'Experience', value: '3+ Years' },
    { label: 'Websites Built', value: '10+' },
    { label: 'Android Apps', value: '3+' },
    { label: 'Client Satisfaction', value: '100%' },
  ];

  const highlights = [
    'Tailored Custom Code & React Applications',
    'Responsive Mobile & Tablet Optimization',
    'Google Core Web Vitals & SEO Ready',
    '24/7 Dedicated Technical Maintenance'
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Glow Effects */}
      <div className="glow-effect top-10 left-10 w-96 h-96 bg-brand-500/20" />
      <div className="glow-effect bottom-10 right-10 w-96 h-96 bg-cyan-500/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Owner & Pill Tag */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200 text-xs font-semibold shadow-md">
                <img
                  src="/images/nakul-swami.png"
                  alt="Nakul Swami"
                  className="w-7 h-7 rounded-full object-cover object-top border border-brand-400"
                />
                <span>Nakul Swami (Owner & Lead Dev)</span>
              </div>

              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border ${
                darkMode
                  ? 'bg-slate-800/80 border-slate-700 text-brand-400'
                  : 'bg-brand-50 border-brand-200 text-brand-700'
              }`}>
                <Sparkles className="w-4 h-4 text-brand-500" />
                <span>Full-Stack Web Services & Digital Solutions</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Bringing Your Web Ideas To Life At{' '}
              <span className="bg-gradient-to-r from-brand-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                nakulswami.com
              </span>
            </h1>

            {/* Subtext */}
            <p className={`text-lg sm:text-xl font-normal leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Full-suite web services tailored for businesses, startups, and individuals. From custom React web apps, high-converting e-commerce stores, and sleek UI/UX design to SEO ranking and ongoing site maintenance.
            </p>

            {/* Checkmark Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-600 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/?text=Hi%20Nakul%20Swami,%20I%20want%20to%20discuss%20a%20web%20project."
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base border transition-all ${
                  darkMode
                    ? 'border-slate-700 bg-slate-800/80 text-white hover:bg-slate-700 hover:border-slate-600'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-400'
                }`}
              >
                <MessageCircle className="w-5 h-5 text-emerald-500" />
                <span>WhatsApp Chat</span>
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className={`pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t ${darkMode ? 'border-slate-800/60' : 'border-slate-200'}`}>
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className={`text-2xl sm:text-3xl font-extrabold ${
                    darkMode ? 'bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent' : 'text-slate-900'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Visual Card / Terminal Graphic */}
          <div className="lg:col-span-5 relative">
            <div className={`p-6 sm:p-8 rounded-3xl relative z-10 shadow-2xl ${
              darkMode ? 'glass-panel border border-slate-800' : 'light-glass-card shadow-slate-200'
            }`}>
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-brand-400" />
                  <span>nakulswami.config.js</span>
                </div>
              </div>

              {/* Interactive Visual Content */}
              <div className="space-y-4 font-mono text-sm">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300">
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">webServices</span> = &#123;
                  <div className="pl-4 space-y-1 my-1">
                    <div><span className="text-indigo-400">brand</span>: <span className="text-emerald-300">'nakulswami.com'</span>,</div>
                    <div><span className="text-indigo-400">coreCapabilities</span>: [</div>
                    <div className="pl-4 text-emerald-300">'Web Apps'</div>
                    <div className="pl-4 text-emerald-300">'UI/UX Redesign'</div>
                    <div className="pl-4 text-emerald-300">'E-Commerce Stores'</div>
                    <div className="pl-4 text-emerald-300">'SEO & Maintenance'</div>
                    <div>],</div>
                    <div><span className="text-indigo-400">status</span>: <span className="text-emerald-300">'Accepting New Projects'</span></div>
                  </div>
                  &#125;;
                </div>

                {/* Status Badges */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-brand-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">System Live & Operational</div>
                      <div className="text-[11px] text-slate-400">Ready to build your site</div>
                    </div>
                  </div>
                  <Zap className="w-5 h-5 text-amber-400" />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
