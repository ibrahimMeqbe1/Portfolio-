'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { GraduationCap, MapPin, Sparkles, Code2, Palette, Video, Database } from 'lucide-react';

export default function About() {
  const { t } = usePortfolioTheme();

  const capabilities = [
    { icon: Palette, title: 'UI/UX Design', desc: 'Figma, Adobe XD, Design Systems' },
    { icon: Video, title: 'Video Production', desc: 'Premiere Pro, After Effects' },
    { icon: Database, title: 'Data Management', desc: 'Advanced Excel, Analytics' },
    { icon: Code2, title: 'Web & Programming', desc: 'HTML, CSS, Java, IoT' },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Visual & Badges (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Outer Glow frame */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-amber-500 via-sky-500 to-indigo-500 opacity-40 blur-lg animate-pulse" />

              <div className="relative glass-panel rounded-3xl p-5 border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl bg-white dark:bg-slate-950">
                {/* Profile Photo Display */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner group">
                  <img
                    src="/photo.jpg"
                    alt="Ibrahim Meqbel - إبراهيم مقبل"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                  {/* Photo Overlay Banner */}
                  <div className="absolute bottom-4 left-4 right-4 rtl:left-4 rtl:right-4 z-10 text-white">
                    <h3 className="text-xl font-black drop-shadow-md">
                      Ibrahim Meqbel
                    </h3>
                    <p className="text-xs text-amber-300 font-semibold mt-0.5">
                      UI/UX Designer & Content Producer
                    </p>

                    <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] font-semibold text-slate-200 border border-amber-400/30">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>Gaza, Palestine</span>
                    </div>
                  </div>
                </div>

                {/* Experience Badge Floating Overlay */}
                <div className="absolute top-8 -right-3 sm:-right-4 glass-panel px-4 py-2.5 rounded-2xl border border-amber-500/40 shadow-xl flex items-center gap-3 bg-white dark:bg-slate-950 backdrop-blur-md">
                  <div className="text-2xl font-black text-gradient">3+</div>
                  <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-tight">
                    Years of <br /> Experience
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Biography Text (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3 border border-amber-500/20">
                {t.about.label}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                {t.about.title}
              </h2>
            </div>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base font-normal">
              {t.about.p1}
            </p>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base font-normal">
              {t.about.p2}
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-amber-600 dark:text-amber-400">
              <GraduationCap className="w-4 h-4" />
              <span>{t.about.location}</span>
            </div>

            {/* Core Capabilities Grid */}
            <div className="pt-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{t.about.tagsTitle}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map((cap, idx) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={idx}
                      className="glass-panel p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 flex items-start gap-3 shadow-xs"
                    >
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                          {cap.title}
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          {cap.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
