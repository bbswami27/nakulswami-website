import React from 'react';
import { Sparkles, MessageCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function CtaBanner({ darkMode }) {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-brand-900 via-slate-900 to-indigo-950 border border-brand-500/30 text-white relative overflow-hidden shadow-2xl">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-brand-500/20 border border-brand-400/40 text-brand-300">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Ready To Build Your Web or Mobile Project?</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Turn Your Ideas Into High-Performing Digital Products Today
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Get a free consultation, upfront cost estimate, and timeline breakdown for your website, Android app, or enterprise software project.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-slate-200">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free 30-Min Strategy Call</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 2-Hour Response Time SLA</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Satisfaction Guarantee</span>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                href="#contact"
                className="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-500 to-cyan-400 hover:from-brand-400 hover:to-cyan-300 shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
              >
                <span>Get Free Project Quote</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="https://wa.me/?text=Hi%20Nakul%20Swami,%20I%20want%20to%20discuss%20a%20new%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-white flex items-center justify-center gap-2 transition-colors text-center"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <span>Instant WhatsApp Chat</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
