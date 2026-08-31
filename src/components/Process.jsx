import React from 'react';
import { Search, Layout, Code2, ShieldCheck, Rocket } from 'lucide-react';

export default function Process({ darkMode }) {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Requirement Analysis',
      description: 'We align on your business goals, target audience, brand identity, and technical feature requirements.',
      icon: Search,
    },
    {
      number: '02',
      title: 'UI/UX Design & Wireframes',
      description: 'Crafting responsive Figma prototypes and user flows for your approval before writing any code.',
      icon: Layout,
    },
    {
      number: '03',
      title: 'Agile Full-Stack Development',
      description: 'Building clean, component-driven, responsive code with React, Next.js, Node.js, and modern CSS.',
      icon: Code2,
    },
    {
      number: '04',
      title: 'QA Testing & Speed Optimization',
      description: 'Rigorous cross-browser testing, mobile responsiveness checks, and Core Web Vitals performance tuning.',
      icon: ShieldCheck,
    },
    {
      number: '05',
      title: 'Deployment & Ongoing SLA Support',
      description: 'Smooth launch on domain/cloud hosting, DNS configuration, and 24/7 maintenance support.',
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className={`py-20 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            Proven Delivery Method
          </div>

          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            How We Build Web Projects Step-By-Step
          </h2>
          
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            A transparent, organized development process that guarantees on-time delivery and top-quality code.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl relative flex flex-col justify-between transition-all hover:-translate-y-1 ${
                  darkMode
                    ? 'glass-card border-slate-800 hover:border-brand-500/40'
                    : 'bg-slate-50 border border-slate-200/80 shadow-md hover:border-brand-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold text-brand-500/40 font-mono">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className={`text-base font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {step.title}
                  </h3>

                  <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
