import React, { useState, useEffect } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Phone, MapPin, Clock, Globe } from 'lucide-react';

export default function Contact({ darkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Custom Web Development',
    budget: '$500 - $1,500',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Check URL params if came from a service or project button
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.includes('service=')) {
        const serviceName = decodeURIComponent(hash.split('service=')[1]);
        setFormData(prev => ({ ...prev, service: serviceName }));
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        service: 'Custom Web Development',
        budget: '$500 - $1,500',
        details: '',
      });
    }, 5000);
  };

  return (
    <section id="contact" className={`py-20 relative ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            <MessageSquare className="w-4 h-4 text-brand-500" />
            <span>Start A Web Project</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Let's Discuss Your Project at <span className="text-brand-500">nakulswami.com</span>
          </h2>
          
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Have a new web project, redesign, or maintenance request? Send a message below or connect via WhatsApp for an immediate consultation.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-8 rounded-3xl space-y-6 border ${
              darkMode ? 'glass-card border-slate-800' : 'bg-white border-slate-200 shadow-xl'
            }`}>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Direct Contact Details
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href="mailto:contact@nakulswami.com"
                  className={`p-4 rounded-2xl border flex items-center gap-4 transition-colors ${
                    darkMode ? 'bg-slate-900/60 border-slate-800 hover:border-brand-500/50' : 'bg-slate-50 border-slate-200 hover:border-brand-400'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Official Email</div>
                    <div className="font-bold text-base text-brand-400">contact@nakulswami.com</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/?text=Hi%20Nakul%20Swami,%20I%20want%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border flex items-center gap-4 transition-colors ${
                    darkMode ? 'bg-slate-900/60 border-slate-800 hover:border-emerald-500/50' : 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Instant WhatsApp Chat</div>
                    <div className="font-bold text-base text-emerald-400">Direct Chat Available 24/7</div>
                  </div>
                </a>

                <div className={`p-4 rounded-2xl border flex items-center gap-4 ${
                  darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="w-11 h-11 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-500">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Website Domain</div>
                    <div className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>https://nakulswami.com</div>
                  </div>
                </div>
              </div>

              {/* SLA Response Guarantee */}
              <div className={`p-4 rounded-2xl border text-xs space-y-1 ${
                darkMode ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-50 border-brand-200'
              }`}>
                <div className="flex items-center gap-2 font-bold text-brand-500">
                  <Clock className="w-4 h-4" />
                  <span>Fast 2-Hour Response Time SLA</span>
                </div>
                <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                  All website inquiries are reviewed promptly. We will provide an upfront scope & quote within 2 hours.
                </p>
              </div>

            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 rounded-3xl border ${
              darkMode ? 'glass-card border-slate-800' : 'bg-white border-slate-200 shadow-xl'
            }`}>
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Sent Successfully!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out to Nakul Swami. We will review your project requirements and contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Send A Project Requirement Inquiry
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-slate-900/80 border-slate-700 text-white focus:border-brand-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-slate-900/80 border-slate-700 text-white focus:border-brand-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-slate-900/80 border-slate-700 text-white focus:border-brand-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
                        }`}
                      >
                        <option value="Custom Web Development">Custom Web Development</option>
                        <option value="UI/UX Design & Wireframing">UI/UX Design & Wireframing</option>
                        <option value="E-Commerce Online Store">E-Commerce Online Store</option>
                        <option value="SEO & Speed Optimization">SEO & Speed Optimization</option>
                        <option value="Website Maintenance & SLA">Website Maintenance & SLA</option>
                        <option value="Domain & Cloud Setup">Domain & Cloud Setup</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block text-xs font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Estimated Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                          darkMode
                            ? 'bg-slate-900/80 border-slate-700 text-white focus:border-brand-500'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
                        }`}
                      >
                        <option value="Under $500">Under $500</option>
                        <option value="$500 - $1,500">$500 - $1,500</option>
                        <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                        <option value="$3,000+">$3,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Project Details & Description *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your website goals, features needed, or existing site URL..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all ${
                        darkMode
                          ? 'bg-slate-900/80 border-slate-700 text-white focus:border-brand-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-brand-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-600 to-cyan-500 hover:from-brand-500 shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Send className="w-5 h-5" />
                    <span>Submit Project Inquiry</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
