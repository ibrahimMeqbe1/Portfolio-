'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { skillsData } from '@/lib/data';

export default function Skills() {
  const { t, language } = usePortfolioTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
            {t.skills.label}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
            {t.skills.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base font-normal">
            {t.skills.sub}
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill) => {
            const isHovered = hoveredId === skill.id;
            return (
              <div
                key={skill.id}
                onMouseEnter={() => setHoveredId(skill.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`glass-panel p-6 rounded-2xl border bg-white dark:bg-slate-950 transition-all duration-300 ${
                  isHovered
                    ? 'border-amber-500/50 -translate-y-1.5 shadow-xl shadow-amber-500/10'
                    : 'border-slate-200 dark:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    {skill.icon}
                  </span>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    {skill.category[language]}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {skill.name}
                </h3>

                {/* Animated Skill Progress Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <span>Proficiency</span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 dark:from-amber-400 dark:to-teal-400 transition-all duration-700 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
