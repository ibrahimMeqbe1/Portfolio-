'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { certsData } from '@/lib/data';
import { Award, CheckCircle, Calendar } from 'lucide-react';

export default function Certifications() {
  const { t, language } = usePortfolioTheme();

  return (
    <section id="certs" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
            {t.certs.label}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight mb-3">
            {t.certs.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base font-normal">
            {t.certs.sub}
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 flex flex-col justify-between group hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2.5 py-0.5 rounded-full">
                    <Calendar className="w-3 h-3 text-amber-500" />
                    <span>{cert.date}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                  {cert.title[language]}
                </h3>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {cert.issuer[language]}
                </span>
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
