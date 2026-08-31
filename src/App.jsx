import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import CostEstimator from './components/CostEstimator';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // themeMode can be 'dark', 'light', or 'system'
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('nakulswami_theme') || 'system';
  });

  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const updateTheme = () => {
      let activeDark = true;

      if (themeMode === 'dark') {
        activeDark = true;
      } else if (themeMode === 'light') {
        activeDark = false;
      } else if (themeMode === 'system') {
        activeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      setIsDark(activeDark);
      localStorage.setItem('nakulswami_theme', themeMode);

      if (activeDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    updateTheme();

    // Listen for OS system theme changes if system mode is active
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e) => {
      if (themeMode === 'system') {
        setIsDark(e.matches);
        if (e.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
    }`}>
      <Navbar themeMode={themeMode} setThemeMode={setThemeMode} isDark={isDark} />
      <main>
        <Hero darkMode={isDark} />
        <WhyUs darkMode={isDark} />
        <About darkMode={isDark} />
        <Services darkMode={isDark} />
        <TechStack darkMode={isDark} />
        <Projects darkMode={isDark} />
        <CostEstimator darkMode={isDark} />
        <Process darkMode={isDark} />
        <Testimonials darkMode={isDark} />
        <CtaBanner darkMode={isDark} />
        <FAQ darkMode={isDark} />
        <Contact darkMode={isDark} />
      </main>
      <Footer darkMode={isDark} />
    </div>
  );
}
