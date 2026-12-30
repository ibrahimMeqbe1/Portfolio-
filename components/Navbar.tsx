'use client';

import React, { useState, useEffect } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Sun, Moon, Globe, Menu, X, Search, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const { language, theme, toggleLanguage, toggleTheme, t } = usePortfolioTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerCommandPalette = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
  };

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#impact', label: t.nav.impact },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#showcase', label: language === 'ar' ? 'مركز العروض' : 'Showcase' },
    { href: '#github', label: t.nav.github },
    { href: '#timeline', label: t.nav.timeline },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3.5 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo with Transparent Gold IM Emblem */}
        <a
          href="#home"
          className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden group-hover:scale-105 transition-all p-0.5 flex items-center justify-center">
            <img src="/logo.png" alt="IM Logo" className="w-full h-full object-contain drop-shadow-md" />
          </div>
          <span className="text-white light:text-slate-900 group-hover:text-amber-400 transition-colors">
            Ibrahim
          </span>
          <span className="text-amber-400 font-black text-3xl">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-slate-300 light:text-slate-700 hover:text-amber-400 light:hover:text-amber-600 transition-colors relative py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Search Ctrl+K Button */}
          <button
            onClick={triggerCommandPalette}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-white/5 light:bg-slate-200/80 hover:bg-white/10 light:hover:bg-slate-300 border border-white/10 light:border-slate-300 text-slate-300 light:text-slate-800 transition-all"
            title="Search / Cmd + K"
          >
            <Search className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] text-slate-400">Ctrl K</span>
          </button>

          {/* Direct WhatsApp Quick Contact */}
          <a
            href="https://wa.me/970597163242"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 light:text-emerald-700 hover:bg-emerald-500/20 transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
          </a>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800/80 light:bg-slate-200/80 hover:bg-slate-700 light:hover:bg-slate-300 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 transition-all"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-800/80 light:bg-slate-200/80 hover:bg-slate-700 light:hover:bg-slate-300 border border-slate-700 light:border-slate-300 text-amber-400 transition-all"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-800" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-200 light:text-slate-800 hover:text-white light:hover:text-slate-950"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-b border-white/10 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold text-slate-200 light:text-slate-800 hover:text-amber-400 py-2 border-b border-white/5 light:border-slate-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
