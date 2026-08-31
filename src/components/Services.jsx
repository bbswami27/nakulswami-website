import React from 'react';
import { servicesData } from '../data/servicesData';
import { Code, Palette, ShoppingBag, TrendingUp, ShieldCheck, Server, Smartphone, Cpu, Check, ArrowUpRight } from 'lucide-react';

const iconMap = {
  Smartphone,
  Cpu,
  Code,
  Palette,
  ShoppingBag,
  TrendingUp,
  ShieldCheck,
  Server
};

export default function Services({ darkMode }) {
  return (
    <section id="services" className={`py-20 relative ${darkMode ? 'bg-slate-950/60' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            Complete Web Solutions
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Services Offered at <span className="text-brand-500">nakulswami.com</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Everything you need for your web presence, from initial concept design and custom coding to launch, hosting, and ongoing maintenance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.iconName] || Code;
            return (
              <div
                key={service.id}
                className={`group p-8 rounded-3xl transition-all duration-300 relative flex flex-col justify-between hover:-translate-y-1.5 ${
                  darkMode
                    ? 'glass-card hover:border-brand-500/40 hover:shadow-xl hover:shadow-brand-500/10'
                    : 'bg-white shadow-lg shadow-slate-200/60 border border-slate-200/80 hover:border-brand-400 hover:shadow-2xl'
                }`}
              >
                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      darkMode ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-brand-400 mb-3">{service.subtitle}</p>
                  
                  {/* Description */}
                  <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-800/60 mb-8">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className={`text-xs font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inquiry CTA Link */}
                <a
                  href={`#contact?service=${encodeURIComponent(service.title)}`}
                  className={`inline-flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    darkMode
                      ? 'bg-slate-800/80 text-brand-300 hover:bg-brand-600 hover:text-white'
                      : 'bg-slate-100 text-slate-800 hover:bg-brand-600 hover:text-white'
                  }`}
                >
                  <span>Request This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
