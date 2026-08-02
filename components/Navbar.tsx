'use client';

import React, { useState, useEffect } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Sun, Moon, Globe, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const { language, theme, toggleLanguage, toggleTheme, t, isRtl } = usePortfolioTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#timeline', label: t.nav.timeline },
    { href: '#certs', label: t.nav.certs },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3.5 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo with Gold IM Emblem */}
        <a
          href="#home"
          className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-amber-500/50 shadow-lg shadow-amber-500/10 group-hover:scale-105 group-hover:border-amber-400 transition-all bg-slate-950 p-0.5">
            <img src="/logo.jpg" alt="IM Logo" className="w-full h-full object-cover rounded-lg" />
          </div>
          <span className="text-white light:text-slate-900 group-hover:text-amber-400 transition-colors">
            Ibrahim
          </span>
          <span className="text-amber-400 font-black text-3xl">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-slate-300 light:text-slate-700 hover:text-sky-400 light:hover:text-sky-600 transition-colors relative py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800/80 light:bg-slate-200/80 hover:bg-slate-700 light:hover:bg-slate-300 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 transition-all"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-800/80 light:bg-slate-200/80 hover:bg-slate-700 light:hover:bg-slate-300 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Hire Me CTA Button */}
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-btn shadow-md hover:shadow-sky-500/20 transition-all"
          >
            <span>{t.nav.hireMe}</span>
            <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-270' : ''}`} />
          </a>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 light:text-slate-800 hover:bg-slate-800 light:hover:bg-slate-200"
            aria-label="Open Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-800 px-6 py-5 mt-3 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-200 light:text-slate-800 hover:text-sky-400 py-1.5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center w-full py-2.5 rounded-xl font-bold text-white bg-gradient-btn mt-4"
          >
            {t.nav.hireMe}
          </a>
        </div>
      )}
    </header>
  );
}
