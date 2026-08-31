import React from 'react';
import { UserCheck, Award, ShieldCheck, Zap, Code2, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export default function About({ darkMode }) {
  const skills = [
    { category: 'Frontend Tech', items: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3 / ES6+'] },
    { category: 'Backend & APIs', items: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'REST & GraphQL APIs'] },
    { category: 'E-Commerce & CMS', items: ['Shopify Headless', 'WooCommerce', 'WordPress', 'Stripe & Razorpay'] },
    { category: 'Cloud & DevOps', items: ['Vercel', 'AWS Cloud', 'Cloudflare CDN', 'Git & GitHub', 'cPanel & SSL'] },
  ];

  const values = [
    {
      title: 'Direct 1-on-1 Communication',
      description: 'You work directly with me—the developer. No account managers, no miscommunication, no delays.',
      icon: UserCheck
    },
    {
      title: 'Performance & Speed First',
      description: 'Every site is engineered for sub-second page loads, 95+ Core Web Vitals scores, and SEO dominance.',
      icon: Zap
    },
    {
      title: 'Clean & Scalable Codebase',
      description: 'Built using modern React components and standards that grow effortlessly with your business.',
      icon: Code2
    },
    {
      title: '24/7 Security & Support SLA',
      description: 'Continuous uptime monitoring, daily backups, and reliable maintenance keeps your site secure 365 days a year.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="about" className={`py-20 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      
      {/* Background ambient lighting */}
      <div className="glow-effect top-1/2 left-0 w-80 h-80 bg-brand-500/15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <UserCheck className="w-4 h-4 text-brand-500" />
            <span>About Nakul Swami</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Who Behind <span className="text-brand-500">nakulswami.com</span>?
          </h2>

          <p className={`text-base sm:text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Hi, I’m <strong>Nakul Swami</strong>—a passionate Full-Stack Web Developer, UI/UX Architect, and Digital Solutions Consultant. I help businesses, startups, and entrepreneurs transform their digital vision into high-converting, lightning-fast web applications.
          </p>
        </div>

        {/* 2-Column Story & Stats */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Personal Photo / Card */}
          <div className="lg:col-span-5 relative">
            <div className={`p-8 rounded-3xl relative overflow-hidden border shadow-2xl ${
              darkMode ? 'glass-card border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="relative h-80 rounded-2xl overflow-hidden mb-6 bg-slate-950">
                <img
                  src="/images/nakul-swami.png"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/images/nakul-swami.jpg";
                  }}
                  alt="Nakul Swami - Owner & Lead Developer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xl font-bold text-white">Nakul Swami</div>
                  <div className="text-xs text-brand-400 font-semibold">Lead Full-Stack Web Developer & Designer</div>
                </div>
              </div>

              {/* Quick Highlights */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className={`p-3 rounded-xl border ${
                  darkMode ? 'bg-slate-800/60 border-slate-700/60' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>3+ Years</div>
                  <div className={`text-[10px] font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Experience</div>
                </div>
                <div className={`p-3 rounded-xl border ${
                  darkMode ? 'bg-slate-800/60 border-slate-700/60' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-xl font-extrabold text-emerald-500">10+</div>
                  <div className={`text-[10px] font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Websites</div>
                </div>
                <div className={`p-3 rounded-xl border ${
                  darkMode ? 'bg-slate-800/60 border-slate-700/60' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-xl font-extrabold text-cyan-500">3+</div>
                  <div className={`text-[10px] font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Android Apps</div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Story & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className={`text-2xl sm:text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Building Web & Mobile Experiences That Drive Real Growth
            </h3>

            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              With 3+ years of hands-on experience engineering custom web solutions and native Android applications, I specialize in taking raw ideas and crafting them into polished, scalable, and high-performance digital products.
            </p>

            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Whether you need a simple high-impact landing page, a feature-rich e-commerce store, a complex React SaaS web app, or continuous website maintenance—I combine clean coding practices with user-focused UI/UX design to deliver results that exceed expectations.
            </p>

            {/* Why Work With Me Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <div key={idx} className={`p-4 rounded-2xl border space-y-2 ${
                    darkMode ? 'bg-slate-800/50 border-slate-700/50' : 'bg-slate-50 border-slate-200 shadow-sm'
                  }`}>
                    <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500 font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{v.title}</h4>
                    <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{v.description}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* Skills & Tech Stack Section */}
        <div className={`p-8 sm:p-10 rounded-3xl border ${
          darkMode ? 'glass-panel border-slate-800' : 'bg-slate-50 border-slate-200 shadow-lg'
        }`}>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Technical Stack & Expertise
              </h3>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Tools and frameworks powering nakulswami.com builds</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((group, idx) => (
              <div key={idx} className="space-y-3">
                <h4 className={`text-xs font-bold uppercase tracking-wider text-brand-500 border-b pb-2 ${
                  darkMode ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  {group.category}
                </h4>
                <ul className="space-y-2">
                  {group.items.map((item, i) => (
                    <li key={i} className={`flex items-center gap-2 text-xs font-semibold ${
                      darkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
