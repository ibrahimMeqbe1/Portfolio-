'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { ArrowRight, Mail, Briefcase, Award, FolderCheck } from 'lucide-react';

export default function Hero() {
  const { t, isRtl } = usePortfolioTheme();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      {/* Gold Emblem Watermark in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none z-0 filter blur-xs select-none">
        <img src="/logo.jpg" alt="IM Emblem Watermark" className="w-full h-full object-contain rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Profile & Logo Header Badge */}
        <div className="inline-flex items-center gap-3 p-1.5 px-4 rounded-full glass-panel border border-amber-500/30 mb-8 shadow-lg hover:border-amber-400/60 transition-all group">
          <div className="flex items-center gap-1.5">
            {/* Gold IM Logo */}
            <div className="w-7 h-7 rounded-lg overflow-hidden border border-amber-400/50 bg-slate-950 p-0.5 shadow-sm">
              <img src="/logo.jpg" alt="IM Logo" className="w-full h-full object-cover rounded-md" />
            </div>
            {/* Profile Photo */}
            <div className="w-7 h-7 rounded-full overflow-hidden border border-sky-400/50 shadow-sm">
              <img src="/photo.jpg" alt="Ibrahim Meqbel" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{t.hero.badge}</span>
          </div>
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 mb-6 leading-tight">
          {t.hero.greeting} <br />
          <span className="text-gradient font-black inline-block mt-1 drop-shadow-sm">
            {t.hero.name}
          </span>
        </h1>

        {/* Role Subtitle */}
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-lg sm:text-xl font-medium text-sky-400/90 mb-3">
            {t.hero.role}
          </p>
          <p className="text-base sm:text-lg text-slate-400 light:text-slate-600 leading-relaxed font-normal">
            {t.hero.desc}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-btn shadow-lg hover:shadow-sky-500/25 transition-all group"
          >
            <span>{t.hero.viewWork}</span>
            <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-slate-200 light:text-slate-800 glass-panel hover:bg-slate-800/80 light:hover:bg-slate-200/80 transition-all border border-slate-700 light:border-slate-300"
          >
            <Mail className="w-4 h-4 text-sky-400" />
            <span>{t.hero.contactBtn}</span>
          </a>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left rtl:text-right">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white light:text-slate-900">{t.hero.stats.exp}</h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">{t.hero.stats.expSub}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white light:text-slate-900">{t.hero.stats.startup}</h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">{t.hero.stats.startupSub}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">
                <FolderCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white light:text-slate-900">{t.hero.stats.projects}</h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">{t.hero.stats.projectsSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
