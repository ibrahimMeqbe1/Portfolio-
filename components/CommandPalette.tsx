'use client';

import React, { useEffect, useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import {
  Search,
  X,
  Folder,
  Code,
  Award,
  Mail,
  MessageSquare,
  Moon,
  Sun,
  Globe,
  Download,
  BarChart3,
} from 'lucide-react';

export default function CommandPalette() {
  const { language, toggleLanguage, theme, toggleTheme } = usePortfolioTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'cv',
      label:
        language === 'ar'
          ? 'تحميل السيرة الذاتية (Ibrahim_Meqbel_CV.pdf)'
          : 'Download Latest CV (PDF)',
      icon: Download,
      action: () => {
        const a = document.createElement('a');
        a.href = '/Ibrahim_Meqbel_CV.pdf';
        a.download = 'Ibrahim_Meqbel_CV.pdf';
        a.click();
        setIsOpen(false);
      },
    },
    {
      id: 'impact',
      label:
        language === 'ar'
          ? 'الإنجازات الموثقة بالأرقام (وزارة الاقتصاد)'
          : 'Verified Engineering & QA Impact Metrics',
      icon: BarChart3,
      action: () => {
        document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'showcase',
      label:
        language === 'ar'
          ? 'مركز العروض وروابط المواقع والـ PowerPoint'
          : 'Showcase Hub (Websites, PowerPoint & Media Links)',
      icon: Folder,
      action: () => {
        document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'projects',
      label:
        language === 'ar'
          ? 'عرض معرض المشاريع والمنصات الرقمية'
          : 'View Projects & Digital Platforms',
      icon: Folder,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'github',
      label:
        language === 'ar'
          ? 'مستودعات GitHub والمعاينات التفاعلية'
          : 'GitHub Repositories & Live Previews',
      icon: Code,
      action: () => {
        document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'experience',
      label:
        language === 'ar'
          ? 'الخبرات والمسيرة المهنية'
          : 'Career Experience & Timeline',
      icon: Award,
      action: () => {
        document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'contact',
      label: language === 'ar' ? 'نموذج التواصل والروابط' : 'Contact Form & Links',
      icon: Mail,
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      },
    },
    {
      id: 'whatsapp',
      label:
        language === 'ar' ? 'تواصل فوري عبر الواتساب' : 'Direct WhatsApp Chat',
      icon: MessageSquare,
      action: () => {
        window.open('https://wa.me/970597163242', '_blank');
        setIsOpen(false);
      },
    },
    {
      id: 'lang',
      label:
        language === 'ar'
          ? 'تغيير اللغة إلى الإنجليزية (Switch to English)'
          : 'تغيير اللغة إلى العربية (Switch to Arabic)',
      icon: Globe,
      action: () => {
        toggleLanguage();
        setIsOpen(false);
      },
    },
    {
      id: 'theme',
      label:
        language === 'ar'
          ? 'تبديل المظهر (داكن / فاتح)'
          : 'Toggle Theme (Dark / Light)',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        toggleTheme();
        setIsOpen(false);
      },
    },
  ];

  const filteredActions = actions.filter((a) =>
    a.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="glass-panel w-full max-w-xl rounded-2xl border border-white/20 overflow-hidden shadow-2xl bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.03]">
          <Search className="w-5 h-5 text-amber-400" />
          <input
            type="text"
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              language === 'ar'
                ? 'ابحث عن قسم، مشروع، أو خيار... (Ctrl + K)'
                : 'Search sections, actions... (Ctrl + K)'
            }
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filteredActions.length > 0 ? (
            filteredActions.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-amber-500/10 text-slate-200 hover:text-amber-300 transition-colors text-xs font-semibold text-left rtl:text-right"
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    ↵ Enter
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center text-xs text-slate-400">
              {language === 'ar' ? 'لم يتم العثور على نتائج' : 'No results found'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
