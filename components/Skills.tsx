'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { skillsData } from '@/lib/data';
import { Wrench } from 'lucide-react';

export default function Skills() {
  const { t, language } = usePortfolioTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative z-10 bg-slate-950/40 light:bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-sky-500/20">
            {t.skills.label}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 leading-tight mb-4">
            {t.skills.title}
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-base">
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
                className={`glass-panel p-6 rounded-2xl border transition-all duration-300 ${
                  isHovered
                    ? 'border-sky-500/50 -translate-y-1.5 shadow-xl shadow-sky-500/10'
                    : 'border-slate-800 light:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-2.5 rounded-xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300">
                    {skill.icon}
                  </span>
                  <span className="text-xs font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">
                    {skill.category[language]}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white light:text-slate-900 mb-3">
                  {skill.name}
                </h3>

                {/* Animated Skill Progress Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-400 light:text-slate-600">
                    <span>Proficiency</span>
                    <span className="text-sky-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-700 ease-out"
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
