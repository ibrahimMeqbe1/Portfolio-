'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { timelineData } from '@/lib/data';
import { Briefcase, Rocket, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

export default function Timeline() {
  const { t, language } = usePortfolioTheme();

  return (
    <section id="timeline" className="py-24 relative z-10 bg-slate-950/40 light:bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
            {t.timeline.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 leading-tight mb-4">
            {t.timeline.title}
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base">
            {t.timeline.sub}
          </p>
        </div>

        {/* Vertical Connected Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center/Side Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -ml-px w-0.5 bg-gradient-to-b from-sky-500 via-indigo-500 to-slate-800" />

          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Center Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 border-2 border-sky-400 flex items-center justify-center text-sky-400 z-10 shadow-lg shadow-sky-500/20">
                    {idx === 0 ? (
                      <Rocket className="w-4 h-4 text-sky-400" />
                    ) : idx === 1 ? (
                      <Briefcase className="w-4 h-4 text-indigo-400" />
                    ) : (
                      <GraduationCap className="w-4 h-4 text-pink-400" />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0 glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                        <Calendar className="w-3 h-3" />
                        <span>{item.year}</span>
                      </span>

                      {item.badge && (
                        <span className="text-[11px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          {item.badge[language]}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white light:text-slate-900 mb-1">
                      {item.title[language]}
                    </h3>
                    <p className="text-xs font-semibold text-sky-400 mb-3">
                      {item.organization[language]}
                    </p>
                    <p className="text-slate-300 light:text-slate-700 text-xs sm:text-sm leading-relaxed mb-4">
                      {item.description[language]}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800 light:border-slate-200">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-semibold text-slate-400 light:text-slate-600 bg-slate-900 light:bg-slate-200 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
