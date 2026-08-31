import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials({ darkMode }) {
  const reviews = [
    {
      name: 'Rajesh Sharma',
      role: 'CEO, Apex Transport Ltd.',
      content: 'Nakul Swami delivered our global logistics portal 5 days ahead of schedule. The real-time shipment tracking feature transformed our customer service efficiency.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Elena Rostova',
      role: 'Founder, Luxe Apparel',
      content: 'Our headless Shopify store built by nakulswami.com looks gorgeous and loads instantly. Sales increased by 65% in the first month after launch!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'David Miller',
      role: 'Operations Director, HealthPulse',
      content: 'Outstanding technical expertise in React and Node.js. Nakul handled our complex appointment booking system and security compliance seamlessly.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <section className={`py-20 relative ${darkMode ? 'bg-slate-950/80' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' : 'bg-brand-100 text-brand-700'
          }`}>
            Client Feedback
          </div>
          
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            What Clients Say About Working With Us
          </h2>
        </div>

        {/* Reviews Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl relative flex flex-col justify-between border ${
                darkMode ? 'glass-card border-slate-800' : 'bg-white border-slate-200 shadow-xl'
              }`}
            >
              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-brand-500/30 mb-3" />

                <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  "{rev.content}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800/60">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-brand-500"
                />
                <div>
                  <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {rev.name}
                  </h4>
                  <p className="text-xs text-slate-400">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
