import React from 'react';
import { Globe, Github, Linkedin, Twitter, ArrowUp, Heart } from 'lucide-react';

export default function Footer({ darkMode }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`pt-16 pb-12 border-t relative ${
      darkMode ? 'bg-slate-950 border-slate-800/80 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-md">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                nakulswami<span className="text-brand-500">.com</span>
              </span>
            </a>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Professional Web Development, UI/UX Design, E-Commerce Stores, SEO, and Website Maintenance Services by Nakul Swami. Built with modern web standards.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/nakulswami"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-600 hover:text-white transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-600 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-brand-600 hover:text-white transition-colors"
                title="Twitter/X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About Nakul Swami</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Custom Web Apps</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">UI/UX Design</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">E-Commerce Stores</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">SEO & Speed Audit</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">24/7 Web Maintenance</a></li>
            </ul>
          </div>

          {/* Col 3: Portfolio Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Projects Hub</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#projects" className="hover:text-brand-400 transition-colors">Completed Projects</a></li>
              <li><a href="#projects" className="hover:text-brand-400 transition-colors">Ongoing Development</a></li>
              <li><a href="#projects" className="hover:text-brand-400 transition-colors">Upcoming Concepts</a></li>
              <li><a href="#estimator" className="hover:text-brand-400 transition-colors">Cost Estimator Widget</a></li>
              <li><a href="#contact" className="hover:text-brand-400 transition-colors">Book Consultation</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} nakulswami.com. All rights reserved.</p>

          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>by Nakul Swami</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-brand-600 hover:text-white transition-colors flex items-center gap-1"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to top</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
