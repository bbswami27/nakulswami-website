import React, { useState } from 'react';
import { Cpu, Code2, Smartphone, Server, Database, Layers, CheckCircle2 } from 'lucide-react';

export default function TechStack({ darkMode }) {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Technologies', icon: Layers },
    { id: 'mobile', label: 'Android & Mobile', icon: Smartphone },
    { id: 'web', label: 'Web & Frontend', icon: Code2 },
    { id: 'backend', label: 'Backend & Cloud', icon: Server },
    { id: 'enterprise', label: 'Enterprise Software', icon: Cpu },
  ];

  const techList = [
    // Mobile
    { name: 'Android Native', category: 'mobile', desc: 'Kotlin & Java native app development', icon: '📱' },
    { name: 'React Native', category: 'mobile', desc: 'Cross-platform mobile apps for iOS & Android', icon: '⚛️' },
    { name: 'Firebase', category: 'mobile', desc: 'Real-time database, auth & push notifications', icon: '🔥' },
    { name: 'ExoPlayer & FFmpeg', category: 'mobile', desc: 'Audio streaming & video rendering engine', icon: '🎵' },
    
    // Web
    { name: 'React 18', category: 'web', desc: 'Component-driven interactive web applications', icon: '⚛️' },
    { name: 'Next.js 14', category: 'web', desc: 'Server-side rendering & SEO optimization', icon: '▲' },
    { name: 'Tailwind CSS', category: 'web', desc: 'Modern utility-first responsive styling', icon: '🎨' },
    { name: 'Vite', category: 'web', desc: 'Ultra-fast frontend build tooling', icon: '⚡' },

    // Backend
    { name: 'Node.js & Express', category: 'backend', desc: 'Scalable RESTful microservices & APIs', icon: '🟢' },
    { name: 'Python & FastAPI', category: 'backend', desc: 'High-performance AI & OCR backend services', icon: '🐍' },
    { name: 'PostgreSQL & MongoDB', category: 'backend', desc: 'Relational & NoSQL database management', icon: '🐘' },
    { name: 'WebSockets', category: 'backend', desc: 'Real-time bi-directional live chat sync', icon: '🔌' },

    // Enterprise
    { name: 'ERP & CRM Modules', category: 'enterprise', desc: 'Multi-branch business inventory & sales funnels', icon: '📊' },
    { name: 'Invoice Verification OCR', category: 'enterprise', desc: 'Automated bill scanning & GST validation', icon: '📑' },
    { name: 'AWS S3 & Cloudflare', category: 'enterprise', desc: 'Secure cloud media storage & CDN protection', icon: '☁️' },
    { name: 'Vercel & cPanel Deployments', category: 'enterprise', desc: 'Continuous integration & zero-downtime hosting', icon: '🚀' },
  ];

  const filteredTech = activeTab === 'all' ? techList : techList.filter(t => t.category === activeTab);

  return (
    <section className={`py-20 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <Cpu className="w-4 h-4 text-brand-500" />
            <span>Modern Technology Stack</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Technologies Powering nakulswami.com Builds
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            We use cutting-edge frameworks for Web, Android Apps, and Enterprise Software Suites.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white shadow-lg shadow-brand-500/25 scale-105'
                    : darkMode
                      ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tech Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTech.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'glass-card border-slate-800 hover:border-brand-500/40'
                  : 'bg-slate-50 border-slate-200/80 shadow-md hover:border-brand-400'
              }`}
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className={`text-base font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {item.name}
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
