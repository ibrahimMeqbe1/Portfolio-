'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { impactMetricsData } from '@/lib/data';
import { GitCommitHorizontal, ShieldCheck, GitPullRequest, Gauge, CheckCircle2 } from 'lucide-react';

const iconMap = {
  commits: GitCommitHorizontal,
  tests: ShieldCheck,
  delivery: GitPullRequest,
  lighthouse: Gauge,
};

const accentStyles = {
  amber: {
    iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    value: 'text-amber-400',
    glow: 'group-hover:border-amber-400/40 group-hover:shadow-amber-500/10',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    value: 'text-emerald-400',
    glow: 'group-hover:border-emerald-400/40 group-hover:shadow-emerald-500/10',
  },
  sky: {
    iconBg: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
    value: 'text-sky-400',
    glow: 'group-hover:border-sky-400/40 group-hover:shadow-sky-500/10',
  },
  violet: {
    iconBg: 'bg-violet-500/10 text-violet-400 border-violet-500/25',
    value: 'text-violet-400',
    glow: 'group-hover:border-violet-400/40 group-hover:shadow-violet-500/10',
  },
};

export default function ImpactMetrics() {
  const { t, language } = usePortfolioTheme();

  return (
    <section id="impact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-emerald-500/20">
            {t.impact.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white light:text-slate-900 leading-tight mb-3">
            {t.impact.title}
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.impact.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetricsData.map((metric) => {
            const IconComp = iconMap[metric.id as keyof typeof iconMap] ?? ShieldCheck;
            const style = accentStyles[metric.accent];
            return (
              <div
                key={metric.id}
                className={`glass-panel p-6 rounded-2xl border border-slate-800 light:border-slate-200 group transition-all duration-300 shadow-lg ${style.glow}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-3 rounded-xl border ${style.iconBg}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </div>

                <div className={`text-4xl font-black tracking-tight mb-2 ${style.value}`}>
                  {metric.value}
                </div>

                <h3 className="text-base font-bold text-white light:text-slate-900 mb-1.5">
                  {metric.label[language]}
                </h3>

                <p className="text-xs text-slate-400 light:text-slate-600 leading-relaxed">
                  {metric.sublabel[language]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 text-xs text-slate-400 light:text-slate-600 bg-slate-900/70 light:bg-slate-200/70 px-4 py-2 rounded-full border border-white/10 light:border-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{t.impact.footnote}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
