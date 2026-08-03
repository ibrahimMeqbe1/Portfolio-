'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { ArrowRight, Mail, Briefcase, Award, FolderCheck, MessageSquare } from 'lucide-react';

export default function Hero() {
  const { t, isRtl, language } = usePortfolioTheme();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden z-10">
      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Pulsing Status Badge: Available for Work */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-6 backdrop-blur-md shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span>
            {language === 'ar'
              ? 'متاح حالياً للمشاريع الفردية والتطوير البرمجي'
              : 'Available for Freelance & Full-time Roles'}
          </span>
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
          {t.hero.greeting} <br />
          <span className="text-gradient font-black inline-block mt-1 drop-shadow-xs">
            {t.hero.name}
          </span>
        </h1>

        {/* Role Subtitle */}
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400 mb-3">
            {t.hero.role}
          </p>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {t.hero.desc}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-btn shadow-lg shadow-amber-500/20 hover:scale-105 transition-all group"
          >
            <span>{t.hero.viewWork}</span>
            <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
          </a>

          <a
            href="https://wa.me/970597163242"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{language === 'ar' ? 'تواصل عبر الواتساب' : 'WhatsApp Chat'}</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-slate-700 dark:text-slate-200 glass-panel hover:bg-slate-200/80 dark:hover:bg-white/10 transition-all border border-slate-300 dark:border-white/10"
          >
            <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>{t.hero.contactBtn}</span>
          </a>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left rtl:text-right">
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">{t.hero.stats.exp}</h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.hero.stats.expSub}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">{t.hero.stats.startup}</h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.hero.stats.startupSub}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <FolderCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">{t.hero.stats.projects}</h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.hero.stats.projectsSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
