import React, { useState } from 'react';
import { Calculator, Check, DollarSign, Clock, Sparkles, Send } from 'lucide-react';

export default function CostEstimator({ darkMode }) {
  const [serviceType, setServiceType] = useState('business');
  const [pageCount, setPageCount] = useState(5);
  const [addons, setAddons] = useState({
    paymentGateway: false,
    adminDashboard: true,
    seoOptimization: true,
    maintenancePlan: false,
    multiLanguage: false,
  });
  const [timeline, setTimeline] = useState('standard');

  const services = [
    { id: 'business', name: 'Business Website', basePrice: 499, baseDays: 10 },
    { id: 'ecommerce', name: 'E-Commerce Online Store', basePrice: 899, baseDays: 18 },
    { id: 'customApp', name: 'Custom Full-Stack App', basePrice: 1299, baseDays: 25 },
    { id: 'redesign', name: 'UI/UX Redesign & Fixes', basePrice: 399, baseDays: 7 },
  ];

  const addonOptions = [
    { key: 'paymentGateway', name: 'Payment Gateway Integration (Stripe/Razorpay)', price: 150 },
    { key: 'adminDashboard', name: 'Custom Admin Dashboard & CMS', price: 250 },
    { key: 'seoOptimization', name: 'Advanced SEO & Core Web Vitals Optimization', price: 199 },
    { key: 'maintenancePlan', name: '1-Year Maintenance & Backup SLA', price: 299 },
    { key: 'multiLanguage', name: 'Multi-Language Localization', price: 149 },
  ];

  // Price Calculation Logic
  const selectedService = services.find(s => s.id === serviceType) || services[0];
  const pageMultiplier = Math.max(1, pageCount) * 40;
  
  let addonTotal = 0;
  Object.keys(addons).forEach(key => {
    if (addons[key]) {
      const addonObj = addonOptions.find(a => a.key === key);
      if (addonObj) addonTotal += addonObj.price;
    }
  });

  let timelineMultiplier = 1;
  if (timeline === 'rush') timelineMultiplier = 1.25;
  if (timeline === 'flexible') timelineMultiplier = 0.95;

  const estimatedMin = Math.round((selectedService.basePrice + pageMultiplier + addonTotal) * timelineMultiplier);
  const estimatedMax = Math.round(estimatedMin * 1.2);

  let estimatedDays = selectedService.baseDays + Math.ceil(pageCount * 0.8);
  if (timeline === 'rush') estimatedDays = Math.max(5, Math.ceil(estimatedDays * 0.6));

  const toggleAddon = (key) => {
    setAddons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getInquiryUrl = () => {
    const text = `Hi Nakul Swami! I estimated a quote on nakulswami.com:\n- Service: ${selectedService.name}\n- Pages: ${pageCount}\n- Timeline: ${timeline}\n- Estimated Price: $${estimatedMin} - $${estimatedMax}\nI want to discuss further!`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="estimator" className={`py-20 relative ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <Calculator className="w-4 h-4 text-brand-500" />
            <span>Interactive Cost Calculator</span>
          </div>

          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Estimate Your Web Project Budget & Timeline
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Select your project requirements below to get an instant cost estimate for your website build.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className={`lg:col-span-7 p-6 sm:p-8 rounded-3xl space-y-8 border ${
            darkMode ? 'glass-card border-slate-800' : 'bg-white border-slate-200 shadow-xl'
          }`}>
            
            {/* 1. Select Service */}
            <div>
              <label className={`block text-sm font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                1. Select Web Service Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {services.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setServiceType(s.id)}
                    className={`p-4 rounded-xl text-left border transition-all ${
                      serviceType === s.id
                        ? 'border-brand-500 bg-brand-500/10 text-brand-400 font-bold shadow-md'
                        : darkMode
                          ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-slate-400 mt-1">Starts at ${s.basePrice}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Number of Pages */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  2. Total Number of Pages / Screens: <span className="text-brand-400">{pageCount}</span>
                </label>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={pageCount}
                onChange={(e) => setPageCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 Page (Landing)</span>
                <span>10 Pages</span>
                <span>25+ Pages</span>
              </div>
            </div>

            {/* 3. Add-on Features */}
            <div>
              <label className={`block text-sm font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                3. Choose Add-on Features & Security
              </label>
              <div className="space-y-2.5">
                {addonOptions.map(addon => (
                  <div
                    key={addon.key}
                    onClick={() => toggleAddon(addon.key)}
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      addons[addon.key]
                        ? darkMode
                          ? 'border-brand-500 bg-brand-500/20 text-white font-bold'
                          : 'border-brand-500 bg-brand-50 text-slate-900 font-bold shadow-sm'
                        : darkMode
                          ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                        addons[addon.key] ? 'bg-brand-500 text-white' : darkMode ? 'bg-slate-800 text-transparent' : 'bg-slate-200 text-transparent'
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold">{addon.name}</span>
                    </div>
                    <span className="text-xs font-bold text-brand-500">+${addon.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Timeline Preference */}
            <div>
              <label className={`block text-sm font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                4. Preferred Delivery Timeline
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'rush', label: 'Rush (Express)' },
                  { id: 'standard', label: 'Standard Delivery' },
                  { id: 'flexible', label: 'Flexible Schedule' }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTimeline(t.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      timeline === t.id
                        ? 'border-brand-500 bg-brand-500/10 text-brand-400'
                        : darkMode
                          ? 'border-slate-800 bg-slate-900/40 text-slate-400'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 sticky top-28">
            <div className={`p-8 rounded-3xl space-y-6 border shadow-2xl relative overflow-hidden ${
              darkMode ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-brand-500/30 text-white' : 'bg-slate-900 text-white border-slate-800'
            }`}>
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-400">Estimated Project Quote</span>
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              </div>

              <div>
                <div className="text-xs text-slate-400 mb-1">Estimated Investment Range</div>
                <div className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-brand-400 bg-clip-text text-transparent">
                  ${estimatedMin} - ${estimatedMax}
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Approx. ₹{(estimatedMin * 83).toLocaleString('en-IN')} - ₹{(estimatedMax * 83).toLocaleString('en-IN')} INR</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand-400" /> Estimated Timeline:</span>
                  <span className="font-bold text-white">{estimatedDays} Working Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Selected Service:</span>
                  <span className="font-semibold text-slate-200">{selectedService.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Included Revisions:</span>
                  <span className="font-semibold text-emerald-400">Unlimited Draft Revisions</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={getInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 to-cyan-500 hover:from-brand-500 shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Estimate to Nakul Swami</span>
                </a>
                
                <p className="text-[11px] text-center text-slate-400">
                  No obligation • Free 30-minute consultation included with all estimates.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
