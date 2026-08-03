'use client';

import React, { useState } from 'react';
import { usePortfolioTheme } from './ThemeContext';
import { Mail, Phone, ExternalLink, Copy, Check, Sparkles, MessageSquare } from 'lucide-react';
import { Icon } from '@iconify/react';

export default function Contact() {
  const { t, language } = usePortfolioTheme();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    const text = encodeURIComponent(
      `مرحباً إبراهيم، أنا ${formData.name} (${formData.email || 'بدون إيميل'}):\n${formData.message}`
    );
    window.open(`https://wa.me/970597163242?text=${text}`, '_blank');
  };

  const contactLinks = [
    {
      id: 'whatsapp',
      icon: MessageSquare,
      label: language === 'ar' ? 'واتساب مباشر' : 'WhatsApp Direct',
      value: '+970 59 716 3242',
      action: 'link',
      href: 'https://wa.me/970597163242',
      highlight: true,
    },
    {
      id: 'email',
      icon: Mail,
      label: t.contact.emailLabel,
      value: 'ibrahimmeqbel2@gmail.com',
      action: 'copy',
      href: 'mailto:ibrahimmeqbel2@gmail.com',
    },
    {
      id: 'phone',
      icon: Phone,
      label: t.contact.phoneLabel,
      value: '+970 59 716 3242',
      action: 'copy',
      href: 'tel:+970597163242',
    },
    {
      id: 'behance',
      icon: ExternalLink,
      label: t.contact.behanceLabel,
      value: 'behance.net/ibrahimmeqbel',
      action: 'link',
      href: 'https://www.behance.net/ibrahimmeqbel',
    },
    {
      id: 'github',
      icon: ExternalLink,
      label: t.contact.githubLabel,
      value: 'github.com/ibrahimMeqbe1',
      action: 'link',
      href: 'https://github.com/ibrahimMeqbe1',
    },
  ];

  return (
    <section id="contact" className="py-24 relative z-10 bg-slate-100/50 dark:bg-gradient-to-b dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-block border border-emerald-500/20">
            {t.contact.label}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-900 dark:text-white">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.contact.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct WhatsApp Highlight & Links (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 reveal">
            {/* Primary WhatsApp Card */}
            <a
              href="https://wa.me/970597163242"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 text-white shadow-xl shadow-emerald-500/20 hover:-translate-y-1 transition-all group border border-emerald-400/30"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-white text-emerald-700 font-bold group-hover:scale-110 transition-transform shadow-md">
                  <Icon icon="mdi:whatsapp" className="text-2xl" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-100">
                    {language === 'ar' ? 'تواصل فوري عبر الواتساب' : 'INSTANT WHATSAPP CHAT'}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-100 transition-colors">
                    +970 59 716 3242
                  </h3>
                  <p className="text-xs text-emerald-100 mt-1">
                    {language === 'ar' ? 'انقر لبدء محادثة مباشرة الآن 💬' : 'Click to send a direct message now 💬'}
                  </p>
                </div>
              </div>
            </a>

            {/* Other Contact Channels */}
            {contactLinks.filter(c => c.id !== 'whatsapp').map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 flex items-center justify-between group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 text-amber-600 dark:text-amber-400 border border-slate-200 dark:border-white/5">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.value}
                      </div>
                    </div>
                  </div>

                  {item.action === 'copy' ? (
                    <button
                      onClick={() => copyToClipboard(item.value, item.id)}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-white/5 text-xs flex items-center gap-1.5 font-bold"
                      aria-label="Copy"
                    >
                      {copiedField === item.id ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{language === 'ar' ? 'نسخ' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-white/5"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Form sending message via WhatsApp (7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 shadow-sm reveal">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? 'إرسال رسالة مباشرة للواتساب' : 'Send Message to WhatsApp'}
              </h3>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={language === 'ar' ? 'مثال: أحمد علي' : 'e.g. Alex Johnson'}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'ar' ? 'نص الرسالة' : 'Your Message'} *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    language === 'ar'
                      ? 'اكتب تفاصيل مشروعك أو استفسارك هنا...'
                      : 'Describe your project or inquiry...'
                  }
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 group"
              >
                <Icon icon="mdi:whatsapp" className="text-xl" />
                <span>{language === 'ar' ? 'إرسال مباشر عبر واتساب 💬' : 'Send via WhatsApp 💬'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
