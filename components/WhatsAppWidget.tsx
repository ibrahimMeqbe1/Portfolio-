'use client';

import React from 'react';
import { Icon } from '@iconify/react';
import { usePortfolioTheme } from './ThemeContext';

export default function WhatsAppWidget() {
  const { language } = usePortfolioTheme();
  const whatsappUrl = 'https://wa.me/970597163242';

  return (
    <div className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-all duration-300 border border-emerald-300/40"
        aria-label="Contact via WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <Icon icon="mdi:whatsapp" className="text-xl text-slate-950" />
        <span className="hidden sm:inline">
          {language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        </span>
      </a>
    </div>
  );
}
