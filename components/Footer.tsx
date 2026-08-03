'use client';

import React from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const { t } = usePortfolioTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialButtons = [
    { name: 'WhatsApp', url: 'https://wa.me/970597163242', icon: '💬' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@osamameqbel', icon: '🎵' },
    { name: 'Behance', url: 'https://www.behance.net/ibrahimmeqbel', icon: '🎨' },
    { name: 'GitHub', url: 'https://github.com/ibrahimMeqbe1', icon: '💻' },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UC8NABVTBxMxjNZDirER7XsQ', icon: '📺' },
    { name: 'Facebook', url: 'http://facebook.com/IbrahimAMeqbel', icon: '📘' },
    { name: 'Email', url: 'mailto:ibrahimmeqbel2@gmail.com', icon: '📧' },
  ];

  return (
    <footer className="relative z-10 border-t border-slate-800 light:border-slate-200 py-12 bg-slate-950/60 light:bg-slate-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand with Transparent Logo */}
        <div className="flex items-center gap-2 text-2xl font-black">
          <div className="w-8 h-8 flex items-center justify-center">
            <img src="/logo.png" alt="IM Logo" className="w-full h-full object-contain drop-shadow-md" />
          </div>
          <span className="text-white light:text-slate-900">Ibrahim</span>
          <span className="text-amber-400">.</span>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-xs text-slate-400 light:text-slate-600 font-medium">
            {t.footer.rights}
          </p>
          <p className="text-[11px] text-slate-500 light:text-slate-500 mt-1">
            {t.footer.crafted}
          </p>
        </div>

        {/* Social Icons & Back to top */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          {socialButtons.map((btn, idx) => (
            <a
              key={idx}
              href={btn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 light:bg-slate-200 hover:bg-amber-500/20 text-sm transition-all hover:scale-110"
              title={btn.name}
            >
              {btn.icon}
            </a>
          ))}

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-amber-400 text-slate-950 shadow-lg hover:bg-amber-300 transition-all hover:scale-110 ml-2"
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
