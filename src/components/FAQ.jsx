import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ({ darkMode }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What types of web services are provided by nakulswami.com?',
      a: 'We provide full end-to-end web services including custom React & Next.js web application development, UI/UX design in Figma, e-commerce store setup (Shopify/WooCommerce), SEO & Core Web Vitals speed optimization, domain/hosting configuration, and 24/7 website maintenance.'
    },
    {
      q: 'How are Completed, Ongoing, and Upcoming projects managed in your portfolio?',
      a: 'Our portfolio is updated continuously! Completed projects feature live URLs and results. Ongoing projects showcase active progress bars and milestones. Upcoming projects highlight concept wireframes and open client slots.'
    },
    {
      q: 'How long does it take to build a website or web app?',
      a: 'A standard business website typically takes 7-12 working days. E-Commerce stores and full-stack web applications range from 2 to 4 weeks depending on feature complexity and API integrations.'
    },
    {
      q: 'Do you offer website maintenance after the project is completed?',
      a: 'Yes! All website builds include 30 days of free post-launch support and bug fixes. We also offer monthly and annual maintenance plans covering 24/7 uptime monitoring, security updates, and daily backups.'
    },
    {
      q: 'Can I get a custom quote for my web project requirement?',
      a: 'Absolutely! You can use our built-in Interactive Cost Estimator or fill out the Contact Inquiry Form to get an instant cost and timeline breakdown for your specific requirements.'
    }
  ];

  return (
    <section className={`py-20 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <HelpCircle className="w-4 h-4 text-brand-500" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Got Questions? We Have Answers
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  darkMode
                    ? 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className={`font-bold text-base sm:text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-brand-400' : 'text-slate-400'
                  }`} />
                </button>

                {isOpen && (
                  <div className={`px-6 pb-6 pt-0 text-sm leading-relaxed border-t pt-4 ${
                    darkMode ? 'border-slate-700/50 text-slate-300' : 'border-slate-200 text-slate-600'
                  }`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
