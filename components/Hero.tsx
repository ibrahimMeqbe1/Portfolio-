'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import {
  ArrowRight,
  Mail,
  Download,
  Briefcase,
  Award,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';

export default function Hero() {
  const { t, isRtl, language } = usePortfolioTheme();

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Pulsing Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-6 backdrop-blur-md shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span>{t.hero.badge}</span>
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold tracking-tight text-white light:text-slate-900 mb-6 leading-tight">
          {t.hero.greeting} <br />
          <span className="text-gradient font-black inline-block mt-1 drop-shadow-sm">
            {t.hero.name}
          </span>
        </h1>

        {/* Role Subtitle */}
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-base sm:text-xl font-semibold text-amber-400/95 light:text-amber-700 mb-3">
            {t.hero.role}
          </p>
          <p className="text-sm sm:text-lg text-slate-300 light:text-slate-600 leading-relaxed font-normal">
            {t.hero.desc}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-16">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-slate-950 bg-gradient-btn shadow-lg shadow-amber-500/20 hover:scale-105 transition-all group"
          >
            <span>{t.hero.viewWork}</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''
              }`}
            />
          </a>

          <a
            href="/Ibrahim_Meqbel_CV.pdf"
            download="Ibrahim_Meqbel_CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-sky-300 light:text-sky-700 bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>{t.hero.downloadCv}</span>
          </a>

          <a
            href="https://wa.me/970597163242"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-emerald-400 light:text-emerald-700 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{language === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-slate-200 light:text-slate-900 glass-panel hover:bg-white/10 light:hover:bg-slate-200/80 transition-all border border-white/10 light:border-slate-300"
          >
            <Mail className="w-4 h-4 text-amber-400" />
            <span>{t.hero.contactBtn}</span>
          </a>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left rtl:text-right">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white light:text-slate-900">
                  {t.hero.stats.exp}
                </h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">
                  {t.hero.stats.expSub}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white light:text-slate-900">
                  {t.hero.stats.startup}
                </h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">
                  {t.hero.stats.startupSub}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white light:text-slate-900">
                  {t.hero.stats.projects}
                </h3>
                <p className="text-xs font-medium text-slate-400 light:text-slate-600">
                  {t.hero.stats.projectsSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
