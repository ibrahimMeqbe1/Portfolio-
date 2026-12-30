'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { testimonialsData } from '@/lib/data';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const { language } = usePortfolioTheme();

  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 light:from-slate-100 light:via-white light:to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block border border-amber-500/20">
            {language === 'ar' ? 'آراء وتوصيات الشركاء' : 'CLIENT & TEAM ENDORSEMENTS'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white light:text-slate-900">
            {language === 'ar' ? 'ماذا يقول عني زملائي وشركاء العمل' : 'What Leaders & Co-Founders Say'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
            {language === 'ar'
              ? 'شهادات حقيقية من شركاء التأسيس، مستشاري الأنظمة الحكومية، ومنتجي المحتوى الإعلامي.'
              : 'Feedback from startup co-founders, government system leaders, and media producers.'}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col justify-between relative group hover:-translate-y-2 transition-all duration-300 hover:border-amber-400/40"
            >
              {/* Top Quote Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Quote className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(item.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>

              {/* Body Content */}
              <p className="text-slate-300 light:text-slate-700 text-sm leading-relaxed mb-8 italic">
                &ldquo;{item.content[language]}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <img
                  src={item.avatar}
                  alt={item.name[language]}
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400/50 shadow-md"
                />
                <div>
                  <h4 className="text-base font-bold text-white light:text-slate-900 group-hover:text-amber-300 light:group-hover:text-amber-700 transition-colors">
                    {item.name[language]}
                  </h4>
                  <p className="text-xs text-amber-400/90 light:text-amber-700 font-semibold">{item.role[language]}</p>
                  <p className="text-[11px] text-slate-400 light:text-slate-600">{item.company[language]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
