import React, { useState, useEffect } from 'react';
import { Globe, Menu, X, Sun, Moon, Laptop, MessageSquare } from 'lucide-react';

export default function Navbar({ themeMode, setThemeMode, isDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20 py-3.5'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-md py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform">
              <Globe className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className={`font-extrabold text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                nakulswami<span className="text-brand-500">.com</span>
              </span>
              <span className={`block text-[10px] font-medium tracking-wider uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Web Development & Design
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isDark
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* 3-Mode Theme Switcher Pill (Day, Night, System) */}
            <div className={`p-1 rounded-xl flex items-center gap-1 border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              {/* Day (Light) */}
              <button
                onClick={() => setThemeMode('light')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  themeMode === 'light'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Day Mode (Light)"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Day</span>
              </button>

              {/* Night (Dark) */}
              <button
                onClick={() => setThemeMode('dark')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  themeMode === 'dark'
                    ? 'bg-brand-600 text-white shadow-md font-bold'
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Night Mode (Dark)"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Night</span>
              </button>

              {/* System Default */}
              <button
                onClick={() => setThemeMode('system')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  themeMode === 'system'
                    ? 'bg-cyan-500 text-white shadow-md font-bold'
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="System OS Preference"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Auto</span>
              </button>
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-600 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30 transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Get Free Quote</span>
            </a>
          </div>

          {/* Mobile Menu Toggle & Theme Quick Selector */}
          <div className="flex lg:hidden items-center gap-2">
            
            {/* Quick Mobile Theme Switcher */}
            <button
              onClick={() => {
                if (themeMode === 'dark') setThemeMode('light');
                else if (themeMode === 'light') setThemeMode('system');
                else setThemeMode('dark');
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 border ${
                isDark ? 'bg-slate-800 border-slate-700 text-brand-400' : 'bg-slate-100 border-slate-300 text-slate-800'
              }`}
              title="Switch Theme"
            >
              {themeMode === 'light' && <><Sun className="w-3.5 h-3.5 text-amber-400" /> Day</>}
              {themeMode === 'dark' && <><Moon className="w-3.5 h-3.5 text-brand-400" /> Night</>}
              {themeMode === 'system' && <><Laptop className="w-3.5 h-3.5 text-cyan-400" /> Auto</>}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${isDark ? 'text-slate-200 bg-slate-800' : 'text-slate-800 bg-slate-100'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`lg:hidden px-4 pt-3 pb-6 border-b ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-medium ${
                  isDark
                    ? 'text-slate-200 hover:bg-slate-800'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Mobile 3-Mode Theme Buttons */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className={`text-xs font-bold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Theme Mode:</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setThemeMode('light')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${themeMode === 'light' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  Day
                </button>
                <button
                  onClick={() => setThemeMode('dark')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${themeMode === 'dark' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                >
                  Night
                </button>
                <button
                  onClick={() => setThemeMode('system')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${themeMode === 'system' ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-300'}`}
                >
                  Auto
                </button>
              </div>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 text-center py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-cyan-500 shadow-md"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
